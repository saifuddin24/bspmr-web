<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const noticeStore = useNoticeStore();

const { data } = await useAsyncData("notices", async () => {
  const result = await noticeStore.fetchAllNotices();
  return result ?? [];
});

const { notices, loading } = storeToRefs(noticeStore);

if (Array.isArray(data)) {
  noticeStore.notices = data;
}

const { $swal } = useNuxtApp();

const handleDelete = async (noticeId: number) => {
  const confirm = await $swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  if (confirm.isConfirmed) {
    try {
      await noticeStore.deleteNotice(noticeId);
      await noticeStore.fetchAllNotices();
      $swal.fire("Deleted!", "Notice has been deleted.", "success");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      $swal.fire("Error", "Failed to delete notice.", "error");
    }
  }
};

const downloadNoticeFile = (notice: any) => {
  if (notice.file) {
    window.open(notice.file, "_blank");
  } else {
    $swal.fire("Error", "No file attached for this notice.", "error");
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Notice List"
      subtitle="Create and manage notices shown on the website."
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Settings', to: '/settings' }, { label: 'Notices' }]"
    >
      <BackButton />
      <NuxtLink to="/settings/notices/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add Notice
      </NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!notices.length" icon="fa-bullhorn" message="No notices found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Date</th>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Type</th>
              <th class="px-4 py-3">Attachment</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(notice, index) in notices"
              :key="notice.id"
              class="border-t border-ink-100 align-middle hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="whitespace-nowrap px-4 py-3">
                {{ new Date(notice.publish_date).toLocaleDateString("en-GB") }}
              </td>
              <td class="max-w-sm px-4 py-3 font-semibold text-ink-900">{{ notice.title }}</td>
              <td class="px-4 py-3">
                <span class="inline-block rounded-full bg-ink-100 px-2.5 py-1 text-xs font-bold text-ink-700">{{ notice.type }}</span>
              </td>
              <td class="px-4 py-3">
                <AdminContentIconBtn
                  v-if="notice.file"
                  icon="fa-file-download"
                  label="Download attachment"
                  @click="downloadNoticeFile(notice)"
                />
                <span v-else class="text-ink-500">N/A</span>
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-center gap-2">
                  <AdminContentIconBtn :to="`/notices/${notice.id}/show`" icon="fa-eye" label="View" />
                  <AdminContentIconBtn :to="`/settings/notices/${notice.id}/edit`" icon="fa-edit" label="Edit" />
                  <AdminContentIconBtn icon="fa-trash" label="Delete" danger @click="handleDelete(notice.id)" />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল: কার্ড -->
      <div class="space-y-3 md:hidden">
        <div v-for="notice in notices" :key="notice.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <h2 class="min-w-0 text-base font-bold text-ink-900">{{ notice.title }}</h2>
            <span class="shrink-0 rounded-full bg-ink-100 px-2.5 py-1 text-xs font-bold text-ink-700">{{ notice.type }}</span>
          </div>
          <p class="text-xs font-semibold text-ink-600">
            <i class="far fa-calendar-alt mr-1.5"></i>{{ new Date(notice.publish_date).toLocaleDateString("en-GB") }}
          </p>
          <div class="flex items-center gap-2 border-t border-ink-100 pt-3">
            <button
              v-if="notice.file"
              type="button"
              class="ui-btn-outline px-4 py-2 text-xs"
              @click="downloadNoticeFile(notice)"
            >
              <i class="far fa-file-download"></i> Attachment
            </button>
            <div class="ml-auto flex gap-2">
              <AdminContentIconBtn :to="`/notices/${notice.id}/show`" icon="fa-eye" label="View" />
              <AdminContentIconBtn :to="`/settings/notices/${notice.id}/edit`" icon="fa-edit" label="Edit" />
              <AdminContentIconBtn icon="fa-trash" label="Delete" danger @click="handleDelete(notice.id)" />
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
