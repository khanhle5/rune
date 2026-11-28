import { cloudflare } from "@cloudflare/vite-plugin"
import react from "@vitejs/plugin-react"
import { resolve } from "node:path"
import { defineConfig } from "vite"
import { snippets } from "./scripts/snippets"
import { BASE_PATH } from "./src/base"

// The Cloudflare plugin only shapes the client build into Build Output for `cf deploy`.
// Dev stays plain Vite, and the SSR build only feeds the prerender.
// On Vercel the plugin is skipped: the client build writes plain static files to dist/ for Vercel
// to serve, instead of Cloudflare Build Output. `define` inlines the Vercel env flags so
// src/base.ts picks the root base and the deployment host in the browser bundle too.
const onVercel = !!process.env.VERCEL
export default defineConfig(({ command, isSsrBuild }) => ({
  plugins: [react(), snippets(resolve(import.meta.dirname, "..")), ...(command === "build" && !isSsrBuild && !onVercel ? [cloudflare()] : [])],
  base: `${BASE_PATH}/`,
  define: {
    "process.env.VERCEL": JSON.stringify(process.env.VERCEL ?? ""),
    "process.env.VERCEL_URL": JSON.stringify(process.env.VERCEL_URL ?? ""),
    "process.env.VERCEL_PROJECT_PRODUCTION_URL": JSON.stringify(process.env.VERCEL_PROJECT_PRODUCTION_URL ?? ""),
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    host: "127.0.0.1",
    port: 4241,
    strictPort: true,
    allowedHosts: [".ts.net"],
  },
  preview: {
    host: "127.0.0.1",
    port: 4241,
    strictPort: true,
    allowedHosts: [".ts.net"],
  },
}))
