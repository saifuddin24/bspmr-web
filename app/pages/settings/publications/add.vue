<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const publicationStore = usePublicationStore();
const { $swal, $router } = useNuxtApp();

const formData = reactive({
  title: "",
  description: "",
  price: 0,
  thumbnail: null, // File object
  thumbnailUrl: null, // preview url (optional for edit)
  contents: [], // new files (File[])
  existingContents: [], // for edit (empty in add)
  status: "", // for edit (empty in add)
});

const handleSubmit = async () => {
  try {
    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title ?? "");
    formDataToSend.append("description", formData.description ?? "");
    formDataToSend.append("price", `${formData.price ?? "0"}`);
    formDataToSend.append("status", formData.status);

    // thumbnail
    if (formData.thumbnail instanceof File) {
      formDataToSend.append("thumbnail", formData.thumbnail);
    }

    // existing contents (only if editing, here empty but kept for structure)
    if (Array.isArray(formData.existingContents)) {
      formData.existingContents.forEach((url: string) => {
        formDataToSend.append("existing_files[]", url);
      });
    }

    // new contents
    if (Array.isArray(formData.contents)) {
      formData.contents.forEach((file: any) => {
        if (file instanceof File) {
          formDataToSend.append("contents[]", file);
        }
      });
    }

    await publicationStore.createPublication(formDataToSend);

    $swal.fire("Success", "Publication created successfully", "success");
    $router.push("/settings/publications");
  } catch (err) {
    $swal.fire("Error", "Failed to create publication", "error");
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Add Publication"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Publications', to: '/settings/publications' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <AdminContentPublicationForm :form-data="formData" :on-submit="handleSubmit" />
  </div>
</template>
