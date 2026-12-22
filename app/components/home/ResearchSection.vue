<script setup lang="ts">
// ডেটা ফেচ আগের home/Research.vue-র মতোই
const researchStore = useResearchStore();

await useAsyncData("published-researches", async () => {
  const result = await researchStore.fetchPublishedResearches(6);
  return result ?? [];
});

const { researches, loading } = storeToRefs(researchStore);

const initial = (name?: string) => (name || "?").trim().charAt(0).toUpperCase();
</script>

<template>
  <section class="bg-white py-20">
    <div class="wrap">
      <HomeSectionHead
        eyebrow="Knowledge"
        title="Published Research"
        subtitle="Explore our collection of verified and published research."
        link-label="View all researches"
        link-to="/researches/published"
      />

      <LoaderCommon v-if="loading" />

      <div v-else-if="researches.length > 0" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="research in researches"
          :key="research.id"
          :to="`/researches/${research.id}/public-show`"
          class="group flex flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
        >
          <div class="flex items-center gap-3">
            <img
              v-if="research.member?.user?.photo"
              :src="research.member.user.photo"
              alt=""
              class="size-11 rounded-full border border-ink-100 object-cover"
            />
            <span
              v-else
              class="flex size-11 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-700"
            >
              {{ initial(research.member?.user?.name) }}
            </span>
            <div class="min-w-0">
              <h4 class="truncate text-sm font-bold text-ink-950">
                {{ research.member?.user?.name || "Unknown Author" }}
              </h4>
              <p class="truncate text-xs text-ink-500">
                {{ research.member?.user?.designation || "Unknown Designation" }}
              </p>
            </div>
          </div>

          <h3
            class="mt-5 line-clamp-2 text-lg font-bold leading-snug text-ink-950 transition-colors group-hover:text-brand-700"
          >
            {{ research.title }}
          </h3>
          <p class="mt-2 line-clamp-3 grow text-sm leading-relaxed text-ink-600">
            {{ research.description }}
          </p>
          <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
            View details
            <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
          </span>
        </NuxtLink>
      </div>

      <div v-else class="rounded-2xl border border-dashed border-ink-200 bg-white py-14 text-center">
        <i class="far fa-flask text-3xl text-ink-300"></i>
        <h3 class="mt-3 font-semibold text-ink-800">No research found</h3>
        <p class="mt-1 text-sm text-ink-500">
          There are currently no published researches available.
        </p>
      </div>
    </div>
  </section>
</template>
