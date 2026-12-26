<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const router = useRouter();
const articleStore = useArticleStore();

const title = ref<string>("");
const description = ref<string>("");
const tags = ref<string>("");
const file = ref<File | null>(null);
const filePreview = ref<string | null>(null);

const errors = ref<any>(null);
const loading = ref<boolean>(false);

// Fetch article data when component mounts
onMounted(async () => {
  try {
    loading.value = true;
    await articleStore.fetchArticle(Number(route.params.id));

    if (articleStore.article) {
      title.value = articleStore.article.title;
      description.value = articleStore.article.description;
      tags.value = articleStore.article.tags?.join(", ") || "";
      filePreview.value = articleStore.article.file || null;
    }
  } catch (err) {
    console.error("Failed to fetch article:", err);
  } finally {
    loading.value = false;
  }
});

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    file.value = target.files[0];

    // Create preview for images
    if (file.value.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        filePreview.value = e.target?.result as string;
      };
      reader.readAsDataURL(file.value);
    } else {
      filePreview.value = null;
    }
  }
};

const updateArticle = async () => {
  errors.value = null;
  loading.value = true;

  try {
    const tagArray = tags.value.split(",").map((tag) => tag.trim());
    const articleId = Number(route.params.id);

    // First update the article details
    await articleStore.updateArticle(articleId, {
      title: title.value,
      description: description.value,
      tags: tagArray,
    });

    // Then upload file if selected
    if (file.value) {
      await articleStore.uploadArticleFile(articleId, file.value);
    }

    // Redirect to article detail or list page
    await router.push(`/my-articles/${articleId}/show`);
  } catch (err: any) {
    errors.value = err.response?.data?.errors ?? "Failed to update article.";
    console.error("Update error:", err);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-4xl space-y-6">
    <UiPanelHead
      title="Edit Article"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Articles', to: '/my-articles' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <div class="ui-card space-y-5 p-5 md:p-8">
      <div>
        <label for="title" class="ui-label">Title</label>
        <input
          id="title"
          v-model="title"
          type="text"
          class="ui-input"
          placeholder="Enter article title"
          :disabled="loading"
        />
        <p v-if="errors?.title" class="mt-1.5 text-sm text-red-600">{{ errors.title[0] }}</p>
      </div>

      <div>
        <label for="description" class="ui-label">Description</label>
        <textarea
          id="description"
          v-model="description"
          class="ui-input"
          placeholder="Enter article description"
          rows="5"
          :disabled="loading"
        ></textarea>
        <p v-if="errors?.description" class="mt-1.5 text-sm text-red-600">{{ errors.description[0] }}</p>
      </div>

      <div>
        <label for="tags" class="ui-label">Tags (comma separated)</label>
        <input
          id="tags"
          v-model="tags"
          type="text"
          class="ui-input"
          placeholder="e.g. Medicine, Rehab, Exercise"
          :disabled="loading"
        />
        <p v-if="errors?.tags" class="mt-1.5 text-sm text-red-600">{{ errors.tags[0] }}</p>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <div>
          <p class="ui-label">Current Attachment</p>
          <div v-if="articleStore?.article?.file" class="flex items-center gap-4">
            <span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600">
              <i class="far fa-file-alt"></i>
            </span>
            <div>
              <a
                :href="articleStore?.article?.file"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:underline"
              >
                Download File <i class="far fa-external-link-alt text-xs"></i>
              </a>
              <p class="mt-0.5 text-xs text-ink-600">Click to view/download</p>
            </div>
          </div>
          <p v-else class="text-sm font-semibold text-red-600">Attachment not found</p>
        </div>
        <div>
          <label for="file" class="ui-label">
            Upload Attachment <span class="text-xs font-normal text-ink-600">(Max Size: 10 mb)</span>
          </label>
          <input
            id="file"
            type="file"
            class="ui-input file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-bold file:text-brand-700"
            :disabled="loading"
            @change="handleFileChange"
          />
        </div>
      </div>

      <div class="flex justify-end pt-2">
        <button class="ui-btn-primary" :disabled="loading" @click="updateArticle">
          <span v-if="loading">Updating...</span>
          <span v-else>Update Article</span>
        </button>
      </div>

      <div v-if="errors && typeof errors === 'string'" class="text-center text-sm text-red-600">
        {{ errors }}
      </div>
    </div>
  </div>
</template>
