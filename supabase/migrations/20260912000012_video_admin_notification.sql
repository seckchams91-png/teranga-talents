-- ====================================================================
-- MIGRATION 12: Prévenir les administrateurs par e-mail
-- Le service de conversion (deploy/video-worker.sh) envoie un récapitulatif
-- des vidéos prêtes et en attente de modération, puis renseigne
-- admin_notified_at. Une vidéo approuvée puis modifiée par son auteur
-- revient en attente et sera signalée à nouveau.
-- ====================================================================
ALTER TABLE public.talent_videos
  ADD COLUMN IF NOT EXISTS admin_notified_at TIMESTAMPTZ;

-- Pas d'e-mail rétroactif pour les vidéos déjà traitées ; celles en attente
-- seront signalées au prochain passage du service.
UPDATE public.talent_videos SET admin_notified_at = NOW()
WHERE admin_notified_at IS NULL AND moderation_status <> 'pending';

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
    NEW.admin_notified_at := NULL;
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
     OR NEW.admin_notified_at IS DISTINCT FROM OLD.admin_notified_at
     OR ((NEW.storage_provider = 'supabase' OR OLD.storage_provider = 'supabase')
         AND (NEW.storage_path IS DISTINCT FROM OLD.storage_path
              OR NEW.storage_provider IS DISTINCT FROM OLD.storage_provider)) THEN
    RAISE EXCEPTION 'Les champs techniques d''une vidéo ne sont pas modifiables.';
  END IF;

  -- trg_protect_video_moderation (exécuté avant, ordre alphabétique) a pu
  -- repasser la vidéo en attente : on la signale de nouveau.
  IF NEW.moderation_status = 'pending' AND OLD.moderation_status <> 'pending' THEN
    NEW.admin_notified_at := NULL;
  END IF;
  RETURN NEW;
END;
$$;
