<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const articleStore = useArticleStore();

// Async Data Fetch (ডেটা store-এ থাকে; টেমপ্লেট সরাসরি store পড়ে যাতে রিফ্রেশের পর আপডেট হয়)
const { data } = await useAsyncData("my-articles", async () => {
  const result = await articleStore.fetchMyArticles();
  return result ?? [];
});

// Set Articles if Data Exists
if (Array.isArray(data)) {
  articleStore.articles = data;
}

// File Input Reference
const fileInput = ref<HTMLInputElement | null>(null);
const selectedArticleId = ref<number | null>(null);
const selectedFileName = ref<string | null>(null);

// Trigger File Input
const triggerFileInput = (articleId: number) => {
  selectedArticleId.value = articleId;
  fileInput.value?.click();
};

// Handle File Change
const handleFileChange = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const file = target.files[0];
    selectedFileName.value = file.name; // Display File Name

    try {
      if (selectedArticleId.value !== null) {
        await articleStore.uploadArticleFile(selectedArticleId.value, file);
        alert("File uploaded successfully!");
        await articleStore.fetchMyArticles(); // Refresh List
      }
    } catch (error) {
      alert("File upload failed!");
    } finally {
      // Clear the input value
      target.value = "";
      selectedFileName.value = null;
    }
  }
};

const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB");
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead title="My Articles" :crumbs="[{ label: 'Dashboard', to: '/dashboard' }, { label: 'My Articles' }]">
      <NuxtLink to="/my-articles/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add New Article
      </NuxtLink>
    </UiPanelHead>

    <input ref="fileInput" type="file" accept=".pdf, .docx, .doc" class="hidden" @change="handleFileChange" />

    <LoaderCommon v-if="articleStore.loading" />

    <UiEmpty v-else-if="articleStore.error" tone="error" :message="articleStore.error" />

    <UiEmpty v-else-if="!articleStore.articles.length" icon="fa-newspaper" message="No articles found" />

    <template v-else>
      <!-- Desktop: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Tags</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Created At</th>
              <th class="px-4 py-3">Attachment</th>
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(article, index) in articleStore.articles"
              :key="article.id"
              class="border-t border-ink-100 align-top hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="max-w-xs px-4 py-3 font-semibold text-ink-900">{{ article.title }}</td>
              <td class="px-4 py-3">
                <div class="flex flex-wrap gap-1">
                  <span
                    v-for="(tag, idx) in article.tags"
                    :key="idx"
                    class="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700"
                    >{{ tag }}</span
                  >
                </div>
              </td>
              <td class="px-4 py-3"><MyArticleStatusBadge :status="article.status" /></td>
              <td class="whitespace-nowrap px-4 py-3 text-ink-700">{{ fmtDate(article.created_at) }}</td>
              <td class="px-4 py-3">
                <MyArticleAttachment
                  :file="article.file"
                  :file-name="selectedFileName"
                  @pick="triggerFileInput(article.id)"
                />
              </td>
              <td class="px-4 py-3">
                <div class="flex gap-2">
                  <NuxtLink
                    :to="`/my-articles/${article.id}/show`"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:border-brand-600 hover:text-brand-600"
                    title="View"
                    aria-label="View"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <NuxtLink
                    :to="`/my-articles/${article.id}/edit`"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:border-brand-600 hover:text-brand-600"
                    title="Edit"
                    aria-label="Edit"
                  >
                    <i class="far fa-edit"></i>
                  </NuxtLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile: কার্ড -->
      <ul class="space-y-3 md:hidden">
        <li v-for="article in articleStore.articles" :key="article.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <p class="min-w-0 break-words font-extrabold text-ink-900">{{ article.title }}</p>
            <MyArticleStatusBadge :status="article.status" class="shrink-0" />
          </div>
          <p class="text-xs text-ink-600">{{ fmtDate(article.created_at) }}</p>
          <div v-if="article.tags?.length" class="flex flex-wrap gap-1">
            <span
              v-for="(tag, idx) in article.tags"
              :key="idx"
              class="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700"
              >{{ tag }}</span
            >
          </div>
          <MyArticleAttachment
            :file="article.file"
            :file-name="selectedFileName"
            @pick="triggerFileInput(article.id)"
          />
          <div class="flex gap-2 border-t border-ink-100 pt-3">
            <NuxtLink :to="`/my-articles/${article.id}/show`" class="ui-btn-outline flex-1 !py-2">
              <i class="far fa-eye"></i> View
            </NuxtLink>
            <NuxtLink :to="`/my-articles/${article.id}/edit`" class="ui-btn-outline flex-1 !py-2">
              <i class="far fa-edit"></i> Edit
            </NuxtLink>
          </div>
        </li>
      </ul>
    </template>
  </div>
</template>
