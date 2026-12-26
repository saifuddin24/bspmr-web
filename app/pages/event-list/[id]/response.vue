<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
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
      title="Event Response"
      subtitle="Registrations, payments and certificates for this event."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Event', to: `/event-list/${route.params.id}/show` },
        { label: 'Responses' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <AdminEventResponseOverview :event="event" :loading="loading" :error="error" />
  </div>
</template>
