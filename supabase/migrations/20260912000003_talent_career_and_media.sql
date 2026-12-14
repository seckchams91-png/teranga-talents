-- ====================================================================
-- MIGRATION 3: Talent Career Entries, Season Stats & Videos
-- ====================================================================

-- 1. TALENT CAREER ENTRIES (CV Sportif / Historique clubs)
CREATE TABLE IF NOT EXISTS public.talent_career_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  talent_id UUID NOT NULL REFERENCES public.talent_profiles(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL,
  organization_name_snapshot TEXT,
  start_date DATE,
  end_date DATE,
  category TEXT,
  position TEXT,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_career_talent_id ON public.talent_career_entries(talent_id);

-- 2. TALENT SEASON STATS (Statistiques factuelles - aucun score subjectif)
CREATE TABLE IF NOT EXISTS public.talent_season_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  talent_id UUID NOT NULL REFERENCES public.talent_profiles(id) ON DELETE CASCADE,
  season TEXT NOT NULL,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL,
  matches INTEGER NOT NULL DEFAULT 0,
  goals INTEGER DEFAULT 0,
  assists INTEGER DEFAULT 0,
  sport_specific_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_stats_talent_id ON public.talent_season_stats(talent_id);

CREATE TRIGGER set_talent_season_stats_updated_at
  BEFORE UPDATE ON public.talent_season_stats
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 3. TALENT VIDEOS (Séquences de jeu, entraînements, tests physiques)
CREATE TABLE IF NOT EXISTS public.talent_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  talent_id UUID NOT NULL REFERENCES public.talent_profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  video_type TEXT NOT NULL DEFAULT 'highlights' CHECK (video_type IN ('match', 'training', 'competition', 'highlights', 'physical_test', 'technical')),
  storage_provider TEXT NOT NULL DEFAULT 'supabase',
  storage_path TEXT NOT NULL,
  thumbnail_path TEXT,
  duration_seconds INTEGER,
  performed_at DATE,
  competition TEXT,
  position_played TEXT,
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'registered_only', 'private')),
  moderation_status TEXT NOT NULL DEFAULT 'pending' CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_videos_talent_id ON public.talent_videos(talent_id);
CREATE INDEX idx_videos_moderation ON public.talent_videos(moderation_status);
