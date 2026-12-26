<script lang="ts" setup>
// লজিক আগের event/form/StartDateInput.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps({
  modelValue: String,
  errors: Array,
});

const emits = defineEmits(["update:modelValue"]);

const started_date = ref<string>(props?.modelValue || "");

watch(started_date, (val: string) => emits("update:modelValue", val));
</script>

<template>
  <div class="min-w-0">
    <label for="event-started-date" class="ui-label">Start Date</label>
    <input id="event-started-date" v-model="started_date" type="date" class="ui-input" />
    <p v-if="errors?.length" class="mt-1 text-sm text-red-600">
      {{ errors[0] }}
    </p>
  </div>
</template>
