<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const articleStore = useArticleStore();

const loading = ref<boolean>(true);
const error = ref<string | null>(null);
const article = ref<any>(null);

const fetchArticleDetails = async () => {
  try {
    loading.value = true;
    await articleStore.fetchArticle(Number(route.params.id));
    article.value = articleStore.article;
  } catch (err: any) {
    error.value = err.message ?? "Failed to fetch article.";
  } finally {
    loading.value = false;
  }
};

onMounted(fetchArticleDetails);
</script>

<template>
  <div class="mx-auto w-full max-w-4xl space-y-6">
    <UiPanelHead
      title="Article Details"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Articles', to: '/my-articles' },
        { label: 'Show' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <MyArticleDetail :article="article" :loading="loading" :error="error" />
  </div>
</template>
