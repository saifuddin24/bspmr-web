<script setup>
import { ref } from "vue";

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  target: {
    type: String,
    default: "",
  },
});

const data = ref({
  step: 1,
  phone: "",
});

const emit = defineEmits(["close"]);

const closeModal = () => {
  data.value = {
    // Use .value to modify the ref
    step: 1,
    phone: "",
  };
  emit("close");
  // reload page to reset the state
  // window.location.reload();
};
</script>

<template>
  <div v-if="isOpen">
    <!-- ওভারলে: আগের মতোই শুধু close বাটনে বন্ধ হয় (overlay-click/Escape নেই) -->
    <div
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink-950/60 p-4 backdrop-blur-xs"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Login or register"
        class="relative my-auto w-full max-w-md rounded-2xl border border-ink-100 bg-white p-6 shadow-2xl shadow-ink-950/30 sm:p-8"
      >
        <button
          type="button"
          aria-label="Close"
          class="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-ink-50 hover:text-ink-900 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100"
          @click="closeModal()"
        >
          <i class="far fa-times text-base" aria-hidden="true"></i>
        </button>

        <AuthStep1
          v-if="data.step === 1"
          v-model="data"
          @close="closeModal"
          :target="target"
        />
        <AuthStep2
          v-if="data.step === 2"
          v-model="data"
          @close="closeModal"
          :target="target"
        />
        <AuthStep3
          v-if="data.step === 3"
          v-model="data"
          @close="closeModal"
          :target="target"
        />
        <AuthStep4
          v-if="data.step === 4"
          v-model="data"
          @close="closeModal"
          :target="target"
        />
      </div>
    </div>
  </div>
</template>
