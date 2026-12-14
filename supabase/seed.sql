-- ====================================================================
-- SEED DATA: Teranga Talents Demo Dataset
-- All data is strictly demonstrative (is_demo = TRUE)
-- NO fake claims on real Senegalese clubs
-- ====================================================================

-- 1. PROFILES (Demo accounts)
INSERT INTO public.profiles (id, first_name, last_name, display_name, avatar_url, role) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Directeur', 'Académie Teranga', 'Académie Teranga Démo', NULL, 'organization'),
  ('22222222-2222-2222-2222-222222222222', 'Responsable', 'Centre Thiès', 'Centre Sportif Thiès Démo', NULL, 'organization'),
  ('33333333-3333-3333-3333-333333333333', 'Président', 'Club Dakar', 'Club Dakar Démo', NULL, 'organization'),
  ('44444444-4444-4444-4444-444444444444', 'Amadou', 'Sall', 'Coach Amadou Sall', NULL, 'professional'),
  ('55555555-5555-5555-5555-555555555555', 'Scout', 'Sénégal', 'Agence Scouting Sénégal', NULL, 'professional'),
  ('66666666-6666-6666-6666-666666666666', 'Mamadou', 'Diop', 'Mamadou Diop', NULL, 'talent'),
  ('77777777-7777-7777-7777-777777777777', 'Ousmane', 'Sarr', 'Ousmane Sarr', NULL, 'talent')
ON CONFLICT (id) DO NOTHING;

-- 2. ORGANIZATIONS
INSERT INTO public.organizations (
  id, owner_user_id, slug, name, organization_type, description, mission,
  sport_id, region_id, city, professional_email, professional_phone,
  founded_year, verification_status, is_demo
) VALUES
  (
    'a1111111-1111-1111-1111-111111111111',
    '11111111-1111-1111-1111-111111111111',
    'academie-teranga-demo',
    'Académie Teranga Démo',
    'Académie',
    'Centre d''excellence et de formation dédié à l''éclosion des jeunes talents sportifs sénégalais.',
    'Détecter, former et propulser les jeunes footballeurs vers le professionnalisme en leur garantissant un encadrement éthique et sécurisé.',
    'sport-football',
    'reg-thies',
    'Thiès',
    'contact@academie-teranga-demo.sn',
    '+221 33 951 00 00',
    2018,
    'verified',
    TRUE
  ),
  (
    'a2222222-2222-2222-2222-222222222222',
    '22222222-2222-2222-2222-222222222222',
    'centre-sportif-thies-demo',
    'Centre Sportif Thiès Démo',
    'Centre de formation',
    'Centre d’entraînement et de formation axé sur le développement athlétique et technique des jeunes joueurs de la région de Thiès.',
    'Offrir un parcours sportif rigoureux et un encadrement éducatif adapté aux jeunes espoirs.',
    'sport-football',
    'reg-thies',
    'Thiès',
    'contact@centre-sportif-thies-demo.sn',
    '+221 33 952 11 22',
    2016,
    'verified',
    TRUE
  ),
  (
    'a3333333-3333-3333-3333-333333333333',
    '33333333-3333-3333-3333-333333333333',
    'club-dakar-demo',
    'Club Dakar Démo',
    'Club professionnel',
    'Club omnisports de la capitale sénégalaise, engagé dans la promotion de l’excellence sportive et la compétition régionale et nationale.',
    'Représenter Dakar dans les compétitions majeures et former la relève sportive locale.',
    'sport-football',
    'reg-dakar',
    'Dakar',
    'contact@club-dakar-demo.sn',
    '+221 33 824 55 66',
    2012,
    'verified',
    TRUE
  )
ON CONFLICT (id) DO NOTHING;

-- 3. PROFESSIONALS
INSERT INTO public.professional_profiles (
  id, user_id, slug, professional_type, bio, sport_id, region_id, city, verification_status, is_demo
) VALUES
  (
    'b4444444-4444-4444-4444-444444444444',
    '44444444-4444-4444-4444-444444444444',
    'coach-amadou-sall-demo',
    'coach',
    'Préparateur athlétique spécialisé en explosivité et réathlétisation pour footballeurs de haut niveau.',
    'sport-football',
    'reg-dakar',
    'Dakar',
    'verified',
    TRUE
  ),
  (
    'b5555555-5555-5555-5555-555555555555',
    '55555555-5555-5555-5555-555555555555',
    'agence-scouting-senegal-demo',
    'scout',
    'Cabinet d’analyse vidéo et de détection de talents pour championnats nationaux en Afrique de l’Ouest.',
    'sport-football',
    'reg-dakar',
    'Dakar',
    'unverified',
    TRUE
  )
ON CONFLICT (id) DO NOTHING;

-- 4. TALENTS (With Date of Birth, NOT just age)
INSERT INTO public.talent_profiles (
  id, user_id, slug, date_of_birth, gender, sport_id, discipline_id,
  primary_position_id, secondary_positions, region_id, city,
  dominant_side, height_cm, weight_kg, bio, current_organization_id,
  availability_status, verification_status, profile_visibility
) VALUES
  (
    'c6666666-6666-6666-6666-666666666666',
    '66666666-6666-6666-6666-666666666666',
    'mamadou-diop',
    '2008-05-14', -- 17 ans -> mineur
    'M',
    'sport-football',
    'disc-football-11',
    'pos-fb-bu',
    ARRAY['Ailier droit'],
    'reg-dakar',
    'Dakar',
    'Droit',
    178,
    72,
    'Attaquant vif et efficace dans la surface. 22 buts marqués lors de la dernière saison U17.',
    'a3333333-3333-3333-3333-333333333333',
    'Recherche un agent',
    'verified',
    'public'
  ),
  (
    'c7777777-7777-7777-7777-777777777777',
    '77777777-7777-7777-7777-777777777777',
    'ousmane-sarr',
    '2009-02-18', -- 16 ans -> mineur
    'M',
    'sport-football',
    'disc-football-11',
    'pos-fb-md',
    ARRAY['Milieu central'],
    'reg-thies',
    'Thiès',
    'Gauche',
    174,
    68,
    'Milieu récupérateur endurant, excellente relance courte et lecture des trajectoires.',
    'a1111111-1111-1111-1111-111111111111',
    'Sous contrat',
    'verified',
    'public'
  )
ON CONFLICT (id) DO NOTHING;

-- 5. MINOR PRIVATE CONTACTS (Separated from public profiles)
INSERT INTO public.talent_private_contacts (
  talent_id, private_phone, private_email, private_address,
  guardian_name, guardian_relationship, guardian_phone, guardian_email, parental_consent_verified
) VALUES
  (
    'c6666666-6666-6666-6666-666666666666',
    '+221 77 000 00 01',
    'mamadou.prive@exemple.sn',
    'Quartier Médina, Dakar',
    'Ibrahima Diop',
    'Père',
    '+221 77 111 22 33',
    'ibrahima.diop.parent@exemple.sn',
    TRUE
  ),
  (
    'c7777777-7777-7777-7777-777777777777',
    '+221 77 000 00 02',
    'ousmane.prive@exemple.sn',
    'Quartier Escale, Thiès',
    'Mariama Sarr',
    'Mère',
    '+221 77 222 33 44',
    'mariama.sarr.parent@exemple.sn',
    TRUE
  )
ON CONFLICT (talent_id) DO NOTHING;

-- 6. OPPORTUNITIES
INSERT INTO public.opportunities (
  id, organization_id, slug, type, title, sport_id, region_id, city,
  start_date, application_deadline, minimum_age, maximum_age, places,
  description, status, is_demo
) VALUES
  (
    'd1111111-1111-1111-1111-111111111111',
    'a1111111-1111-1111-1111-111111111111',
    'detection-u17-avants-centres-ailiers',
    'Détection',
    'Détection U17 — Avant-centres & Ailiers',
    'sport-football',
    'reg-thies',
    'Thiès',
    '2026-10-15',
    '2026-10-10',
    16,
    17,
    20,
    'Détection ouverte aux talents U17 de la région de Thiès et au-delà. Programme de perfectionnement intensif.',
    'published',
    TRUE
  ),
  (
    'd2222222-2222-2222-2222-222222222222',
    'a3333333-3333-3333-3333-333333333333',
    'recrutement-milieux-defensifs-u20',
    'Recrutement',
    'Recrutement — Milieux défensifs U20',
    'sport-football',
    'reg-dakar',
    'Dakar',
    '2027-01-10',
    '2026-12-20',
    18,
    20,
    3,
    'Recherche de milieux de terrain à vocation défensive pour intégrer le groupe de compétition.',
    'published',
    TRUE
  )
ON CONFLICT (id) DO NOTHING;

-- 7. APPLICATIONS
INSERT INTO public.applications (
  id, opportunity_id, talent_id, message, status, submitted_at
) VALUES
  (
    'e1111111-1111-1111-1111-111111111111',
    'd1111111-1111-1111-1111-111111111111',
    'c6666666-6666-6666-6666-666666666666',
    'Très motivé à l’idée d’intégrer l’Académie Teranga Démo. J’ai inscrit 22 buts cette saison.',
    'shortlisted',
    NOW() - INTERVAL '5 days'
  )
ON CONFLICT (id) DO NOTHING;

-- 8. APPLICATION NOTE (Strictly confidential)
INSERT INTO public.application_notes (
  id, application_id, author_user_id, content
) VALUES
  (
    'f1111111-1111-1111-1111-111111111111',
    'e1111111-1111-1111-1111-111111111111',
    '11111111-1111-1111-1111-111111111111',
    'Excellente pointe de vitesse constatée sur la vidéo 1. Priorité pour le match d’opposition.'
  )
ON CONFLICT (id) DO NOTHING;
