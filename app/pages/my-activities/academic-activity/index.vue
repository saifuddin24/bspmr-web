<script setup lang="ts">
const academicActivitiesStore = useAcademicActivitiesStore();

definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const { data } = await useAsyncData("academicActivitiesList", async () => {
  const result = await academicActivitiesStore.fetchMyAcademicActivities();
  return result ?? [];
});

const { academicActivitiesList, loading } = storeToRefs(academicActivitiesStore);

if (Array.isArray(data)) {
  academicActivitiesStore.academicActivitiesList = data;
}
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Academic Activities"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Academic Activity' },
      ]"
    >
      <BackButton />
      <NuxtLink to="/my-activities/academic-activity/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add New
      </NuxtLink>
    </UiPanelHead>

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
              <th class="px-4 py-3">Status</th>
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
              <td class="px-4 py-3"><MyActivityStatusBadge :status="item.status" /></td>
              <td class="px-4 py-3">
                <div class="flex justify-center gap-2">
                  <NuxtLink
                    :to="`/academic-activities/${item.id}`"
                    aria-label="View"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <NuxtLink
                    :to="`/my-activities/academic-activity/${item.id}/edit`"
                    aria-label="Edit"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    <i class="far fa-edit"></i>
                  </NuxtLink>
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
            <MyActivityStatusBadge :status="item.status" class="shrink-0" />
          </div>
          <div v-if="item.images?.length" class="text-sm"><MyActivityMediaCells :item="item" part="images" /></div>
          <div v-if="item.videos?.length" class="text-sm"><MyActivityMediaCells :item="item" part="videos" /></div>
          <div class="flex gap-2 border-t border-ink-100 pt-3">
            <NuxtLink :to="`/academic-activities/${item.id}`" class="ui-btn-outline flex-1"><i class="far fa-eye"></i> View</NuxtLink>
            <NuxtLink :to="`/my-activities/academic-activity/${item.id}/edit`" class="ui-btn-outline flex-1"><i class="far fa-edit"></i> Edit</NuxtLink>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
