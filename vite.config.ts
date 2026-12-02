import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    port: 5173,
  },
  ssgOptions: {
    // GitHub Pages resolves clean URLs via directory index.html, not by
    // appending .html, so each route needs its own directory.
    dirStyle: "nested",
    // Per-route <Head> tags are injected at the top of <head>, which pushes
    // the charset declaration past the first 1024 bytes. Move it back first.
    onPageRendered: (_route, html) =>
      html
        .replace(/<meta charset="UTF-8"\s*\/?>/i, "")
        .replace("<head>", '<head><meta charset="UTF-8">'),
  },
});
