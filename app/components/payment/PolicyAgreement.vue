<script setup lang="ts">
// লজিক আগের payment/PolicyAgreement.vue-র মতোই; শুধু স্টাইল নতুন
const props = defineProps({
  termsAccepted: {
    type: Boolean,
    default: false,
  },
  refundAccepted: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits([
  "update:termsAccepted",
  "update:refundAccepted",
]);

const siteContentStore = useSiteContentStore();
const { data: siteContent } = await useAsyncData("payment-policy-content", () =>
  siteContentStore.fetchSiteContent(),
);

const activePolicy = ref<"refund" | "terms" | null>(null);

const defaultRefundPolicy =
  "<p>Refunds will be processed within 7 to 10 working days after approval.</p>";
const defaultTerms =
  "<p>Please read and accept the terms and conditions before making payment.</p>";

const modalTitle = computed(() =>
  activePolicy.value === "refund"
    ? "Return and Refund Policy"
    : "Terms and Conditions",
);

const modalContent = computed(() =>
  activePolicy.value === "refund"
    ? siteContent.value?.return_refund_policy || defaultRefundPolicy
    : siteContent.value?.terms_conditions || defaultTerms,
);

const openPolicy = (policy: "refund" | "terms") => {
  activePolicy.value = policy;
};

const acceptPolicy = () => {
  if (activePolicy.value === "refund") {
    emit("update:refundAccepted", true);
  }

  if (activePolicy.value === "terms") {
    emit("update:termsAccepted", true);
  }

  activePolicy.value = null;
};
</script>

<template>
  <div class="space-y-3 border-t border-dashed border-ink-200 pt-5">
    <label class="flex items-start gap-3 text-sm text-ink-800">
      <input
        type="checkbox"
        class="mt-0.5 size-4 accent-brand-600"
        :checked="props.refundAccepted"
        @click.prevent="openPolicy('refund')"
      />
      <span>
        I agree to the
        <button
          type="button"
          class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
          @click="openPolicy('refund')"
        >
          Return and Refund Policy
        </button>
      </span>
    </label>

    <label class="flex items-start gap-3 text-sm text-ink-800">
      <input
        type="checkbox"
        class="mt-0.5 size-4 accent-brand-600"
        :checked="props.termsAccepted"
        @click.prevent="openPolicy('terms')"
      />
      <span>
        I agree to the
        <button
          type="button"
          class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
          @click="openPolicy('terms')"
        >
          Terms and Conditions
        </button>
      </span>
    </label>

    <Teleport to="body">
      <div
        v-if="activePolicy"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/60 px-4 backdrop-blur-xs"
      >
        <div
          class="flex h-[80vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        >
          <div class="bg-ink-900 px-5 py-4 text-center text-lg font-bold text-white">
            {{ modalTitle }}
          </div>

          <div class="flex-1 overflow-y-auto p-5 md:p-6">
            <div class="prose-bspmr" v-html="modalContent"></div>
          </div>

          <div class="flex justify-end border-t border-ink-100 bg-white p-4">
            <button type="button" class="ui-btn-primary" @click="acceptPolicy">
              I accept
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
