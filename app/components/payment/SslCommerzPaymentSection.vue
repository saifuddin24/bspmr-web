<script setup>
// আগের payment/SslCommerzPaymentSection.vue-র মতোই; শুধু স্টাইল নতুন
defineProps({
  payableType: {
    type: String,
    required: true,
  },
  payableId: {
    type: Number,
    required: true,
  },
  amount: {
    type: [Number, String],
    required: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <div class="rounded-2xl border border-ink-100 bg-ink-50 p-5 text-ink-800">
    <h4 class="mb-3 flex items-center gap-2 text-lg font-bold text-ink-950">
      <i class="far fa-credit-card text-brand-600"></i>
      Pay Online with Bank/Card/bKash/Others
    </h4>
    <hr class="mb-3 border-ink-100" />
    <p class="mb-4 text-sm text-ink-600">
      Use credit/debit card or mobile banking (bKash, Nagad) for secure online payment.
      Admin verification still required for final approval.
    </p>
    <PaymentSslCommerzButton
      :payable-type="payableType"
      :payable-id="payableId"
      :amount="amount"
      :disabled="disabled"
      button-class="ui-btn-primary w-full py-3.5"
    />
  </div>
</template>
