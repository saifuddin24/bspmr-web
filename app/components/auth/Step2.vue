<script setup lang="ts">
const props = defineProps(["modelValue", "target"]);
const emit = defineEmits(["update:modelValue", "close"]);

const authStore = useAuthStore();
const router = useRouter();

const uid = `auth-login-${useId()}`; // label/input id ডুপ্লিকেট এড়াতে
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
  <form @submit.prevent="handleLogin" class="space-y-5">
    <div class="text-center">
      <span
        class="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600"
      >
        <i class="far fa-lock" aria-hidden="true"></i>
      </span>
      <h3 class="text-2xl font-extrabold text-ink-900">Login</h3>
    </div>
    <div>
      <label :for="`${uid}-phone`" class="ui-label">Phone Number</label>
      <input
        :id="`${uid}-phone`"
        type="text"
        placeholder="Phone Number"
        class="ui-input"
        :value="props.modelValue.phone"
        disabled
      />
    </div>
    <div>
      <label :for="`${uid}-password`" class="ui-label">Password</label>
      <input
        :id="`${uid}-password`"
        v-model="password"
        type="password"
        placeholder="Password"
        class="ui-input"
        :class="error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''"
        :aria-invalid="error ? 'true' : 'false'"
        :disabled="isLoading"
      />
      <p v-if="error" class="mt-1.5 text-sm font-medium text-red-600" role="alert">
        {{ error }}
      </p>
      <button
        type="button"
        class="mt-2 rounded text-xs font-bold text-brand-700 transition-colors hover:text-brand-600 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100"
        @click="
          () => emit('update:modelValue', { ...props.modelValue, step: 4 })
        "
        :disabled="isLoading"
      >
        Forgot Password?
      </button>
    </div>
    <div class="flex flex-col items-center justify-center gap-3">
      <button
        type="submit"
        class="ui-btn-primary w-full py-3"
        :disabled="isLoading"
      >
        <span v-if="isLoading">Logging in...</span>
        <span v-else>Login</span>
      </button>
      <button
        type="button"
        class="rounded px-2 py-1 text-sm font-semibold text-ink-600 transition-colors hover:text-ink-900 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100"
        @click="
          () => emit('update:modelValue', { ...props.modelValue, step: 1 })
        "
        :disabled="isLoading"
      >
        <i class="far fa-arrow-left mr-1" aria-hidden="true"></i>
        Back
      </button>
    </div>
  </form>
</template>
