-- ====================================================================
-- MIGRATION 17: Calendrier des matchs (Actualité sport)
-- Matchs d'hier à J+10 des grandes compétitions, collectés par
-- deploy/fixtures-fetch.py (football-data.org, clé dans ~/supabase/.env).
-- Lecture publique ; écriture réservée au service.
-- ====================================================================

CREATE TABLE IF NOT EXISTS public.fixtures (
  id BIGINT PRIMARY KEY,                -- identifiant du match chez football-data.org
  competition_code TEXT NOT NULL,
  competition_name TEXT NOT NULL,
  competition_emblem TEXT,
  matchday INT,
  utc_date TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL,                 -- SCHEDULED, TIMED, IN_PLAY, PAUSED, FINISHED…
  home_name TEXT NOT NULL,
  home_crest TEXT,
  away_name TEXT NOT NULL,
  away_crest TEXT,
  home_score INT,
  away_score INT,
  derby TEXT,                           -- nom du derby / de l'affiche, sinon NULL
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS fixtures_date_idx ON public.fixtures (utc_date);

ALTER TABLE public.fixtures ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public reads fixtures" ON public.fixtures;
CREATE POLICY "Public reads fixtures"
  ON public.fixtures FOR SELECT
  USING (TRUE);

REVOKE ALL ON public.fixtures FROM anon, authenticated;
GRANT SELECT ON public.fixtures TO anon, authenticated;
