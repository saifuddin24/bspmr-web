<script setup lang="ts">
// লজিক আগের events/[eventId]/show.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const route = useRoute();
const id = route.params.eventId;
const store = useEventStore();
const { $swal } = useNuxtApp();

const loading = ref(true);
const registration = ref<any>(null);

onMounted(async () => {
  try {
    const res = await store.fetchEvent(id as any);
    registration.value = res;
    if (!store.event?.published_at) {
      await $swal.fire(
        "Unpublished",
        "Event is not available no more!",
        "error"
      );
      navigateTo("/events");
    }
  } finally {
    loading.value = false;
  }
});

const router = useRouter();
const { isAuthenticated, verify } = useAuthState();
const isAuthModalOpen = ref(false);
onMounted(verify);

const config = useRuntimeConfig();
const conferenceLink = computed(() =>
  String(id) === String(config.public.conferenceEventId) ? config.public.conferenceUrl : ""
);

const eventFormLink = computed<string>(() => {
  return `/events/${store.event?.id}/registrations/form`;
});

const handleRegisterClick = () => {
  if (isAuthenticated.value) {
    router.push(eventFormLink.value);
  } else {
    isAuthModalOpen.value = true;
  }
};

const formatDateTime = (dateString: string, timeString?: string) => {
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };

  if (timeString) {
    const [hours, minutes] = timeString.split(":");
    const date = new Date(dateString);
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleDateString("en-US", options);
  }

  return new Date(dateString).toLocaleDateString("en-US", options);
};

const formatTime12Hour = (timeString: string) => {
  if (!timeString) return "";
  const [hours, minutes] = timeString.split(":");
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};
</script>

<template>
  <UiPageHero
    eyebrow="Event"
    :title="(!loading && store.event?.name) || 'Event details'"
    :crumbs="[{ label: 'Events', to: '/events' }, { label: (!loading && store.event?.name) || 'Details' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <!-- Loading state -->
      <LoaderCommon v-if="loading" />

      <!-- Event content -->
      <div v-else class="grid items-start gap-8 lg:grid-cols-3">
        <div class="min-w-0 space-y-6 lg:col-span-2">
          <!-- Cover photo -->
          <div class="overflow-hidden rounded-3xl border border-ink-100 bg-white">
            <img
              v-if="store.event?.cover_photo"
              :src="store.event.cover_photo"
              class="h-64 w-full object-cover sm:h-80 lg:h-96"
              alt="Event cover"
            />
            <div
              v-else
              class="flex h-64 w-full items-center justify-center bg-ink-900 sm:h-80 lg:h-96"
            >
              <i class="far fa-calendar-alt text-6xl text-white/20"></i>
            </div>
          </div>

          <section class="ui-card p-6 md:p-8">
            <h2 class="mb-4 flex items-center gap-3 text-2xl font-bold text-ink-950">
              <span class="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <i class="far fa-info-circle"></i>
              </span>
              About This Event
            </h2>
            <div
              class="prose-bspmr whitespace-pre-line"
              v-html="store.event?.description"
            ></div>
          </section>

          <!-- Schedule section -->
          <section class="ui-card p-6 md:p-8">
            <h2 class="mb-4 flex items-center gap-3 text-2xl font-bold text-ink-950">
              <span class="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <i class="far fa-clock"></i>
              </span>
              Event Schedule
            </h2>
            <div class="flex items-start gap-4 rounded-2xl bg-ink-50 p-5">
              <div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                <i class="far fa-calendar-day"></i>
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-ink-950">Date &amp; Time</h3>
                <p class="mt-1 text-ink-600">
                  {{ formatDateTime(store.event?.started_date, store.event?.start_time) }}
                </p>
                <p v-if="store.event?.duration" class="mt-1 text-sm text-ink-600">
                  Duration: {{ store.event?.duration }}
                  {{ store.event?.duration > 1 ? "days" : "day" }}
                </p>
              </div>
            </div>
          </section>

          <!-- Registration Categories -->
          <section v-if="store.event?.registration_categories?.length" class="ui-card p-6 md:p-8">
            <h2 class="mb-4 flex items-center gap-3 text-2xl font-bold text-ink-950">
              <span class="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <i class="far fa-ticket-alt"></i>
              </span>
              Registration Options
            </h2>
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="category in store.event.registration_categories"
                :key="category.id"
                class="rounded-2xl border border-ink-100 bg-ink-50 p-4"
              >
                <h3 class="font-bold text-ink-950">{{ category.name }}</h3>
                <p class="mt-1 font-semibold text-brand-700">
                  {{ category.registration_currency }}
                  {{ category.registration_fee }}
                </p>
              </div>
            </div>
          </section>

          <!-- Location section -->
          <section v-if="store.event?.location" class="ui-card p-6 md:p-8">
            <h2 class="mb-4 flex items-center gap-3 text-2xl font-bold text-ink-950">
              <span class="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <i class="far fa-map-marked-alt"></i>
              </span>
              Event Location
            </h2>
            <div class="flex items-start gap-4 rounded-2xl bg-ink-50 p-5">
              <div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                <i class="far fa-map-marker-alt"></i>
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-ink-950">Venue</h3>
                <p class="mt-1 text-ink-600">{{ store.event?.location }}</p>
              </div>
            </div>

            <!-- Google Map Embed -->
            <div
              v-if="store.event?.google_map_link"
              class="mt-4 h-64 overflow-hidden rounded-2xl bg-ink-100"
            >
              <iframe
                :src="store.event.google_map_link"
                width="100%"
                height="100%"
                style="border: 0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div
              v-else
              class="mt-4 flex h-64 items-center justify-center rounded-2xl bg-ink-100 text-ink-400"
            >
              <i class="far fa-map text-4xl opacity-40"></i>
            </div>
          </section>
        </div>

        <!-- Right column - Registration card -->
        <aside class="lg:sticky lg:top-24">
          <div class="ui-card space-y-5 p-6">
            <div v-if="conferenceLink" class="grid gap-3 border-b border-ink-100 pb-5">
              <h3 class="text-xl font-bold text-ink-950">Conference Website</h3>
              <p class="text-sm text-ink-600">
                Speakers, scientific program, committees, venue and more.
              </p>
              <a
                :href="conferenceLink"
                target="_blank"
                rel="noopener"
                class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-ink-950"
              >
                <i class="far fa-globe"></i>
                Visit Conference Website
              </a>
            </div>

            <div class="grid gap-3">
              <h3 class="text-xl font-bold text-ink-950">Register Now</h3>

              <dl class="space-y-2 text-sm">
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-ink-600">Date:</dt>
                  <dd class="font-semibold text-ink-900">
                    {{ new Date(store.event?.started_date).toLocaleDateString() }}
                  </dd>
                </div>
                <div
                  v-if="store.event?.start_time"
                  class="flex items-center justify-between gap-3"
                >
                  <dt class="text-ink-600">Time:</dt>
                  <dd class="font-semibold text-ink-900">
                    {{ formatTime12Hour(store.event.start_time) }}
                  </dd>
                </div>
                <div
                  v-if="store.event?.duration"
                  class="flex items-center justify-between gap-3"
                >
                  <dt class="text-ink-600">Duration:</dt>
                  <dd class="font-semibold text-ink-900">
                    {{ store.event?.duration }}
                    {{ store.event?.duration > 1 ? "days" : "day" }}
                  </dd>
                </div>
              </dl>

              <!-- Seat Capacity -->
              <div v-if="store.event.capacity" class="rounded-xl bg-ink-50 px-4 py-3 text-sm text-ink-700">
                <p>Seat Limit: <b>{{ store.event.capacity }}</b></p>
                <p>Available Seats: <b>{{ store.event.available_seats }}</b></p>
              </div>

              <div>
                <button
                  v-if="store.event.available_seats === null || store.event.available_seats > 0"
                  type="button"
                  class="ui-btn-primary w-full py-3.5"
                  @click="handleRegisterClick"
                >
                  <i class="far fa-user-plus"></i>
                  Register Now
                </button>
                <p
                  v-if="store.event.available_seats === 0"
                  class="rounded-xl bg-red-50 p-3 text-center text-sm font-medium text-red-700"
                >
                  Registration quota is filled up. Registration is closed.
                </p>
              </div>
            </div>

            <!-- Abstract submission card -->
            <div
              v-if="store.event?.has_abstract_submission"
              class="grid gap-3 border-t border-ink-100 pt-5"
            >
              <h3 class="text-xl font-bold text-ink-950">Call for Abstracts</h3>
              <p class="text-sm text-ink-600">
                Submit your abstract for consideration in this event.
              </p>
              <NuxtLink
                :to="`/events/${store.event?.id}/abstracts/form`"
                class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-ink-950"
              >
                <i class="far fa-paper-plane"></i>
                Submit Abstract
              </NuxtLink>
            </div>

            <div class="border-t border-ink-100 pt-5">
              <h4 class="mb-3 text-sm font-semibold text-ink-900">Share this event:</h4>
              <div class="flex justify-center gap-3">
                <a href="#" aria-label="Share on Facebook" class="flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors hover:border-brand-600 hover:text-brand-600">
                  <i class="fab fa-facebook-f"></i>
                </a>
                <a href="#" aria-label="Share on Twitter" class="flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors hover:border-brand-600 hover:text-brand-600">
                  <i class="fab fa-twitter"></i>
                </a>
                <a href="#" aria-label="Share on LinkedIn" class="flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors hover:border-brand-600 hover:text-brand-600">
                  <i class="fab fa-linkedin-in"></i>
                </a>
                <a href="#" aria-label="Share by email" class="flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors hover:border-brand-600 hover:text-brand-600">
                  <i class="far fa-envelope"></i>
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <AuthModal
    :isOpen="isAuthModalOpen"
    @close="isAuthModalOpen = false"
    :target="eventFormLink"
  />
</template>
