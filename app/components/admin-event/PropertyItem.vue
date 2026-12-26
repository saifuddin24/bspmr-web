<script setup lang="ts">
// লজিক আগের event/PropertyItem.vue-র মতোই (property সরাসরি mutate হয়); শুধু ডিজাইন নতুন
const props = defineProps({
  property: {
    type: Object,
    required: true,
  },
  errors: Object,
  index: Number,
  optionsEditable: {
    type: Boolean,
    default: true,
  },
});

defineEmits(["remove"]);

function getErrors(field: string) {
  return (props?.errors || {})[`properties.${props.index}.${field}`] || [];
}
</script>

<template>
  <div class="relative rounded-xl border border-ink-100 bg-ink-50 p-4">
    <button
      v-if="!property.source"
      type="button"
      class="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50"
      aria-label="Remove field"
      @click="$emit('remove')"
    >
      <i class="far fa-trash-alt"></i>
    </button>

    <div class="grid items-end gap-4 pr-8 md:grid-cols-[1fr_1fr_auto]">
      <!-- Label -->
      <div class="min-w-0">
        <label class="ui-label">Label</label>
        <input
          v-model="property.label"
          type="text"
          placeholder="Field Label"
          class="ui-input bg-white py-2.5"
          :disabled="property.source"
        />
        <LaravelErrors v-if="getErrors('label').length" :errors="getErrors('label')" />
      </div>

      <!-- Input type -->
      <div class="min-w-0">
        <label class="ui-label">Type</label>
        <AdminEventInputTypeSelect v-model="property.input_type" :disabled="property.source" />
        <LaravelErrors v-if="getErrors('input_type').length" :errors="getErrors('input_type')" />
      </div>

      <!-- Required -->
      <div>
        <label class="flex items-center gap-2 pb-2.5 text-sm font-semibold text-red-700">
          <input v-model="property.is_required" type="checkbox" class="size-4 accent-brand-600" />
          Required
        </label>
        <LaravelErrors v-if="getErrors('is_required').length" :errors="getErrors('is_required')" />
      </div>
    </div>

    <!-- Options editor -->
    <AdminEventFieldOptionsEditor
      v-if="['select', 'radio', 'checkbox'].includes(property.input_type)"
      v-model="property.meta.options"
      :options-editable="optionsEditable"
    />
  </div>
</template>
