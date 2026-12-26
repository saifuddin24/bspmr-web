<script setup lang="ts">
// লজিক আগের my-membership/register.vue-র মতোই; শুধু ডিজাইন নতুন
const router = useRouter();
const authStore = useAuthStore();
const memberStore = useMemberStore();

definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const { data: existingMember, pending: checkingMember } = await useAsyncData(
  "check-membership",
  () => memberStore.fetchMyMembership()
);

const loading = ref(false);
const formError = ref<string | null>(null);

const user = computed(() => authStore.user);

const form = ref({
  user_id: null as any,
  father_name: "",
  mother_name: "",
  spouse_name: "",
  date_of_birth: "",
  gender: "",
  marital_status: "",
  mailing_address: "",
  permanent_address: "",
  bmdc_reg_no: "",
  national_id_no: "",
  orchid_id: "",
  specialty: "",
  field_of_special_interest: "",
  member_of_other_society: "",
  number_of_publications: null,
  education_info: [
    {
      degree: "",
      year: null,
      institute: "",
    },
  ] as { degree: string; year: number | null; institute: string }[],

  ongoing_course: {
    name: "",
    institute: "",
    status: "",
  },

  membership_fee_id: null as any,
  already_member: {
    is_member: false,
    type: "",
  },
});

const profileForm = ref({
  email: user.value?.email || "",
  designation: user.value?.designation || "",
  institute_id: user.value?.institute_id || (null as any),
});

onMounted(async () => {
  form.value.user_id = user.value?.id || null;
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

    const profileUpdatePayload: any = {};

    if (profileForm.value.email !== user.value?.email) {
      profileUpdatePayload.email = profileForm.value.email;
    }

    if (profileForm.value.designation !== user.value?.designation) {
      profileUpdatePayload.designation = profileForm.value.designation;
    }

    if (profileForm.value.institute_id !== user.value?.institute_id) {
      profileUpdatePayload.institute_id = profileForm.value.institute_id;
    }

    if (Object.keys(profileUpdatePayload).length > 0) {
      await authStore.updateProfile(profileUpdatePayload);
      await authStore.fetchUser();
    }

    await memberStore.createMember(form.value as any);
    toast.success("Membership application submitted successfully");
    router.push("/my-membership/attachments");
  } catch (error) {
    formError.value = "Failed to create member.";
    toast.error("Submission failed. Please try again.");
    console.error(error);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Apply for Membership"
      subtitle="Fill in your details to join BSPMR"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Membership', to: '/my-membership' },
        { label: 'Register' },
      ]"
    />

    <LoaderCommon v-if="checkingMember" />

    <div
      v-else-if="existingMember"
      class="ui-card flex flex-col items-center gap-4 p-8 text-center md:p-12"
    >
      <span class="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600">
        <i class="far fa-check-circle"></i>
      </span>
      <p class="text-lg font-semibold text-ink-800">
        You have already submitted your membership application.
      </p>
      <NuxtLink to="/my-membership" class="ui-btn-primary">View Membership</NuxtLink>
    </div>

    <div v-else class="ui-card space-y-6 p-5 md:p-8">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label class="ui-label">Full Name</label>
          <input type="text" :value="user?.name" disabled class="ui-input" />
        </div>

        <div>
          <label class="ui-label">Phone</label>
          <input type="text" :value="user?.phone" disabled class="ui-input" />
        </div>

        <!-- Email -->
        <div>
          <label class="ui-label">Email</label>
          <input v-model="profileForm.email" type="email" class="ui-input" />
        </div>

        <!-- Designation -->
        <div>
          <label class="ui-label">Designation</label>
          <input v-model="profileForm.designation" type="text" class="ui-input" />
        </div>

        <!-- Institute -->
        <div>
          <label class="ui-label">Institute</label>
          <InstituteInput
            v-model="profileForm.institute_id"
            :disabled="!!user?.institute_id"
          />
        </div>
      </div>

      <MemberForm
        :form="form"
        :userForm="{}"
        :loading="loading"
        :formError="formError"
        @submit="submitForm"
        @addEducation="addEducation"
        @removeEducation="removeEducation"
      />
      <p class="text-sm text-ink-600">
        <b class="text-ink-900">N.B.</b> Fields marked with a red star (<span class="text-brand-600">*</span>) are required.
      </p>
    </div>

    <div class="flex justify-center">
      <BackButton />
    </div>
  </div>
</template>
