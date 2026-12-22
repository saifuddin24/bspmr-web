<script setup lang="ts">
const props = defineProps(["modelValue", "target"]);
const emit = defineEmits(["update:modelValue", "close"]);

const authStore = useAuthStore();

const isLoading = ref(false);
const phoneError = ref("");
const phone = ref(props.modelValue.phone || "");

const validatePhone = () => {
  if (!phone.value) {
    phoneError.value = "Phone number is required";
    return false;
  }
  phoneError.value = "";
  return true;
};

const checkPhone = async () => {
  if (!validatePhone()) return;

  isLoading.value = true;
  try {
    const response = await authStore.checkPhone(phone.value);

    if (!response.data.isRegistered) {
      emit("update:modelValue", {
        ...props.modelValue,
        step: 3, // রেজিস্টার
        phone: phone.value,
      });
    } else if (response.data.isRegistered && !response.data.hasPassword) {
      emit("update:modelValue", {
        ...props.modelValue,
        step: 4, // পাসওয়ার্ড রিসেট
        phone: phone.value,
      });
    } else {
      emit("update:modelValue", {
        ...props.modelValue,
        step: 2, // লগইন
        phone: phone.value,
      });
    }
  } catch (error: any) {
    if (error.response?.data?.message) {
      phoneError.value = error.response.data.message;
    } else {
      phoneError.value = error.message || "Failed to check phone number";
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="space-y-4">
    <h3 class="title-lg text-center">Enter Your Phone</h3>
    <div>
      <input
        v-model="phone"
        type="text"
        placeholder="Phone Number"
        class="input-1 w-full text-center"
        :disabled="isLoading"
      />
      <p v-if="phoneError" class="mt-1 text-sm text-red-600">
        {{ phoneError }}
      </p>
    </div>
    <button
      type="button"
      class="btn-2 w-full"
      @click="checkPhone"
      :disabled="isLoading"
    >
      <span v-if="isLoading">Checking...</span>
      <span v-else>Continue</span>
    </button>
  </div>
</template>
