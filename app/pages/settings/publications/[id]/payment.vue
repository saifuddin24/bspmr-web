<script setup lang="ts">
// ⚠️ এই পেজে আগেও কোনো role সীমাবদ্ধতা ছিল না: সাধারণ লগইন করা সদস্যও My Publications থেকে এখানে আসে,
// তাই member `app` layout ব্যবহার হচ্ছে (admin নয়)। লজিক আগের payment.vue-র মতোই।
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const router = useRouter();
const publicationStore = usePublicationStore();

const paymentTab = ref<"sslcommerz" | "manual">("sslcommerz");

const loading = ref<boolean>(true);
const submitting = ref<boolean>(false);
const resubmit = ref<boolean>(false);
const pubId = ref<number>(Number(route?.params?.id));
const termsAccepted = ref(false);
const refundAccepted = ref(false);
const canPay = computed(() => termsAccepted.value && refundAccepted.value);

const { publication, payment } = storeToRefs(publicationStore);

const form = reactive({
  payment_info: {
    method: "",
    reference: "",
    paid_at: new Date().toISOString().substr(0, 10),
    amount: 0,
    sender_info: "",
    attachment: null as any,
  },
});

onMounted(async () => {
  try {
    await publicationStore.fetchPublication(pubId.value);
    await publicationStore.fetchMyPublicationPayment(pubId.value);

    if (publication.value) {
      const fee = publication.value.price || 0;
      form.payment_info.amount = parseFloat(fee);
      form.payment_info.paid_at = new Date().toISOString().substr(0, 10);
    }
    if (payment.value) {
      form.payment_info.method = payment.value?.payment_info?.method ?? "";
      form.payment_info.reference = payment.value?.payment_info?.reference;
      form.payment_info.sender_info = payment.value?.payment_info?.sender_info;
      form.payment_info.paid_at =
        payment.value?.payment_info?.paid_at ??
        new Date().toISOString().substr(0, 10);
      form.payment_info.attachment = payment.value?.payment_info?.attachment;
    }
  } finally {
    loading.value = false;
  }
});

const submitPayment = async () => {
  if (!publication.value) return;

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
    await publicationStore.updatePayment(pubId.value, { ...form.payment_info });

    toast.success("Payment information submitted successfully.");
    router.push(`/my-publication`);
  } catch (error: any) {
    console.error(error);
    toast.error(error.response?.data?.message || "Failed to submit payment info.");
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
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Confirm Publication Payment"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Publications', to: '/my-publication' },
        { label: 'Payment' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <LoaderCommon v-if="loading || submitting" />

    <div v-else-if="publication" class="ui-card space-y-6 p-5 md:p-8">
      <dl class="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Title</dt>
          <dd class="font-semibold text-ink-900">{{ publication.title }}</dd>
        </div>
        <div>
          <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Price</dt>
          <dd class="font-semibold text-ink-900">{{ publication.price }} BDT</dd>
        </div>
      </dl>

      <!-- যদি আগে পেমেন্ট করা থাকে -->
      <div v-if="payment?.payment_info && !resubmit" class="space-y-4">
        <div class="grid gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm md:grid-cols-2 md:p-5">
          <p class="flex gap-2">
            <span class="font-medium text-ink-700">Method:</span>
            <span class="font-bold text-ink-900">{{ payment.payment_info.method }}</span>
          </p>
          <p class="flex min-w-0 gap-2">
            <span class="font-medium text-ink-700">Reference:</span>
            <span class="break-all font-bold text-ink-900">{{ payment.payment_info.reference }}</span>
          </p>
          <p class="flex gap-2">
            <span class="font-medium text-ink-700">Paid At:</span>
            <span class="font-bold text-ink-900">{{ payment.payment_info.paid_at }}</span>
          </p>
          <p class="flex gap-2">
            <span class="font-medium text-ink-700">Amount:</span>
            <span class="font-bold text-ink-900">{{ payment.payment_info.amount }} BDT</span>
          </p>
        </div>
        <p class="text-center font-bold text-green-700">
          আপনি ইতোমধ্যে এই publication এর জন্য payment submit করেছেন। যদি আবার submit করতে চান নিচের বাটনে ক্লিক করুন।
        </p>
        <div class="flex justify-center">
          <button type="button" class="ui-btn-outline" @click="resubmit = true">Resubmit</button>
        </div>
      </div>

      <!-- Payment form -->
      <div v-else-if="!publication.payment_info || resubmit" class="space-y-5">
        <PaymentPolicyAgreement
          v-model:terms-accepted="termsAccepted"
          v-model:refund-accepted="refundAccepted"
        />

        <PaymentTabNavigation v-model:paymentTab="paymentTab">
          <template #sslcommerz>
            <PaymentSslCommerzPaymentSection
              payable-type="publication"
              :payable-id="pubId"
              :amount="form.payment_info.amount"
              :disabled="!canPay"
            />
          </template>
          <template #manual>
            <div class="space-y-4">
              <div class="rounded-2xl border border-pink-200 bg-pink-50 p-4 text-ink-800 md:p-5">
                <h4 class="font-bold text-ink-950">bKash Transfer (1.85% charge applies)</h4>
                <hr class="my-2 border-pink-200" />
                <p class="text-sm">
                  <strong>Account No: </strong>
                  <b class="text-lg tracking-widest text-pink-700">01754027178</b>
                </p>
                <p class="text-sm"><strong>Account Type:</strong> Personal</p>
                <p class="text-sm"><strong>Transfer Type:</strong> Send Money</p>
              </div>

              <div class="rounded-2xl border border-green-200 bg-green-50 p-4 text-ink-800 md:p-5">
                <h4 class="font-bold text-ink-950">Bank Transfer</h4>
                <hr class="my-2 border-green-200" />
                <p class="text-sm"><strong>Bank Name:</strong> Pubali Bank Limited</p>
                <p class="text-sm">
                  <strong>Account No: </strong>
                  <b class="text-lg tracking-widest text-green-700">0947901042469</b>
                </p>
                <p class="text-sm">
                  <strong>Account Name:</strong> Bangladesh Society of Physical Medicine and Rehabilitation
                </p>
                <p class="text-sm"><strong>Branch:</strong> Shahbag Avenue</p>
                <p class="text-sm"><strong>Routing No:</strong> 175276222</p>
              </div>

              <div class="rounded-2xl border border-ink-100 bg-ink-50 p-4 text-ink-800 md:p-5">
                <h4 class="font-bold text-ink-950">Cash Payment</h4>
                <hr class="my-2 border-ink-200" />
                <p class="text-sm leading-relaxed">
                  সোসাইটির দায়িত্বপ্রাপ্ত ব্যক্তির কাছে সরাসরি
                  {{ Number(form.payment_info.amount).toLocaleString("bn-BD") }} টাকা
                  ক্যাশ দিয়ে রসিদ সংগ্রহ করতে হবে এবং তা upload করতে হবে।
                </p>
              </div>

              <p class="text-center text-sm font-medium leading-relaxed text-brand-700">
                উপরে উল্লেখিত যে কোন মাধ্যমে
                <b>{{ Number(form.payment_info.amount).toLocaleString("bn-BD") }}</b>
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

              <form class="grid gap-4 border-t border-ink-100 pt-5" @submit.prevent="submitPayment">
                <div class="grid gap-4 md:grid-cols-2">
                  <div>
                    <label for="pp-method" class="ui-label">Payment Method</label>
                    <select id="pp-method" v-model="form.payment_info.method" class="ui-input" required>
                      <option value="">Select</option>
                      <option value="bKash Transfer">bKash Transfer</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                      <option value="Cash payment">Cash payment</option>
                    </select>
                  </div>

                  <div>
                    <label for="pp-date" class="ui-label">Payment Date</label>
                    <input id="pp-date" v-model="form.payment_info.paid_at" type="date" class="ui-input" />
                  </div>

                  <div>
                    <label for="pp-amount" class="ui-label">Amount Paid</label>
                    <input id="pp-amount" :value="form.payment_info.amount" type="number" disabled class="ui-input" />
                  </div>
                  <div>
                    <label for="pp-ref" class="ui-label">Transaction ID / Receipt No.</label>
                    <input id="pp-ref" v-model="form.payment_info.reference" type="text" class="ui-input" />
                  </div>
                </div>

                <div>
                  <label for="pp-sender" class="ui-label">
                    Sender Info
                    <span class="text-xs font-normal text-ink-600">(Name, Phone, Account no etc.)</span>
                  </label>
                  <textarea
                    id="pp-sender"
                    v-model="form.payment_info.sender_info"
                    rows="3"
                    class="ui-input"
                    placeholder="Name, Phone, Account No..."
                  ></textarea>
                </div>

                <div>
                  <label for="pp-proof" class="ui-label">Upload Payment Proof / Screenshot</label>
                  <input
                    id="pp-proof"
                    type="file"
                    accept="image/jpeg,image/png"
                    class="ui-input"
                    required
                    @change="onFileChange"
                  />
                  <p v-if="!form.payment_info.attachment" class="mt-1 text-xs font-semibold text-brand-700">
                    Proof of payment is required (jpg/jpeg/png).
                  </p>
                </div>

                <div class="flex justify-center">
                  <button type="submit" class="ui-btn-primary px-8" :disabled="submitting || !canPay">
                    Submit Payment Info
                  </button>
                </div>
              </form>
            </div>
          </template>
        </PaymentTabNavigation>
      </div>
    </div>
  </div>
</template>
