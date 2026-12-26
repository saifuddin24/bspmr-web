<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const newsStore = useNewsStore();
const { $swal } = useNuxtApp();

const { data } = await useAsyncData("newsList", async () => {
  const result = await newsStore.fetchAllNews();
  return result ?? [];
});

const { newsList, loading } = storeToRefs(newsStore);

const processing = ref(false);

if (Array.isArray(data)) {
  newsStore.newsList = data;
}

const showStatusModal = ref(false);
const selectedStatus = ref("Pending");
const selectedNewsId = ref<number | null>(null);
const statusOptions = ["Pending", "Published", "Archived", "Rejected"];

const openStatusModal = (id: number, currentStatus: string) => {
  selectedNewsId.value = id;
  selectedStatus.value = currentStatus;
  showStatusModal.value = true;
};

const confirmStatusUpdate = async () => {
  if (!selectedNewsId.value) return;

  processing.value = true;
  try {
    await newsStore.updateStatus(selectedNewsId.value, selectedStatus.value);
    showStatusModal.value = false;

    setTimeout(() => {
      window.location.reload();
    }, 1000);

    toast.success(`Status updated to ${selectedStatus.value}`);
  } catch (err) {
    $swal.fire("Error", "Failed to update status", "error");
  } finally {
    processing.value = false;
  }
};

const handleDelete = async (newsId: number) => {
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
      await newsStore.deleteNews(newsId);
      await newsStore.fetchAllNews();
      $swal.fire("Deleted!", "News has been deleted.", "success");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      $swal.fire("Error", "Failed to delete news.", "error");
    }
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="News List"
      subtitle="Review, publish and manage all news."
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Settings', to: '/settings' }, { label: 'News' }]"
    >
      <BackButton />
      <NuxtLink to="/settings/news/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add News
      </NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!newsList.length" icon="fa-newspaper" message="No news found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Images</th>
              <th class="px-4 py-3">Videos</th>
              <th class="px-4 py-3 text-center">Status</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in newsList"
              :key="item.id"
              class="border-t border-ink-100 align-middle hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="max-w-xs px-4 py-3">
                <span class="line-clamp-1 font-semibold text-ink-900">{{ item.title }}</span>
              </td>
              <td class="px-4 py-3"><MyActivityMediaCells :item="item" part="images" /></td>
              <td class="px-4 py-3"><MyActivityMediaCells :item="item" part="videos" /></td>
              <td class="px-4 py-3 text-center">
                <MyActivityStatusBadge :status="item.status" />
                <div>
                  <button
                    type="button"
                    class="mt-1 text-xs font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
                    title="Update Status"
                    @click="openStatusModal(item.id, item.status)"
                  >
                    Update
                  </button>
                </div>
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-center gap-2">
                  <AdminContentIconBtn :to="`/news/${item.id}`" icon="fa-eye" label="View" />
                  <AdminContentIconBtn :to="`/settings/news/${item.id}/edit`" icon="fa-edit" label="Edit" />
                  <AdminContentIconBtn icon="fa-trash" label="Delete" danger @click="handleDelete(item.id)" />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল: কার্ড -->
      <div class="space-y-3 md:hidden">
        <div v-for="item in newsList" :key="item.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <h2 class="min-w-0 text-base font-bold text-ink-900">{{ item.title }}</h2>
            <MyActivityStatusBadge :status="item.status" class="shrink-0" />
          </div>
          <div v-if="item.images?.length" class="text-sm"><MyActivityMediaCells :item="item" part="images" /></div>
          <div v-if="item.videos?.length" class="text-sm"><MyActivityMediaCells :item="item" part="videos" /></div>
          <div class="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-outline px-4 py-2 text-xs" @click="openStatusModal(item.id, item.status)">
              <i class="far fa-pen"></i> Status
            </button>
            <div class="ml-auto flex gap-2">
              <AdminContentIconBtn :to="`/news/${item.id}`" icon="fa-eye" label="View" />
              <AdminContentIconBtn :to="`/settings/news/${item.id}/edit`" icon="fa-edit" label="Edit" />
              <AdminContentIconBtn icon="fa-trash" label="Delete" danger @click="handleDelete(item.id)" />
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- স্ট্যাটাস আপডেট মডাল -->
    <OverlyModal v-if="showStatusModal" class="*:max-w-sm" @click.self="showStatusModal = false">
      <div class="space-y-5 p-6">
        <h3 class="text-center text-lg font-extrabold text-ink-900">Update News Status</h3>
        <div class="space-y-2">
          <label
            v-for="status in statusOptions"
            :key="status"
            :for="`status-${status}`"
            class="flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors"
            :class="selectedStatus === status ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-ink-200 text-ink-800 hover:border-brand-300'"
          >
            <input
              :id="`status-${status}`"
              v-model="selectedStatus"
              type="radio"
              :value="status"
              class="size-4 accent-brand-600"
            />
            <span class="capitalize">{{ status }}</span>
          </label>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" class="ui-btn-outline" @click="showStatusModal = false">Cancel</button>
          <button type="button" class="ui-btn-primary" :disabled="processing" @click="confirmStatusUpdate">
            {{ processing ? "Updating..." : "Update" }}
          </button>
        </div>
      </div>
    </OverlyModal>
  </div>
</template>
