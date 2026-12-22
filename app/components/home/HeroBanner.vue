<script setup lang="ts">
// ডেটা ও কী আগের Hero2.vue-র মতোই: সক্রিয় গ্যালারি ছবি
const galleryStore = useGalleryStore();

const { data: galleries } = await useAsyncData<any[]>(
  "galleries-active",
  () => galleryStore.fetchGalleries({ status: "Active" }),
  { default: () => [] },
);

const slides = computed<any[]>(() =>
  (Array.isArray(galleries.value) ? galleries.value : []).filter(
    (p) => p?.photo,
  ),
);

// নিজস্ব স্লাইডার (swiper ছাড়া)
const index = ref(0);
const paused = ref(false);
let timer: ReturnType<typeof setInterval> | null = null;

function go(i: number) {
  const n = slides.value.length;
  if (!n) return;
  index.value = (i + n) % n;
}

onMounted(() => {
  timer = setInterval(() => {
    if (!paused.value && slides.value.length > 1) go(index.value + 1);
  }, 4500);
});
onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
});

let startX = 0;
function onPointerDown(e: PointerEvent) {
  startX = e.clientX;
}
function onPointerUp(e: PointerEvent) {
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 40) go(index.value + (dx < 0 ? 1 : -1));
}

const highlights = [
  { icon: "fa-id-card", label: "Membership", text: "Join the national PM&R community", to: "/membership" },
  { icon: "fa-calendar-alt", label: "Events", text: "Conferences, CMEs and workshops", to: "/events" },
  { icon: "fa-user-md", label: "Find a Physiatrist", text: "Search by division, district, area", to: "/find-physiatrist" },
  { icon: "fa-book-medical", label: "Journal", text: "Read the official BSPMR journal", to: "/journal" },
];
</script>

<template>
  <section class="relative">
    <!-- background -->
    <div class="absolute inset-0 overflow-hidden bg-ink-900">
      <div class="absolute -right-24 -top-24 size-[30rem] rounded-full bg-brand-600/30 blur-3xl"></div>
      <div class="absolute -bottom-40 -left-24 size-[28rem] rounded-full bg-brand-600/15 blur-3xl"></div>
      <div
        class="absolute inset-0 opacity-[0.08]"
        style="background-image: radial-gradient(#fff 1px, transparent 1px); background-size: 22px 22px"
      ></div>
      <!-- ECG line -->
      <svg
        class="absolute inset-x-0 bottom-24 h-24 w-full text-brand-500/60 lg:bottom-28"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 56 H820 L850 56 L868 22 L896 88 L920 10 L944 56 H1180 L1205 56 L1220 38 L1240 70 L1258 56 H1440"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          vector-effect="non-scaling-stroke"
        />
      </svg>
    </div>

    <div class="wrap relative grid items-center gap-12 pb-40 pt-14 lg:grid-cols-12 lg:pb-44 lg:pt-20">
      <!-- text -->
      <div class="min-w-0 lg:col-span-6">
        <span
          class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-ink-100"
        >
          <span class="size-1.5 rounded-full bg-brand-400"></span>
          Serving PM&amp;R since 1995
        </span>
        <h1 class="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl">
          Advancing
          <span class="text-brand-400">rehabilitation medicine</span>
          in Bangladesh
        </h1>
        <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-200 md:text-lg">
          The Bangladesh Society of Physical Medicine and Rehabilitation brings
          together specialists, researchers and allied professionals for
          evidence-based, patient-centered care.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink
            to="/membership"
            class="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition-colors hover:bg-brand-700"
          >
            Become a Member
            <i class="far fa-arrow-right text-xs"></i>
          </NuxtLink>
          <NuxtLink
            to="/events"
            class="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
          >
            Explore Events
          </NuxtLink>
        </div>
      </div>

      <!-- slider -->
      <div class="min-w-0 lg:col-span-6">
        <div
          v-if="slides.length"
          class="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900 shadow-2xl ring-1 ring-white/10"
          @mouseenter="paused = true"
          @mouseleave="paused = false"
          @pointerdown="onPointerDown"
          @pointerup="onPointerUp"
        >
          <div
            class="flex transition-transform duration-700 ease-out"
            :style="{ transform: `translateX(-${index * 100}%)` }"
          >
            <figure
              v-for="(photo, i) in slides"
              :key="photo?.id || photo?.uuid || i"
              class="relative aspect-[4/3] min-w-full"
            >
              <img
                :src="photo.photo"
                :alt="photo.title || 'BSPMR gallery photo'"
                class="size-full select-none object-cover"
                draggable="false"
                :loading="i === 0 ? 'eager' : 'lazy'"
              />
              <figcaption
                v-if="photo.title || photo.description || photo.link"
                class="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink-950/90 via-ink-950/60 to-transparent p-5 pt-16 text-white"
              >
                <h2 v-if="photo.title" class="text-lg font-bold">{{ photo.title }}</h2>
                <p v-if="photo.description" class="mt-1 line-clamp-2 text-sm text-ink-100">
                  {{ photo.description }}
                </p>
                <a
                  v-if="photo.link"
                  :href="photo.link"
                  target="_blank"
                  rel="noopener"
                  class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-300 hover:text-brand-200"
                >
                  Learn More <i class="far fa-arrow-up-right text-xs"></i>
                </a>
              </figcaption>
            </figure>
          </div>

          <template v-if="slides.length > 1">
            <button
              type="button"
              aria-label="Previous slide"
              class="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 opacity-0 shadow-md transition-opacity hover:bg-white group-hover:opacity-100 focus:opacity-100"
              @click="go(index - 1)"
            >
              <i class="far fa-chevron-left"></i>
            </button>
            <button
              type="button"
              aria-label="Next slide"
              class="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 opacity-0 shadow-md transition-opacity hover:bg-white group-hover:opacity-100 focus:opacity-100"
              @click="go(index + 1)"
            >
              <i class="far fa-chevron-right"></i>
            </button>
            <div class="absolute right-4 top-4 flex gap-1.5">
              <button
                v-for="(_, i) in slides"
                :key="i"
                type="button"
                :aria-label="`Go to slide ${i + 1}`"
                :class="[
                  'h-1.5 rounded-full transition-all',
                  i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80',
                ]"
                @click="go(i)"
              />
            </div>
          </template>
        </div>

        <!-- গ্যালারি ছবি না থাকলে -->
        <div
          v-else
          class="flex aspect-[4/3] items-center justify-center rounded-3xl border border-white/10 bg-white/5 ring-1 ring-white/10"
        >
          <img src="/logo.png" alt="BSPMR" class="size-48 rounded-full shadow-2xl md:size-60" />
        </div>
      </div>
    </div>

    <!-- floating highlights -->
    <div class="wrap relative -mt-28 pb-2 lg:-mt-32">
      <div
        class="overflow-hidden rounded-3xl border-t-[3px] border-brand-600 bg-white shadow-2xl shadow-ink-900/15"
      >
        <div class="grid divide-ink-100 sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          <NuxtLink
            v-for="h in highlights"
            :key="h.to"
            :to="h.to"
            class="group flex items-start gap-4 border-b border-ink-100 p-6 transition-colors last:border-b-0 hover:bg-brand-50/60 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0"
          >
            <span
              class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"
            >
              <i :class="['far', h.icon]"></i>
            </span>
            <span>
              <span class="block font-[family-name:var(--font-heading)] text-base font-bold text-ink-900">
                {{ h.label }}
              </span>
              <span class="mt-0.5 block text-sm leading-snug text-ink-600">{{ h.text }}</span>
            </span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
