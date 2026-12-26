<script lang="ts" setup>
// লজিক আগের event/form/PublishDateInput.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps({
  modelValue: String,
  errors: Array,
});

const emits = defineEmits(["update:modelValue"]);

const publish_date = ref<string>(props?.modelValue || "");

watch(publish_date, (val: string) => emits("update:modelValue", val));
</script>

<template>
  <div>
    <label for="event-publish-date" class="ui-label">Publish Date</label>
    <input id="event-publish-date" v-model="publish_date" type="date" class="ui-input" />
    <p v-if="errors?.length" class="mt-1 text-sm text-red-600">
      {{ errors[0] }}
    </p>
  </div>
</template>
