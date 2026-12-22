<script setup lang="ts">
// ডেটা ফেচ আগের event/published/list.vue-র মতোই
const eventStore = useEventStore();
const { events } = storeToRefs(eventStore);
// হোমপেজে প্রথম ৬টি; বাকি সব /events পেজে
const shownEvents = computed(() => (events.value ?? []).slice(0, 6));

await useAsyncData("events", async () => {
  const result = await eventStore.fetchPublishedEvents();
  return result ?? [];
});
</script>

<template>
  <section class="py-20">
    <div class="wrap">
      <HomeSectionHead
        eyebrow="What's on"
        title="Upcoming Events"
        subtitle="Conferences, CMEs and workshops organised by BSPMR. Register early to secure your seat."
        link-label="View all events"
        link-to="/events"
      />

      <div v-if="shownEvents.length" class="grid items-stretch gap-6 md:grid-cols-2">
        <HomeEventCard v-for="event in shownEvents" :key="event.id" :event="event" />
      </div>

      <div
        v-else
        class="rounded-2xl border border-dashed border-ink-200 bg-ink-50 py-14 text-center"
      >
        <i class="far fa-calendar-times text-3xl text-ink-300"></i>
        <p class="mt-3 font-semibold text-ink-800">No upcoming events right now</p>
        <p class="mt-1 text-sm text-ink-500">Please check back soon.</p>
      </div>
    </div>
  </section>
</template>
