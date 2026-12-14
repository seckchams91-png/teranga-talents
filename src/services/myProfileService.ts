import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { Talent } from "../types/talent";
import { isMinor, calculateAge } from "../utils/ageHelpers";
import { createAvatarSvg, COLOR_ACCENT } from "../utils/mediaGenerators";

// Charge le profil sportif réel de l'utilisateur connecté (talent_profiles +
// profiles + libellés sport/poste/région), mappé vers le type Talent du
// dashboard. date_of_birth est révoqué en lecture directe : le propriétaire la
// lit via la fonction SECURITY DEFINER get_my_date_of_birth().
export const MAX_AVATAR_BYTES = 10 * 1024 * 1024;
const AVATAR_MAX_SIDE = 800;

// Réduit une photo (côté le plus long ≤ maxSide px, JPEG 85 %). Renvoie null si
// le navigateur ne sait pas la décoder : on envoie alors l'original.
export async function shrinkImage(file: File, maxSide = AVATAR_MAX_SIDE): Promise<Blob | null> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#fff"; // fond blanc pour les PNG transparents
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.85),
    );
    // Garde l'original s'il est déjà plus léger (petite image).
    return blob && blob.size < file.size ? blob : null;
  } catch {
    return null;
  }
}

export interface MyProfileInput {
  firstName: string;
  lastName: string;
  // Profil sportif (rôle talent uniquement)
  sportId?: string;
  positionId?: string;
  regionId?: string;
  city?: string;
  bio?: string;
  heightCm?: number | null;
  weightKg?: number | null;
  dateOfBirth?: string; // requis seulement à la création de la ligne
}

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const myProfileService = {
  // Enregistre l'identité (profiles) et, pour un talent, le profil sportif.
  // Mise à jour si la ligne talent_profiles existe, création sinon (comptes
  // inscrits avant la création automatique du profil sportif).
  async saveMyProfile(
    userId: string,
    input: MyProfileInput,
    isTalent: boolean,
  ): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured || !supabase) return { error: null };
    const sb = supabase as any;
    const first = input.firstName.trim();
    const last = input.lastName.trim();
    const { error: pErr } = await sb
      .from("profiles")
      .update({
        first_name: first,
        last_name: last,
        display_name: `${first} ${last}`.trim(),
      })
      .eq("id", userId);
    if (pErr) return { error: pErr.message };
    if (!isTalent) return { error: null };

    const sport = {
      sport_id: input.sportId,
      primary_position_id: input.positionId || null,
      region_id: input.regionId,
      city: input.city?.trim(),
      bio: input.bio?.trim() || null,
      height_cm: input.heightCm ?? null,
      weight_kg: input.weightKg ?? null,
    };
    const { data: existing, error: selErr } = await sb
      .from("talent_profiles")
      .select("id")
      .eq("user_id", userId)
      .maybeSingle();
    if (selErr) return { error: selErr.message };

    if (existing) {
      const { error } = await sb
        .from("talent_profiles")
        .update(sport)
        .eq("user_id", userId);
      return { error: error?.message || null };
    }
    if (!input.dateOfBirth)
      return { error: "Renseignez votre date de naissance." };
    const { error } = await sb.from("talent_profiles").insert({
      ...sport,
      user_id: userId,
      date_of_birth: input.dateOfBirth,
      slug: `${slugify(`${first}-${last}`) || "talent"}-${userId.slice(0, 8)}`,
    });
    return { error: error?.message || null };
  },

  // Envoie la photo dans avatars/<uid>/ puis l'enregistre sur le profil.
  // Fichier accepté jusqu'à 10 Mo, puis réduit dans le navigateur (800 px,
  // JPEG) pour que les passeports restent légers en données mobiles. Le
  // bucket refuse côté serveur > 10 Mo ou hors JPEG/PNG/WebP.
  async uploadAvatar(
    userId: string,
    file: File,
  ): Promise<{ url: string | null; error: string | null }> {
    if (!isSupabaseConfigured || !supabase)
      return { url: null, error: "Envoi de photo indisponible en mode démo." };
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      return { url: null, error: "Formats acceptés : JPEG, PNG ou WebP." };
    if (file.size > MAX_AVATAR_BYTES)
      return { url: null, error: "Photo trop lourde (10 Mo maximum)." };
    const upload = (await shrinkImage(file)) || file;
    const ext = upload.type.split("/")[1].replace("jpeg", "jpg");
    const path = `${userId}/avatar-${Date.now()}.${ext}`;
    const sb = supabase as any;
    const { error: upErr } = await sb.storage
      .from("avatars")
      .upload(path, upload, { contentType: upload.type });
    if (upErr) return { url: null, error: upErr.message };
    const url: string = sb.storage.from("avatars").getPublicUrl(path).data
      .publicUrl;
    const { error: dbErr } = await sb
      .from("profiles")
      .update({ avatar_url: url })
      .eq("id", userId);
    if (dbErr) return { url: null, error: dbErr.message };
    return { url, error: null };
  },

  async getMyTalent(userId: string): Promise<Talent | null> {
    if (!isSupabaseConfigured || !supabase) return null;
    try {
      const { data, error } = await (supabase as any)
        .from("talent_profiles")
        .select(
          `
          id, slug, city, bio, dominant_side, height_cm, weight_kg,
          availability_status, verification_status, secondary_positions,
          sports:sport_id ( name ),
          positions_specialties:primary_position_id ( name ),
          regions:region_id ( name ),
          profiles:user_id ( first_name, last_name, avatar_url )
        `,
        )
        .eq("user_id", userId)
        .maybeSingle();

      if (error || !data) return null;

      let dob: string | undefined;
      const { data: dobData } = await (supabase as any).rpc(
        "get_my_date_of_birth",
      );
      if (typeof dobData === "string" && dobData) dob = dobData;

      const fName = data.profiles?.first_name || "Sportif";
      const lName = data.profiles?.last_name || "";
      const initials = `${fName[0] || "T"}${lName[0] || ""}`.toUpperCase();
      const isVerified = data.verification_status === "verified";

      return {
        id: 0,
        slug: data.slug,
        role: "joueur",
        prenom: fName,
        nom: lName,
        age: dob ? calculateAge(dob, 0) : 0,
        date_of_birth: dob,
        nationalite: "Sénégalaise",
        ville: data.city || "",
        region: data.regions?.name || undefined,
        taille: data.height_cm ? Math.round(Number(data.height_cm)) : 0,
        poids: data.weight_kg ? Math.round(Number(data.weight_kg)) : 0,
        pied: data.dominant_side || "Droit",
        poste: data.positions_specialties?.name || "",
        postes_secondaires: data.secondary_positions || [],
        mineur: dob ? isMinor(dob) : false,
        club: "",
        division: "",
        statut: "Agent libre",
        discipline: data.sports?.name || "",
        sport: data.sports?.name || "",
        photo: data.profiles?.avatar_url || createAvatarSvg(initials, COLOR_ACCENT),
        verified: isVerified,
        verification_status: data.verification_status || "unverified",
        isVerified,
        bio: data.bio || undefined,
        stats: [],
        videos: [],
        clubs_precedents: [],
      } as Talent;
    } catch {
      return null;
    }
  },
};
