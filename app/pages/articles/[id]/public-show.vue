<script setup lang="ts">
// লজিক আগের articles/[id]/public-show.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const route = useRoute();
const articleStore = useArticleStore();

await useAsyncData(`article-${route.params.id}`, async () => {
  await articleStore.fetchArticle(Number(route.params.id));
  return articleStore.article;
});

const { article, loading, error } = storeToRefs(articleStore);
</script>

<template>
  <UiPageHero
    eyebrow="Article"
    title="Article Details"
    :crumbs="[{ label: 'Articles', to: '/articles/published' }, { label: 'Details' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="loading" />

      <UiEmpty v-else-if="error" tone="error" icon="fa-exclamation-circle" :message="`Error loading article: ${error}`" />

      <div v-else-if="article" class="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <!-- মূল কলাম -->
        <div class="min-w-0 space-y-6">
          <div class="ui-card p-6 md:p-8">
            <div class="flex flex-wrap items-center gap-3">
              <ArticleStatusBadge :status="article.status" />
              <span class="text-sm text-ink-500">
                <i class="far fa-calendar-alt mr-1"></i>
                {{ new Date(article.created_at).toLocaleDateString("en-GB") }}
              </span>
            </div>
            <h2 class="mt-5 text-2xl font-extrabold leading-snug text-ink-950 md:text-3xl">
              {{ article.title }}
            </h2>
            <p class="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-700 md:text-lg">
              {{ article.description }}
            </p>
          </div>

          <div v-if="article.tags && article.tags.length > 0" class="ui-card p-6 md:p-8">
            <h3 class="mb-4 flex items-center gap-2 text-lg font-bold text-ink-950">
              <i class="far fa-tags text-brand-600"></i>
              Tags
            </h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(tag, index) in article.tags"
                :key="index"
                class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700"
              >
                <i class="far fa-hashtag text-xs"></i>
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

        <!-- সাইডবার: লেখক + ফাইল -->
        <aside class="min-w-0 space-y-6 lg:sticky lg:top-24">
          <div class="ui-card p-6">
            <h3 class="mb-4 flex items-center gap-2 text-lg font-bold text-ink-950">
              <i class="far fa-user-edit text-brand-600"></i>
              Author Information
            </h3>
            <div class="flex items-start gap-4">
              <img
                :src="article.user?.photo || '/images/default-avatar.png'"
                alt="Author photo"
                class="size-14 shrink-0 rounded-full border border-ink-100 object-cover shadow-sm"
              />
              <div class="min-w-0">
                <h4 class="font-bold text-ink-950">
                  {{ article.user?.name || "Unknown Author" }}
                </h4>
                <p class="text-sm text-ink-600">
                  {{ article.user?.designation || "Unknown Designation" }}
                </p>
                <p class="mt-1 text-sm text-ink-500">
                  <i class="far fa-university mr-1"></i>
                  {{ article.user?.institute?.name || "Unknown Institute" }}
                </p>
              </div>
            </div>
          </div>

          <div class="ui-card p-6">
            <h3 class="mb-4 flex items-center gap-2 text-lg font-bold text-ink-950">
              <i class="far fa-paperclip text-brand-600"></i>
              Attachment
            </h3>
            <a
              v-if="article.file"
              :href="article.file"
              target="_blank"
              class="group flex items-center gap-4 rounded-xl border border-ink-100 bg-ink-50 p-4 transition-colors hover:border-brand-200"
            >
              <span class="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                <i class="far fa-file-alt text-lg"></i>
              </span>
              <span class="min-w-0">
                <span class="flex items-center gap-2 font-bold text-ink-950 group-hover:text-brand-700">
                  Download File
                  <i class="far fa-external-link-alt text-xs"></i>
                </span>
                <span class="block text-xs text-ink-500">Click to view/download</span>
              </span>
            </a>
            <p v-else class="flex items-center justify-center gap-2 rounded-xl bg-ink-50 p-4 text-sm text-ink-500">
              <i class="far fa-folder-open"></i>
              No file attached
            </p>
          </div>

          <NuxtLink to="/articles/published" class="ui-btn-outline w-full">
            <i class="far fa-list"></i>
            View All Articles
          </NuxtLink>
        </aside>
      </div>

      <UiEmpty v-else icon="fa-newspaper" message="Article not found." />
    </div>
  </section>
</template>
