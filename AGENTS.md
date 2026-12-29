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

Front-end for a neighbourhood book-sharing library: browse books, add/edit/delete your own books, borrow/return, and auth. Next.js 16 App Router, plain JavaScript/JSX, Tailwind CSS v4 + daisyUI, npm. The API is a separate Express/MongoDB repo (`https://github.com/Ashik756/booknook-server`); it must be running for book data to load. Single package; no tests, no CI.

## Commands & setup

- `npm run dev` — dev server (Turbopack). `npm run lint` — bare `eslint` with flat config. `npm run build` — production build. `npm run start` — serve build.
- No typecheck or test suite exists; `npm run lint` + `npm run build` are the whole verification loop.
- Requires `.env.local` (see README): `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_IMGBB_KEY`, `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`. `.env*` is gitignored. Auth needs MongoDB; book pages need the backend running.

## Architecture & data flow

- `src/lib/auth.js` — Better Auth server: MongoDB adapter (db `booknook`), JWT plugin, email/password (min 6, `autoSignIn: false`), Google OAuth. Handled at `src/app/api/auth/[...all]/route.js`.
- `src/lib/auth-client.js` — `authClient` (Better Auth React client + JWT client plugin). Client components use `authClient.useSession()`.
- `src/lib/api.js` — `api(path, method, body)` calls `${NEXT_PUBLIC_API_URL}${path}`; attaches `Authorization: Bearer <Better Auth JWT>` for all non-GET requests and GET paths starting with `/borrows`, but not other GETs. Throws `Error(data.message)`. `uploadImage(file)` uploads directly to imgbb via `NEXT_PUBLIC_IMGBB_KEY` and returns the URL.
- Access control: `src/proxy.js` (Next 16 renamed middleware to Proxy; export name stays `proxy`) optimistically redirects unauthenticated requests to `/login?redirect=...` using only the session cookie. Matcher: `/add-book`, `/my-books`, `/my-borrows`, `/profile`, `/books/:id`; `/books` is public. The backend enforces real JWT authorization.
- Server components fetch with `fetch(..., { cache: "no-store" })` inside `<Suspense>` (`NewArrivals.jsx`, `src/app/books/page.jsx`). Client pages (`BookDetails`, `MyBooks`, `MyBorrows`) fetch via `api()` in `useEffect`.
- Book shape used by UI: `_id`, `title`, `author`, `category`, `totalCopies`, `availableCopies`, `description`, `image`, `addedByName`, `addedByEmail`. Categories are duplicated in `TopCategories.jsx`, `AddBookForm.jsx`, `MyBooks.jsx` (`Fiction`, `Science`, `History`, `Kids`, `Others`) — update all three when changing them. Borrow rows use `_id`, `bookTitle`, `bookImage`, `borrowDate`, `returnDate`.
- Auth forms: register requires a client-side password with upper + lower case and 6+ chars plus a photo URL (`image`); login/register pages wrap `AuthForm` in `<Suspense>` because it reads `useSearchParams()`. `redirect` is restricted to same-origin paths.

## Next.js 16 & styling gotchas

- `next.config.mjs` sets `cacheComponents: true` and `partialPrefetching: true`: data fetching is dynamic by default; opt into caching with `use cache`. `params`, `searchParams`, `cookies()`, `headers()` are promises — `await` them. Dynamic data in a prerendered route must stream inside `<Suspense>`. Node.js runtime only; do not export `runtime` route segment config.
- Check `node_modules/next/dist/docs/` (guides under `app/`) before using any Next.js API.
- Tailwind v4 is CSS-first: no `tailwind.config.js` or PostCSS. CSS is compiled by the `@tailwindcss/turbopack` loader rule in `next.config.mjs`. `src/app/globals.css` defines `@custom-variant dark`, theme vars, and `@theme inline`, and loads daisyUI with `themes: false` (its `loading loading-spinner` classes are used).
- Colors: `paper`, `surface`, `ink`, `muted`, `line`, `cream` are CSS vars that flip in `:root` / `.dark`; `navy`, `marigold`, `stamp` are fixed. Use tokens, not raw hex. Add new theme colors to `:root`, `.dark`, and `@theme inline`.
- Dark mode is class-based: `next-themes` `<ThemeProvider attribute="class">` in `layout.jsx`; `<html>` has `suppressHydrationWarning`.
- Fonts: `font-sans` = Figtree, `font-heading` = Literata (wired in `layout.jsx`).
- Images: remote `next/image` hosts must be allowlisted in `next.config.mjs` `images.remotePatterns` (currently `images.unsplash.com` and `i.ibb.co` for imgbb uploads). Add a host before rendering new avatar/cover URLs.
- No TypeScript: plain `.jsx`/`.js`; `jsconfig.json` maps `@/*` → `./src/*`. Do not add a tsconfig or `.ts`/`.tsx` files.
- `src/assets/` is not used; static images live in `public/` (`banner.jpg`, `covers/*.jpg`) and are referenced by path.
