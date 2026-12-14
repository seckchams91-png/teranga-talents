-- ====================================================================
-- MIGRATION 7: Sports complémentaires + postes/spécialités
-- Le formulaire d'inscription propose 12 sports ; seuls 4 étaient en base.
-- On ajoute les 8 manquants et leurs postes pour que talent_profiles.sport_id
-- (clé étrangère) accepte tous les choix, et que les listes de postes soient
-- complètes et servies depuis la base.
-- ====================================================================

INSERT INTO public.sports (id, name, slug) VALUES
  ('sport-handball', 'Handball', 'handball'),
  ('sport-volleyball', 'Volleyball', 'volleyball'),
  ('sport-judo', 'Judo', 'judo'),
  ('sport-taekwondo', 'Taekwondo', 'taekwondo'),
  ('sport-natation', 'Natation', 'natation'),
  ('sport-tennis', 'Tennis', 'tennis'),
  ('sport-cyclisme', 'Cyclisme', 'cyclisme'),
  ('sport-parasport', 'Parasport', 'parasport')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.positions_specialties (id, sport_id, name, category) VALUES
  -- Handball
  ('pos-hb-gardien', 'sport-handball', 'Gardien', 'Gardien'),
  ('pos-hb-ailier-g', 'sport-handball', 'Ailier gauche', 'Aile'),
  ('pos-hb-ailier-d', 'sport-handball', 'Ailier droit', 'Aile'),
  ('pos-hb-arriere-g', 'sport-handball', 'Arrière gauche', 'Arrière'),
  ('pos-hb-arriere-d', 'sport-handball', 'Arrière droit', 'Arrière'),
  ('pos-hb-demi-centre', 'sport-handball', 'Demi-centre', 'Centre'),
  ('pos-hb-pivot', 'sport-handball', 'Pivot', 'Pivot'),
  -- Volleyball
  ('pos-vb-passeur', 'sport-volleyball', 'Passeur', 'Général'),
  ('pos-vb-central', 'sport-volleyball', 'Central', 'Général'),
  ('pos-vb-recept', 'sport-volleyball', 'Réceptionneur-attaquant', 'Général'),
  ('pos-vb-pointu', 'sport-volleyball', 'Pointu', 'Général'),
  ('pos-vb-libero', 'sport-volleyball', 'Libéro', 'Général'),
  -- Judo (catégories de poids, seniors)
  ('pos-judo-60', 'sport-judo', '-60 kg', 'Catégorie'),
  ('pos-judo-66', 'sport-judo', '-66 kg', 'Catégorie'),
  ('pos-judo-73', 'sport-judo', '-73 kg', 'Catégorie'),
  ('pos-judo-81', 'sport-judo', '-81 kg', 'Catégorie'),
  ('pos-judo-90', 'sport-judo', '-90 kg', 'Catégorie'),
  ('pos-judo-100', 'sport-judo', '-100 kg', 'Catégorie'),
  ('pos-judo-100p', 'sport-judo', '+100 kg', 'Catégorie'),
  -- Taekwondo
  ('pos-tkd-54', 'sport-taekwondo', '-54 kg', 'Catégorie'),
  ('pos-tkd-58', 'sport-taekwondo', '-58 kg', 'Catégorie'),
  ('pos-tkd-68', 'sport-taekwondo', '-68 kg', 'Catégorie'),
  ('pos-tkd-80', 'sport-taekwondo', '-80 kg', 'Catégorie'),
  ('pos-tkd-80p', 'sport-taekwondo', '+80 kg', 'Catégorie'),
  -- Natation
  ('pos-nat-libre', 'sport-natation', 'Nage libre', 'Nage'),
  ('pos-nat-dos', 'sport-natation', 'Dos', 'Nage'),
  ('pos-nat-brasse', 'sport-natation', 'Brasse', 'Nage'),
  ('pos-nat-papillon', 'sport-natation', 'Papillon', 'Nage'),
  ('pos-nat-4n', 'sport-natation', '4 nages', 'Nage'),
  -- Tennis
  ('pos-tennis-simple', 'sport-tennis', 'Simple', 'Général'),
  ('pos-tennis-double', 'sport-tennis', 'Double', 'Général'),
  -- Cyclisme
  ('pos-cyc-route', 'sport-cyclisme', 'Route', 'Discipline'),
  ('pos-cyc-piste', 'sport-cyclisme', 'Piste', 'Discipline'),
  ('pos-cyc-vtt', 'sport-cyclisme', 'VTT', 'Discipline'),
  ('pos-cyc-bmx', 'sport-cyclisme', 'BMX', 'Discipline'),
  -- Parasport
  ('pos-para-athle', 'sport-parasport', 'Para-athlétisme', 'Discipline'),
  ('pos-para-basket', 'sport-parasport', 'Basket fauteuil', 'Discipline'),
  ('pos-para-natation', 'sport-parasport', 'Para-natation', 'Discipline'),
  ('pos-para-cyclisme', 'sport-parasport', 'Para-cyclisme', 'Discipline')
ON CONFLICT (id) DO NOTHING;
