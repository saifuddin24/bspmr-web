<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const applicationsStore = useApplicationsStore();
const { $swal, $router } = useNuxtApp();

const formData = reactive({
  ec_committee_id: "",
  cc: "",
  subject: "",
  description: "",
});

const fetchApplication = async () => {
  try {
    await applicationsStore.fetchApplication(Number(route.params.id));
    if (applicationsStore.application) {
      formData.ec_committee_id = applicationsStore.application.ec_committee_id?.toString() || "";
      formData.cc = applicationsStore.application.cc || "";
      formData.subject = applicationsStore.application.subject || "";
      formData.description = applicationsStore.application.description || "";
    }
  } catch (err) {
    console.error("Load application error:", err);
    $swal.fire("❌ Error", "Failed to load application", "error");
    $router.push("/my-activities/applications");
  }
};

const handleSubmit = async () => {
  try {
    const formDataToSend = new FormData();
    formDataToSend.append("ec_committee_id", formData.ec_committee_id || "");
    formDataToSend.append("cc", formData.cc || "");
    formDataToSend.append("subject", formData.subject || "");
    formDataToSend.append("description", formData.description || "");

    await applicationsStore.updateApplication(Number(route.params.id), formDataToSend);
    $swal.fire("✅ Success", "Application updated successfully", "success");
    $router.push("/my-activities/applications");
  } catch (err) {
    console.error("Update application error:", err);
    $swal.fire("❌ Error", "Failed to update application", "error");
  }
};

onMounted(fetchApplication);
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit Application"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Applications', to: '/my-activities/applications' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>
    <ApplicationForm :form-data="formData" :is-edit="true" :on-submit="handleSubmit" />
  </div>
</template>
