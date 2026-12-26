<script setup lang="ts">
// member / admin panel-এর সাধারণ কাঠামো: বাঁয়ে sidebar, উপরে header, মাঝে পেজ, নিচে footer।
// `panel` ঠিক করে কোন মেনু ও লেবেল দেখাবে। sidebar স্লট দিয়ে বদলানো যায় (conference-admin-এর নিজস্ব sidebar)।
withDefaults(defineProps<{ panel?: "member" | "admin" }>(), { panel: "member" });

const route = useRoute();
const sidebarVisible = ref(false);
const collapsed = ref(false);

const toggleSidebar = () => {
  sidebarVisible.value = !sidebarVisible.value;
};
const closeSidebar = () => {
  sidebarVisible.value = false;
};

// পেজের ভেতর থেকে মোবাইলে sidebar বন্ধ করতে
provide("toggleSidebar", toggleSidebar);
provide("hideSidebar", closeSidebar);

watch(
  () => route.fullPath,
  () => {
    sidebarVisible.value = false;
  },
);

watch(sidebarVisible, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? "hidden" : "";
});
onBeforeUnmount(() => {
  if (import.meta.client) document.body.style.overflow = "";
});
</script>

<template>
  <div
    class="home-root min-h-screen bg-ink-50 font-(family-name:--font-body) text-ink-900 lg:flex"
  >
    <!-- Sidebar (ডেস্কটপে স্থির, মোবাইলে drawer) -->
    <div
      :class="[
        'fixed inset-y-0 left-0 z-50 transition-[transform,visibility] duration-300 lg:visible lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:translate-x-0 print:hidden',
        sidebarVisible ? 'visible translate-x-0' : 'invisible -translate-x-full',
      ]"
    >
      <slot name="sidebar" :collapsed="collapsed" :close="closeSidebar">
        <LayoutAppSidebar
          v-model:collapsed="collapsed"
          :panel="panel"
          @close="closeSidebar"
        />
      </slot>
    </div>

    <Transition name="fade">
      <div
        v-if="sidebarVisible"
        class="fixed inset-0 z-40 bg-ink-950/60 backdrop-blur-xs lg:hidden print:hidden"
        @click="closeSidebar"
      ></div>
    </Transition>

    <div class="flex min-h-screen min-w-0 flex-1 flex-col">
      <LayoutAppHeader :panel="panel" @toggle-sidebar="toggleSidebar" />
      <main class="grow p-4 sm:p-6 lg:p-8 print:p-0">
        <slot />
      </main>
      <LayoutAppFooter />
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
