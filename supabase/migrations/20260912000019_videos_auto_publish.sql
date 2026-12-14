-- ====================================================================
-- MIGRATION 19: Vidéos publiées sans validation préalable
-- - Une vidéo envoyée par un talent est publiée d'office ('approved') :
--   visible dès la fin de la conversion (processing_status = 'ready').
-- - Modération a posteriori : un administrateur peut toujours la retirer
--   ('rejected') depuis /admin/moderation ; il est prévenu par e-mail des
--   nouvelles publications (deploy/video-worker.sh).
-- - Le talent ne peut toujours pas changer lui-même moderation_status
--   (une vidéo retirée ne revient pas en modifiant son titre).
-- ====================================================================
CREATE OR REPLACE FUNCTION public.protect_video_moderation()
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
    NEW.moderation_status := 'approved';
    RETURN NEW;
  END IF;

  IF NEW.moderation_status IS DISTINCT FROM OLD.moderation_status THEN
    RAISE EXCEPTION 'Seul un administrateur peut modérer une vidéo (moderation_status).';
  END IF;

  RETURN NEW;
END;
$$;

-- Les vidéos encore en attente sont publiées.
UPDATE public.talent_videos SET moderation_status = 'approved'
WHERE moderation_status = 'pending';
