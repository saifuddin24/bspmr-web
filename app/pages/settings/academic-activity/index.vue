<script setup lang="ts">
const academicActivitiesStore = useAcademicActivitiesStore();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const { $swal } = useNuxtApp();

const route = useRoute();
const router = useRouter();

const search = ref<string>(route.query.search?.toString() || "");
const searchStatus = ref<string>(route.query.status?.toString() || "");
// পুরনো পেজে URL-এর key ছিল `catergory` (বানান ভুল); আচরণ একই রাখা হলো
const searchCategory = ref<string>(route.query.catergory?.toString() || "");

await useAsyncData(
  "academicActivitiesList",
  async () => {
    const result = await academicActivitiesStore.fetchAllAcademicActivities({
      search: search.value,
      status: searchStatus.value,
      category: searchCategory.value,
    });
    return result ?? [];
  },
  {
    watch: [search, searchStatus, searchCategory],
  },
);

const { academicActivitiesList, loading } = storeToRefs(academicActivitiesStore);

const showStatusModal = ref(false);
const selectedStatus = ref("Pending");
const selectedActivityId = ref<number | null>(null);
const statusOptions = ["Pending", "Published", "Archived", "Rejected"];
const processing = ref(false);

const openStatusModal = (id: number, currentStatus: string) => {
  selectedActivityId.value = id;
  selectedStatus.value = currentStatus;
  showStatusModal.value = true;
};

const confirmStatusUpdate = async () => {
  if (!selectedActivityId.value) return;

  processing.value = true;
  try {
    await academicActivitiesStore.updateStatus(selectedActivityId.value, selectedStatus.value as any);
    showStatusModal.value = false;
    setTimeout(() => window.location.reload(), 1000);
    toast.success(`Status updated to ${selectedStatus.value}`);
  } catch (err) {
    $swal.fire("Error", "Failed to update status", "error");
  } finally {
    processing.value = false;
  }
};

const handleDelete = async (id: number) => {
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
      await academicActivitiesStore.deleteAcademicActivities(id);
      await academicActivitiesStore.fetchAllAcademicActivities();
      $swal.fire("Deleted!", "Activity has been deleted.", "success");
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      $swal.fire("Error", "Failed to delete academic activity.", "error");
    }
  }
};

const onSearchInput = async (val: string) => {
  const query = { ...route.query, search: val || undefined };
  router.replace({ path: route.path, query });

  await academicActivitiesStore.fetchAllAcademicActivities({
    search: search.value,
    status: searchStatus.value,
    category: searchCategory.value,
  });
};

const onStatusChange = async () => {
  const query = { ...route.query, status: searchStatus.value || undefined };
  router.replace({ path: route.path, query });
  academicActivitiesStore.fetchAllAcademicActivities({
    search: search.value,
    status: searchStatus.value,
    category: searchCategory.value,
  });
};

const onCategoryChange = async () => {
  const query = { ...route.query, category: searchCategory.value || undefined };
  router.replace({ path: route.path, query });
  academicActivitiesStore.fetchAllAcademicActivities({
    search: search.value,
    status: searchStatus.value,
    category: searchCategory.value,
  });
};

onMounted(async () => {
  await academicActivitiesStore.fetchAcademicActivityCategories();
});

const actionBtn =
  "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700";
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="Academic Activities List"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Academic Activity' },
      ]"
    >
      <BackButton />
      <NuxtLink to="/settings/academic-activity/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add Academic Activities
      </NuxtLink>
    </UiPanelHead>

    <!-- ফিল্টার -->
    <div class="ui-card flex flex-col gap-3 p-4 md:flex-row md:items-center">
      <div class="min-w-0 flex-1">
        <UiSearch v-model="search" :min-length="3" placeholder="Search by title" @search="onSearchInput" />
      </div>
      <select v-model="searchStatus" class="ui-input md:w-52" aria-label="Status" @change="onStatusChange">
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Published">Published</option>
        <option value="Rejected">Rejected</option>
      </select>
      <select v-model="searchCategory" class="ui-input md:w-52" aria-label="Category" @change="onCategoryChange">
        <option value="">All Category</option>
        <option v-for="category in academicActivitiesStore.activityCategories" :key="category" :value="category">
          {{ category }}
        </option>
      </select>
    </div>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!academicActivitiesList.length" icon="fa-university" message="No academic activity found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Category</th>
              <th class="px-4 py-3">Images</th>
              <th class="px-4 py-3">Videos</th>
              <th class="px-4 py-3 text-center">Status</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in academicActivitiesList"
              :key="item.id"
              class="border-t border-ink-100 align-middle hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="max-w-xs px-4 py-3">
                <span class="line-clamp-1 font-semibold text-ink-900">{{ item.title }}</span>
              </td>
              <td class="px-4 py-3 text-ink-700">{{ item.category }}</td>
              <td class="px-4 py-3"><MyActivityMediaCells :item="item" part="images" /></td>
              <td class="px-4 py-3"><MyActivityMediaCells :item="item" part="videos" /></td>
              <td class="px-4 py-3 text-center">
                <MyActivityStatusBadge :status="item.status" />
                <button
                  type="button"
                  class="mt-1 block w-full text-xs font-bold text-brand-700 hover:underline"
                  title="Update Status"
                  @click="openStatusModal(item.id, item.status)"
                >
                  Update
                </button>
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-center gap-2">
                  <NuxtLink :to="`/academic-activities/${item.id}`" aria-label="View" :class="actionBtn">
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <NuxtLink :to="`/settings/academic-activity/${item.id}/edit`" aria-label="Edit" :class="actionBtn">
                    <i class="far fa-edit"></i>
                  </NuxtLink>
                  <button
                    type="button"
                    aria-label="Delete"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"
                    @click="handleDelete(item.id)"
                  >
                    <i class="far fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল: কার্ড -->
      <div class="space-y-3 md:hidden">
        <div v-for="item in academicActivitiesList" :key="item.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <h2 class="text-base font-bold text-ink-900">{{ item.title }}</h2>
              <p v-if="item.category" class="mt-0.5 text-xs font-semibold text-ink-600">{{ item.category }}</p>
            </div>
            <div class="shrink-0 text-center">
              <MyActivityStatusBadge :status="item.status" />
              <button
                type="button"
                class="mt-1 block w-full text-xs font-bold text-brand-700 hover:underline"
                @click="openStatusModal(item.id, item.status)"
              >
                Update
              </button>
            </div>
          </div>
          <div v-if="item.images?.length" class="text-sm"><MyActivityMediaCells :item="item" part="images" /></div>
          <div v-if="item.videos?.length" class="text-sm"><MyActivityMediaCells :item="item" part="videos" /></div>
          <div class="flex gap-2 border-t border-ink-100 pt-3">
            <NuxtLink :to="`/academic-activities/${item.id}`" class="ui-btn-outline flex-1">
              <i class="far fa-eye"></i> View
            </NuxtLink>
            <NuxtLink :to="`/settings/academic-activity/${item.id}/edit`" class="ui-btn-outline flex-1">
              <i class="far fa-edit"></i> Edit
            </NuxtLink>
            <button
              type="button"
              aria-label="Delete"
              class="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"
              @click="handleDelete(item.id)"
            >
              <i class="far fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- স্ট্যাটাস আপডেট মডাল -->
    <OverlyModal v-if="showStatusModal" @click.self="showStatusModal = false">
      <div class="p-6">
        <h3 class="mb-4 text-center text-lg font-extrabold text-ink-900">Update Activity Status</h3>
        <div class="mx-auto mb-6 max-w-xs space-y-2">
          <label
            v-for="status in statusOptions"
            :key="status"
            :for="`status-${status}`"
            class="flex items-center gap-3 rounded-xl border border-ink-100 px-4 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-brand-300"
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
