# BSPMR Web: Agent Guide (design + code conventions)

> Canonical guide for AI coding agents (Codex, and anything that reads `AGENTS.md`).
> `CLAUDE.md` and `.github/copilot-instructions.md` mirror the same rules. **If you change a rule, update all three.**

## 1. What this project is
Public website of the **Bangladesh Society of Physical Medicine & Rehabilitation (BSPMR)**. This is a **redesign** of the older app in `../bspmr-nuxt` (Nuxt 3). The backend is a separate Laravel API (`../bspmr-api`).

**Golden rule: only the design changes. UI behaviour and business logic stay exactly as in `../bspmr-nuxt`** (same stores, API calls, form flows, auth flow, validations). When porting a page: copy the logic, restyle the template.

## 2. Stack
- Nuxt **4** (source in `app/`, `~` = `app/`), Vue 3 `<script setup lang="ts">`, SSR on
- Tailwind CSS **v4** via `@tailwindcss/vite` (tokens live in CSS `@theme`, there is no `tailwind.config.js`)
- Pinia (`stores/`), axios (`app/plugins/axios.ts` provides `$apiClient` auth / `$apiClientPub` public)
- Font Awesome Pro CSS (`fas`, `far`, `fad`, `fab`) for icons, already loaded
- Allowed utility libs: `qrcode`, `html2pdf.js`

### Dependency policy (strict)
- **No third-party UI/component frameworks or UI plugins.** Build UI components by hand with Tailwind.
- If a UI library is truly unavoidable it must be **Tailwind-based**; ask the user first.
- Non-UI libraries (state, utils, PDF, QR) are fine.
- Already replaced by our own code. Never re-add: `sweetalert2`, `vue-sonner`, `swiper`, `@headlessui/vue`, `vuedraggable`, `uuid` (use `crypto.randomUUID()`).
- Custom replacements that keep the **old API**: `$swal.fire(...)` -> `app/utils/swal.ts` + `components/ui/UiSwal.vue`; `toast.success/error(...)` -> `app/utils/toast.ts` + `components/ui/UiToaster.vue`. Old call sites work unchanged.

## 3. Scope and progress
Work is done **only on pages the user asks for**. Never port or restyle pages the user didn't ask for. Do not bulk-copy old pages in.
The user has asked for three areas, all done: the **public website** (`home` layout), the **member panel** (`app` layout: client menus only: `dashboard`, `my-*`) and the **admin panel** (`admin` / `conference-admin` layouts, admin menus only, teal theme). The old app mixed admin and client menus in one sidebar; here they are separate panels. The header profile button opens a dropdown (Member Panel, Admin Panel, My Profile, Logout). **Admin Panel appears only for role `Admin` / `Super Admin`**; a client login never sees it.

| Area | Done |
|---|---|
| Public | Home `/`; `/events` (+ show, registration form + payment, abstract form + success), `/certificates/[code]`, `/about`, `/membership`, `/life-members`, `/general-members`, `/contact`, `/privacy`, `/terms`, `/return-refund-policy`, `/ec-committee`, `/find-physiatrist`, `/academic-activities` (+ detail), `/news`, `/notices`, `/journal`, `/videos`, `/publications` (+ details), `/researches/published|submit|[id]/public-show`, `/articles/published|submit|[id]/public-show`, `/join` + auth modal (`components/auth/*`) |
| Member panel (`app`) | `/dashboard`, `/my-profile` (+ update, change-password), `/my-membership` (+ edit, attachments, register, payment*), `/my-registrations` (+ show, edit), `/my-payments`, `/my-publication`, `/my-activities/*` (academic-activity, applications, news, researches, videos), `/my-articles/*`, `/settings/publications/[id]/payment` (member layout: members reach it from My Publications) |
| Admin panel (`admin`) | `/admin` (home, new route), `/members/*`, `/applications/*`, `/event-list/*` (+ registrations, submitted-abstracts, response), `/researches` + `/articles` admin lists/shows, `/print/*`, `/settings/*` (hub, academic-activity, ec-committees, gallery, institutes, journals, membership-fees, news, notices, publications, site-content, user-list, videos) |
| Admin: conferences (`conference-admin`) | `/conference-admin/*` (24 pages, own sidebar) |

Known data/back-end issues (not UI bugs): `/journal` shows its error state because the local API's `/journals` returns 500 (missing `journal_issues` table); certificates need S3 configured; the local API has no `api/conference/admin/conferences` route (conference-admin pages show its error). The axios plugin redirects to `/dashboard` on any 403 (old behaviour), so an admin page opened by a non-admin bounces to the member dashboard.
Update this table when a page is finished.

## 4. Design system

### Visual vibe
Match **https://conference.bspmr.org/**: deep navy + brand red, clean white cards, rounded corners, red pill buttons, small red uppercase eyebrow labels, navy dark bands for emphasis, subtle ECG/dot-grid motifs on dark hero.

### Colors (defined in `app/assets/css/main.css` `@theme`)
| Token | Use | Key values |
|---|---|---|
| `brand-*` (red) | primary actions, accents, active states | 600 `#d8222a` (primary), 700 `#b8181f` (hover), 50 `#fdeeee` (tint), 400 `#ff7a6e`/300 `#ff9d94` (on dark) |
| `ink-*` (navy/neutral) | text, dark sections, borders, surfaces | 900 `#0f2340` (text/dark band), 950 `#0a1a30` (footer/strip), 600 `#52606f` (muted text), 100 `#e3e8ef` (lines), 50 `#f7f9fc` (page bg) |

Use `brand-*` / `ink-*` only. Do **not** use raw `indigo-*`, `blue-*`, `gray-*` in new work (those belong to the old design). Status colors (green/amber/red) are fine for success/warning/error.

**Admin theme:** the admin panel has its own palette (deep teal). `layouts/admin.vue` and `layouts/conference-admin.vue` add class `theme-admin` to `<html>` (via `useHead`), and `main.css` overrides the `--color-brand-*` / `--color-ink-*` variables under `html.theme-admin`. So admin pages simply use `brand-*` / `ink-*` classes like everywhere else; **never hard-code theme colours or write per-theme code** (modals teleported to `<body>` get the theme too). Member panel and public site keep navy + red.

### Typography
- Headings `h1`-`h4`: **Merriweather** (serif), applied automatically inside `.home-root` (the `home` layout root). Fallback Noto Serif Bengali.
- Body: **Inter**, fallback Noto Sans Bengali (Bengali text must render well).
- Tokens: `--font-heading`, `--font-body` at the top of `main.css`. **That is the only place to change fonts.**
- Headings: `font-extrabold`/`font-bold`, `tracking-tight` is **not** used with serif. Section title ~ `text-3xl md:text-4xl`; hero `text-4xl sm:text-5xl xl:text-6xl`.
- UI labels, buttons, nav: sans, `font-bold`/`font-semibold`.

### Layout & spacing
- Container: `.wrap` (max 1240px, `px-4 sm:px-6 lg:px-8`).
- Sections: `py-20`; alternate backgrounds **`bg-white`** and the page tint **`bg-ink-50`** so adjacent sections never share a background. Page bg is `ink-50`.
- Cards: `rounded-2xl` (or `rounded-3xl` for big panels), `border border-ink-100`, white bg (on tinted sections) or `bg-ink-50` (on white sections). Hover: `hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5`.
- Feature band: rounded `bg-ink-900` panel with `text-white` (see `MembershipCta`).

### Components (copy these patterns, don't reinvent)
| Need | Use |
|---|---|
| Section title block | `<HomeSectionHead eyebrow title subtitle link-label link-to center dark />` |
| Primary button | `rounded-full bg-brand-600 px-5-7 py-2.5-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700` |
| Secondary button | `rounded-full border border-ink-200 bg-white ... font-bold text-ink-900 hover:border-ink-900` |
| On dark: ghost button | `border border-white/25 text-white hover:bg-white/10` |
| Text link | `text-sm font-bold text-brand-700` + `far fa-arrow-right` that nudges `group-hover:translate-x-1` |
| Form select/input | `rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-100` |
| Modal / confirm | `$swal.fire(...)` (UiSwal). Hand-built overlays: `bg-ink-950/60 backdrop-blur-xs`, `rounded-2xl` |
| Toast | `toast.success()` / `toast.error()` |
| Loading | `<LoaderCommon />` (old style, still indigo: restyle when touched) |
| Empty state | `<UiEmpty icon="fa-..." message="..." />` (dashed box, muted icon + one line) |
| Inner-page header (every non-home page) | `<UiPageHero eyebrow title subtitle :crumbs="[{label:'Events', to:'/events'},{label:'Current'}]" />` + optional actions slot (`ui-btn-*`). Then content in `<section class="py-16"><div class="wrap">…` |
| Search box | `<UiSearch v-model="search" :min-length="3" placeholder="…" @search="…" />` (same API as the old `SearchInput`) |
| Form label / input | `class="ui-label"`, `class="ui-input"` (defined in `main.css`) |
| Buttons (class form) | `ui-btn-primary`, `ui-btn-outline`, `ui-btn-ghost-dark` (on dark) |
| Card (class form) | `ui-card`, `ui-card-hover` |
| CMS / `v-html` rich text | wrap in `<div class="prose-bspmr" v-html="…">` |
| Member-panel page header (inside `app` layout) | `<UiPanelHead title subtitle :crumbs="[{label:'Dashboard',to:'/dashboard'},{label:'…'}]" />` + actions slot. Page root `<div class="mx-auto w-full max-w-6xl space-y-6">`, content in `ui-card p-5 md:p-8`. Do **not** use `UiPageHero`/`.wrap` sections in the panel |
| Panel root-level shared components | `BackButton`, `DateInput`, `TextEditor`, `SelectDropdown`, `LaravelErrors`, `OverlyModal`, `OverlyLoading`, `LightboxImage`, `PrintButton` (in `app/components/`, same API as the old app, restyled) |
| Panel layout pieces | `layouts/app.vue` (member) / `layouts/admin.vue` / `layouts/conference-admin.vue` all wrap `<LayoutAppShell panel="member|admin">` (sidebar, header with `LayoutAppProfileMenu` dropdown, footer). Menus live in `components/layout/app/Sidebar.vue`. Never add admin items to the member menu or vice versa |
| Current user in panel layouts/pages | `const { data: user } = await usePanelUser()` (shared `"user"` key; never write `useAsyncData("user", …)` yourself, it triggers a Nuxt key-conflict warning) |

### Admin panel pages
Same patterns as the member panel (`UiPanelHead` with crumbs `Admin > …`, `ui-card` blocks, table on desktop + stacked cards on mobile, `UiEmpty`/`LoaderCommon`), `layout: "admin"`. Admin component folders are prefixed `admin-*` (`admin-member`, `admin-event`, `admin-print`, `admin-setting`, `admin-content`, …) and `conf-admin/`.

### Interaction rules
- **Every clickable thing must show `cursor-pointer`.** A global rule in `main.css` covers `button`, `a[href]`, `select`, `summary`, `label[for]`, checkbox/radio, and sets `not-allowed` on disabled. Do not undo it. Custom clickable `div`s need `role="button"` or an explicit `cursor-pointer`.
- Tailwind dev gotcha: classes used only in a **newly created** file may not appear until `app/assets/css/main.css` is re-saved (touch it). Do this before judging a screenshot.
- Interactive elements need visible hover **and** focus states, `transition-colors`/`transition-all`.
- Icon-only buttons need `aria-label`.
- Responsive: mobile-first; check 390px, 768px, 1440px. Add `min-w-0` to flex/grid children that hold long text.
- Long text: `line-clamp-N` goes on the **text element itself**; put padding on a **parent** (padding on the clamped element lets extra lines peek out).
- `v-html` content (CMS/event descriptions) goes in a `<div>`, never a `<p>` (it can contain block tags -> hydration mismatch).

## 5. Code conventions
- `<script setup lang="ts">`; rely on Nuxt auto-imports (components, composables, utils, stores).
- Components: `app/components/<area>/<Name>.vue` -> auto name `AreaName` (e.g. `home/EventCard.vue` -> `<HomeEventCard>`). Shared primitives in `components/ui/` (`Ui*` names).
- Layouts: `home` (public site), `app` (member panel, client menus only), `admin` (admin panel, admin menus, teal theme), `conference-admin` (admin, conference sidebar). Pages choose one with `definePageMeta({ layout })`. Panel pages also set `middleware: "auth", requiresAuth: true` and, for admin pages, `roles: ["Admin", "Super Admin"]` exactly like the old app.
- Data: use the existing Pinia stores in `app/stores/` + `useAsyncData` for SSR data, same as the old app. Do **not** call the API ad hoc from templates.
- **Login state:** use `useAuthState()` (`isAuthenticated`, `verify()`), never just "token exists". Stale cookies on localhost are shared across ports; `verify()` checks `/user` and clears an invalid session.
- Env: `NUXT_API_BASE_URL` (API root, `/api` is appended by the axios plugin).
- Don't touch `.env`, and don't commit secrets.
- Comments in this repo are a Bengali/English mix; keep them short and explain *why*.

## 6. Porting a page from `../bspmr-nuxt`
1. Read the old page + its components in `../bspmr-nuxt/pages/...` and `components/...`.
2. Copy **only** what that page needs (components, stores already exist) into `app/`; keep script logic as-is.
3. Rewrite templates with the design system above; replace any removed library usage (see Dependency policy).
4. Use `definePageMeta({ layout: "home" })`; reuse `middleware/auth.ts` (`requiresAuth`, `roles` in `definePageMeta`) when the old page used it.
5. Run it, check desktop + mobile, check the browser console for hydration warnings.
6. Update the table in section 3.

## 7. Commands
```bash
npm run dev          # http://localhost:3000 (pass --port to change)
npm run build
```
If `nuxt dev` runs out of memory: `NODE_OPTIONS=--max-old-space-size=4096`.
Only one dev server per folder is allowed; stop only servers you started.

## 8. Don'ts (quick list)
- Don't change business logic, API calls or store behaviour while restyling.
- Don't add UI libraries or the removed packages.
- Don't use old indigo/gray design classes (`.btn-2`, `.title-xl`, `.card-bg`, `indigo-*`) in new work. They only linger in `main.css` for legacy and may be deleted later.
- Don't build pages the user didn't ask for.
- Don't invent facts, statistics or content for the site. Use API data or the existing copy.
