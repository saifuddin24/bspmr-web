<script setup lang="ts">
// লজিক/SEO আগের journal/[id].vue-র মতোই; শুধু টেমপ্লেট নতুন (JournalShell-এর বদলে UiPageHero)
definePageMeta({ layout: "home" });

const route = useRoute();
const { $apiClientPub } = useNuxtApp();
const { data: issue, status, error, refresh } = await useAsyncData(`journal-${route.params.id}`, async () => (await $apiClientPub.get(`/journals/${route.params.id}`)).data);
if (error.value || !issue.value) {
  const code = (error.value as any)?.response?.status || (error.value as any)?.statusCode;
  if (import.meta.server) setResponseStatus(useRequestEvent()!, code === 404 ? 404 : 503);
}
if (issue.value?.slug && route.params.id !== issue.value.slug) {
  await navigateTo({ path: `/journal/${issue.value.slug}`, query: route.query }, { replace: true, redirectCode: 301 });
}
const groups = computed(() => {
  const result: { category: string; articles: any[] }[] = [];
  for (const article of issue.value?.articles || []) {
    let group = result.find(g => g.category === article.category);
    if (!group) { group = { category: article.category, articles: [] }; result.push(group); }
    group.articles.push(article);
  }
  return result;
});
const documents = computed(() => [ { label: 'Cover', url: issue.value?.cover_pdf }, { label: 'Contents', url: issue.value?.contents_pdf }, { label: 'Editorial Board', url: issue.value?.committee_pdf } ].filter(item => item.url));
const origin = journalSiteUrl(useRuntimeConfig().public.siteUrl);
const canonical = computed(() => `${origin}/journal/${issue.value?.slug || encodeURIComponent(String(route.params.id))}`);
const seoTitle = computed(() => issue.value ? `${issue.value.title} (${issue.value.year}) | BJPMR Journal` : 'Journal issue unavailable | BJPMR');
const seoDescription = computed(() => journalDescription(issue.value?.description, issue.value ? `Read ${issue.value.title} (${issue.value.year}) of ${journalName}. Browse articles and download the full issue PDF.` : 'This journal issue is currently unavailable.'));
const seoImage = computed(() => issue.value?.cover_image ? new URL(issue.value.cover_image, origin).href : `${origin}/logo.jpg`);
useSeoMeta({
  title: seoTitle, description: seoDescription, robots: () => issue.value && !error.value ? 'index, follow, max-image-preview:large' : 'noindex, follow',
  ogTitle: seoTitle, ogDescription: seoDescription, ogUrl: canonical, ogType: 'article', ogSiteName: 'BJPMR | BSPMR', ogImage: seoImage,
  ogImageAlt: () => issue.value ? `${issue.value.title} (${issue.value.year}) cover` : 'BJPMR journal',
  articlePublishedTime: () => issue.value?.published_at || undefined, articleModifiedTime: () => issue.value?.updated_at || undefined,
  twitterCard: 'summary_large_image', twitterTitle: seoTitle, twitterDescription: seoDescription, twitterImage: seoImage,
});
useHead(() => ({
  link: [{ key: 'canonical', rel: 'canonical', href: canonical.value }],
  script: issue.value && !error.value ? [{ key: 'journal-issue-schema', type: 'application/ld+json', innerHTML: journalJsonLd(journalIssueSchema(issue.value, origin)) }] : [],
}));
</script>

<template>
  <UiPageHero
    eyebrow="Official journal of BSPMR"
    :title="issue ? `${issue.title} · ${issue.year}` : 'Issue details'"
    :subtitle="journalName"
    :crumbs="[{ label: 'Journal', to: '/journal' }, { label: issue?.title || 'Issue details' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="status === 'pending'" />

      <UiEmpty
        v-else-if="error"
        tone="error"
        icon="fa-exclamation-triangle"
        :message="(error as any).statusCode === 404 || (error as any).cause?.response?.status === 404 ? 'This journal issue is not available.' : 'Unable to load this issue.'"
      >
        <div class="flex flex-wrap justify-center gap-3">
          <button type="button" class="ui-btn-outline" @click="refresh()">Try again</button>
          <NuxtLink to="/journal" class="ui-btn-outline">All Issues</NuxtLink>
        </div>
      </UiEmpty>

      <template v-else-if="issue">
        <!-- Summary -->
        <div class="ui-card flex flex-col items-center gap-8 p-6 sm:p-8 md:flex-row md:items-start md:gap-10 md:p-10">
          <JournalCover :src="issue.cover_image" :title="issue.title" size="lg" />
          <div class="min-w-0 max-w-2xl">
            <p class="text-sm font-semibold text-ink-600">
              <b class="text-ink-900">Published:</b>&nbsp;<time :datetime="issue.published_at">{{ formatJournalDate(issue.published_at) }}</time>
              · {{ issue.articles_count }} articles
            </p>
            <p class="mt-4 leading-relaxed text-ink-700">{{ issue.description }}</p>
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <JournalPdfLink v-if="issue.full_pdf" :href="issue.full_pdf" label="View Full Issue" primary />
              <JournalPdfLink v-if="issue.full_pdf" :href="issue.full_pdf" label="Download" download />
              <NuxtLink to="/journal" class="ui-btn-outline"><i class="far fa-arrow-left"></i> All Issues</NuxtLink>
            </div>
          </div>
        </div>

        <!-- Contents -->
        <section
          v-if="documents.length || groups.length"
          class="ui-card mt-8 p-6 md:p-10"
          aria-label="Issue contents"
        >
          <div
            v-for="document in documents"
            :key="document.label"
            class="flex items-center justify-between gap-4 border-b border-ink-100 py-3 first:pt-0"
          >
            <span class="text-base font-bold text-ink-900">{{ document.label }}</span>
            <JournalPdfLink :href="document.url" label="PDF" download class="px-4 py-2 text-xs" />
          </div>

          <section v-for="group in groups" :key="group.category" class="mt-8 first:mt-0">
            <h3 class="border-b border-ink-100 pb-2 text-xl font-bold text-ink-900">{{ group.category }}</h3>
            <article
              v-for="article in group.articles"
              :id="`article-${article.id}`"
              :key="article.id"
              class="border-b border-ink-100 py-5 last:border-b-0"
            >
              <h4 class="text-lg font-semibold leading-snug">
                <a
                  v-if="article.pdf"
                  :href="article.pdf"
                  target="_blank"
                  rel="noopener"
                  class="text-brand-700 hover:text-brand-800 hover:underline"
                >{{ article.title }}</a>
                <span v-else class="text-ink-900">{{ article.title }}</span>
              </h4>
              <p class="mt-1 text-sm text-ink-600">{{ article.authors }}</p>
              <div class="mt-3 flex items-center justify-between gap-4">
                <JournalPdfLink v-if="article.pdf" :href="article.pdf" label="PDF" download class="px-4 py-2 text-xs" />
                <span v-else class="text-sm text-ink-500">PDF not available</span>
                <span v-if="article.page_start" class="text-sm font-semibold text-ink-600">
                  {{ article.page_start }}<template v-if="article.page_end && article.page_end !== article.page_start">–{{ article.page_end }}</template>
                </span>
              </div>
            </article>
          </section>
        </section>
        <p v-else class="mt-8 rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-10 text-center text-sm text-ink-600">
          Individual article files have not been added yet. You can read the full issue above.
        </p>
      </template>
    </div>
  </section>
</template>
