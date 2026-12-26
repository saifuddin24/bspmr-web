<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const route = useRoute();
const router = useRouter();
const instituteStore = useInstituteStore();

interface InstituteForm {
  name: string;
  type: "Govt" | "Private";
  status: "Active" | "Inactive";
}

// `/settings/institutes/add` ও `/settings/institutes/:id` একই পেজ
const isEditMode = computed(() => route.params.id !== "add");
const instituteId = ref<number | null>(null);
const loading = ref(false);
const formError = ref<string | null>(null);

const form = ref<InstituteForm>({
  name: "",
  type: "Govt",
  status: "Active",
});

const types = ref<Array<"Govt" | "Private">>(["Govt", "Private"]);
const statuses = ref<Array<"Active" | "Inactive">>(["Active", "Inactive"]);

onMounted(async () => {
  if (isEditMode.value && route.params.id) {
    try {
      loading.value = true;
      instituteId.value = parseInt(route.params.id as string);

      await instituteStore.fetchInstitute(instituteId.value);

      if (instituteStore.institute) {
        form.value = {
          name: instituteStore.institute.name,
          type: instituteStore.institute.type,
          status: instituteStore.institute.status,
        };
      }
    } catch (error: any) {
      formError.value = error.message || "Failed to load institute data";
      console.error("Error fetching institute:", error);
    } finally {
      loading.value = false;
    }
  }
});

const validateForm = (): boolean => {
  if (!form.value.name.trim()) {
    formError.value = "Institute name is required";
    return false;
  }
  if (!form.value.type) {
    formError.value = "Institute type is required";
    return false;
  }
  if (!form.value.status) {
    formError.value = "Status is required";
    return false;
  }
  formError.value = null;
  return true;
};

const submitForm = async () => {
  if (!validateForm()) return;

  try {
    loading.value = true;
    formError.value = null;

    if (isEditMode.value && instituteId.value) {
      await instituteStore.updateInstitute(instituteId.value, form.value);
    } else {
      await instituteStore.createInstitute(form.value);
    }

    toast.success("Institute updated successfully.");
    router.push("/settings/institutes");
  } catch (error: any) {
    formError.value = error.message || "Failed to save institute";
    toast.error("Error saving institute");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-3xl space-y-6">
    <UiPanelHead
      :title="isEditMode ? 'Edit Institute' : 'Add New Institute'"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Institutes', to: '/settings/institutes' },
        { label: isEditMode ? 'Edit' : 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <form class="ui-card space-y-5 p-5 md:p-8" @submit.prevent="submitForm">
      <div v-if="formError" role="alert" class="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
        {{ formError }}
      </div>

      <div>
        <label for="name" class="ui-label">Institute Name <span class="text-red-600">*</span></label>
        <input id="name" v-model="form.name" type="text" required class="ui-input" :disabled="loading" />
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="type" class="ui-label">Institute Type <span class="text-red-600">*</span></label>
          <select id="type" v-model="form.type" required class="ui-input" :disabled="loading">
            <option v-for="type in types" :key="type" :value="type">{{ type }}</option>
          </select>
        </div>

        <div>
          <label for="status" class="ui-label">Status <span class="text-red-600">*</span></label>
          <select id="status" v-model="form.status" required class="ui-input" :disabled="loading">
            <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
          </select>
        </div>
      </div>

      <div class="flex justify-end border-t border-ink-100 pt-5">
        <button type="submit" :disabled="loading" class="ui-btn-primary">
          <span v-if="loading">Processing...</span>
          <span v-else>{{ isEditMode ? "Update Institute" : "Create Institute" }}</span>
        </button>
      </div>
    </form>
  </div>
</template>
