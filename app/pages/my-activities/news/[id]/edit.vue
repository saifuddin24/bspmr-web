<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const newsStore = useNewsStore();
const { $swal, $router } = useNuxtApp();

const formData = reactive({
  title: "",
  body: "",
  images: [],
  existingImages: [],
  videos: [],
});

const fetchNews = async () => {
  try {
    await newsStore.fetchNewsByMember(Number(route.params.id));
    if (newsStore.news) {
      formData.title = newsStore.news.title;
      formData.body = newsStore.news.body;
      formData.videos = newsStore.news.videos || [];
      formData.images = [];
      formData.existingImages = newsStore.news.images || [];
    }
  } catch (err) {
    $swal.fire("Error", "Failed to load news", "error");
    $router.push("/my-activities/news");
  }
};

const handleSubmit = async () => {
  try {
    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("body", formData.body);

    if (Array.isArray(formData.videos)) {
      formData.videos.forEach((v: string) => {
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

    if (Array.isArray(formData.existingImages)) {
      formData.existingImages.forEach((url: string) => {
        formDataToSend.append("existing_images[]", url);
      });
    }

    await newsStore.updateNewsByMember(Number(route.params.id), formDataToSend);
    $swal.fire("Success", "News updated successfully", "success");
    $router.push("/my-activities/news");
  } catch (err) {
    $swal.fire("Error", "Failed to update news", "error");
  }
};

onMounted(() => {
  fetchNews();
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit News"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'News', to: '/my-activities/news' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>
    <MyNewsForm :form-data="formData" :is-edit="true" :on-submit="handleSubmit" />
  </div>
</template>
