// Vérifie l'analyse des liens vidéo : node scripts/check-video-urls.mjs
import { build } from "esbuild";
import assert from "node:assert/strict";

const out = await build({
  entryPoints: ["src/services/videoUrl.ts"],
  bundle: true,
  format: "esm",
  write: false,
  platform: "neutral",
});
const { parseVideoUrl, embedUrl } = await import(
  `data:text/javascript,${encodeURIComponent(out.outputFiles[0].text)}`
);

const yt = { provider: "youtube", id: "dQw4w9WgXcQ" };
for (const url of [
  "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "https://youtube.com/watch?v=dQw4w9WgXcQ&t=42s",
  "https://m.youtube.com/watch?v=dQw4w9WgXcQ",
  "https://youtu.be/dQw4w9WgXcQ?si=abc",
  "https://www.youtube.com/shorts/dQw4w9WgXcQ",
  "https://www.youtube.com/embed/dQw4w9WgXcQ",
])
  assert.deepEqual(parseVideoUrl(url), yt, url);

assert.deepEqual(parseVideoUrl("https://vimeo.com/76979871"), {
  provider: "vimeo",
  id: "76979871",
});
assert.deepEqual(parseVideoUrl("https://player.vimeo.com/video/76979871"), {
  provider: "vimeo",
  id: "76979871",
});

for (const bad of [
  "http://www.youtube.com/watch?v=dQw4w9WgXcQ", // pas https
  "https://evil.com/watch?v=dQw4w9WgXcQ", // autre hôte
  "https://youtube.com.evil.com/watch?v=dQw4w9WgXcQ",
  "https://www.youtube.com/watch?v=short", // identifiant invalide
  "https://www.youtube.com/shorts/dQw4w9WgXcQextra",
  "https://example.com/video.mp4", // lien direct refusé
  "javascript:alert(1)",
  "pas une url",
])
  assert.equal(parseVideoUrl(bad), null, bad);

assert.equal(
  embedUrl(yt),
  "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
);
console.log("Liens vidéo : toutes les vérifications passent.");
