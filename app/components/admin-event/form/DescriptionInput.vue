<script lang="ts" setup>
// লজিক আগের event/form/DescriptionInput.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps({
  modelValue: String,
  errors: Array,
});

const emits = defineEmits(["update:modelValue"]);

const description = ref<string>(props?.modelValue || "");

watch(description, (val: string) => emits("update:modelValue", val));
</script>

<template>
  <div>
    <label for="event-description" class="ui-label">Description</label>
    <textarea
      id="event-description"
      v-model="description"
      rows="5"
      class="ui-input"
      placeholder="Enter event description"
    ></textarea>
    <p v-if="errors?.length" class="mt-1 text-sm text-red-600">
      {{ errors[0] }}
    </p>
  </div>
</template>
