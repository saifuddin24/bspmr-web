<script setup lang="ts">
// সদস্যের News add/edit ফর্ম (আগের news/Form.vue-র লজিক অপরিবর্তিত; শুধু ডিজাইন নতুন)
defineProps<{
  formData: any;
  isEdit?: boolean;
  onSubmit: () => void;
}>();
</script>

<template>
  <div class="ui-card space-y-6 p-5 md:p-8">
    <div>
      <label for="news-title" class="ui-label">Title</label>
      <input id="news-title" v-model="formData.title" class="ui-input" type="text" />
    </div>

    <div>
      <span class="ui-label">Body</span>
      <TextEditor v-model="formData.body" />
    </div>

    <MyActivityImageDrop :form-data="formData" />

    <MyActivityVideoLinks :form-data="formData" />

    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="button" class="ui-btn-primary" @click="onSubmit">
        {{ isEdit ? "Update News" : "Create News" }}
      </button>
    </div>
  </div>
</template>
