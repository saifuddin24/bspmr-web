<script setup>
const props = defineProps(["modelValue", "target"]);
const emit = defineEmits(["update:modelValue", "close"]);

const authStore = useAuthStore();

const router = useRouter();
const uid = `auth-reg-${useId()}`; // label/input id ডুপ্লিকেট এড়াতে
const isLoading = ref(false);
const name = ref("");
const password = ref("");
const nameError = ref("");
const passwordError = ref("");

const validateRegister = () => {
  let isValid = true;

  if (!name.value) {
    nameError.value = "Name is required";
    isValid = false;
  } else {
    nameError.value = "";
  }

  if (!password.value) {
    passwordError.value = "Password is required";
    isValid = false;
  } else if (password.value.length < 6) {
    passwordError.value = "Password must be at least 6 characters";
    isValid = false;
  } else {
    passwordError.value = "";
  }

  return isValid;
};

const handleRegister = async () => {
  if (!validateRegister()) return;

  isLoading.value = true;

  try {
    await authStore.register({
      name: name.value,
      phone: props.modelValue.phone,
      password: password.value,
    });

    emit("close");

    if (props.target) {
      await router.push(props.target);
    }

    emit("update:modelValue", {
      step: 1,
      phone: "",
    });

    name.value = "";
    password.value = "";
  } catch (error) {
    if (error.response?.data?.errors) {
      const errors = error.response.data.errors;
      if (errors.phone) phoneError.value = errors.phone[0];
      if (errors.name) nameError.value = errors.name[0];
      if (errors.password) passwordError.value = errors.password[0];
    } else if (error.response?.data?.message) {
      passwordError.value = error.response.data.message;
    } else {
      passwordError.value =
        error.message || "Registration failed. Please try again.";
    }
  } finally {
    isLoading.value = false;
  }
};
</script>
<template>
  <div class="space-y-5">
    <div class="text-center">
      <span
        class="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600"
      >
        <i class="far fa-user-plus" aria-hidden="true"></i>
      </span>
      <h3 class="text-2xl font-extrabold text-ink-900">Register</h3>
      <p class="mt-2 text-sm text-ink-600">
        Create a new user account for BSPMR account
      </p>
    </div>
    <div>
      <label :for="`${uid}-name`" class="ui-label">Name</label>
      <input
        :id="`${uid}-name`"
        v-model="name"
        type="text"
        placeholder="Type Your Name here"
        class="ui-input"
        :class="nameError ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''"
        :aria-invalid="nameError ? 'true' : 'false'"
        :disabled="isLoading"
      />
      <p v-if="nameError" class="mt-1.5 text-sm font-medium text-red-600" role="alert">
        {{ nameError }}
      </p>
    </div>
    <div>
      <label :for="`${uid}-phone`" class="ui-label">Phone Number</label>
      <input
        :id="`${uid}-phone`"
        :value="props.modelValue.phone"
        type="text"
        placeholder="Phone Number"
        class="ui-input"
        disabled
      />
    </div>
    <div>
      <label :for="`${uid}-password`" class="ui-label">Password</label>
      <input
        :id="`${uid}-password`"
        v-model="password"
        type="password"
        placeholder="Set a password for your BSPMR account"
        class="ui-input"
        :class="passwordError ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''"
        :aria-invalid="passwordError ? 'true' : 'false'"
        :disabled="isLoading"
      />

      <p v-if="passwordError" class="mt-1.5 text-sm font-medium text-red-600" role="alert">
        {{ passwordError }}
      </p>
    </div>
    <div class="flex flex-col items-center justify-center gap-3">
      <button
        type="button"
        class="ui-btn-primary w-full py-3"
        @click="handleRegister"
        :disabled="isLoading"
      >
        <span v-if="isLoading">Registering...</span>
        <span v-else>Register</span>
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
  </div>
</template>
