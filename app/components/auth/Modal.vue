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
  <div v-if="isOpen" class="">
    <div class="modal-bg">
      <div class="modal-card w-md relative max-w-lg gap-4 p-4 md:p-8">
        <div class="absolute right-4 top-4">
          <button type="button" class="btn-close" @click="closeModal()">
            <i class="fas fa-times"></i>
          </button>
        </div>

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
