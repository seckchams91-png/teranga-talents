-- ====================================================================
-- MIGRATION 8: Création du profil sportif à l'inscription
-- La confirmation e-mail étant activée, signUp ne renvoie pas de session :
-- le client ne peut pas insérer dans talent_profiles (RLS = auth.uid()).
-- On crée donc la ligne côté serveur, dans le même trigger que profiles,
-- à partir des métadonnées d'inscription (sport_id, region_id, city,
-- date_of_birth, position_id). L'opération est encapsulée : une donnée
-- manquante ou invalide n'échoue jamais l'inscription (le sportif pourra
-- compléter son profil ensuite).
-- ====================================================================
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

  RETURN NEW;
END;
$$;
