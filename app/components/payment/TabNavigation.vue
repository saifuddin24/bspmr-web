<script setup>
import { computed } from 'vue';

// আগের payment/TabNavigation.vue-র মতোই (ট্যাব বাটন আগেও কমেন্ট আউট ছিল, শুধু স্লট বদলায়)
const props = defineProps({
  paymentTab: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(['update:paymentTab']);

const payment_tab = computed({
  get: () => props.paymentTab,
  set: (value) => {
    emit('update:paymentTab', value);
  },
});
</script>

<template>
  <div>
    <template v-if="payment_tab === 'sslcommerz'">
      <slot name="sslcommerz" />
    </template>

    <template v-if="payment_tab === 'manual'">
      <slot name="manual" />
    </template>
  </div>
</template>
