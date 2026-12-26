<script setup lang="ts">
// Panel-এর sidebar। `panel="member"` = শুধু ক্লায়েন্ট মেনু, `panel="admin"` = শুধু অ্যাডমিন মেনু।
// মেনু ও দেখানোর শর্ত পুরনো `layout/app/Sidebar.vue`-র মতোই (পুরনো অ্যাপে দুটো একসাথে ছিল, এখানে আলাদা)।
const props = withDefaults(defineProps<{ panel?: "member" | "admin" }>(), { panel: "member" });
const collapsed = defineModel<boolean>("collapsed", { default: false });
defineEmits<{ close: [] }>();

const route = useRoute();

const { data: user } = await usePanelUser();

const isMember = computed(() => {
  const id = (user.value as any)?.member?.id;
  return !!id && id !== 0;
});

type Item = { label: string; to: string; icon: string; memberOnly?: boolean; exact?: boolean };

const memberItems: Item[] = [
  { label: "My Dashboard", to: "/dashboard", icon: "fa-table" },
  { label: "My Profile", to: "/my-profile", icon: "fa-user" },
  { label: "My Membership", to: "/my-membership", icon: "fa-id-card" },
  { label: "My Event Activities", to: "/my-registrations", icon: "fa-calendar-check" },
  { label: "My Publications", to: "/my-publication", icon: "fa-books" },
  { label: "My Activities", to: "/my-activities", icon: "fa-list", memberOnly: true },
  { label: "My Payments", to: "/my-payments", icon: "fa-money-bill-wave" },
];

const adminItems: Item[] = [
  { label: "Admin Dashboard", to: "/admin", icon: "fa-table", exact: true },
  { label: "Manage Members", to: "/members", icon: "fa-users" },
  { label: "Manage Applications", to: "/applications", icon: "fa-file" },
  { label: "Manage Events", to: "/event-list", icon: "fa-copy" },
  { label: "Conferences", to: "/conference-admin", icon: "fa-users-class" },
  { label: "Manage Researches", to: "/researches", icon: "fa-newspaper" },
  { label: "Report & Printing", to: "/print", icon: "fa-print" },
  { label: "Settings", to: "/settings", icon: "fa-cog" },
];

const visibleItems = computed(() =>
  props.panel === "admin"
    ? adminItems
    : memberItems.filter((i) => !i.memberOnly || isMember.value),
);

const isActive = (item: Item) =>
  item.exact ? route.path === item.to : route.path === item.to || route.path.startsWith(item.to + "/");

</script>

<template>
  <aside
    :class="[
      'flex h-full flex-col overflow-hidden bg-ink-950 text-white shadow-2xl shadow-ink-950/30 transition-[width] duration-300',
      collapsed ? 'w-72 lg:w-[76px]' : 'w-72',
    ]"
  >
    <!-- ব্র্যান্ড -->
    <div class="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/10 px-[18px]">
      <NuxtLink :to="panel === 'admin' ? '/admin' : '/dashboard'" class="flex min-w-0 items-center gap-3 overflow-hidden">
        <img src="/logo-80.svg" alt="BSPMR logo" class="size-10 shrink-0 rounded-full" />
        <span class="min-w-0 whitespace-nowrap leading-tight">
          <span class="block font-[family-name:var(--font-heading)] text-base font-extrabold">BSPMR</span>
          <span class="block text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-300">
            {{ panel === "admin" ? "Admin panel" : "Member panel" }}
          </span>
        </span>
      </NuxtLink>
      <button
        type="button"
        class="flex size-9 items-center justify-center rounded-full text-ink-200 hover:bg-white/10 hover:text-white lg:hidden"
        aria-label="Close menu"
        @click="$emit('close')"
      >
        <i class="far fa-times text-lg"></i>
      </button>
    </div>

    <!-- মেনু -->
    <nav class="min-h-0 flex-1 space-y-1 overflow-y-auto p-3" :aria-label="panel === 'admin' ? 'Admin panel' : 'Member panel'">
      <NuxtLink
        v-for="item in visibleItems"
        :key="item.to"
        :to="item.to"
        :title="collapsed ? item.label : undefined"
        :class="[
          'group flex items-center gap-3 overflow-hidden rounded-xl px-4 py-2.5 text-sm font-bold transition-colors',
          isActive(item)
            ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/25'
            : 'text-ink-100 hover:bg-white/10 hover:text-white',
        ]"
      >
        <i :class="['far', item.icon, 'w-5 shrink-0 text-center text-base']"></i>
        <span :class="['truncate whitespace-nowrap transition-opacity', collapsed ? 'lg:opacity-0' : '']">{{ item.label }}</span>
      </NuxtLink>
    </nav>

    <!-- নিচের অংশ -->
    <div class="shrink-0 space-y-1 border-t border-white/10 p-3">
      <NuxtLink
        to="/"
        :title="collapsed ? 'Visit website' : undefined"
        class="flex items-center gap-3 overflow-hidden rounded-xl px-4 py-2.5 text-sm font-bold text-ink-100 transition-colors hover:bg-white/10 hover:text-white"
      >
        <i class="far fa-globe w-5 shrink-0 text-center text-base"></i>
        <span :class="['truncate whitespace-nowrap transition-opacity', collapsed ? 'lg:opacity-0' : '']">Visit Website</span>
      </NuxtLink>
      <button
        type="button"
        class="hidden w-full items-center gap-3 overflow-hidden rounded-xl px-4 py-2 text-xs font-semibold text-ink-300 transition-colors hover:bg-white/10 hover:text-white lg:flex"
        :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        @click="collapsed = !collapsed"
      >
        <i :class="['far fa-chevron-double-left w-5 shrink-0 text-center transition-transform', collapsed ? 'rotate-180' : '']"></i>
        <span :class="['whitespace-nowrap transition-opacity', collapsed ? 'opacity-0' : '']">Collapse</span>
      </button>
    </div>
  </aside>
</template>
