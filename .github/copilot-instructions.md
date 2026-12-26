# BSPMR Web: GitHub Copilot instructions

Full guide: see `AGENTS.md` in the repo root. The rules below are the ones you must never miss.

## Project
Nuxt 4 (source in `app/`, `~` = `app/`) + Vue 3 `<script setup lang="ts">` + Tailwind CSS v4 + Pinia + axios. Redesign of the old app in `../bspmr-nuxt`. **Only the design changes. UI behaviour and business logic stay identical to the old app.**

## Hard rules
1. **No third-party UI/component libraries.** Build components by hand with Tailwind. Never add: sweetalert2, vue-sonner, swiper, @headlessui/vue, vuedraggable, uuid (use `crypto.randomUUID()`). Use our own `$swal.fire(...)` (`app/utils/swal.ts`) and `toast.success/error(...)` (`app/utils/toast.ts`).
2. **Every clickable element has `cursor-pointer`.** A global rule in `app/assets/css/main.css` already covers `button`, `a[href]`, `select`, `summary`, `label[for]`; custom clickable divs need `role="button"` or `cursor-pointer`. Disabled = `cursor-not-allowed`.
3. Work only on the page requested. Do not generate or restyle other pages.
4. Do not change API calls, Pinia stores or form logic while restyling.
5. Login state: use `useAuthState()` (`isAuthenticated`, `verify()`), not just "token exists".

## Design system (match https://conference.bspmr.org/)
- Colors: `brand-*` (red; 600 `#d8222a` primary, 700 hover, 50 tint) and `ink-*` (navy; 900 `#0f2340`, 950 `#0a1a30`, 600 muted text, 100 lines, 50 page bg). No raw indigo/blue/gray in new code.
- Fonts: headings Merriweather (serif, via `.home-root`), body Inter, Bengali fallback Noto Sans/Serif Bengali. Change fonts only in `main.css` (`--font-heading`, `--font-body`).
- Container `.wrap` (max 1240px). Sections `py-20`, alternating `bg-white` / `bg-ink-50` (never two same-background sections adjacent).
- Cards: `rounded-2xl border border-ink-100`, hover `-translate-y-1 border-brand-200 shadow-xl`.
- Primary button: `rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700`.
- Secondary: `rounded-full border border-ink-200 bg-white font-bold text-ink-900 hover:border-ink-900`.
- Section titles: `<HomeSectionHead eyebrow title subtitle link-label link-to />`.
- Inputs: `rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-100`.
- Inner pages start with `<UiPageHero eyebrow title subtitle :crumbs />`, then `<section class="py-16"><div class="wrap">`. Use `<UiEmpty>`, `<UiSearch>`, classes `ui-label` `ui-input` `ui-btn-primary` `ui-btn-outline` `ui-card` `ui-card-hover`, and `prose-bspmr` around `v-html` rich text.
- Icons: Font Awesome Pro classes (`far fa-...`, `fas fa-...`).

## Gotchas
- `line-clamp-N` on the text element, padding on its parent.
- `v-html` content in a `<div>`, never `<p>`.
- Add `min-w-0` to flex/grid children with long text. Mobile first; check 390 / 768 / 1440.
- Tailwind v4 names: `shadow-xs`, `rounded-sm`, `outline-hidden`, `ring-3`, `shrink-0`, `bg-black/50` (not `bg-opacity-*`), `bg-linear-to-*`.
- Tailwind dev: classes only used in a brand-new file may not show until `main.css` is re-saved (touch it).
- Components live in `app/components/<area>/<Name>.vue` and auto-register as `<AreaName>`; shared primitives are `components/ui/Ui*.vue`. Public pages use `definePageMeta({ layout: "home" })`; the logged-in member panel (`dashboard`, `my-*`, client menus only) uses `layout: "app"` and the admin panel (`/admin`, `members`, `event-list`, `print`, `settings`, `conference-admin`, … admin menus only, teal theme applied automatically through `html.theme-admin` CSS variables, so just use `brand-*`/`ink-*`) uses `layout: "admin"` (`"conference-admin"` for conferences); both use `middleware: "auth", requiresAuth: true` (admin also `roles: ["Admin","Super Admin"]`), `<UiPanelHead>` for the page header, `ui-card` blocks, and `usePanelUser()` for the current user. The header profile dropdown shows the Admin Panel link only to Admin/Super Admin.

## Comments and language
Code, identifiers and commits in English. Short comments explaining *why*.
