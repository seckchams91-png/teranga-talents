// node build-root.mjs <projet> <largeur> <hauteur> : écrit index.html (scènes + audio) pour la version de lancement v2
import { writeFileSync } from "node:fs"; import { execSync } from "node:child_process"; import path from "node:path";
const [, , dir, W, H] = process.argv;
const dur = (f) => (Math.floor(parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${path.join(dir, f)}"`).toString()) * 100) / 100).toFixed(2);
const scenes = [["cercle", 0, 10.5], ["pourtoi", 10.5, 2.5], ["inscris", 13.0, 3.6], ["filme", 16.6, 5.0], ["publie", 21.6, 2.9], ["offres", 24.5, 3.9], ["claim", 28.4, 2.8], ["fin", 31.2, 7.3]];
const vo = [["a1-jeune", 0.3], ["a2-talent", 1.2], ["b1-sports", 2.7], ["b2-sports", 5.3], ["b3-sports", 7.7], ["c-pourtoi", 10.6], ["d1-inscris", 13.1], ["d2-passeport", 14.95],
  ["e1-filme", 16.7], ["e2-entrainement", 18.85], ["e3-match", 19.8], ["e4-competition", 20.6], ["f1-publie", 21.7], ["f2-faisvoir", 23.15], ["g1-clubs", 24.6], ["g2-postules", 26.9], ["h-claim", 28.6], ["i-cta", 31.6]];
// [id, fichier, début, volume, piste]  — le pic de chaque bruitage tombe une image après l'action
const fx = [["fx-frappe1", "frappe", 2.56, 0.7, 4], ["fx-swish1", "swish", 2.97, 0.5, 6], ["fx-frappe2", "frappe", 3.51, 0.6, 4], ["fx-swish2", "swish", 4.02, 0.5, 6],
  ["fx-impact", "impact", 8.65, 0.7, 5], ["fx-traverse", "whoosh-grave", 9.68, 0.55, 4], ["fx-swish3", "swish", 18.72, 0.4, 4], ["fx-clic", "clic", 26.61, 0.9, 5], ["fx-swish4", "swish", 28.27, 0.5, 4]];
const host = ([id, s, d]) => `      <div id="${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${s}" data-duration="${d}" data-track-index="1" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>`;
const au = (id, src, s, d, v, t, extra = "") => `      <audio id="${id}" class="clip" src="${src}" data-start="${s}" data-duration="${d}" data-track-index="${t}" data-volume="${v}"${extra}></audio>`;
const html = `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <title>Lancement ttalent.pro</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #102e22; }
      #root { position: relative; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="38.5" data-width="${W}" data-height="${H}" data-motion-blur="on">
${scenes.map(host).join("\n")}

      <!-- Voix off : Fish Audio, voix « Foot Zone » -->
${vo.map(([n, s]) => au("vo-" + n, `assets/vo2/${n}.mp3`, s, dur(`assets/vo2/${n}.mp3`), 1, 2)).join("\n")}

      <!-- Ambiance de stade -->
${au("foule1", "assets/sfx/foule.mp3", 0, 11.5, 0.2, 3, ' data-fade-in="0.4" data-fade-out="1.5"')}
${au("foule2", "assets/sfx/foule.mp3", 27, 11.5, 0.4, 3, ' data-fade-in="1.2" data-fade-out="1.2"')}

      <!-- Bruitages -->
${fx.map(([id, f, s, v, t]) => au(id, `assets/sfx/${f}.mp3`, s, dur(`assets/sfx/${f}.mp3`), v, t)).join("\n")}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
writeFileSync(path.join(dir, "index.html"), html);
console.log("index.html écrit", W, "x", H);
