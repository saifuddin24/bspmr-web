<script setup lang="ts">
// আগের publication/OrderPaymentVerifyModal.vue-র লজিক অপরিবর্তিত; শুধু ডিজাইন নতুন
const props = defineProps({
  order: { type: Object, default: () => ({}) },
  publication: { type: Object, default: () => ({}) },
});

const emit = defineEmits(["closeClick"]);
const publicationStore = usePublicationStore();

const state = ref("");

const paymentInfo = computed(() => {
  return props.order?.payment_info || null;
});

const handleVerifyPayment = async () => {
  try {
    state.value = "loading";
    await publicationStore.verifyPublicationPayment(
      props.order.publication_id,
      props.order.id
    );
    toast.success("Payment verified successfully");
    setTimeout(() => {
      window.location.reload();
    }, 2000);
  } catch (err: any) {
    console.error(err.response?.data?.message || "Failed to verify");
    toast.error("Failed to verify payment");
  } finally {
    state.value = "";
    emit("closeClick");
  }
};
</script>

<template>
  <OverlyModal class="*:max-w-lg">
    <form class="relative" @submit.prevent="handleVerifyPayment">
      <LoaderCommon
        v-if="!order || state == 'loading'"
        class="absolute inset-0 z-10 h-full bg-white/80"
      />
      <div class="space-y-3 p-5 md:p-6">
        <div class="flex items-start gap-3 text-base font-bold text-ink-900">
          <i class="far fa-book mt-1 text-ink-400"></i>
          <span class="min-w-0">{{ publication?.title }}</span>
        </div>
        <div class="flex items-center gap-3 text-sm font-semibold text-ink-900">
          <i class="far fa-user text-ink-400"></i>
          {{ order?.user?.name }}
        </div>
        <div class="flex items-center gap-3 text-sm font-semibold text-ink-900">
          <i class="far fa-phone text-ink-400"></i>
          {{ order?.user?.phone }}
        </div>

        <h4 class="border-b border-dashed border-ink-200 pb-1 pt-3 text-xs font-bold uppercase tracking-wide text-ink-600">
          Payment Info
        </h4>
        <dl v-if="paymentInfo" class="space-y-1.5 text-sm">
          <div class="flex gap-2">
            <dt class="text-ink-600">Amount:</dt>
            <dd class="font-semibold text-ink-900">{{ paymentInfo?.amount }}</dd>
          </div>
          <div class="flex gap-2">
            <dt class="text-ink-600">Paid At:</dt>
            <dd class="font-semibold text-ink-900">{{ paymentInfo?.paid_at }}</dd>
          </div>
          <div class="flex gap-2">
            <dt class="text-ink-600">Sender Info:</dt>
            <dd class="min-w-0 font-semibold text-ink-900">{{ paymentInfo?.sender_info }}</dd>
          </div>
          <div class="flex gap-2">
            <dt class="text-ink-600">Method:</dt>
            <dd class="font-semibold text-ink-900">{{ paymentInfo?.method }}</dd>
          </div>
          <div class="flex gap-2">
            <dt class="text-ink-600">Reference:</dt>
            <dd class="min-w-0 break-all font-semibold text-ink-900">{{ paymentInfo?.reference }}</dd>
          </div>
          <div v-if="paymentInfo?.attachment">
            <dt class="text-ink-600">Attachment:</dt>
            <dd class="mt-1 w-full md:w-8/12">
              <img class="h-auto w-full rounded-xl border border-ink-100" :src="paymentInfo?.attachment" alt="Payment proof" />
            </dd>
          </div>
        </dl>
        <div
          v-else
          class="rounded-xl border border-dashed border-ink-200 bg-ink-50 py-6 text-center text-base font-medium text-ink-600"
        >
          No Payment information provided
        </div>
      </div>

      <div class="sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/95 px-5 py-4 md:px-6">
        <button type="submit" class="ui-btn-primary" :disabled="!order || !paymentInfo">
          Verify Payment
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold text-ink-700 transition-colors hover:bg-ink-100"
          @click.prevent="emit('closeClick')"
        >
          <i class="far fa-times"></i> Close
        </button>
      </div>
    </form>
  </OverlyModal>
</template>
