<script setup lang="ts">
const props = defineProps(["modelValue", "target"]);
const emit = defineEmits(["update:modelValue", "close"]);

const authStore = useAuthStore();

const phoneId = `auth-phone-${useId()}`; // একই পেজে মডাল + /join থাকলেও id ডুপ্লিকেট হবে না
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
  <form @submit.prevent="checkPhone" class="space-y-5">
    <div class="text-center">
      <span
        class="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600"
      >
        <i class="far fa-phone" aria-hidden="true"></i>
      </span>
      <h3 class="text-2xl font-extrabold text-ink-900">Enter Your Phone</h3>
    </div>
    <div>
      <label :for="phoneId" class="ui-label">Phone Number</label>
      <input
        :id="phoneId"
        v-model="phone"
        type="text"
        placeholder="Phone Number"
        class="ui-input"
        :class="phoneError ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''"
        :aria-invalid="phoneError ? 'true' : 'false'"
        :disabled="isLoading"
      />
      <p v-if="phoneError" class="mt-1.5 text-sm font-medium text-red-600" role="alert">
        {{ phoneError }}
      </p>
    </div>
    <button
      type="submit"
      class="ui-btn-primary w-full py-3"
      :disabled="isLoading"
    >
      <span v-if="isLoading">Checking...</span>
      <span v-else>Continue</span>
    </button>
  </form>
</template>
