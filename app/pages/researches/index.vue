<script setup lang="ts">
// লজিক আগের researches/index.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const researchStore = useResearchStore();
const { $swal } = useNuxtApp();

const processing = ref(false);
const selectedResearch = ref<any>(null);
const showStatusModal = ref(false);

const route = useRoute();
const router = useRouter();

const search = ref<string>(route.query.search?.toString() || "");
const searchStatus = ref<string>(route.query.status?.toString() || "");
const searchAuthor = ref<string>(route.query.catergory?.toString() || "");

onMounted(async () => {
  await researchStore.fetchAllResearches();
  await researchStore.fetchAuthors();
});

const handleDelete = async (researchId: number) => {
  const confirm = await $swal.fire({
    title: "Are you sure?",
    text: "This will delete the research permanently!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
  });

  if (confirm.isConfirmed) {
    try {
      await researchStore.deleteResearch(researchId);
      await researchStore.fetchAllResearches();
      $swal.fire("Deleted!", "Research has been deleted.", "success");
    } catch (error) {
      $swal.fire("Error", "Failed to delete research.", "error");
    }
  }
};

const openStatusModal = (research: any) => {
  selectedResearch.value = research;
  showStatusModal.value = true;
};

const handleStatusUpdate = async (status: string) => {
  if (!selectedResearch.value) return;

  processing.value = true;
  try {
    await researchStore.updateStatus(selectedResearch.value.id, status);
    showStatusModal.value = false;
    $swal.fire("Success", "Status updated successfully", "success");
    await researchStore.fetchAllResearches();
  } catch (err) {
    $swal.fire("Error", "Failed to update status", "error");
  } finally {
    processing.value = false;
  }
};

const onSearchInput = async (val: string) => {
  const query = { ...route.query, search: val || undefined };
  router.replace({ path: route.path, query });

  await researchStore.fetchAllResearches({
    search: search.value,
    status: searchStatus.value,
    author: searchAuthor.value,
  });
};

watch(search, (newVal) => {
  onSearchInput(newVal);
});

const onStatusChange = async () => {
  const query = { ...route.query, status: searchStatus.value || undefined };
  router.replace({ path: route.path, query });
  researchStore.fetchAllResearches({
    search: search.value,
    status: searchStatus.value,
    author: searchAuthor.value,
  });
};

const onAuthorChange = async () => {
  const query = { ...route.query, author: searchAuthor.value || undefined };
  router.replace({ path: route.path, query });
  researchStore.fetchAllResearches({
    search: search.value,
    status: searchStatus.value,
    author: searchAuthor.value,
  });
};
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="All Researches"
      subtitle="Researches submitted by members"
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Researches' }]"
    >
      <BackButton />
    </UiPanelHead>

    <!-- ফিল্টার -->
    <div class="ui-card grid gap-3 p-4 md:grid-cols-[1fr_13rem_13rem]">
      <UiSearch v-model="search" :min-length="3" placeholder="Search by title" @search="onSearchInput" />
      <select v-model="searchStatus" class="ui-input rounded-full" aria-label="Filter by status" @change="onStatusChange">
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Published">Published</option>
        <option value="Rejected">Rejected</option>
      </select>
      <select v-model="searchAuthor" class="ui-input rounded-full" aria-label="Filter by author" @change="onAuthorChange">
        <option value="">All Author</option>
        <option v-for="author in researchStore.researchAuthors" :key="author.id" :value="author.id">
          {{ author.name }}
        </option>
      </select>
    </div>

    <LoaderCommon v-if="researchStore.loading && !researchStore.researches.length" />
    <UiEmpty v-else-if="!researchStore.researches.length" icon="fa-newspaper" message="No researches found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Author</th>
              <th class="px-4 py-3">Created</th>
              <th class="px-4 py-3">Attachment</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(research, index) in researchStore.researches"
              :key="research.id"
              class="border-t border-ink-100 align-top hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="max-w-xs px-4 py-3">
                <span class="line-clamp-1 font-semibold text-ink-900">{{ research.title }}</span>
              </td>
              <td class="px-4 py-3">
                <NuxtLink
                  :to="`/print/member-list/${research.member?.id}`"
                  class="font-semibold text-brand-700 hover:underline"
                >
                  {{ research.member?.user?.name || "Unknown" }}
                </NuxtLink>
              </td>
              <td class="whitespace-nowrap px-4 py-3">
                {{ new Date(research.created_at).toLocaleDateString("en-GB") }}
              </td>
              <td class="px-4 py-3">
                <a
                  v-if="research.file"
                  :href="research.file"
                  target="_blank"
                  rel="noopener"
                  class="font-semibold text-brand-700 hover:underline"
                >
                  View File
                </a>
                <span v-else class="text-ink-500">No File</span>
              </td>
              <td class="px-4 py-3">
                <ResearchStatusBadge :status="research.status" />
                <br />
                <button type="button" class="mt-1 text-xs font-bold text-brand-700 hover:underline" @click="openStatusModal(research)">
                  Update
                </button>
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-center gap-2">
                  <NuxtLink
                    :to="`/researches/${research.id}/show`"
                    aria-label="View"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <button
                    type="button"
                    aria-label="Delete"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"
                    @click="handleDelete(research.id)"
                  >
                    <i class="far fa-trash-alt"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল: কার্ড -->
      <div class="space-y-3 md:hidden">
        <div v-for="research in researchStore.researches" :key="research.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <h2 class="min-w-0 break-words text-base font-bold text-ink-900">{{ research.title }}</h2>
            <ResearchStatusBadge :status="research.status" class="shrink-0" />
          </div>
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Author</div>
              <NuxtLink
                :to="`/print/member-list/${research.member?.id}`"
                class="break-words font-semibold text-brand-700 hover:underline"
              >
                {{ research.member?.user?.name || "Unknown" }}
              </NuxtLink>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Created</div>
              <div class="font-semibold text-ink-900">{{ new Date(research.created_at).toLocaleDateString("en-GB") }}</div>
            </div>
            <div class="col-span-2 rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Attachment</div>
              <a
                v-if="research.file"
                :href="research.file"
                target="_blank"
                rel="noopener"
                class="font-semibold text-brand-700 hover:underline"
              >
                View File
              </a>
              <span v-else class="text-ink-500">No File</span>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-outline px-4 py-2 text-xs" @click="openStatusModal(research)">
              <i class="far fa-badge-check"></i> Update Status
            </button>
            <NuxtLink :to="`/researches/${research.id}/show`" class="ui-btn-outline px-4 py-2 text-xs">
              <i class="far fa-eye"></i> View
            </NuxtLink>
            <button type="button" class="ui-btn-outline px-4 py-2 text-xs text-red-600" @click="handleDelete(research.id)">
              <i class="far fa-trash-alt"></i> Delete
            </button>
          </div>
        </div>
      </div>
    </template>

    <AdminResearchStatusModal
      :show="showStatusModal"
      :research="selectedResearch"
      :processing="processing"
      @close="showStatusModal = false"
      @submit="handleStatusUpdate"
    />
  </div>
</template>
