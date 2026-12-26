<script setup lang="ts">
// লজিক আগের event/PropertyUserValue.vue-র মতোই; স্টাইল নতুন
const props = defineProps<{ regData: any }>();

const inputOptions = computed(() => {
  if (
    !["select", "checkbox", "radio"].includes(props.regData.input_type) ||
    !Array.isArray(props.regData.options)
  ) {
    return [];
  }
  return props.regData.options;
});

const isRadioOrCheckbox = computed(() => {
  return props.regData.input_type === "checkbox" || props.regData.input_type === "radio";
});

const getInputChecked = (opt: any) => {
  if (props.regData.input_type === "checkbox" && Array.isArray(props.regData.value)) {
    return props.regData.value.indexOf(opt) !== -1;
  }
  if (props.regData.input_type === "radio" && typeof props.regData.value === "string") {
    return props.regData.value === opt;
  }
  return false;
};

const valueIsNotApplicable = computed(() => {
  return (
    props.regData.value === null ||
    props.regData.value === undefined ||
    props.regData.value === "" ||
    props.regData.value?.length === 0
  );
});
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <p class="mr-1 font-medium text-ink-600">
      {{ regData.label }}
    </p>
    <p v-if="valueIsNotApplicable" class="mt-1 text-sm font-medium italic text-ink-400">N/A</p>
    <template v-else>
      <template v-if="isRadioOrCheckbox">
        <div v-for="opt in inputOptions" :key="opt" class="flex items-start gap-1 font-semibold">
          <div class="flex select-none items-center">
            <div
              class="flex size-5 items-center justify-center border-2 border-ink-300"
              :class="{
                'border-brand-600 bg-brand-600': getInputChecked(opt),
                'rounded-sm': regData.input_type === 'checkbox',
                'rounded-full': regData.input_type === 'radio',
              }"
            >
              <i v-if="getInputChecked(opt)" class="fas fa-check text-xs text-white"></i>
            </div>
            <span
              class="ml-2 whitespace-nowrap font-semibold"
              :class="getInputChecked(opt) ? 'text-brand-700' : 'text-ink-600'"
            >
              {{ opt }}
            </span>
          </div>
        </div>
      </template>

      <MyRegistrationFieldValue v-else class="font-semibold text-ink-900" :regData="regData" />
    </template>
  </div>
</template>
