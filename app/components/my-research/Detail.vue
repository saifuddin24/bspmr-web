<script setup lang="ts">
// Research ডিটেইল (আগের components/research/show.vue-র একই ডেটা ও শর্ত); শুধু ডিজাইন নতুন
const props = defineProps<{
  research: any;
  loading: boolean;
  error: string | null;
}>();

const formattedDate = computed(() =>
  new Date(props.research?.created_at).toLocaleDateString("en-GB"),
);
</script>

<template>
  <div>
    <LoaderCommon v-if="loading" />

    <UiEmpty v-else-if="error" tone="error" icon="fa-exclamation-circle" :message="`Error loading research: ${error}`" />

    <article v-else-if="research" class="ui-card space-y-8 p-5 md:p-8">
      <!-- Header -->
      <header class="flex flex-col gap-3 border-b border-ink-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div class="min-w-0">
          <h2 class="break-words text-2xl font-extrabold leading-tight text-ink-900 md:text-3xl">
            {{ research.title }}
          </h2>
          <p class="mt-2 text-sm text-ink-600">
            <i class="far fa-calendar-alt mr-1.5 text-brand-600"></i>{{ formattedDate }}
          </p>
        </div>
        <MyResearchStatusBadge :status="research.status" class="shrink-0 self-start" />
      </header>

      <!-- Description -->
      <p class="whitespace-pre-line break-words text-base leading-relaxed text-ink-700">{{ research.description }}</p>

      <!-- Category -->
      <p class="text-sm font-semibold text-ink-600">
        <i class="far fa-folder mr-1.5 text-ink-400"></i>
        {{ research.category || "No category" }}
      </p>

      <!-- Tags -->
      <section v-if="research.tags?.length">
        <h3 class="mb-3 flex items-center gap-2 text-base font-extrabold text-ink-900">
          <i class="far fa-tags text-brand-600"></i> Tags
        </h3>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(tag, index) in research.tags"
            :key="index"
            class="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700"
          >
            <i class="far fa-hashtag mr-1 text-xs"></i>{{ tag }}
          </span>
        </div>
      </section>

      <!-- Publish Info -->
      <section v-if="research.publish_info">
        <h3 class="mb-3 flex items-center gap-2 text-base font-extrabold text-ink-900">
          <i class="far fa-bullhorn text-brand-600"></i> Publication Details
        </h3>
        <dl class="grid gap-3 rounded-xl bg-ink-50 p-4 text-sm sm:grid-cols-[10rem_1fr]">
          <dt class="font-bold text-ink-900">Where Published</dt>
          <dd class="text-ink-700">{{ research.publish_info.where_publish || "N/A" }}</dd>
          <dt class="font-bold text-ink-900">Published At</dt>
          <dd class="text-ink-700">
            {{
              research.publish_info.published_at
                ? new Date(research.publish_info.published_at).toLocaleDateString("en-GB")
                : "N/A"
            }}
          </dd>
          <dt class="font-bold text-ink-900">Reference Link</dt>
          <dd class="min-w-0 break-words text-ink-700">
            <a
              v-if="research.publish_info.reference_link"
              :href="research.publish_info.reference_link"
              target="_blank"
              rel="noopener"
              class="font-semibold text-brand-700 hover:underline"
              >{{ research.publish_info.reference_link }}</a
            >
            <span v-else>N/A</span>
          </dd>
        </dl>
      </section>

      <!-- File -->
      <section>
        <h3 class="mb-3 flex items-center gap-2 text-base font-extrabold text-ink-900">
          <i class="far fa-paperclip text-brand-600"></i> Attachment
        </h3>
        <div v-if="research.file" class="flex items-center gap-4">
          <span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600">
            <i class="far fa-file-alt"></i>
          </span>
          <div>
            <a
              :href="research.file"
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
          <img
            v-if="research.member?.user?.photo"
            :src="research.member.user.photo"
            alt=""
            class="size-10 shrink-0 rounded-full object-cover"
          />
          <span v-else class="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-400">
            <i class="far fa-user"></i>
          </span>
          <div class="min-w-0">
            <p class="font-extrabold text-ink-900">{{ research.member?.user?.name || "Unknown" }}</p>
            <p>{{ research.member?.user?.designation || "N/A" }}</p>
            <p>{{ research.member?.user?.institute?.name || "N/A" }}</p>
          </div>
        </div>
      </footer>
    </article>
  </div>
</template>
