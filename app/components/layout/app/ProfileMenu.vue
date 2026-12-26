<script setup lang="ts">
// Header-এর ইউজার বোতামে ক্লিক করলে dropdown: Member Panel / Admin Panel (শুধু অ্যাডমিনের জন্য) / My Profile / Logout।
// ক্লায়েন্ট হিসেবে লগইন থাকলে Admin Panel লিংক আসে না।
const props = defineProps<{ panel: "member" | "admin"; user: any }>();

const authStore = useAuthStore();
const route = useRoute();

const open = ref(false);
const root = ref<HTMLElement | null>(null);

const isAdmin = computed(() => ["Admin", "Super Admin"].includes(props.user?.role));
const initial = computed(() => props.user?.name?.charAt(0)?.toUpperCase() || "");

const onDocClick = (e: MouseEvent) => {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false;
};
const onKey = (e: KeyboardEvent) => {
  if (e.key === "Escape") open.value = false;
};

onMounted(() => {
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onKey);
});
onBeforeUnmount(() => {
  document.removeEventListener("click", onDocClick);
  document.removeEventListener("keydown", onKey);
});

watch(
  () => route.fullPath,
  () => {
    open.value = false;
  },
);

const logout = () => {
  open.value = false;
  authStore.logout();
};

const itemBase =
  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors";
</script>

<template>
  <div ref="root" class="relative">
    <button
      type="button"
      aria-haspopup="menu"
      :aria-expanded="open"
      class="flex items-center gap-2 rounded-full border border-ink-100 bg-ink-50 py-1 pl-1 pr-2 text-sm font-bold text-ink-900 transition-colors hover:border-brand-200 hover:bg-white md:pr-3"
      @click="open = !open"
    >
      <span class="flex size-8 items-center justify-center overflow-hidden rounded-full bg-brand-600 text-white">
        <img v-if="user?.photo" :src="user.photo" alt="" class="size-full object-cover" />
        <span v-else class="text-sm font-bold">{{ initial }}</span>
      </span>
      <span class="line-clamp-1 hidden max-w-[12rem] break-all md:block">{{ user?.name || "" }}</span>
      <i :class="['far fa-chevron-down text-[10px] text-ink-600 transition-transform', open ? 'rotate-180' : '']"></i>
    </button>

    <Transition name="pm">
      <div
        v-if="open"
        role="menu"
        class="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-xl shadow-ink-900/10"
      >
        <div class="px-3 pb-2 pt-2.5">
          <p class="truncate text-sm font-extrabold text-ink-900">{{ user?.name }}</p>
          <p class="truncate text-xs font-semibold text-ink-600">{{ user?.phone }}</p>
        </div>
        <div class="my-1 h-px bg-ink-100"></div>

        <NuxtLink
          to="/dashboard"
          role="menuitem"
          :class="[itemBase, panel === 'member' ? 'bg-brand-50 text-brand-700' : 'text-ink-900 hover:bg-ink-50 hover:text-brand-600']"
        >
          <i class="far fa-user-circle w-5 text-center"></i>
          <span class="flex-1">Member Panel</span>
          <i v-if="panel === 'member'" class="far fa-check text-xs"></i>
        </NuxtLink>
        <NuxtLink
          v-if="isAdmin"
          to="/admin"
          role="menuitem"
          :class="[itemBase, panel === 'admin' ? 'bg-brand-50 text-brand-700' : 'text-ink-900 hover:bg-ink-50 hover:text-brand-600']"
        >
          <i class="far fa-user-shield w-5 text-center"></i>
          <span class="flex-1">Admin Panel</span>
          <i v-if="panel === 'admin'" class="far fa-check text-xs"></i>
        </NuxtLink>

        <div class="my-1 h-px bg-ink-100"></div>
        <NuxtLink
          to="/my-profile"
          role="menuitem"
          :class="[itemBase, 'text-ink-900 hover:bg-ink-50 hover:text-brand-600']"
        >
          <i class="far fa-id-badge w-5 text-center"></i>
          My Profile
        </NuxtLink>
        <button
          type="button"
          role="menuitem"
          :class="[itemBase, 'w-full text-left text-red-600 hover:bg-red-50']"
          @click="logout"
        >
          <i class="far fa-sign-out-alt w-5 text-center"></i>
          Logout
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.pm-enter-active,
.pm-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.pm-enter-from,
.pm-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
