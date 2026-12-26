<script setup lang="ts">
// লজিক আগের event/response.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps<{
  event: any;
  loading: boolean;
  error: string | null;
}>();
</script>

<template>
  <div class="space-y-6">
    <LoaderCommon v-if="loading" />

    <UiEmpty v-if="error" icon="fa-exclamation-circle" tone="error" message="Error loading event">
      <p class="text-sm">{{ error }}</p>
    </UiEmpty>

    <div v-if="!loading && !error && event" class="space-y-6">
      <div class="ui-card p-5 md:p-8">
        <h2 class="break-words text-2xl font-extrabold leading-tight text-ink-900 md:text-3xl">
          {{ event.name }}
        </h2>
        <div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-600">
          <span>
            <i class="far fa-calendar-alt mr-1.5 text-brand-600"></i>
            Event Date:
            {{ new Date(event.started_date).toLocaleDateString("en-GB") }}
          </span>
          <span>
            <i class="far fa-calendar-check mr-1.5 text-brand-600"></i>
            <template v-if="event.published_at">
              Published:
              {{ new Date(event.published_at).toLocaleDateString("en-GB") }}
            </template>
            <span v-else class="font-semibold text-red-600">Not Published</span>
          </span>
        </div>
      </div>

      <AdminEventResponseRegistrationList :eventId="event.id" />
    </div>
  </div>
</template>
