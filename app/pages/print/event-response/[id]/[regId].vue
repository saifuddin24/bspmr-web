<script setup lang="ts">
// meta আগের পেজের মতোই (এখানে roles ছিল না), শুধু layout app → admin
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const eventId = Number(route.params.id);
const regId = Number(route.params.regId);

const registrationStore = useEventRegistrationStore();

const loading = ref(true);
const registration = ref<any>(null);

onMounted(async () => {
  try {
    const res = await registrationStore.fetchRegistration(eventId, regId, {
      with_relations: 1,
    });

    registration.value = res;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Registration Details"
      subtitle="Printable registration form."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Report & Printing', to: '/print' },
        { label: 'Events', to: '/print/event-response' },
        { label: 'Responses', to: `/print/event-response/${eventId}` },
        { label: 'Registration Details' },
      ]"
    >
      <BackButton />
      <PrintButton />
    </UiPanelHead>

    <LoaderCommon v-if="loading" />

    <MyRegistrationShow v-else-if="registration" :registration="registration" />

    <UiEmpty v-else icon="fa-exclamation-triangle" tone="error" message="No registration found" />
  </div>
</template>
