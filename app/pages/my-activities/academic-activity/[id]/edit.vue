<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const academicActivitiesStore = useAcademicActivitiesStore();
const { $swal, $router } = useNuxtApp();

const formData = reactive({
  title: "",
  body: "",
  category: "",
  images: [],
  existingImages: [],
  videos: [],
});

const fetchAcademicActivities = async () => {
  try {
    await academicActivitiesStore.fetchAcademicActivitiesByMember(Number(route.params.id));

    if (academicActivitiesStore.academicActivities) {
      formData.title = academicActivitiesStore.academicActivities.title;
      formData.body = academicActivitiesStore.academicActivities.body;
      formData.category = academicActivitiesStore.academicActivities.category;
      formData.videos = academicActivitiesStore.academicActivities.videos || [];
      formData.images = [];
      formData.existingImages = academicActivitiesStore.academicActivities.images || [];
    }
  } catch (err) {
    $swal.fire("Error", "Failed to load academic activity", "error");
    $router.push("/my-activities/academic-activity");
  }
};

const handleSubmit = async () => {
  try {
    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("body", formData.body);
    formDataToSend.append("category", formData.category);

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

    await academicActivitiesStore.updateAcademicActivitiesByMember(Number(route.params.id), formDataToSend);
    $swal.fire("Success", "Academic Activities updated successfully", "success");
    $router.push("/my-activities/academic-activity");
  } catch (err) {
    $swal.fire("Error", "Failed to update news", "error");
  }
};

onMounted(() => {
  fetchAcademicActivities();
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit Academic Activity"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Academic Activity', to: '/my-activities/academic-activity' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>
    <MyAcademicForm :form-data="formData" :is-edit="true" :on-submit="handleSubmit" />
  </div>
</template>
