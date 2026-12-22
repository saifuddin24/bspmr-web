<script setup>
const props = defineProps(["modelValue", "target"]);
const emit = defineEmits(["update:modelValue", "close"]);

const authStore = useAuthStore();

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
  <div class="space-y-4">
    <h3 class="title-lg text-center">Reset Password</h3>
    <div>
      <div class="flex items-center gap-4">
        <input
          :value="props.modelValue.phone"
          type="text"
          placeholder="Phone Number"
          class="input-1 flex-1 text-center"
          disabled
        />
        <button
          type="button"
          class="btn-2 whitespace-nowrap"
          @click="requestOtp"
          :disabled="isLoading || countdown > 0"
        >
          <span v-if="countdown > 0">
            আবার পাঠান ({{ formatTime(countdown) }})
          </span>
          <span v-else>Send OTP</span>
        </button>
      </div>
      <p class="mt-1 text-center text-xs text-gray-600">
        আপনার ফোন নাম্বারটি সঠিক হলে
        <span><button class="btn-link">Send OTP</button></span> বাটনে ক্লিক
        করুন।
      </p>
      <p v-if="successMessage" class="mt-2 text-center text-sm text-green-600">
        {{ successMessage }}
      </p>
    </div>

    <input
      v-model="otp"
      type="text"
      placeholder="Enter OTP"
      class="input-1 w-full text-center"
      :disabled="isLoading"
    />
    <p v-if="otpError" class="mt-1 text-center text-sm text-red-600">
      {{ otpError }}
    </p>

    <input
      v-model="newPassword"
      type="password"
      placeholder="New Password "
      class="input-1 w-full text-center"
      :disabled="isLoading"
    />

    <input
      v-model="newPasswordConfirm"
      type="password"
      placeholder="Confirm Password"
      class="input-1 w-full text-center"
      :disabled="isLoading"
    />
    <p v-if="newPasswordError" class="mt-1 text-sm text-red-600">
      {{ newPasswordError }}
    </p>
    <div class="flex flex-col items-center justify-center space-y-4">
      <button
        type="button"
        class="btn-2 w-full"
        @click="handleResetPassword"
        :disabled="isLoading"
      >
        <span v-if="isLoading">Resetting...</span>
        <span v-else>Reset Password</span>
      </button>

      <button
        type="button"
        class="mt-2 text-sm text-gray-500 hover:text-gray-700"
        @click="emit('update:modelValue', { ...props.modelValue, step: 2 })"
        :disabled="isLoading"
      >
        <i class="fas fa-arrow-left mr-1"></i> Back to Login
      </button>
    </div>
  </div>
</template>
