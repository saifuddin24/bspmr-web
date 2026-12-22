<script setup lang="ts">
// লজিক আগের researches/[id]/public-show.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const route = useRoute();
const researchStore = useResearchStore();

await useAsyncData(`research-${route.params.id}`, async () => {
  await researchStore.fetchResearch(Number(route.params.id));
  return researchStore.research;
});

const { research, loading, error } = storeToRefs(researchStore);

const formatDate = (d?: string) => (d ? new Date(d).toLocaleDateString("en-GB") : "N/A");
</script>

<template>
  <UiPageHero
    eyebrow="Research"
    title="Research Details"
    :crumbs="[{ label: 'Researches', to: '/researches/published' }, { label: 'Details' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="loading" />

      <UiEmpty v-else-if="error" tone="error" icon="fa-exclamation-circle" :message="`Error loading research: ${error}`" />

      <div v-else-if="research" class="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <!-- মূল কলাম -->
        <div class="min-w-0 space-y-6">
          <div class="ui-card p-6 md:p-8">
            <div class="flex flex-wrap items-center gap-3">
              <ResearchStatusBadge :status="research.status" />
              <span class="text-sm text-ink-500">
                <i class="far fa-calendar-alt mr-1"></i>
                {{ new Date(research.created_at).toLocaleDateString("en-GB") }}
              </span>
            </div>
            <h2 class="mt-5 text-2xl font-extrabold leading-snug text-ink-950 md:text-3xl">
              {{ research.title }}
            </h2>
            <p class="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-700 md:text-lg">
              {{ research.description }}
            </p>
          </div>

          <div v-if="research.tags?.length" class="ui-card p-6 md:p-8">
            <h3 class="mb-4 flex items-center gap-2 text-lg font-bold text-ink-950">
              <i class="far fa-tags text-brand-600"></i>
              Tags
            </h3>
            <div class="flex flex-wrap gap-2">
              <NuxtLink
                v-for="(tag, index) in research.tags"
                :key="index"
                :to="`/researches/published?tag=${tag}`"
                class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-100"
              >
                <i class="far fa-hashtag text-xs"></i>
                {{ tag }}
              </NuxtLink>
            </div>
          </div>

          <div v-if="research.publish_info" class="ui-card p-6 md:p-8">
            <h3 class="mb-4 flex items-center gap-2 text-lg font-bold text-ink-950">
              <i class="far fa-bullhorn text-brand-600"></i>
              Publication Details
            </h3>
            <dl class="space-y-3 text-sm text-ink-700">
              <div class="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                <dt class="w-36 shrink-0 font-bold text-ink-900">Where Published</dt>
                <dd class="min-w-0">{{ research.publish_info.where_publish || "N/A" }}</dd>
              </div>
              <div class="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                <dt class="w-36 shrink-0 font-bold text-ink-900">Published At</dt>
                <dd class="min-w-0">{{ formatDate(research.publish_info.published_at) }}</dd>
              </div>
              <div class="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                <dt class="w-36 shrink-0 font-bold text-ink-900">Reference Link</dt>
                <dd class="min-w-0 break-words">
                  <a
                    v-if="research.publish_info.reference_link"
                    :href="research.publish_info.reference_link"
                    target="_blank"
                    class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
                  >
                    {{ research.publish_info.reference_link }}
                  </a>
                  <span v-else>N/A</span>
                </dd>
              </div>
            </dl>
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
                :src="research.member?.user?.photo || '/images/default-avatar.png'"
                alt=""
                class="size-14 shrink-0 rounded-full border border-ink-100 object-cover shadow-sm"
              />
              <div class="min-w-0">
                <h4 class="font-bold text-ink-950">
                  {{ research.member?.user?.name || "Unknown Author" }}
                </h4>
                <p class="text-sm text-ink-600">
                  {{ research.member?.user?.designation || "Unknown Designation" }}
                </p>
                <p class="mt-1 text-sm text-ink-500">
                  <i class="far fa-university mr-1"></i>
                  {{ research.member?.user?.institute?.name || "Unknown Institute" }}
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
              v-if="research.file"
              :href="research.file"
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

          <NuxtLink to="/researches/published" class="ui-btn-outline w-full">
            <i class="far fa-list"></i>
            View All Researches
          </NuxtLink>
        </aside>
      </div>

      <UiEmpty v-else icon="fa-flask" message="Research not found." />
    </div>
  </section>
</template>
