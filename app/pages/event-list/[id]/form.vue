<script setup lang="ts">
const { $swal } = useNuxtApp();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

// ----- Stores & state -----
const userStore = useUserStore();
const eventStore = useEventStore();
const registrationStore = useEventRegistrationStore();
const authStore = useAuthStore();

const router = useRouter();
const route = useRoute();

const state = ref<
  | "loading"
  | "initialized"
  | "submitting"
  | "submission-success"
  | "submission-error"
  | "error"
>("loading");

const phoneQuery = ref<string>("");
const selectedUser = ref<any | null>(null);
const searching = ref(false);
const searchError = ref<string | null>(null);
const notFound = ref(false);

const userFieldsDisabled = computed(() => !!selectedUser.value);

const message = ref();

interface RegistrationFormData {
  user_id: number;
  name: string;
  phone: string;
  email: string;
  designation?: string;
  institute_id?: any;

  registration_data: Record<string, any>;
  event_registration_category_id: string;
  declaration_accepted: Number;
}

const form = reactive<RegistrationFormData>({
  user_id: 0,
  name: "",
  phone: "",
  email: "",
  designation: "",
  institute_id: null,
  registration_data: {},
  event_registration_category_id: "",
  declaration_accepted: 0,
});

const errors = reactive<Record<string, string[]>>({});
const memberData = ref<object>({});

onMounted(async () => {
  try {
    await authStore.fetchUser({ with: "member" });
    await eventStore.fetchEvent(Number(route.params.id));
    state.value = "initialized";
  } catch (err) {
    console.error(err);
    state.value = "error";
  }
});

// ---------- User search / select / create ----------
const searchByPhone = async () => {
  if (!phoneQuery.value) return;
  searching.value = true;
  searchError.value = null;
  selectedUser.value = null;
  notFound.value = false;

  try {
    const u = await userStore.searchUserByPhone(phoneQuery.value.trim());
    if (u && u.id) {
      selectedUser.value = u;
      notFound.value = false;

      // Autofill form
      form.user_id = u.id;
      form.name = u.name || "";
      form.phone = u.phone || phoneQuery.value;
      form.email = u.email || "";
      form.designation = u.designation || "";
      form.institute_id = u.institute_id ?? null;
    } else {
      notFound.value = true;
      form.user_id = 0;
      form.phone = phoneQuery.value.trim();
    }
  } catch (e: any) {
    searchError.value = e?.message || "Search failed";
  } finally {
    searching.value = false;
  }
};

const clearSelectedUser = () => {
  selectedUser.value = null;
  notFound.value = false;
  searchError.value = null;
  form.user_id = 0;
};

// পাসওয়ার্ড ছাড়াই (OTP ফ্লো) নতুন ইউজার তৈরি
const ensureUserId = async (): Promise<number> => {
  if (selectedUser.value?.id) return selectedUser.value.id;

  // Create flow (name + phone minimally required)
  const payload = {
    name: form.name,
    email: form.email,
    phone: form.phone,
    designation: form.designation,
    institute_id: form.institute_id,
    role: "User", // ব্যাকএন্ডে ডিফল্ট থাকলে বাদ দিতে পারেন
    // password বাদ: nullable + OTP দিয়ে সেট করবে
  };

  if (!payload.name || !payload.phone) {
    throw new Error("Name and Phone are required to create a new user.");
  }

  // আপনার store টাইপ কড়া হলে `as any` দিন
  const created = await userStore.createUser(payload as any);
  const createdUser = created?.user || created;
  selectedUser.value = createdUser;

  // reflect to form
  form.user_id = createdUser.id;
  form.name = createdUser.name || form.name;
  form.email = createdUser.email || form.email;
  form.phone = createdUser.phone || form.phone;
  form.designation = createdUser.designation || form.designation;
  form.institute_id = createdUser.institute_id ?? form.institute_id;

  return createdUser.id;
};

const createUserNow = async () => {
  try {
    await ensureUserId();
    toast.success("User created & selected.");
  } catch (e: any) {
    toast.error(e?.message || "User create failed.");
  }
};

// ---------- Submit ----------
const submit = async () => {
  state.value = "submitting";
  Object.keys(errors).forEach((key) => delete errors[key]);

  try {
    // প্রথমে user নিশ্চিত
    const userId = await ensureUserId();

    const payload: RegistrationFormData = {
      user_id: userId,
      name: form.name,
      phone: form.phone,
      email: form.email,
      designation: form.designation,
      institute_id: form.institute_id,
      event_registration_category_id: form.event_registration_category_id,
      declaration_accepted: form.declaration_accepted ? 1 : 0,
      registration_data: form.registration_data,
    };

    const res = await registrationStore.createRegistration(
      eventStore.event.id,
      payload as any
    );

    state.value = "submission-success";
    toast.success("Registration submitted successfully!");

    // বিভিন্ন শেইপ সাপোর্ট
    const reg = res?.registration || res;
    const regId =
      reg?.id ?? res?.data?.registration?.id ?? reg?.registration?.id;

    if (regId) {
      router.replace(
        `/events/${eventStore.event.id}/registrations/${regId}/payment`
      );
    }
  } catch (err: any) {
    const errorMessage =
      err.response?.data?.message ||
      err.message ||
      "Failed to submit registration.";

    if (err.response?.data?.errors?.phone) {
      $swal.fire({
        title: "Duplicate Phone",
        html: `
          ${err.response.data.errors.phone}<br/>
          <a href="/my-registrations" class="font-bold text-brand-700 underline">Click here</a>
          for payment or Edit your registration
        `,
        icon: "error",
      });
    } else {
      message.value = errorMessage;
      toast.error(errorMessage);
    }

    if (err.response?.data?.errors) {
      Object.assign(errors, err.response.data.errors);
    } else {
      console.error(err);
    }
    state.value = "submission-error";
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Register a Participant"
      :subtitle="eventStore.event?.name"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Registration Form' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <!-- User Lookup (Admin only) -->
    <div class="ui-card p-5 md:p-8">
      <h2 class="mb-4 text-lg font-extrabold text-ink-900">User Lookup</h2>

      <div class="grid grid-cols-1 items-end gap-3 md:grid-cols-[1fr_auto_auto]">
        <div>
          <label for="phone-search" class="ui-label">Search by Phone</label>
          <input id="phone-search" v-model="phoneQuery" type="tel" class="ui-input" placeholder="01XXXXXXXXX" />
        </div>

        <button type="button" class="ui-btn-primary" :disabled="searching || !phoneQuery" @click="searchByPhone">
          <i class="far fa-search"></i>
          {{ searching ? "Searching..." : "Search" }}
        </button>

        <button v-if="selectedUser" type="button" class="ui-btn-outline" @click="clearSelectedUser">
          Change User
        </button>
      </div>

      <p v-if="searchError" class="mt-3 text-sm text-red-600">{{ searchError }}</p>

      <!-- Selected user summary -->
      <div v-if="selectedUser" class="mt-5 rounded-xl border border-ink-100 bg-ink-50 p-4">
        <div class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-500">Selected User</div>
        <div class="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          <div class="min-w-0 break-words"><b class="text-ink-900">Name:</b> {{ selectedUser.name }}</div>
          <div class="min-w-0 break-words"><b class="text-ink-900">Phone:</b> {{ selectedUser.phone }}</div>
          <div class="min-w-0 break-words"><b class="text-ink-900">Email:</b> {{ selectedUser.email }}</div>
          <div class="min-w-0 break-words"><b class="text-ink-900">Designation:</b> {{ selectedUser.designation }}</div>
          <div class="min-w-0 break-words"><b class="text-ink-900">Institute ID:</b> {{ selectedUser.institute_id }}</div>
        </div>
      </div>

      <!-- Helper text when nothing selected or notFound false -->
      <p v-else-if="!notFound" class="mt-4 text-sm text-ink-600">
        Not found? Fill the fields below to create a new user automatically on submit.
      </p>
    </div>

    <!-- Registration form -->
    <div class="ui-card relative space-y-6 overflow-hidden p-5 md:p-8">
      <!-- Not found panel -->
      <div v-if="notFound" class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-800">
        <div class="font-bold">No user found for {{ phoneQuery }}.</div>
        <div class="mt-1 text-sm">
          Fill the fields below to create a new user. The user can set the password later via OTP.
        </div>
        <div class="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" class="ui-btn-primary px-4 py-2" @click="createUserNow">Create user now</button>
          <button type="button" class="ui-btn-outline px-4 py-2" @click="clearSelectedUser">Cancel</button>
        </div>
      </div>

      <form class="space-y-8" @submit.prevent="submit">
        <template v-if="state == 'loading' || state == 'submitting'">
          <div class="absolute inset-x-0 top-0 h-[3px] animate-pulse bg-brand-500"></div>
          <div class="absolute inset-0 z-10 bg-white/50"></div>
        </template>

        <section class="space-y-5">
          <h2 class="border-b border-ink-100 pb-3 text-xl font-extrabold text-ink-900">Personal Information</h2>
          <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div class="min-w-0">
              <label class="ui-label">Full Name (as per official documents)</label>
              <input v-model="form.name" type="text" class="ui-input" :disabled="userFieldsDisabled" />
              <LaravelErrors :errors="errors.name" />
            </div>

            <div class="min-w-0">
              <label class="ui-label">Phone (Mobile)</label>
              <input v-model="form.phone" type="tel" class="ui-input" :disabled="userFieldsDisabled" />
              <LaravelErrors :errors="errors.phone" />
            </div>

            <div class="min-w-0">
              <label class="ui-label">Email Address (Active)</label>
              <input v-model="form.email" type="email" class="ui-input" :disabled="userFieldsDisabled" />
              <LaravelErrors :errors="errors.email" />
            </div>

            <div class="min-w-0">
              <label class="ui-label">Designation</label>
              <input v-model="form.designation" type="text" class="ui-input" :disabled="userFieldsDisabled" />
              <LaravelErrors :errors="errors.designation" />
            </div>

            <div class="min-w-0 md:col-span-2">
              <label class="ui-label">Institute</label>
              <!-- InstituteInput-এ disabled prop নেই, তাই wrapper দিয়ে লক -->
              <div :class="userFieldsDisabled ? 'pointer-events-none opacity-60' : ''">
                <InstituteInput v-model="form.institute_id" :disabled="userFieldsDisabled" />
              </div>
              <LaravelErrors :errors="errors.institute_id" />
            </div>
          </div>
        </section>

        <!-- Dynamic form inputs -->
        <section class="space-y-5">
          <h2 class="border-b border-ink-100 pb-3 text-xl font-extrabold text-ink-900">Others Information</h2>
          <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
            <EventPropertyInputView
              v-for="property in eventStore.event?.event_properties || []"
              :key="property.label"
              v-model="form.registration_data[property.id]"
              :property="property"
              :member-data="memberData"
            >
              <template #error>
                <LaravelErrors :errors="errors[`registration_data.${property.id}`]" />
              </template>
            </EventPropertyInputView>
          </div>
        </section>

        <!-- Category & Declaration -->
        <section class="space-y-6 border-t border-ink-100 pt-8">
          <div>
            <h2 class="mb-3 text-lg font-extrabold text-ink-900">Registration Category</h2>
            <select v-model="form.event_registration_category_id" class="ui-input">
              <option value="" disabled>-- Select Registration Category --</option>
              <option
                v-for="category in eventStore.event?.registration_categories || []"
                :key="category.id"
                :value="category.id"
              >
                {{ category.name }}
              </option>
            </select>
            <LaravelErrors :errors="errors.event_registration_category_id" />
          </div>

          <div>
            <div class="flex items-start gap-3 rounded-xl bg-ink-50 p-4">
              <input
                id="dec"
                v-model="form.declaration_accepted"
                type="checkbox"
                class="mt-0.5 size-4 shrink-0 accent-brand-600"
              />
              <label for="dec" class="text-sm leading-relaxed text-ink-800">
                I hereby declare that the above information is true and correct. I agree to abide by the rules and
                regulations of the BSPMR.
              </label>
            </div>
            <LaravelErrors :errors="errors.declaration_accepted" />
          </div>
        </section>

        <!-- Submit -->
        <div class="flex justify-center border-t border-ink-100 pt-6">
          <button type="submit" class="ui-btn-primary px-8 py-3.5" :disabled="state === 'submitting'">
            {{ state == "submitting" ? "Please wait..." : "Continue to Payment" }}
            <i v-if="state != 'submitting'" class="far fa-arrow-right"></i>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
