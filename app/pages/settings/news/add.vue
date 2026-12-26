<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const newsStore = useNewsStore();
const { $swal, $router } = useNuxtApp();

const formData = reactive({
  title: "",
  body: "",
  images: [],
  videos: [],
});

const handleSubmit = async () => {
  try {
    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title ?? "");
    formDataToSend.append("body", formData.body ?? "");

    const validVideos = formData.videos?.filter((v: string) => v.trim() !== "");

    if (Array.isArray(validVideos)) {
      validVideos.forEach((v: string) => {
        formDataToSend.append("videos[]", v);
      });
    }

    if (Array.isArray(formData.images)) {
      formData.images.forEach((img: any) => {
        if (img instanceof File) {
          formDataToSend.append("images[]", img);
        }
      });
    }

    await newsStore.createNews(formDataToSend);
    $swal.fire("Success", "News created successfully", "success");
    $router.push("/settings/news");
  } catch (err) {
    $swal.fire("Error", "Failed to create news", "error");
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Add News"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'News', to: '/settings/news' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>
    <MyNewsForm :form-data="formData" :on-submit="handleSubmit" />
  </div>
</template>
