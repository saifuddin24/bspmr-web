<script setup lang="ts">
// লজিক আগের event/PublishOnDate.vue-র মতোই (alert -> $swal); শুধু ডিজাইন নতুন
const props = defineProps<{
  event: any;
  loading: boolean;
  error: string | null;
}>();

const emits = defineEmits(["success"]);

const { $swal } = useNuxtApp();
const eventStore = useEventStore();
const errors = ref();
const formLoading = ref(false);

const publish_date = ref();
async function publishEvent() {
  errors.value = null;
  formLoading.value = true;

  try {
    if (!publish_date.value) {
      await $swal.fire("Missing date", "Please enter a date!", "warning");
      return;
    }

    const response = await eventStore.publishEvent(Number(props.event.id), `${publish_date.value} 00:00`);

    await $swal.fire("Done", String(response.message ?? ""), "success");
    emits("success", response);
  } catch (err: any) {
    await $swal.fire("Error", String(err.response?.data?.message ?? err), "error");
    errors.value = err.response?.data?.errors ?? "Failed to edit article.";
  } finally {
    formLoading.value = false;
  }
}
</script>

<template>
  <div class="ui-card mx-auto max-w-3xl p-5 md:p-8">
    <LoaderCommon v-if="loading" />

    <UiEmpty v-else-if="error" tone="error" icon="fa-exclamation-triangle" :message="error" />

    <div v-else-if="event" class="space-y-6">
      <div class="border-b border-ink-100 pb-5">
        <h2 class="text-2xl font-extrabold leading-tight text-ink-900">
          {{ event.name }}
        </h2>
        <p class="mt-2 text-sm font-semibold text-ink-600">
          <i class="far fa-calendar-alt mr-1"></i>
          {{ new Date(event.started_date).toLocaleDateString("en-GB") }}
        </p>
      </div>

      <!-- description CMS HTML, তাই div + prose -->
      <div class="prose-bspmr" v-html="event.description"></div>

      <div v-if="event.location" class="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <h3 class="mb-1 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-amber-800">
          <i class="far fa-map-marker-alt"></i> Location
        </h3>
        <p class="italic text-ink-700">{{ event.location }}</p>
      </div>

      <form class="space-y-5 border-t border-ink-100 pt-6" @submit.prevent="publishEvent">
        <div class="mx-auto w-full max-w-sm">
          <AdminEventFormPublishDateInput v-model="publish_date" />
        </div>
        <div class="flex justify-center">
          <button type="submit" class="ui-btn-primary" :disabled="formLoading">
            {{ formLoading ? "Publishing..." : "Publish" }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
