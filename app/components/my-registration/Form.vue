<script setup lang="ts">
// লজিক আগের my-registration/form.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps({
  registration: {
    type: Object as () => any,
    required: true,
  },
});

const emit = defineEmits(["updated"]);
const { $swal } = useNuxtApp();
const registrationStore = useEventRegistrationStore();

const dynamicFormData = reactive<Record<any, any>>({});

const form = reactive({
  name: props.registration.name || "",
  phone: props.registration.phone || "", // read-only
  email: props.registration.email || "",
  designation: props.registration.designation || "",
  institute_name: props.registration.institute_name || "",
  event_registration_category_id:
    props.registration.registration_category.id || "",
  declaration_accepted: props.registration.declaration_accepted ? 1 : 0,

  registration_category_data: {
    id: props.registration.registration_category?.id || "",
    name: props.registration.registration_category?.name || "",
  },
  registration_fee: props.registration.registration_fee || "",
  registration_currency: props.registration.registration_currency || "",
  payment_info: {
    method: props.registration.payment_info?.method || "",
    reference: props.registration.payment_info?.reference || "",
    amount: props.registration.payment_info?.amount || "",
    paid_at: props.registration.payment_info?.paid_at || "",
  },
});

const errors = ref<Record<string, string[]>>({});
const submitting = ref(false);

const handleSubmit = async () => {
  try {
    submitting.value = true;
    errors.value = {};

    const payload = {
      ...form,
      registration_data: dynamicFormData,
      phone: props.registration.phone, // ফোন চেঞ্জ হবে না
    };

    await registrationStore.updateMyRegistration(
      props.registration.id,
      payload
    );

    $swal.fire({
      icon: "success",
      title: "Updated!",
      text: "Registration details updated successfully",
      timer: 1500,
      showConfirmButton: false,
    });

    emit("updated");
  } catch (err: any) {
    errors.value = err?.response?.data?.errors || {};
    $swal.fire("Error", "Failed to update registration", "error");
  } finally {
    submitting.value = false;
  }
};

watch(
  () => {
    return { ...props.registration.registration_data };
  },
  (regData: any) => {
    Object.keys(regData || {}).forEach((propId) => {
      dynamicFormData[propId] = regData[propId]?.value;
    });
  },
  { immediate: true }
);

onMounted(async () => {
  try {
    await registrationStore.fetchRegistrationCategories(
      props.registration?.event_id,
      {}
    );
  } finally {
    // কিছু করার নেই (আগে শুধু debug log ছিল)
  }
});
</script>

<template>
  <form class="ui-card max-w-5xl space-y-5 p-5 md:p-8" @submit.prevent="handleSubmit">
    <div class="grid gap-5 md:grid-cols-2">
      <!-- Name -->
      <div>
        <label class="ui-label">Full Name</label>
        <input v-model="form.name" type="text" class="ui-input" />
        <p v-if="errors.name" class="mt-1.5 text-sm font-medium text-red-600">
          {{ errors.name[0] }}
        </p>
      </div>

      <!-- Phone (read-only) -->
      <div>
        <label class="ui-label">Phone (not editable)</label>
        <input v-model="form.phone" type="text" class="ui-input" readonly />
      </div>

      <!-- Email -->
      <div>
        <label class="ui-label">Email</label>
        <input v-model="form.email" type="email" class="ui-input" />
        <p v-if="errors.email" class="mt-1.5 text-sm font-medium text-red-600">
          {{ errors.email[0] }}
        </p>
      </div>

      <!-- Designation -->
      <div>
        <label class="ui-label">Designation</label>
        <input v-model="form.designation" type="text" class="ui-input" />
      </div>

      <!-- Institute -->
      <div class="md:col-span-2">
        <label class="ui-label">Institute</label>
        <input v-model="form.institute_name" type="text" class="ui-input" />
      </div>
    </div>

    <hr class="border-ink-100" />

    <!-- Dynamic Registration Data -->
    <div v-if="registration.registration_data && Object.keys(registration.registration_data).length">
      <h2 class="mb-4 text-base font-extrabold text-ink-900">Other Information</h2>
      <div
        v-for="property in registration.event?.event_properties || []"
        :key="property.label"
        class="mb-6"
      >
        <EventPropertyInputView :property="property" v-model="dynamicFormData[property.id]">
          <template #error>
            <LaravelErrors :errors="errors[`registration_data.${property.id}`]" />
          </template>
        </EventPropertyInputView>

        <MyRegistrationFieldValue
          class="mt-2 w-full font-semibold"
          v-if="property.input_type == 'file'"
          :regData="props.registration?.registration_data?.[property.id] || {}"
        >
          <template #image="{ src }">
            <div class="sm:w-2/4 lg:w-1/4">
              <img :src="src" alt="" class="rounded-xl border border-ink-100" />
            </div>
          </template>
        </MyRegistrationFieldValue>
      </div>
    </div>

    <!-- Submit Button -->
    <div class="flex justify-end">
      <button type="submit" class="ui-btn-primary" :disabled="submitting">
        <i class="fas fa-save"></i>
        <span v-if="!submitting">Save Changes</span>
        <span v-else>Saving...</span>
      </button>
    </div>
  </form>
</template>
