<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});
const route = useRoute();
const { $apiClient } = useNuxtApp();
// `/settings/journals/add` ও `/settings/journals/:id` একই পেজ
const isNew = route.params.id === "add";
const {
  data: issue,
  error,
  status,
  refresh,
} = await useAsyncData(`admin-journal-${route.params.id}`, async () =>
  isNew ? {} : (await $apiClient.get(`/admin/journals/${route.params.id}`)).data,
);
</script>

<template>
  <div class="mx-auto w-full min-w-0 max-w-6xl space-y-6">
    <UiPanelHead
      :title="isNew ? 'Add Journal Issue' : 'Edit Journal Issue'"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Journal Issues', to: '/settings/journals' },
        { label: isNew ? 'Add' : 'Edit' },
      ]"
    >
      <NuxtLink to="/settings/journals" class="ui-btn-outline">All Issues</NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="status === 'pending'" />
    <UiEmpty v-else-if="error" tone="error" icon="fa-exclamation-triangle" message="Unable to load issue.">
      <button type="button" class="ui-btn-outline" @click="refresh()">Retry</button>
    </UiEmpty>
    <AdminSettingJournalForm v-else :issue="issue" />
  </div>
</template>
