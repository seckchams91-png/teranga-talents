-- ====================================================================
-- MIGRATION 22: Vidéos sport (chaînes YouTube officielles)
-- Identifiant, titre, chaîne et date des dernières vidéos publiées par des
-- chaînes officielles (FIFA, NBA, UEFA…), lues dans leurs flux publics par
-- deploy/youtube-fetch.py. Rien n'est copié : le site intègre le lecteur
-- YouTube. Lecture publique ; écriture réservée au service.
-- ====================================================================

CREATE TABLE IF NOT EXISTS public.sport_videos (
  video_id TEXT PRIMARY KEY CHECK (video_id ~ '^[A-Za-z0-9_-]{11}$'),
  title TEXT NOT NULL,
  channel TEXT NOT NULL,
  channel_id TEXT NOT NULL,
  published_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS sport_videos_published_idx ON public.sport_videos (published_at DESC);

ALTER TABLE public.sport_videos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public reads sport videos" ON public.sport_videos;
CREATE POLICY "Public reads sport videos"
  ON public.sport_videos FOR SELECT
  USING (TRUE);

REVOKE ALL ON public.sport_videos FROM anon, authenticated;
GRANT SELECT ON public.sport_videos TO anon, authenticated;
