<script setup lang="ts">
// নতুন Article তৈরির ফর্ম (আগের components/article/add.vue-র লজিক হুবহু); শুধু ডিজাইন নতুন
const props = defineProps({
  onSuccess: {
    type: Function,
    required: true,
  },
});

const articleStore = useArticleStore();

const title = ref<string>("");
const description = ref<string>("");
const tags = ref<string>("");
const file = ref<File | null>(null);

const errors = ref<any>(null);
const loading = ref<boolean>(false);

const createArticle = async () => {
  errors.value = null;
  loading.value = true;
  const tagArray = tags.value
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag); // খালি ট্যাগ বাদ দিবে

  try {
    await articleStore.createArticle({
      title: title.value,
      description: description.value,
      tags: tagArray,
      file: file.value,
    });
    props.onSuccess();
  } catch (err: any) {
    errors.value = err.response?.data?.errors ?? "Failed to create article.";
  } finally {
    loading.value = false;
  }
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    file.value = target.files[0];
  }
};
</script>

<template>
  <div class="ui-card space-y-5 p-5 md:p-8">
    <div>
      <label for="title" class="ui-label">Title</label>
      <input id="title" v-model="title" type="text" class="ui-input" placeholder="Enter article title" />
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
      ></textarea>
      <p v-if="errors?.description" class="mt-1.5 text-sm text-red-600">{{ errors.description[0] }}</p>
    </div>

    <div>
      <label for="tags" class="ui-label">Tags (comma separated)</label>
      <input id="tags" v-model="tags" type="text" class="ui-input" placeholder="e.g. Medicine, Rehab, Exercise" />
      <p v-if="errors?.tags" class="mt-1.5 text-sm text-red-600">{{ errors.tags[0] }}</p>
    </div>

    <div>
      <label for="file" class="ui-label">Attachment File (PDF/DOCX, Max: 100MB)</label>
      <input
        id="file"
        type="file"
        accept=".pdf,.docx"
        class="ui-input file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-bold file:text-brand-700"
        @change="handleFileChange"
      />
      <p v-if="errors?.file" class="mt-1.5 text-sm text-red-600">{{ errors.file[0] }}</p>
    </div>

    <div class="flex justify-end pt-2">
      <button class="ui-btn-primary" :disabled="loading" @click="createArticle">
        <span v-if="loading">Saving...</span>
        <span v-else>Save Article</span>
      </button>
    </div>

    <div v-if="errors && typeof errors === 'string'" class="text-center text-sm text-red-600">
      {{ errors }}
    </div>
  </div>
</template>
