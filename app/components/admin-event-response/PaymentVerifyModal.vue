<script setup lang="ts">
// লজিক আগের event/registration/PaymentVerifyModal.vue-র মতোই; স্টাইল নতুন
const props = defineProps({
  registration: { type: Object, default: () => ({}) },
});
const emit = defineEmits(["closeClick"]);
const registrationStore = useEventRegistrationStore();
const state = ref("");

const paymentInfo = computed(() => props.registration?.payment_info || null);
const isFree = computed(
  () =>
    Number(
      props.registration?.registration_fee ??
        props.registration?.registration_category?.registration_fee ??
        0
    ) === 0
);

const handleVerifyPayment = async () => {
  try {
    state.value = "loading";
    await registrationStore.verifyPayment(
      props.registration.event_id,
      props.registration.id
    );
    toast.success(
      isFree.value ? "Verified as FREE" : "Payment verified successfully"
    );
    setTimeout(() => window.location.reload(), 1200);
  } catch (err: any) {
    console.error(err?.response?.data?.message || err);
    toast.error("Failed to verify payment");
  } finally {
    state.value = "";
    emit("closeClick");
  }
};
</script>

<template>
  <OverlyModal class="print:hidden">
    <form class="relative" @submit.prevent="handleVerifyPayment">
      <div
        v-if="!registration || state == 'loading'"
        class="absolute inset-0 z-10 flex items-center justify-center bg-white/80"
      >
        <LoaderCommon class="border-0 bg-transparent" />
      </div>

      <div class="space-y-5 p-5 md:p-6">
        <div class="space-y-1">
          <p class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
            <i class="fas fa-user-alt text-ink-400"></i>
            {{ registration?.name }}
          </p>
          <p class="flex items-center gap-2 text-ink-700">
            <i class="fas fa-phone text-ink-400"></i>
            {{ registration?.phone }}
          </p>
        </div>

        <div>
          <h4 class="mb-3 border-b border-dashed border-ink-200 pb-2 text-sm font-extrabold uppercase tracking-wide text-ink-900">
            Payment Info
          </h4>
          <dl v-if="paymentInfo" class="space-y-1.5 text-sm">
            <div class="flex flex-wrap gap-x-2">
              <dt class="text-ink-600">Amount:</dt>
              <dd class="font-semibold text-ink-900">{{ paymentInfo?.amount }}</dd>
            </div>
            <div class="flex flex-wrap gap-x-2">
              <dt class="text-ink-600">Paid At:</dt>
              <dd class="font-semibold text-ink-900">{{ paymentInfo?.paid_at }}</dd>
            </div>
            <div v-if="paymentInfo?.account_number" class="flex flex-wrap gap-x-2">
              <dt class="text-ink-600">Account Number:</dt>
              <dd class="font-semibold text-ink-900">{{ paymentInfo?.account_number }}</dd>
            </div>
            <div class="flex flex-wrap gap-x-2">
              <dt class="text-ink-600">Sender Info:</dt>
              <dd class="break-all font-semibold text-ink-900">{{ paymentInfo?.sender_info }}</dd>
            </div>
            <div class="flex flex-wrap gap-x-2">
              <dt class="text-ink-600">Method:</dt>
              <dd class="font-semibold text-ink-900">{{ paymentInfo?.method }}</dd>
            </div>
            <div class="flex flex-wrap gap-x-2">
              <dt class="text-ink-600">Reference:</dt>
              <dd class="break-all font-semibold text-ink-900">{{ paymentInfo?.reference }}</dd>
            </div>
            <div v-if="paymentInfo?.attachment_url" class="pt-2">
              <dt class="mb-1 text-ink-600">Attachment:</dt>
              <dd class="w-full md:w-8/12 lg:w-7/12">
                <img class="h-auto w-full rounded-xl border border-ink-100" :src="paymentInfo?.attachment_url" alt="Payment attachment" />
              </dd>
            </div>
          </dl>
          <div
            v-else
            class="w-full rounded-xl border border-dashed border-ink-200 bg-ink-50 py-6 text-center text-sm text-ink-700"
          >
            <template v-if="isFree">
              No payment info provided (FREE). You may proceed to verify.
            </template>
            <template v-else> No Payment information provided </template>
          </div>
        </div>
      </div>

      <div class="sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/90 px-5 py-4">
        <!-- Free হলে payment_info না থাকলেও enabled -->
        <button
          type="submit"
          class="ui-btn-primary"
          :disabled="!registration || (!paymentInfo && !isFree)"
        >
          <i class="fas fa-check"></i> Verify Payment
        </button>
        <button type="button" class="ui-btn-outline" @click.prevent="emit('closeClick')">
          <i class="fas fa-times"></i>Close
        </button>
      </div>
    </form>
  </OverlyModal>
</template>
