<script setup lang="ts">
const route = useRoute();
const router = useRouter();
const noticeStore = useNoticeStore();
const notice = ref<any>(null);
const loading = ref<boolean>(true); // প্রথম রেন্ডারে "not found" ঝলক এড়াতে

const { $swal } = useNuxtApp();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const fetchNotice = async () => {
  loading.value = true;
  try {
    await noticeStore.fetchNotice(Number(route.params.id));
    notice.value = noticeStore.notice;
  } catch (err) {
    $swal.fire("Error", "Failed to fetch notice details.", "error");
    router.push("/settings/notices");
  } finally {
    loading.value = false;
  }
};

const handleUpdate = async (payload: any) => {
  try {
    await noticeStore.updateNotice(notice.value.id, payload);
    $swal.fire("Success", "Notice updated successfully.", "success");
    router.push("/settings/notices");
  } catch (err) {
    $swal.fire("Error", "Failed to update notice.", "error");
  }
};

onMounted(fetchNotice);
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit Notice"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Notices', to: '/settings/notices' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <LoaderCommon v-if="loading" />
    <AdminContentNoticeForm v-else-if="notice" :notice-data="notice" @submit="handleUpdate" />
    <UiEmpty v-else tone="error" icon="fa-exclamation-triangle" message="Notice not found." />
  </div>
</template>
