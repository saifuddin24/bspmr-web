<script setup lang="ts">
// Article status আপডেট মডাল (আগের articles/index.vue-র inline মডাল; লজিক একই, note সহ)
const props = defineProps<{
  show: boolean;
  article: any;
  processing?: boolean;
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "submit", payload: { status: string; note: string }): void;
}>();

const statusOptions = ["Pending", "Published", "Rejected", "Archived"];
const selectedStatus = ref<string>("Pending");
const note = ref("");

// খোলার সময় বর্তমান status দিয়ে শুরু; note আগের মতোই মডাল বন্ধ হলে মোছা হয় না
watch(
  () => props.show,
  (open) => {
    if (open && props.article) selectedStatus.value = props.article.status;
  },
  { immediate: true },
);
</script>

<template>
  <Teleport to="body">
    <OverlyModal v-if="show && article" class="!z-[100]" @click.self="emit('close')">
      <div class="p-5 md:p-7">
        <h3 class="text-xl font-extrabold text-ink-900">Update Article Status</h3>
        <div class="mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700">
          <p class="break-words">Title: <strong class="text-ink-900">{{ article?.title }}</strong></p>
          <p>Author: <strong class="text-ink-900">{{ article?.user?.name }}</strong></p>
        </div>

        <div class="mt-5 grid grid-cols-2 gap-2">
          <label
            v-for="status in statusOptions"
            :key="status"
            :for="`article-status-${status}`"
            class="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors"
            :class="
              selectedStatus === status
                ? 'border-brand-600 bg-brand-50 text-brand-700'
                : 'border-ink-200 text-ink-700 hover:border-ink-900'
            "
          >
            <input
              :id="`article-status-${status}`"
              v-model="selectedStatus"
              type="radio"
              :value="status"
              class="size-4 accent-brand-600"
            />
            {{ status }}
          </label>
        </div>

        <div class="mt-5">
          <label for="note" class="ui-label">Note (optional)</label>
          <textarea
            id="note"
            v-model="note"
            rows="3"
            class="ui-input"
            placeholder="Add any comment for this status change..."
          ></textarea>
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <button type="button" class="ui-btn-outline" @click="emit('close')">Cancel</button>
          <button
            type="button"
            class="ui-btn-primary"
            :disabled="processing"
            @click="emit('submit', { status: selectedStatus, note })"
          >
            {{ processing ? "Updating..." : "Update" }}
          </button>
        </div>
      </div>
    </OverlyModal>
  </Teleport>
</template>
