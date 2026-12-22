<script setup lang="ts">
// ডেটা ফেচ আগের event/published/list.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const eventStore = useEventStore();
const { events } = storeToRefs(eventStore);

await useAsyncData("events", async () => {
  const result = await eventStore.fetchPublishedEvents();
  return result ?? [];
});
</script>

<template>
  <UiPageHero
    eyebrow="What's on"
    title="Our Events"
    subtitle="Conferences, CMEs and workshops organised by BSPMR. Register early to secure your seat."
    :crumbs="[{ label: 'Events' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <div v-if="events?.length" class="grid items-stretch gap-6 md:grid-cols-2">
        <HomeEventCard v-for="event in events" :key="event.id" :event="event" />
      </div>
      <UiEmpty v-else icon="fa-calendar-times" message="No upcoming events right now. Please check back soon." />
    </div>
  </section>
</template>
