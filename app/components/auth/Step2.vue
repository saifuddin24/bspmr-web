<script setup lang="ts">
const props = defineProps(["modelValue", "target"]);
const emit = defineEmits(["update:modelValue", "close"]);

const authStore = useAuthStore();
const router = useRouter();

const isLoading = ref(false);
const password = ref("");
const error = ref("");

const validateLogin = () => {
  let isValid = true;

  if (!password.value) {
    error.value = "Password is required";
    isValid = false;
  } else {
    error.value = "";
  }

  return isValid;
};

const handleLogin = async () => {
  if (!validateLogin()) return;

  isLoading.value = true;
  error.value = "";

  try {
    await authStore.login({
      phone: props.modelValue.phone,
      password: password.value,
    });

    await router.push(props.target || "/dashboard");

    emit("close");
    resetForm();
  } catch (err: any) {
    error.value = err.message || "Failed to login";
  } finally {
    isLoading.value = false;
  }
};

const resetForm = () => {
  emit("update:modelValue", { step: 1 });
  password.value = "";
  error.value = "";
  isLoading.value = false;
};
</script>
<template>
  <div class="space-y-4">
    <h3 class="title-lg text-center">Login</h3>
    <div>
      <input
        type="text"
        placeholder="Phone Number"
        class="input-1 w-full text-center"
        :value="props.modelValue.phone"
        disabled
      />
    </div>
    <div>
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="input-1 w-full text-center"
        :disabled="isLoading"
      />
      <button
        type="button"
        class="mt-2 text-xs text-blue-500 hover:text-blue-700"
        @click="
          () => emit('update:modelValue', { ...props.modelValue, step: 4 })
        "
        :disabled="isLoading"
      >
        Forgot Password?
      </button>

      <p v-if="error" class="mt-1 text-sm text-red-600">
        {{ error }}
      </p>
    </div>
    <div class="flex flex-col items-center justify-center space-y-4">
      <button
        type="button"
        class="btn-2 w-full"
        @click="handleLogin"
        :disabled="isLoading"
      >
        <span v-if="isLoading">Logging in...</span>
        <span v-else>Login</span>
      </button>
      <button
        type="button"
        class="mt-2 text-gray-500 hover:text-gray-700"
        @click="
          () => emit('update:modelValue', { ...props.modelValue, step: 1 })
        "
        :disabled="isLoading"
      >
        <i class="fas fa-arrow-left mr-1"></i>
        Back
      </button>
    </div>
  </div>
</template>
