<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const eventStore = useEventStore();

const loading = ref<boolean>(true);
const error = ref<string | null>(null);
const event = ref<any>(null);

const fetchEventDetails = async () => {
  try {
    loading.value = true;
    await eventStore.fetchEvent(Number(route.params.id));
    event.value = eventStore.event;
  } catch (err: any) {
    error.value = err.message ?? "Failed to fetch article.";
  } finally {
    loading.value = false;
  }
};

onMounted(fetchEventDetails);
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="Event Abstract Responses"
      subtitle="Abstracts submitted for this event."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Event', to: `/event-list/${route.params.id}/show` },
        { label: 'Abstracts' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <!-- error আগে ছিল না (event না এলে খালি); এখন দেখাই -->
    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="error" icon="fa-exclamation-circle" tone="error" :message="error" />
    <AdminEventResponseAbstracts v-else-if="event" :event="event" />
  </div>
</template>
