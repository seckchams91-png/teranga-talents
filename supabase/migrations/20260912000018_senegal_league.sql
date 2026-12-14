-- ====================================================================
-- MIGRATION 18: Championnat sénégalais (Ligue 1)
-- Matchs (dans public.fixtures, code SEN1) et classement, collectés par
-- deploy/senegal-fetch.py (TheSportsDB). Lecture publique.
-- ====================================================================

CREATE TABLE IF NOT EXISTS public.league_table (
  competition_code TEXT NOT NULL,
  season TEXT NOT NULL,
  rank INT NOT NULL,
  team TEXT NOT NULL,
  badge TEXT,
  played INT,
  win INT,
  draw INT,
  loss INT,
  goal_difference INT,
  points INT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (competition_code, rank)
);

ALTER TABLE public.league_table ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public reads league table" ON public.league_table;
CREATE POLICY "Public reads league table"
  ON public.league_table FOR SELECT
  USING (TRUE);

REVOKE ALL ON public.league_table FROM anon, authenticated;
GRANT SELECT ON public.league_table TO anon, authenticated;

-- Les matchs du championnat local restent visibles plus longtemps
-- (résultats des dernières journées) : la purge des 3 jours ne les vise pas.
ALTER TABLE public.fixtures ADD COLUMN IF NOT EXISTS round TEXT;
