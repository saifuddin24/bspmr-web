<script setup>
const props = defineProps(["modelValue", "target"]);
const emit = defineEmits(["update:modelValue", "close"]);

const authStore = useAuthStore();

const uid = `auth-reset-${useId()}`; // label/input id ডুপ্লিকেট এড়াতে
const isLoading = ref(false);
const otp = ref("");
const newPassword = ref("");
const newPasswordConfirm = ref("");
const otpError = ref("");
const newPasswordError = ref("");
const successMessage = ref("");
const countdown = ref(0); // সেকেন্ডে টাইমার
const countdownInterval = ref(null); // ইন্টারভেল রেফারেন্স

const requestOtp = async () => {
  if (!props.modelValue.phone) {
    otpError.value = "Phone number is required";
    return;
  }

  if (countdown.value > 0) return; // যদি টাইমার চলমান থাকে তাহলে রিকোয়েস্ট বন্ধ

  isLoading.value = true;
  otpError.value = "";
  successMessage.value = "";
  try {
    await authStore.sendOtp(props.modelValue.phone);
    successMessage.value =
      "OTP সফলভাবে পাঠানো হয়েছে! আপনার ফোনে SMS ইনবক্স চেক করুন। প্রাপ্ত OTP কোডটি এখানে প্রবেশ করুন।";

    // ৫ মিনিট (300 সেকেন্ড) টাইমার সেট করুন
    countdown.value = 300;
    startCountdown();
  } catch (error) {
    otpError.value = error.message || "Failed to send OTP";
  } finally {
    isLoading.value = false;
  }
};

const startCountdown = () => {
  // যদি আগের কোনো ইন্টারভেল চলমান থাকে তবে ক্লিয়ার করুন
  if (countdownInterval.value) {
    clearInterval(countdownInterval.value);
  }

  countdownInterval.value = setInterval(() => {
    countdown.value--;
    if (countdown.value <= 0) {
      clearInterval(countdownInterval.value);
      countdownInterval.value = null;
    }
  }, 1000);
};

const handleResetPassword = async () => {
  if (!props.modelValue.phone || !otp.value || !newPassword.value) {
    otpError.value = "All fields are required";
    return;
  }

  if (newPassword.value !== newPasswordConfirm.value) {
    newPasswordError.value = "Passwords do not match";
    return;
  }

  isLoading.value = true;
  otpError.value = "";
  newPasswordError.value = "";

  try {
    await authStore.resetPasswordWithOtp({
      phone: props.modelValue.phone,
      otp: otp.value,
      new_password: newPassword.value,
      new_password_confirmation: newPasswordConfirm.value,
    });

    emit("update:modelValue", {
      ...props.modelValue,
      step: 2,
    });

    otp.value = "";
    newPassword.value = "";
    newPasswordConfirm.value = "";
  } catch (error) {
    otpError.value = error.message || "Failed to reset password";
  } finally {
    isLoading.value = false;
  }
};

// কম্পোনেন্ট আনমাউন্ট হলে ইন্টারভেল ক্লিয়ার করুন
onUnmounted(() => {
  if (countdownInterval.value) {
    clearInterval(countdownInterval.value);
  }
});

// টাইমার ফরম্যাট করার ফাংশন (মিনিট:সেকেন্ড)
const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};
</script>

<template>
  <div class="space-y-5">
    <div class="text-center">
      <span
        class="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600"
      >
        <i class="far fa-key" aria-hidden="true"></i>
      </span>
      <h3 class="text-2xl font-extrabold text-ink-900">Reset Password</h3>
    </div>
    <div>
      <label :for="`${uid}-phone`" class="ui-label">Phone Number</label>
      <div class="flex items-center gap-3">
        <input
          :id="`${uid}-phone`"
          :value="props.modelValue.phone"
          type="text"
          placeholder="Phone Number"
          class="ui-input min-w-0 flex-1"
          disabled
        />
        <button
          type="button"
          class="ui-btn-outline shrink-0 whitespace-nowrap"
          @click="requestOtp"
          :disabled="isLoading || countdown > 0"
        >
          <span v-if="countdown > 0">
            আবার পাঠান ({{ formatTime(countdown) }})
          </span>
          <span v-else>Send OTP</span>
        </button>
      </div>
      <p class="mt-2 text-xs leading-relaxed text-ink-600">
        আপনার ফোন নাম্বারটি সঠিক হলে
        <strong class="font-bold text-brand-700">Send OTP</strong> বাটনে ক্লিক
        করুন।
      </p>
      <p
        v-if="successMessage"
        class="mt-3 rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-sm font-medium text-green-700"
        role="status"
      >
        {{ successMessage }}
      </p>
    </div>

    <div>
      <label :for="`${uid}-otp`" class="ui-label">OTP</label>
      <input
        :id="`${uid}-otp`"
        v-model="otp"
        type="text"
        placeholder="Enter OTP"
        class="ui-input"
        :class="otpError ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''"
        :aria-invalid="otpError ? 'true' : 'false'"
        :disabled="isLoading"
      />
      <p v-if="otpError" class="mt-1.5 text-sm font-medium text-red-600" role="alert">
        {{ otpError }}
      </p>
    </div>

    <div>
      <label :for="`${uid}-new`" class="ui-label">New Password</label>
      <input
        :id="`${uid}-new`"
        v-model="newPassword"
        type="password"
        placeholder="New Password "
        class="ui-input"
        :disabled="isLoading"
      />
    </div>

    <div>
      <label :for="`${uid}-confirm`" class="ui-label">Confirm Password</label>
      <input
        :id="`${uid}-confirm`"
        v-model="newPasswordConfirm"
        type="password"
        placeholder="Confirm Password"
        class="ui-input"
        :class="newPasswordError ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''"
        :aria-invalid="newPasswordError ? 'true' : 'false'"
        :disabled="isLoading"
      />
      <p v-if="newPasswordError" class="mt-1.5 text-sm font-medium text-red-600" role="alert">
        {{ newPasswordError }}
      </p>
    </div>
    <div class="flex flex-col items-center justify-center gap-3">
      <button
        type="button"
        class="ui-btn-primary w-full py-3"
        @click="handleResetPassword"
        :disabled="isLoading"
      >
        <span v-if="isLoading">Resetting...</span>
        <span v-else>Reset Password</span>
      </button>

      <button
        type="button"
        class="rounded px-2 py-1 text-sm font-semibold text-ink-600 transition-colors hover:text-ink-900 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100"
        @click="emit('update:modelValue', { ...props.modelValue, step: 2 })"
        :disabled="isLoading"
      >
        <i class="far fa-arrow-left mr-1" aria-hidden="true"></i> Back to Login
      </button>
    </div>
  </div>
</template>
