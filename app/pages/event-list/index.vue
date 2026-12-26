<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const { $swal } = useNuxtApp();
const eventStore = useEventStore();
const publishLoading = ref(false);
const { events, loading } = storeToRefs(eventStore);

useAsyncData("events", async () => {
  const result = await eventStore.fetchAllEvents();
  return result ?? [];
});

// আগের confirm()/alert() এখন $swal/toast; ফ্লো একই
async function publishNow(eventId: number) {
  const res = await $swal.fire({
    title: "Publish this event?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Publish",
  });
  if (res.isConfirmed) {
    publishLoading.value = true;
    try {
      const responseData = await eventStore.publishEvent(eventId);
      toast.success(responseData.message);
      eventStore.fetchAllEvents();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Failed to edit article.");
    } finally {
      publishLoading.value = false;
    }
  }
}

async function unPublishNow(eventId: number) {
  const res = await $swal.fire({
    title: "Unpublish this event?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Unpublish",
  });
  if (res.isConfirmed) {
    publishLoading.value = true;
    try {
      const responseData = await eventStore.unPublishEvent(eventId);
      toast.success(responseData.message);
      eventStore.fetchAllEvents();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Failed to edit article.");
    } finally {
      publishLoading.value = false;
    }
  }
}
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="Manage Events"
      subtitle="Create, publish and manage events and their registrations."
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Manage Events' }]"
    >
      <NuxtLink to="/event-list/add" class="ui-btn-primary"><i class="far fa-plus"></i> Add Event</NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="loading" />

    <template v-else-if="events.length > 0">
      <!-- Desktop table -->
      <div class="ui-card hidden overflow-x-auto 2xl:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">#</th>
              <th class="px-4 py-3 text-left">Title</th>
              <th class="whitespace-nowrap px-4 py-3 text-left">Created At</th>
              <th class="whitespace-nowrap px-4 py-3 text-left">Start Date</th>
              <th class="whitespace-nowrap px-4 py-3 text-left">Duration</th>
              <th class="whitespace-nowrap px-4 py-3 text-center">Seats / Available</th>
              <th class="whitespace-nowrap px-4 py-3 text-left">Publish</th>
              <th class="px-4 py-3 text-center">Certificate</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(event, index) in events" :key="event.id" class="border-t border-ink-100 align-top hover:bg-ink-50">
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="min-w-48 px-4 py-3 font-semibold text-ink-900">{{ event.name }}</td>

              <td class="whitespace-nowrap px-4 py-3">
                {{ new Date(event.created_at).toLocaleDateString("en-GB") }}
              </td>

              <td class="whitespace-nowrap px-4 py-3">{{ event.started_date }}</td>

              <td class="whitespace-nowrap px-4 py-3 text-ink-600">
                <span v-if="event.duration_months > 0">
                  {{ event.duration_months }} month{{ event.duration_months > 1 ? "s" : "" }}
                </span>
                {{ " " }}
                <span v-if="event.duration_days > 0">
                  {{ event.duration_days }} day{{ event.duration_days > 1 ? "s" : "" }}
                </span>
              </td>

              <td class="whitespace-nowrap px-4 py-3 text-center">
                <div v-if="event.capacity">{{ event.capacity }} / {{ event.available_seats || "N/A" }}</div>
                <p v-else>Unlimited</p>
              </td>

              <td class="px-4 py-3">
                <div class="mb-2">
                  <span
                    v-if="event.published_at"
                    class="inline-block rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700"
                  >
                    {{ event.published_at }}
                  </span>
                  <span v-else class="inline-block rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">
                    Not Published
                  </span>
                </div>
                <div v-if="!event.published_at" class="flex flex-wrap gap-2">
                  <button
                    type="button"
                    class="ui-btn-primary whitespace-nowrap px-3 py-1.5 text-xs"
                    :disabled="publishLoading"
                    @click.prevent="() => publishNow(event.id)"
                  >
                    {{ publishLoading ? "Publishing..." : "Publish Now" }}
                  </button>
                  <NuxtLink
                    class="ui-btn-outline whitespace-nowrap px-3 py-1.5 text-xs"
                    :to="publishLoading ? `` : `/event-list/${event.id}/publish-on-date`"
                  >
                    Schedule to Publish
                  </NuxtLink>
                </div>
                <div v-else class="flex gap-2">
                  <button
                    type="button"
                    class="ui-btn-outline whitespace-nowrap px-3 py-1.5 text-xs"
                    :disabled="publishLoading"
                    @click.prevent="() => unPublishNow(event.id)"
                  >
                    {{ publishLoading ? "Publishing..." : "Unpublish Now" }}
                  </button>
                </div>
              </td>

              <td class="px-4 py-3 text-center">
                <NuxtLink
                  :to="`/event-list/${event.id}/certificate-template`"
                  class="ui-btn-outline whitespace-nowrap px-3 py-1.5 text-xs"
                  title="Certificate Template"
                >
                  <i class="far fa-certificate"></i> Settings
                </NuxtLink>
              </td>

              <td class="px-4 py-3">
                <div class="flex items-center justify-center gap-1.5">
                  <NuxtLink
                    :to="`/event-list/${event.id}/show`"
                    class="flex size-9 items-center justify-center rounded-full text-green-600 transition-colors hover:bg-green-50"
                    title="Show"
                    aria-label="Show"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <NuxtLink
                    :to="`/event-list/${event.id}/edit`"
                    class="flex size-9 items-center justify-center rounded-full text-brand-700 transition-colors hover:bg-brand-50"
                    title="Edit"
                    aria-label="Edit"
                  >
                    <i class="far fa-edit"></i>
                  </NuxtLink>
                  <NuxtLink
                    v-if="event.has_abstract_submission"
                    :to="`/event-list/${event.id}/submitted-abstracts`"
                    class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink-50 px-3 py-1.5 text-xs font-bold text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
                    title="Submitted Abstracts"
                  >
                    <i class="far fa-file-alt"></i> ({{ event?.total_abstract }})
                  </NuxtLink>
                  <NuxtLink
                    :to="`/event-list/${event.id}/response`"
                    class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink-50 px-3 py-1.5 text-xs font-bold text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
                    title="Registration Responses"
                  >
                    <i class="far fa-user-plus"></i> ({{ event.total_registration }})
                  </NuxtLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile / tablet cards -->
      <div class="space-y-3 2xl:hidden">
        <div v-for="event in events" :key="event.id" class="ui-card p-4">
          <div class="flex items-start justify-between gap-3">
            <h2 class="min-w-0 break-words text-base font-extrabold text-ink-900">{{ event.name }}</h2>
            <span
              v-if="event.published_at"
              class="shrink-0 rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700"
            >
              Published
            </span>
            <span v-else class="shrink-0 rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">
              Not Published
            </span>
          </div>
          <p v-if="event.published_at" class="mt-1 text-xs text-ink-500">{{ event.published_at }}</p>

          <div class="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Start Date</div>
              <div class="font-semibold text-ink-900">{{ event.started_date }}</div>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Duration</div>
              <div class="font-semibold text-ink-900">
                <span v-if="event.duration_months > 0">
                  {{ event.duration_months }} month{{ event.duration_months > 1 ? "s" : "" }}
                </span>
                {{ " " }}
                <span v-if="event.duration_days > 0">
                  {{ event.duration_days }} day{{ event.duration_days > 1 ? "s" : "" }}
                </span>
              </div>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Seats / Available</div>
              <div class="font-semibold text-ink-900">
                <template v-if="event.capacity">{{ event.capacity }} / {{ event.available_seats || "N/A" }}</template>
                <template v-else>Unlimited</template>
              </div>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Created At</div>
              <div class="font-semibold text-ink-900">
                {{ new Date(event.created_at).toLocaleDateString("en-GB") }}
              </div>
            </div>
          </div>

          <div class="mt-3 flex flex-wrap gap-2">
            <template v-if="!event.published_at">
              <button
                type="button"
                class="ui-btn-primary px-4 py-2 text-xs"
                :disabled="publishLoading"
                @click.prevent="() => publishNow(event.id)"
              >
                {{ publishLoading ? "Publishing..." : "Publish Now" }}
              </button>
              <NuxtLink
                class="ui-btn-outline px-4 py-2 text-xs"
                :to="publishLoading ? `` : `/event-list/${event.id}/publish-on-date`"
              >
                Schedule to Publish
              </NuxtLink>
            </template>
            <button
              v-else
              type="button"
              class="ui-btn-outline px-4 py-2 text-xs"
              :disabled="publishLoading"
              @click.prevent="() => unPublishNow(event.id)"
            >
              {{ publishLoading ? "Publishing..." : "Unpublish Now" }}
            </button>
            <NuxtLink :to="`/event-list/${event.id}/certificate-template`" class="ui-btn-outline px-4 py-2 text-xs">
              <i class="far fa-certificate"></i> Certificate
            </NuxtLink>
          </div>

          <div class="mt-3 flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3">
            <NuxtLink
              :to="`/event-list/${event.id}/show`"
              class="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700"
            >
              <i class="far fa-eye"></i> Show
            </NuxtLink>
            <NuxtLink
              :to="`/event-list/${event.id}/edit`"
              class="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700"
            >
              <i class="far fa-edit"></i> Edit
            </NuxtLink>
            <NuxtLink
              v-if="event.has_abstract_submission"
              :to="`/event-list/${event.id}/submitted-abstracts`"
              class="inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-3 py-1.5 text-xs font-bold text-ink-800"
            >
              <i class="far fa-file-alt"></i> Abstracts ({{ event?.total_abstract }})
            </NuxtLink>
            <NuxtLink
              :to="`/event-list/${event.id}/response`"
              class="inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-3 py-1.5 text-xs font-bold text-ink-800"
            >
              <i class="far fa-user-plus"></i> Registrations ({{ event.total_registration }})
            </NuxtLink>
          </div>
        </div>
      </div>
    </template>

    <UiEmpty v-else icon="fa-copy" message="No events found" />
  </div>
</template>
