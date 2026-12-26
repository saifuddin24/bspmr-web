<script setup lang="ts">
// লজিক আগের event/registration/show.vue-র মতোই (Notes বক্সসহ); শুধু ডিজাইন নতুন (প্রিন্টযোগ্য ডকুমেন্ট)
const props = defineProps({
  registration: {
    type: Object as () => any,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

function statusClass(status: string) {
  return {
    "bg-green-100 text-green-800": status === "completed",
    "bg-amber-100 text-amber-800": status === "pending",
    "bg-red-100 text-red-800": status === "rejected",
  };
}

/** Safely parse a date string without timezone shift (e.g. 'YYYY-MM-DD') */
function parseDateLocal(input: any) {
  if (!input) return null;
  if (typeof input === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input)) {
    const [y, m, d] = input.split("-").map(Number);
    return new Date(y!, m! - 1, d); // local date
  }
  const dt = new Date(input);
  return Number.isNaN(dt.getTime()) ? null : dt;
}

const startDate = computed(() => parseDateLocal(props.registration?.event?.started_date));
const duration = computed(() => {
  const n = Number(props.registration?.event?.duration);
  return Number.isFinite(n) && n > 0 ? n : 0;
});
const endDate = computed(() => {
  if (!startDate.value || duration.value <= 0) return null;
  const d = new Date(startDate.value);
  d.setDate(d.getDate() + (duration.value - 1)); // inclusive range
  return d;
});

const eventDateText = computed(() => {
  if (!startDate.value) return "";
  const start = startDate.value.toLocaleDateString("en-GB");
  if (endDate.value && duration.value > 1) {
    const end = endDate.value.toLocaleDateString("en-GB");
    return `${start} - ${end}`;
  }
  return start;
});
</script>

<template>
  <div class="document-content print:text-xs print:leading-tight">
    <div
      class="ui-card space-y-5 p-5 md:p-8 print:space-y-3 print:rounded-none print:border-0 print:p-4"
      style="font-family: 'Times New Roman', Times, serif"
    >
      <!-- Header (বর্ডার ছাড়া) -->
      <header class="avoid-break flex flex-col gap-4 pb-2 sm:flex-row sm:items-start sm:justify-between print:flex-row">
        <div class="flex items-start gap-4">
          <img src="/logo.png" alt="Organization Logo" class="h-16 w-auto" />
          <div>
            <h2 class="text-xl font-bold text-ink-900 print:text-base">
              BSPMR (Bangladesh Society of Physical Medicine &amp; Rehabilitation)
            </h2>
            <p class="text-sm text-ink-600 print:text-[11px]">
              Room:130, Block: C, Bangladesh Medical University, Shahbag, Dhaka-1000
            </p>
          </div>
        </div>
        <div class="sm:text-right print:text-right">
          <p class="text-lg font-semibold text-ink-800 print:text-base">Event Registration</p>
          <p class="text-sm text-ink-600 print:text-[11px]">Ref: #{{ registration?.id }}</p>
          <p class="text-sm text-ink-600 print:text-[11px]">
            Date:
            {{ new Date(registration?.created_at).toLocaleDateString("en-GB") }}
          </p>
        </div>
      </header>

      <!-- Title -->
      <div class="avoid-break mb-4 mt-3 text-center">
        <h3 class="text-2xl font-bold uppercase tracking-wider text-ink-900 print:text-xl">
          {{ registration?.event?.name }}
        </h3>
        <div class="mt-2 text-sm text-ink-700 print:text-[12px]">
          <span v-if="registration?.event?.location">Location: {{ registration.event.location }}</span>
          <span v-if="registration?.event?.started_date" class="ml-3">
            Event Date:
            {{ eventDateText }}
          </span>
        </div>
      </div>

      <!-- Personal Information -->
      <section class="avoid-break">
        <div class="mb-2 flex items-center">
          <i class="fas fa-user mr-3 text-lg text-brand-600"></i>
          <h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base">
            Personal Information
          </h4>
        </div>

        <div class="pl-0 md:pl-8">
          <div class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2">
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Full Name</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">{{ registration.name }}</p>
            </div>
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Phone</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">{{ registration.phone }}</p>
            </div>
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Email</p>
              <p class="min-w-0 flex-1 break-all font-bold text-ink-900">{{ registration.email || "N/A" }}</p>
            </div>
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Designation</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">{{ registration.designation || "N/A" }}</p>
            </div>
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Institute</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">{{ registration.institute_name || "N/A" }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Others Information -->
      <section class="avoid-break">
        <div class="mb-2 flex items-center">
          <i class="fas fa-briefcase mr-3 text-lg text-brand-600"></i>
          <h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base">
            Others Information
          </h4>
        </div>

        <div class="pl-0 md:pl-8">
          <div class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2">
            <MyRegistrationPropertyValue
              v-for="(regData, index) in registration.registration_data || []"
              :key="regData.event_property_id || index"
              :regData="regData"
              class="px-1 py-1"
            />
          </div>
        </div>
      </section>

      <!-- Registration Details -->
      <section class="avoid-break">
        <div class="mb-2 flex items-center">
          <i class="fas fa-clipboard-check mr-3 text-lg text-brand-600"></i>
          <h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base">
            Registration Details
          </h4>
        </div>

        <div class="pl-0 md:pl-8">
          <div class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2">
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Category</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">{{ registration.registration_category?.name }}</p>
            </div>
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Fee</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">
                {{ registration.registration_fee }}
                {{ registration.registration_currency }}
              </p>
            </div>
            <div class="flex items-center">
              <p class="w-32 shrink-0 font-medium text-ink-600">Status</p>
              <p class="inline-block rounded-full px-3 py-1 text-xs font-bold" :class="statusClass(registration.status)">
                {{ registration.status }}
              </p>
            </div>
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Registered</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">
                {{ new Date(registration?.created_at).toLocaleDateString("en-GB") }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Payment Information -->
      <section class="avoid-break">
        <div class="mb-2 flex items-center">
          <i class="fas fa-receipt mr-3 text-lg text-brand-600"></i>
          <h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base">
            Payment Information
          </h4>
        </div>

        <div class="pl-0 md:pl-8">
          <div
            v-if="registration.payment_info && Object.keys(registration.payment_info).length > 0"
            class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2"
          >
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Reference</p>
              <p class="min-w-0 flex-1 break-all font-bold text-ink-900">{{ registration.payment_info.reference }}</p>
            </div>
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Method</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">{{ registration.payment_info.method }}</p>
            </div>
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Paid At</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">{{ registration.payment_info.paid_at }}</p>
            </div>
            <div class="flex">
              <p class="w-32 shrink-0 font-medium text-ink-600">Amount</p>
              <p class="min-w-0 flex-1 font-bold text-ink-900">
                {{ registration.payment_info.amount }}
                {{ registration.registration_currency }}
              </p>
            </div>
          </div>

          <div v-else class="rounded-xl bg-ink-50 py-6 text-center print:bg-white">
            <i class="fas fa-money-bill-wave no-print mb-2 text-3xl text-ink-300"></i>
            <p class="font-medium text-ink-700">Payment information not yet submitted</p>
            <div class="no-print mt-3 flex justify-center">
              <NuxtLink
                :to="`/events/${registration.event_id}/registrations/${registration.id}/payment`"
                class="ui-btn-primary"
              >
                Pay Now
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>

      <!-- Declaration -->
      <section class="avoid-break">
        <h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base">Declaration</h4>
        <div class="mt-2">
          <p class="mb-4 text-ink-800">
            I hereby declare that the above information is true and correct. I agree to abide by the rules and
            regulations of the BSPMR.
          </p>

          <div class="flex gap-6">
            <div class="flex select-none items-center">
              <div
                class="flex size-5 items-center justify-center rounded-sm border-2 border-ink-300"
                :class="{ 'border-brand-600 bg-brand-600 text-white': registration.declaration_accepted }"
              >
                <i v-if="registration.declaration_accepted" class="fas fa-check text-xs text-white"></i>
              </div>
              <span
                class="ml-2 font-medium"
                :class="registration.declaration_accepted ? 'text-brand-700' : 'text-ink-600'"
              >
                Yes
              </span>
            </div>

            <div class="flex select-none items-center">
              <div
                class="flex size-5 items-center justify-center rounded-sm border-2 border-ink-300"
                :class="{ 'border-red-500 bg-red-500 text-white': !registration.declaration_accepted }"
              >
                <i v-if="!registration.declaration_accepted" class="fas fa-times text-xs text-white"></i>
              </div>
              <span
                class="ml-2 font-medium"
                :class="!registration.declaration_accepted ? 'text-red-600' : 'text-ink-600'"
              >
                No
              </span>
            </div>
          </div>
        </div>
      </section>

      <div class="text-center" v-if="registration.status === 'approved'">
        <div class="font-bold text-green-700">
          {{ registration.status.toUpperCase() }}
        </div>
      </div>

      <!-- Signature -->
      <section class="mt-6 print:mt-2">
        <div class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2">
          <div>
            <div class="h-36 border border-dashed border-black"></div>
            <p class="mt-1 text-sm text-ink-700">Applicant Signature</p>
          </div>
          <div>
            <div v-if="!registration.signers?.length" class="h-36 border border-dashed border-black"></div>
            <div v-else class="rounded-md border border-ink-100 p-3">
              <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 print:grid-cols-2">
                <div v-for="(s, i) in registration.signers" :key="i" class="text-center">
                  <div class="flex h-20 items-center justify-center">
                    <img
                      v-if="s.signature_image_url"
                      :src="s.signature_image_url"
                      :alt="`Signature of ${s.name}`"
                      class="max-h-16 object-contain"
                    />
                    <div v-else class="h-16 w-full border border-dashed border-black/40"></div>
                  </div>
                  <div class="mt-1 text-sm font-medium leading-tight text-ink-900">
                    {{ s.name }}
                  </div>
                  <div class="text-xs leading-tight text-ink-600">
                    {{ s.designation || "" }}
                  </div>
                </div>
              </div>
            </div>
            <p class="mt-1 text-sm text-ink-700">Authorized Signature</p>
          </div>
        </div>

        <!-- অ্যাডমিনের হাতে-লেখা নোট; প্রিন্টে লুকানো (আগের মতোই) -->
        <div class="mt-4 print:hidden">
          <p class="font-medium text-ink-900">Notes:</p>
          <div class="h-24 rounded-md border border-ink-300"></div>
        </div>
      </section>
    </div>
  </div>
</template>

<style>
@media print {
  @page {
    margin: 12mm;
  }
  * {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .avoid-break {
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .no-print {
    display: none !important;
  }
}
</style>
