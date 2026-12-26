<script setup lang="ts">
// Article ডিটেইল (আগের components/article/show.vue-র একই ডেটা ও শর্ত); শুধু ডিজাইন নতুন
defineProps<{
  article: any;
  loading: boolean;
  error: string | null;
}>();
</script>

<template>
  <div>
    <LoaderCommon v-if="loading" />

    <UiEmpty v-else-if="error" tone="error" icon="fa-exclamation-circle" :message="`Error loading article: ${error}`" />

    <article v-else-if="article" class="ui-card space-y-8 p-5 md:p-8">
      <!-- Header -->
      <header class="flex flex-col gap-3 border-b border-ink-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div class="min-w-0">
          <h2 class="break-words text-2xl font-extrabold leading-tight text-ink-900 md:text-3xl">
            {{ article.title }}
          </h2>
          <p class="mt-2 text-sm text-ink-600">
            <i class="far fa-calendar-alt mr-1.5 text-brand-600"></i
            >{{ new Date(article.created_at).toLocaleDateString("en-GB") }}
          </p>
        </div>
        <MyArticleStatusBadge :status="article.status" class="shrink-0 self-start" />
      </header>

      <!-- Body -->
      <p class="whitespace-pre-line break-words text-base leading-relaxed text-ink-700">{{ article.description }}</p>

      <!-- Tags -->
      <section v-if="article.tags && article.tags.length > 0">
        <h3 class="mb-3 flex items-center gap-2 text-base font-extrabold text-ink-900">
          <i class="far fa-tags text-brand-600"></i> Tags
        </h3>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(tag, index) in article.tags"
            :key="index"
            class="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700"
          >
            <i class="far fa-hashtag mr-1 text-xs"></i>{{ tag }}
          </span>
        </div>
      </section>

      <!-- Note -->
      <section v-if="article.note" class="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <h3 class="mb-2 flex items-center gap-2 text-base font-extrabold text-ink-900">
          <i class="far fa-sticky-note text-amber-600"></i> Admin Note
        </h3>
        <p class="break-words text-sm italic text-ink-700">{{ article.note }}</p>
      </section>

      <!-- File -->
      <section>
        <h3 class="mb-3 flex items-center gap-2 text-base font-extrabold text-ink-900">
          <i class="far fa-paperclip text-brand-600"></i> Attachment
        </h3>
        <div v-if="article.file" class="flex items-center gap-4">
          <span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600">
            <i class="far fa-file-alt"></i>
          </span>
          <div>
            <a
              :href="article.file"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:underline"
            >
              Download File <i class="far fa-external-link-alt text-xs"></i>
            </a>
            <p class="mt-0.5 text-xs text-ink-600">Click to view/download</p>
          </div>
        </div>
        <div v-else class="rounded-xl bg-ink-50 p-4 text-center text-sm text-ink-600">
          <i class="far fa-folder-open mr-2"></i>No file attached
        </div>
      </section>

      <!-- Author -->
      <footer class="border-t border-ink-100 pt-6 text-sm text-ink-600">
        <p class="text-xs font-bold uppercase tracking-wide">Author</p>
        <div class="mt-3 flex gap-3">
          <img v-if="article.user?.photo" :src="article.user.photo" alt="" class="size-10 shrink-0 rounded-full object-cover" />
          <span v-else class="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-400">
            <i class="far fa-user"></i>
          </span>
          <div class="min-w-0">
            <p class="font-extrabold text-ink-900">{{ article.user?.name || "Unknown Author" }}</p>
            <p>{{ article.user?.designation || "Unknown Author" }}</p>
            <p>{{ article.user?.institute?.name || "Unknown Author" }}</p>
          </div>
        </div>
      </footer>
    </article>
  </div>
</template>
