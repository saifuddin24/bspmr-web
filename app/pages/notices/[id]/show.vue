<script setup lang="ts">
// লজিক আগের notices/[id]/show.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({ layout: "home" });

const route = useRoute();
const noticeStore = useNoticeStore();
const notice = ref<any>(null);
const loading = ref(true);

onMounted(async () => {
  await fetchNotice();
});

watch(
  () => route.params.id,
  async () => {
    await fetchNotice();
  }
);

async function fetchNotice() {
  try {
    loading.value = true;
    const id = Number(route.params.id);
    if (isNaN(id)) throw new Error("Invalid notice ID");

    await noticeStore.fetchNotice(id);
    notice.value = noticeStore.notice;

    if (!notice.value) {
      throw new Error("Notice not found");
    }
  } catch (error) {
    console.error("Failed to load notice:", error);
    showError({ statusCode: 404, message: "Notice not found" });
  } finally {
    loading.value = false;
  }
}

const downloadNoticeFile = () => {
  if (notice.value?.file) {
    window.open(notice.value.file, "_blank");
  }
};
</script>

<template>
  <UiPageHero
    eyebrow="Notices"
    title="Notice Details"
    :crumbs="[{ label: 'Notices', to: '/notices' }, { label: 'Details' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="loading" />

      <article v-else-if="notice" class="ui-card mx-auto max-w-4xl p-6 md:p-10">
        <h2 class="text-2xl font-extrabold leading-snug text-ink-900 md:text-3xl">{{ notice.title }}</h2>
        <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ink-100 pb-5">
          <span
            v-if="notice.type"
            class="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700"
          >
            <i class="far fa-tag mr-1.5"></i>
            {{ notice.type }}
          </span>
          <p class="text-sm text-ink-600">
            <i class="far fa-calendar-alt mr-1.5"></i>
            Published:
            {{
              new Date(notice.publish_date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            }}
          </p>
        </div>

        <div class="prose-bspmr mt-6" v-html="notice.description"></div>

        <div class="mt-8 flex flex-col gap-3 border-t border-ink-100 pt-6 sm:flex-row sm:justify-between">
          <NuxtLink to="/notices" class="ui-btn-outline">
            <i class="far fa-arrow-left"></i>
            Back to Notices
          </NuxtLink>
          <button v-if="notice.file" type="button" class="ui-btn-primary" @click="downloadNoticeFile">
            <i class="far fa-file-download"></i>
            Download File
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
