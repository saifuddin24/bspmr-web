<script setup lang="ts">
// লজিক আগের event/registration/DeleteModal.vue-র মতোই; স্টাইল নতুন
const props = defineProps({
  eventId: { type: [Number, String], default: "" },
  registrationId: { type: [Number, String], default: "" },
});

const emit = defineEmits(["closeClick", "delete"]);
const registrationStore = useEventRegistrationStore();
const state = ref("");

const handleDeleteRegistration = async () => {
  try {
    state.value = "loading";
    await registrationStore.deleteRegistration(
      props.eventId as any,
      props.registrationId as any
    );
    toast.success("Registration deleted successfully");
    emit("delete");
  } catch (err: any) {
    toast.error(err.response?.data?.message || "Failed to delete");
  } finally {
    state.value = "";

    emit("closeClick");
  }
};
</script>

<template>
  <OverlyModal class="print:hidden">
    <form class="relative" @submit.prevent="handleDeleteRegistration">
      <div class="px-6 py-12 text-center">
        <div class="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-red-50 text-red-500">
          <i class="fas fa-trash-alt text-xl"></i>
        </div>
        <p class="text-xl font-extrabold text-ink-900">Do you want to delete?</p>
        <p class="mt-1 text-sm text-ink-600">This registration will be removed permanently.</p>
      </div>
      <div class="sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/90 px-5 py-4">
        <button type="submit" class="ui-btn-primary" :disabled="state === 'loading'">
          <i class="fas fa-trash-alt"></i>
          {{ state === "loading" ? "Deleting..." : "Delete" }}
        </button>
        <button type="button" class="ui-btn-outline" @click.prevent="emit('closeClick')">
          <i class="fas fa-times"></i>Close
        </button>
      </div>
    </form>
  </OverlyModal>
</template>
