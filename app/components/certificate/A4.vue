<!-- লজিক আগের certificate/A4.vue-র মতোই; শুধু পুরনো indigo/gray ক্লাস বদলানো হয়েছে -->
<script setup lang="ts">
import { useHead } from "#imports";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { rightLogos } from "~/libs/event-certificates-right-logs";
useHead({
  link: [
    {
      key: "gvibes-preconnect-1",
      rel: "preconnect",
      href: "https://fonts.googleapis.com",
    },
    {
      key: "gvibes-preconnect-2",
      rel: "preconnect",
      href: "https://fonts.gstatic.com",
      crossorigin: "",
    },
    {
      key: "gvibes-stylesheet",
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap",
    },
  ],
});


/** ---------- Types (same as your page) ---------- */
type TemplateSigner = {
  name: string;
  designation?: string | null;
  sort_order?: number;
  signature_image_path?: string | null;
  signature_image_url?: string | null;

  // resolved (parent will pass ready-to-use)
  _img?: string | null;
};

type TemplateFromMeta = {
  background_image_path: string | null;
  background_image_url: string | null;
  signers: Array<TemplateSigner>;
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

const props = defineProps<{
  /** certificate/meta data */
  meta: Meta;

  /** pre-resolved bg url (absolute) or null */
  bgResolved: string | null;

  /** signers with resolved _img (absolute) */
  signers: TemplateSigner[];

  /** misc display texts/settings from template */
  certificateSettings?: Record<string, any>;

  /** misc */
  code: string;
  apiBase: string; // for your /s3-file proxy, e.g. `${apiBase}/s3-file?url=...`
  logoSrc?: string; // default public/logo.png
  verifyUrl?: string; // certificate verify link
  qrDataUrl?: string | null; // pre-generated QR data URL or null

  /** layout control */
  landscape?: boolean; // default true
  width?: number; // px for screen canvas (landscape A4 @96dpi ~ 1123)
  height?: number; // px for screen canvas (landscape A4 @96dpi ~ 794)
  topOffsetPx?: number; // extra top space on page to consider for scaling
}>();

const A4 = {
  w: props.width ?? 1123,
  h: props.height ?? 794,
};

const a4Ref = ref<HTMLElement | null>(null);
const a4Scale = ref(1);

const a4WrapperStyle = computed(() => ({
  width: `${A4.w}px`,
  height: `${A4.h}px`,
  transform: `scale(${a4Scale.value})`,
  transformOrigin: "top left",
}));

function computeScale() {
  // Screen-fit scaling (non-print)
  const vw = window.innerWidth - 24;
  const usedTop = (props.topOffsetPx ?? 120) + 24;
  const vh = window.innerHeight - usedTop;
  const s = Math.min(vw / A4.w, vh / A4.h, 1);
  a4Scale.value = Number.isFinite(s) && s > 0 ? s : 1;
}

onMounted(() => {
  computeScale();
  window.addEventListener("resize", computeScale);
});
onBeforeUnmount(() => {
  window.removeEventListener("resize", computeScale);
});

/** Expose inner A4 element for html2pdf target */
defineExpose({
  a4El: a4Ref,
  reflow: computeScale,
  scale: a4Scale,
});

 
</script>

<template>
  <div
    class="relative w-full overflow-hidden print:block"
    :style="{ minHeight: 'calc(100vh - 120px)' }"
  >
    <div class="a4-wrapper relative box-border mx-auto" :style="a4WrapperStyle">
      <!-- Actual A4 canvas -->
      <section
        ref="a4Ref"
        class="a4-canvas overflow-hidden bg-white shadow-xl shadow-ink-900/10 print:shadow-none border border-ink-200"
        :style="
          bgResolved
            ? `background-image: url('${apiBase}/s3-file?url=${encodeURIComponent(
                bgResolved
              )}'); background-size: contain;`
            : ''
        "
      >
        <!-- Fallback background if no bgResolved -->
        <template v-if="!bgResolved">
          <div class="absolute inset-0 bg-white pointer-events-none">
            <div
              class="absolute inset-4 rounded-2xl border border-brand-300"
            ></div>
            <div
              class="absolute inset-0 bg-linear-to-br from-brand-50 via-white to-ink-100"
            ></div>
            <div
              class="absolute inset-10 rounded-xl border-4 border-dashed border-brand-200"
            ></div>
          </div>
        </template>

        <!-- Overlay: top (logo + QR) -->
        <div class="absolute w-full inset-0">
          <div class="flex w-full justify-between pt-14 px-20">
            <img
              v-if="logoSrc"
              :src="logoSrc || '/logo.png'"
              alt="Logo"
              class="size-20"
            />
            
            <div class="inline-flex gap-2">


                <a
                    v-if="qrDataUrl && verifyUrl"
                    :href="verifyUrl"
                    target="_blank"
                    rel="noopener"
                    class="text-center"
                >
                    <img
                        :src="qrDataUrl"
                        alt="Scan to verify"
                        class="size-20 bg-white p-2 mx-auto"
                    />
                    <p class="text-xs text-ink-500">Scan to verify</p>
                </a>
                <img
                    v-if="rightLogos[meta?.event?.id]"
                    :src="rightLogos[meta?.event?.id]"
                    alt="Logo"
                    class="w-24"
                />
            </div>

          </div>
        </div>

        <!-- Overlay: main body -->
        <div class="absolute top-10 inset-0 p-14">
          <div class="grid gap-4 text-center w-full">
            <div>
              <h2
                class="text-center text-6xl font-bold text-ink-700 uppercase"
              >
                Certificate
              </h2>
            </div>
            <p class="text-center text-xl font-bold text-ink-900">
              {{
                (certificateSettings &&
                  certificateSettings.participation_text) ||
                "For Participation"
              }}
            </p>
            <p>
              {{
                (certificateSettings &&
                  certificateSettings.presented_to_text) ||
                "This certificate is proudly presented to:"
              }}
            </p>

            <div>
              <div class="name-fancy text-5xl text-ink-950">
                {{ meta.name_on_certificate }}
              </div>
              <p class="text-ink-300">
                __________________________________________________________
              </p>
            </div>

            <div>
              <p class="text-sm tracking-wider text-ink-600">
                {{
                  (certificateSettings &&
                    certificateSettings.recognition_text) ||
                  "In recognition of participation in the event"
                }}
              </p>
              <h4 class="text-2xl font-bold text-ink-950">
                {{ meta.event?.name || "" }}
              </h4>
            </div>

            <div class="flex justify-center gap-2 text-sm text-ink-600">
              <i class="fas fa-calendar-alt"></i>
              <p>
                {{
                  meta.event?.started_date
                    ? new Date(meta.event.started_date).toLocaleDateString(
                        "en-GB"
                      )
                    : ""
                }}
              </p>
            </div>

            <p class="text-ink-300">
              __________________________________________________________
            </p>

            <div class="text-center">
              <p>Arranged by:</p>
              <p class="font-bold">
                {{
                  (certificateSettings &&
                    certificateSettings.arranged_by_text) ||
                  "Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR)"
                }}
              </p>
            </div>
          </div>
        </div>

        <!-- Signers -->
        <div class="absolute left-8 right-8 top-[155mm]">
          <div class="flex flex-wrap items-start justify-evenly gap-4">
            <div
              v-for="(s, i) in signers"
              :key="i"
              class="w-[50mm] text-center"
            >
              <img
                v-if="s._img"
                :src="`${apiBase}/s3-file?url=${encodeURIComponent(s._img)}`"
                alt="Signature"
                class="mx-auto h-14 object-contain"
              />
              <div
                v-else
                class="mx-auto h-14 flex items-center justify-center text-xs text-ink-400"
              >
                Signature
              </div>

              <div class="mt-2 border-b border-ink-500/70"></div>
              <div class="mt-1 font-semibold text-ink-900 text-sm">
                {{ s.name }}
              </div>
              <div class="text-xs text-ink-600">
                {{ s.designation || "" }}
              </div>
            </div>
          </div>
        </div>

        <!-- Verification footer -->
        <div
          class="absolute bottom-4 w-full text-xs flex justify-between px-14 text-ink-500"
        >
          <p class="text-xs">
            Verification Code:
            <span class="ml-1 font-mono tracking-wider">{{ meta.code }}</span>
          </p>
          <p>This certificate is generated by BSPMR website: www.bspmr.org</p>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.a4-canvas :where(*, *::before, *::after) {
  box-sizing: border-box;
}
.name-fancy {
  font-family: "Great Vibes", cursive;
}

/* Screen A4 canvas sizing (wrapper gets transform inline) */
.a4-canvas {
  width: 1123px;
  height: 794px;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  background: white;
}
</style>

<style>
@media print {
  @page {
    size: A4 landscape;
    margin: 0;
  }
  .a4-wrapper {
    transform: none !important;
  }
  .a4-canvas {
    width: 297mm !important;
    height: 210mm !important;
    box-shadow: none !important;
    border: none !important;
  }
}
</style>
