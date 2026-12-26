<script setup lang="ts">
// লজিক আগের event/AbstractShow.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps<{
  abstractResponse: any;
  loading: boolean;
  error: string | null;
}>();
</script>

<template>
  <div>
    <LoaderCommon v-if="loading" />

    <UiEmpty v-else-if="error" icon="fa-exclamation-circle" tone="error" message="Error loading article">
      <p class="text-sm">{{ error }}</p>
    </UiEmpty>

    <div v-else-if="abstractResponse" class="ui-card mx-auto max-w-4xl space-y-6 p-5 md:p-8">
      <!-- Header -->
      <div class="border-b border-ink-100 pb-4">
        <h2 class="break-words text-2xl font-extrabold leading-tight text-ink-900 md:text-3xl">
          {{ abstractResponse.title }}
        </h2>
        <p class="mt-2 text-sm text-ink-600">
          <i class="far fa-calendar-alt mr-1.5 text-brand-600"></i>
          {{ new Date(abstractResponse.created_at).toLocaleDateString("en-GB") }}
        </p>
      </div>

      <!-- Body (plain text, আগের মতোই) -->
      <p class="whitespace-pre-line break-words text-lg leading-relaxed text-ink-700">
        {{ abstractResponse.description }}
      </p>

      <!-- Tags -->
      <div v-if="abstractResponse.tags && abstractResponse.tags.length > 0">
        <h3 class="mb-3 flex items-center text-base font-extrabold text-ink-900">
          <i class="fas fa-tags mr-2 text-brand-600"></i>
          Tags
        </h3>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(tag, index) in abstractResponse.tags"
            :key="index"
            class="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700"
          >
            <i class="fas fa-hashtag mr-1 text-brand-400"></i>
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- Admin note -->
      <div v-if="abstractResponse.note" class="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <h3 class="mb-2 flex items-center text-base font-extrabold text-ink-900">
          <i class="fas fa-sticky-note mr-2 text-amber-500"></i>
          Admin Note
        </h3>
        <p class="italic text-ink-700">{{ abstractResponse.note }}</p>
      </div>

      <!-- File attachment -->
      <div>
        <h3 class="mb-3 flex items-center text-base font-extrabold text-ink-900">
          <i class="fas fa-paperclip mr-2 text-ink-500"></i>
          Attachment
        </h3>
        <div v-if="abstractResponse.file" class="flex items-center">
          <div class="shrink-0 rounded-xl bg-brand-50 p-3">
            <i class="fas fa-file-alt text-xl text-brand-600"></i>
          </div>
          <div class="ml-4">
            <a
              :href="abstractResponse.file"
              target="_blank"
              class="flex items-center font-bold text-brand-700 hover:underline"
            >
              Download File
              <i class="fas fa-external-link-alt ml-2 text-xs"></i>
            </a>
            <p class="mt-1 text-sm text-ink-500">Click to view/download</p>
          </div>
        </div>
        <div v-else class="rounded-xl bg-ink-50 p-4 text-center">
          <p class="flex items-center justify-center text-ink-500">
            <i class="far fa-folder-open mr-2"></i>
            No file attached
          </p>
        </div>
      </div>

      <!-- Author -->
      <div class="border-t border-ink-100 pt-4 text-sm text-ink-500">
        <p class="mb-2 font-bold uppercase tracking-wide">Author</p>
        <div class="flex items-center gap-3">
          <img
            v-if="abstractResponse.user?.photo"
            :src="abstractResponse.user?.photo"
            :alt="abstractResponse.user?.name || 'Author'"
            class="size-12 shrink-0 overflow-hidden rounded-full border border-ink-100 object-cover"
          />
          <div
            v-else
            class="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-400"
          >
            <i class="fas fa-user"></i>
          </div>
          <div class="min-w-0">
            <p class="break-words text-base font-extrabold text-ink-900">
              {{ abstractResponse.user?.name || "Unknown Author" }}
            </p>
            <p>{{ abstractResponse.user?.designation || "Unknown Author" }}</p>
            <p>
              {{ abstractResponse.user?.institute?.name || "Unknown Author" }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
