<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const ecCommitteeStore = useEcCommitteeStore();
const memberStore = useMemberStore();
const { $swal, $router } = useNuxtApp();

const { members } = storeToRefs(memberStore);
const validationErrors = ref<Record<string, string[]>>({});

const formData = reactive({
  post: "",
  member_infos: [
    {
      id: "",
      prefix: "",
      priority: 0,
    },
  ],
  priority: 0,
});

const handleSubmit = async () => {
  try {
    const payload = {
      post: formData.post,
      priority: formData.priority,
      member_infos: formData.member_infos.filter((m) => m.id), // খালি সদস্য বাদ
    };

    await ecCommitteeStore.createCommittee(payload);
    $swal.fire("Success", "EC Committee created successfully", "success");
    $router.push("/settings/ec-committees");
  } catch (err: any) {
    if (err.response?.status === 422) {
      validationErrors.value = err.response.data.errors || {};
    } else {
      $swal.fire("Error", "Failed to create EC Committee", "error");
    }
  }
};

onMounted(async () => {
  await memberStore.fetchMemberList();
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Add EC Committee"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'EC Committee', to: '/settings/ec-committees' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <AdminSettingEcCommitteeForm
      :form-data="formData"
      :on-submit="handleSubmit"
      :members="members"
      :errors="validationErrors"
    />
  </div>
</template>
