<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});
const route = useRoute();
const router = useRouter();
const researchStore = useResearchStore();

const title = ref("");
const description = ref("");
const tags = ref("");
const category = ref("");
const file = ref<File | null>(null);
const filePreview = ref<string | null>(null);
const where_publish = ref("");
const published_at = ref("");
const reference_link = ref("");

const errors = ref<any>(null);
const loading = ref(false);

const categoryList = ref<string[]>([]);

const getResearchCategories = async () => {
  try {
    const result = await researchStore.fetchResearchCategories();
    categoryList.value = result || [];
  } catch (err) {
    console.error("Failed to fetch categories:", err);
  }
};

onMounted(async () => {
  try {
    loading.value = true;
    await researchStore.fetchResearch(Number(route.params.id));
    const r = researchStore.research;
    if (r) {
      title.value = r.title;
      description.value = r.description;
      tags.value = r.tags?.join(", ") || "";
      category.value = r.category || "";
      filePreview.value = r.file || null;
      where_publish.value = r.publish_info?.where_publish || "";
      published_at.value = r.publish_info?.published_at || "";
      reference_link.value = r.publish_info?.reference_link || "";
    }
  } catch (err) {
    console.error("Failed to fetch research:", err);
  } finally {
    loading.value = false;
  }
});

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    file.value = target.files[0];
    filePreview.value = null;
  }
};

const updateResearch = async () => {
  errors.value = null;
  loading.value = true;
  try {
    const tagArray = tags.value.split(",").map((tag) => tag.trim());
    const researchId = Number(route.params.id);
    await researchStore.updateResearch(researchId, {
      title: title.value,
      description: description.value,
      tags: tagArray,
      category: category.value,
      publish_info: {
        where_publish: where_publish.value,
        published_at: published_at.value,
        reference_link: reference_link.value,
      },
      file: file.value,
    });
    await router.push(`/my-activities/researches/${researchId}/show`);
  } catch (err: any) {
    errors.value = err.response?.data?.errors ?? "Failed to update research.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-4xl space-y-6">
    <UiPanelHead
      title="Edit Research"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Researches', to: '/my-activities/researches' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <div class="ui-card space-y-5 p-5 md:p-8">
      <div>
        <label for="e-title" class="ui-label">Title</label>
        <input id="e-title" v-model="title" class="ui-input" type="text" placeholder="Enter title" :disabled="loading" />
        <p v-if="errors?.title" class="mt-1.5 text-sm text-red-600">{{ errors.title[0] }}</p>
      </div>

      <div>
        <label for="e-desc" class="ui-label">Description</label>
        <textarea
          id="e-desc"
          v-model="description"
          class="ui-input"
          rows="5"
          placeholder="Enter description"
          :disabled="loading"
        ></textarea>
        <p v-if="errors?.description" class="mt-1.5 text-sm text-red-600">{{ errors.description[0] }}</p>
      </div>

      <div>
        <label for="e-tags" class="ui-label">Tags (comma separated)</label>
        <input
          id="e-tags"
          v-model="tags"
          class="ui-input"
          type="text"
          placeholder="e.g. Therapy, Neuro"
          :disabled="loading"
        />
        <p v-if="errors?.tags" class="mt-1.5 text-sm text-red-600">{{ errors.tags[0] }}</p>
      </div>

      <div>
        <label for="e-category" class="ui-label">Category</label>
        <input
          id="e-category"
          v-model="category"
          list="research-categories"
          class="ui-input"
          type="text"
          placeholder="Enter or select category"
          @focus="getResearchCategories"
        />
        <datalist v-if="categoryList.length" id="research-categories">
          <option v-for="cat in categoryList" :key="cat" :value="cat" />
        </datalist>
        <p v-if="errors?.category" class="mt-1.5 text-sm text-red-600">{{ errors.category[0] }}</p>
      </div>

      <div class="grid gap-5 border-t border-ink-100 pt-5 md:grid-cols-2">
        <div>
          <label for="e-where" class="ui-label">Where Published</label>
          <input id="e-where" v-model="where_publish" class="ui-input" type="text" />
        </div>
        <div>
          <label for="e-pubat" class="ui-label">Published At</label>
          <input id="e-pubat" v-model="published_at" class="ui-input" type="datetime-local" />
        </div>
        <div class="md:col-span-2">
          <label for="e-ref" class="ui-label">Reference Link</label>
          <input id="e-ref" v-model="reference_link" class="ui-input" type="url" />
        </div>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <div>
          <p class="ui-label">Current Attachment</p>
          <div v-if="filePreview" class="flex items-center gap-4">
            <span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600">
              <i class="far fa-file-alt"></i>
            </span>
            <a :href="filePreview" target="_blank" rel="noopener" class="text-sm font-bold text-brand-700 hover:underline"
              >Download File</a
            >
          </div>
          <p v-else class="text-sm font-semibold text-red-600">Attachment not found</p>
        </div>
        <div>
          <label for="e-file" class="ui-label">Upload New Attachment</label>
          <input
            id="e-file"
            type="file"
            class="ui-input file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-bold file:text-brand-700"
            :disabled="loading"
            @change="handleFileChange"
          />
        </div>
      </div>

      <div class="flex justify-end pt-2">
        <button class="ui-btn-primary" :disabled="loading" @click="updateResearch">
          <span v-if="loading">Updating...</span>
          <span v-else>Update Research</span>
        </button>
      </div>

      <div v-if="errors && typeof errors === 'string'" class="text-center text-sm text-red-600">
        {{ errors }}
      </div>
    </div>
  </div>
</template>
