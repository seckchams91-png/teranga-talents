-- ====================================================================
-- MIGRATION 13: Opportunités réelles
-- 1. Fiche « structure » créée à l'inscription d'un club / d'une académie.
-- 2. Candidature uniquement sur une offre publiée.
-- 3. Une structure ne modifie que le statut d'une candidature reçue.
-- 4. Administrateurs : vérifier une structure, retirer une offre.
-- 5. Suivi des e-mails envoyés par le service (deploy/video-worker.sh).
-- ====================================================================

-- --------------------------------------------------------------------
-- 1. Inscription : profil + profil sportif (talent) ou structure (club)
-- --------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_meta JSONB := COALESCE(NEW.raw_user_meta_data, '{}'::jsonb);
  v_first TEXT := COALESCE(NULLIF(trim(v_meta->>'first_name'), ''), 'Sportif');
  v_last TEXT := COALESCE(trim(v_meta->>'last_name'), '');
  v_role TEXT := v_meta->>'role';
  v_sport TEXT := NULLIF(trim(v_meta->>'sport_id'), '');
  v_region TEXT := NULLIF(trim(v_meta->>'region_id'), '');
  v_city TEXT := NULLIF(trim(v_meta->>'city'), '');
  v_dob TEXT := NULLIF(trim(v_meta->>'date_of_birth'), '');
  v_position TEXT := NULLIF(trim(v_meta->>'position_id'), '');
  v_org_name TEXT := NULLIF(trim(v_meta->>'org_name'), '');
  v_org_type TEXT := COALESCE(NULLIF(trim(v_meta->>'org_type'), ''), 'Club');
  v_slug TEXT;
BEGIN
  IF v_role IS NULL OR v_role NOT IN ('talent', 'organization', 'professional') THEN
    v_role := 'talent';
  END IF;

  INSERT INTO public.profiles (id, first_name, last_name, display_name, role)
  VALUES (NEW.id, v_first, v_last, NULLIF(trim(v_first || ' ' || v_last), ''), v_role)
  ON CONFLICT (id) DO NOTHING;

  IF v_role = 'talent' AND v_sport IS NOT NULL AND v_region IS NOT NULL
     AND v_city IS NOT NULL AND v_dob IS NOT NULL THEN
    BEGIN
      v_slug := regexp_replace(
                  lower(COALESCE(v_first, '') || '-' || COALESCE(v_last, '')),
                  '[^a-z0-9]+', '-', 'g')
                || '-' || substr(NEW.id::text, 1, 8);
      INSERT INTO public.talent_profiles
        (user_id, slug, date_of_birth, sport_id, region_id, city, primary_position_id)
      VALUES
        (NEW.id, v_slug, v_dob::date, v_sport, v_region, v_city, v_position)
      ON CONFLICT (user_id) DO NOTHING;
    EXCEPTION WHEN OTHERS THEN
      RAISE WARNING 'handle_new_user: profil sportif non créé pour % : %', NEW.id, SQLERRM;
    END;
  END IF;

  IF v_role = 'organization' AND v_org_name IS NOT NULL
     AND v_region IS NOT NULL AND v_city IS NOT NULL THEN
    BEGIN
      v_slug := regexp_replace(lower(v_org_name), '[^a-z0-9]+', '-', 'g')
                || '-' || substr(NEW.id::text, 1, 8);
      INSERT INTO public.organizations
        (owner_user_id, slug, name, organization_type, description,
         sport_id, region_id, city)
      VALUES
        (NEW.id, v_slug, v_org_name, v_org_type, 'Présentation à compléter.',
         v_sport, v_region, v_city);
    EXCEPTION WHEN OTHERS THEN
      RAISE WARNING 'handle_new_user: structure non créée pour % : %', NEW.id, SQLERRM;
    END;
  END IF;

  RETURN NEW;
END;
$$;

-- --------------------------------------------------------------------
-- 2. Candidatures : offre publiée uniquement, statut initial 'new'
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Talents can submit applications" ON public.applications;
CREATE POLICY "Talents can submit applications"
  ON public.applications FOR INSERT
  WITH CHECK (
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
    AND status = 'new'
    AND opportunity_id IN (SELECT id FROM public.opportunities WHERE status = 'published')
  );

-- --------------------------------------------------------------------
-- 3 & 5. Champs d'une candidature : la structure ne change que le statut ;
-- les colonnes de suivi des e-mails sont réservées au service.
-- --------------------------------------------------------------------
ALTER TABLE public.applications
  ADD COLUMN IF NOT EXISTS org_notified_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS talent_notified_status TEXT;

CREATE OR REPLACE FUNCTION public.protect_application()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF public.is_privileged() THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.org_notified_at := NULL;
    NEW.talent_notified_status := NULL;
    NEW.submitted_at := NOW();
    RETURN NEW;
  END IF;

  IF NEW.opportunity_id IS DISTINCT FROM OLD.opportunity_id
     OR NEW.talent_id IS DISTINCT FROM OLD.talent_id
     OR NEW.message IS DISTINCT FROM OLD.message
     OR NEW.submitted_at IS DISTINCT FROM OLD.submitted_at
     OR NEW.org_notified_at IS DISTINCT FROM OLD.org_notified_at
     OR NEW.talent_notified_status IS DISTINCT FROM OLD.talent_notified_status THEN
    RAISE EXCEPTION 'Seul le statut d''une candidature peut être modifié.';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_application ON public.applications;
CREATE TRIGGER trg_protect_application
  BEFORE INSERT OR UPDATE ON public.applications
  FOR EACH ROW EXECUTE FUNCTION public.protect_application();

-- --------------------------------------------------------------------
-- 4. Administrateurs
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Admins can update organizations" ON public.organizations;
CREATE POLICY "Admins can update organizations"
  ON public.organizations FOR UPDATE
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "Admins can manage all opportunities" ON public.opportunities;
CREATE POLICY "Admins can manage all opportunities"
  ON public.opportunities FOR ALL
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));
