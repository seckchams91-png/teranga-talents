-- ====================================================================
-- MIGRATION 16: Actualité sport
-- Titres, résumés courts et liens des flux RSS de médias sportifs,
-- collectés par deploy/news-fetch.py (lancé par video-worker.sh).
-- Lecture publique ; écriture réservée au service (aucun droit client).
-- ====================================================================

CREATE TABLE IF NOT EXISTS public.news_items (
  id BIGSERIAL PRIMARY KEY,
  link TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT,
  image_url TEXT,
  source TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('senegal', 'football', 'monde')),
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS news_items_published_idx ON public.news_items (published_at DESC);
CREATE INDEX IF NOT EXISTS news_items_category_idx ON public.news_items (category, published_at DESC);

ALTER TABLE public.news_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public reads sport news" ON public.news_items;
CREATE POLICY "Public reads sport news"
  ON public.news_items FOR SELECT
  USING (TRUE);

REVOKE ALL ON public.news_items FROM anon, authenticated;
GRANT SELECT ON public.news_items TO anon, authenticated;
