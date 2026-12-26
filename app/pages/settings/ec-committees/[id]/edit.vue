<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const route = useRoute();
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

const fetchCommittee = async () => {
  try {
    await ecCommitteeStore.fetchSingleCommittee(Number(route.params.id));
    const data = ecCommitteeStore.singleCommittee;
    if (data) {
      formData.post = data.post;
      formData.priority = data.priority || 0;
      formData.member_infos = Array.isArray(data.member_infos) ? data.member_infos : [];
    }
  } catch (err) {
    $swal.fire("Error", "Failed to load EC Committee", "error");
    $router.push("/settings/ec-committees");
  }
};

const handleSubmit = async () => {
  try {
    validationErrors.value = {};
    const payload = {
      post: formData.post,
      priority: formData.priority,
      member_infos: formData.member_infos.filter((m) => m.id),
    };
    await ecCommitteeStore.updateCommittee(Number(route.params.id), payload);
    $swal.fire("Success", "EC Committee updated successfully", "success");
    $router.push("/settings/ec-committees");
  } catch (err: any) {
    if (err.response?.status === 422) {
      validationErrors.value = err.response.data.errors || {};
    } else {
      $swal.fire("Error", "Failed to update EC Committee", "error");
    }
  }
};

onMounted(async () => {
  await memberStore.fetchMemberList();
  await fetchCommittee();
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit EC Committee"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'EC Committee', to: '/settings/ec-committees' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <AdminSettingEcCommitteeForm
      :form-data="formData"
      :on-submit="handleSubmit"
      :members="members"
      :errors="validationErrors"
      :is-edit="true"
    />
  </div>
</template>
