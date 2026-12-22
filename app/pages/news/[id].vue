<script setup lang="ts">
// লজিক আগের news/[id].vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const route = useRoute();
const router = useRouter();
const newsStore = useNewsStore();
const { $router } = useNuxtApp();

const { data } = await useAsyncData("news", async () => {
  await newsStore.fetchNews(Number(route.params.id));
  if (!newsStore.news) {
    $router.push("/news");
  }
  return newsStore.news;
});

useHead({
  title: data?.value?.title || "News Details",
  meta: [
    {
      name: "description",
      content: data?.value?.body
        ? data.value.body.replace(/<[^>]+>/g, "").slice(0, 160)
        : "Read latest news details.",
    },
    {
      property: "og:title",
      content: data?.value?.title || "News Details",
    },
    {
      property: "og:description",
      content: data?.value?.body
        ? data.value.body.replace(/<[^>]+>/g, "").slice(0, 160)
        : "Read latest news details.",
    },
    {
      property: "og:image",
      content: data?.value?.images?.length ? data.value.images[0] : "",
    },
  ],
});

const extractYoutubeId = (url: string) => {
  const regExp =
    /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|watch\?.+&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};
</script>

<template>
  <UiPageHero
    eyebrow="Latest News"
    title="News Details"
    :crumbs="[{ label: 'News', to: '/news' }, { label: 'Details' }]"
  >
    <!-- আগের BackButton-এর মতোই router.back() -->
    <button type="button" class="ui-btn-ghost-dark" @click="router.back()">
      <i class="far fa-arrow-left"></i> Back
    </button>
  </UiPageHero>

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="!data" />

      <article v-else class="ui-card mx-auto max-w-4xl space-y-8 p-6 md:p-10">
        <header>
          <h2 class="text-2xl font-extrabold leading-snug text-ink-900 md:text-3xl">{{ data.title }}</h2>
          <p class="mt-3 text-sm text-ink-600">
            <i class="far fa-calendar-alt mr-1.5 text-brand-600"></i>
            <b class="font-semibold text-ink-900">Published at:</b>
            {{ new Date(data.created_at).toLocaleDateString("en-GB") }}
          </p>
        </header>

        <!-- একটাই ছবি থাকলে বড় করে (পুরো কার্ড-প্রস্থে crop না করে) -->
        <img
          v-if="data.images?.length === 1"
          :src="data.images[0]"
          :alt="data.title"
          class="max-h-[28rem] w-full rounded-xl border border-ink-100 bg-ink-50 object-contain"
        />
        <div v-else-if="data.images?.length" class="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <img
            v-for="(img, index) in data.images"
            :key="index"
            :src="img"
            :alt="data.title"
            class="h-48 w-full rounded-xl border border-ink-100 object-cover"
          />
        </div>

        <div class="prose-bspmr" v-html="data.body"></div>

        <div v-if="data.videos?.length" class="space-y-4 border-t border-ink-100 pt-8">
          <h2 class="text-2xl font-bold text-ink-900">Videos</h2>

          <div class="grid gap-4 md:grid-cols-2">
            <div
              v-for="(video, index) in data.videos"
              :key="index"
              class="aspect-video overflow-hidden rounded-xl bg-ink-950"
            >
              <iframe
                v-if="extractYoutubeId(video)"
                :src="`https://www.youtube.com/embed/${extractYoutubeId(video)}`"
                frameborder="0"
                allowfullscreen
                class="size-full"
              ></iframe>

              <a
                v-else
                :href="video"
                target="_blank"
                class="flex size-full items-center justify-center break-all bg-ink-50 p-4 text-center text-sm font-semibold text-brand-700 hover:underline"
              >
                {{ video }}
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
