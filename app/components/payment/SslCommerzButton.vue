<script setup lang="ts">
// লজিক আগের payment/SslCommerzButton.vue-র মতোই
import type { PropType } from "vue";

const props = defineProps({
  payableType: {
    type: String as PropType<'membership' | 'event' | 'publication'>,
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
  buttonText: {
    type: String,
    default: 'Pay with SSLCommerz',
  },
  buttonClass: {
    type: String,
    default: 'ui-btn-primary',
  },
});

const loading = ref(false);

const initiateSslCommerzPayment = async () => {
  if (loading.value) return;

  loading.value = true;

  try {
    // Map payable_type to API format
    const typeMapping = {
      'membership': 'membership',
      'event': 'event',
      'publication': 'publication',
    };

    const { $apiClient } = useNuxtApp();

    const response = await $apiClient.post('/payments/sslcommerz/init', {
      payable_type: typeMapping[props.payableType],
      payable_id: props.payableId,
    });

    if (response.data?.gateway_url) {
      // Redirect to SSLCommerz payment gateway
      window.location.href = response.data.gateway_url;
    } else {
      toast.error('Failed to initialize payment. Please try again.');
    }
  } catch (error: any) {
    console.error('SSLCommerz payment error:', error);
    const message = error?.response?.data?.message || 'Payment initialization failed';
    toast.error(message);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <button
    :class="buttonClass"
    :disabled="disabled || loading"
    @click="initiateSslCommerzPayment"
    type="button"
  >
    <i v-if="loading" class="fas fa-spinner fa-spin"></i>
    {{ loading ? 'Processing...' : `Pay ৳ ${amount?.toLocaleString('bn-BD')} Bank/Card/bKash/Others` }}
  </button>
</template>
