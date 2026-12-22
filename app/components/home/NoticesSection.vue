<script setup lang="ts">
// লজিক আগের notice/3Items.vue ও notice/Item.vue-র মতোই
const noticeStore = useNoticeStore();
const { $swal } = useNuxtApp();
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

const downloadNoticeFile = (notice: any) => {
  if (notice.file) {
    window.open(notice.file, "_blank");
  } else {
    $swal.fire("Error", "No file attached for this notice.", "error");
  }
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB");
</script>

<template>
  <section class="bg-white py-20">
    <div class="wrap">
      <HomeSectionHead
        eyebrow="Announcements"
        title="Latest Notices"
        subtitle="Important announcements and circulars from BSPMR."
        link-label="See all notices"
        link-to="/notices"
      />

      <LoaderCommon v-if="loading" />

      <template v-else>
        <ul v-if="publishedNotices.length > 0" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <li
            v-for="notice in publishedNotices"
            :key="notice.id"
            class="flex flex-col rounded-2xl border border-ink-100 bg-ink-50 p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
          >
            <div class="flex items-center justify-between gap-3">
              <span class="flex size-11 items-center justify-center rounded-xl bg-white text-brand-600">
                <i class="far fa-bullhorn"></i>
              </span>
              <span class="text-xs font-semibold text-ink-600">
                <i class="far fa-calendar-alt mr-1"></i>{{ fmt(notice.publish_date) }}
              </span>
            </div>
            <p class="mt-4 line-clamp-2 grow text-lg font-bold leading-snug text-ink-900">
              {{ notice.title }}
            </p>
            <div class="mt-5 flex gap-2 border-t border-ink-100 pt-5">
              <button
                v-if="notice.file"
                type="button"
                class="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-600/25 transition-colors hover:bg-brand-700"
                @click="downloadNoticeFile(notice)"
              >
                <i class="far fa-file-download"></i> Download
              </button>
              <NuxtLink
                :to="`/notices/${notice.id}/show`"
                class="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-4 py-2 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"
              >
                <i class="far fa-eye"></i> Details
              </NuxtLink>
            </div>
          </li>
        </ul>
        <p v-else class="rounded-2xl border border-dashed border-ink-200 bg-ink-50 py-10 text-center text-sm text-ink-600">
          No published notices available.
        </p>
      </template>
    </div>
  </section>
</template>
