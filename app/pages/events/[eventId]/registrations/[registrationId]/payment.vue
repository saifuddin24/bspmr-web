<script setup lang="ts">
// লজিক আগের registrations/[registrationId]/payment.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({
  layout: "home",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const router = useRouter();
const registrationStore = useEventRegistrationStore();

const loading = ref<boolean>(true);
const submitting = ref<boolean>(false);
const resubmit = ref<boolean>(false);
const paymentTab = ref<"sslcommerz" | "manual">("sslcommerz");
const termsAccepted = ref(false);
const refundAccepted = ref(false);

const { registration } = storeToRefs(registrationStore);

const form = reactive({
  payment_info: {
    method: "",
    reference: "",
    paid_at: "",
    amount: 0,
    sender_info: "",
    attachment: null as File | null,
  },
});

onMounted(async () => {
  try {
    const eventId = Number(route.params.eventId);
    const regId = Number(route.params.registrationId);
    const fetched = await registrationStore.fetchRegistration(eventId, regId, {
      with_category: 1,
    });

    if (fetched) {
      const fee = Number(
        fetched.registration_fee ||
          fetched?.registration_category?.registration_fee ||
          0
      );
      form.payment_info.amount = fee;
      form.payment_info.paid_at = new Date().toISOString().substr(0, 10);
    }
  } finally {
    loading.value = false;
  }
});

// zero-fee detector
const isFree = computed(() => {
  const r = registration.value;
  const fee = Number(
    r?.registration_category?.registration_fee ?? r?.registration_fee ?? 0
  );
  return fee === 0;
});

const canPay = computed(() => termsAccepted.value && refundAccepted.value);

const submitPayment = async () => {
  if (!registration.value) return;

  if (!canPay.value) {
    toast.error("Please accept the refund policy and terms before payment.");
    return;
  }

  if (
    !form.payment_info.method ||
    !form.payment_info.reference ||
    !form.payment_info.sender_info ||
    !form.payment_info.paid_at
  ) {
    alert("Please fill in all required fields.");
    return;
  }

  submitting.value = true;

  try {
    await registrationStore.updatePayment(
      Number(route.params.eventId),
      Number(registration.value?.id || ""),
      form
    );

    toast.success("Payment information submitted successfully.");
    router.push("/my-registrations");
  } catch (error: any) {
    console.error(error);
    toast.error(
      error.response?.data?.message || "Failed to submit payment info."
    );
  } finally {
    submitting.value = false;
  }
};

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    form.payment_info.attachment = target.files[0];
  }
};
</script>

<template>
  <UiPageHero
    eyebrow="Event registration"
    title="Confirm Event Registration Payment"
    :crumbs="[
      { label: 'Events', to: '/events' },
      { label: 'Registration' },
      { label: 'Payment' },
    ]"
  />

  <section class="py-16">
    <div class="wrap max-w-4xl space-y-6">
      <LoaderCommon v-if="loading || submitting" />

      <div v-else-if="registration" class="ui-card space-y-6 p-6 md:p-10">
        <!-- Basic info -->
        <dl class="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          <div>
            <dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Name</dt>
            <dd class="mt-0.5 font-semibold text-ink-900">{{ registration.name || "N/A" }}</dd>
          </div>
          <div>
            <dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Phone</dt>
            <dd class="mt-0.5 font-semibold text-ink-900">{{ registration.phone || "N/A" }}</dd>
          </div>
          <div>
            <dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Email</dt>
            <dd class="mt-0.5 break-all font-semibold text-ink-900">{{ registration.email || "N/A" }}</dd>
          </div>
          <div>
            <dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Designation</dt>
            <dd class="mt-0.5 font-semibold text-ink-900">{{ registration.designation || "N/A" }}</dd>
          </div>
          <div>
            <dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Category</dt>
            <dd class="mt-0.5 font-semibold text-ink-900">
              {{ registration.registration_category?.name }}
            </dd>
          </div>
          <div>
            <dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Fee</dt>
            <dd class="mt-0.5 font-bold text-brand-700">
              {{
                registration.registration_category?.registration_fee ??
                registration.registration_fee
              }}
              {{
                registration.registration_category?.registration_currency ??
                registration.registration_currency
              }}
            </dd>
          </div>
        </dl>

        <!-- FREE CASE -->
        <div
          v-if="isFree"
          class="rounded-2xl border border-green-200 bg-green-50 p-5 text-center text-green-900"
        >
          <p class="font-semibold">
            This event is complimentary for selected individuals. <br />
            <span class="text-red-600">No payment is required. </span> <br />Your
            registration is confirmed. Thank you!
          </p>
        </div>

        <!-- PAID CASE -->
        <template v-else>
          <!-- Already submitted (and not resubmitting) -->
          <div v-if="registration.payment_info && !resubmit" class="space-y-4">
            <div
              class="grid grid-cols-1 gap-3 rounded-2xl border border-green-200 bg-green-50 p-5 md:grid-cols-2"
            >
              <div class="flex gap-2">
                <p class="font-medium text-ink-600">Method:</p>
                <p class="font-bold text-ink-900">
                  {{ registration.payment_info.method }}
                </p>
              </div>
              <div class="flex gap-2">
                <p class="font-medium text-ink-600">Reference:</p>
                <p class="break-all font-bold text-ink-900">
                  {{ registration.payment_info.reference }}
                </p>
              </div>

              <div class="flex gap-2">
                <p class="font-medium text-ink-600">Paid At:</p>
                <p class="font-bold text-ink-900">
                  {{ registration.payment_info.paid_at }}
                </p>
              </div>
              <div class="flex gap-2">
                <p class="font-medium text-ink-600">Amount:</p>
                <p class="font-bold text-ink-900">
                  {{ registration.payment_info.amount }}
                  {{ registration.registration_currency }}
                </p>
              </div>
            </div>
            <p class="text-center font-bold text-green-700">
              আপনি ইতোমধ্যে এই ইভেন্টের জন্য পেমেন্টে তথ্য সাবমিট করেছেন। যদি
              পুনরায় সাবমিট করতে চান নীচের বাটনে ক্লিক করুন।
            </p>
            <div class="flex justify-center">
              <button class="ui-btn-outline" type="button" @click="resubmit = true">
                Resubmit
              </button>
            </div>
          </div>

          <!-- New submission OR resubmission -->
          <div v-else class="space-y-5">
            <PaymentPolicyAgreement
              v-model:terms-accepted="termsAccepted"
              v-model:refund-accepted="refundAccepted"
            />

            <PaymentTabNavigation v-model:paymentTab="paymentTab">
              <template #sslcommerz>
                <PaymentSslCommerzPaymentSection
                  payable-type="event"
                  :payable-id="registration.id"
                  :amount="form.payment_info.amount"
                  :disabled="!canPay"
                />
              </template>

              <template #manual>
                <div class="space-y-4">
                  <div class="rounded-2xl bg-pink-50 p-5 text-ink-800">
                    <h4 class="text-lg font-bold text-ink-950">bKash Transfer (1.85% charge applies)</h4>
                    <hr class="mb-3 mt-2 border-ink-200" />
                    <p>
                      <strong>Account No: </strong>
                      <b class="text-lg tracking-widest text-pink-700">01754027178</b>
                    </p>
                    <p><strong>Account Type:</strong> Personal</p>
                    <p><strong>Transfer Type:</strong> Send Money</p>
                  </div>
                  <div class="rounded-2xl bg-green-50 p-5 text-ink-800">
                    <h4 class="text-lg font-bold text-ink-950">Bank Transfer</h4>
                    <hr class="mb-3 mt-2 border-ink-200" />
                    <p><strong>Bank Name:</strong> Pubali Bank Limited</p>
                    <p>
                      <strong>Account No: </strong>
                      <b class="text-lg tracking-widest text-green-700">0947901042469</b>
                    </p>
                    <p>
                      <strong>Account Name:</strong> Bangladesh Society of Physical
                      Medicine and Rehabilitation
                    </p>
                    <p><strong>Branch:</strong> Shahbag Avenue</p>
                    <p><strong>Routing No:</strong> 175276222</p>
                  </div>
                  <div class="rounded-2xl bg-ink-50 p-5 text-ink-800">
                    <h4 class="text-lg font-bold text-ink-950">Cash Payment</h4>
                    <hr class="mb-3 mt-2 border-ink-200" />
                    <p>
                      সোসাইটির দায়িত্বপ্রাপ্ত অর্থ সম্পাদক বা অফিস সম্পাদক বা
                      দায়িত্বপ্রাপ্ত অন্য কোন ব্যক্তির নিকট সরাসরি
                      {{ Number(form.payment_info.amount).toLocaleString("bn-BD") }}
                      টাকা ক্যাশ দিয়ে মানি রিসিট সংগ্রহ করে, তা আপলোড করতে হবে।
                    </p>
                  </div>
                  <div>
                    <p class="text-center text-brand-700">
                      উপরে উল্লেখিত যে কোন মাধ্যমে
                      <b>{{
                        Number(form.payment_info.amount).toLocaleString("bn-BD")
                      }}</b>
                      টাকা (বিকাশ হলে <b>১.৮৫ %</b> চার্জসহ মোট
                      <b>{{
                        Number(
                          (
                            form.payment_info.amount +
                            form.payment_info.amount * 0.0185
                          ).toFixed(0)
                        ).toLocaleString("bn-BD")
                      }}</b>
                      টাকা) পাঠিয়ে, রিসিট/স্ক্রিনশটসহ নিচের ফরমটি সাবমিট করুন।
                    </p>
                  </div>
                  <hr class="border-ink-100" />

                  <form @submit.prevent="submitPayment" class="space-y-4">
                    <div class="grid gap-5">
                      <div class="grid gap-5 md:grid-cols-2">
                        <div>
                          <label class="ui-label">Payment Method</label>
                          <select
                            v-model="form.payment_info.method"
                            class="ui-input"
                            required
                          >
                            <option value="">Select</option>
                            <option value="bKash Transfer">bKash Transfer</option>
                            <option value="Bank Transfer">Bank Transfer</option>
                            <option value="Cash payment">Cash payment</option>
                          </select>
                        </div>

                        <div>
                          <label class="ui-label">Payment Date</label>
                          <input
                            v-model="form.payment_info.paid_at"
                            type="date"
                            class="ui-input"
                          />
                        </div>

                        <div>
                          <label class="ui-label">Amount Paid</label>
                          <input
                            :value="form.payment_info.amount"
                            type="number"
                            disabled
                            class="ui-input"
                          />
                        </div>
                        <div>
                          <label class="ui-label">
                            Transaction ID / Scroll &amp; Batch / Receipt No.
                          </label>
                          <input
                            v-model="form.payment_info.reference"
                            type="text"
                            class="ui-input"
                          />
                        </div>
                      </div>

                      <div class="space-y-5">
                        <div>
                          <label class="ui-label">
                            Sender Info
                            <span class="text-xs font-normal text-ink-500">(Name, Phone, Account no etc.)</span>
                          </label>
                          <textarea
                            v-model="form.payment_info.sender_info"
                            rows="3"
                            class="ui-input"
                            placeholder="Name, Phone, Account No..."
                          ></textarea>
                        </div>

                        <div>
                          <label class="ui-label">Upload Payment Proof / Screenshot</label>
                          <input
                            type="file"
                            accept="image/jpeg,image/png"
                            @change="onFileChange"
                            class="ui-input file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-600 file:px-4 file:py-1.5 file:text-sm file:font-bold file:text-white hover:file:bg-brand-700"
                            required
                          />
                          <p
                            v-if="!form.payment_info.attachment"
                            class="mt-1.5 text-xs font-medium text-red-600"
                          >
                            Proof of payment is required (jpg/jpeg/png).
                          </p>
                        </div>
                      </div>

                      <div class="flex justify-center">
                        <button
                          class="ui-btn-primary px-8 py-3.5"
                          :disabled="submitting || !canPay"
                          @click="submitPayment"
                        >
                          Submit Payment Info
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </template>
            </PaymentTabNavigation>
          </div>
        </template>
      </div>

      <div class="flex justify-center gap-3">
        <button type="button" class="ui-btn-outline" @click="router.back()">
          <i class="far fa-arrow-left"></i> <span class="hidden md:inline">Back</span>
        </button>
        <NuxtLink to="/my-registrations" class="ui-btn-primary">My Registrations</NuxtLink>
      </div>
    </div>
  </section>
</template>
