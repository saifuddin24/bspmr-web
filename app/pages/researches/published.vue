<script setup lang="ts">
// লজিক আগের researches/published.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const researchStore = useResearchStore();
const route = useRoute();
const router = useRouter();

const search = ref<string>(route.query.search?.toString() || "");
const tag = ref<string>(route.query.tag?.toString() || "");

const { data } = await useAsyncData("published-researches", async () => {
  const result = await researchStore.fetchPublishedResearches(null, {
    search: search.value,
    tag: tag.value,
  });
  return result ?? [];
});

const { researches, loading, error } = storeToRefs(researchStore);

if (Array.isArray(data)) {
  researchStore.researches = data;
}

const onSearchInput = async (val: string) => {
  const query = { ...route.query, search: val || undefined };
  router.replace({ path: route.path, query });

  await researchStore.fetchPublishedResearches(null, {
    search: search.value,
  });
};

watch(search, (newVal) => {
  if (!newVal.length) {
    onSearchInput(newVal);
  }
});
</script>

<template>
  <UiPageHero
    eyebrow="Knowledge"
    title="Published Researches"
    subtitle="Explore our collection of verified and published researches."
    :crumbs="[{ label: 'Researches' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <div class="mb-8 flex items-center justify-end">
        <UiSearch
          v-model="search"
          :min-length="3"
          placeholder="Search by title, tags"
          class="w-full md:w-96"
          @search="onSearchInput"
        />
      </div>

      <LoaderCommon v-if="loading" />

      <div v-else-if="researches.length > 0" class="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ResearchItem v-for="research in researches" :key="research.id" :research="research" />
      </div>

      <UiEmpty
        v-else
        icon="fa-flask"
        message="No research found. There are currently no published researches available."
      />
    </div>
  </section>
</template>
