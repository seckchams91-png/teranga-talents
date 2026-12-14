import { build, transform } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
await build({
  entryPoints: ["src/main.tsx"],
  bundle: true,
  outfile: "assets/standalone/app.js",
  format: "iife",
  publicPath: "./assets/standalone/",
  assetNames: "media/[name]-[hash]",
  platform: "browser",
  target: "es2020",
  minify: true,
  jsx: "automatic",
  loader: { ".png": "file", ".webp": "file", ".jpg": "file", ".svg": "file", ".mp4": "file" },
  define: {
    "process.env.NODE_ENV": '"production"',
    "import.meta.env.VITE_SUPABASE_URL": '""',
    "import.meta.env.VITE_SUPABASE_ANON_KEY": '""',
  },
});
const css = await readFile("assets/standalone/app.css", "utf8");
const result = await postcss([tailwindcss(), autoprefixer()]).process(css, {
  from: "assets/standalone/app.css",
  to: "assets/standalone/app.css",
});
await writeFile(
  "assets/standalone/app.css",
  (await transform(result.css, { loader: "css", minify: true })).code,
);
console.log("Version double-clic pr�te : index.html");
