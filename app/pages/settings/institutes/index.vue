<script setup lang="ts">
const instituteStore = useInstituteStore();
const route = useRoute();
const router = useRouter();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

await useAsyncData("institutes", async () => {
  const result = await instituteStore.fetchInstitutes();
  return result ?? [];
});

const search = ref<string>(route.query.search?.toString() || "");
const searchStatus = ref<string>(route.query.status?.toString() || "");

const onSearchInput = async (val: string) => {
  const query = { ...route.query, search: val || undefined };
  router.replace({ path: route.path, query });

  await instituteStore.fetchInstitutes({
    search: search.value,
    status: searchStatus.value,
  });
};

const onStatusChange = async () => {
  const query = { ...route.query, status: searchStatus.value || undefined };
  router.replace({ path: route.path, query });
  await instituteStore.fetchInstitutes({
    search: search.value,
    status: searchStatus.value,
  });
};

const { institutes, loading } = storeToRefs(instituteStore);

const { $swal } = useNuxtApp();

const handleDelete = async (instituteId: number) => {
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
      await instituteStore.deleteInstitute(instituteId);
      await instituteStore.fetchInstitutes();
      $swal.fire("Deleted!", "Institute has been deleted.", "success");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      $swal.fire("Error", "Failed to delete institute.", "error");
    }
  }
};

const iconBtn =
  "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700";
const delBtn =
  "flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50";
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Institute List"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Institutes' },
      ]"
    >
      <BackButton />
      <NuxtLink to="/settings/institutes/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add Institute
      </NuxtLink>
    </UiPanelHead>

    <div class="ui-card flex flex-col gap-3 p-4 md:flex-row md:items-center">
      <div class="min-w-0 flex-1">
        <UiSearch v-model="search" :min-length="3" placeholder="Search by name" @search="onSearchInput" />
      </div>
      <select v-model="searchStatus" class="ui-input md:w-52" aria-label="Status" @change="onStatusChange">
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>
    </div>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!institutes.length" icon="fa-hospital" message="No institutes found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Name</th>
              <th class="px-4 py-3">Type</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(institute, index) in institutes" :key="institute.id" class="border-t border-ink-100 hover:bg-ink-50">
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3 font-semibold text-ink-900">{{ institute.name }}</td>
              <td class="px-4 py-3 text-ink-700">{{ institute.type }}</td>
              <td class="px-4 py-3"><AdminSettingStatusBadge :status="institute.status" /></td>
              <td class="px-4 py-3">
                <div class="flex justify-center gap-2">
                  <NuxtLink :to="`/settings/institutes/${institute.id}`" aria-label="Edit" :class="iconBtn">
                    <i class="far fa-edit"></i>
                  </NuxtLink>
                  <button type="button" aria-label="Delete" :class="delBtn" @click="handleDelete(institute.id)">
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
        <div v-for="institute in institutes" :key="institute.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <h2 class="text-base font-bold text-ink-900">{{ institute.name }}</h2>
              <p v-if="institute.type" class="mt-0.5 text-xs font-semibold text-ink-600">{{ institute.type }}</p>
            </div>
            <AdminSettingStatusBadge :status="institute.status" class="shrink-0" />
          </div>
          <div class="flex gap-2 border-t border-ink-100 pt-3">
            <NuxtLink :to="`/settings/institutes/${institute.id}`" class="ui-btn-outline flex-1">
              <i class="far fa-edit"></i> Edit
            </NuxtLink>
            <button type="button" aria-label="Delete" :class="[delBtn, 'size-11']" @click="handleDelete(institute.id)">
              <i class="far fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
