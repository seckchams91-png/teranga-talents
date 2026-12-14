-- ====================================================================
-- MIGRATION 21: Correctif du contrôle d'envoi des photos
-- check_photo_insert doit s'exécuter avec les droits de l'appelant
-- (SECURITY INVOKER), comme les autres triggers protecteurs : en SECURITY
-- DEFINER, current_user est le propriétaire et is_privileged() renvoie
-- toujours vrai, ce qui laissait l'auteur choisir le statut de sa photo.
-- ====================================================================
ALTER FUNCTION public.check_photo_insert() SECURITY INVOKER;
