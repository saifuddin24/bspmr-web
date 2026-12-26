<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const eventStore = useEventStore();
const { events, loading } = storeToRefs(eventStore);

useAsyncData("events", async () => {
  const result = await eventStore.fetchAllEvents();
  return result ?? [];
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Event List"
      subtitle="Pick an event to see and print its registration responses."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Report & Printing', to: '/print' },
        { label: 'Events' },
      ]"
    >
      <BackButton />
      <PrintButton />
    </UiPanelHead>

    <!-- প্রিন্টে হেডার লুকায়, তাই আগের মতো শিরোনাম প্রিন্টে আলাদা -->
    <h1 class="hidden text-xl font-bold print:block">Event List</h1>

    <div class="ui-card p-4 md:p-6 print:rounded-none print:border-0 print:p-0">
      <AdminPrintTable>
        <thead>
          <tr>
            <th class="text-center">#</th>
            <th class="text-left">Title</th>
            <th class="whitespace-nowrap text-center">Created At</th>
            <th class="text-center">Response</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="loading">
            <td colspan="4" class="text-center">Loading...</td>
          </tr>

          <template v-else-if="events.length > 0">
            <tr v-for="(event, index) in events" :key="event.id">
              <td class="text-center">{{ index + 1 }}</td>
              <td>{{ event.name }}</td>
              <td class="whitespace-nowrap text-center">
                {{ new Date(event.created_at).toLocaleDateString("en-GB") }}
              </td>
              <td class="text-center">
                <NuxtLink
                  :to="`/print/event-response/${event.id}`"
                  class="inline-flex rounded-full bg-brand-50 px-3 py-0.5 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-100 print:bg-transparent print:p-0 print:font-normal print:text-black"
                  title="Registration Responses"
                >
                  <span>({{ event.total_registration }})</span>
                </NuxtLink>
              </td>
            </tr>
          </template>

          <tr v-else>
            <td colspan="4" class="text-center">No events found</td>
          </tr>
        </tbody>
      </AdminPrintTable>
    </div>
  </div>
</template>
