<script setup lang="ts">
// লজিক আগের notice/Item.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps({
  notice: {
    type: Object,
    required: true,
  },
});

const { $swal } = useNuxtApp();

const downloadNoticeFile = () => {
  if (props.notice.file) {
    window.open(props.notice.file, "_blank");
  } else {
    $swal.fire("Error", "No file attached for this notice.", "error");
  }
};
</script>

<template>
  <div
    class="flex flex-col gap-4 rounded-2xl border border-ink-100 bg-white p-5 transition-all hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5 md:flex-row md:items-center md:p-6"
  >
    <span class="hidden size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 md:flex">
      <i class="far fa-bullhorn"></i>
    </span>
    <div class="min-w-0 flex-1">
      <p class="line-clamp-2 text-lg font-bold leading-snug text-ink-900">{{ notice.title }}</p>
      <p class="mt-1 text-xs font-semibold text-ink-600">
        <i class="far fa-calendar-alt mr-1.5"></i>{{
          new Date(notice.publish_date).toLocaleDateString("en-GB")
        }}
      </p>
    </div>
    <div class="flex shrink-0 flex-wrap gap-2">
      <button v-if="notice.file" type="button" class="ui-btn-primary px-4 py-2 text-xs" @click="downloadNoticeFile">
        <i class="far fa-file-download"></i> Download
      </button>
      <NuxtLink :to="`/notices/${notice.id}/show`" class="ui-btn-outline px-4 py-2 text-xs">
        <i class="far fa-eye"></i> Details
      </NuxtLink>
    </div>
  </div>
</template>
