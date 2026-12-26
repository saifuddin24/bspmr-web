<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["update:modelValue"]);

const day = ref("");
const month = ref("");
const year = ref("");

// Initialize from modelValue
if (props.modelValue) {
  const parts = props.modelValue.split("-");
  if (parts.length === 3) {
    year.value = parts[0];
    month.value = parts[1];
    day.value = parts[2];
  }
}

// Only numbers allowed & Max limit for Day & Month
function allowOnlyNumbers(e, maxLength, maxValue = null) {
  let val = e.target.value.replace(/\D/g, "").slice(0, maxLength);

  if (maxValue !== null && val) {
    if (parseInt(val) > maxValue) {
      val = maxValue.toString();
    }
  }

  e.target.value = val;

  if (e.target.name === "day") day.value = val;
  else if (e.target.name === "month") month.value = val;
  else if (e.target.name === "year") year.value = val;
}

// Validate each field
const isDayValid = computed(
  () =>
    /^\d{2}$/.test(day.value) &&
    parseInt(day.value) >= 1 &&
    parseInt(day.value) <= 31
);
const isMonthValid = computed(
  () =>
    /^\d{2}$/.test(month.value) &&
    parseInt(month.value) >= 1 &&
    parseInt(month.value) <= 12
);
const isYearValid = computed(() => /^\d{4}$/.test(year.value));

// Watch to emit combined date
watch([day, month, year], () => {
  if (isDayValid.value && isMonthValid.value && isYearValid.value) {
    const formattedDate = `${year.value}-${month.value}-${day.value}`;
    emit("update:modelValue", formattedDate);
  } else {
    emit("update:modelValue", "");
  }
});
</script>

<template>
  <div class="grid grid-cols-3 gap-2">
    <input
      type="text"
      name="day"
      v-model="day"
      maxlength="2"
      class="ui-input min-w-0 px-2 text-center"
      :class="{ 'border-green-500 bg-green-50/40': isDayValid }"
      placeholder="DD"
      @input="allowOnlyNumbers($event, 2, 31)"
    />
    <input
      type="text"
      name="month"
      v-model="month"
      maxlength="2"
      class="ui-input min-w-0 px-2 text-center"
      :class="{ 'border-green-500 bg-green-50/40': isMonthValid }"
      placeholder="MM"
      @input="allowOnlyNumbers($event, 2, 12)"
    />
    <input
      type="text"
      name="year"
      v-model="year"
      maxlength="4"
      class="ui-input min-w-0 px-2 text-center"
      :class="{ 'border-green-500 bg-green-50/40': isYearValid }"
      placeholder="YYYY"
      @input="allowOnlyNumbers($event, 4)"
    />
  </div>
</template>
