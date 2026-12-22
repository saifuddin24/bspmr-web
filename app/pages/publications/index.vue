<script setup lang="ts">
// লজিক আগের publications/index.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const publicationStore = usePublicationStore();

await useAsyncData("publicationList", async () => {
  const result = await publicationStore.fetchActivePublications();
  return result ?? [];
});

const { publicationList, loading } = storeToRefs(publicationStore);
</script>

<template>
  <UiPageHero
    eyebrow="Library"
    title="Publications"
    :crumbs="[{ label: 'Publications' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="loading" />

      <UiEmpty v-else-if="publicationList.length === 0" icon="fa-book" message="No publications found" />

      <div v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <PublicationCard v-for="item in publicationList" :key="item.id" :publication="item" />
      </div>
    </div>
  </section>
</template>
