import { mkdir, writeFile } from "node:fs/promises";
const url =
  "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800;900&family=Outfit:wght@400;500;600;700;800&display=swap";
const response = await fetch(url, {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
  },
});
if (!response.ok) throw new Error(`Fonts ${response.status}`);
const css = await response.text();
let result =
  "/* Google Fonts, latin subset. Barlow Condensed / Outfit — SIL Open Font License. */\n";
let count = 0;
await mkdir("public/fonts", { recursive: true });
const seen = new Map();
for (const block of css.matchAll(
  /\/\* latin \*\/\s*(@font-face\s*\{[^}]+\})/g,
)) {
  let face = block[1];
  const remote = face.match(/url\(([^)]+)\)/)?.[1];
  if (!remote) continue;
  let local = seen.get(remote);
  if (!local) {
    local = `font-${seen.size}.woff2`;
    const r = await fetch(remote);
    if (!r.ok) throw new Error(`Font ${r.status}`);
    await writeFile(
      `public/fonts/${local}`,
      Buffer.from(await r.arrayBuffer()),
    );
    seen.set(remote, local);
  }
  face = face.replace(remote, `./${local}`);
  result += face + "\n";
  count++;
}
if (!count) throw new Error("No latin font faces found");
await writeFile("public/fonts/fonts.css", result);
console.log(`${seen.size} fichiers de polices locaux pour ${count} faces.`);
