<script setup lang="ts">
// লজিক আগের event/CategoryInputItem.vue-র মতোই (category সরাসরি mutate হয়); শুধু ডিজাইন নতুন
const props = defineProps({
  category: { type: Object, required: true },
  errors: Object,
  index: Number,
});

defineEmits(["update:category", "remove"]);

function getErrors(field: string) {
  return (props?.errors || {})[`registration_categories.${props.index}.${field}`] || [];
}
</script>

<template>
  <div class="relative rounded-xl border border-ink-100 bg-ink-50 p-4">
    <button
      type="button"
      class="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50"
      aria-label="Remove category"
      @click="$emit('remove')"
    >
      <i class="far fa-trash-alt"></i>
    </button>

    <div class="grid gap-4 pr-8 md:grid-cols-[1fr_minmax(0,18rem)]">
      <!-- Category Name -->
      <div class="min-w-0">
        <label class="ui-label">Category Name</label>
        <input
          v-model="category.name"
          type="text"
          placeholder="Type Category Name"
          class="ui-input bg-white"
        />
        <LaravelErrors v-if="getErrors('name').length" :errors="getErrors('name')" />
      </div>

      <!-- Registration Fee & Currency -->
      <div class="min-w-0">
        <label class="ui-label whitespace-nowrap">Registration fee</label>
        <div class="flex items-stretch">
          <input
            v-model="category.registration_fee"
            type="number"
            min="0"
            max="50000"
            step="1"
            placeholder="Fee"
            class="ui-input min-w-0 flex-1 rounded-r-none border-r-0 bg-white"
          />
          <select
            v-model="category.registration_currency"
            class="ui-input w-24 shrink-0 rounded-l-none bg-white"
          >
            <option value="BDT">BDT</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </div>
        <LaravelErrors
          v-if="getErrors('registration_currency').length || getErrors('registration_fee').length"
          :errors="[...getErrors('registration_fee'), ...getErrors('registration_currency')]"
        />
      </div>
    </div>
  </div>
</template>
