<script setup lang="ts">
// লজিক আগের articles/index.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const articleStore = useArticleStore();

await useAsyncData("all-articles", async () => {
  const result = await articleStore.fetchAllArticles();
  return result ?? [];
});

const { articles, loading } = storeToRefs(articleStore);

const fileInput = ref<HTMLInputElement | null>(null);
const selectedArticleId = ref<number | null>(null);
const selectedFileName = ref<string | null>(null);

const processing = ref(false);
const selectedArticle = ref<any>(null);

const { $swal } = useNuxtApp();
const showStatusModal = ref(false);

const triggerFileInput = (articleId: number) => {
  selectedArticleId.value = articleId;
  fileInput.value?.click();
};

const handleFileChange = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const file = target.files[0];
    selectedFileName.value = file.name;

    try {
      if (selectedArticleId.value !== null) {
        await articleStore.uploadArticleFile(selectedArticleId.value, file);
        toast.success("File uploaded successfully!");
        await articleStore.fetchAllArticles();
      }
    } catch (error) {
      toast.error("File upload failed!");
    } finally {
      target.value = "";
      selectedFileName.value = null;
    }
  }
};

const handleDelete = async (articleId: number) => {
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
      await articleStore.deleteArticle(articleId);
      await articleStore.fetchAllArticles();
      $swal.fire("Deleted!", "Article has been deleted.", "success");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      $swal.fire("Error", "Failed to delete article.", "error");
    }
  }
};

const openStatusModal = (article: any) => {
  selectedArticle.value = article;
  showStatusModal.value = true;
};

const handleStatusUpdate = async (payload: { status: string; note: string }) => {
  if (!selectedArticle.value) return;

  processing.value = true;
  try {
    await articleStore.updateStatus(selectedArticle.value.id, payload.status, payload.note);
    showStatusModal.value = false;

    $swal.fire("Success", "Status updated successfully", "success");

    setTimeout(() => {
      window.location.reload();
    }, 1000);
  } catch (err) {
    $swal.fire("Error", "Failed to update status", "error");
  } finally {
    processing.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="All Articles"
      subtitle="Articles submitted by members"
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Articles' }]"
    >
      <BackButton />
    </UiPanelHead>

    <input ref="fileInput" type="file" accept=".pdf, .docx, .doc" class="hidden" @change="handleFileChange" />

    <LoaderCommon v-if="loading && !articles.length" />
    <UiEmpty v-else-if="!articles.length" icon="fa-newspaper" message="No articles found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Author</th>
              <th class="px-4 py-3">Created At</th>
              <th class="px-4 py-3">Attachment</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(article, index) in articles" :key="article.id" class="border-t border-ink-100 align-top hover:bg-ink-50">
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="max-w-xs px-4 py-3">
                <span class="line-clamp-1 font-semibold text-ink-900">{{ article.title }}</span>
              </td>
              <td class="px-4 py-3">{{ article.user.name }}</td>
              <td class="whitespace-nowrap px-4 py-3">
                {{ new Date(article.created_at).toLocaleDateString("en-GB") }}
              </td>
              <!-- Attachment Column -->
              <td class="px-4 py-3">
                <div v-if="article.file" class="flex flex-col items-start gap-1.5">
                  <a :href="article.file" target="_blank" rel="noopener" class="font-semibold text-brand-700 hover:underline">
                    View File
                  </a>
                  <button type="button" class="text-xs font-bold text-ink-700 hover:text-brand-700" @click="triggerFileInput(article.id)">
                    Replace
                  </button>
                </div>
                <div v-else class="flex flex-col items-start gap-1.5">
                  <p class="text-ink-500">No Attachment</p>
                  <button type="button" class="text-xs font-bold text-ink-700 hover:text-brand-700" @click="triggerFileInput(article.id)">
                    <i class="far fa-paperclip"></i> Upload
                  </button>
                  <!-- Selected File Name Display -->
                  <span v-if="selectedFileName" class="text-xs text-ink-500">{{ selectedFileName }}</span>
                </div>
              </td>
              <td class="px-4 py-3">
                <ArticleStatusBadge :status="article.status" />
                <br />
                <button type="button" class="mt-1 text-xs font-bold text-brand-700 hover:underline" @click="openStatusModal(article)">
                  Update
                </button>
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-center gap-2">
                  <NuxtLink
                    :to="`/articles/${article.id}/show`"
                    aria-label="View"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <button
                    type="button"
                    aria-label="Delete"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"
                    @click="handleDelete(article.id)"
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
        <div v-for="article in articles" :key="article.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <h2 class="min-w-0 break-words text-base font-bold text-ink-900">{{ article.title }}</h2>
            <ArticleStatusBadge :status="article.status" class="shrink-0" />
          </div>
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Author</div>
              <div class="break-words font-semibold text-ink-900">{{ article.user.name }}</div>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Created At</div>
              <div class="font-semibold text-ink-900">{{ new Date(article.created_at).toLocaleDateString("en-GB") }}</div>
            </div>
            <div class="col-span-2 rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Attachment</div>
              <div class="flex flex-wrap items-center gap-3">
                <a v-if="article.file" :href="article.file" target="_blank" rel="noopener" class="font-semibold text-brand-700 hover:underline">
                  View File
                </a>
                <span v-else class="text-ink-500">No Attachment</span>
                <button type="button" class="text-xs font-bold text-ink-700 hover:text-brand-700" @click="triggerFileInput(article.id)">
                  <i class="far fa-paperclip"></i> {{ article.file ? "Replace" : "Upload" }}
                </button>
              </div>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-outline px-4 py-2 text-xs" @click="openStatusModal(article)">
              <i class="far fa-badge-check"></i> Update Status
            </button>
            <NuxtLink :to="`/articles/${article.id}/show`" class="ui-btn-outline px-4 py-2 text-xs">
              <i class="far fa-eye"></i> View
            </NuxtLink>
            <button type="button" class="ui-btn-outline px-4 py-2 text-xs text-red-600" @click="handleDelete(article.id)">
              <i class="far fa-trash"></i> Delete
            </button>
          </div>
        </div>
      </div>
    </template>

    <AdminArticleStatusModal
      :show="showStatusModal"
      :article="selectedArticle"
      :processing="processing"
      @close="showStatusModal = false"
      @submit="handleStatusUpdate"
    />
  </div>
</template>
