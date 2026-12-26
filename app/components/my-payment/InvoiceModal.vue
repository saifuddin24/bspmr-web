<script setup lang="ts">
// লজিক আগের payment/Invoice/Modal.vue-র মতোই; শুধু ডিজাইন নতুন
import { ref, nextTick } from "vue";

const props = defineProps({
  open: { type: Boolean, default: false },
  invoice: { type: Object as () => any, default: null },
  loading: { type: Boolean, default: false },
});

const emit = defineEmits(["update:open", "close"]);

const close = () => {
  emit("update:open", false);
  emit("close");
};

const fmtAmount = (amt: number | string, cur?: string) => {
  const n = Number(amt || 0);
  const currency = (cur || "BDT").toUpperCase();
  const symbol = currency === "BDT" ? "৳" : currency + " ";
  return `${symbol} ${n.toLocaleString("en-BD", { maximumFractionDigits: 2 })}`;
};

/** ===== Save as Photo (PNG) ===== */
const captureEl = ref<HTMLElement | null>(null);

// Ensure all images inside element are loaded before capture
const ensureImagesLoaded = async (el: HTMLElement) => {
  const imgs = Array.from(el.querySelectorAll("img"));
  await Promise.all(
    imgs.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          })
    )
  );
};

const saveAsPhoto = async () => {
  if (props.loading || !props.invoice) return;
  try {
    const html2canvas = (await import("html2canvas")).default;

    const el = captureEl.value;
    if (!el) return;

    // Wait for images (especially logo) to fully load
    await ensureImagesLoaded(el);
    await nextTick();

    const scale = Math.min(3, window.devicePixelRatio || 1);
    const canvas = await html2canvas(el, {
      backgroundColor: "#FFFFFF",
      scale,
      useCORS: true,
      logging: false,
      imageTimeout: 0,
      onclone: (doc) => {
        const logo = doc.getElementById("invoice-logo") as HTMLImageElement | null;
        if (logo) logo.crossOrigin = "anonymous";
      },
    });

    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/png", 0.95)
    );
    if (!blob) return;

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const name = `invoice-${
      props.invoice?.invoice_no || props.invoice?.id || Date.now()
    }.png`;
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  } catch (e) {
    console.error("Failed to save photo:", e);
  }
};

// Absolute same-origin URL helps with some browsers
const logoSrc =
  typeof window !== "undefined"
    ? new URL("/logo.png", window.location.origin).toString()
    : "/logo.png";
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
  >
    <div class="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
      <div class="flex items-center justify-between border-b border-ink-100 px-5 py-4">
        <h3 class="text-lg font-extrabold text-ink-900">
          Invoice {{ invoice?.invoice_no ? `#${invoice.invoice_no}` : "" }}
        </h3>
        <button
          type="button"
          aria-label="Close"
          class="flex size-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-900"
          @click="close"
        >
          <i class="far fa-times"></i>
        </button>
      </div>

      <div class="overflow-y-auto">
        <div v-if="loading" class="py-10 text-center text-ink-500">Loading invoice...</div>

        <!-- শুধু এই অংশটাই ছবি হিসেবে সেভ হয়; padded সাদা কার্ড তাই ছবিতেও margin থাকে -->
        <div v-else-if="invoice" ref="captureEl" class="space-y-4 bg-white p-5">
          <!-- Header with logo (সেভ করা ছবিতেও আসবে) -->
          <div class="flex items-center justify-between gap-3 border-b border-ink-100 pb-3">
            <div class="flex items-center gap-3">
              <img
                id="invoice-logo"
                :src="logoSrc"
                crossOrigin="anonymous"
                alt="Organization Logo"
                class="h-16 w-auto"
              />
              <div>
                <div class="text-lg font-extrabold text-ink-900">Invoice</div>
                <div class="text-sm text-ink-500">
                  {{ invoice?.invoice_no ? `#${invoice.invoice_no}` : "" }}
                </div>
              </div>
            </div>
            <div class="text-right">
              <div class="text-lg font-extrabold text-ink-900">Reg No</div>
              <div>
                <span v-if="invoice.reg_no" class="text-sm text-ink-500">{{ invoice.reg_no }}</span>
                <span v-if="invoice.member_id" class="text-sm text-ink-500"> MEM-{{ invoice.member_id }}</span>
              </div>
            </div>
          </div>

          <div class="grid gap-3 md:grid-cols-2">
            <div>
              <div class="text-xs font-semibold uppercase text-ink-500">Type</div>
              <div class="font-semibold text-ink-900">{{ invoice.type }}</div>
            </div>
            <div>
              <div class="text-xs font-semibold uppercase text-ink-500">Paid Date</div>
              <div class="font-semibold text-ink-900">
                {{ new Date(invoice.paid_at).toLocaleDateString("en-GB") }}
              </div>
            </div>
            <div>
              <div class="text-xs font-semibold uppercase text-ink-500">Amount</div>
              <div class="font-extrabold text-green-700">
                {{ fmtAmount(invoice.amount, invoice.currency) }}
              </div>
            </div>
            <div>
              <div class="text-xs font-semibold uppercase text-ink-500">Method / Reference</div>
              <div class="break-all font-semibold text-ink-900">
                {{ invoice.method || "N/A" }}
                <span v-if="invoice.reference"> — {{ invoice.reference }}</span>
              </div>
            </div>
          </div>

          <div>
            <div class="mb-1 text-xs font-semibold uppercase text-ink-500">Payer</div>
            <div class="font-semibold text-ink-900">{{ invoice.user?.name }} — {{ invoice.user?.phone }}</div>
            <div class="text-sm text-ink-500">
              {{ invoice.member_type ? `Member: ${invoice.member_type}` : "" }}
            </div>
          </div>

          <div v-if="invoice.type === 'EventRegistration'">
            <div class="mb-1 text-xs font-semibold uppercase text-ink-500">Event</div>
            <div class="font-semibold text-ink-900">
              {{ invoice.payable?.event?.name || "Event" }}
            </div>
            <div class="text-sm text-ink-500">Category: {{ invoice.payable?.category?.name || "-" }}</div>
          </div>

          <div v-else class="rounded-xl border border-ink-100 bg-ink-50 p-3">
            <div class="mb-1 text-xs font-semibold uppercase text-ink-500">Membership</div>
            <div class="font-semibold text-ink-900">
              {{ invoice.payable?.member_type || "Membership" }}
            </div>
            <div class="text-sm text-ink-500">LM No: {{ invoice.payable?.lm_no || "-" }}</div>
          </div>
        </div>

        <div v-else class="py-10 text-center text-ink-500">Invoice not found</div>
      </div>

      <div class="flex justify-end gap-2 border-t border-ink-100 px-5 py-3">
        <button type="button" class="ui-btn-primary" :disabled="loading || !invoice" @click="saveAsPhoto">
          <i class="fas fa-download"></i> Save Photo
        </button>
        <button type="button" class="ui-btn-outline" @click="close">Close</button>
      </div>
    </div>
  </div>
</template>
