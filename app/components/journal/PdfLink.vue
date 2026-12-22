<script setup lang="ts">
// লজিক আগের journal/PdfLink.vue-র মতোই (download-url API → window.location.assign); শুধু বাটন ডিজাইন নতুন
defineOptions({ inheritAttrs: false });
const props = defineProps<{
  href: string;
  label?: string;
  download?: boolean;
  primary?: boolean;
}>();
const { $apiClientPub } = useNuxtApp();
const config = useRuntimeConfig();
const loading = ref(false);
const error = ref('');
const buttonClasses = computed(() => (props.primary ? 'ui-btn-primary' : 'ui-btn-outline'));

async function downloadPdf() {
  if (loading.value) return;
  loading.value = true;
  error.value = '';
  try {
    const endpoint = new URL(props.href, window.location.origin);
    // Build the request URL explicitly from NUXT_API_BASE_URL.
    const path = endpoint.pathname.replace(/^\/api(?=\/)/, '').replace(/\/$/, '');
    const apiBase = String(config.public.NUXT_API_BASE_URL).replace(/\/+$/, '');
    const downloadEndpoint = `${apiBase}/api${path}/download-url`;
    const { data } = await $apiClientPub.get(downloadEndpoint, { timeout: 20000 });
    if (!data?.url) throw new Error('Download URL missing');
    const url = new URL(data.url, window.location.origin);
    if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid download URL');
    // S3's Content-Disposition header starts the download without fetching the PDF via JS.
    window.location.assign(url.href);
  } catch (err: any) {
    error.value = err.response?.status === 404
      ? 'This PDF is not available.'
      : 'Unable to get the download link. Please try again.';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <span class="inline-flex max-w-full flex-col items-start gap-1">
    <button
      v-if="download"
      v-bind="$attrs"
      type="button"
      :class="buttonClasses"
      :disabled="loading"
      :aria-busy="loading"
      :aria-label="label || 'Download PDF'"
      @click="downloadPdf"
    >
      <i :class="loading ? 'far fa-spinner animate-spin' : 'far fa-download'" aria-hidden="true"></i>
      {{ loading ? 'Getting link…' : label || 'PDF' }}
    </button>
    <a
      v-else
      v-bind="$attrs"
      :href="href"
      :class="buttonClasses"
      target="_blank"
      rel="noopener"
      :aria-label="label || 'View PDF'"
    >
      <i v-if="!primary" class="far fa-eye" aria-hidden="true"></i>{{ label || 'PDF' }}
    </a>
    <span v-if="error" role="alert" class="max-w-64 text-xs text-red-700">{{ error }}</span>
  </span>
</template>
