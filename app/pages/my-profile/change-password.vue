<script setup lang="ts">
// লজিক আগের my-profile/change-password.vue-র মতোই; শুধু ডিজাইন নতুন
const authStore = useAuthStore();
const router = useRouter();

definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const form = reactive({
  old_password: "",
  new_password: "",
  new_password_confirmation: "",
});

const handleChangePassword = async () => {
  try {
    await authStore.changePassword(form);
    toast.success("Password updated successfully.");
    router.push("/my-profile");
  } catch (err: any) {
    toast.error(err.message || "Failed to update password.");
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Change Password"
      subtitle="Choose a strong password you don't use elsewhere"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Profile', to: '/my-profile' },
        { label: 'Change Password' },
      ]"
    />

    <form @submit.prevent="handleChangePassword" class="ui-card max-w-2xl space-y-5 p-5 md:p-8">
      <div>
        <label class="ui-label">Old Password</label>
        <input v-model="form.old_password" type="password" required class="ui-input" />
      </div>
      <div>
        <label class="ui-label">New Password</label>
        <input v-model="form.new_password" type="password" required class="ui-input" />
      </div>
      <div>
        <label class="ui-label">Confirm New Password</label>
        <input
          v-model="form.new_password_confirmation"
          type="password"
          required
          class="ui-input"
        />
      </div>

      <div class="flex flex-wrap justify-center gap-3 pt-2">
        <BackButton />
        <button type="submit" class="ui-btn-primary">Change Password</button>
      </div>
    </form>
  </div>
</template>
