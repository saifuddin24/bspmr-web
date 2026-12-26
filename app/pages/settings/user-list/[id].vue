<script setup lang="ts">
const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
const authStore = useAuthStore();

// ⚠️ আগের পেজে `requiresAuth` ছিল না (middleware + roles-ই ছিল): হুবহু সেভাবেই রাখা
definePageMeta({
  layout: "admin",
  middleware: "auth",
  roles: ["Admin", "Super Admin"],
});

const isEditMode = computed(() => route.params.id !== "add");
const userId = ref<number | null>(null);
const loading = ref(false);
const formError = ref<string | null>(null);

const form = ref({
  name: "",
  email: "",
  phone: "",
  designation: "",
  institute_id: null as number | null,
  password: "",
  password_confirmation: "",
  role: "User",
});

const roles = ["User", "Admin", "Super Admin"];

onMounted(async () => {
  if (isEditMode.value && route.params.id) {
    try {
      loading.value = true;
      userId.value = parseInt(route.params.id as string);
      const user = await userStore.fetchUser(userId.value);
      if (user) {
        form.value = {
          name: user.name,
          email: user.email,
          phone: user.phone || "",
          designation: user.designation || "",
          institute_id: user.institute_id || null,
          password: "",
          password_confirmation: "",
          role: user.role || "User",
        };
      }
    } catch (error) {
      formError.value = "Failed to load user data";
      console.error("Error fetching user:", error);
    } finally {
      loading.value = false;
    }
  }
});

const validateForm = () => {
  if (
    form.value.password &&
    form.value.password !== form.value.password_confirmation
  ) {
    formError.value = "Password and confirmation do not match";
    return false;
  }
  formError.value = null;
  return true;
};

const submitForm = async () => {
  if (!validateForm()) return;

  try {
    loading.value = true;

    if (isEditMode.value && userId.value) {
      const updateData = {
        name: form.value.name,
        email: form.value.email,
        phone: form.value.phone,
        designation: form.value.designation,
        institute_id: form.value.institute_id,
        role: form.value.role,
        ...(form.value.password && {
          password: form.value.password,
          password_confirmation: form.value.password_confirmation,
        }),
      };
      await userStore.updateUser(userId.value, updateData);
    } else {
      await userStore.createUser({
        name: form.value.name,
        email: form.value.email,
        phone: form.value.phone,
        designation: form.value.designation,
        institute_id: form.value.institute_id,
        password: form.value.password,
        password_confirmation: form.value.password_confirmation,
        role: form.value.role,
      });
    }

    router.push("/settings/user-list");
  } catch (error: any) {
    formError.value = error.response?.data?.message || "Failed to save user";
    console.error("Error saving user:", error);
  } finally {
    loading.value = false;
  }
};

const canAssignRole = (role: string) => {
  return role !== "Super Admin" || authStore.user?.role === "Super Admin";
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      :title="isEditMode ? 'Edit User' : 'Add New User'"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'User List', to: '/settings/user-list' },
        { label: isEditMode ? 'Edit' : 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <form class="ui-card space-y-6 p-5 md:p-8" @submit.prevent="submitForm">
      <div
        v-if="formError"
        role="alert"
        class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
      >
        {{ formError }}
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <div>
          <label for="name" class="ui-label">Name</label>
          <input id="name" v-model="form.name" type="text" required class="ui-input" />
        </div>
        <div>
          <label for="phone" class="ui-label">Phone</label>
          <input id="phone" v-model="form.phone" type="text" class="ui-input" :disabled="isEditMode" />
        </div>

        <div>
          <label for="email" class="ui-label">Email</label>
          <input id="email" v-model="form.email" type="email" class="ui-input" />
        </div>
        <div>
          <label for="designation" class="ui-label">Designation</label>
          <input id="designation" v-model="form.designation" type="text" class="ui-input" />
        </div>
      </div>

      <div>
        <span class="ui-label">Institute</span>
        <InstituteInput v-model="form.institute_id" />
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <div>
          <label for="password" class="ui-label">
            {{ isEditMode ? "New Password (Leave blank to keep current)" : "Password" }}
          </label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            :required="!isEditMode"
            minlength="6"
            class="ui-input"
          />
        </div>

        <div v-if="form.password">
          <label for="password_confirmation" class="ui-label">Confirm Password</label>
          <input
            id="password_confirmation"
            v-model="form.password_confirmation"
            type="password"
            :required="!!form.password"
            class="ui-input"
          />
        </div>

        <div>
          <label for="role" class="ui-label">Role</label>
          <select id="role" v-model="form.role" required class="ui-input">
            <option v-for="role in roles" :key="role" :value="role" :disabled="!canAssignRole(role)">
              {{ role }}
            </option>
          </select>
        </div>
      </div>

      <div class="flex justify-end border-t border-ink-100 pt-5">
        <button type="submit" :disabled="loading" class="ui-btn-primary">
          {{ loading ? "Saving..." : isEditMode ? "Update User" : "Create User" }}
        </button>
      </div>
    </form>
  </div>
</template>
