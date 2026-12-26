<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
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

    await newsStore.createNewsByMember(formDataToSend);
    $swal.fire("Success", "News created successfully", "success");
    $router.push("/my-activities/news");
  } catch (err) {
    console.log({ err });

    $swal.fire("Error", "Failed to create news", "error");
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Add News"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'News', to: '/my-activities/news' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>
    <MyNewsForm :form-data="formData" :on-submit="handleSubmit" />
  </div>
</template>
