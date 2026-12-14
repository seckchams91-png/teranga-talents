-- ====================================================================
-- MIGRATION 6: Correctifs de sécurité (audit du 2026-10-14)
-- 1. Auto-approbation des vidéos par leur propriétaire
-- 2. parental_consent_verified modifiable par le talent
-- 3. Remplacement du tuteur après autorisation
-- 4. Candidatures créées avec un statut avancé
-- 5. Date de naissance des talents (mineurs inclus) lisible publiquement
-- 6. Création du profil à l'inscription (impossible côté client sans session)
-- ====================================================================

-- --------------------------------------------------------------------
-- 0. HELPER: session privilégiée
-- Vrai pour un administrateur de la plateforme, ou pour une session serveur
-- (postgres, service_role, migrations, seed) qui n'agit pas en tant que
-- anon / authenticated.
-- SECURITY INVOKER est indispensable : current_user doit refléter le rôle
-- de l'appelant. Les fonctions de trigger qui l'utilisent sont donc aussi
-- SECURITY INVOKER (dans une fonction SECURITY DEFINER, current_user vaut
-- le propriétaire de la fonction).
-- --------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_privileged()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
  SELECT current_user NOT IN ('anon', 'authenticated')
      OR EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
      );
$$;

-- Les triggers existants passent en SECURITY INVOKER pour s'appuyer sur
-- is_privileged(). Comportement inchangé pour anon / authenticated ; les
-- sessions serveur (création du premier admin, seed vérifié) ne sont plus
-- bloquées.
CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role AND NOT public.is_privileged() THEN
    RAISE EXCEPTION 'Interdiction de modification du rôle : seul un administrateur peut modifier un rôle utilisateur.';
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.validate_profile_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF public.is_privileged() THEN
    RETURN NEW;
  END IF;

  IF NEW.role = 'admin' THEN
    RAISE EXCEPTION 'Attribution du rôle admin interdite lors d’une inscription publique.';
  END IF;

  IF NEW.role NOT IN ('talent', 'organization', 'professional') THEN
    NEW.role := 'talent';
  END IF;

  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.prevent_self_verification()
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
    NEW.verification_status := 'unverified';
  ELSIF NEW.verification_status = 'verified'
    AND OLD.verification_status IS DISTINCT FROM 'verified' THEN
    RAISE EXCEPTION 'Seul un administrateur habilité peut certifier cette entité (verification_status = verified)';
  END IF;

  RETURN NEW;
END;
$$;

-- --------------------------------------------------------------------
-- 1. VIDÉOS : la modération reste réservée aux administrateurs
-- - À l'insertion, une vidéo démarre toujours en 'pending'.
-- - Le propriétaire ne peut pas changer moderation_status.
-- - Toute modification du contenu renvoie la vidéo en modération.
-- --------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_video_moderation()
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
    NEW.moderation_status := 'pending';
    RETURN NEW;
  END IF;

  IF NEW.moderation_status IS DISTINCT FROM OLD.moderation_status THEN
    RAISE EXCEPTION 'Seul un administrateur peut modérer une vidéo (moderation_status).';
  END IF;

  IF NEW.storage_path IS DISTINCT FROM OLD.storage_path
    OR NEW.storage_provider IS DISTINCT FROM OLD.storage_provider
    OR NEW.thumbnail_path IS DISTINCT FROM OLD.thumbnail_path
    OR NEW.title IS DISTINCT FROM OLD.title
    OR NEW.description IS DISTINCT FROM OLD.description THEN
    NEW.moderation_status := 'pending';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_protect_video_moderation
  BEFORE INSERT OR UPDATE ON public.talent_videos
  FOR EACH ROW EXECUTE FUNCTION public.protect_video_moderation();

-- --------------------------------------------------------------------
-- 2 & 3. COORDONNÉES PRIVÉES : autorisation du tuteur et consentement parental
-- - is_guardian_authorized et parental_consent_verified ne passent à TRUE
--   que par un administrateur.
-- - Changer l'identité ou les coordonnées du tuteur révoque l'autorisation
--   et le consentement : le nouveau tuteur doit être revalidé.
-- --------------------------------------------------------------------
DROP TRIGGER IF EXISTS trg_protect_guardian_authorization ON public.talent_private_contacts;

CREATE OR REPLACE FUNCTION public.protect_guardian_authorization()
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
    NEW.is_guardian_authorized := FALSE;
    NEW.parental_consent_verified := FALSE;
    RETURN NEW;
  END IF;

  IF NEW.is_guardian_authorized = TRUE AND OLD.is_guardian_authorized IS DISTINCT FROM TRUE THEN
    RAISE EXCEPTION 'Seul un administrateur peut valider l''autorisation légale d''un représentant ou tuteur (is_guardian_authorized).';
  END IF;

  IF NEW.parental_consent_verified = TRUE AND OLD.parental_consent_verified IS DISTINCT FROM TRUE THEN
    RAISE EXCEPTION 'Seul un administrateur peut valider le consentement parental (parental_consent_verified).';
  END IF;

  IF NEW.guardian_user_id IS DISTINCT FROM OLD.guardian_user_id
    OR NEW.guardian_name IS DISTINCT FROM OLD.guardian_name
    OR NEW.guardian_email IS DISTINCT FROM OLD.guardian_email
    OR NEW.guardian_phone IS DISTINCT FROM OLD.guardian_phone THEN
    NEW.is_guardian_authorized := FALSE;
    NEW.parental_consent_verified := FALSE;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_protect_guardian_authorization
  BEFORE INSERT OR UPDATE ON public.talent_private_contacts
  FOR EACH ROW EXECUTE FUNCTION public.protect_guardian_authorization();

-- --------------------------------------------------------------------
-- 4. CANDIDATURES : une candidature naît toujours au statut 'new'
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Talents can submit applications" ON public.applications;

CREATE POLICY "Talents can submit applications"
  ON public.applications FOR INSERT
  WITH CHECK (
    talent_id IN (SELECT id FROM public.talent_profiles WHERE user_id = auth.uid())
    AND status = 'new'
  );

-- --------------------------------------------------------------------
-- 5. DATE DE NAISSANCE : plus lisible par anon / authenticated
-- La colonne date_of_birth est retirée des droits de lecture. Les autres
-- colonnes restent soumises aux mêmes politiques RLS.
-- Conséquence côté client : un select('*') sur talent_profiles échoue pour
-- anon / authenticated ; lister les colonnes ou utiliser la vue ci-dessous.
-- L'écriture (INSERT / UPDATE de date_of_birth par le propriétaire) reste
-- possible.
-- --------------------------------------------------------------------
REVOKE SELECT ON public.talent_profiles FROM anon, authenticated;

GRANT SELECT (
  id, user_id, slug, gender, sport_id, discipline_id, primary_position_id,
  secondary_positions, region_id, city, dominant_side, height_cm, weight_kg,
  bio, current_organization_id, availability_status, verification_status,
  profile_visibility, created_at, updated_at
) ON public.talent_profiles TO anon, authenticated;

-- Vue de découverte : expose l'âge et le statut mineur, jamais la date.
-- Elle s'exécute avec les droits de son propriétaire (pas de
-- security_invoker) pour calculer l'âge ; elle reprend donc explicitement
-- le filtre de visibilité de la politique RLS de talent_profiles.
CREATE OR REPLACE VIEW public.talent_profiles_public
WITH (security_barrier = true) AS
  SELECT
    t.id, t.user_id, t.slug, t.gender, t.sport_id, t.discipline_id,
    t.primary_position_id, t.secondary_positions, t.region_id, t.city,
    t.dominant_side, t.height_cm, t.weight_kg, t.bio,
    t.current_organization_id, t.availability_status, t.verification_status,
    t.profile_visibility, t.created_at, t.updated_at,
    date_part('year', age(CURRENT_DATE, t.date_of_birth))::int AS age_years,
    public.is_talent_minor(t.date_of_birth) AS is_minor
  FROM public.talent_profiles t
  WHERE t.profile_visibility = 'public'
     OR (t.profile_visibility = 'registered_only' AND auth.role() = 'authenticated')
     OR t.user_id = auth.uid();

GRANT SELECT ON public.talent_profiles_public TO anon, authenticated;

-- Le talent relit sa propre date de naissance (formulaire d'édition).
CREATE OR REPLACE FUNCTION public.get_my_date_of_birth()
RETURNS DATE
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT date_of_birth FROM public.talent_profiles WHERE user_id = auth.uid();
$$;

REVOKE ALL ON FUNCTION public.get_my_date_of_birth() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_date_of_birth() TO authenticated;

-- --------------------------------------------------------------------
-- 6. CRÉATION DU PROFIL À L'INSCRIPTION
-- Avec la confirmation e-mail activée, signUp ne renvoie pas de session :
-- l'insertion client dans profiles échouait sur la RLS. Le profil est
-- désormais créé côté serveur à partir des métadonnées d'inscription.
-- Le rôle admin n'est jamais accepté depuis ces métadonnées (contrôlées par
-- le client).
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
BEGIN
  IF v_role IS NULL OR v_role NOT IN ('talent', 'organization', 'professional') THEN
    v_role := 'talent';
  END IF;

  INSERT INTO public.profiles (id, first_name, last_name, display_name, role)
  VALUES (NEW.id, v_first, v_last, NULLIF(trim(v_first || ' ' || v_last), ''), v_role)
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
