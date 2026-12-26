<script setup lang="ts">
// লজিক আগের researches/[id]/show.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const route = useRoute();
const researchStore = useResearchStore();

const loading = ref<boolean>(true);
const error = ref<string | null>(null);
const research = ref<any>(null);

const fetchResearchDetails = async () => {
  try {
    loading.value = true;
    await researchStore.fetchResearch(Number(route.params.id));
    research.value = researchStore.research;
  } catch (err: any) {
    error.value = err.message ?? "Failed to fetch research.";
  } finally {
    loading.value = false;
  }
};

onMounted(fetchResearchDetails);
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Research Details"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Researches', to: '/researches' },
        { label: 'Show' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <MyResearchDetail :research="research" :loading="loading" :error="error" />
  </div>
</template>
