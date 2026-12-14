-- ====================================================================
-- MIGRATION 24: Signaler un contenu, bloquer un membre
-- Exigé par l'App Store (contenus publiés par les utilisateurs) et Google Play.
-- - content_reports : un membre signale une vidéo, une photo, un message ou
--   un profil ; seuls les administrateurs lisent les signalements (e-mail
--   envoyé par deploy/video-worker.sh).
-- - user_blocks : un membre en bloque un autre ; plus aucun message possible
--   entre eux, conversations et photos du membre bloqué masquées.
-- ====================================================================

CREATE TABLE IF NOT EXISTS public.content_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('video', 'photo', 'message', 'profile')),
  target_id TEXT NOT NULL CHECK (char_length(target_id) BETWEEN 1 AND 200),
  target_label TEXT CHECK (target_label IS NULL OR char_length(target_label) <= 300),
  reason TEXT NOT NULL CHECK (reason IN ('inapproprie', 'harcelement', 'usurpation', 'mineur', 'spam', 'autre')),
  details TEXT CHECK (details IS NULL OR char_length(details) <= 1000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  handled_at TIMESTAMPTZ,
  admin_notified_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS content_reports_open_idx ON public.content_reports (created_at DESC) WHERE handled_at IS NULL;

ALTER TABLE public.content_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Members report content" ON public.content_reports;
CREATE POLICY "Members report content" ON public.content_reports
  FOR INSERT TO authenticated
  WITH CHECK (reporter_id = auth.uid() AND handled_at IS NULL AND admin_notified_at IS NULL);

DROP POLICY IF EXISTS "Admins read reports" ON public.content_reports;
CREATE POLICY "Admins read reports" ON public.content_reports
  FOR SELECT USING (public.is_privileged());

DROP POLICY IF EXISTS "Admins handle reports" ON public.content_reports;
CREATE POLICY "Admins handle reports" ON public.content_reports
  FOR UPDATE TO authenticated
  USING (public.is_privileged()) WITH CHECK (public.is_privileged());

REVOKE ALL ON public.content_reports FROM anon;
GRANT SELECT, INSERT, UPDATE ON public.content_reports TO authenticated;

-- Débit : 20 signalements par jour et par membre.
CREATE OR REPLACE FUNCTION public.check_report_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.created_at := NOW();
  IF (SELECT count(*) FROM public.content_reports
      WHERE reporter_id = NEW.reporter_id AND created_at > NOW() - INTERVAL '1 day') >= 20 THEN
    RAISE EXCEPTION 'Trop de signalements aujourd''hui. Écris à compte@ttalent.pro.';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_check_report_insert ON public.content_reports;
CREATE TRIGGER trg_check_report_insert
  BEFORE INSERT ON public.content_reports
  FOR EACH ROW EXECUTE FUNCTION public.check_report_insert();

-- --------------------------------------------------------------------
-- Blocages
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_blocks (
  blocker_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  blocked_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (blocker_id, blocked_id),
  CHECK (blocker_id <> blocked_id)
);

ALTER TABLE public.user_blocks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Members manage own blocks" ON public.user_blocks;
CREATE POLICY "Members manage own blocks" ON public.user_blocks
  FOR ALL TO authenticated
  USING (blocker_id = auth.uid()) WITH CHECK (blocker_id = auth.uid());

REVOKE ALL ON public.user_blocks FROM anon;
GRANT SELECT, INSERT, DELETE ON public.user_blocks TO authenticated;

-- Vrai si l'un des deux comptes a bloqué l'autre.
CREATE OR REPLACE FUNCTION public.is_blocked_between(p_a UUID, p_b UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_blocks
    WHERE (blocker_id = p_a AND blocked_id = p_b) OR (blocker_id = p_b AND blocked_id = p_a)
  );
$$;

-- Bloquer un membre depuis son passeport (le slug suffit).
CREATE OR REPLACE FUNCTION public.block_talent(p_talent_slug TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_target UUID;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Connexion requise.'; END IF;
  SELECT user_id INTO v_target FROM public.talent_profiles WHERE slug = p_talent_slug;
  IF v_target IS NULL THEN RAISE EXCEPTION 'Profil introuvable.'; END IF;
  IF v_target = auth.uid() THEN RAISE EXCEPTION 'C''est ton propre profil.'; END IF;
  INSERT INTO public.user_blocks (blocker_id, blocked_id) VALUES (auth.uid(), v_target)
  ON CONFLICT DO NOTHING;
END;
$$;

REVOKE ALL ON FUNCTION public.block_talent(TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.block_talent(TEXT) TO authenticated;

-- Messagerie : plus de conversation ni de message entre membres bloqués.
CREATE OR REPLACE FUNCTION public.check_message_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_minor BOOLEAN;
  v_other UUID;
BEGIN
  NEW.body := btrim(NEW.body);
  NEW.created_at := NOW();

  SELECT COALESCE(public.is_talent_minor(t.date_of_birth), false),
         CASE WHEN c.user_a = NEW.sender_id THEN c.user_b ELSE c.user_a END
    INTO v_minor, v_other
    FROM public.conversations c
    LEFT JOIN public.talent_profiles t ON t.id = c.talent_id
    WHERE c.id = NEW.conversation_id;
  IF v_minor THEN
    RAISE EXCEPTION 'Messagerie désactivée : ce talent est mineur.';
  END IF;
  IF v_other IS NOT NULL AND public.is_blocked_between(NEW.sender_id, v_other) THEN
    RAISE EXCEPTION 'Message impossible : ce membre et toi ne pouvez plus échanger.';
  END IF;

  IF (SELECT count(*) FROM public.messages
      WHERE sender_id = NEW.sender_id AND created_at > NOW() - INTERVAL '10 minutes') >= 40 THEN
    RAISE EXCEPTION 'Trop de messages envoyés. Patiente quelques minutes.';
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.start_conversation(p_talent_slug TEXT)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_me UUID := auth.uid();
  v_talent RECORD;
  v_id UUID;
BEGIN
  IF v_me IS NULL THEN
    RAISE EXCEPTION 'Connexion requise.';
  END IF;
  SELECT t.id, t.user_id, public.is_talent_minor(t.date_of_birth) AS minor
    INTO v_talent FROM public.talent_profiles t WHERE t.slug = p_talent_slug;
  IF NOT FOUND THEN RAISE EXCEPTION 'Profil introuvable.'; END IF;
  IF v_talent.user_id = v_me THEN RAISE EXCEPTION 'C''est ton propre profil.'; END IF;
  IF COALESCE(v_talent.minor, false) THEN
    RAISE EXCEPTION 'Ce talent est mineur : la messagerie directe est désactivée. Utilisez la demande au représentant légal.';
  END IF;
  IF public.is_blocked_between(v_me, v_talent.user_id) THEN
    RAISE EXCEPTION 'Conversation impossible avec ce membre.';
  END IF;

  SELECT id INTO v_id FROM public.conversations
    WHERE (user_a = v_me AND user_b = v_talent.user_id)
       OR (user_a = v_talent.user_id AND user_b = v_me)
    LIMIT 1;
  IF v_id IS NOT NULL THEN RETURN v_id; END IF;

  IF (SELECT count(*) FROM public.conversations
      WHERE user_a = v_me AND created_at > NOW() - INTERVAL '1 day') >= 20 THEN
    RAISE EXCEPTION 'Trop de nouvelles conversations aujourd''hui. Réessaie demain.';
  END IF;

  INSERT INTO public.conversations (user_a, user_b, talent_id)
  VALUES (v_me, v_talent.user_id, v_talent.id)
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;

-- Mes conversations : sans celles avec un membre que j'ai bloqué.
CREATE OR REPLACE FUNCTION public.my_conversations()
RETURNS TABLE (
  id UUID,
  other_id UUID,
  other_name TEXT,
  other_avatar TEXT,
  other_talent_slug TEXT,
  last_message TEXT,
  last_message_at TIMESTAMPTZ,
  last_sender_is_me BOOLEAN,
  unread INT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT c.id, o.id, COALESCE(o.display_name, 'Membre Teranga'), o.avatar_url, ot.slug,
         lm.body, c.last_message_at, lm.sender_id = auth.uid(),
         (SELECT count(*)::int FROM public.messages m
           WHERE m.conversation_id = c.id AND m.read_at IS NULL AND m.sender_id <> auth.uid())
    FROM public.conversations c
    JOIN public.profiles o
      ON o.id = CASE WHEN c.user_a = auth.uid() THEN c.user_b ELSE c.user_a END
    LEFT JOIN public.talent_profiles ot ON ot.user_id = o.id
    LEFT JOIN LATERAL (
      SELECT m.body, m.sender_id FROM public.messages m
       WHERE m.conversation_id = c.id ORDER BY m.created_at DESC LIMIT 1
    ) lm ON TRUE
   WHERE auth.uid() IN (c.user_a, c.user_b)
     AND NOT EXISTS (SELECT 1 FROM public.user_blocks b WHERE b.blocker_id = auth.uid() AND b.blocked_id = o.id)
   ORDER BY c.last_message_at DESC;
$$;

-- Dernières photos : sans celles des membres que j'ai bloqués.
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
     AND NOT EXISTS (SELECT 1 FROM public.user_blocks b WHERE b.blocker_id = auth.uid() AND b.blocked_id = ph.user_id)
   ORDER BY ph.created_at DESC
   LIMIT LEAST(GREATEST(p_limit, 1), 200);
$$;
