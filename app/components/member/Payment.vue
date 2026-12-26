<script setup lang="ts">
// লজিক আগের member/Payment.vue-র মতোই; শুধু টেমপ্লেট/স্টাইল নতুন
const props = defineProps({
  member: {
    type: Object,
    required: true,
  },
  redirect: {
    type: String,
    default: null,
  },
});

const router = useRouter();

const form = reactive({
  method: "",
  reference: "",
  sender_info: "",
  paid_at: new Date().toISOString().substr(0, 10),
  attachment: null as File | null,
  amount: 0,
});

const submitting = ref(false);
const termsAccepted = ref(false);
const refundAccepted = ref(false);
const canPay = computed(() => termsAccepted.value && refundAccepted.value);

const paymentTab = ref("sslcommerz"); // default tab

const showForm = ref(!props.member?.payment_info); // default: true if no payment_info

const enableForm = () => {
  showForm.value = true;
};

const membershipFeeStore = useMembershipFeeStore();

onMounted(async () => {
  if (!membershipFeeStore.membershipFees.length) {
    await membershipFeeStore.fetchMembershipFees();
  }
  const matched = membershipFeeStore.membershipFees.find(
    (f) => f.member_type === props.member?.member_type
  );
  form.amount = matched?.fee ?? (props.member?.member_type === "Life Member" ? 8000 : 500);
});

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0] ?? null;

  if (file && !file.type.startsWith("image/")) {
    toast.error("Only image files (jpg/jpeg/png) are allowed.");
    form.attachment = null;
    return;
  }

  form.attachment = file;
};

const submitPayment = async () => {
  if (!canPay.value) {
    toast.error("Please accept the refund policy and terms before payment.");
    return;
  }

  if (!form.method || !form.paid_at) {
    toast.error("Please fill in required fields.");
    return;
  }

  if (!form.attachment) {
    toast.error("Please upload a payment proof image.");
    return;
  }

  const formData = new FormData();
  formData.append("method", form.method);
  formData.append("currency", "BDT");
  formData.append("reference", form.reference);
  formData.append("paid_at", form.paid_at);
  formData.append("meta[sender_info]", form.sender_info);
  formData.append("meta[note]", "");
  formData.append("amount", form.amount.toString());
  formData.append("attachment", form.attachment);

  submitting.value = true;
  try {
    const memberStore = useMemberStore();
    await memberStore.submitPaymentInfo(props.member.id, formData);
    toast.success("Payment submitted successfully.");
    router.push(props?.redirect ?? "/my-membership");
  } catch (e) {
    toast.error("Failed to submit payment.");
  } finally {
    submitting.value = false;
  }
};
</script>

<template>
  <div>
    <LoaderCommon v-if="submitting" />
    <div v-else class="ui-card space-y-6 p-5 md:p-8">
      <dl class="grid gap-3 text-sm sm:grid-cols-3">
        <div>
          <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Member Name</dt>
          <dd class="font-semibold text-ink-900">{{ props.member?.user?.name || "N/A" }}</dd>
        </div>
        <div>
          <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Membership Type</dt>
          <dd class="font-semibold text-ink-900">{{ props.member?.member_type || "N/A" }}</dd>
        </div>
        <div>
          <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Expected Fee</dt>
          <dd class="font-semibold text-ink-900">
            {{
              membershipFeeStore.membershipFees
                .find((f) => f.member_type === props.member?.member_type)
                ?.fee?.toLocaleString() ??
              (props.member?.member_type === "Life Member" ? "8,000" : "500")
            }}
            BDT
          </dd>
        </div>
      </dl>

      <div
        v-if="props.member.payment_info"
        class="rounded-2xl border border-brand-100 bg-brand-50 p-4 text-ink-800 md:p-5"
      >
        <p class="text-center font-bold text-ink-950">
          You have already submitted your payment information
        </p>
        <hr class="my-3 border-brand-100" />
        <div class="grid gap-2 text-sm md:grid-cols-2">
          <p>
            <strong>Amount: </strong> {{ props.member.payment_info.amount }}
            {{ props.member.payment_info.currency }}
          </p>
          <p><strong>Date:</strong> {{ props.member.payment_info.paid_at }}</p>
          <p><strong>Payment Method:</strong> {{ props.member.payment_info.method }}</p>
          <p>
            <strong>Payment Proof: </strong>
            <a
              :href="props.member.payment_info.attachment_url"
              class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
              target="_blank"
              >See File</a
            >
          </p>
        </div>
      </div>

      <div
        v-if="props.member.payment_info && !showForm"
        class="flex flex-col items-center text-center"
      >
        <p class="font-semibold text-ink-900">আপনি ইতোমধ্যে পেমেন্টের তথ্য দিয়েছেন।</p>
        <p class="text-sm text-ink-600">
          আপনি যদি আবারও পেমেন্ট করতে চান তাহলে নীচের বাটনে ক্লিক করুন।
        </p>
        <button type="button" class="ui-btn-primary mt-4" @click="enableForm">
          আবারও পেমেন্ট করুন
        </button>
      </div>

      <div v-if="showForm" class="grid gap-5">
        <PaymentPolicyAgreement
          v-model:terms-accepted="termsAccepted"
          v-model:refund-accepted="refundAccepted"
        />

        <PaymentTabNavigation v-model:paymentTab="paymentTab">
          <template #sslcommerz>
            <PaymentSslCommerzPaymentSection
              payable-type="membership"
              :payable-id="props.member.id"
              :amount="form.amount"
              :disabled="!canPay"
            />
          </template>
          <template #manual>
            <MemberPaymentManual
              :form="form"
              :submitting="submitting"
              :can-pay="canPay"
              @file-change="onFileChange"
              @submit="submitPayment"
            />
          </template>
        </PaymentTabNavigation>
      </div>
    </div>
  </div>
</template>
