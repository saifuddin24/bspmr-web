<script setup lang="ts">
// লজিক আগের news/index.vue-র মতোই (onMounted-এ fetch, ?search= URL sync); শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const newsStore = useNewsStore();
const route = useRoute();
const router = useRouter();
const search = ref<string>(route.query.search?.toString() || "");
// প্রথম fetch শেষ হওয়ার আগে "No news found" ঝলক না দেখানোর জন্য
const loaded = ref(false);

const onSearchInput = async (val: string) => {
  const query = { ...route.query, search: val || undefined };
  router.replace({ path: route.path, query });

  await newsStore.fetchPublishedNews({
    search: search.value,
  });
};

watch(search, (newVal) => {
  if (!newVal.length) {
    onSearchInput(newVal);
  }
});

onMounted(async () => {
  await newsStore.fetchPublishedNews({
    search: search.value,
  });
  loaded.value = true;
});
</script>

<template>
  <UiPageHero
    eyebrow="Stay informed"
    title="Latest News"
    :crumbs="[{ label: 'News' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <div class="mb-8 flex justify-end">
        <UiSearch
          v-model="search"
          :min-length="3"
          placeholder="Search by title"
          class="w-full md:w-96"
          @search="onSearchInput"
        />
      </div>

      <LoaderCommon v-if="newsStore.loading || !loaded" />

      <UiEmpty v-else-if="newsStore.newsList.length === 0" icon="fa-newspaper" message="No news found." />

      <div v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <NewsItem v-for="item in newsStore.newsList" :key="item.id" :news="item" />
      </div>
    </div>
  </section>
</template>
