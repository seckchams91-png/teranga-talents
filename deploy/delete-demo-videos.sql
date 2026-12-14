-- Retire les vidéos de démonstration (tests). Les fichiers du stockage sont
-- effacés ensuite par le service du VPS (déclencheur trg_queue_video_cleanup).
DELETE FROM public.talent_videos RETURNING title, created_at::date;
