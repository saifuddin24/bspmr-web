<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const id = route.params.regId;
const registrationStore = useEventRegistrationStore();

const loading = ref(true);
const registration = ref<any>(null);

onMounted(async () => {
  try {
    const res = await registrationStore.fetchMyRegistration(Number(id), {});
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
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Event Activities', to: '/my-registrations' },
        { label: 'Show' },
      ]"
    >
      <BackButton />
      <NuxtLink :to="`/my-registrations/${registration?.id}/edit`" class="ui-btn-outline">
        <i class="fas fa-pencil"></i> Edit
      </NuxtLink>
      <button @click="printPage" type="button" class="ui-btn-primary">
        <i class="fas fa-print"></i> Print
      </button>
    </UiPanelHead>

    <LoaderCommon v-if="loading" />

    <MyRegistrationShow v-else-if="registration" :registration="registration" />
    <UiEmpty v-else icon="fa-exclamation-triangle" tone="error" message="No registration found" />
  </div>
</template>
