<script setup lang="ts">
// লজিক আগের article/Item.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps<{
  article: {
    id: number;
    title: string;
    status: string;
    tags: string[];
    file?: string;
    created_at: string;
  };
}>();

const formattedDate = computed(() =>
  new Date(props.article.created_at).toLocaleDateString("en-GB"),
);
</script>

<template>
  <article
    class="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
  >
    <div class="flex items-center justify-between gap-3">
      <ArticleStatusBadge :status="article.status" />
      <span class="text-xs font-semibold text-ink-500">{{ formattedDate }}</span>
    </div>

    <h3 class="mt-5 line-clamp-2 text-lg font-bold leading-snug text-ink-950">
      {{ article.title }}
    </h3>

    <div v-if="article.tags?.length" class="mt-3 flex flex-wrap gap-2">
      <span
        v-for="(tag, idx) in article.tags"
        :key="idx"
        class="rounded-2xl bg-ink-50 px-3 py-1 text-xs font-semibold text-ink-600"
      >
        {{ tag }}
      </span>
    </div>

    <div v-if="article.file" class="mt-4">
      <a
        :href="article.file"
        target="_blank"
        class="inline-flex items-center gap-2 text-sm font-semibold text-ink-700 transition-colors hover:text-brand-700"
      >
        <i class="far fa-file-alt"></i>
        View Attachment
      </a>
    </div>

    <div class="mt-auto pt-6">
      <NuxtLink
        :to="`/articles/${article.id}/public-show`"
        class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"
      >
        View Details
        <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
      </NuxtLink>
    </div>
  </article>
</template>
