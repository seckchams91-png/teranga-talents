-- ====================================================================
-- MIGRATION 11: Envoi direct de vidéos (stockage sur le VPS)
-- 1. Le talent envoie son fichier brut dans video-uploads/<uid>/ (privé).
-- 2. Le service deploy/video-worker.sh le convertit (MP4 H.264 720p,
--    3 min max, miniature) vers videos/<talent_id>/<video_id>.mp4 (privé),
--    puis supprime l'original.
-- 3. Lecture par liens signés : le talent et les admins toujours, le public
--    uniquement une fois la vidéo approuvée.
-- ====================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('video-uploads', 'video-uploads', false, 314572800,
   ARRAY['video/mp4', 'video/quicktime', 'video/webm', 'video/x-m4v',
         'video/3gpp', 'video/x-matroska']),
  ('videos', 'videos', false, 104857600, ARRAY['video/mp4', 'image/jpeg'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

ALTER TABLE public.talent_videos
  ADD COLUMN IF NOT EXISTS processing_status TEXT NOT NULL DEFAULT 'ready'
    CHECK (processing_status IN ('uploaded', 'processing', 'ready', 'failed')),
  ADD COLUMN IF NOT EXISTS processing_error TEXT;

-- --------------------------------------------------------------------
-- Champs techniques réservés au service de conversion (privilégié).
-- Un talent ne peut ni désigner le fichier d'un autre, ni se déclarer
-- « prêt », ni réécrire l'emplacement d'une vidéo envoyée.
-- --------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_video_upload()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF public.is_privileged() THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.thumbnail_path := NULL;
    NEW.processing_error := NULL;
    NEW.duration_seconds := NULL;
    IF NEW.storage_provider = 'supabase' THEN
      IF NEW.storage_path IS NULL OR NEW.storage_path !~ (
           '^' || auth.uid()::text
           || '/[A-Za-z0-9_-]{8,64}\.(mp4|mov|webm|m4v|3gp|mkv)$') THEN
        RAISE EXCEPTION 'Chemin de vidéo invalide.';
      END IF;
      NEW.processing_status := 'uploaded';
    ELSE
      NEW.processing_status := 'ready';
    END IF;
    RETURN NEW;
  END IF;

  IF NEW.processing_status IS DISTINCT FROM OLD.processing_status
     OR NEW.processing_error IS DISTINCT FROM OLD.processing_error
     OR NEW.thumbnail_path IS DISTINCT FROM OLD.thumbnail_path
     OR NEW.duration_seconds IS DISTINCT FROM OLD.duration_seconds
     OR ((NEW.storage_provider = 'supabase' OR OLD.storage_provider = 'supabase')
         AND (NEW.storage_path IS DISTINCT FROM OLD.storage_path
              OR NEW.storage_provider IS DISTINCT FROM OLD.storage_provider)) THEN
    RAISE EXCEPTION 'Les champs techniques d''une vidéo ne sont pas modifiables.';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_video_upload ON public.talent_videos;
CREATE TRIGGER trg_protect_video_upload
  BEFORE INSERT OR UPDATE ON public.talent_videos
  FOR EACH ROW EXECUTE FUNCTION public.protect_video_upload();

-- --------------------------------------------------------------------
-- Nettoyage : à la suppression d'une vidéo, ses fichiers sont mis en file
-- d'attente ; le service de conversion les efface du stockage.
-- --------------------------------------------------------------------
CREATE SCHEMA IF NOT EXISTS ops;
CREATE TABLE IF NOT EXISTS ops.video_cleanup (
  id BIGSERIAL PRIMARY KEY,
  bucket TEXT NOT NULL,
  path TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION public.queue_video_cleanup()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF OLD.storage_provider = 'supabase' THEN
    IF OLD.processing_status = 'ready' THEN
      INSERT INTO ops.video_cleanup (bucket, path) VALUES ('videos', OLD.storage_path);
      IF OLD.thumbnail_path IS NOT NULL THEN
        INSERT INTO ops.video_cleanup (bucket, path) VALUES ('videos', OLD.thumbnail_path);
      END IF;
    ELSE
      INSERT INTO ops.video_cleanup (bucket, path) VALUES ('video-uploads', OLD.storage_path);
    END IF;
  END IF;
  RETURN OLD;
END;
$$;

DROP TRIGGER IF EXISTS trg_queue_video_cleanup ON public.talent_videos;
CREATE TRIGGER trg_queue_video_cleanup
  AFTER DELETE ON public.talent_videos
  FOR EACH ROW EXECUTE FUNCTION public.queue_video_cleanup();

-- --------------------------------------------------------------------
-- Droits sur les fichiers
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Video upload own folder" ON storage.objects;
CREATE POLICY "Video upload own folder" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'video-uploads'
              AND (storage.foldername(name))[1] = auth.uid()::text);

-- Lecture des vidéos converties (création de liens signés). Le public ne
-- voit que les fichiers d'une vidéo approuvée, prête et publique ; seul le
-- service de conversion renseigne storage_path / thumbnail_path d'un envoi.
DROP POLICY IF EXISTS "Video read" ON storage.objects;
CREATE POLICY "Video read" ON storage.objects
  FOR SELECT
  USING (
    bucket_id = 'videos' AND (
      EXISTS (
        SELECT 1 FROM public.talent_videos v
        WHERE v.storage_provider = 'supabase'
          AND v.processing_status = 'ready'
          AND v.moderation_status = 'approved'
          AND v.visibility = 'public'
          AND (v.storage_path = objects.name OR v.thumbnail_path = objects.name)
      )
      OR EXISTS (
        SELECT 1 FROM public.talent_profiles t
        WHERE t.id::text = (storage.foldername(objects.name))[1]
          AND t.user_id = auth.uid()
      )
      OR EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = auth.uid() AND p.role = 'admin'
      )
    )
  );
