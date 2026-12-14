import { supabase, isSupabaseConfigured } from "../lib/supabase";

export type ReportTarget = "video" | "photo" | "message" | "profile";
export const REPORT_REASONS: [string, string][] = [
  ["inapproprie", "Contenu inapproprié ou choquant"],
  ["harcelement", "Harcèlement ou menace"],
  ["usurpation", "Faux profil ou usurpation d’identité"],
  ["mineur", "Met un mineur en danger"],
  ["spam", "Arnaque ou publicité"],
  ["autre", "Autre raison"],
];

export interface ReportRow {
  id: string;
  target_type: ReportTarget;
  target_id: string;
  target_label: string | null;
  reason: string;
  details: string | null;
  created_at: string;
  handled_at: string | null;
}

const sb = () => supabase as any;
const errText = (e: any) => (e?.message as string) || "Une erreur est survenue. Réessaie.";

export const safetyService = {
  async report(reporterId: string, type: ReportTarget, targetId: string, label: string, reason: string, details: string) {
    if (!isSupabaseConfigured) return "Service indisponible.";
    const { error } = await sb().from("content_reports").insert({
      reporter_id: reporterId,
      target_type: type,
      target_id: targetId.slice(0, 200),
      target_label: label.slice(0, 300) || null,
      reason,
      details: details.trim().slice(0, 1000) || null,
    });
    return error ? errText(error) : null;
  },

  async blockUser(blockerId: string, blockedId: string) {
    const { error } = await sb().from("user_blocks").insert({ blocker_id: blockerId, blocked_id: blockedId });
    return error && !String(error.message).includes("duplicate") ? errText(error) : null;
  },

  async blockTalent(slug: string) {
    const { error } = await sb().rpc("block_talent", { p_talent_slug: slug });
    return error ? errText(error) : null;
  },

  async unblock(blockerId: string, blockedId: string) {
    const { error } = await sb().from("user_blocks").delete().eq("blocker_id", blockerId).eq("blocked_id", blockedId);
    return error ? errText(error) : null;
  },

  async myBlocks(userId: string): Promise<string[]> {
    if (!isSupabaseConfigured) return [];
    const { data } = await sb().from("user_blocks").select("blocked_id").eq("blocker_id", userId);
    return (data || []).map((r: { blocked_id: string }) => r.blocked_id);
  },

  // Administration
  async listReports(open: boolean): Promise<ReportRow[]> {
    let q = sb()
      .from("content_reports")
      .select("id, target_type, target_id, target_label, reason, details, created_at, handled_at")
      .order("created_at", { ascending: false })
      .limit(200);
    q = open ? q.is("handled_at", null) : q.not("handled_at", "is", null);
    const { data } = await q;
    return data || [];
  },

  async markHandled(id: string) {
    const { error } = await sb().from("content_reports").update({ handled_at: new Date().toISOString() }).eq("id", id);
    return error ? errText(error) : null;
  },
};
