<script setup lang="ts">
// লজিক আগের event/form/DurationInput.vue-র মতোই (মাস*৩০ + দিন = duration); শুধু ডিজাইন নতুন
const props = defineProps({
  modelValue: Number,
  errors: Array,
});

const emits = defineEmits(["update:modelValue"]);

const durationMonthDay = ref<{ months: number; days: number }>({
  months: Math.floor((props.modelValue ?? 0) / 30),
  days: Math.floor((props.modelValue ?? 0) % 30),
});

watch(
  () => ({
    months: Number(durationMonthDay.value.months),
    days: Number(durationMonthDay.value.days),
  }),
  (val) => {
    emits("update:modelValue", val.days + val.months * 30);
  },
);
</script>

<template>
  <div class="min-w-0">
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label for="event-months" class="ui-label">Duration Month(s)</label>
        <input id="event-months" v-model="durationMonthDay.months" type="number" min="0" max="12" class="ui-input" />
      </div>
      <div>
        <label for="event-days" class="ui-label">Duration Day(s)</label>
        <input id="event-days" v-model="durationMonthDay.days" type="number" min="0" max="29" class="ui-input" />
      </div>
    </div>
    <p v-if="errors?.length" class="mt-1 text-sm text-red-600">
      {{ errors[0] }}
    </p>
  </div>
</template>
