<script setup lang="ts">
// Application status আপডেট মডাল (আগের applications/index.vue-র inline মডাল; লজিক একই)
const props = defineProps<{
  show: boolean;
  application: any;
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "submit", status: "Pending" | "Approved" | "Rejected"): void;
}>();

const selectedStatus = ref<"Pending" | "Approved" | "Rejected">("Pending");

// খোলার সময় বর্তমান status দিয়ে শুরু
watch(
  () => props.show,
  (open) => {
    if (open && props.application) selectedStatus.value = props.application.status || "Pending";
  },
  { immediate: true },
);

const statuses = ["Pending", "Approved", "Rejected"] as const;
</script>

<template>
  <Teleport to="body">
    <OverlyModal v-if="show && application" class="!z-[100]" @click.self="emit('close')">
      <div class="p-5 md:p-7">
        <h3 class="text-xl font-extrabold text-ink-900">Update Application Status</h3>
        <p class="mt-3 break-words rounded-xl bg-ink-50 p-4 text-sm text-ink-700">
          Subject: <strong class="text-ink-900">{{ application?.subject }}</strong>
        </p>

        <div class="mt-5 flex flex-wrap gap-2">
          <label
            v-for="status in statuses"
            :key="status"
            :for="`app-status-${status}`"
            class="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors"
            :class="
              selectedStatus === status
                ? 'border-brand-600 bg-brand-50 text-brand-700'
                : 'border-ink-200 text-ink-700 hover:border-ink-900'
            "
          >
            <input
              :id="`app-status-${status}`"
              v-model="selectedStatus"
              type="radio"
              :value="status"
              class="size-4 accent-brand-600"
            />
            {{ status }}
          </label>
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <button type="button" class="ui-btn-outline" @click="emit('close')">Cancel</button>
          <button type="button" class="ui-btn-primary" @click="emit('submit', selectedStatus)">Update</button>
        </div>
      </div>
    </OverlyModal>
  </Teleport>
</template>
