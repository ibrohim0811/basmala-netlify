// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import netlify from "@netlify/vite-plugin-tanstack-start";

// Netlify may only define the server-safe names. Mirror public values for Vite's browser build.
process.env["VITE_SUPABASE_URL"] ??= process.env["SUPABASE_URL"];
process.env["VITE_SUPABASE_PUBLISHABLE_KEY"] ??= process.env["SUPABASE_PUBLISHABLE_KEY"];

export default defineConfig({
  // Adapts TanStack Start's server routes and API handlers for Netlify.
  plugins: [netlify()],
  // Netlify's Vite adapter emits the server function; skip the Cloudflare-only Nitro output.
  nitro: false,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
