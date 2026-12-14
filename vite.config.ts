import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "source-entry",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html
            .replace(
              /<link rel="stylesheet" href="\.\/assets\/standalone\/app.css" \/>/,
              "",
            )
            .replace(
              '<script defer src="./assets/standalone/app.js"></script>',
              '<script type="module" src="/src/main.tsx"></script>',
            );
        },
      },
    },
  ],
  base: "/",
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/@supabase/")) return "auth-client";
          if (
            /\/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(
              id,
            )
          )
            return "react-vendor";
        },
      },
    },
  },
});
