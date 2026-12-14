-- Notifications push de l'application mobile (Android : FCM, iOS : APNs).
-- Un appareil = un jeton. Le service du VPS (video-worker.sh) envoie une
-- notification pour chaque message non lu depuis plus d'une minute.

CREATE TABLE IF NOT EXISTS public.push_tokens (
  token TEXT PRIMARY KEY CHECK (char_length(token) BETWEEN 20 AND 4096),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  platform TEXT NOT NULL CHECK (platform IN ('android', 'ios')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS push_tokens_user_idx ON public.push_tokens (user_id);

ALTER TABLE public.push_tokens ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Members read their push tokens" ON public.push_tokens;
CREATE POLICY "Members read their push tokens"
  ON public.push_tokens FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Members delete their push tokens" ON public.push_tokens;
CREATE POLICY "Members delete their push tokens"
  ON public.push_tokens FOR DELETE TO authenticated
  USING (user_id = auth.uid());

-- Enregistrement : un téléphone qui change de compte reprend son jeton.
CREATE OR REPLACE FUNCTION public.register_push_token(p_token TEXT, p_platform TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Connexion requise';
  END IF;
  -- 10 appareils maximum par compte : on garde les plus récents.
  DELETE FROM public.push_tokens
   WHERE user_id = auth.uid() AND token <> p_token
     AND token NOT IN (SELECT token FROM public.push_tokens WHERE user_id = auth.uid()
                        ORDER BY updated_at DESC LIMIT 9);
  INSERT INTO public.push_tokens (token, user_id, platform)
  VALUES (p_token, auth.uid(), p_platform)
  ON CONFLICT (token) DO UPDATE
    SET user_id = EXCLUDED.user_id, platform = EXCLUDED.platform, updated_at = NOW();
END;
$$;

REVOKE ALL ON FUNCTION public.register_push_token(TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.register_push_token(TEXT, TEXT) TO authenticated;
GRANT SELECT, DELETE ON public.push_tokens TO authenticated;

-- Les anciens messages ne déclenchent pas de notification au premier passage.
UPDATE public.messages SET notified_at = NOW() WHERE notified_at IS NULL;
