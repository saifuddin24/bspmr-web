<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const route = useRoute();
const publicationStore = usePublicationStore();
const { $swal, $router } = useNuxtApp();

const formData = reactive({
  title: "",
  description: "",
  price: 0,
  thumbnail: null, // new file
  thumbnailUrl: null, // existing preview url
  contents: [], // new files
  existingContents: [],
  status: "",
});

const fetchPublication = async () => {
  try {
    await publicationStore.fetchPublication(Number(route.params.id));
    if (publicationStore.publication) {
      const pub = publicationStore.publication;
      formData.title = pub.title;
      formData.description = pub.description;
      formData.price = pub.price;
      formData.thumbnailUrl = pub.thumbnail || null;
      formData.thumbnail = null;
      formData.contents = [];
      formData.existingContents = pub.contents || [];
      formData.status = pub.status;
    }
  } catch (err) {
    $swal.fire("Error", "Failed to load publication", "error");
    $router.push("/settings/publications");
  }
};

const handleSubmit = async () => {
  try {
    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("price", `${formData.price ?? "0"}`);
    formDataToSend.append("status", formData.status);

    // Thumbnail
    if (formData.thumbnail instanceof File) {
      formDataToSend.append("thumbnail", formData.thumbnail);
    }

    // Existing files
    if (Array.isArray(formData.existingContents)) {
      formData.existingContents.forEach((url: string) => {
        formDataToSend.append("existing_files[]", url);
      });
    }

    // New files
    if (Array.isArray(formData.contents)) {
      formData.contents.forEach((file: any) => {
        if (file instanceof File) {
          formDataToSend.append("contents[]", file);
        }
      });
    }

    await publicationStore.updatePublication(Number(route.params.id), formDataToSend);
    $swal.fire("Success", "Publication updated successfully", "success");
    $router.push("/settings/publications");
  } catch (err) {
    $swal.fire("Error", "Failed to update publication", "error");
  }
};

onMounted(() => {
  fetchPublication();
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit Publication"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Publications', to: '/settings/publications' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>
    <AdminContentPublicationForm :form-data="formData" :is-edit="true" :on-submit="handleSubmit" />
  </div>
</template>
