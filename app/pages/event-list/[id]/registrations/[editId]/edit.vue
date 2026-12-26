<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute } from "vue-router";

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

// ----- Stores -----
const eventStore = useEventStore();
const registrationStore = useEventRegistrationStore();
const authStore = useAuthStore();

// ----- Router/Route -----
const route = useRoute();
const router = useRouter();
const eventId = Number(route.params.id);
const editId = Number(route.params.editId);

// ----- State -----
const state = ref<
  | "loading"
  | "initialized"
  | "submitting"
  | "submission-success"
  | "submission-error"
  | "error"
>("loading");
const errors = ref<Record<string, string[]>>({});

// ----- Form -----
interface RegistrationFormData {
  user_id: number;
  name: string;
  phone: string;
  email: string;
  designation?: string;
  institute_id?: number | null;
  institute_name?: string | null;
  registration_data: Record<string, any>;
  event_registration_category_id: number | null;
  declaration_accepted: boolean;
  registration_fee: number | string | null;
  registration_currency: string | null;
}

const form = reactive<RegistrationFormData>({
  user_id: 0,
  name: "",
  phone: "",
  email: "",
  designation: "",
  institute_id: null,
  institute_name: null,
  registration_data: {},
  event_registration_category_id: null,
  declaration_accepted: false,
  registration_fee: null,
  registration_currency: null,
});

// ----- Helpers (use category store) -----
const categories = computed(
  () => registrationStore.registrationCategories ?? []
);

const dynamicFormData = reactive<Record<any, any>>({});

// ----- Load Event + Registration + Categories -----
const hydrateFromRegistration = (reg: any) => {
  const r = reg?.registration ?? reg;

  form.user_id = r.user_id ?? r.user?.id ?? 0;
  form.name = r.name ?? r.user?.name ?? "";
  form.phone = r.phone ?? r.user?.phone ?? "";
  form.email = r.email ?? r.user?.email ?? "";
  form.designation = r.designation ?? r.user?.designation ?? "";
  form.institute_id = r.institute_id ?? r.user?.institute_id ?? null;
  form.institute_name = r.institute_name ?? r.user?.institute?.name ?? null;

  form.registration_data = r.registration_data ?? {};

  Object.keys(r?.registration_data || {}).forEach((propId) => {
    dynamicFormData[propId] = r?.registration_data[propId]?.value;
  });

  const catId =
    r.event_registration_category_id ?? r.registration_category?.id ?? null;
  form.event_registration_category_id = catId !== null ? Number(catId) : null;

  form.declaration_accepted = !!r.declaration_accepted;
  form.registration_fee = r.registration_fee ?? null;
  form.registration_currency = r.registration_currency ?? null;
};

onMounted(async () => {
  try {
    await authStore.fetchUser({ with: "member" });

    // ইভেন্ট (শিরোনাম/প্রপার্টি ইত্যাদি)
    await eventStore.fetchEvent(eventId);

    // ✅ ক্যাটাগরি লিস্ট স্টোর থেকে লোড
    await registrationStore.fetchRegistrationCategories(eventId);

    // রেজিস্ট্রেশন
    const reg = await registrationStore.fetchRegistration(eventId, editId);
    hydrateFromRegistration(reg);

    state.value = "initialized";
  } catch (err) {
    console.error(err);
    state.value = "error";
  }
});

// ----- Auto fill fee/currency on category change -----
watch(
  () => form.event_registration_category_id,
  (val) => {
    if (val == null) return;
    const selected = categories.value.find(
      (c: any) => Number(c.id) === Number(val)
    );
    if (selected) {
      form.registration_fee =
        selected.registration_fee ?? form.registration_fee;
      form.registration_currency =
        selected.registration_currency ?? form.registration_currency;
    }
  }
);

// ---------- Submit (Admin Update) ----------
const submit = async () => {
  state.value = "submitting";
  errors.value = {};

  try {
    const payload: any = {
      user_id: form.user_id,
      name: form.name,
      phone: form.phone,
      email: form.email,
      designation: form.designation,
      institute_id: form.institute_id,
      registration_data: dynamicFormData,
      event_registration_category_id: form.event_registration_category_id,
      declaration_accepted: form.declaration_accepted ? 1 : 0,
      registration_fee: form.registration_fee,
      registration_currency: form.registration_currency,
    };

    const updated = await registrationStore.updateRegistration(
      eventId,
      editId,
      payload
    );

    toast.success("Registration updated successfully!");
    state.value = "submission-success";
    hydrateFromRegistration(updated);
    router.back();
  } catch (err: any) {
    const msg =
      err?.response?.data?.message ||
      err?.message ||
      "Failed to update registration.";
    if (err?.response?.data?.errors) {
      errors.value = err.response.data.errors;
    }
    toast.error(msg);
    state.value = "submission-error";
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit Registration"
      subtitle="Update the registrant's details, category and fee."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Event', to: `/event-list/${eventId}/show` },
        { label: 'Responses', to: `/event-list/${eventId}/response` },
        { label: 'Registration', to: `/event-list/${eventId}/registrations/${editId}` },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
      <NuxtLink :to="`/event-list/${$route.params.id}/registrations/${$route.params.editId}`" class="ui-btn-outline">
        <i class="far fa-eye"></i> View Details
      </NuxtLink>
    </UiPanelHead>

    <template v-if="state == 'loading' || state == 'submitting'">
      <LoaderCommon />
    </template>
    <UiEmpty
      v-else-if="state == 'error'"
      icon="fa-exclamation-triangle"
      tone="error"
      message="Failed to load the registration."
    />
    <form v-else class="ui-card space-y-8 p-5 md:p-8" @submit.prevent="submit">
      <!-- Personal -->
      <section class="space-y-4">
        <h2 class="border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">Personal Information</h2>

        <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label class="ui-label" for="reg-name">Full Name</label>
            <input id="reg-name" v-model="form.name" type="text" class="ui-input" />
            <LaravelErrors :errors="errors.name" />
          </div>

          <div>
            <label class="ui-label" for="reg-phone">Phone</label>
            <input id="reg-phone" v-model="form.phone" type="tel" class="ui-input" />
            <LaravelErrors :errors="errors.phone" />
          </div>

          <div>
            <label class="ui-label" for="reg-email">Email</label>
            <input id="reg-email" v-model="form.email" type="email" class="ui-input" />
            <LaravelErrors :errors="errors.email" />
          </div>

          <div>
            <label class="ui-label" for="reg-designation">Designation</label>
            <input id="reg-designation" v-model="form.designation" type="text" class="ui-input" />
            <LaravelErrors :errors="errors.designation" />
          </div>

          <div class="md:col-span-2">
            <label class="ui-label">Institute</label>
            <InstituteInput v-model="form.institute_id" />
            <LaravelErrors :errors="errors.institute_id" />
          </div>
        </div>
      </section>

      <!-- Category + Fee/Currency -->
      <section class="space-y-4">
        <h2 class="border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">Registration Category</h2>

        <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <label class="ui-label" for="reg-category">Category</label>
            <select id="reg-category" v-model="form.event_registration_category_id" class="ui-input">
              <option :value="null" disabled>-- Select Registration Category --</option>
              <option v-for="category in categories" :key="category.id" :value="Number(category.id)">
                {{ category.name }}
              </option>
            </select>
            <LaravelErrors :errors="errors.event_registration_category_id" />
          </div>

          <div>
            <label class="ui-label" for="reg-fee">Registration Fee</label>
            <input id="reg-fee" v-model="form.registration_fee" type="number" step="0.01" class="ui-input" />
            <LaravelErrors :errors="errors.registration_fee" />
          </div>

          <div>
            <label class="ui-label" for="reg-currency">Currency</label>
            <input
              id="reg-currency"
              v-model="form.registration_currency"
              type="text"
              class="ui-input"
              placeholder="e.g., BDT, USD"
            />
            <LaravelErrors :errors="errors.registration_currency" />
          </div>
        </div>
      </section>

      <!-- Dynamic fields -->
      <section
        v-if="form.registration_data && Object.keys(form.registration_data).length"
        class="space-y-4"
      >
        <h2 class="border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">Other Information</h2>

        <div class="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2">
          <div v-for="property in eventStore.event?.event_properties || []" :key="property.id">
            <EventPropertyInputView :property="property" v-model="dynamicFormData[property.id]">
              <template #error>
                <LaravelErrors :errors="errors[`registration_data.${property.id}.value`]" />
              </template>
            </EventPropertyInputView>

            <MyRegistrationFieldValue
              v-if="property.input_type == 'file'"
              class="mt-2 font-semibold"
              :regData="form.registration_data?.[property.id] || {}"
            />
          </div>
        </div>
      </section>

      <!-- Declaration -->
      <section class="space-y-2">
        <label for="dec" class="flex items-start gap-3 text-sm text-ink-800">
          <input
            id="dec"
            type="checkbox"
            class="mt-0.5 size-4 shrink-0 accent-brand-600"
            v-model="form.declaration_accepted"
          />
          <span>
            I hereby declare that the above information is true and correct. I
            agree to abide by the rules and regulations of the BSPMR.
          </span>
        </label>
        <LaravelErrors :errors="errors.declaration_accepted" />
      </section>

      <div class="flex items-center justify-end gap-3 border-t border-ink-100 pt-5">
        <button type="submit" class="ui-btn-primary" :disabled="state === 'submitting'">
          <i class="fas fa-save"></i>
          {{ state == "submitting" ? "Saving..." : "Save Changes" }}
        </button>
      </div>
    </form>
  </div>
</template>
