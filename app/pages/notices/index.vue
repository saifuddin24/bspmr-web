<script setup lang="ts">
// লজিক আগের notices/index.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const noticeStore = useNoticeStore();
const publishedNotices = ref<any[] | null>(null);

const loading = computed(() => noticeStore.loading);

onMounted(async () => {
  try {
    publishedNotices.value = await noticeStore.fetchPublishedNotices();
  } catch (err) {
    console.error("Failed to load published notices", err);
    publishedNotices.value = [];
  }
});
</script>

<template>
  <UiPageHero
    eyebrow="Announcements"
    title="Latest Published Notices"
    subtitle="Important announcements and circulars from BSPMR."
    :crumbs="[{ label: 'Notices' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="loading || publishedNotices === null" />

      <template v-else>
        <div v-if="publishedNotices.length > 0" class="mx-auto max-w-4xl space-y-4">
          <NoticeItem v-for="notice in publishedNotices" :key="notice.id" :notice="notice" />
        </div>
        <UiEmpty v-else icon="fa-bullhorn" message="No published notices available." />
      </template>
    </div>
  </section>
</template>
