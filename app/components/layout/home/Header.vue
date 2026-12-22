<script setup lang="ts">
const route = useRoute();
const config = useRuntimeConfig();
const { isAuthenticated, verify } = useAuthState();

const isAuthModalOpen = ref(false);
const isDrawerOpen = ref(false);
const scrolled = ref(false);
// একসময়ে একটিই ড্রপডাউন খোলা থাকবে ("more" বা কোনো লিংকের `to`)
const openMenu = ref<string | null>(null);
const toggleMenu = (key: string) => {
  openMenu.value = openMenu.value === key ? null : key;
};

const isActive = (link: NavLink): boolean => {
  if (link.children?.some(isActive)) return true;
  if (link.match?.startsWith("=")) return route.path === link.match.slice(1);
  return route.path.startsWith(link.match ?? link.to);
};
const moreActive = computed(() => moreNav.some(isActive));

function onScroll() {
  scrolled.value = window.scrollY > 8;
}

function onDocClick(e: MouseEvent) {
  if (!(e.target as HTMLElement).closest("[data-nav-dropdown]")) {
    openMenu.value = null;
  }
}

onMounted(() => {
  verify();
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("click", onDocClick);
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  document.removeEventListener("click", onDocClick);
});

watch(
  () => route.fullPath,
  () => {
    isDrawerOpen.value = false;
    openMenu.value = null;
  },
);

watch(isDrawerOpen, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? "hidden" : "";
});
</script>

<template>
  <!-- উপরের চিকন স্ট্রিপ -->
  <div class="bg-ink-950 text-white print:hidden">
    <div class="wrap flex h-9 items-center justify-between text-xs font-semibold">
      <span class="flex items-center gap-2 text-ink-100">
        <i class="far fa-calendar-alt text-brand-400"></i>
        Serving PM&amp;R since 1995
      </span>
      <a
        :href="String(config.public.conferenceUrl)"
        target="_blank"
        rel="noopener"
        class="flex items-center gap-1.5 hover:text-brand-300"
      >
        BSPMRCON Conference
        <i class="far fa-arrow-up-right text-[10px]"></i>
      </a>
    </div>
  </div>

  <header
    :class="[
      'sticky top-0 z-40 border-b bg-white transition-shadow print:hidden',
      scrolled ? 'border-ink-100 shadow-md shadow-ink-900/5' : 'border-ink-100',
    ]"
  >
    <!-- লোগো সারি -->
    <div class="wrap flex h-16 items-center justify-between gap-4 lg:h-[72px]">
      <!-- <NuxtLink to="/" class="flex min-w-0 items-center gap-3">
        <img src="/logo.png" alt="BSPMR logo" class="size-11 shrink-0 rounded-full lg:size-12" />
        <span class="min-w-0 leading-tight">
          <span class="block font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-tight text-ink-900">
            BSPMR
          </span>
          <span class="block truncate text-[11px] font-medium text-ink-600">
            Bangladesh Society of Physical Medicine &amp; Rehabilitation
          </span>
        </span>
      </NuxtLink> -->
      <NuxtLink to="/" class="flex min-w-0 items-center gap-3">
        <img src="/logo-80.svg" alt="BSPMR logo" class="size-11 shrink-0 rounded-full lg:size-12" />
        <span class="min-w-0 leading-tight">
          <span class="block font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-tight text-ink-900">
            BSPMR
          </span>
          <span class="block truncate text-[11px] font-medium text-ink-600">
            Bangladesh Society of Physical Medicine &amp; Rehabilitation
          </span>
        </span>
      </NuxtLink>

      <div class="flex items-center gap-2">
        <NuxtLink
          v-if="isAuthenticated"
          to="/dashboard"
          class="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
        >
          Dashboard
          <i class="far fa-arrow-right text-xs"></i>
        </NuxtLink>
        <button
          v-else
          type="button"
          class="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
          @click="isAuthModalOpen = true"
        >
          Login
          <i class="far fa-arrow-right text-xs"></i>
        </button>

        <button
          type="button"
          class="flex size-10 items-center justify-center rounded-full text-ink-900 hover:bg-ink-50 lg:hidden"
          aria-label="Open menu"
          @click="isDrawerOpen = true"
        >
          <i class="far fa-bars text-xl"></i>
        </button>
      </div>
    </div>

    <!-- নেভিগেশন সারি (ডেস্কটপ) -->
    <nav class="hidden border-t border-ink-100 lg:block">
      <div class="wrap flex items-center justify-center gap-7">
        <template v-for="link in primaryNav" :key="link.to">
          <!-- সাব-মেনুসহ লিংক (যেমন Membership) -->
          <div v-if="link.children" data-nav-dropdown class="relative">
            <button
              type="button"
              :aria-expanded="openMenu === link.to"
              :class="[
                'relative flex items-center gap-1.5 py-3 text-[13px] font-bold transition-colors',
                isActive(link) || openMenu === link.to ? 'text-brand-600' : 'text-ink-900 hover:text-brand-600',
              ]"
              @click.stop="toggleMenu(link.to)"
            >
              {{ link.label }}
              <i :class="['far fa-chevron-down text-[9px] transition-transform', openMenu === link.to ? 'rotate-180' : '']"></i>
              <span
                v-if="isActive(link)"
                class="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand-600"
              ></span>
            </button>
            <Transition name="menu">
              <div
                v-if="openMenu === link.to"
                class="absolute left-0 top-full z-10 mt-1 w-56 overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-xl shadow-ink-900/10"
              >
                <NuxtLink
                  v-for="child in link.children"
                  :key="child.to"
                  :to="child.to"
                  :class="[
                    'block rounded-xl px-3 py-2 text-[13px] font-bold transition-colors',
                    isActive(child)
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-ink-900 hover:bg-ink-50 hover:text-brand-600',
                  ]"
                >
                  {{ child.label }}
                </NuxtLink>
              </div>
            </Transition>
          </div>

          <NuxtLink
            v-else
            :to="link.to"
            :class="[
              'relative py-3 text-[13px] font-bold transition-colors',
              isActive(link) ? 'text-brand-600' : 'text-ink-900 hover:text-brand-600',
            ]"
          >
            {{ link.label }}
            <span
              v-if="isActive(link)"
              class="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand-600"
            ></span>
          </NuxtLink>
        </template>

        <div data-nav-dropdown class="relative">
          <button
            type="button"
            :aria-expanded="openMenu === 'more'"
            :class="[
              'relative flex items-center gap-1.5 py-3 text-[13px] font-bold transition-colors',
              moreActive || openMenu === 'more' ? 'text-brand-600' : 'text-ink-900 hover:text-brand-600',
            ]"
            @click.stop="toggleMenu('more')"
          >
            More
            <i :class="['far fa-chevron-down text-[9px] transition-transform', openMenu === 'more' ? 'rotate-180' : '']"></i>
            <span
              v-if="moreActive"
              class="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand-600"
            ></span>
          </button>
          <Transition name="menu">
            <div
              v-if="openMenu === 'more'"
              class="absolute right-0 top-full z-10 mt-1 w-60 overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-xl shadow-ink-900/10"
            >
              <NuxtLink
                v-for="link in moreNav"
                :key="link.to"
                :to="link.to"
                :class="[
                  'block rounded-xl px-3 py-2 text-[13px] font-bold transition-colors',
                  isActive(link)
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-ink-900 hover:bg-ink-50 hover:text-brand-600',
                ]"
              >
                {{ link.label }}
              </NuxtLink>
            </div>
          </Transition>
        </div>
      </div>
    </nav>
  </header>

  <!-- মোবাইল ড্রয়ার -->
  <Transition name="drawer">
    <div v-if="isDrawerOpen" class="fixed inset-0 z-50 lg:hidden">
      <div class="absolute inset-0 bg-ink-950/60 backdrop-blur-xs" @click="isDrawerOpen = false" />
      <aside class="absolute inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
        <div class="flex h-16 items-center justify-between border-b border-ink-100 px-5">
          <span class="font-[family-name:var(--font-heading)] text-lg font-extrabold text-ink-900">Menu</span>
          <button
            type="button"
            class="flex size-10 items-center justify-center rounded-full hover:bg-ink-50"
            aria-label="Close menu"
            @click="isDrawerOpen = false"
          >
            <i class="far fa-times text-xl"></i>
          </button>
        </div>
        <nav class="flex-1 space-y-1 overflow-y-auto p-3">
          <template v-for="link in [...primaryNav, ...moreNav]" :key="link.to">
            <!-- সাব-মেনু থাকলে শুধু সন্তানগুলো দেখাই; প্যারেন্টের নিজস্ব পেজ প্রথম সন্তান -->
            <template v-if="link.children">
              <p class="px-4 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wider text-brand-600">
                {{ link.label }}
              </p>
              <NuxtLink
                v-for="child in link.children"
                :key="child.to"
                :to="child.to"
                :class="[
                  'block rounded-xl py-3 pl-7 pr-4 text-sm font-bold',
                  isActive(child) ? 'bg-brand-50 text-brand-700' : 'text-ink-900 hover:bg-ink-50',
                ]"
              >
                {{ child.label }}
              </NuxtLink>
            </template>
            <NuxtLink
              v-else
              :to="link.to"
              :class="[
                'block rounded-xl px-4 py-3 text-sm font-bold',
                isActive(link) ? 'bg-brand-50 text-brand-700' : 'text-ink-900 hover:bg-ink-50',
              ]"
            >
              {{ link.label }}
            </NuxtLink>
          </template>
        </nav>
        <div class="border-t border-ink-100 p-4">
          <NuxtLink
            v-if="isAuthenticated"
            to="/dashboard"
            class="block rounded-full bg-brand-600 px-4 py-3 text-center text-sm font-bold text-white"
          >
            Dashboard
          </NuxtLink>
          <button
            v-else
            type="button"
            class="block w-full rounded-full bg-brand-600 px-4 py-3 text-center text-sm font-bold text-white"
            @click="
              isDrawerOpen = false;
              isAuthModalOpen = true;
            "
          >
            Login
          </button>
        </div>
      </aside>
    </div>
  </Transition>

  <AuthModal :isOpen="isAuthModalOpen" @close="isAuthModalOpen = false" />
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.2s ease;
}
.drawer-enter-active aside,
.drawer-leave-active aside {
  transition: transform 0.25s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from aside,
.drawer-leave-to aside {
  transform: translateX(100%);
}
</style>
