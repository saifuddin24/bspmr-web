<script setup lang="ts">
// Panel-এর উপরের বার: মোবাইল মেনু বোতাম, নোটিশ লিংক, ইউজার dropdown।
withDefaults(defineProps<{ panel?: "member" | "admin" }>(), { panel: "member" });
defineEmits<{ "toggle-sidebar": [] }>();

const { verify } = useAuthState();

const { data: user } = await usePanelUser();

onMounted(() => {
  verify();
});
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-ink-100 bg-white/90 backdrop-blur print:hidden">
    <div class="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="flex size-10 items-center justify-center rounded-full text-ink-900 hover:bg-ink-50 lg:hidden"
          aria-label="Open menu"
          @click="$emit('toggle-sidebar')"
        >
          <i class="far fa-bars text-xl"></i>
        </button>
        <NuxtLink :to="panel === 'admin' ? '/admin' : '/dashboard'" class="flex items-center gap-2 lg:hidden">
          <img src="/logo-80.svg" alt="BSPMR logo" class="size-9 rounded-full" />
        </NuxtLink>
        <p class="hidden text-xs font-bold uppercase tracking-[0.18em] text-brand-600 lg:block">
          {{ panel === "admin" ? "Admin panel" : "Member panel" }}
        </p>
      </div>

      <div class="flex items-center gap-2">
        <NuxtLink
          to="/notices"
          class="flex size-10 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-ink-50 hover:text-brand-600"
          aria-label="Notices"
          title="Notices"
        >
          <i class="far fa-bell text-lg"></i>
        </NuxtLink>

        <LayoutAppProfileMenu :panel="panel" :user="user" />
      </div>
    </div>
  </header>
</template>
