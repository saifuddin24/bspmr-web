<script setup lang="ts">
// লজিক আগের applications/index.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
});

const { $swal } = useNuxtApp();
const applicationsStore = useApplicationsStore();
const { applications, loading } = storeToRefs(applicationsStore);

// Async fetch
await useAsyncData("my-applications", async () => {
  await applicationsStore.fetchAllApplications();
  return applications?.value;
});

// -------------------- STATUS UPDATE --------------------
const showStatusModal = ref(false);
const selectedApplication = ref<any>(null);

const openStatusModal = (app: any) => {
  selectedApplication.value = app;
  showStatusModal.value = true;
};

const handleStatusSubmit = async (status: "Pending" | "Approved" | "Rejected") => {
  if (!selectedApplication.value) return;
  try {
    await applicationsStore.updateApplicationStatus(selectedApplication.value.id, status);
    showStatusModal.value = false;
    toast.success(`Status updated to ${status}`);
    await applicationsStore.fetchAllApplications();
  } catch {
    toast.error("Failed to update status");
  }
};

// -------------------- DELETE --------------------
const handleDelete = async (applicationId: number) => {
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
      await applicationsStore.deleteApplication(applicationId);
      await applicationsStore.fetchAllApplications();
      $swal.fire("Deleted!", "Application has been deleted.", "success");
    } catch {
      $swal.fire("Error", "Failed to delete application.", "error");
    }
  }
};

const statusClass = (status: string) =>
  status === "Approved"
    ? "bg-green-50 text-green-700"
    : status === "Rejected"
      ? "bg-red-50 text-red-700"
      : status === "Pending"
        ? "bg-amber-50 text-amber-700"
        : "bg-ink-100 text-ink-600";
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Manage Applications"
      subtitle="Applications submitted by members"
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Applications' }]"
    >
      <BackButton />
    </UiPanelHead>

    <LoaderCommon v-if="loading && !applications?.length" />
    <UiEmpty v-else-if="!applications?.length" icon="fa-file" message="No applications found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">To</th>
              <th class="px-4 py-3">Subject</th>
              <th class="px-4 py-3">Description</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Created At</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(app, index) in applications" :key="app.id" class="border-t border-ink-100 align-top hover:bg-ink-50">
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3">{{ app?.ec_committee?.post }}</td>
              <td class="max-w-[14rem] break-words px-4 py-3 font-semibold text-ink-900">{{ app.subject }}</td>
              <td class="max-w-xs px-4 py-3">
                <div class="break-words text-ink-700" v-html="app.description.substr(0, 100)"></div>
              </td>
              <td class="px-4 py-3">
                <span class="inline-block rounded-full px-2.5 py-1 text-xs font-bold" :class="statusClass(app.status)">
                  {{ app.status }}
                </span>
                <br />
                <button type="button" class="mt-1 text-xs font-bold text-brand-700 hover:underline" @click="openStatusModal(app)">
                  Update
                </button>
              </td>
              <td class="whitespace-nowrap px-4 py-3">
                {{ new Date(app.created_at).toLocaleDateString("en-GB") }}
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-center gap-2">
                  <NuxtLink
                    :to="`/applications/${app.id}/show`"
                    aria-label="View"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <button
                    type="button"
                    aria-label="Delete"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"
                    @click="handleDelete(app.id)"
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
        <div v-for="app in applications" :key="app.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <h2 class="min-w-0 break-words text-base font-bold text-ink-900">{{ app.subject }}</h2>
            <span class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold" :class="statusClass(app.status)">
              {{ app.status }}
            </span>
          </div>
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">To</div>
              <div class="break-words font-semibold text-ink-900">{{ app?.ec_committee?.post || "-" }}</div>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Created At</div>
              <div class="font-semibold text-ink-900">{{ new Date(app.created_at).toLocaleDateString("en-GB") }}</div>
            </div>
          </div>
          <div class="break-words text-sm text-ink-700" v-html="app.description.substr(0, 100)"></div>
          <div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-outline px-4 py-2 text-xs" @click="openStatusModal(app)">
              <i class="far fa-badge-check"></i> Update Status
            </button>
            <NuxtLink :to="`/applications/${app.id}/show`" class="ui-btn-outline px-4 py-2 text-xs">
              <i class="far fa-eye"></i> View
            </NuxtLink>
            <button type="button" class="ui-btn-outline px-4 py-2 text-xs text-red-600" @click="handleDelete(app.id)">
              <i class="far fa-trash"></i> Delete
            </button>
          </div>
        </div>
      </div>
    </template>

    <AdminApplicationStatusModal
      :show="showStatusModal"
      :application="selectedApplication"
      @close="showStatusModal = false"
      @submit="handleStatusSubmit"
    />
  </div>
</template>
