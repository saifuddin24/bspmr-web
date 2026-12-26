<script setup lang="ts">
// নতুন Research তৈরির ফর্ম (আগের components/research/add.vue-র লজিক হুবহু); শুধু ডিজাইন নতুন
const props = defineProps({
  onSuccess: {
    type: Function,
    required: true,
  },
});

const researchStore = useResearchStore();

const title = ref("");
const description = ref("");
const tags = ref("");
const category = ref("");
const file = ref<File | null>(null);
const errors = ref<any>(null);
const loading = ref(false);

// Publish Info
const where_publish = ref("");
const published_at = ref("");
const reference_link = ref("");

// fetchable categories
const categoryList = ref<string[]>([]);

const getResearchCategories = async () => {
  try {
    const result = await researchStore.fetchResearchCategories();
    categoryList.value = result || [];
  } catch (error) {
    console.error("Failed to fetch categories", error);
  }
};

const createResearch = async () => {
  errors.value = null;
  loading.value = true;

  const tagArray = tags.value
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag);

  try {
    await researchStore.createResearch({
      title: title.value,
      description: description.value,
      tags: tagArray,
      category: category.value,
      file: file.value,
      publish_info: {
        where_publish: where_publish.value,
        published_at: published_at.value,
        reference_link: reference_link.value,
      },
    });
    props.onSuccess();
  } catch (err: any) {
    errors.value = err.response?.data?.errors ?? "Failed to create research.";
  } finally {
    loading.value = false;
  }
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files?.length) {
    file.value = target.files[0] ?? null;
  }
};
</script>

<template>
  <div class="ui-card space-y-5 p-5 md:p-8">
    <div>
      <label for="r-title" class="ui-label">Title</label>
      <input id="r-title" v-model="title" class="ui-input" type="text" placeholder="Enter research title" />
      <p v-if="errors?.title" class="mt-1.5 text-sm text-red-600">{{ errors.title[0] }}</p>
    </div>

    <div>
      <label for="r-desc" class="ui-label">Description</label>
      <textarea id="r-desc" v-model="description" class="ui-input" rows="5" placeholder="Write details here..."></textarea>
      <p v-if="errors?.description" class="mt-1.5 text-sm text-red-600">{{ errors.description[0] }}</p>
    </div>

    <div>
      <label for="r-tags" class="ui-label">Tags (comma separated)</label>
      <input id="r-tags" v-model="tags" class="ui-input" type="text" placeholder="e.g. Medicine, Therapy" />
      <p v-if="errors?.tags" class="mt-1.5 text-sm text-red-600">{{ errors.tags[0] }}</p>
    </div>

    <div>
      <label for="r-category" class="ui-label">Category</label>
      <input
        id="r-category"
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

    <!-- Publish info -->
    <div class="grid gap-5 border-t border-ink-100 pt-5 md:grid-cols-2">
      <div>
        <label for="r-where" class="ui-label">Where Published</label>
        <input
          id="r-where"
          v-model="where_publish"
          class="ui-input"
          type="text"
          placeholder="e.g. BMRC, WHO, Journal of Rehab"
        />
      </div>
      <div>
        <label for="r-pubat" class="ui-label">Published At (Date)</label>
        <input id="r-pubat" v-model="published_at" class="ui-input" type="datetime-local" />
      </div>
      <div class="md:col-span-2">
        <label for="r-ref" class="ui-label">Reference Link (optional)</label>
        <input
          id="r-ref"
          v-model="reference_link"
          class="ui-input"
          type="url"
          placeholder="https://your-journal.org/link"
        />
      </div>
    </div>

    <div>
      <label for="r-file" class="ui-label">Attachment File (PDF/DOCX)</label>
      <input
        id="r-file"
        class="ui-input file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-bold file:text-brand-700"
        type="file"
        accept=".pdf,.doc,.docx"
        @change="handleFileChange"
      />
      <p v-if="errors?.file" class="mt-1.5 text-sm text-red-600">{{ errors.file[0] }}</p>
    </div>

    <div class="flex justify-end pt-2">
      <button class="ui-btn-primary" :disabled="loading" @click="createResearch">
        <span v-if="loading">Saving...</span>
        <span v-else>Save Research</span>
      </button>
    </div>

    <div v-if="errors && typeof errors === 'string'" class="text-center text-sm text-red-600">
      {{ errors }}
    </div>
  </div>
</template>
