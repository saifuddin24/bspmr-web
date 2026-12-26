<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const publicationStore = usePublicationStore();
const { $swal } = useNuxtApp();

const { data } = await useAsyncData("publicationList", async () => {
  const result = await publicationStore.fetchAllPublications();
  return result ?? [];
});

const { publicationList, loading } = storeToRefs(publicationStore);

if (Array.isArray(data)) {
  publicationStore.publicationList = data;
}

const handleDelete = async (id: number) => {
  const confirm = await $swal.fire({
    title: "Are you sure?",
    text: "This will permanently delete the publication.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  if (confirm.isConfirmed) {
    try {
      await publicationStore.deletePublication(id);
      await publicationStore.fetchAllPublications();
      $swal.fire("Deleted!", "Publication has been deleted.", "success");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      $swal.fire("Error", "Failed to delete publication.", "error");
    }
  }
};

const statusTone = (status?: string) =>
  status === "Active"
    ? "bg-green-50 text-green-700"
    : status === "Inactive"
      ? "bg-red-50 text-red-700"
      : "bg-ink-50 text-ink-600";
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="Publication List"
      subtitle="Manage publications, files and orders."
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Settings', to: '/settings' }, { label: 'Publications' }]"
    >
      <BackButton />
      <NuxtLink to="/settings/publications/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add Publication
      </NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!publicationList.length" icon="fa-book" message="No publications found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto lg:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Thumbnail</th>
              <th class="px-4 py-3">Description</th>
              <th class="px-4 py-3">Price</th>
              <th class="px-4 py-3">Files</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in publicationList"
              :key="item.id"
              class="border-t border-ink-100 align-middle hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="max-w-[14rem] px-4 py-3">
                <span class="line-clamp-2 font-semibold text-ink-900">{{ item.title }}</span>
              </td>
              <td class="px-4 py-3">
                <img
                  v-if="item.thumbnail"
                  :src="item.thumbnail"
                  alt="thumbnail"
                  class="size-12 rounded-lg border border-ink-100 object-cover"
                />
                <span v-else class="text-ink-500">N/A</span>
              </td>
              <td class="max-w-[16rem] px-4 py-3">
                <span class="line-clamp-2 text-ink-700">{{ item.description || "N/A" }}</span>
              </td>
              <td class="whitespace-nowrap px-4 py-3 font-semibold text-ink-900">{{ item.price }}</td>
              <td class="px-4 py-3">
                <ul v-if="item.contents?.length" class="space-y-1">
                  <li v-for="(file, i) in item.contents" :key="i">
                    <a
                      :href="file"
                      target="_blank"
                      class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
                    >File {{ i + 1 }}</a>
                  </li>
                </ul>
                <span v-else class="text-ink-500">N/A</span>
              </td>
              <td class="px-4 py-3">
                <span :class="['inline-block rounded-full px-2.5 py-1 text-xs font-bold', statusTone(item.status)]">
                  {{ item.status || "N/A" }}
                </span>
              </td>
              <td class="px-4 py-3">
                <div class="flex items-center justify-center gap-2">
                  <AdminContentIconBtn :to="`/publications/${item.id}`" icon="fa-eye" label="View" />
                  <AdminContentIconBtn :to="`/settings/publications/${item.id}/edit`" icon="fa-edit" label="Edit" />
                  <AdminContentIconBtn icon="fa-trash" label="Delete" danger @click="handleDelete(item.id)" />
                  <NuxtLink
                    :to="`/settings/publications/${item.id}/orders`"
                    class="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink-200 px-3 text-xs font-bold text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700"
                    title="Publication Orders"
                  >
                    <i class="far fa-user-plus"></i>
                    <span>({{ item.orders_count }})</span>
                  </NuxtLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- ছোট স্ক্রিন: কার্ড -->
      <div class="space-y-3 lg:hidden">
        <div v-for="item in publicationList" :key="item.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start gap-3">
            <img
              v-if="item.thumbnail"
              :src="item.thumbnail"
              alt="thumbnail"
              class="size-16 shrink-0 rounded-xl border border-ink-100 object-cover"
            />
            <div class="min-w-0 flex-1">
              <div class="flex items-start justify-between gap-2">
                <h2 class="min-w-0 text-base font-bold text-ink-900">{{ item.title }}</h2>
                <span :class="['shrink-0 rounded-full px-2.5 py-1 text-xs font-bold', statusTone(item.status)]">
                  {{ item.status || "N/A" }}
                </span>
              </div>
              <p class="mt-1 text-sm font-semibold text-ink-900">Price: {{ item.price }}</p>
            </div>
          </div>
          <p v-if="item.description" class="line-clamp-2 text-sm text-ink-700">{{ item.description }}</p>
          <div v-if="item.contents?.length" class="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <a
              v-for="(file, i) in item.contents"
              :key="i"
              :href="file"
              target="_blank"
              class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2"
            >File {{ i + 1 }}</a>
          </div>
          <div class="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3">
            <NuxtLink :to="`/settings/publications/${item.id}/orders`" class="ui-btn-outline px-4 py-2 text-xs">
              <i class="far fa-user-plus"></i> Orders ({{ item.orders_count }})
            </NuxtLink>
            <div class="ml-auto flex gap-2">
              <AdminContentIconBtn :to="`/publications/${item.id}`" icon="fa-eye" label="View" />
              <AdminContentIconBtn :to="`/settings/publications/${item.id}/edit`" icon="fa-edit" label="Edit" />
              <AdminContentIconBtn icon="fa-trash" label="Delete" danger @click="handleDelete(item.id)" />
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
