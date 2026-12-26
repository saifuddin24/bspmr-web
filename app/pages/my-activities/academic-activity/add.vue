<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const academicActivitiesStore = useAcademicActivitiesStore();
const { $swal, $router } = useNuxtApp();

const formData = reactive({
  title: "",
  body: "",
  category: "",
  images: [],
  videos: [],
});

const handleSubmit = async () => {
  try {
    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title ?? "");
    formDataToSend.append("body", formData.body ?? "");
    formDataToSend.append("category", formData.category ?? "");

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

    await academicActivitiesStore.createAcademicActivitiesByMember(formDataToSend);
    $swal.fire("Success", "Academic Activity created successfully", "success");
    $router.push("/my-activities/academic-activity");
  } catch (err) {
    $swal.fire("Error", "Failed to create news", "error");
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Add Academic Activities"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Academic Activity', to: '/my-activities/academic-activity' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>
    <MyAcademicForm :form-data="formData" :on-submit="handleSubmit" />
  </div>
</template>
