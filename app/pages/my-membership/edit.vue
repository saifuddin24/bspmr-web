<script setup lang="ts">
// লজিক আগের my-membership/edit.vue-র মতোই; শুধু ডিজাইন নতুন
const router = useRouter();
const memberStore = useMemberStore();
const authStore = useAuthStore();

definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true, // আগের পেজে ছিল না; লগআউট অবস্থায় ফাঁকা ফর্ম দেখানো আটকাতে যোগ
});

const loading = ref(false);
const formError = ref<string | null>(null);
const form = ref<any>(null);

const userForm = ref<any>({
  name: authStore.user?.name || "",
  email: authStore.user?.email || "",
  designation: authStore.user?.designation || "",
  institute_id: authStore.user?.institute_id
    ? Number(authStore.user.institute_id)
    : null,
});

onMounted(async () => {
  loading.value = true;
  try {
    await memberStore.fetchMyMembership();
    form.value = { ...memberStore.member };

    if (!form.value.ongoing_course) {
      form.value.ongoing_course = {
        name: "",
        institute: "",
        status: "",
      };
    }

    if (form.value.date_of_birth) {
      const date = new Date(form.value.date_of_birth);
      form.value.date_of_birth = date.toISOString().split("T")[0];
    }
  } catch (error) {
    formError.value = "Failed to load member data.";
    console.error(error);
  } finally {
    loading.value = false;
  }
});

const addEducation = () => {
  form.value.education_info.push({
    degree: "",
    year: new Date().getFullYear(),
    institute: "",
  });
};

const removeEducation = (index: number) => {
  form.value.education_info.splice(index, 1);
};

const submitForm = async () => {
  try {
    loading.value = true;
    await memberStore.updateMyMembership(form.value);
    if (Object.values(userForm.value).some((v) => v)) {
      await authStore.updateProfile(userForm.value);
      await authStore.fetchUser();
    }
    router.push("/my-membership");
  } catch (error: any) {
    formError.value =
      error.response?.data?.message || "Failed to update membership.";
    console.error(error);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit Member"
      subtitle="Update your membership information"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Membership', to: '/my-membership' },
        { label: 'Edit' },
      ]"
    />

    <MemberForm
      v-if="form"
      :form="form"
      :userForm="userForm"
      :loading="loading"
      :formError="formError"
      @submit="submitForm"
      @addEducation="addEducation"
      @removeEducation="removeEducation"
      class="ui-card p-5 md:p-8"
    />

    <LoaderCommon v-else />

    <div class="flex justify-center">
      <BackButton />
    </div>
  </div>
</template>
