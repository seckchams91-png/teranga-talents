-- ====================================================================
-- MIGRATION 23: Suppression de compte par l'utilisateur
-- Exigée par Google Play et l'App Store pour toute application où l'on
-- crée un compte. Supprime auth.users : la cascade efface le profil, le
-- profil sportif, la structure, les vidéos, photos, messages et
-- candidatures. Les fichiers (avatars, photos, vidéos) sont mis en file
-- d'effacement (ops.video_cleanup, traité par deploy/video-worker.sh).
-- ====================================================================
CREATE OR REPLACE FUNCTION public.delete_my_account()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, ops, pg_temp
AS $$
DECLARE
  v_me UUID := auth.uid();
BEGIN
  IF v_me IS NULL THEN
    RAISE EXCEPTION 'Connexion requise.';
  END IF;

  -- Traces de relecture laissées par un administrateur : on garde la ligne.
  UPDATE public.verification_requests SET reviewed_by = NULL WHERE reviewed_by = v_me;

  -- Photos de profil : pas de ligne en base, on vide le dossier <uid>/.
  INSERT INTO ops.video_cleanup (bucket, path)
  SELECT 'avatars', o.name FROM storage.objects o
   WHERE o.bucket_id = 'avatars' AND o.name LIKE v_me::text || '/%';

  DELETE FROM auth.users WHERE id = v_me;
END;
$$;

REVOKE ALL ON FUNCTION public.delete_my_account() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_my_account() TO authenticated;
