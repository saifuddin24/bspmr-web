<script setup lang="ts">
// আগের notice/Form.vue-র লজিক হুবহু (validation, 50MB limit, emit payload); শুধু ডিজাইন নতুন।
// পেজের শিরোনাম এখন UiPanelHead-এ, তাই ফর্মে h1 নেই।
const emit = defineEmits(["submit"]);

const props = defineProps({
  noticeData: {
    type: Object,
    default: null,
  },
});

const today = new Date().toISOString().split("T")[0];

const title = ref<string>(props.noticeData?.title || "");
const description = ref<string>(props.noticeData?.description || "");
const type = ref<string>(props.noticeData?.type || "");
const publish_date = ref<string>(props.noticeData?.publish_date || today);
const file = ref<File | null>(null);

const errors = ref<any>(null);
const loading = ref<boolean>(false);

const allowedTypes = [
  "Official Notice",
  "Job Circular",
  "Scholarship",
  "Training Programs",
  "Fellowship",
  "Others",
];

const handleSubmit = () => {
  errors.value = null;
  loading.value = true;

  // Simple Frontend Validation
  if (!title.value || title.value.length > 255) {
    errors.value = { title: ["Title is required and max 255 characters."] };
    loading.value = false;
    return;
  }
  if (!description.value) {
    errors.value = { description: ["Description is required."] };
    loading.value = false;
    return;
  }
  if (!publish_date.value) {
    errors.value = { publish_date: ["Publish date is required."] };
    loading.value = false;
    return;
  }
  if (!type.value || !allowedTypes.includes(type.value)) {
    errors.value = { type: ["Valid type is required."] };
    loading.value = false;
    return;
  }

  const payload = {
    title: title.value,
    description: description.value,
    type: type.value,
    publish_date: publish_date.value,
    file: file.value,
  };

  emit("submit", payload);
  loading.value = false;
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    if (target.files[0].size > 50 * 1024 * 1024) {
      errors.value = { file: ["File size cannot exceed 50MB."] };
      file.value = null;
    } else {
      file.value = target.files[0];
    }
  }
};
</script>

<template>
  <div class="ui-card space-y-6 p-5 md:p-8">
    <div>
      <label for="notice-title" class="ui-label">Title</label>
      <input
        id="notice-title"
        v-model="title"
        type="text"
        class="ui-input"
        placeholder="Enter notice title"
      />
      <p v-if="errors?.title" class="mt-1 text-sm text-red-600">{{ errors.title[0] }}</p>
    </div>

    <div>
      <span class="ui-label">Description</span>
      <TextEditor v-model="description" placeholder="Enter notice description" />
      <p v-if="errors?.description" class="mt-1 text-sm text-red-600">{{ errors.description[0] }}</p>
    </div>

    <div class="grid gap-6 md:grid-cols-2">
      <div>
        <label for="notice-type" class="ui-label">Type</label>
        <select id="notice-type" v-model="type" class="ui-input">
          <option value="" disabled>Select type</option>
          <option v-for="t in allowedTypes" :key="t" :value="t">{{ t }}</option>
        </select>
        <p v-if="errors?.type" class="mt-1 text-sm text-red-600">{{ errors.type[0] }}</p>
      </div>

      <div>
        <label for="notice-date" class="ui-label">Publish Date</label>
        <input id="notice-date" v-model="publish_date" type="date" class="ui-input" />
        <p v-if="errors?.publish_date" class="mt-1 text-sm text-red-600">{{ errors.publish_date[0] }}</p>
      </div>
    </div>

    <div>
      <label for="notice-file" class="ui-label">Attachment File (Max 50MB)</label>
      <input id="notice-file" type="file" class="ui-input" @change="handleFileChange" />
      <p v-if="errors?.file" class="mt-1 text-sm text-red-600">{{ errors.file[0] }}</p>
    </div>

    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="button" class="ui-btn-primary" :disabled="loading" @click="handleSubmit">
        {{ loading ? "Processing..." : noticeData ? "Update Notice" : "Save Notice" }}
      </button>
    </div>
  </div>
</template>
