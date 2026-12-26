<script lang="ts" setup>
// লজিক আগের event/DeleteModal.vue-র মতোই ($toast -> auto-import `toast`); শুধু ডিজাইন নতুন
const props = defineProps<{ event: any }>();
const emit = defineEmits(["close", "deleteSuccess"]);

const name_for_delete = ref<string>("");

const { deleteEvent } = useEventStore();

const handleDelete = async () => {
  if (props.event?.id) {
    try {
      await deleteEvent(props.event?.id, name_for_delete.value);
      emit("close");
      emit("deleteSuccess");
      toast.success("Deleted...");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to delete!");
      console.log({ err });
    }
  }
};
</script>

<template>
  <OverlyModal>
    <form class="space-y-5 p-6" @submit.prevent="handleDelete">
      <div class="flex items-center gap-3">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
          <i class="far fa-exclamation-triangle"></i>
        </span>
        <h3 class="text-lg font-extrabold text-ink-900">Delete Event</h3>
      </div>
      <p class="text-sm text-ink-700">Are you sure you want to delete this event? This cannot be undone.</p>

      <div>
        <label for="delete-confirm" class="ui-label">
          Type <span class="break-words text-red-600">"{{ event?.name }}"</span> to delete
        </label>
        <input id="delete-confirm" v-model="name_for_delete" type="text" class="ui-input" autocomplete="off" />
      </div>

      <div class="flex items-center justify-between gap-3">
        <button type="button" class="ui-btn-outline" @click="$emit('close')">Cancel</button>
        <button
          type="submit"
          class="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"
        >
          Delete Event
        </button>
      </div>
    </form>
  </OverlyModal>
</template>
