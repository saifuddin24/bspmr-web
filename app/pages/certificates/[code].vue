<!-- pages/certificates/[code].vue -->
<script setup lang="ts">
// লজিক আগের certificates/[code].vue-র মতোই; শুধু টেমপ্লেট নতুন
import { useNuxtApp, useRoute } from "#imports";
import { useCertificateStore } from "@/stores/certificate";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

definePageMeta({ layout: "home" });

const route = useRoute();
const code = route.params.code as string;

const store = useCertificateStore();

/** ---------- Types (local) ---------- */
type TemplateFromMeta = {
  background_image_path: string | null;
  background_image_url: string | null;
  signers: Array<{
    name: string;
    designation?: string | null;
    sort_order?: number;
    signature_image_path?: string | null;
    signature_image_url?: string | null;
  }>;
};

type Meta = {
  code: string;
  event: { id: number | string; name: string; started_date?: string | null };
  name_on_certificate: string;
  issued_at: string | null;
  has_file: boolean;
  download_url: string;
  template?: TemplateFromMeta;
};

const meta = ref<Meta | null>(null);
// fetch শেষ হওয়ার আগে "পাওয়া যায়নি" ফ্ল্যাশ এড়াতে (শুধু দেখানোর জন্য)
const fetched = ref(false);
const certificateSettings = ref<Record<string, any>>({});

const loading = computed(() => store.loading);
const error = computed(() => store.error);

/** ---------- URL helpers ---------- */
const { $apiClient } = useNuxtApp();
const apiBase = computed(() =>
  (($apiClient?.defaults as any)?.baseURL || "").replace(/\/+$/, "")
);

const baseOrigin = computed(() => {
  try {
    const b = ($apiClient?.defaults as any)?.baseURL || window.location.origin;
    return new URL(b, window.location.origin).origin;
  } catch {
    return window.location.origin;
  }
});

// relative/absolute → absolute
function toAbsUrl(u?: string | null): string | null {
  if (!u) return null;
  if (/^https?:\/\//i.test(u)) return u;
  const rel = u.startsWith("/") ? u : `/${u}`;
  return `${baseOrigin.value}${rel}`;
}

// storage path → absolute (/storage/..)
function resolveStorageUrl(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("/storage/")) return toAbsUrl(path);
  if (path.startsWith("storage/")) return toAbsUrl(`/${path}`);
  return toAbsUrl(`/storage/${path.replace(/^public\//, "")}`);
}

// template from meta
const tplFromMeta = computed<TemplateFromMeta | null>(
  () => meta.value?.template || null
);

// background (resolved)
const bgResolved = computed<string | null>(() => {
  return (
    toAbsUrl(tplFromMeta.value?.background_image_url || null) ||
    resolveStorageUrl(tplFromMeta.value?.background_image_path || null)
  );
});

// signers (sorted + resolved image)
const tplSigners = computed(() => {
  const list = tplFromMeta.value?.signers || [];
  return [...list]
    .map((s) => ({
      ...s,
      _img:
        toAbsUrl(s.signature_image_url || null) ||
        resolveStorageUrl(s.signature_image_path || null),
    }))
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
});

/** ---------- Logo + QR ---------- */
const logoSrc = ref<string>("/logo.png");
const qrDataUrl = ref<string | null>(null);
const origin = ref<string>("");
const verifyUrl = computed(() =>
  origin.value ? `${origin.value}/certificates/${code}` : ""
);

/** ---------- Actions ---------- */
function onPrint() {
  window.print();
}

const certRef = ref<{ a4El?: HTMLElement } | null>(null);

// Export PDF (html2pdf.js) → use child exposed a4El
async function onExportPdf() {
  const target = certRef.value?.a4El as HTMLElement | undefined;
  if (!target) return;
  const html2pdf = (await import("html2pdf.js")).default;
  html2pdf()
    .set({
      margin: 0,
      filename: `certificate-${code}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        proxy: `${apiBase.value}/h2c-proxy`,
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "landscape" },
      pagebreak: { mode: ["avoid-all", "css", "legacy"] },
    })
    .from(target)
    .save();
}

// load meta (+template embedded) + build QR
onMounted(async () => {
  origin.value = window.location.origin;

  try {
    const QRCode = (await import("qrcode")).default;
    qrDataUrl.value = await QRCode.toDataURL(verifyUrl.value, {
      width: 224,
      margin: 0,
    });
  } catch (e) {
    console.error("QR gen failed", e);
    qrDataUrl.value = null;
  }

  const raw = await store.fetchCertificate(code);
  meta.value = raw as any as Meta;
  certificateSettings.value = raw?.template?.settings || {};
  fetched.value = true;
});

onBeforeUnmount(() => {
  // no global listeners now (moved into component)
});
</script>

<template>
  <!-- Top bar (screen only; UiPageHero নিজেই print:hidden) -->
  <UiPageHero
    eyebrow="Verification"
    title="Certificate"
    subtitle="Official BSPMR event certificate. Scan the QR code on it to verify authenticity."
    :crumbs="[{ label: 'Certificate' }]"
  >
    <button type="button" class="ui-btn-ghost-dark" @click="onPrint">
      <i class="far fa-print"></i> Print
    </button>
    <button type="button" class="ui-btn-primary" @click="onExportPdf">
      <i class="far fa-file-download"></i> Download PDF
    </button>
  </UiPageHero>

  <!-- px-3 = computeScale()-এর "innerWidth - 24" এর সাথে মেলানো -->
  <section class="px-3 py-10 print:p-0">
    <!-- Loading -->
    <div v-if="loading || !fetched" class="wrap"><LoaderCommon /></div>

    <!-- Error -->
    <div v-else-if="!meta" class="wrap">
      <UiEmpty tone="error" icon="fa-certificate" :message="error || 'সার্টিফিকেট পাওয়া যায়নি'" />
    </div>

    <!-- Reusable Certificate Component -->
    <CertificateA4
      v-else
      ref="certRef"
      :meta="meta"
      :bgResolved="bgResolved"
      :signers="tplSigners"
      :certificateSettings="certificateSettings"
      :code="code"
      :apiBase="apiBase"
      :logoSrc="logoSrc"
      :qrDataUrl="qrDataUrl"
      :verifyUrl="verifyUrl"
      :landscape="true"
      :width="1123"
      :height="794"
      :topOffsetPx="120"
    />
  </section>
</template>
