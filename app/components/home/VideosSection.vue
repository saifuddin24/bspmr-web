<script setup lang="ts">
// লজিক আগের video/items.vue-র মতোই (count = 2)
const props = withDefaults(defineProps<{ count?: number }>(), { count: 2 });

const videoStore = useVideoStore();
const loading = ref(true);
const selectedVideo = ref<any>(null);
const showModal = ref(false);
const iframeLoading = ref(true);

onMounted(async () => {
  loading.value = true;
  try {
    await videoStore.fetchVideos(props.count);
  } catch (err) {
    console.error("Failed to load videos", err);
  } finally {
    loading.value = false;
  }
});

function getEmbedUrl(url: string): string {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") && u.searchParams.get("v")) {
      return `https://www.youtube.com/embed/${u.searchParams.get("v")}`;
    }
    if (u.hostname === "youtu.be") {
      return `https://www.youtube.com/embed/${u.pathname.split("/")[1]}`;
    }
    if (u.pathname.startsWith("/shorts/")) {
      return `https://www.youtube.com/embed/${u.pathname.split("/")[2]}`;
    }
    if (u.pathname.startsWith("/embed/")) return url;
    return url;
  } catch {
    return url;
  }
}

function extractYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") && u.searchParams.get("v")) {
      return u.searchParams.get("v");
    }
    if (u.hostname === "youtu.be") return u.pathname.split("/")[1] ?? null;
    if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] ?? null;
    if (u.pathname.startsWith("/embed/")) return u.pathname.split("/")[2] ?? null;
    const match = url.match(/[A-Za-z0-9_-]{11}/);
    return match ? match[0] : null;
  } catch {
    return null;
  }
}

function getYoutubeThumbnail(url: string): string {
  const id = extractYouTubeId(url);
  return id
    ? `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    : "https://via.placeholder.com/480x360?text=No+Thumbnail";
}

function openVideoModal(video: any) {
  selectedVideo.value = { ...video, embedUrl: getEmbedUrl(video.link) };
  showModal.value = true;
  iframeLoading.value = true;
}

function closeModal() {
  showModal.value = false;
  selectedVideo.value = null;
}

function onKey(e: KeyboardEvent) {
  if (e.key === "Escape" && showModal.value) closeModal();
}
onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>

<template>
  <section v-if="videoStore.videos.length > 0" class="py-20">
    <div class="wrap">
      <HomeSectionHead
        eyebrow="Watch"
        title="Latest Videos"
        subtitle="Recent talks, workshops and highlights from BSPMR."
        link-label="See all videos"
        link-to="/videos"
      />

      <LoaderCommon v-if="loading" />

      <div class="grid gap-6 md:grid-cols-2">
        <article
          v-for="video in videoStore.videos"
          :key="video.id"
          class="group overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/5"
        >
          <button
            type="button"
            class="relative block w-full text-left"
            :aria-label="`Play ${video.title}`"
            @click="openVideoModal(video)"
          >
            <img
              :src="video.thumbnail || getYoutubeThumbnail(video.link)"
              :alt="video.title"
              class="aspect-video w-full object-cover"
            />
            <span class="absolute inset-0 flex items-center justify-center bg-ink-950/30 transition-colors group-hover:bg-ink-950/40">
              <span class="flex size-16 items-center justify-center rounded-full bg-white text-brand-600 shadow-lg transition-transform group-hover:scale-110">
                <i class="fas fa-play ml-0.5 text-lg"></i>
              </span>
            </span>
          </button>
          <!-- padding বাইরের div এ, line-clamp ভেতরের h3 এ: নাহলে ৩য় লাইন padding এর ভেতর দেখা যায় -->
          <div class="p-5">
            <h3 class="line-clamp-2 text-lg font-bold leading-snug text-ink-900">
              {{ video.title }}
            </h3>
          </div>
        </article>
      </div>
    </div>
  </section>

  <Teleport to="body">
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/80 px-4 backdrop-blur-xs"
      @click.self="closeModal"
    >
      <div class="relative aspect-video w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl">
        <button
          type="button"
          class="absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-full bg-white/90 text-ink-900 hover:bg-white"
          aria-label="Close video"
          @click="closeModal"
        >
          <i class="far fa-times"></i>
        </button>
        <div
          v-if="iframeLoading"
          class="absolute inset-0 z-10 flex items-center justify-center text-white"
        >
          <i class="fas fa-spinner fa-spin text-2xl"></i>
        </div>
        <iframe
          v-if="selectedVideo"
          class="size-full"
          :src="selectedVideo.embedUrl"
          frameborder="0"
          allowfullscreen
          @load="iframeLoading = false"
        ></iframe>
      </div>
    </div>
  </Teleport>
</template>
