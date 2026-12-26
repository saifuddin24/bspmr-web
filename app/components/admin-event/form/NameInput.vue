<script lang="ts" setup>
// লজিক আগের event/form/NameInput.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps({
  modelValue: String,
  errors: Array,
});

const emits = defineEmits(["update:modelValue"]);

const title = ref<string>(props?.modelValue || "");

watch(title, (val: string) => emits("update:modelValue", val));
</script>

<template>
  <div>
    <label for="event-title" class="ui-label">Event Name</label>
    <input
      id="event-title"
      v-model="title"
      type="text"
      class="ui-input"
      placeholder="Enter event name"
    />
    <p v-if="errors?.length" class="mt-1 text-sm text-red-600">
      {{ errors[0] }}
    </p>
  </div>
</template>
