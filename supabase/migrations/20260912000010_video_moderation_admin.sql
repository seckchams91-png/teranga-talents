-- ====================================================================
-- MIGRATION 10: Modération des vidéos par les administrateurs
-- Les vidéos sont des liens YouTube / Vimeo (contenu figé par la plateforme
-- d'hébergement : un lien direct vers un fichier pourrait changer après
-- validation). Le trigger protect_video_moderation laisse déjà passer les
-- administrateurs (is_privileged) ; il manquait les policies pour qu'ils
-- voient les vidéos en attente et changent leur statut.
-- ====================================================================

ALTER TABLE public.talent_videos
  DROP CONSTRAINT IF EXISTS talent_videos_source_check;
ALTER TABLE public.talent_videos
  ADD CONSTRAINT talent_videos_source_check CHECK (
    storage_provider = 'supabase'
    OR (storage_provider IN ('youtube', 'vimeo') AND storage_path ~ '^https://')
  );

DROP POLICY IF EXISTS "Admins can view all videos" ON public.talent_videos;
CREATE POLICY "Admins can view all videos"
  ON public.talent_videos FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.profiles
                 WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "Admins can moderate videos" ON public.talent_videos;
CREATE POLICY "Admins can moderate videos"
  ON public.talent_videos FOR UPDATE
  USING (EXISTS (SELECT 1 FROM public.profiles
                 WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles
                      WHERE id = auth.uid() AND role = 'admin'));
