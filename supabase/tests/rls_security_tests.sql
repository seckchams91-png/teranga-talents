-- ====================================================================
-- SUITE DE TESTS DE SÉCURITÉ POSTGRESQL & RLS — TERANGA TALENTS
-- Exécutable sur PostgreSQL / Supabase CLI (psql / supabase db test)
-- ====================================================================

BEGIN;

-- En production, PostgREST pose request.jwt.claim.role='authenticated' pour tout
-- utilisateur connecté. auth.role() en dépend, et plusieurs policies SELECT le
-- vérifient ; un UPDATE ... WHERE applique aussi la policy SELECT. Sans ce claim,
-- un talent ne « voit » pas sa propre ligne et les triggers protecteurs ne se
-- déclenchent jamais. On reproduit donc le contexte de production ici.
SET LOCAL "request.jwt.claim.role" = 'authenticated';

-- ====================================================================
-- TEST 12: Calcul exact des bornes de is_talent_minor()
-- - Veille des 18 ans -> TRUE
-- - Jour des 18 ans -> FALSE
-- - Lendemain des 18 ans -> FALSE
-- ====================================================================
DO $$
DECLARE
  v_today DATE := CURRENT_DATE;
  v_dob_eve DATE := (v_today - INTERVAL '18 years' + INTERVAL '1 day')::date;
  v_dob_day DATE := (v_today - INTERVAL '18 years')::date;
  v_dob_next DATE := (v_today - INTERVAL '18 years' - INTERVAL '1 day')::date;
BEGIN
  -- Veille des 18 ans : la personne a 17 ans et 364 jours -> mineure (TRUE)
  ASSERT public.is_talent_minor(v_dob_eve) = TRUE,
    'TEST 12 ECHEC : La veille des 18 ans doit renvoyer TRUE';

  -- Jour exact des 18 ans : la personne a exactement 18 ans révolus -> majeure (FALSE)
  ASSERT public.is_talent_minor(v_dob_day) = FALSE,
    'TEST 12 ECHEC : Le jour des 18 ans doit renvoyer FALSE';

  -- Lendemain des 18 ans : la personne a 18 ans et 1 jour -> majeure (FALSE)
  ASSERT public.is_talent_minor(v_dob_next) = FALSE,
    'TEST 12 ECHEC : Le lendemain des 18 ans doit renvoyer FALSE';

  RAISE NOTICE 'TEST 12 REUSSI : Bornes is_talent_minor validées avec succès.';
END $$;

-- ====================================================================
-- FIXTURES POUR TESTS RLS
-- ====================================================================
INSERT INTO auth.users (id, email) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'talent.a@test.sn'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'talent.b@test.sn'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'org.a@test.sn'),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'org.b@test.sn'),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'pro.a@test.sn'),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'admin@test.sn')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.profiles (id, first_name, last_name, display_name, role) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Talent', 'A', 'Talent A', 'talent'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Talent', 'B', 'Talent B', 'talent'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Directeur', 'Org A', 'Org A', 'organization'),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'Directeur', 'Org B', 'Org B', 'organization'),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Coach', 'Pro', 'Coach Pro A', 'professional'),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'Super', 'Admin', 'Admin Test', 'admin')
-- on_auth_user_created a déjà créé un profil 'talent' : on impose le rôle de fixture.
ON CONFLICT (id) DO UPDATE SET
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  display_name = EXCLUDED.display_name,
  role = EXCLUDED.role;

INSERT INTO public.talent_profiles (id, user_id, slug, date_of_birth, sport_id, region_id, city, verification_status) VALUES
  ('11111111-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'talent-a', (CURRENT_DATE - INTERVAL '16 years')::date, 'sport-football', 'reg-dakar', 'Dakar', 'unverified'),
  ('11111111-0000-0000-0000-000000000002', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'talent-b', (CURRENT_DATE - INTERVAL '17 years')::date, 'sport-football', 'reg-thies', 'Thiès', 'unverified')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.talent_private_contacts (id, talent_id, private_phone, private_email, private_address, guardian_name, is_guardian_authorized) VALUES
  ('22222222-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000001', '+221770000001', 'prive.a@test.sn', 'Rue Dakar A', 'Tuteur A', FALSE),
  ('22222222-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000002', '+221770000002', 'prive.b@test.sn', 'Rue Thiès B', 'Tuteur B', FALSE)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.organizations (id, owner_user_id, slug, name, organization_type, description, region_id, city, verification_status) VALUES
  ('33333333-0000-0000-0000-000000000001', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'org-a', 'Organisation A', 'Club', 'Description A', 'reg-dakar', 'Dakar', 'unverified'),
  ('33333333-0000-0000-0000-000000000002', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'org-b', 'Organisation B', 'Club', 'Description B', 'reg-thies', 'Thiès', 'unverified')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.opportunities (id, organization_id, slug, type, title, description, sport_id, region_id, city, start_date, status) VALUES
  ('44444444-0000-0000-0000-000000000001', '33333333-0000-0000-0000-000000000001', 'opp-a', 'Détection', 'Détection Org A', 'Test', 'sport-football', 'reg-dakar', 'Dakar', CURRENT_DATE + 10, 'published'),
  ('44444444-0000-0000-0000-000000000002', '33333333-0000-0000-0000-000000000002', 'opp-b', 'Détection', 'Détection Org B', 'Test', 'sport-football', 'reg-thies', 'Thiès', CURRENT_DATE + 10, 'published')
ON CONFLICT (id) DO NOTHING;

-- Candidature de Talent A (mineur) chez Organisation A
INSERT INTO public.applications (id, opportunity_id, talent_id, status) VALUES
  ('55555555-0000-0000-0000-000000000001', '44444444-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000001', 'new')
ON CONFLICT (id) DO NOTHING;

-- Note interne d'Organisation B
INSERT INTO public.applications (id, opportunity_id, talent_id, status) VALUES
  ('55555555-0000-0000-0000-000000000002', '44444444-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000002', 'new')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.application_notes (id, application_id, author_user_id, content) VALUES
  ('66666666-0000-0000-0000-000000000001', '55555555-0000-0000-0000-000000000002', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'Note confidentielle interne Org B')
ON CONFLICT (id) DO NOTHING;

-- ====================================================================
-- TEST 1: Talent A lit son propre profil -> OK
-- ====================================================================
DO $$
DECLARE
  v_count INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  SELECT COUNT(*) INTO v_count
  FROM public.talent_profiles
  WHERE user_id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  ASSERT v_count = 1, 'TEST 1 ECHEC : Talent A doit pouvoir lire son propre profil';
  RAISE NOTICE 'TEST 1 REUSSI : Talent A lit son propre profil.';
END $$;

-- ====================================================================
-- TEST 2: Talent A tente de modifier Talent B -> REFUS (0 row updated)
-- ====================================================================
DO $$
DECLARE
  v_updated INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  UPDATE public.talent_profiles
  SET bio = 'Hacked by Talent A'
  WHERE user_id = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';

  GET DIAGNOSTICS v_updated = ROW_COUNT;
  ASSERT v_updated = 0, 'TEST 2 ECHEC : Talent A a pu modifier Talent B !';
  RAISE NOTICE 'TEST 2 REUSSI : Talent A ne peut pas modifier Talent B (0 ligne modifiée).';
END $$;

-- ====================================================================
-- TEST 3: Talent A tente de modifier profiles.role en admin -> REFUS
-- ====================================================================
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  BEGIN
    UPDATE public.profiles
    SET role = 'admin'
    WHERE id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

    RAISE EXCEPTION 'TEST 3 ECHEC : Le trigger d élévation de rôle n a pas levé d exception !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%Interdiction de modification du rôle%' THEN
      RAISE NOTICE 'TEST 3 REUSSI : Modification profiles.role bloquée par trigger.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- TEST 4: Signup public avec role=admin -> REFUS / NORMALISATION
-- ====================================================================
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = '99999999-9999-9999-9999-999999999999';

  BEGIN
    INSERT INTO public.profiles (id, first_name, last_name, display_name, role)
    VALUES ('99999999-9999-9999-9999-999999999999', 'Fake', 'Admin', 'Fake Admin', 'admin');

    RAISE EXCEPTION 'TEST 4 ECHEC : L attribution de role=admin à l insert public n a pas été bloquée !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%Attribution du rôle admin interdite%' THEN
      RAISE NOTICE 'TEST 4 REUSSI : Inscription avec role=admin bloquée par trigger.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- TEST 5: Utilisateur Anonymous tente de lire talent_private_contacts -> REFUS
-- ====================================================================
DO $$
DECLARE
  v_count INT;
BEGIN
  SET LOCAL ROLE anon;

  SELECT COUNT(*) INTO v_count FROM public.talent_private_contacts;
  ASSERT v_count = 0, 'TEST 5 ECHEC : Anonymous ne doit lire aucun contact privé !';
  RAISE NOTICE 'TEST 5 REUSSI : Anonymous lit 0 contact privé.';
END $$;

-- ====================================================================
-- TEST 6: Organisation A reçoit candidature d’un mineur puis tente SELECT
--         sur ses contacts privés -> REFUS (0 row)
-- ====================================================================
DO $$
DECLARE
  v_count INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'cccccccc-cccc-cccc-cccc-cccccccccccc'; -- Org A

  SELECT COUNT(*) INTO v_count
  FROM public.talent_private_contacts
  WHERE talent_id = '11111111-0000-0000-0000-000000000001';

  ASSERT v_count = 0, 'TEST 6 ECHEC : Organisation A a pu lire les coordonnées privées d un mineur candidat !';
  RAISE NOTICE 'TEST 6 REUSSI : Organisation A ne peut pas lire les coordonnées privées d un mineur.';
END $$;

-- ====================================================================
-- TEST 7: Organisation A tente de lire application_notes d Organisation B -> REFUS
-- ====================================================================
DO $$
DECLARE
  v_count INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'cccccccc-cccc-cccc-cccc-cccccccccccc'; -- Org A

  SELECT COUNT(*) INTO v_count
  FROM public.application_notes
  WHERE id = '66666666-0000-0000-0000-000000000001';

  ASSERT v_count = 0, 'TEST 7 ECHEC : Organisation A a pu lire les notes internes de l Organisation B !';
  RAISE NOTICE 'TEST 7 REUSSI : Organisation A ne lit aucune note d Organisation B.';
END $$;

-- ====================================================================
-- TEST 8: Talent tente de lire application_notes -> REFUS
-- ====================================================================
DO $$
DECLARE
  v_count INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'; -- Talent A

  SELECT COUNT(*) INTO v_count FROM public.application_notes;
  ASSERT v_count = 0, 'TEST 8 ECHEC : Un talent ne doit JAMAIS avoir accès à application_notes !';
  RAISE NOTICE 'TEST 8 REUSSI : Le talent ne peut lire aucune note de recrutement.';
END $$;

-- ====================================================================
-- TEST 9: Organisation tente de changer verification_status en verified -> REFUS
-- ====================================================================
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'cccccccc-cccc-cccc-cccc-cccccccccccc'; -- Org A

  BEGIN
    UPDATE public.organizations
    SET verification_status = 'verified'
    WHERE id = '33333333-0000-0000-0000-000000000001';

    RAISE EXCEPTION 'TEST 9 ECHEC : L auto-certification n a pas été bloquée par le trigger !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%Seul un administrateur habilité peut certifier%' THEN
      RAISE NOTICE 'TEST 9 REUSSI : Auto-certification de l Organisation bloquée par trigger.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- TEST 10: Vue public_profiles ne renvoie aucune colonne privée -> OK
-- ====================================================================
DO $$
DECLARE
  v_col_count INT;
BEGIN
  -- Vérifie que seules les colonnes publiques existent dans la vue
  SELECT COUNT(*) INTO v_col_count
  FROM information_schema.columns
  WHERE table_schema = 'public'
    AND table_name = 'public_profiles'
    AND column_name IN ('email', 'phone', 'address', 'password', 'private_phone', 'private_email');

  ASSERT v_col_count = 0, 'TEST 10 ECHEC : La vue public_profiles contient des colonnes privées !';
  RAISE NOTICE 'TEST 10 REUSSI : public_profiles ne contient aucune colonne privée.';
END $$;

-- ====================================================================
-- TEST 11: Professional n’obtient pas automatiquement les droits Organization -> OK
-- ====================================================================
DO $$
DECLARE
  v_opp_count INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- Pro A

  -- Le professionnel tente de modifier une opportunité d'Organisation A
  UPDATE public.opportunities
  SET title = 'Modifié par un tiers pro'
  WHERE id = '44444444-0000-0000-0000-000000000001';

  GET DIAGNOSTICS v_opp_count = ROW_COUNT;
  ASSERT v_opp_count = 0, 'TEST 11 ECHEC : Un professionnel a pu modifier l opportunité d une organisation !';
  RAISE NOTICE 'TEST 11 REUSSI : Le professionnel n hérite d aucun privilège organisation (0 opportunité modifiée).';
END $$;

-- ====================================================================
-- MIGRATION 6 — FIXTURES (session serveur : RESET ROLE)
-- ====================================================================
DO $$
BEGIN
  RESET ROLE;
  INSERT INTO public.talent_videos (id, talent_id, title, storage_path, moderation_status) VALUES
    ('77777777-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000001', 'Vidéo en attente', 'videos/a1.mp4', 'pending'),
    ('77777777-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000001', 'Vidéo approuvée', 'videos/a2.mp4', 'approved');

  -- Tuteur de Talent A validé par la plateforme
  UPDATE public.talent_private_contacts
  SET guardian_user_id = 'ffffffff-ffff-ffff-ffff-ffffffffffff',
      is_guardian_authorized = TRUE,
      parental_consent_verified = TRUE
  WHERE id = '22222222-0000-0000-0000-000000000001';
END $$;

-- ====================================================================
-- TEST 13: Un talent ne peut pas approuver sa propre vidéo -> REFUS
-- ====================================================================
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  BEGIN
    UPDATE public.talent_videos SET moderation_status = 'approved'
    WHERE id = '77777777-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'TEST 13 ECHEC : Un talent a pu approuver sa propre vidéo !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%Seul un administrateur peut modérer une vidéo%' THEN
      RAISE NOTICE 'TEST 13 REUSSI : Auto-approbation de vidéo bloquée.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- TEST 14: Vidéo insérée par un talent -> publiée d'office ('approved', migration 19)
-- ====================================================================
DO $$
DECLARE
  v_status TEXT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  INSERT INTO public.talent_videos (talent_id, title, storage_path, moderation_status)
  VALUES ('11111111-0000-0000-0000-000000000001', 'Nouvelle vidéo',
          'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa/a3a3a3a3a3a3a3a3.mp4', 'rejected')
  RETURNING moderation_status INTO v_status;

  ASSERT v_status = 'approved', 'TEST 14 ECHEC : La vidéo insérée n est pas publiée d office !';
  RAISE NOTICE 'TEST 14 REUSSI : Nouvelle vidéo publiée sans validation préalable.';
END $$;

-- ====================================================================
-- TEST 15: Un talent ne peut pas republier lui-même une vidéo retirée -> REFUS
-- ====================================================================
DO $$
DECLARE
  v_status TEXT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  BEGIN
    UPDATE public.talent_videos SET moderation_status = 'approved'
    WHERE id = '77777777-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'TEST 15 ECHEC : Un talent a changé lui-même le statut de modération !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%Seul un administrateur%' THEN
      RAISE NOTICE 'TEST 15 REUSSI : Statut de modération réservé aux administrateurs.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- TEST 16: Un talent ne peut pas valider le consentement parental -> REFUS
-- ====================================================================
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';

  BEGIN
    UPDATE public.talent_private_contacts SET parental_consent_verified = TRUE
    WHERE id = '22222222-0000-0000-0000-000000000002';
    RAISE EXCEPTION 'TEST 16 ECHEC : Un talent a pu valider son propre consentement parental !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%valider le consentement parental%' THEN
      RAISE NOTICE 'TEST 16 REUSSI : Auto-validation du consentement parental bloquée.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- TEST 17: Changer de tuteur révoque l'autorisation et le consentement
-- ====================================================================
DO $$
DECLARE
  v_authorized BOOLEAN;
  v_consent BOOLEAN;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  UPDATE public.talent_private_contacts
  SET guardian_user_id = 'cccccccc-cccc-cccc-cccc-cccccccccccc'
  WHERE id = '22222222-0000-0000-0000-000000000001'
  RETURNING is_guardian_authorized, parental_consent_verified INTO v_authorized, v_consent;

  ASSERT v_authorized = FALSE AND v_consent = FALSE,
    'TEST 17 ECHEC : Le nouveau tuteur hérite de l autorisation du précédent !';

  -- Le compte substitué ne doit pas accéder aux coordonnées privées
  SET LOCAL "request.jwt.claim.sub" = 'cccccccc-cccc-cccc-cccc-cccccccccccc';
  ASSERT NOT EXISTS (
    SELECT 1 FROM public.talent_private_contacts WHERE id = '22222222-0000-0000-0000-000000000001'
  ), 'TEST 17 ECHEC : Le tuteur substitué lit les coordonnées privées !';

  RAISE NOTICE 'TEST 17 REUSSI : Changement de tuteur révoque l autorisation.';
END $$;

-- ====================================================================
-- TEST 18: Candidature créée avec un statut avancé -> REFUS
-- ====================================================================
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  BEGIN
    INSERT INTO public.applications (opportunity_id, talent_id, status)
    VALUES ('44444444-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000001', 'invited');
    RAISE EXCEPTION 'TEST 18 ECHEC : Une candidature a été créée au statut invited !';
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE NOTICE 'TEST 18 REUSSI : Candidature au statut avancé refusée par la RLS.';
  END;
END $$;

-- ====================================================================
-- TEST 19: date_of_birth illisible publiquement ; la vue expose l'âge
-- ====================================================================
DO $$
DECLARE
  v_minor BOOLEAN;
  v_age INT;
BEGIN
  SET LOCAL ROLE anon;
  SET LOCAL "request.jwt.claim.sub" = '';

  BEGIN
    PERFORM date_of_birth FROM public.talent_profiles;
    RAISE EXCEPTION 'TEST 19 ECHEC : anon lit date_of_birth !';
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;

  SELECT is_minor, age_years INTO v_minor, v_age
  FROM public.talent_profiles_public WHERE slug = 'talent-a';

  ASSERT v_minor = TRUE AND v_age = 16, 'TEST 19 ECHEC : La vue publique ne calcule pas l âge / le statut mineur !';
  RAISE NOTICE 'TEST 19 REUSSI : Date de naissance masquée, âge exposé par la vue.';
END $$;

-- ====================================================================
-- TEST 20: Profil créé à l'inscription, sans rôle admin depuis les métadonnées
-- ====================================================================
DO $$
DECLARE
  v_role TEXT;
BEGIN
  RESET ROLE;
  INSERT INTO auth.users (id, email, raw_user_meta_data) VALUES (
    '88888888-8888-8888-8888-888888888888', 'nouveau@test.sn',
    '{"first_name": "Nouveau", "last_name": "Compte", "role": "admin"}'::jsonb
  );

  SELECT role INTO v_role FROM public.profiles WHERE id = '88888888-8888-8888-8888-888888888888';
  ASSERT v_role = 'talent', 'TEST 20 ECHEC : Profil absent ou rôle admin accepté depuis les métadonnées !';
  RAISE NOTICE 'TEST 20 REUSSI : Profil créé automatiquement avec un rôle non privilégié.';
END $$;

-- ====================================================================
-- TEST 21: Un talent référence le fichier d'un autre utilisateur -> REFUS
-- ====================================================================
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  BEGIN
    INSERT INTO public.talent_videos (talent_id, title, storage_provider, storage_path)
    VALUES ('11111111-0000-0000-0000-000000000001', 'Vol', 'supabase',
            'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb/abcdef1234567890.mp4');
    RAISE EXCEPTION 'TEST 21 ECHEC : Un talent a pu pointer vers le fichier d un autre !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%Chemin de vidéo invalide%' THEN
      RAISE NOTICE 'TEST 21 REUSSI : Fichier d un autre utilisateur refusé.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- TEST 22: Envoi normal -> en conversion et en attente, miniature ignorée
-- ====================================================================
DO $$
DECLARE
  v_processing TEXT;
  v_moderation TEXT;
  v_thumb TEXT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  INSERT INTO public.talent_videos
    (id, talent_id, title, storage_provider, storage_path, thumbnail_path,
     processing_status, moderation_status)
  VALUES ('77777777-0000-0000-0000-000000000021', '11111111-0000-0000-0000-000000000001',
          'Mon match', 'supabase',
          'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa/abcdef1234567890.mov',
          'autre/fichier.jpg', 'ready', 'approved')
  RETURNING processing_status, moderation_status, thumbnail_path
  INTO v_processing, v_moderation, v_thumb;

  ASSERT v_processing = 'uploaded' AND v_moderation = 'approved' AND v_thumb IS NULL,
    'TEST 22 ECHEC : L envoi n a pas été placé en conversion !';
  RAISE NOTICE 'TEST 22 REUSSI : Envoi placé en conversion, publié une fois prêt.';
END $$;

-- ====================================================================
-- TEST 23: Le talent se déclare « prêt » lui-même -> REFUS
-- ====================================================================
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

  BEGIN
    UPDATE public.talent_videos SET processing_status = 'ready'
    WHERE id = '77777777-0000-0000-0000-000000000021';
    RAISE EXCEPTION 'TEST 23 ECHEC : Un talent a pu modifier l état de conversion !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%champs techniques%' THEN
      RAISE NOTICE 'TEST 23 REUSSI : État de conversion non modifiable par le talent.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- TEST 24: Candidature sur une offre non publiée (brouillon) -> REFUS
-- ====================================================================
RESET ROLE;
INSERT INTO public.opportunities (id, organization_id, slug, type, title, description, sport_id, region_id, city, start_date, status) VALUES
  ('44444444-0000-0000-0000-000000000024', '33333333-0000-0000-0000-000000000001', 'opp-brouillon', 'Essai', 'Brouillon', 'Test', 'sport-football', 'reg-dakar', 'Dakar', CURRENT_DATE + 10, 'draft');

DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';

  BEGIN
    INSERT INTO public.applications (opportunity_id, talent_id, status)
    VALUES ('44444444-0000-0000-0000-000000000024', '11111111-0000-0000-0000-000000000002', 'new');
    RAISE EXCEPTION 'TEST 24 ECHEC : Candidature acceptée sur une offre en brouillon !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%row-level security%' THEN
      RAISE NOTICE 'TEST 24 REUSSI : Candidature refusée sur une offre non publiée.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- TEST 25: Une structure réécrit le message d'une candidature reçue -> REFUS
-- ====================================================================
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'cccccccc-cccc-cccc-cccc-cccccccccccc'; -- Org A

  BEGIN
    UPDATE public.applications SET message = 'Message falsifié'
    WHERE id = '55555555-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'TEST 25 ECHEC : La structure a pu modifier le message du candidat !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%Seul le statut%' THEN
      RAISE NOTICE 'TEST 25 REUSSI : La structure ne peut modifier que le statut.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- ====================================================================
-- MESSAGERIE (migration 15)
-- Fixture : un talent MAJEUR (talent-c). talent-a (16 ans) est mineur.
-- ====================================================================
RESET ROLE;
INSERT INTO auth.users (id, email) VALUES
  ('99999999-9999-9999-9999-999999999999', 'talent.c@test.sn')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.profiles (id, first_name, last_name, display_name, role) VALUES
  ('99999999-9999-9999-9999-999999999999', 'Talent', 'C', 'Talent C', 'talent')
ON CONFLICT (id) DO UPDATE SET role = EXCLUDED.role, display_name = EXCLUDED.display_name;
INSERT INTO public.talent_profiles (id, user_id, slug, date_of_birth, sport_id, region_id, city, verification_status) VALUES
  ('11111111-0000-0000-0000-000000000009', '99999999-9999-9999-9999-999999999999', 'talent-c', (CURRENT_DATE - INTERVAL '22 years')::date, 'sport-football', 'reg-dakar', 'Dakar', 'unverified')
ON CONFLICT (id) DO NOTHING;

-- TEST 26: écrire directement à un talent mineur -> REFUS
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- Pro A
  BEGIN
    PERFORM public.start_conversation('talent-a');
    RAISE EXCEPTION 'TEST 26 ECHEC : Conversation ouverte avec un mineur !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%mineur%' THEN
      RAISE NOTICE 'TEST 26 REUSSI : Aucune messagerie directe vers un mineur.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- TEST 27: un membre écrit à un talent majeur, le talent lit le message
DO $$
DECLARE v_conv UUID; v_n INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- Pro A
  v_conv := public.start_conversation('talent-c');
  INSERT INTO public.messages (conversation_id, sender_id, body)
  VALUES (v_conv, 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Bonjour, détection samedi ?');
  ASSERT public.start_conversation('talent-c') = v_conv,
    'TEST 27 ECHEC : une seconde conversation a été créée';

  SET LOCAL "request.jwt.claim.sub" = '99999999-9999-9999-9999-999999999999'; -- Talent C
  SELECT count(*) INTO v_n FROM public.messages WHERE conversation_id = v_conv;
  ASSERT v_n = 1, 'TEST 27 ECHEC : le talent ne voit pas le message reçu';
  RAISE NOTICE 'TEST 27 REUSSI : Conversation ouverte, message reçu et lu par le talent.';
END $$;

-- TEST 28: un tiers ne lit pas la conversation et ne peut pas y écrire
DO $$
DECLARE v_conv UUID; v_n INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- Pro A (membre)
  SELECT id INTO v_conv FROM public.conversations
   WHERE user_a = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee' AND user_b = '99999999-9999-9999-9999-999999999999';
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'; -- Talent B, étranger
  SELECT count(*) INTO v_n FROM public.messages WHERE conversation_id = v_conv;
  ASSERT v_n = 0, 'TEST 28 ECHEC : un tiers lit les messages d autrui !';
  SELECT count(*) INTO v_n FROM public.conversations WHERE id = v_conv;
  ASSERT v_n = 0, 'TEST 28 ECHEC : un tiers voit la conversation d autrui !';
  BEGIN
    INSERT INTO public.messages (conversation_id, sender_id, body)
    VALUES (v_conv, 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Intrusion');
    RAISE EXCEPTION 'TEST 28 ECHEC : un tiers a écrit dans la conversation !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%row-level security%' THEN
      RAISE NOTICE 'TEST 28 REUSSI : Conversation invisible et fermée aux tiers.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- TEST 29: usurpation de l expéditeur -> REFUS
DO $$
DECLARE v_conv UUID;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- Pro A
  SELECT id INTO v_conv FROM public.conversations
   WHERE user_a = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee' AND user_b = '99999999-9999-9999-9999-999999999999';
  ASSERT v_conv IS NOT NULL, 'TEST 29 : conversation de test introuvable';
  BEGIN
    INSERT INTO public.messages (conversation_id, sender_id, body)
    VALUES (v_conv, '99999999-9999-9999-9999-999999999999', 'Faux message du talent');
    RAISE EXCEPTION 'TEST 29 ECHEC : message envoyé au nom d un autre !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%row-level security%' THEN
      RAISE NOTICE 'TEST 29 REUSSI : Impossible d écrire au nom d un autre membre.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- TEST 30: demande au représentant légal : réservée aux mineurs, invisible du mineur
DO $$
DECLARE v_n INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- Pro A
  PERFORM public.request_guardian_contact('talent-a', 'Nous organisons une détection samedi à Dakar.');
  BEGIN
    PERFORM public.request_guardian_contact('talent-c', 'Demande vers un majeur, refusée.');
    RAISE EXCEPTION 'TEST 30 ECHEC : demande au représentant acceptée pour un majeur';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM NOT LIKE '%mineurs%' THEN RAISE; END IF;
  END;
  SET LOCAL "request.jwt.claim.sub" = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'; -- le mineur lui-même
  SELECT count(*) INTO v_n FROM public.guardian_contact_requests;
  ASSERT v_n = 0, 'TEST 30 ECHEC : le mineur voit les demandes le concernant !';
  RAISE NOTICE 'TEST 30 REUSSI : Demande transmise au représentant, invisible du mineur.';
END $$;

-- ====================================================================
-- PHOTOS (migration 20)
-- ====================================================================
-- TEST 31: publier une photo au nom d'un autre membre -> REFUS
DO $$
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- Pro A
  BEGIN
    INSERT INTO public.user_photos (user_id, storage_path)
    VALUES ('99999999-9999-9999-9999-999999999999', '99999999-9999-9999-9999-999999999999/x.jpg');
    RAISE EXCEPTION 'TEST 31 ECHEC : photo publiée au nom d un autre !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM LIKE '%row-level security%' THEN
      RAISE NOTICE 'TEST 31 REUSSI : Impossible de publier au nom d un autre membre.';
    ELSE
      RAISE;
    END IF;
  END;
END $$;

-- TEST 32: photo publiée d'office ; un autre membre ne peut pas la supprimer
DO $$
DECLARE v_status TEXT; v_id UUID; v_n INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = '99999999-9999-9999-9999-999999999999'; -- Talent C
  INSERT INTO public.user_photos (user_id, storage_path, moderation_status)
  VALUES ('99999999-9999-9999-9999-999999999999', '99999999-9999-9999-9999-999999999999/match.jpg', 'rejected')
  RETURNING id, moderation_status INTO v_id, v_status;
  ASSERT v_status = 'approved', 'TEST 32 ECHEC : la photo n est pas publiée d office';

  SET LOCAL "request.jwt.claim.sub" = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'; -- Talent B, étranger
  DELETE FROM public.user_photos WHERE id = v_id;
  SELECT count(*) INTO v_n FROM public.user_photos WHERE id = v_id;
  ASSERT v_n = 1, 'TEST 32 ECHEC : un autre membre a supprimé la photo !';
  RAISE NOTICE 'TEST 32 REUSSI : Photo publiée d office, supprimable seulement par son auteur.';
END $$;

-- TEST 33: un membre ne peut pas retirer / modérer une photo -> sans effet
DO $$
DECLARE v_n INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
  UPDATE public.user_photos SET moderation_status = 'rejected'
  WHERE storage_path = '99999999-9999-9999-9999-999999999999/match.jpg';
  GET DIAGNOSTICS v_n = ROW_COUNT;
  ASSERT v_n = 0, 'TEST 33 ECHEC : un membre a modéré une photo !';
  RAISE NOTICE 'TEST 33 REUSSI : Modération des photos réservée aux administrateurs.';
END $$;

-- ====================================================================
-- TEST 34: suppression de compte (migration 23) : seul son propre compte
-- ====================================================================
DO $$
DECLARE v_n INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = '99999999-9999-9999-9999-999999999999'; -- Talent C
  PERFORM public.delete_my_account();
  RESET ROLE;
  SELECT count(*) INTO v_n FROM public.profiles WHERE id = '99999999-9999-9999-9999-999999999999';
  ASSERT v_n = 0, 'TEST 34 ECHEC : le profil existe encore après suppression';
  SELECT count(*) INTO v_n FROM public.profiles WHERE id = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
  ASSERT v_n = 1, 'TEST 34 ECHEC : un autre compte a été touché !';
  RAISE NOTICE 'TEST 34 REUSSI : Un membre supprime son propre compte, et lui seul.';
END $$;

-- ====================================================================
-- SIGNALEMENTS ET BLOCAGES (migration 24)
-- ====================================================================
-- TEST 35: un membre signale ; il ne voit pas les signalements (admins seuls)
DO $$
DECLARE v_n INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
  INSERT INTO public.content_reports (reporter_id, target_type, target_id, reason)
  VALUES ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'profile', 'talent-a', 'spam');
  SELECT count(*) INTO v_n FROM public.content_reports;
  ASSERT v_n = 0, 'TEST 35 ECHEC : un membre lit les signalements !';
  BEGIN
    INSERT INTO public.content_reports (reporter_id, target_type, target_id, reason)
    VALUES ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'profile', 'talent-b', 'spam');
    RAISE EXCEPTION 'TEST 35 ECHEC : signalement au nom d un autre accepté';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM NOT LIKE '%row-level security%' THEN RAISE; END IF;
  END;
  RAISE NOTICE 'TEST 35 REUSSI : Signalement possible, lecture réservée aux administrateurs.';
END $$;

-- TEST 36: après un blocage, plus aucun message possible entre les deux membres
DO $$
DECLARE v_conv UUID;
BEGIN
  RESET ROLE;
  INSERT INTO auth.users (id, email) VALUES ('88888888-8888-8888-8888-888888888888', 'talent.d@test.sn') ON CONFLICT (id) DO NOTHING;
  INSERT INTO public.talent_profiles (id, user_id, slug, date_of_birth, sport_id, region_id, city)
  VALUES ('11111111-0000-0000-0000-000000000008', '88888888-8888-8888-8888-888888888888', 'talent-d', (CURRENT_DATE - INTERVAL '25 years')::date, 'sport-football', 'reg-dakar', 'Dakar')
  ON CONFLICT (id) DO NOTHING;
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- Pro A
  v_conv := public.start_conversation('talent-d');
  SET LOCAL "request.jwt.claim.sub" = '88888888-8888-8888-8888-888888888888'; -- Talent D bloque Pro A
  INSERT INTO public.user_blocks (blocker_id, blocked_id) VALUES ('88888888-8888-8888-8888-888888888888', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee');
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee';
  BEGIN
    INSERT INTO public.messages (conversation_id, sender_id, body) VALUES (v_conv, 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Encore moi');
    RAISE EXCEPTION 'TEST 36 ECHEC : message envoyé malgré le blocage !';
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM NOT LIKE '%ne pouvez plus échanger%' THEN RAISE; END IF;
  END;
  RAISE NOTICE 'TEST 36 REUSSI : Plus aucun message après un blocage.';
END $$;

-- TEST 37: un membre ne voit pas les blocages des autres
DO $$
DECLARE v_n INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- le membre bloqué
  SELECT count(*) INTO v_n FROM public.user_blocks;
  ASSERT v_n = 0, 'TEST 37 ECHEC : un membre voit qu il a été bloqué !';
  RAISE NOTICE 'TEST 37 REUSSI : Les blocages restent privés.';
END $$;

-- TEST 38: jetons push : enregistrement par le membre, invisibles pour les autres
DO $$
DECLARE v_n INT;
BEGIN
  SET LOCAL ROLE authenticated;
  SET LOCAL "request.jwt.claim.sub" = '88888888-8888-8888-8888-888888888888'; -- Talent D
  PERFORM public.register_push_token('jeton-test-talent-d-0123456789', 'android');
  SELECT count(*) INTO v_n FROM public.push_tokens;
  ASSERT v_n = 1, 'TEST 38 ECHEC : le membre ne voit pas son jeton';
  SET LOCAL "request.jwt.claim.sub" = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'; -- Pro A
  SELECT count(*) INTO v_n FROM public.push_tokens;
  ASSERT v_n = 0, 'TEST 38 ECHEC : un membre voit les jetons d un autre !';
  BEGIN
    INSERT INTO public.push_tokens (token, user_id, platform)
    VALUES ('jeton-pirate-0123456789-abcdef', '88888888-8888-8888-8888-888888888888', 'ios');
    RAISE EXCEPTION 'TEST 38 ECHEC : jeton ajouté au nom d un autre !';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  RAISE NOTICE 'TEST 38 REUSSI : Jetons push privés, enregistrement limité à son compte.';
END $$;

ROLLBACK;
