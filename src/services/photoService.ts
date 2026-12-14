import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { shrinkImage } from "./myProfileService";

export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const PHOTO_MAX_SIDE = 1600;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export interface PhotoRow {
  id: string;
  storage_path: string;
  caption: string | null;
  width: number | null;
  height: number | null;
  created_at: string;
  moderation_status?: "approved" | "rejected";
  author_name?: string;
  author_avatar?: string | null;
  talent_slug?: string | null;
}

const sb = () => supabase as any;
export const photoUrl = (path: string) =>
  isSupabaseConfigured ? sb().storage.from("photos").getPublicUrl(path).data.publicUrl as string : "";

const randomName = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");

async function sizeOf(blob: Blob): Promise<{ width: number; height: number } | null> {
  try {
    const bmp = await createImageBitmap(blob);
    const out = { width: bmp.width, height: bmp.height };
    bmp.close();
    return out;
  } catch {
    return null;
  }
}

export const photoService = {
  async upload(userId: string, file: File, caption: string): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured) return { error: "Service indisponible." };
    if (!TYPES.includes(file.type)) return { error: "Formats acceptés : JPEG, PNG ou WebP." };
    if (file.size > MAX_PHOTO_BYTES) return { error: "Photo trop lourde (10 Mo maximum)." };
    const blob = (await shrinkImage(file, PHOTO_MAX_SIDE)) || file;
    const ext = blob.type === "image/png" ? "png" : blob.type === "image/webp" ? "webp" : "jpg";
    const path = `${userId}/${randomName()}.${ext}`;
    const dims = await sizeOf(blob);
    const up = await sb().storage.from("photos").upload(path, blob, { contentType: blob.type || "image/jpeg", upsert: false });
    if (up.error) return { error: "Envoi impossible. Vérifie ta connexion et réessaie." };
    const { error } = await sb().from("user_photos").insert({
      user_id: userId,
      storage_path: path,
      caption: caption.trim().slice(0, 200) || null,
      width: dims?.width ?? null,
      height: dims?.height ?? null,
    });
    if (error) {
      await sb().storage.from("photos").remove([path]);
      return { error: error.message || "Publication impossible." };
    }
    return { error: null };
  },

  async listMine(userId: string): Promise<PhotoRow[]> {
    if (!isSupabaseConfigured) return [];
    const { data } = await sb()
      .from("user_photos")
      .select("id, storage_path, caption, width, height, created_at, moderation_status")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    return data || [];
  },

  async remove(id: string): Promise<{ error: string | null }> {
    const { error } = await sb().from("user_photos").delete().eq("id", id);
    return { error: error ? "Suppression impossible." : null };
  },

  // Dernières photos publiées (toutes, ou celles d'un talent).
  async latest(limit = 24, talentSlug?: string): Promise<PhotoRow[]> {
    if (!isSupabaseConfigured) return [];
    const { data } = await sb().rpc("latest_photos", { p_limit: limit, p_talent_slug: talentSlug ?? null });
    return data || [];
  },

  // Administration : photos publiées ou retirées, plus récentes d'abord.
  async listForModeration(status: "approved" | "rejected"): Promise<(PhotoRow & { user_id: string })[]> {
    const { data } = await sb()
      .from("user_photos")
      .select("id, user_id, storage_path, caption, width, height, created_at, moderation_status")
      .eq("moderation_status", status)
      .order("created_at", { ascending: false })
      .limit(200);
    return data || [];
  },

  async setStatus(id: string, status: "approved" | "rejected"): Promise<{ error: string | null }> {
    const { data, error } = await sb().from("user_photos").update({ moderation_status: status }).eq("id", id).select("id");
    if (error) return { error: error.message };
    if (!data?.length) return { error: "Action refusée (compte non administrateur ?)." };
    return { error: null };
  },
};
