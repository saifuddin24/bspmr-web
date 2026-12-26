<script setup lang="ts">
// লজিক আগের members/[id]/edit.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
const router = useRouter();
const route = useRoute();
const memberStore = useMemberStore();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  roles: ["Admin", "Super Admin"],
});

const loading = ref(false);
const formError = ref<string | null>(null);
const memberId = Number(route.params.id);
const form = ref<any>(null);

onMounted(async () => {
  loading.value = true;
  try {
    await memberStore.fetchMember(memberId);
    const member = memberStore.member;

    form.value = {
      ...member,

      ongoing_course: member?.ongoing_course || {
        name: "",
        institute: "",
        status: "",
      },

      already_member: member?.already_member || {
        is_member: false,
        type: null,
      },
    };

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
    await memberStore.updateMember(memberId, form.value);
    router.push("/members");
  } catch (error) {
    formError.value = "Failed to update member.";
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
      subtitle="Update the member's information"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Members', to: '/members' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <MemberForm
      v-if="form"
      :form="form"
      :userForm="{}"
      :loading="loading"
      :formError="formError"
      @submit="submitForm"
      @addEducation="addEducation"
      @removeEducation="removeEducation"
      class="ui-card p-5 md:p-8"
    />

    <UiEmpty v-else-if="formError" tone="error" icon="fa-exclamation-circle" :message="formError" />
    <LoaderCommon v-else />
  </div>
</template>
