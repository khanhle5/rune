// The site lives under /team/rune on anoma.ly (production) and dev.anoma.ly (dev).
// On Vercel (VERCEL=1 at build time) it is served from the domain root instead, so the base is
// empty there. Pages and files keep root-relative paths internally ("/principles"); these helpers
// add and remove the prefix at the edges.
// `process.env.VERCEL` is replaced at build time by Vite's `define` (see vite.config.ts), so this
// stays correct in the browser bundle; in Node (scripts, SSR) it reads the real environment.
const onVercel = !!process.env.VERCEL
export const BASE_PATH = onVercel ? "" : "/team/rune"

// The build mode (`--mode dev`) picks the environment; every other mode builds production.
// On Vercel the canonical host is the project's production domain, not the per-deployment URL.
export function hostForMode(mode: string | undefined): string {
  if (onVercel) return process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL ?? "localhost"
  return mode === "dev" ? "dev.anoma.ly" : "anoma.ly"
}

export function withBase(path: string): string {
  return `${BASE_PATH}${path}`
}

// Returns the site path for a request path, or undefined when it is outside the base.
export function stripBase(pathname: string): string | undefined {
  if (pathname === BASE_PATH) return "/"
  if (!pathname.startsWith(`${BASE_PATH}/`)) return undefined
  return pathname.slice(BASE_PATH.length)
}
