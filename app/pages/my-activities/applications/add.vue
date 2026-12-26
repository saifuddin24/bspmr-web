<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const applicationsStore = useApplicationsStore();
const { $swal, $router } = useNuxtApp();

// reactive form data
const formData = reactive({
  ec_committee_id: "",
  cc: "",
  subject: "",
  description: "",
});

const handleSubmit = async () => {
  try {
    const formDataToSend = new FormData();
    formDataToSend.append("ec_committee_id", formData.ec_committee_id || "");
    formDataToSend.append("cc", formData.cc || "");
    formDataToSend.append("subject", formData.subject || "");
    formDataToSend.append("description", formData.description || "");

    // API call
    await applicationsStore.createApplication(formDataToSend);

    // success alert
    await $swal.fire("✅ Success", "Applications created successfully", "success");

    // redirect
    $router.push("/my-activities/applications");
  } catch (err) {
    console.error("Create applications error:", err);
    $swal.fire("❌ Error", "Failed to create applications", "error");
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Add Applications"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Applications', to: '/my-activities/applications' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>
    <ApplicationForm :form-data="formData" :on-submit="handleSubmit" />
  </div>
</template>
