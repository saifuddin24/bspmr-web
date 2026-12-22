<script setup lang="ts">
// লজিক আগের articles/published.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const articleStore = useArticleStore();

const { data } = await useAsyncData("published-articles", async () => {
  const result = await articleStore.fetchPublishedArticles();
  return result ?? [];
});

const { articles, loading } = storeToRefs(articleStore);

if (Array.isArray(data)) {
  articleStore.articles = data;
}
</script>

<template>
  <UiPageHero
    eyebrow="Knowledge"
    title="Published Articles"
    subtitle="Explore our curated collection of insightful and well-researched articles."
    :crumbs="[{ label: 'Articles' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="loading" />

      <div v-else-if="articles.length > 0" class="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ArticleItem v-for="article in articles" :key="article.id" :article="article" />
      </div>

      <UiEmpty
        v-else
        icon="fa-newspaper"
        message="No articles found. There are currently no published articles available."
      />
    </div>
  </section>
</template>
