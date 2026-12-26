<script setup lang="ts">
// লজিক আগের notice/3Items.vue-র মতোই; শুধু ডিজাইন নতুন
const noticeStore = useNoticeStore();
const loading = ref(true);
const publishedNotices = ref<any[]>([]);

onMounted(async () => {
  loading.value = true;
  try {
    publishedNotices.value = await noticeStore.fetchPublishedNotices(3);
  } catch (err) {
    console.error("Failed to load published notices", err);
    publishedNotices.value = [];
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <section>
    <div class="mb-4 flex items-end justify-between gap-4 border-b border-ink-100 pb-3">
      <h2 class="text-xl font-extrabold text-ink-900">Latest Published Notices</h2>
      <NuxtLink to="/notices" class="group text-sm font-bold text-brand-700">
        See All
        <i class="far fa-arrow-right ml-1 text-xs transition-transform group-hover:translate-x-1"></i>
      </NuxtLink>
    </div>

    <LoaderCommon v-if="loading" />

    <template v-else>
      <div v-if="publishedNotices.length > 0" class="space-y-3">
        <NoticeItem v-for="notice in publishedNotices" :key="notice.id" :notice="notice" />
      </div>
      <UiEmpty v-else icon="fa-bullhorn" message="No published notices available." />
    </template>
  </section>
</template>
