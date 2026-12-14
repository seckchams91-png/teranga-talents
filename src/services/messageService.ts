import { supabase, isSupabaseConfigured } from "../lib/supabase";

export interface ConversationSummary {
  id: string;
  other_id: string;
  other_name: string;
  other_avatar: string | null;
  other_talent_slug: string | null;
  last_message: string | null;
  last_message_at: string;
  last_sender_is_me: boolean | null;
  unread: number;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  body: string;
  created_at: string;
  read_at: string | null;
}

export const MAX_MESSAGE = 2000;
const sb = () => supabase as any;
// Messages d'erreur de la base (RAISE EXCEPTION) : déjà rédigés pour l'utilisateur.
const errText = (e: any) => (e?.message as string) || "Une erreur est survenue. Réessaie.";

export const messageService = {
  async start(talentSlug: string): Promise<{ id: string | null; error: string | null }> {
    if (!isSupabaseConfigured) return { id: null, error: "Messagerie indisponible." };
    const { data, error } = await sb().rpc("start_conversation", { p_talent_slug: talentSlug });
    return error ? { id: null, error: errText(error) } : { id: data as string, error: null };
  },

  async listConversations(): Promise<ConversationSummary[]> {
    if (!isSupabaseConfigured) return [];
    const { data } = await sb().rpc("my_conversations");
    return data || [];
  },

  async listMessages(conversationId: string): Promise<Message[]> {
    if (!isSupabaseConfigured) return [];
    const { data } = await sb()
      .from("messages")
      .select("id, conversation_id, sender_id, body, created_at, read_at")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true })
      .limit(500);
    return data || [];
  },

  async send(conversationId: string, senderId: string, body: string): Promise<{ message: Message | null; error: string | null }> {
    const text = body.trim();
    if (!text) return { message: null, error: null };
    if (text.length > MAX_MESSAGE) return { message: null, error: `Message trop long (${MAX_MESSAGE} caractères maximum).` };
    const { data, error } = await sb()
      .from("messages")
      .insert({ conversation_id: conversationId, sender_id: senderId, body: text })
      .select("id, conversation_id, sender_id, body, created_at, read_at")
      .single();
    return error ? { message: null, error: errText(error) } : { message: data, error: null };
  },

  async markRead(conversationId: string) {
    if (!isSupabaseConfigured) return;
    await sb().rpc("mark_conversation_read", { p_conversation: conversationId });
  },

  // Nouveaux messages de toutes mes conversations (la RLS filtre côté serveur).
  subscribe(onInsert: (m: Message) => void): () => void {
    if (!isSupabaseConfigured || !supabase) return () => {};
    const channel = sb()
      .channel(`messages-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, (p: any) => onInsert(p.new as Message))
      .subscribe();
    return () => {
      sb().removeChannel(channel);
    };
  },

  async requestGuardianContact(talentSlug: string, body: string): Promise<string | null> {
    if (!isSupabaseConfigured) return "Service indisponible.";
    const { error } = await sb().rpc("request_guardian_contact", { p_talent_slug: talentSlug, p_body: body });
    return error ? errText(error) : null;
  },

  async setMyGuardian(name: string, email: string): Promise<string | null> {
    const { error } = await sb().rpc("set_my_guardian", { p_name: name, p_email: email });
    return error ? errText(error) : null;
  },

  async getMyGuardian(): Promise<{ name: string; email: string }> {
    const { data } = await sb()
      .from("talent_private_contacts")
      .select("guardian_name, guardian_email")
      .maybeSingle();
    return { name: data?.guardian_name || "", email: data?.guardian_email || "" };
  },
};
