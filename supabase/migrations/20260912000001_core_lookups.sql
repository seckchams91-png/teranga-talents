-- ====================================================================
-- MIGRATION 1: Core Lookups (Regions, Sports, Disciplines, Positions)
-- ====================================================================

-- 1. REGIONS (14 Régions administratives du Sénégal avec identifiants stables)
CREATE TABLE IF NOT EXISTS public.regions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  code TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed regions
INSERT INTO public.regions (id, name, code) VALUES
  ('reg-dakar', 'Dakar', 'DK'),
  ('reg-thies', 'Thiès', 'TH'),
  ('reg-saint-louis', 'Saint-Louis', 'SL'),
  ('reg-kaolack', 'Kaolack', 'KL'),
  ('reg-ziguinchor', 'Ziguinchor', 'ZG'),
  ('reg-diourbel', 'Diourbel', 'DB'),
  ('reg-fatick', 'Fatick', 'FK'),
  ('reg-kaffrine', 'Kaffrine', 'KF'),
  ('reg-kedougou', 'Kédougou', 'KD'),
  ('reg-kolda', 'Kolda', 'KO'),
  ('reg-louga', 'Louga', 'LG'),
  ('reg-matam', 'Matam', 'MT'),
  ('reg-sedhiou', 'Sédhiou', 'SD'),
  ('reg-tambacounda', 'Tambacounda', 'TC')
ON CONFLICT (id) DO NOTHING;

-- 2. SPORTS
CREATE TABLE IF NOT EXISTS public.sports (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.sports (id, name, slug) VALUES
  ('sport-football', 'Football', 'football'),
  ('sport-basketball', 'Basketball', 'basketball'),
  ('sport-athletisme', 'Athlétisme', 'athletisme'),
  ('sport-lutte', 'Lutte Sénégalaise', 'lutte')
ON CONFLICT (id) DO NOTHING;

-- 3. DISCIPLINES
CREATE TABLE IF NOT EXISTS public.disciplines (
  id TEXT PRIMARY KEY,
  sport_id TEXT NOT NULL REFERENCES public.sports(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (sport_id, slug)
);

INSERT INTO public.disciplines (id, sport_id, name, slug) VALUES
  ('disc-football-11', 'sport-football', 'Football à 11', 'football-11'),
  ('disc-futsal', 'sport-football', 'Futsal', 'futsal'),
  ('disc-beach-soccer', 'sport-football', 'Beach Soccer', 'beach-soccer'),
  ('disc-basketball-5x5', 'sport-basketball', 'Basketball 5x5', 'basketball-5x5'),
  ('disc-basketball-3x3', 'sport-basketball', 'Basketball 3x3', 'basketball-3x3'),
  ('disc-sprint', 'sport-athletisme', 'Sprint (100m, 200m, 400m)', 'sprint'),
  ('disc-demi-fond', 'sport-athletisme', 'Demi-fond & Fond', 'demi-fond'),
  ('disc-sauts', 'sport-athletisme', 'Sauts (Longueur, Hauteur)', 'sauts'),
  ('disc-lutte-frappe', 'sport-lutte', 'Lutte avec frappe', 'lutte-avec-frappe'),
  ('disc-lutte-simple', 'sport-lutte', 'Lutte sans frappe (traditionnelle)', 'lutte-simple')
ON CONFLICT (id) DO NOTHING;

-- 4. POSITIONS & SPECIALTIES
CREATE TABLE IF NOT EXISTS public.positions_specialties (
  id TEXT PRIMARY KEY,
  sport_id TEXT NOT NULL REFERENCES public.sports(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Général',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (sport_id, name)
);

INSERT INTO public.positions_specialties (id, sport_id, name, category) VALUES
  -- Football
  ('pos-fb-gardien', 'sport-football', 'Gardien de but', 'Gardien'),
  ('pos-fb-dc', 'sport-football', 'Défenseur central', 'Défense'),
  ('pos-fb-dd', 'sport-football', 'Latéral droit', 'Défense'),
  ('pos-fb-dg', 'sport-football', 'Latéral gauche', 'Défense'),
  ('pos-fb-md', 'sport-football', 'Milieu défensif', 'Milieu'),
  ('pos-fb-mc', 'sport-football', 'Milieu central / relayeur', 'Milieu'),
  ('pos-fb-mo', 'sport-football', 'Milieu offensif', 'Milieu'),
  ('pos-fb-ad', 'sport-football', 'Ailier droit', 'Attaque'),
  ('pos-fb-ag', 'sport-football', 'Ailier gauche', 'Attaque'),
  ('pos-fb-bu', 'sport-football', 'Avant-centre', 'Attaque'),
  -- Basketball
  ('pos-bb-meneur', 'sport-basketball', 'Meneur (1)', 'Arrière'),
  ('pos-bb-arriere', 'sport-basketball', 'Arrière (2)', 'Arrière'),
  ('pos-bb-ailier', 'sport-basketball', 'Ailier (3)', 'Ailier'),
  ('pos-bb-ailier-fort', 'sport-basketball', 'Ailier fort (4)', 'Intérieur'),
  ('pos-bb-pivot', 'sport-basketball', 'Pivot (5)', 'Intérieur'),
  -- Athlétisme
  ('pos-ath-100m', 'sport-athletisme', '100m / 200m', 'Sprint'),
  ('pos-ath-400m', 'sport-athletisme', '400m', 'Sprint'),
  ('pos-ath-longueur', 'sport-athletisme', 'Saut en longueur', 'Saut'),
  -- Lutte
  ('pos-lut-poids-moyen', 'sport-lutte', 'Poids moyen', 'Catégorie'),
  ('pos-lut-poids-lourd', 'sport-lutte', 'Poids lourd', 'Catégorie')
ON CONFLICT (id) DO NOTHING;
