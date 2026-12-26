<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const noticeStore = useNoticeStore();
const router = useRouter();

const handleSubmit = async (payload: any) => {
  try {
    await noticeStore.createNotice(payload);
    router.push("/settings/notices");
  } catch (err) {
    console.error("Failed to submit notice", err);
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Add New Notice"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Notices', to: '/settings/notices' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>
    <AdminContentNoticeForm @submit="handleSubmit" />
  </div>
</template>
