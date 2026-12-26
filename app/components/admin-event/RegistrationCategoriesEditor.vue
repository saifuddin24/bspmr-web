<script setup lang="ts">
import type { PropType } from "vue";
// লজিক আগের event/RegistrationCategoriesEditor.vue-র মতোই (uuid -> crypto.randomUUID); শুধু ডিজাইন নতুন
const props = defineProps({
  modelValue: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
  errors: Object,
});
const emit = defineEmits(["update:modelValue", "removeItem"]);
const { $swal } = useNuxtApp();

// Use computed to bind directly to modelValue
const categories = computed<any[]>({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

// Add a new category
const add = () => {
  categories.value = [
    ...categories.value,
    {
      uuid: crypto.randomUUID(),
      name: "",
      registration_fee: 0,
      registration_currency: "BDT",
    },
  ];
};

// Remove category by uuid or id
const remove = async (uuid: any, id: any) => {
  const res = await $swal.fire({
    title: "Remove this registration category?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Remove",
  });
  if (!res.isConfirmed) return;

  categories.value = categories.value.filter((cat: any) => {
    if (uuid && cat.uuid === uuid) return false;
    if (id && cat.id === id) return false;
    return true;
  });

  emit("removeItem", uuid || id);
};
</script>

<template>
  <div class="space-y-4">
    <AdminEventCategoryInputItem
      v-for="(category, index) in categories"
      :key="category.uuid || category.id"
      v-model:category="categories[index]"
      :errors="errors"
      :index="index"
      @remove="remove(category?.uuid, category?.id)"
    />

    <div class="flex justify-center">
      <button type="button" class="ui-btn-outline" @click="add">
        <i class="far fa-plus-circle"></i> Add More Category
      </button>
    </div>
  </div>
</template>
