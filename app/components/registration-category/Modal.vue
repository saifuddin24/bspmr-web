<script setup lang="ts">
// লজিক আগের registration-category/Modal.vue-র মতোই; শুধু ডিজাইন নতুন
// ($toast প্লাগইন নেই, তাই auto-import করা `toast` — একই API)
const props = defineProps({
  mode: { type: String, required: true }, // 'create' | 'edit' | 'delete'
  show: { type: Boolean, required: true },
  categoryId: { type: [Number, null] as any, default: null },
  eventId: { type: [Number, null] as any, required: true },
});

const formErrors = ref<any>();

const name_for_delete = ref("");
const emit = defineEmits(["close", "refresh"]);

const form = ref<any>({
  name: "",
  registration_fee: 0,
  registration_currency: "BDT",
});

const {
  fetchRegistrationCategory,
  createRegistrationCategory,
  updateRegistrationCategory,
  deleteRegistrationCategory,
} = useRegistrationCategoryStore();

watch(
  () => props.show,
  async (val) => {
    if (val && (props.mode === "edit" || props.mode === "delete") && props.categoryId) {
      const category = await fetchRegistrationCategory(props.eventId, props.categoryId);
      form.value = {
        name: category.name,
        registration_fee: category.registration_fee,
        registration_currency: category.registration_currency,
      };
    }

    if (val && props.mode === "create") {
      form.value = {
        name: "",
        registration_fee: 0,
        registration_currency: "BDT",
      };
    }
  }
);

const handleSubmit = async () => {
  try {
    let response: any;
    if (props.mode === "create") {
      response = await createRegistrationCategory(props.eventId, form.value);
    } else if (props.mode === "edit" && props.categoryId) {
      response = await updateRegistrationCategory(props.eventId, props.categoryId, form.value);
    }
    toast.success(response.data?.message);
    emit("refresh");
    emit("close");
  } catch (err: any) {
    toast.error(err.response?.data?.message);
    formErrors.value = err.response?.data?.errors || {};
  }
};

const handleDelete = async () => {
  if (props.categoryId) {
    try {
      const response: any = await deleteRegistrationCategory(
        props.eventId,
        props.categoryId,
        name_for_delete.value
      );
      emit("refresh");
      emit("close");
      toast.success(response.data.message);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to delete!");
    }
  }
};
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
  >
    <div class="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl md:p-8">
      <h2 class="mb-5 pr-8 text-xl font-extrabold capitalize text-ink-900">{{ mode }} Registration Category</h2>

      <!-- Create / Edit Form -->
      <form v-if="mode === 'create' || mode === 'edit'" class="space-y-4" @submit.prevent="handleSubmit">
        <div>
          <label class="ui-label">Name</label>
          <input v-model="form.name" type="text" class="ui-input" required />
          <LaravelErrors :errors="formErrors?.name" />
        </div>

        <div>
          <label class="ui-label">Registration Fee</label>
          <input v-model.number="form.registration_fee" type="number" step="0.01" min="0" class="ui-input" />
          <LaravelErrors :errors="[]" />
          <LaravelErrors :errors="formErrors?.registration_fee" />
        </div>

        <div>
          <label class="ui-label">Currency</label>
          <select v-model="form.registration_currency" class="ui-input">
            <option value="BDT">BDT</option>
            <option value="USD">USD</option>
            <option value="URO">URO</option>
          </select>
          <LaravelErrors :errors="formErrors?.registration_currency" />
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="ui-btn-outline" @click="$emit('close')">Cancel</button>
          <button type="submit" class="ui-btn-primary">
            {{ mode === "create" ? "Create" : "Update" }}
          </button>
        </div>
      </form>

      <!-- Delete Confirmation -->
      <form v-else-if="mode === 'delete'" class="space-y-4 text-center" @submit.prevent="handleDelete">
        <p class="text-ink-800">Are you sure you want to delete this category?</p>

        <div>
          <div class="mb-2 font-semibold text-red-600">Type "{{ form.name }}"</div>
          <input type="text" v-model="name_for_delete" class="ui-input text-center text-xl" />
        </div>

        <div class="flex justify-center gap-2 pt-2">
          <button type="button" class="ui-btn-outline" @click="$emit('close')">Cancel</button>
          <button
            type="submit"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </form>

      <button
        type="button"
        aria-label="Close"
        class="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-900"
        @click="$emit('close')"
      >
        <i class="far fa-times"></i>
      </button>
    </div>
  </div>
</template>
