-- ====================================================================
-- MIGRATION 20: Photos publiées par les inscrits
-- - Tout compte connecté publie des photos (talents, structures, pros).
-- - Bucket public « photos » : chacun écrit dans son dossier <uid>/.
-- - Publication immédiate, modération a posteriori (comme les vidéos) :
--   un administrateur retire une photo ; il est prévenu par e-mail.
-- - Débit limité : 30 photos par jour et par compte.
-- - Le fichier est effacé quand la ligne est supprimée (ops.video_cleanup).
-- ====================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('photos', 'photos', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Photo upload own folder" ON storage.objects;
CREATE POLICY "Photo upload own folder" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'photos' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "Photo delete own folder" ON storage.objects;
CREATE POLICY "Photo delete own folder" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'photos' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE TABLE IF NOT EXISTS public.user_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL UNIQUE,
  caption TEXT CHECK (caption IS NULL OR char_length(caption) <= 200),
  width INT,
  height INT,
  moderation_status TEXT NOT NULL DEFAULT 'approved' CHECK (moderation_status IN ('approved', 'rejected')),
  admin_notified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS user_photos_recent_idx ON public.user_photos (created_at DESC);
CREATE INDEX IF NOT EXISTS user_photos_user_idx ON public.user_photos (user_id, created_at DESC);

ALTER TABLE public.user_photos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public reads published photos" ON public.user_photos;
CREATE POLICY "Public reads published photos" ON public.user_photos
  FOR SELECT USING (moderation_status = 'approved' OR user_id = auth.uid() OR public.is_privileged());

DROP POLICY IF EXISTS "Members add own photos" ON public.user_photos;
CREATE POLICY "Members add own photos" ON public.user_photos
  FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND split_part(storage_path, '/', 1) = auth.uid()::text);

DROP POLICY IF EXISTS "Members delete own photos" ON public.user_photos;
CREATE POLICY "Members delete own photos" ON public.user_photos
  FOR DELETE TO authenticated
  USING (user_id = auth.uid() OR public.is_privileged());

DROP POLICY IF EXISTS "Admins moderate photos" ON public.user_photos;
CREATE POLICY "Admins moderate photos" ON public.user_photos
  FOR UPDATE TO authenticated
  USING (public.is_privileged()) WITH CHECK (public.is_privileged());

REVOKE ALL ON public.user_photos FROM anon;
GRANT SELECT ON public.user_photos TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_photos TO authenticated;

-- À l'envoi : publiée d'office, champs techniques imposés, débit limité.
CREATE OR REPLACE FUNCTION public.check_photo_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF public.is_privileged() THEN
    RETURN NEW;
  END IF;
  NEW.moderation_status := 'approved';
  NEW.admin_notified_at := NULL;
  NEW.created_at := NOW();
  NEW.caption := NULLIF(btrim(NEW.caption), '');
  IF (SELECT count(*) FROM public.user_photos
      WHERE user_id = NEW.user_id AND created_at > NOW() - INTERVAL '1 day') >= 30 THEN
    RAISE EXCEPTION 'Limite atteinte : 30 photos par jour. Réessaie demain.';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_check_photo_insert ON public.user_photos;
CREATE TRIGGER trg_check_photo_insert
  BEFORE INSERT ON public.user_photos
  FOR EACH ROW EXECUTE FUNCTION public.check_photo_insert();

-- Fichier effacé du stockage quand la photo est supprimée.
CREATE OR REPLACE FUNCTION public.queue_photo_cleanup()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, ops, pg_temp
AS $$
BEGIN
  INSERT INTO ops.video_cleanup (bucket, path) VALUES ('photos', OLD.storage_path);
  RETURN OLD;
END;
$$;

DROP TRIGGER IF EXISTS trg_queue_photo_cleanup ON public.user_photos;
CREATE TRIGGER trg_queue_photo_cleanup
  AFTER DELETE ON public.user_photos
  FOR EACH ROW EXECUTE FUNCTION public.queue_photo_cleanup();

-- Dernières photos publiées, avec l'auteur (nom, photo, passeport s'il est talent).
CREATE OR REPLACE FUNCTION public.latest_photos(p_limit INT DEFAULT 24, p_talent_slug TEXT DEFAULT NULL)
RETURNS TABLE (
  id UUID,
  storage_path TEXT,
  caption TEXT,
  width INT,
  height INT,
  created_at TIMESTAMPTZ,
  author_name TEXT,
  author_avatar TEXT,
  talent_slug TEXT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT ph.id, ph.storage_path, ph.caption, ph.width, ph.height, ph.created_at,
         COALESCE(p.display_name, 'Membre Teranga'), p.avatar_url, t.slug
    FROM public.user_photos ph
    JOIN public.profiles p ON p.id = ph.user_id
    LEFT JOIN public.talent_profiles t ON t.user_id = ph.user_id
   WHERE ph.moderation_status = 'approved'
     AND (p_talent_slug IS NULL OR t.slug = p_talent_slug)
   ORDER BY ph.created_at DESC
   LIMIT LEAST(GREATEST(p_limit, 1), 200);
$$;

REVOKE ALL ON FUNCTION public.latest_photos(INT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.latest_photos(INT, TEXT) TO anon, authenticated;
