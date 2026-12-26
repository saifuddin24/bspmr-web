<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});
const { $apiClient } = useNuxtApp();
const auth = useAuthStore();
const {
  data: issues,
  status,
  error,
  refresh,
} = await useAsyncData("admin-journals", async () => (await $apiClient.get("/admin/journals")).data);
const deleting = ref<number | null>(null);
const actionError = ref("");
const success = ref(useRoute().query.saved === "1" ? "Journal issue saved successfully." : "");
async function remove(issue: any) {
  if (!window.confirm(`Delete ${issue.title} and all its articles and files?`)) return;
  deleting.value = issue.id;
  actionError.value = "";
  success.value = "";
  try {
    await $apiClient.delete(`/admin/journals/${issue.id}`);
    success.value = "Issue deleted.";
    await refresh();
  } catch {
    actionError.value = "Unable to delete the issue.";
  } finally {
    deleting.value = null;
  }
}

const linkBtn =
  "inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-bold text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700";
const delBtn =
  "inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50";
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Journal Issues"
      subtitle="Pin a published issue to display it as Current Issue. When no issue is pinned, the Current Issue section is hidden."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Journal Issues' },
      ]"
    >
      <BackButton />
      <NuxtLink to="/settings/journals/add" class="ui-btn-primary"><i class="far fa-plus"></i> Add Issue</NuxtLink>
    </UiPanelHead>

    <p v-if="success" role="status" class="rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
      {{ success }}
    </p>
    <p v-if="actionError" role="alert" class="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
      {{ actionError }}
    </p>

    <LoaderCommon v-if="status === 'pending'" />
    <UiEmpty v-else-if="error" tone="error" icon="fa-exclamation-triangle" message="Unable to load issues.">
      <button type="button" class="ui-btn-outline" @click="refresh()">Retry</button>
    </UiEmpty>
    <UiEmpty v-else-if="!issues?.length" icon="fa-book-open" message="No journal issues yet." />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">Issue</th>
              <th class="px-4 py-3">Period</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Articles</th>
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="issue in issues" :key="issue.id" class="border-t border-ink-100 hover:bg-ink-50">
              <td class="px-4 py-3 font-semibold text-ink-900">
                {{ issue.title }}
                <span v-if="issue.is_current" class="ml-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">
                  <i class="far fa-thumbtack"></i> Pinned
                </span>
              </td>
              <td class="px-4 py-3 text-ink-700">{{ issue.period }} {{ issue.year }}</td>
              <td class="px-4 py-3"><AdminSettingStatusBadge :status="issue.status" /></td>
              <td class="px-4 py-3 text-ink-700">{{ issue.articles_count }}</td>
              <td class="px-4 py-3">
                <div class="flex flex-wrap gap-2">
                  <NuxtLink :to="`/settings/journals/${issue.id}`" :class="linkBtn"><i class="far fa-edit"></i> Edit</NuxtLink>
                  <NuxtLink v-if="issue.status === 'Published'" :to="`/journal/${issue.slug}`" :class="linkBtn">
                    <i class="far fa-eye"></i> View
                  </NuxtLink>
                  <button
                    v-if="auth.user?.role === 'Super Admin'"
                    type="button"
                    :disabled="deleting !== null"
                    :class="delBtn"
                    @click="remove(issue)"
                  >
                    <i class="far fa-trash"></i> {{ deleting === issue.id ? "Deleting…" : "Delete" }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল: কার্ড -->
      <div class="space-y-3 md:hidden">
        <div v-for="issue in issues" :key="issue.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <h2 class="text-base font-bold text-ink-900">{{ issue.title }}</h2>
              <p class="mt-0.5 text-xs font-semibold text-ink-600">
                {{ issue.period }} {{ issue.year }} · {{ issue.articles_count }} articles
              </p>
              <p v-if="issue.is_current" class="mt-1 text-xs font-bold text-brand-700"><i class="far fa-thumbtack"></i> Pinned</p>
            </div>
            <AdminSettingStatusBadge :status="issue.status" class="shrink-0" />
          </div>
          <div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3">
            <NuxtLink :to="`/settings/journals/${issue.id}`" :class="linkBtn"><i class="far fa-edit"></i> Edit</NuxtLink>
            <NuxtLink v-if="issue.status === 'Published'" :to="`/journal/${issue.slug}`" :class="linkBtn">
              <i class="far fa-eye"></i> View
            </NuxtLink>
            <button
              v-if="auth.user?.role === 'Super Admin'"
              type="button"
              :disabled="deleting !== null"
              :class="delBtn"
              @click="remove(issue)"
            >
              <i class="far fa-trash"></i> {{ deleting === issue.id ? "Deleting…" : "Delete" }}
            </button>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
