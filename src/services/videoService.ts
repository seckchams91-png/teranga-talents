import { supabase, isSupabaseConfigured } from "../lib/supabase";
import {
  canonicalUrl,
  embedUrl,
  parseVideoUrl,
  thumbnailUrl,
} from "./videoUrl";

export { canonicalUrl, embedUrl, parseVideoUrl, thumbnailUrl };
export type ModerationStatus = "pending" | "approved" | "rejected";

export type ProcessingStatus = "uploaded" | "processing" | "ready" | "failed";

export interface TalentVideoRow {
  id: string;
  talent_id: string;
  title: string;
  video_type: string;
  storage_provider: string;
  storage_path: string;
  thumbnail_path: string | null;
  duration_seconds: number | null;
  moderation_status: ModerationStatus;
  processing_status: ProcessingStatus;
  processing_error: string | null;
  created_at: string;
}

export const isUpload = (v: Pick<TalentVideoRow, "storage_provider">) =>
  v.storage_provider === "supabase";

// Formats filmés par les téléphones ; tout est converti en MP4 côté serveur.
const UPLOAD_TYPES: Record<string, string> = {
  "video/mp4": "mp4",
  "video/quicktime": "mov",
  "video/webm": "webm",
  "video/x-m4v": "m4v",
  "video/3gpp": "3gp",
  "video/x-matroska": "mkv",
};
const EXT_TYPES: Record<string, string> = Object.fromEntries(
  Object.entries(UPLOAD_TYPES).map(([type, ext]) => [ext, type]),
);
export const MAX_UPLOAD_BYTES = 300 * 1024 * 1024;
export const MAX_VIDEO_MINUTES = 3;
// Durée de validité des liens de lecture des vidéos envoyées.
const SIGNED_URL_SECONDS = 12 * 3600;

// 32 caractères hexadécimaux. crypto.randomUUID est absent des navigateurs
// Android/iOS plus anciens ; getRandomValues est disponible partout.
function randomName(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export const VIDEO_TYPES: { value: string; label: string }[] = [
  { value: "highlights", label: "Highlights" },
  { value: "match", label: "Match" },
  { value: "training", label: "Entraînement" },
  { value: "competition", label: "Compétition" },
  { value: "technical", label: "Technique" },
  { value: "physical_test", label: "Test physique" },
];

export function parseRow(row: Pick<TalentVideoRow, "storage_path">) {
  return parseVideoUrl(row.storage_path);
}

const COLUMNS =
  "id, talent_id, title, video_type, storage_provider, storage_path, thumbnail_path, duration_seconds, moderation_status, processing_status, processing_error, created_at";

async function myTalentId(userId: string): Promise<string | null> {
  const { data } = await (supabase as any)
    .from("talent_profiles")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle();
  return data?.id || null;
}

export const videoService = {
  async listMine(userId: string): Promise<TalentVideoRow[]> {
    if (!isSupabaseConfigured || !supabase) return [];
    const talentId = await myTalentId(userId);
    if (!talentId) return [];
    const { data } = await (supabase as any)
      .from("talent_videos")
      .select(COLUMNS)
      .eq("talent_id", talentId)
      .order("created_at", { ascending: false });
    return data || [];
  },

  async add(
    userId: string,
    input: { title: string; url: string; videoType: string },
  ): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured || !supabase)
      return { error: "Indisponible en mode démo." };
    const parsed = parseVideoUrl(input.url);
    if (!parsed)
      return {
        error:
          "Lien non reconnu. Collez un lien YouTube (youtube.com, youtu.be, shorts) ou Vimeo.",
      };
    const talentId = await myTalentId(userId);
    if (!talentId)
      return {
        error: "Complétez d’abord votre profil sportif (Modifier mon profil).",
      };
    // moderation_status est forcé à « pending » côté serveur.
    const { error } = await (supabase as any).from("talent_videos").insert({
      talent_id: talentId,
      title: input.title.trim(),
      video_type: input.videoType,
      storage_provider: parsed.provider,
      storage_path: canonicalUrl(parsed),
    });
    return { error: error?.message || null };
  },

  // Envoi direct depuis le téléphone vers video-uploads/<uid>/ (privé), puis
  // création de la ligne : la conversion et la modération suivent côté serveur.
  async uploadFile(
    userId: string,
    file: File,
    input: { title: string; videoType: string },
    onProgress: (ratio: number) => void,
  ): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured || !supabase)
      return { error: "Indisponible en mode démo." };
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    // Certains Android (galerie) fournissent un fichier sans type ni extension :
    // on l'accepte comme MP4, le serveur convertit de toute façon le fichier
    // et signale un format réellement illisible.
    const type = UPLOAD_TYPES[file.type]
      ? file.type
      : EXT_TYPES[ext] ||
        (file.type === "" || file.type.startsWith("video/") ? "video/mp4" : "");
    if (!type)
      return { error: "Ce fichier n’est pas une vidéo. Choisis une vidéo filmée avec ton téléphone." };
    if (file.size > MAX_UPLOAD_BYTES)
      return {
        error: `Vidéo trop lourde (300 Mo max). Filme en 1080p plutôt qu’en 4K, ${MAX_VIDEO_MINUTES} minutes maximum.`,
      };
    const talentId = await myTalentId(userId);
    if (!talentId)
      return { error: "Complète d’abord ton profil sportif (Modifier mon profil)." };
    const token = (await supabase.auth.getSession()).data.session?.access_token;
    if (!token) return { error: "Session expirée : reconnecte-toi." };

    const path = `${userId}/${randomName()}.${UPLOAD_TYPES[type]}`;
    // Requête directe (et non supabase-js) pour suivre la progression.
    const sent = await new Promise<string | null>((resolve) => {
      const xhr = new XMLHttpRequest();
      xhr.open(
        "POST",
        `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/video-uploads/${path}`,
      );
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
      xhr.setRequestHeader("apikey", import.meta.env.VITE_SUPABASE_ANON_KEY);
      xhr.setRequestHeader("Content-Type", type);
      xhr.setRequestHeader("x-upsert", "false");
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress(e.loaded / e.total);
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) return resolve(null);
        let msg = `Envoi refusé (${xhr.status}).`;
        try {
          msg = JSON.parse(xhr.responseText).message || msg;
        } catch {
          /* réponse non JSON */
        }
        resolve(msg);
      };
      xhr.onerror = () =>
        resolve("Connexion interrompue pendant l’envoi. Réessaie avec une meilleure connexion (Wi-Fi).");
      xhr.send(file);
    });
    if (sent) return { error: sent };

    // ponytail: si cette insertion échoue, le fichier brut reste orphelin dans
    // video-uploads ; ajouter un nettoyage des envois sans ligne si ça arrive.
    const { error } = await (supabase as any).from("talent_videos").insert({
      talent_id: talentId,
      title: input.title.trim(),
      video_type: input.videoType,
      storage_provider: "supabase",
      storage_path: path,
    });
    return { error: error?.message || null };
  },

  // Liens de lecture temporaires (bucket privé « videos ») ; la RLS ne les
  // délivre au public que pour une vidéo approuvée.
  async signedUrls(paths: string[]): Promise<Record<string, string>> {
    const unique = [...new Set(paths.filter(Boolean))];
    if (!unique.length || !isSupabaseConfigured || !supabase) return {};
    const { data } = await (supabase as any).storage
      .from("videos")
      .createSignedUrls(unique, SIGNED_URL_SECONDS);
    return Object.fromEntries(
      (data || [])
        .filter((d: any) => d.signedUrl && !d.error)
        .map((d: any) => [d.path, d.signedUrl]),
    );
  },

  async remove(videoId: string): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured || !supabase) return { error: null };
    const { error } = await (supabase as any)
      .from("talent_videos")
      .delete()
      .eq("id", videoId);
    return { error: error?.message || null };
  },

  // Vidéos publiées (RLS : approuvées et visibles uniquement), par talent.
  async listApproved(): Promise<TalentVideoRow[]> {
    if (!isSupabaseConfigured || !supabase) return [];
    const { data } = await (supabase as any)
      .from("talent_videos")
      .select(COLUMNS)
      .eq("moderation_status", "approved")
      .eq("processing_status", "ready")
      .order("created_at", { ascending: false });
    return data || [];
  },

  // Administration : RLS réservée au rôle admin.
  async listForModeration(
    status: ModerationStatus,
  ): Promise<(TalentVideoRow & { talentName: string; talentSlug: string })[]> {
    if (!isSupabaseConfigured || !supabase) return [];
    const sb = supabase as any;
    const { data } = await sb
      .from("talent_videos")
      .select(COLUMNS)
      .eq("moderation_status", status)
      .order("created_at", { ascending: false })
      .limit(200);
    const rows: TalentVideoRow[] = data || [];
    if (!rows.length) return [];
    const { data: talents } = await sb
      .from("talent_profiles")
      .select("id, slug, user_id")
      .in("id", [...new Set(rows.map((r) => r.talent_id))]);
    const { data: people } = await sb
      .from("public_profiles")
      .select("id, display_name")
      .in("id", (talents || []).map((t: any) => t.user_id));
    return rows.map((r) => {
      const t = (talents || []).find((x: any) => x.id === r.talent_id);
      const p = (people || []).find((x: any) => x.id === t?.user_id);
      return {
        ...r,
        talentName: p?.display_name || "Talent",
        talentSlug: t?.slug || "",
      };
    });
  },

  async setStatus(
    videoId: string,
    status: ModerationStatus,
  ): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured || !supabase) return { error: null };
    const { data, error } = await (supabase as any)
      .from("talent_videos")
      .update({ moderation_status: status })
      .eq("id", videoId)
      .select("id");
    if (error) return { error: error.message };
    if (!data?.length) return { error: "Action refusée (compte non administrateur ?)." };
    return { error: null };
  },
};
