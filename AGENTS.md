<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# BookNook (`booknook-client`)

Front-end for a neighbourhood book-sharing library. Early stage: layout, navbar, footer, hero slider only. Next.js 16 App Router, plain JavaScript (JSX), Tailwind CSS v4, npm (only `package-lock.json` exists). Single package; no tests, no CI.

## Commands

- `npm run dev` — dev server (Turbopack). `npm run lint` — bare `eslint` with flat config. `npm run build` — production build.
- No typecheck or test suite exists; `lint` + `build` are the whole verification loop.

## Next.js 16 gotchas (`cacheComponents` enabled)

`next.config.mjs` sets `cacheComponents: true` and `partialPrefetching: true`, which changes defaults vs. older Next.js:

- Data fetching is dynamic by default; opt into caching with the `use cache` directive.
- `params`, `searchParams`, `cookies()`, `headers()` are promises — `await` them.
- Dynamic data in a prerendered page must stream inside `<Suspense>`.
- Node.js runtime only; do not export `runtime` route segment config.
- Check `node_modules/next/dist/docs/` (guides under `app/`) before using any Next.js API.

## Stack conventions

- No TypeScript: plain `.jsx` files; `jsconfig.json` maps `@/*` → `./src/*`. Do not add a tsconfig or `.ts`/`.tsx` files.
- Tailwind v4 is CSS-first: no `tailwind.config.js`. Theme tokens live in `src/app/globals.css` (`@theme inline`).
- Custom colors: `paper`, `surface`, `ink`, `muted`, `line` are CSS vars that flip in `:root` / `.dark`; `navy`, `marigold`, `stamp`, `leaf` are fixed. Use these tokens, not raw hex (some legacy hex still in `HeroSlider.jsx`).
- Dark mode is class-based: `next-themes` `<ThemeProvider attribute="class">` in `layout.jsx` plus `@custom-variant dark` in globals.css; `<html>` carries `suppressHydrationWarning` for it. Add new theme colors to both `:root` and `.dark`.
- Fonts: `font-sans` = Figtree, `font-heading` = Literata (next/font variables wired in `layout.jsx`).
- CSS is compiled via the `@tailwindcss/turbopack` loader rule in `next.config.mjs`, not PostCSS.

## Structure & in-progress work

- `src/app/` routes, `src/components/`, `src/assets/` (static images imported into `next/image`, e.g. `@/assets/banner.png`).
- `Navbar.jsx` hardcodes `const user = null` until BetterAuth integration — don't "fix" it. Its routes (`/books`, `/login`, `/register`, `/add-book`, `/my-books`, `/my-borrows`) have no pages yet.
- `README.md` is untouched create-next-app boilerplate (`app/page.js` is wrong; real entry is `src/app/page.jsx`).
