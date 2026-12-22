<script setup lang="ts">
// ডেটা/মেটা আগের academic-activities/[id].vue-র মতোই
definePageMeta({ layout: "home" });

const route = useRoute();
const academicActivitiesStore = useAcademicActivitiesStore();
const { $router } = useNuxtApp();

const { data, error } = await useAsyncData("academic-activites", async () => {
  await academicActivitiesStore.fetchAcademicActivities(Number(route.params.id));
  if (!academicActivitiesStore.academicActivities) {
    $router.push("/academic-activities");
  }
  return academicActivitiesStore.academicActivities;
});

useHead({
  title: data?.value?.title || "Academic Activities Details",
  meta: [
    {
      name: "description",
      content: data?.value?.body
        ? data.value.body.replace(/<[^>]+>/g, "").slice(0, 160)
        : "Read latest news details.",
    },
    {
      property: "og:title",
      content: data?.value?.title || "Academic Activities Details",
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
    eyebrow="Academic Activities"
    :title="data?.title || 'Academic Activities Details'"
    :crumbs="[{ label: 'Academic Activities', to: '/academic-activities' }, { label: 'Details' }]"
  >
    <NuxtLink to="/academic-activities" class="ui-btn-ghost-dark">
      <i class="far fa-arrow-left text-xs"></i> Back
    </NuxtLink>
  </UiPageHero>

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="!data" />

      <article v-else class="ui-card mx-auto max-w-4xl space-y-6 p-6 md:p-10">
        <p class="text-sm text-ink-600">
          <i class="far fa-calendar mr-1.5 text-brand-600"></i>
          <b class="font-semibold text-ink-900">Published at:</b>
          {{ new Date(data.created_at).toLocaleDateString("en-GB") }}
        </p>

        <div v-if="data.images?.length" class="grid gap-4 md:grid-cols-3">
          <img
            v-for="(img, index) in data.images"
            :key="index"
            :src="img"
            alt="Academic activity image"
            class="h-48 w-full rounded-xl border border-ink-100 object-cover"
          />
        </div>

        <div class="prose-bspmr" v-html="data.body"></div>

        <div v-if="data.videos?.length" class="space-y-4 border-t border-ink-100 pt-6">
          <h2 class="text-xl font-bold text-ink-950">Videos</h2>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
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
                rel="noopener"
                class="flex size-full items-center justify-center bg-ink-50 p-4 text-center text-sm font-semibold text-brand-700 hover:underline"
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
