-- ====================================================================
-- MIGRATION 15: Messagerie instantanée
-- 1. Conversations à deux et messages (lecture réservée aux deux membres).
-- 2. Tout compte connecté peut écrire à un talent MAJEUR depuis son profil.
-- 3. Un talent MINEUR ne reçoit aucun message direct : la demande part par
--    e-mail à son représentant légal (ou à l'administration à défaut).
-- 4. Garde-fous anti-abus : longueur, débit d'envoi.
-- 5. Temps réel (Supabase Realtime) et suivi des e-mails de notification
--    envoyés par deploy/video-worker.sh.
-- ====================================================================

-- --------------------------------------------------------------------
-- 1. Tables
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  -- user_a : celui qui a écrit en premier ; user_b : le talent contacté.
  user_a UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  user_b UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  talent_id UUID REFERENCES public.talent_profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_message_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (user_a <> user_b),
  UNIQUE (user_a, user_b)
);
CREATE INDEX IF NOT EXISTS conversations_user_a_idx ON public.conversations (user_a, last_message_at DESC);
CREATE INDEX IF NOT EXISTS conversations_user_b_idx ON public.conversations (user_b, last_message_at DESC);

CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK (char_length(btrim(body)) BETWEEN 1 AND 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  read_at TIMESTAMPTZ,
  notified_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS messages_conversation_idx ON public.messages (conversation_id, created_at);
CREATE INDEX IF NOT EXISTS messages_unnotified_idx ON public.messages (created_at)
  WHERE read_at IS NULL AND notified_at IS NULL;

-- Demandes de contact pour un talent mineur (jamais visibles du mineur).
CREATE TABLE IF NOT EXISTS public.guardian_contact_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  talent_id UUID NOT NULL REFERENCES public.talent_profiles(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK (char_length(btrim(body)) BETWEEN 10 AND 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  sent_at TIMESTAMPTZ,
  sent_to TEXT
);

ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guardian_contact_requests ENABLE ROW LEVEL SECURITY;

-- --------------------------------------------------------------------
-- 2. Lecture : uniquement les deux membres (et les administrateurs)
-- --------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_conversation_member(p_conversation UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.conversations c
    WHERE c.id = p_conversation AND auth.uid() IN (c.user_a, c.user_b)
  );
$$;

DROP POLICY IF EXISTS "Members read their conversations" ON public.conversations;
CREATE POLICY "Members read their conversations"
  ON public.conversations FOR SELECT
  USING (auth.uid() IN (user_a, user_b) OR public.is_privileged());

DROP POLICY IF EXISTS "Members read their messages" ON public.messages;
CREATE POLICY "Members read their messages"
  ON public.messages FOR SELECT
  USING (public.is_conversation_member(conversation_id) OR public.is_privileged());

-- Envoi : l'expéditeur est soi-même, membre de la conversation.
DROP POLICY IF EXISTS "Members send messages" ON public.messages;
CREATE POLICY "Members send messages"
  ON public.messages FOR INSERT
  WITH CHECK (
    sender_id = auth.uid()
    AND public.is_conversation_member(conversation_id)
    AND read_at IS NULL
    AND notified_at IS NULL
  );

-- Aucune écriture directe sur conversations (RPC start_conversation) ni
-- sur les demandes (RPC request_guardian_contact) ; lecture admin seule.
DROP POLICY IF EXISTS "Admins read guardian requests" ON public.guardian_contact_requests;
CREATE POLICY "Admins read guardian requests"
  ON public.guardian_contact_requests FOR SELECT
  USING (public.is_privileged());

GRANT SELECT ON public.conversations TO authenticated;
GRANT SELECT, INSERT ON public.messages TO authenticated;
REVOKE ALL ON public.guardian_contact_requests FROM anon, authenticated;
GRANT SELECT ON public.guardian_contact_requests TO authenticated;
REVOKE ALL ON public.conversations, public.messages FROM anon;

-- --------------------------------------------------------------------
-- 3. Démarrer une conversation depuis le profil d'un talent
-- --------------------------------------------------------------------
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
    INTO v_talent
    FROM public.talent_profiles t
    WHERE t.slug = p_talent_slug;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Profil introuvable.';
  END IF;
  IF v_talent.user_id = v_me THEN
    RAISE EXCEPTION 'C''est ton propre profil.';
  END IF;
  IF COALESCE(v_talent.minor, false) THEN
    RAISE EXCEPTION 'Ce talent est mineur : la messagerie directe est désactivée. Utilisez la demande au représentant légal.';
  END IF;

  -- Conversation déjà ouverte entre les deux comptes, dans un sens ou l'autre.
  SELECT id INTO v_id FROM public.conversations
    WHERE (user_a = v_me AND user_b = v_talent.user_id)
       OR (user_a = v_talent.user_id AND user_b = v_me)
    LIMIT 1;
  IF v_id IS NOT NULL THEN
    RETURN v_id;
  END IF;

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

REVOKE ALL ON FUNCTION public.start_conversation(TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.start_conversation(TEXT) TO authenticated;

-- --------------------------------------------------------------------
-- 4. Garde-fous à l'envoi : jamais vers un mineur, débit limité
-- --------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.check_message_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_minor BOOLEAN;
BEGIN
  NEW.body := btrim(NEW.body);
  NEW.created_at := NOW();

  SELECT COALESCE(public.is_talent_minor(t.date_of_birth), false) INTO v_minor
    FROM public.conversations c
    LEFT JOIN public.talent_profiles t ON t.id = c.talent_id
    WHERE c.id = NEW.conversation_id;
  IF v_minor THEN
    RAISE EXCEPTION 'Messagerie désactivée : ce talent est mineur.';
  END IF;

  IF (SELECT count(*) FROM public.messages
      WHERE sender_id = NEW.sender_id AND created_at > NOW() - INTERVAL '10 minutes') >= 40 THEN
    RAISE EXCEPTION 'Trop de messages envoyés. Patiente quelques minutes.';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_check_message_insert ON public.messages;
CREATE TRIGGER trg_check_message_insert
  BEFORE INSERT ON public.messages
  FOR EACH ROW EXECUTE FUNCTION public.check_message_insert();

CREATE OR REPLACE FUNCTION public.touch_conversation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  UPDATE public.conversations SET last_message_at = NEW.created_at
    WHERE id = NEW.conversation_id;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_touch_conversation ON public.messages;
CREATE TRIGGER trg_touch_conversation
  AFTER INSERT ON public.messages
  FOR EACH ROW EXECUTE FUNCTION public.touch_conversation();

-- Le destinataire marque la conversation comme lue.
CREATE OR REPLACE FUNCTION public.mark_conversation_read(p_conversation UUID)
RETURNS VOID
LANGUAGE sql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  UPDATE public.messages
     SET read_at = NOW()
   WHERE conversation_id = p_conversation
     AND read_at IS NULL
     AND sender_id <> auth.uid()
     AND public.is_conversation_member(p_conversation);
$$;

REVOKE ALL ON FUNCTION public.mark_conversation_read(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.mark_conversation_read(UUID) TO authenticated;

-- Liste de mes conversations avec le nom et la photo de l'autre membre.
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
  SELECT c.id,
         o.id,
         COALESCE(o.display_name, 'Membre Teranga'),
         o.avatar_url,
         ot.slug,
         lm.body,
         c.last_message_at,
         lm.sender_id = auth.uid(),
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
   ORDER BY c.last_message_at DESC;
$$;

REVOKE ALL ON FUNCTION public.my_conversations() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.my_conversations() TO authenticated;

-- --------------------------------------------------------------------
-- 5. Talent mineur : demande au représentant légal
-- --------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.request_guardian_contact(p_talent_slug TEXT, p_body TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_me UUID := auth.uid();
  v_talent RECORD;
BEGIN
  IF v_me IS NULL THEN
    RAISE EXCEPTION 'Connexion requise.';
  END IF;
  SELECT t.id, t.user_id, public.is_talent_minor(t.date_of_birth) AS minor
    INTO v_talent FROM public.talent_profiles t WHERE t.slug = p_talent_slug;
  IF NOT FOUND OR NOT COALESCE(v_talent.minor, false) THEN
    RAISE EXCEPTION 'Demande réservée aux profils de talents mineurs.';
  END IF;
  IF v_talent.user_id = v_me THEN
    RAISE EXCEPTION 'C''est ton propre profil.';
  END IF;
  IF (SELECT count(*) FROM public.guardian_contact_requests
      WHERE sender_id = v_me AND created_at > NOW() - INTERVAL '1 day') >= 5 THEN
    RAISE EXCEPTION 'Trop de demandes aujourd''hui. Réessaie demain.';
  END IF;
  INSERT INTO public.guardian_contact_requests (talent_id, sender_id, body)
  VALUES (v_talent.id, v_me, btrim(p_body));
END;
$$;

REVOKE ALL ON FUNCTION public.request_guardian_contact(TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.request_guardian_contact(TEXT, TEXT) TO authenticated;

-- Le talent renseigne lui-même l'e-mail de son représentant légal
-- (talent_private_contacts : insertion / mise à jour déjà autorisées par RLS).
CREATE OR REPLACE FUNCTION public.set_my_guardian(p_name TEXT, p_email TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_talent UUID;
BEGIN
  SELECT id INTO v_talent FROM public.talent_profiles WHERE user_id = auth.uid();
  IF v_talent IS NULL THEN
    RAISE EXCEPTION 'Profil sportif introuvable.';
  END IF;
  IF NULLIF(btrim(p_email), '') IS NOT NULL
     AND btrim(p_email) !~ '^[^[:space:]@<>,"'']+@[^[:space:]@<>,"'']+\.[^[:space:]@<>,"'']+$' THEN
    RAISE EXCEPTION 'Adresse e-mail du représentant invalide.';
  END IF;
  INSERT INTO public.talent_private_contacts (talent_id, guardian_name, guardian_email)
  VALUES (v_talent, NULLIF(btrim(p_name), ''), NULLIF(lower(btrim(p_email)), ''))
  ON CONFLICT (talent_id) DO UPDATE
    SET guardian_name = EXCLUDED.guardian_name,
        guardian_email = EXCLUDED.guardian_email;
END;
$$;

REVOKE ALL ON FUNCTION public.set_my_guardian(TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.set_my_guardian(TEXT, TEXT) TO authenticated;

-- --------------------------------------------------------------------
-- 6. Temps réel : les nouveaux messages sont diffusés (RLS appliquée)
-- --------------------------------------------------------------------
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime')
     AND NOT EXISTS (SELECT 1 FROM pg_publication_tables
                     WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'messages') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
  END IF;
END $$;
