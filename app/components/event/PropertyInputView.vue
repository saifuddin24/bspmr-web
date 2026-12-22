<script setup lang="ts">
// লজিক আগের event/PropertyInputView.vue-র মতোই; শুধু স্টাইল নতুন
import type { EventProperty } from "~/libs/interfaces/event-property";

const props = defineProps<{ property: EventProperty; modelValue: any }>();

const emits = defineEmits(["update:modelValue"]);

const inputValue = computed({
  get: () => {
    if (props.property.input_type == "checkbox") {
      return Array.isArray(props.modelValue) ? props.modelValue : [];
    } else {
      return props.modelValue;
    }
  },
  set: (val) => {
    emits("update:modelValue", val);
  },
});

function getComponentType(inputType: string): string {
  const mapping: Record<string, string> = {
    text: "input",
    email: "input",
    number: "input",
    tel: "input",
    textarea: "textarea",
    select: "select",
    checkbox: "div", // Handled manually inside
    radio: "div", // Handled manually inside
    date: "input",
    file: "input",
  };
  return mapping[inputType] || "input";
}

function getComponentProps(property: EventProperty): Record<string, any> {
  const props: Record<string, any> = {
    name: property.label,
    // required: property.is_required,
  };

  if (property.input_type === "file") {
    props.accept = "image/*,.pdf,.doc,.docx";
  } else {
    props.value = inputValue.value;
  }

  if (
    ["text", "email", "number", "tel", "date", "file"].includes(
      property.input_type
    )
  ) {
    props.type = property.input_type;
  }

  return props;
}

function handleCheckboxInput(e: Event) {
  if (props.property.input_type === "checkbox") {
    const target = e.target as HTMLInputElement;
    const value = target.value;
    if (target.checked) {
      if (!inputValue.value.includes(value)) {
        inputValue.value.push(value);
      }
    } else {
      inputValue.value = inputValue.value.filter((v: any) => v != value);
    }
  }
}

const handlePhotoChange = (event: Event) => {
  const file = (event.target as HTMLInputElement)?.files?.[0];
  if (file) {
    inputValue.value = file;
  }
};

function handleInputChange(e: any) {
  if (e.target.type == "file") {
    handlePhotoChange(e);
  } else {
    inputValue.value = e.target.value;
  }
}
</script>

<template>
  <div>
    <label :for="property.label" class="ui-label">
      {{ property.label }}
      <span v-if="property.is_required" class="text-brand-600">*</span>
    </label>

    <template v-if="['radio', 'checkbox'].includes(property.input_type)">
      <!-- Option rendering for radio -->
      <template v-if="property.input_type === 'radio'">
        <label
          v-for="(opt, i) in property.meta?.options || []"
          :key="i"
          class="flex items-center gap-2 py-1 text-sm text-ink-800"
        >
          <input
            type="radio"
            :name="property.label"
            :value="opt"
            v-model="inputValue"
            class="size-4 accent-brand-600"
          />
          <span>{{ opt }}</span>
        </label>
      </template>

      <!-- Option rendering for checkbox group -->
      <template
        v-if="
          property.input_type === 'checkbox' &&
          Array.isArray(property.meta?.options)
        "
      >
        <label
          v-for="(opt, i) in property.meta?.options"
          :key="i"
          class="flex items-center gap-2 py-1 text-sm text-ink-800"
        >
          <input
            type="checkbox"
            :name="property.label"
            :value="opt"
            class="size-4 accent-brand-600"
            @input="handleCheckboxInput"
          />
          <span>{{ opt }}</span>
        </label>
      </template>
    </template>
    <component
      v-else
      v-bind="getComponentProps(property)"
      :is="getComponentType(property.input_type)"
      @input="handleInputChange"
      class="ui-input"
    >
      <template v-if="property.input_type === 'select'">
        <option value="">--Select---</option>
        <option
          v-for="(opt, i) in property.meta?.options || []"
          :key="i"
          :value="opt"
        >
          {{ opt }}
        </option>
      </template>
    </component>
    <div class="mt-1 text-xs text-ink-500" v-if="property.input_type == 'file'">
      <span class="font-semibold text-ink-700">Allowed file type:</span>
      <span> Images (JPG, PNG, etc.), DOC, DOCX, PDF </span>
    </div>
    <slot name="error"></slot>
  </div>
</template>
