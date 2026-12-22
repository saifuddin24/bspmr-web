<script setup lang="ts">
// লজিক আগের registrations/form.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({
  layout: "home",
  middleware: "auth",
  requiresAuth: true,
});

const state = ref("loading");
const router = useRouter();
const route = useRoute();

const { $swal } = useNuxtApp();

const eventStore = useEventStore();
const registrationStore = useEventRegistrationStore();
const authStore = useAuthStore();

interface RegistrationFormData {
  name: string;
  phone: string;
  email: string;
  designation?: string;
  institute_id?: any;

  registration_data: Record<string, any>;
  event_registration_category_id: string;
  declaration_accepted: number;
}

const form = reactive<RegistrationFormData>({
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
    await eventStore.fetchEvent(Number(route.params.eventId));
    state.value = "initialized";
  } catch (err) {
    console.error(err);
    state.value = "error";
    return;
  }

  if (!eventStore.event?.published_at) {
    await $swal.fire("Unpublished", "Event is not published yet!", "error");
    navigateTo("/events");
  }

  // console.log(authStore.user);

  if (authStore.user) {
    const u = authStore.user;
    form.name = u.name || "";
    form.phone = u.phone || "";
    form.email = u.email || "";
    form.designation = u.designation || "";
    form.institute_id = u.institute_id || "";

    const memberData: Record<string, any> = authStore.user?.member || {};

    eventStore.event?.event_properties.forEach(
      (property: Record<string, any>) => {
        if (property.source === "member") {
          if (property.label == "date_of_birth" && memberData[property.label]) {
            // Convert date to YYYY-MM-DD format
            const date = new Date(memberData[property.label]);
            memberData[property.label] = date.toISOString().split("T")[0];
          }

          form.registration_data[property.id] =
            memberData[property.label] || "";
        }
      }
    );
  }
});

const submit = async () => {
  state.value = "submitting";

  Object.keys(errors).forEach((key) => delete errors[key]);

  try {
    const payload: RegistrationFormData = {
      name: form.name,
      phone: form.phone,
      email: form.email,
      designation: form.designation,
      institute_id: form.institute_id,
      event_registration_category_id: form.event_registration_category_id,
      declaration_accepted: form.declaration_accepted ? 1 : 0,
      registration_data: form.registration_data,
    };
    const reg = await registrationStore.createRegistration(
      eventStore.event.id,
      payload as any
    );

    console.log("Registration created:", { reg });

    state.value = "submission-success";

    toast.success("Registration submitted successfully!");

    router.replace(
      `/events/${eventStore.event.id}/registrations/${reg.id}/payment`
    );
  } catch (err: any) {
    if (err.response?.data?.errors?.phone) {
      $swal.fire({
        title: "Duplicate Phone",
        html: `
      ${err.response.data.errors.phone}<br/>
      <a href="/my-registrations" class="font-semibold text-brand-700 underline">
        Click here
      </a> for payment or Edit your registration
    `,
        icon: "error",
      });
    } else {
      toast.error(
        err.response?.data?.message || "Failed to submit registration."
      );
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
  <UiPageHero
    eyebrow="Event registration"
    title="Step 1: Registration Details"
    :subtitle="eventStore.event?.name"
    :crumbs="[
      { label: 'Events', to: '/events' },
      { label: eventStore.event?.name || 'Event', to: `/events/${route.params.eventId}/show` },
      { label: 'Register' },
    ]"
  />

  <section class="py-16">
    <div class="wrap max-w-4xl">
      <form
        @submit.prevent="submit"
        class="ui-card relative space-y-8 overflow-hidden p-6 md:p-10"
      >
        <template v-if="state == 'loading' || state == 'submitting'">
          <div class="absolute inset-x-0 top-0 h-[3px] animate-pulse bg-brand-500"></div>
          <div class="absolute inset-0 z-10 bg-white/50"></div>
        </template>

        <section class="space-y-5">
          <h2 class="border-b border-ink-100 pb-3 text-2xl font-bold text-ink-950">
            Personal Information
          </h2>
          <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label class="ui-label">Full Name (as per official documents)</label>
              <input v-model="form.name" type="text" class="ui-input" />
              <EventFormErrors :errors="errors.name" />
            </div>
            <div>
              <label class="ui-label">Phone (Mobile)</label>
              <input v-model="form.phone" type="tel" class="ui-input" />
              <EventFormErrors :errors="errors.phone" />
            </div>

            <div>
              <label class="ui-label">Email Address (Active)</label>
              <input v-model="form.email" type="email" class="ui-input" />
              <EventFormErrors :errors="errors.email" />
            </div>
            <div>
              <label class="ui-label">Designation</label>
              <input v-model="form.designation" type="text" class="ui-input" />
              <EventFormErrors :errors="errors.designation" />
            </div>

            <div class="md:col-span-2">
              <label class="ui-label">Institute</label>
              <EventInstituteInput v-model="form.institute_id" />
              <EventFormErrors :errors="errors.institute_id" />
            </div>
          </div>
        </section>

        <!-- Dynamic form inputs-->
        <section class="space-y-5">
          <h2 class="border-b border-ink-100 pb-3 text-2xl font-bold text-ink-950">
            Others Information
          </h2>

          <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
            <EventPropertyInputView
              v-for="property in eventStore.event?.event_properties || []"
              :property="property"
              :key="property.label"
              v-model="form.registration_data[property.id]"
              :memberData="memberData"
            >
              <template #error>
                <EventFormErrors
                  :errors="errors[`registration_data.${property.id}`]"
                />
              </template>
            </EventPropertyInputView>
          </div>
        </section>

        <!-- Category & Declaration -->
        <section class="space-y-6 border-t border-ink-100 pt-8">
          <div>
            <h2 class="mb-3 text-xl font-bold text-ink-950">Registration Category</h2>
            <select
              v-model="form.event_registration_category_id"
              class="ui-input"
            >
              <option value="" disabled>
                -- Select Registration Category --
              </option>

              <option
                v-for="category in eventStore.event?.registration_categories ||
                []"
                :key="category.id"
                :value="category.id"
              >
                {{ category.name }}
              </option>
            </select>

            <EventFormErrors :errors="errors.event_registration_category_id" />
          </div>

          <div>
            <div class="flex items-start gap-3 rounded-xl bg-ink-50 p-4">
              <input
                id="dec"
                type="checkbox"
                class="mt-0.5 size-4 shrink-0 accent-brand-600"
                v-model="form.declaration_accepted"
              />
              <label for="dec" class="text-sm leading-relaxed text-ink-800">
                I hereby declare that the above information is true and correct. I
                agree to abide by the rules and regulations of the BSPMR.
              </label>
            </div>
            <EventFormErrors :errors="errors.declaration_accepted" />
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
  </section>
</template>
