<script setup lang="ts">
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

const printPage = () => {
  window.print();
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Registration Details"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Event', to: `/event-list/${eventId}/show` },
        { label: 'Responses', to: `/event-list/${eventId}/response` },
        { label: 'Registration' },
      ]"
    >
      <BackButton />
      <button @click="printPage" type="button" class="ui-btn-primary">
        <i class="fas fa-print"></i> Print
      </button>
    </UiPanelHead>

    <LoaderCommon v-if="loading" class="print:hidden" />

    <AdminEventResponseRegistrationShow v-else-if="registration" :registration="registration" />

    <UiEmpty v-else icon="fa-exclamation-triangle" tone="error" message="No registration found" />
  </div>
</template>
