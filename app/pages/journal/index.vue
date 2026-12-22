<script setup lang="ts">
// লজিক/SEO আগের journal/index.vue-র মতোই; শুধু টেমপ্লেট নতুন (JournalShell-এর বদলে UiPageHero)
definePageMeta({ layout: "home" });

const { $apiClientPub } = useNuxtApp();
const route = useRoute();
const year = computed(() =>
  typeof route.query.year === "string" ? route.query.year : "",
);
const { data, status, error, refresh } = await useAsyncData(
  "journal-issues",
  async () => {
    const response = await $apiClientPub.get("/journals", {
      params: year.value ? { year: year.value } : {},
    });
    return response.data;
  },
  { watch: [year] },
);
const origin = journalSiteUrl(useRuntimeConfig().public.siteUrl);
const canonical = computed(() => `${origin}/journal${year.value ? `?year=${encodeURIComponent(year.value)}` : ''}`);
const seoTitle = computed(() => `${year.value ? `${year.value} Issues | ` : ''}BJPMR Journal | BSPMR`);
const seoDescription = computed(() => `Browse ${year.value ? `${year.value} issues` : 'current and past issues'} of the Bangladesh Journal of Physical Medicine and Rehabilitation. Read articles and download journal PDFs.`);
const seoImage = computed(() => data.value?.current?.cover_image ? new URL(data.value.current.cover_image, origin).href : `${origin}/logo.jpg`);
useSeoMeta({
  title: seoTitle, description: seoDescription, robots: () => error.value ? 'noindex, follow' : 'index, follow, max-image-preview:large',
  ogTitle: seoTitle, ogDescription: seoDescription, ogUrl: canonical, ogType: 'website', ogSiteName: 'BJPMR | BSPMR', ogImage: seoImage, ogImageAlt: 'BJPMR journal',
  twitterCard: 'summary_large_image', twitterTitle: seoTitle, twitterDescription: seoDescription, twitterImage: seoImage,
});
useHead(() => ({
  link: [{ key: 'canonical', rel: 'canonical', href: canonical.value }],
  script: [{ key: 'journal-list-schema', type: 'application/ld+json', innerHTML: journalJsonLd({
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: seoTitle.value, url: canonical.value,
    description: seoDescription.value,
    mainEntity: { '@type': 'ItemList', itemListElement: (data.value?.issues || []).filter((item: any) => item.status === 'Published').map((item: any, index: number) => ({ '@type': 'ListItem', position: index + 1, name: `${item.title} (${item.year})`, url: `${origin}/journal/${item.slug}` })) },
  }) }],
}));
if (error.value && import.meta.server) setResponseStatus(useRequestEvent()!, 503);

// ফিল্টার pill-এর ক্লাস: active = brand লাল
const pill = (active: boolean) =>
  [
    'cursor-pointer rounded-full border px-4 py-1.5 text-sm font-bold transition-colors',
    active
      ? 'border-brand-600 bg-brand-600 text-white shadow-md shadow-brand-600/25'
      : 'border-ink-200 bg-white text-ink-900 hover:border-ink-900',
  ];
</script>

<template>
  <UiPageHero
    eyebrow="Official journal of BSPMR · Open access · Peer-reviewed"
    title="Bangladesh Journal of Physical Medicine and Rehabilitation"
    subtitle="BJPMR · Published twice a year · Free to read and download"
    :crumbs="[{ label: 'Journal' }]"
  />

  <LoaderCommon v-if="status === 'pending'" class="wrap my-16" />

  <section v-else-if="error" class="py-16">
    <div class="wrap">
      <UiEmpty tone="error" icon="fa-exclamation-triangle" message="Unable to load journal issues.">
        <button type="button" class="ui-btn-outline" @click="refresh()">Try again</button>
      </UiEmpty>
    </div>
  </section>

  <template v-else>
    <!-- Current issue -->
    <section v-if="data?.current" class="py-16" aria-label="Current issue">
      <div class="wrap">
        <div class="ui-card flex flex-col items-center gap-8 p-6 sm:p-8 md:flex-row md:items-center md:gap-12 md:p-10">
          <JournalCover :src="data.current.cover_image" :title="data.current.title" size="lg" />
          <div class="min-w-0 max-w-2xl">
            <span class="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
              Current issue
            </span>
            <h2 class="mt-3 text-2xl font-extrabold text-ink-900 md:text-3xl">{{ data.current.title }}</h2>
            <p class="mt-2 text-sm font-semibold text-ink-600">
              {{ data.current.period }} {{ data.current.year }} · {{ data.current.articles_count }} articles
            </p>
            <p class="mt-4 leading-relaxed text-ink-700">{{ data.current.description }}</p>
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <NuxtLink :to="`/journal/${data.current.slug}`" class="ui-btn-primary">View Details</NuxtLink>
              <JournalPdfLink v-if="data.current.full_pdf" :href="data.current.full_pdf" label="View PDF" />
              <JournalPdfLink v-if="data.current.full_pdf" :href="data.current.full_pdf" label="Download" download />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- All issues -->
    <section :class="['py-16', data?.current ? 'bg-white' : '']">
      <div class="wrap">
        <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 class="text-2xl font-extrabold text-ink-900 md:text-3xl">All Issues</h2>
          <nav class="flex flex-wrap items-center gap-2" aria-label="Filter issues by year">
            <NuxtLink
              :to="{ path: '/journal' }"
              :aria-current="!year ? 'true' : undefined"
              :class="pill(!year)"
            >All</NuxtLink>
            <NuxtLink
              v-for="item in data?.years"
              :key="item"
              :to="{ path: '/journal', query: { year: item } }"
              :aria-current="year === String(item) ? 'true' : undefined"
              :class="pill(year === String(item))"
            >{{ item }}</NuxtLink>
          </nav>
        </div>

        <UiEmpty
          v-if="!data?.issues?.length"
          icon="fa-book-open"
          :message="`No journal issues available${year ? ` for ${year}` : ''}.`"
        />

        <div v-else class="overflow-hidden rounded-2xl border border-ink-100 bg-white">
          <article
            v-for="issue in data?.issues"
            :key="issue.id"
            class="flex flex-wrap items-center gap-5 border-b border-ink-100 px-5 py-5 last:border-b-0 md:flex-nowrap"
          >
            <JournalCover :src="issue.cover_image" :title="issue.title" size="sm" />
            <div class="min-w-0 flex-1 basis-[calc(100%-5.5rem)] md:basis-auto">
              <h3 class="text-lg font-bold text-ink-900">{{ issue.title }}</h3>
              <p class="text-sm font-semibold text-ink-600">
                {{ issue.period }} {{ issue.year }} ·
                {{ issue.status === "Published" ? `${issue.articles_count} articles` : "PDF not uploaded yet" }}
              </p>
              <p v-if="issue.description" class="mt-1 text-sm text-ink-700">{{ issue.description }}</p>
            </div>
            <div v-if="issue.status === 'Published'" class="flex shrink-0 flex-wrap items-center gap-2">
              <NuxtLink :to="`/journal/${issue.slug}`" class="ui-btn-primary px-4 py-2 text-xs">View Details</NuxtLink>
              <JournalPdfLink
                v-if="issue.full_pdf"
                :href="issue.full_pdf"
                class="px-4 py-2 text-xs"
                label="Download PDF"
                download
              />
            </div>
            <span v-else class="shrink-0 whitespace-nowrap text-sm font-bold text-ink-500">Coming soon</span>
          </article>
        </div>
      </div>
    </section>
  </template>
</template>
