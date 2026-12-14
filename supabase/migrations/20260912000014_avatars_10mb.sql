-- ====================================================================
-- MIGRATION 14: Photos de profil jusqu'à 10 Mo
-- Le site réduit la photo avant l'envoi (800 px, JPEG) ; cette limite ne
-- sert qu'au cas où la réduction échoue dans le navigateur.
-- ====================================================================
UPDATE storage.buckets
SET file_size_limit = 10485760
WHERE id = 'avatars';
