<script setup lang="ts">
// লজিক আগের member/PaymentRenew.vue-র মতোই (শুধু ম্যানুয়াল পেমেন্ট, ফি ৮০০০/৫০০); টেমপ্লেট/স্টাইল নতুন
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

onMounted(() => {
  form.amount = props.member?.member_type === "Life Member" ? 8000 : 500;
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
            {{ props.member?.member_type === "Life Member" ? "8000" : "500" }} BDT
          </dd>
        </div>
      </dl>

      <div class="grid gap-5">
        <PaymentPolicyAgreement
          v-model:terms-accepted="termsAccepted"
          v-model:refund-accepted="refundAccepted"
        />

        <MemberPaymentManual
          :form="form"
          :submitting="submitting"
          :can-pay="canPay"
          @file-change="onFileChange"
          @submit="submitPayment"
        />
      </div>
    </div>
  </div>
</template>
