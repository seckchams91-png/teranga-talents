import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { lookupService } from "../services/lookupService";
import {
  embedUrl,
  isUpload,
  parseRow,
  videoService,
} from "../services/videoService";
import { createAvatarSvg, COLOR_ACCENT } from "../utils/mediaGenerators";
import { SPORTS, SportTalent } from "./data";

// Les filtres utilisent les noms courts de SPORTS (« Lutte ») ; la base peut
// porter un libellé plus long (« Lutte Sénégalaise »).
const toFilterSport = (dbName: string) =>
  SPORTS.find((s) => dbName === s.name || dbName.startsWith(`${s.name} `))
    ?.name || dbName;

// Les écrans (favoris, comparateur) identifient les talents par un nombre ;
// la base utilise des UUID. On dérive un nombre stable, hors de la plage des
// identifiants de démo.
const numericId = (uuid: string) =>
  1_000_000_000 + parseInt(uuid.replace(/-/g, "").slice(0, 7), 16);

let cached: SportTalent[] | null = null;
let pending: Promise<SportTalent[]> | null = null;

async function fetchRealTalents(): Promise<SportTalent[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  // Vue publique : la date de naissance n'y figure pas (seulement l'âge).
  const { data, error } = await (supabase as any)
    .from("talent_profiles_public")
    .select(
      "id, user_id, slug, gender, sport_id, primary_position_id, region_id, city, height_cm, weight_kg, bio, verification_status, age_years, is_minor, created_at",
    )
    .order("created_at", { ascending: false });
  if (error || !data?.length) return [];

  const userIds = data.map((t: any) => t.user_id);
  const [sports, regions, positions, profilesRes, approved] = await Promise.all([
    lookupService.getSports(),
    lookupService.getRegions(),
    lookupService.getAllPositions(),
    (supabase as any)
      .from("public_profiles")
      .select("id, display_name, avatar_url")
      .in("id", userIds),
    videoService.listApproved(),
  ]);
  const uploads = approved.filter(isUpload);
  const signed = await videoService.signedUrls(
    uploads.flatMap((v) => [v.storage_path, v.thumbnail_path || ""]),
  );
  const embedsOf = (talentId: string): NonNullable<SportTalent["embeds"]> =>
    approved
      .filter((v) => v.talent_id === talentId)
      .flatMap((v): NonNullable<SportTalent["embeds"]> => {
        const base = { id: v.id, title: v.title, type: v.video_type, createdAt: v.created_at };
        if (isUpload(v)) {
          const src = signed[v.storage_path];
          return src
            ? [{
                ...base,
                kind: "file" as const,
                src,
                poster: v.thumbnail_path ? signed[v.thumbnail_path] : undefined,
              }]
            : [];
        }
        const parsed = parseRow(v);
        return parsed
          ? [{ ...base, kind: "iframe" as const, src: embedUrl(parsed) }]
          : [];
      });
  const nameOf = (list: { id: string; name: string }[], id?: string) =>
    list.find((x) => x.id === id)?.name || "";
  const profiles: Record<string, any> = Object.fromEntries(
    (profilesRes.data || []).map((p: any) => [p.id, p]),
  );

  return data.map((t: any): SportTalent => {
    const p = profiles[t.user_id] || {};
    const embeds = embedsOf(t.id);
    // Première vidéo envoyée : aperçu au survol sur la carte talent.
    const preview = embeds.find((e) => e.kind === "file");
    const name = p.display_name || "Talent Teranga";
    const initials = name
      .split(/\s+/)
      .map((w: string) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const verified = t.verification_status === "verified";
    return {
      id: numericId(t.id),
      slug: t.slug,
      name,
      age: t.age_years ?? 0,
      city: t.city || "",
      region: nameOf(regions, t.region_id),
      country: "Sénégal",
      sex: t.gender === "F" ? "Femme" : t.gender === "M" ? "Homme" : "Non renseigné",
      sport: toFilterSport(nameOf(sports, t.sport_id)),
      specialty: nameOf(positions, t.primary_position_id),
      club: "Sans structure",
      level: "Non renseigné",
      panel: -1,
      photo: p.avatar_url || createAvatarSvg(initials || "TT", COLOR_ACCENT),
      height: t.height_cm ? Math.round(Number(t.height_cm)) : undefined,
      weight: t.weight_kg ? Math.round(Number(t.weight_kg)) : undefined,
      verified,
      bio: t.bio || "Mon parcours sportif commence ici.",
      embeds,
      video: preview
        ? { url: preview.src, title: preview.title, poster: preview.poster }
        : undefined,
      stats: [],
      history: [],
      trust: [
        { label: "Identité vérifiée", confirmed: verified },
        { label: "Club confirmé", confirmed: false },
        { label: "Académie confirmée", confirmed: false },
        { label: "Performances certifiées", confirmed: false },
      ],
      demo: false,
      isMinor: !!t.is_minor,
      userId: t.user_id,
      source: "Profil inscrit sur Teranga Talents",
      verificationStatus: t.verification_status || "unverified",
    };
  });
}

export function invalidateRealTalents() {
  cached = null;
  pending = null;
}

export function loadRealTalents(): Promise<SportTalent[]> {
  if (cached) return Promise.resolve(cached);
  if (!pending)
    pending = fetchRealTalents()
      .catch(() => [])
      .then((list) => (cached = list));
  return pending;
}

// Uniquement les talents réellement inscrits.
export function useAllTalents() {
  const [real, setReal] = useState<SportTalent[]>(cached || []);
  const [loading, setLoading] = useState(isSupabaseConfigured && !cached);
  useEffect(() => {
    let alive = true;
    loadRealTalents().then((list) => {
      if (!alive) return;
      setReal(list);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);
  return { talents: real, loading };
}

export type FeedVideo = NonNullable<SportTalent["embeds"]>[number] & {
  talent: SportTalent;
};

// Toutes les vidéos publiées, toutes disciplines, de la plus récente à la plus ancienne.
export function useVideoFeed() {
  const { talents, loading } = useAllTalents();
  const videos: FeedVideo[] = talents
    .flatMap((t) => (t.embeds || []).map((v) => ({ ...v, talent: t })))
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  return { videos, loading };
}
