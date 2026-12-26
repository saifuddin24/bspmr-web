<script setup lang="ts">
// আগের পেজে roles ছিল না; মেটা অপরিবর্তিত (শুধু layout app -> admin)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const router = useRouter();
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
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Event Details"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Show' },
      ]"
    >
      <BackButton />
      <NuxtLink to="/event-list/add" class="ui-btn-primary"><i class="far fa-plus"></i> Add New</NuxtLink>
    </UiPanelHead>

    <AdminEventShow
      :event="event"
      :loading="loading"
      :error="error"
      @delete-success="() => router.push('/event-list')"
    />
  </div>
</template>
