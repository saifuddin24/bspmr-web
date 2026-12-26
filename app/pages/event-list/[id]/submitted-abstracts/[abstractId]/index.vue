<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const eventAbstractStore = useEventAbstractStore();

const loading = ref<boolean>(true);
const error = ref<string | null>(null);
const abstract_response = ref<any>(null);

const fetchArticleDetails = async () => {
  try {
    loading.value = true;
    await eventAbstractStore.fetchAbstractResponse(
      Number(route.params.id),
      Number(route.params.abstractId)
    );
    abstract_response.value = eventAbstractStore.abstract_response;
  } catch (err: any) {
    error.value = err.message ?? "Failed to fetch article.";
  } finally {
    loading.value = false;
  }
};

onMounted(fetchArticleDetails);
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Abstracts Details"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Event', to: `/event-list/${route.params.id}/show` },
        { label: 'Abstracts', to: `/event-list/${route.params.id}/submitted-abstracts` },
        { label: 'Details' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <AdminEventResponseAbstractShow
      :abstractResponse="abstract_response"
      :loading="loading"
      :error="error"
    />
  </div>
</template>
