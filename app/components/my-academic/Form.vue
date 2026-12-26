<script setup lang="ts">
// সদস্যের Academic Activity add/edit ফর্ম (আগের academic/ActivitiesForm.vue-র লজিক অপরিবর্তিত)
defineProps<{
  formData: any;
  isEdit?: boolean;
  onSubmit: () => void;
}>();
const { $swal } = useNuxtApp();

const academicActivitiesStore = useAcademicActivitiesStore();

const getActivityCategories = async () => {
  try {
    await academicActivitiesStore.fetchAcademicActivityCategories();
    return;
  } catch (error) {
    $swal.fire("Error", "Failed to fetch categories.", "error");
  }
};
</script>

<template>
  <form class="ui-card space-y-6 p-5 md:p-8" @submit.prevent="onSubmit">
    <div>
      <label for="activity-title" class="ui-label">Title</label>
      <input id="activity-title" v-model="formData.title" class="ui-input" type="text" />
    </div>

    <div>
      <span class="ui-label">Body</span>
      <TextEditor v-model="formData.body" />
    </div>

    <div>
      <label for="category" class="ui-label">Category</label>
      <input
        id="category"
        v-model="formData.category"
        list="categories"
        class="ui-input"
        type="text"
        placeholder="Category"
        required
        @focus="getActivityCategories"
      />
      <datalist v-if="academicActivitiesStore.activityCategories?.length > 0" id="categories">
        <option v-for="category in academicActivitiesStore.activityCategories" :key="category" :value="category"></option>
      </datalist>
    </div>

    <MyActivityImageDrop :form-data="formData" />

    <MyActivityVideoLinks :form-data="formData" />

    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="submit" class="ui-btn-primary">
        {{ isEdit ? "Update Academic Activity" : "Create Academic Activity" }}
      </button>
    </div>
  </form>
</template>
