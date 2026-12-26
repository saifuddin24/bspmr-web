<script setup lang="ts">
// লজিক আগের event/edit-properties.vue-র মতোই ($toast -> auto-import `toast`); শুধু ডিজাইন নতুন
import type { EventPropertyInput } from "~/libs/interfaces/event-property";

const props = defineProps({
  onSuccess: {
    type: Function,
    required: true,
  },
});

const route = useRoute();

const eventStore = useEventStore();

await useAsyncData("event", async () => await eventStore.fetchEvent(Number(route.params.id)));

const properties = ref<EventPropertyInput[]>(
  eventStore.event?.event_properties?.length > 0 ? eventStore.event?.event_properties : [],
);

const errors = ref<any>(null);
const loading = ref<boolean>(false);

const publish = ref(false);

const createEvent = async () => {
  errors.value = null;
  loading.value = true;

  try {
    await eventStore.updateEventProperties(Number(route.params.id), {
      properties: properties.value,
      publish: publish.value,
    } as any);

    toast.success("Event properties updated successfully." + (publish.value ? " Event is now published." : ""));
    props.onSuccess(eventStore.event);
  } catch (err: any) {
    errors.value = err.response.data.errors ?? [];

    toast.error(err.response.data.message || "Failed to edit event properties.");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="ui-card space-y-6 p-5 md:p-8">
    <div>
      <h2 class="text-2xl font-extrabold leading-tight text-ink-900">
        {{ eventStore.event?.name }}
      </h2>
      <p class="mt-2 text-sm font-semibold text-ink-600">
        <i class="far fa-calendar-alt mr-1"></i>
        Started:
        {{
          eventStore.event?.started_date
            ? new Date(eventStore.event?.started_date).toLocaleDateString("en-GB")
            : ""
        }}
      </p>
    </div>

    <div class="space-y-4 border-t border-ink-100 pt-6">
      <h3 class="text-lg font-extrabold text-ink-900">Event Registration Form Properties</h3>
      <p class="text-sm text-ink-600">These standard fields are always part of the registration form.</p>

      <div class="grid gap-4 md:grid-cols-2">
        <div>
          <label for="user_name" class="ui-label">Full Name (as per official documents)</label>
          <input id="user_name" type="text" disabled class="ui-input" />
        </div>
        <div>
          <label for="user_email" class="ui-label">Email Address</label>
          <input id="user_email" type="text" disabled class="ui-input" />
        </div>
        <div>
          <label for="user_phone" class="ui-label">Phone Number</label>
          <input id="user_phone" type="text" disabled class="ui-input" />
        </div>
        <div>
          <label for="user_designation" class="ui-label">Designation</label>
          <input id="user_designation" type="text" disabled class="ui-input" />
        </div>
        <div>
          <label for="user_institute" class="ui-label">Institute</label>
          <input id="user_institute" type="text" disabled class="ui-input" />
        </div>
      </div>
    </div>

    <div class="border-t border-ink-100 pt-6">
      <AdminEventPropertyInputManager v-model="properties" :errors="errors" />
    </div>

    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="button" class="ui-btn-primary" :disabled="loading" @click.prevent="createEvent">
        <span v-if="loading">Saving...</span>
        <span v-else>Save Event</span>
      </button>
    </div>

    <p v-if="errors && typeof errors === 'string'" class="text-sm text-red-600">
      {{ errors }}
    </p>
  </div>
</template>
