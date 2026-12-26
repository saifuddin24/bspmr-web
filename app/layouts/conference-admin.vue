<script setup lang="ts">
// /conference-admin-এর নিজস্ব sidebar (conference.bspmr.org পরিচালনা)। কাঠামো ও অ্যাডমিন থিম বাকি admin পেজের মতোই।
// সেকশন/লিংক পুরনো layouts/conference-admin.vue-র মতোই।
useHead({ htmlAttrs: { class: "theme-admin" } });

const route = useRoute();
const config = useRuntimeConfig();

// pages/conference-admin/[id].vue কনফারেন্স লোড হলে এটা সেট করে
const current = useState<any>("conference-admin-current", () => null);

const conferenceId = computed(() => (route.params.id as string) || null);
const publicSite = computed(
  () => (config.public as any).conferenceUrl || "https://conference.bspmr.org",
);

const sections = computed(() => {
  if (!conferenceId.value) return [];
  const base = `/conference-admin/${conferenceId.value}`;
  return [
    {
      title: "Setup",
      items: [
        { to: base, label: "Overview", icon: "fa-chart-pie", exact: true },
        { to: `${base}/settings`, label: "Settings & dates", icon: "fa-cog" },
        { to: `${base}/categories`, label: "Fees & categories", icon: "fa-tags" },
      ],
    },
    {
      title: "Website content",
      items: [
        { to: `${base}/content`, label: "Page content", icon: "fa-file-alt" },
        { to: `${base}/home-highlights`, label: "Home highlights", icon: "fa-star" },
        { to: `${base}/committee`, label: "Committees", icon: "fa-users" },
        { to: `${base}/program`, label: "Program", icon: "fa-calendar-alt" },
        { to: `${base}/guests`, label: "Distinguished guests", icon: "fa-user-tie" },
        { to: `${base}/speakers`, label: "Speakers", icon: "fa-microphone" },
        { to: `${base}/abstracts`, label: "Abstracts", icon: "fa-file-medical" },
        { to: `${base}/journal`, label: "Journal page", icon: "fa-book-open" },
        { to: `${base}/gallery`, label: "Photo gallery", icon: "fa-images" },
        { to: `${base}/video-gallery`, label: "Video gallery", icon: "fa-video" },
        { to: `${base}/diary`, label: "PMR Diary", icon: "fa-book-medical" },
        { to: `${base}/sponsors`, label: "Sponsors", icon: "fa-handshake" },
      ],
    },
    {
      title: "Awards & donations",
      items: [
        { to: `${base}/awards`, label: "Prizes & awards", icon: "fa-trophy" },
        { to: `${base}/award-applications`, label: "Award applications", icon: "fa-inbox" },
        { to: `${base}/donations`, label: "Donations", icon: "fa-hand-holding-heart" },
      ],
    },
    {
      title: "Delegates",
      items: [
        { to: `${base}/registrations`, label: "Registrations", icon: "fa-id-badge" },
        { to: `${base}/certificates`, label: "Certificates", icon: "fa-certificate" },
      ],
    },
  ];
});

const isActive = (item: { to: string; exact?: boolean }) =>
  item.exact ? route.path === item.to : route.path.startsWith(item.to);
</script>

<template>
  <LayoutAppShell panel="admin">
    <template #sidebar="{ close }">
      <aside class="flex h-full w-72 flex-col bg-ink-950 text-white shadow-2xl shadow-ink-950/30">
        <div class="shrink-0 border-b border-white/10 p-4">
          <div class="flex items-center justify-between gap-2">
            <NuxtLink to="/admin" class="flex items-center gap-2 text-xs font-bold text-ink-200 transition-colors hover:text-white">
              <i class="far fa-arrow-left"></i> Admin panel
            </NuxtLink>
            <button
              type="button"
              class="flex size-9 items-center justify-center rounded-full text-ink-200 hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Close menu"
              @click="close()"
            >
              <i class="far fa-times text-lg"></i>
            </button>
          </div>
          <div class="mt-4 flex items-center gap-3">
            <span class="flex size-10 items-center justify-center rounded-xl bg-brand-600 text-white">
              <i class="far fa-users-class"></i>
            </span>
            <div class="min-w-0 leading-tight">
              <p class="font-[family-name:var(--font-heading)] text-base font-extrabold">Conference Admin</p>
              <p class="truncate text-[11px] font-semibold text-brand-300">conference.bspmr.org</p>
            </div>
          </div>
        </div>

        <nav class="min-h-0 flex-1 space-y-5 overflow-y-auto p-3" aria-label="Conference admin">
          <NuxtLink
            to="/conference-admin"
            :class="[
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors',
              route.path === '/conference-admin' || route.path === '/conference-admin/new'
                ? 'bg-white/10 text-white'
                : 'text-ink-100 hover:bg-white/10 hover:text-white',
            ]"
          >
            <i class="far fa-th-list w-5 text-center"></i> All conferences
          </NuxtLink>

          <template v-if="conferenceId">
            <div class="rounded-2xl bg-white/5 p-3">
              <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300">Managing</p>
              <p class="truncate font-bold text-white">{{ current?.short_name || "Loading..." }}</p>
              <span
                v-if="current"
                :class="[
                  'mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold',
                  current.is_published ? 'bg-green-500/20 text-green-300' : 'bg-white/10 text-ink-200',
                ]"
              >
                {{ current.is_published ? "Published" : "Draft" }}
              </span>
            </div>

            <div v-for="section in sections" :key="section.title" class="space-y-1">
              <p class="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-300">{{ section.title }}</p>
              <NuxtLink
                v-for="item in section.items"
                :key="item.to"
                :to="item.to"
                :class="[
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors',
                  isActive(item)
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/25'
                    : 'text-ink-100 hover:bg-white/10 hover:text-white',
                ]"
              >
                <i :class="['far w-5 text-center', item.icon]"></i> {{ item.label }}
              </NuxtLink>
            </div>
          </template>
        </nav>

        <div class="shrink-0 border-t border-white/10 p-3">
          <a
            :href="String(publicSite)"
            target="_blank"
            rel="noopener"
            class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-ink-100 transition-colors hover:bg-white/10 hover:text-white"
          >
            <i class="far fa-external-link-alt w-5 text-center"></i> View public site
          </a>
        </div>
      </aside>
    </template>
    <slot />
  </LayoutAppShell>
</template>
