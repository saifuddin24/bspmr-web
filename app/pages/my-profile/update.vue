<script setup lang="ts">
// লজিক আগের my-profile/update.vue-র মতোই; শুধু ডিজাইন নতুন
const authStore = useAuthStore();

definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const loading = ref(false);

const form = ref<any>({
  name: authStore.user?.name || "",
  email: authStore.user?.email || "",
  designation: authStore.user?.designation || "",
  institute_id: authStore.user?.institute_id
    ? Number(authStore.user.institute_id)
    : null,
});

const submit = async () => {
  try {
    loading.value = true;
    await authStore.updateProfile(form.value);
    await authStore.fetchUser();
    toast.success("Profile updated successfully!");
    navigateTo("/my-profile");
  } catch (error) {
    toast.error("Error updating profile!");
  } finally {
    loading.value = false;
  }
};

const handleInstituteChange = (value: number | null) => {
  form.value.institute_id = value;
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Update Profile"
      subtitle="Keep your name, contact and institute details up to date"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Profile', to: '/my-profile' },
        { label: 'Update' },
      ]"
    />

    <form @submit.prevent="submit" class="ui-card max-w-2xl space-y-5 p-5 md:p-8">
      <div>
        <label class="ui-label">Name</label>
        <input v-model="form.name" type="text" class="ui-input" required />
      </div>

      <div>
        <label class="ui-label">Email</label>
        <input v-model="form.email" type="email" class="ui-input" />
      </div>

      <div>
        <label class="ui-label">Designation</label>
        <input v-model="form.designation" type="text" class="ui-input" />
      </div>

      <div>
        <label for="institute_id" class="ui-label">Institute</label>
        <InstituteInput
          v-model="form.institute_id"
          @update:modelValue="handleInstituteChange"
        />
      </div>

      <div class="flex flex-wrap justify-center gap-3 pt-2">
        <BackButton />
        <button type="submit" class="ui-btn-primary" :disabled="loading">
          {{ loading ? "Updating..." : "Update Profile" }}
        </button>
      </div>
    </form>
  </div>
</template>
