<script setup lang="ts">
// লজিক আগের event/FieldOptionsEditor.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps<{
  modelValue: string[];
  optionsEditable?: boolean;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string[]): void;
}>();

// Always reflect the latest modelValue
const options = computed({
  get: () => props.modelValue || [],
  set: (val: any) => emit("update:modelValue", val),
});

const add = () => {
  if (!props.optionsEditable) return;
  options.value = [...options.value, ""];
};

const remove = (index: number) => {
  if (!props.optionsEditable) return;
  options.value = options.value.filter((_opt: any, i: number) => i !== index);
};
</script>

<template>
  <div class="mt-4 border-t border-ink-100 pt-3">
    <span class="ui-label">Options</span>

    <div class="space-y-2">
      <div v-for="(_opt, index) in options" :key="index" class="flex items-center gap-2">
        <input
          v-model="options[index]"
          class="ui-input flex-1 bg-white py-2"
          placeholder="Option label"
          :disabled="!props.optionsEditable"
        />
        <button
          v-if="props.optionsEditable"
          type="button"
          class="flex size-9 shrink-0 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50"
          aria-label="Remove option"
          @click="remove(index)"
        >
          <i class="far fa-times"></i>
        </button>
      </div>
    </div>

    <button
      v-if="props.optionsEditable"
      type="button"
      class="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600"
      @click="add"
    >
      <i class="far fa-plus"></i> Add Option
    </button>
  </div>
</template>
