<script setup lang="ts">
// Laravel paginator (from/to/total/current_page/last_page): পুরনো Prev/Next-ই, শুধু ডিজাইন নতুন
defineProps<{ result: any }>();
defineEmits<{ go: [page: number] }>();
</script>

<template>
  <div v-if="result && result.last_page > 1" class="flex flex-wrap items-center justify-between gap-3 text-sm">
    <p class="font-semibold text-ink-600">Showing {{ result.from }}–{{ result.to }} of {{ result.total }}</p>
    <div class="flex gap-2">
      <button type="button" class="ui-btn-outline !px-4 !py-2" :disabled="result.current_page === 1" @click="$emit('go', result.current_page - 1)">
        <i class="far fa-chevron-left text-xs"></i> Prev
      </button>
      <button
        type="button"
        class="ui-btn-outline !px-4 !py-2"
        :disabled="result.current_page === result.last_page"
        @click="$emit('go', result.current_page + 1)"
      >
        Next <i class="far fa-chevron-right text-xs"></i>
      </button>
    </div>
  </div>
</template>
