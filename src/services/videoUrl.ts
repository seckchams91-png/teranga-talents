export type VideoProvider = "youtube" | "vimeo";

export interface ParsedVideo {
  provider: VideoProvider;
  id: string;
}

// Seuls YouTube et Vimeo sont acceptés : le contenu derrière l'identifiant ne
// peut pas être remplacé après la validation par un administrateur. Les
// lecteurs sont toujours reconstruits depuis l'identifiant, jamais depuis le
// lien saisi.
export function parseVideoUrl(raw: string): ParsedVideo | null {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  const host = url.hostname.replace(/^(www\.|m\.)/, "");
  const ytId = /^[A-Za-z0-9_-]{11}$/;
  if (host === "youtu.be") {
    const id = url.pathname.slice(1).split("/")[0];
    return ytId.test(id) ? { provider: "youtube", id } : null;
  }
  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const v = url.searchParams.get("v");
    if (v && ytId.test(v)) return { provider: "youtube", id: v };
    const m = url.pathname.match(
      /^\/(?:shorts|embed|live)\/([A-Za-z0-9_-]{11})(?:[/?]|$)/,
    );
    return m ? { provider: "youtube", id: m[1] } : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const m = url.pathname.match(/^\/(?:video\/)?(\d{6,12})(?:\/|$)/);
    return m ? { provider: "vimeo", id: m[1] } : null;
  }
  return null;
}

export const canonicalUrl = (v: ParsedVideo) =>
  v.provider === "youtube"
    ? `https://www.youtube.com/watch?v=${v.id}`
    : `https://vimeo.com/${v.id}`;

export const embedUrl = (v: ParsedVideo) =>
  v.provider === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${v.id}`
    : `https://player.vimeo.com/video/${v.id}`;

export const thumbnailUrl = (v: ParsedVideo) =>
  v.provider === "youtube"
    ? `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`
    : undefined;
