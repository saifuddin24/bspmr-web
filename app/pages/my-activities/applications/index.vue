<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});
const { $swal } = useNuxtApp();
const applicationsStore = useApplicationsStore();
const { applications, loading } = storeToRefs(applicationsStore);

// Async fetch
await useAsyncData("my-applications", async () => {
  await applicationsStore.fetchMyApplications();
  return applications?.value;
});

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
      await applicationsStore.fetchMyApplications();
      $swal.fire("Deleted!", "Application has been deleted.", "success");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch {
      $swal.fire("Error", "Failed to delete application.", "error");
    }
  }
};

const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB");
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="My Applications"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Applications' },
      ]"
    >
      <BackButton />
      <NuxtLink to="/my-activities/applications/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add New
      </NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="loading" />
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
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(app, index) in applications" :key="app.id" class="border-t border-ink-100 align-top hover:bg-ink-50">
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3 text-ink-700">{{ app?.ec_committee?.post }}</td>
              <td class="px-4 py-3 font-semibold text-ink-900">{{ app.subject }}</td>
              <td class="max-w-xs px-4 py-3">
                <div class="line-clamp-2 break-words text-ink-600" v-html="app.description.substr(0, 100)"></div>
              </td>
              <td class="px-4 py-3"><MyActivityStatusBadge :status="app.status" /></td>
              <td class="whitespace-nowrap px-4 py-3 text-ink-600">{{ fmtDate(app.created_at) }}</td>
              <td class="px-4 py-3">
                <div class="flex gap-2">
                  <NuxtLink
                    :to="`/my-activities/applications/${app.id}/show`"
                    aria-label="View"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <NuxtLink
                    :to="`/my-activities/applications/${app.id}/edit`"
                    aria-label="Edit"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    <i class="far fa-edit"></i>
                  </NuxtLink>
                  <button
                    type="button"
                    aria-label="Delete"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-brand-600 transition-colors hover:border-brand-500 hover:bg-brand-50"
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
            <div class="min-w-0">
              <h2 class="text-base font-bold text-ink-900">{{ app.subject }}</h2>
              <p class="mt-0.5 text-xs font-semibold text-ink-600">
                <template v-if="app?.ec_committee?.post">To: {{ app.ec_committee.post }} · </template>{{ fmtDate(app.created_at) }}
              </p>
            </div>
            <MyActivityStatusBadge :status="app.status" class="shrink-0" />
          </div>
          <div class="line-clamp-2 break-words text-sm text-ink-600" v-html="app.description.substr(0, 100)"></div>
          <div class="flex gap-2 border-t border-ink-100 pt-3">
            <NuxtLink :to="`/my-activities/applications/${app.id}/show`" class="ui-btn-outline flex-1"><i class="far fa-eye"></i> View</NuxtLink>
            <NuxtLink :to="`/my-activities/applications/${app.id}/edit`" class="ui-btn-outline flex-1"><i class="far fa-edit"></i> Edit</NuxtLink>
            <button type="button" aria-label="Delete" class="ui-btn-outline text-brand-600" @click="handleDelete(app.id)">
              <i class="far fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
