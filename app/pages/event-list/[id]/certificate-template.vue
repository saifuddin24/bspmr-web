<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

import { useRoute, useNuxtApp } from "#imports";
import { useCertificateStore } from "@/stores/certificate";
import { computed, onMounted, reactive, ref } from "vue";
import { useEventStore } from "@/stores/event";
import { storeToRefs } from "pinia";

const route = useRoute();
const eventId = route.params.id as string | number;

const store = useCertificateStore();
const eventStore = useEventStore();
const { event: activeEvent } = storeToRefs(eventStore);

const textIsEditable = ref(false);

// -------- Local state --------
const bgFile = ref<File | null>(null);
const bgPreview = ref<string | null>(null);

type SignerForm = {
  name: string;
  designation?: string | null;
  sort_order?: number;
  signatureFile?: File | null;
  signature_image_path?: string | null;
  signature_image_url?: string | null; // may be http url (server) or blob url (local preview)
};
const signers = reactive<SignerForm[]>([]);

// --- Preview editable fields ---
const demoName = ref("Participant Name");

function prettyDateLocal(d?: string | null) {
  if (!d) return "";
  const t = new Date(d);
  if (isNaN(t.getTime())) return "";
  return t.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
const eventTitle = computed(() => activeEvent.value?.name ?? "");
const eventDatePretty = computed(() =>
  prettyDateLocal(activeEvent.value?.started_date || null)
);

const previewSigners = computed(() =>
  [...signers].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
);

// ---------- Text settings (defaults + working copy + snapshot) ----------
const defaultSettings = {
  participation_text: "Participation Certificate",
  presented_to_text: "This certificate is proudly presented to:",
  recognition_text: "In recognition of participation in the event",
  arranged_by_text:
    "Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR)",
};

// reactive working copy (two-way bound to inputs & preview)
const certificateSettings = reactive({ ...defaultSettings });

// keep server snapshot to allow reset
const serverSnapshot = ref<Record<string, any>>({ ...defaultSettings });

// ---------- Fetch template + event ----------
onMounted(async () => {
  await Promise.all([
    (async () => {
      const res = await store.fetchTemplate(eventId);

      // Background (server URL হলে সরাসরি দেখাবে)
      bgPreview.value = res.template?.background_image_url || null;

      // Signers
      signers.splice(0);
      (res.signers || []).forEach((s) =>
        signers.push({
          name: s.name,
          designation: s.designation || "",
          sort_order: s.sort_order ?? 0,
          signatureFile: null,
          signature_image_path: s.signature_image_path || null,
          signature_image_url: s.signature_image_url || null, // server URL
        })
      );

      // Settings -> merge into working copy
      const incoming = {
        ...defaultSettings,
        ...(res?.settings || {}),
      };
      Object.keys(defaultSettings).forEach((k) => {
        (certificateSettings as any)[k] = (incoming as any)[k];
      });
      serverSnapshot.value = { ...incoming };
    })(),
    eventStore.fetchEvent(Number(eventId)),
  ]);

  textIsEditable.value = false;
});

// ---------- Handlers ----------
function onBgChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0] || null;
  bgFile.value = file;
  // Local preview: blob URL (কম্পোনেন্ট fallback দেখাবে, save দিলে server URL আসবে)
  bgPreview.value = file ? URL.createObjectURL(file) : bgPreview.value;
}

function addSigner() {
  signers.push({
    name: "",
    designation: "",
    sort_order: (signers.at(-1)?.sort_order ?? -1) + 1,
    signatureFile: null,
    signature_image_path: null,
    signature_image_url: null,
  });
}

function removeSigner(idx: number) {
  signers.splice(idx, 1);
}

function onSignerFile(idx: number, e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0] || null;
  const s = signers[idx];
  s.signatureFile = file;
  if (file) {
    // Local preview: blob URL (কম্পোনেন্টে placeholder থাকবে; save দিলে server URL হবে)
    s.signature_image_url = URL.createObjectURL(file);
    s.signature_image_path = null;
  }
}

// Text helpers
function useDefaults() {
  Object.assign(certificateSettings, defaultSettings);
}
function resetToServer() {
  Object.assign(certificateSettings, serverSnapshot.value);
}

async function saveTemplate() {
  const payload = {
    backgroundFile: bgFile.value || undefined,
    signers: signers.map((s) => ({
      name: s.name,
      designation: s.designation || "",
      sort_order: s.sort_order ?? 0,
      signatureFile: s.signatureFile || undefined,
      signature_image_path: s.signature_image_path || undefined,
    })),
    settings: certificateSettings, // <-- current working copy (will save defaults if unchanged)
  };
  await store.upsertTemplate(eventId, payload);

  textIsEditable.value = false;

  // refresh local previews from store
  const res = await store.fetchTemplate(eventId);
  bgPreview.value = res.template?.background_image_url || null;

  signers.splice(0);
  (res.signers || []).forEach((s) =>
    signers.push({
      name: s.name,
      designation: s.designation || "",
      sort_order: s.sort_order ?? 0,
      signatureFile: null,
      signature_image_path: s.signature_image_path || null,
      signature_image_url: s.signature_image_url || null, // now server URL
    })
  );

  // refresh server snapshot of settings
  const incoming = { ...defaultSettings, ...(res?.settings || {}) };
  Object.keys(defaultSettings).forEach((k) => {
    (certificateSettings as any)[k] = (incoming as any)[k];
  });
  serverSnapshot.value = { ...incoming };
}

// ---------- Use CertificateA4 (drop-in) ----------
const { $apiClient } = useNuxtApp();
const apiBase = computed(() =>
  (($apiClient?.defaults as any)?.baseURL || "").replace(/\/+$/, "")
);
const logoSrc = ref("/logo.png");
const verifyUrl = ref(""); // প্রিভিউতে চাইলে খালি
const qrDataUrl = ref<string | null>(null);

// helper
const isHttpUrl = (u?: string | null) => !!u && /^https?:\/\//i.test(u);

// bgResolved: শুধুমাত্র http/https হলে কম্পোনেন্টে পাঠাই, নইলে null (fallback)
const bgResolvedForComponent = computed(() => {
  return isHttpUrl(bgPreview.value) ? bgPreview.value : null;
});

// signers → কম্পোনেন্ট ফরম্যাটে (_img শুধুই http/https হলে)
const signersResolvedForComponent = computed(() =>
  previewSigners.value.map((s) => ({
    name: s.name,
    designation: s.designation || "",
    sort_order: s.sort_order ?? 0,
    _img: isHttpUrl(s.signature_image_url) ? s.signature_image_url : null,
  }))
);

// meta (প্রিভিউর জন্য ডামি কোড + স্টোরের event)
const previewMeta = computed(() => ({
  code: "XXXX-XXXX",
  event: {
    id: activeEvent.value?.id ?? 0,
    name: eventTitle.value,
    started_date: activeEvent.value?.started_date ?? null,
  },
  name_on_certificate: demoName.value,
  issued_at: null,
  has_file: false,
  download_url: "",
  template: undefined,
}));
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Certificate Template"
      :subtitle="activeEvent?.name"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Certificate Template' },
      ]"
    >
      <BackButton />
      <button type="button" class="ui-btn-primary" :disabled="store.tplSaving" @click="saveTemplate">
        <i class="far fa-save"></i>
        {{ store.tplSaving ? "Saving..." : "Save Template" }}
      </button>
    </UiPanelHead>

    <!-- Texts (editable & saved with template) -->
    <section class="ui-card p-5 md:p-8">
      <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 class="text-lg font-extrabold text-ink-900">Texts</h2>
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="ui-btn-outline px-4 py-2 text-xs"
            title="Revert to last saved values from server"
            @click="resetToServer"
          >
            Reset Changes
          </button>
          <button type="button" class="ui-btn-outline px-4 py-2 text-xs" title="Use BSPMR defaults" @click="useDefaults">
            Use Defaults
          </button>
        </div>
      </div>

      <div class="grid gap-5">
        <div>
          <label for="ct-participation" class="ui-label">Participation Title</label>
          <input
            id="ct-participation"
            v-model="certificateSettings.participation_text"
            type="text"
            class="ui-input text-center"
            placeholder="Participation Certificate"
          />
          <p class="mt-1 text-xs text-ink-500">
            হেডলাইনে যায় (e.g., “Participation Certificate”, “Certificate of Appreciation”)
          </p>
        </div>

        <div>
          <label for="ct-presented" class="ui-label">Presented To</label>
          <input
            id="ct-presented"
            v-model="certificateSettings.presented_to_text"
            type="text"
            class="ui-input text-center"
            placeholder="This certificate is proudly presented to:"
          />
          <p class="mt-1 text-xs text-ink-500">নাম লাইনের উপরের সাবহেড</p>
        </div>

        <div>
          <label for="ct-recognition" class="ui-label">Recognition Line</label>
          <input
            id="ct-recognition"
            v-model="certificateSettings.recognition_text"
            type="text"
            class="ui-input text-center"
            placeholder="In recognition of participation in the event"
          />
          <p class="mt-1 text-xs text-ink-500">ইভেন্টের শিরোনামের আগে ছোট লাইন</p>
        </div>

        <div>
          <label for="ct-arranged" class="ui-label">Arranged By</label>
          <input
            id="ct-arranged"
            v-model="certificateSettings.arranged_by_text"
            type="text"
            class="ui-input text-center"
            placeholder="Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR)"
          />
          <p class="mt-1 text-xs text-ink-500">সাইনেচারের আগে আয়োজকের নাম</p>
        </div>
      </div>
    </section>

    <!-- Signers -->
    <section class="ui-card p-5 md:p-8">
      <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 class="text-lg font-extrabold text-ink-900">Signers</h2>
        <button type="button" class="ui-btn-outline px-4 py-2" @click="addSigner">
          <i class="far fa-plus"></i> Add signer
        </button>
      </div>

      <UiEmpty v-if="signers.length === 0" icon="fa-signature" message="No signers yet. Click “Add signer”." />

      <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="(s, i) in signers" :key="i" class="min-w-0 space-y-3 rounded-xl border border-ink-100 bg-ink-50 p-4">
          <div class="flex flex-col items-center justify-center gap-2">
            <div
              class="flex h-24 w-full items-center justify-center overflow-hidden rounded-lg border border-ink-200 bg-white"
            >
              <img
                v-if="s.signature_image_url"
                :src="s.signature_image_url"
                alt="Signature"
                class="max-h-24 object-contain"
              />
              <span v-else class="text-xs text-ink-400">No signature</span>
            </div>
            <input
              type="file"
              accept="image/*"
              class="block w-full text-xs text-ink-600 file:mr-2 file:rounded-full file:border-0 file:bg-ink-900 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white"
              @change="onSignerFile(i, $event)"
            />
          </div>

          <div>
            <label class="ui-label">Name</label>
            <input v-model="s.name" type="text" class="ui-input bg-white" placeholder="e.g., Dr. Jane Doe" />
          </div>

          <div>
            <label class="ui-label">Designation</label>
            <input v-model="s.designation" type="text" class="ui-input bg-white" placeholder="e.g., Convener" />
          </div>

          <div>
            <label class="ui-label">Sort order</label>
            <input v-model.number="s.sort_order" type="number" min="0" class="ui-input bg-white" />
          </div>

          <div class="flex justify-end">
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-600 transition-colors hover:bg-red-100"
              @click="removeSigner(i)"
            >
              <i class="far fa-trash-alt"></i> Remove
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Background -->
    <section class="ui-card p-5 md:p-8">
      <h2 class="mb-5 text-lg font-extrabold text-ink-900">Background</h2>
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-[260px_1fr]">
        <div class="aspect-video w-full overflow-hidden rounded-xl border border-ink-100 bg-ink-50">
          <img v-if="bgPreview" :src="bgPreview" alt="Background" class="size-full object-cover" />
          <div v-else class="flex size-full items-center justify-center px-3 text-center text-sm text-ink-400">
            No background selected
          </div>
        </div>
        <div class="flex min-w-0 flex-col justify-between gap-3">
          <input
            type="file"
            accept="image/*"
            class="block w-full text-sm text-ink-600 file:mr-3 file:rounded-full file:border-0 file:bg-ink-900 file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-ink-800"
            @change="onBgChange"
          />
          <p class="text-xs text-ink-500">সুপারিশ: 3508×2480px (A4 @300dpi), PNG/JPG.</p>
          <p class="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-700">
            Note: লোকাল ফাইল সিলেক্ট করলে কম্পোনেন্টে fallback দেখাবে; Save দিলে server URL এ আপডেট হলে প্রিভিউতে
            ব্যাকগ্রাউন্ড/সিগনেচার দেখা যাবে।
          </p>
        </div>
      </div>
    </section>

    <!-- Live Preview (using CertificateA4 component) -->
    <section class="ui-card p-5 md:p-8">
      <h2 class="mb-5 text-lg font-extrabold text-ink-900">Live Preview (A4)</h2>

      <!-- A4 কম্পোনেন্ট ১১২৩px চওড়া, ছোট স্ক্রিনে স্ক্রল -->
      <div class="overflow-x-auto">
        <CertificateA4
          :meta="previewMeta"
          :bg-resolved="bgResolvedForComponent"
          :signers="signersResolvedForComponent"
          :certificate-settings="certificateSettings"
          :code="previewMeta.code"
          :api-base="apiBase"
          :logo-src="logoSrc"
          :qr-data-url="qrDataUrl"
          :verify-url="''"
          :landscape="true"
          :width="1123"
          :height="794"
          :top-offset-px="200"
        />
      </div>
    </section>
  </div>
</template>
