<script setup>
const props = defineProps(["modelValue", "target"]);
const emit = defineEmits(["update:modelValue", "close"]);

const authStore = useAuthStore();

const router = useRouter();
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
  <div class="space-y-4">
    <h3 class="title-lg text-center">Register</h3>
    <p class="text-center text-gray-600 text-sm">
      Create a new user account for BSPMR account
    </p>
    <div>
      <input
        v-model="name"
        type="text"
        placeholder="Type Your Name here"
        class="input-1 w-full"
        :disabled="isLoading"
      />
      <p v-if="nameError" class="mt-1 text-sm text-red-600">
        {{ nameError }}
      </p>
    </div>
    <div>
      <input
        :value="props.modelValue.phone"
        type="text"
        placeholder="Phone Number"
        class="input-1 w-full"
        disabled
      />
    </div>
    <div>
      <input
        v-model="password"
        type="password"
        placeholder="Set a password for your BSPMR account"
        class="input-1 w-full"
        :disabled="isLoading"
      />

      <p v-if="passwordError" class="mt-1 text-sm text-red-600">
        {{ passwordError }}
      </p>
    </div>
    <div class="flex flex-col items-center justify-center space-y-4">
      <button
        type="button"
        class="btn-2 w-full"
        @click="handleRegister"
        :disabled="isLoading"
      >
        <span v-if="isLoading">Registering...</span>
        <span v-else>Register</span>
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
