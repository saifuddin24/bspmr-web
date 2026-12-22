<script setup lang="ts">
// লজিক আগের event/published/Card.vue-র মতোই
const props = defineProps<{
  event: Record<string, any>;
}>();

const router = useRouter();
const { isAuthenticated, verify } = useAuthState();
const isAuthModalOpen = ref(false);
onMounted(verify);

const eventFormLink = computed<string>(
  () => `/events/${props.event.id}/registrations/form`,
);

const handleRegisterClick = () => {
  if (isAuthenticated.value) {
    router.push(eventFormLink.value);
  } else {
    isAuthModalOpen.value = true;
  }
};

const date = computed(() => new Date(props.event.started_date));
const day = computed(() => date.value.getDate());
const month = computed(() =>
  // "default" locale সার্ভারে SEP, ব্রাউজারে SEPT দেয় → hydration mismatch; তাই en-US ফিক্সড
  date.value.toLocaleString("en-US", { month: "short" }).toUpperCase(),
);
const weekday = computed(() =>
  date.value.toLocaleDateString("en-US", { weekday: "long" }),
);
const hasSeats = computed(
  () => props.event.available_seats === null || props.event.available_seats > 0,
);
</script>

<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
  >
    <div class="flex items-center justify-between gap-3 bg-ink-50 px-6 py-4">
      <div class="flex items-center gap-3">
        <div
          class="flex size-14 flex-col items-center justify-center rounded-xl bg-brand-600 text-white"
        >
          <span class="text-xl font-extrabold leading-none">{{ day }}</span>
          <span class="mt-0.5 text-[11px] font-bold tracking-wider">{{ month }}</span>
        </div>
        <div>
          <p class="font-semibold text-ink-900">{{ weekday }}</p>
          <p v-if="event.location" class="text-xs text-ink-500">
            <i class="far fa-map-marker-alt mr-1 text-brand-500"></i>{{ event.location }}
          </p>
        </div>
      </div>
      <span
        v-if="event.duration"
        class="shrink-0 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-700"
      >
        {{ event.duration > 1 ? `${event.duration} days` : "1 day" }}
      </span>
    </div>

    <div class="flex grow flex-col p-6">
      <NuxtLink
        :to="`/events/${event.id}/show`"
        class="text-xl font-bold leading-snug text-ink-950 transition-colors hover:text-brand-700"
      >
        {{ event.name }}
      </NuxtLink>

      <div
        class="mt-3 line-clamp-3 grow text-sm leading-relaxed text-ink-600"
        v-html="event.description"
      ></div>

      <NuxtLink
        :to="`/events/${event.id}/show`"
        class="group/link mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"
      >
        Event details
        <i class="far fa-arrow-right text-xs transition-transform group-hover/link:translate-x-1"></i>
      </NuxtLink>

      <div
        v-if="event.capacity"
        class="mt-4 flex gap-6 rounded-xl bg-ink-50 px-4 py-3 text-xs text-ink-600"
      >
        <p>Seat limit: <strong class="text-ink-900">{{ event.capacity }}</strong></p>
        <p>Available: <strong class="text-ink-900">{{ event.available_seats }}</strong></p>
      </div>

      <div class="mt-5 flex flex-col gap-3 border-t border-ink-100 pt-5 sm:flex-row">
        <button
          v-if="hasSeats"
          type="button"
          class="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          @click="handleRegisterClick"
        >
          <i class="far fa-calendar-plus text-xs"></i>
          Register Now
        </button>
        <NuxtLink
          v-if="event?.has_abstract_submission"
          :to="`/events/${event?.id}/abstracts/form`"
          class="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink-200 px-5 py-2.5 text-sm font-semibold text-ink-800 transition-colors hover:border-ink-900 hover:bg-ink-950 hover:text-white"
        >
          <i class="far fa-paper-plane text-xs"></i>
          Submit Abstract
        </NuxtLink>
      </div>
    </div>
  </article>

  <AuthModal
    :isOpen="isAuthModalOpen"
    :target="eventFormLink"
    @close="isAuthModalOpen = false"
  />
</template>
