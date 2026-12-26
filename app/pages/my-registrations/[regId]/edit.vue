<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const id = Number(route.params.regId);

const registrationStore = useEventRegistrationStore();

const loading = ref(true);
const registration = ref<any>(null);

onMounted(async () => {
  try {
    const res = await registrationStore.fetchMyRegistration(id, {});
    registration.value = res;
  } finally {
    loading.value = false;
  }
});

const handleUpdated = async () => {
  // update হয়ে গেলে আবার show পেজে redirect
  await navigateTo(`/my-registrations/${id}/show`);
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit Registration"
      subtitle="Update your registration details."
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Event Activities', to: '/my-registrations' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <LoaderCommon v-if="loading" />
    <MyRegistrationForm
      v-else-if="registration"
      :registration="registration"
      @updated="handleUpdated"
    />
    <UiEmpty v-else icon="fa-exclamation-triangle" tone="error" message="No registration found" />
  </div>
</template>
