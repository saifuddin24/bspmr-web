<script setup lang="ts">
// লজিক আগের event/InputTypeSelect.vue-র মতোই
const props = defineProps({
  modelValue: String,
});
const emit = defineEmits(["update:modelValue"]);

const input_type = ref<string>(props.modelValue || "text");

watch(
  () => input_type.value,
  (val) => emit("update:modelValue", val),
);

const inputTypes = {
  text: "Short Text (max: 255 character)",
  textarea: "Long Text",
  number: "Numeric",
  email: "Email",
  checkbox: "Checkbox",
  radio: "Radio Buttons",
  select: "Dropdown",
  date: "Date",
  file: "File Upload",
};
</script>

<template>
  <select v-model="input_type" class="ui-input bg-white py-2.5">
    <option disabled value="">Select input type</option>
    <option v-for="(label, value) in inputTypes" :key="value" :value="value">
      {{ label }}
    </option>
  </select>
</template>
