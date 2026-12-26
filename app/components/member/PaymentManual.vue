<script setup lang="ts">
// ম্যানুয়াল পেমেন্ট ব্লক (bKash / ব্যাংক / ক্যাশ নির্দেশনা + ফর্ম ফিল্ড)।
// আগে Payment, PaymentRenew, PaymentForLifeMember-এ তিনবার কপি ছিল; এখন এক জায়গায়।
// স্টেট ও submit লজিক প্যারেন্টেই থাকে (আগের মতো), এখানে শুধু টেমপ্লেট।
const props = defineProps<{
  form: {
    method: string;
    reference: string;
    sender_info: string;
    paid_at: string;
    attachment: File | null;
    amount: number;
  };
  submitting: boolean;
  canPay: boolean;
}>();

const emit = defineEmits<{
  (e: "file-change", event: Event): void;
  (e: "submit"): void;
}>();
</script>

<template>
  <div class="space-y-4">
    <!-- Manual Payment Methods -->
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
        <strong>Account Name:</strong> Bangladesh Society of Physical Medicine and
        Rehabilitation
      </p>
      <p class="text-sm"><strong>Branch:</strong> Shahbag Avenue</p>
      <p class="text-sm"><strong>Routing No:</strong> 175276222</p>
    </div>

    <div class="rounded-2xl border border-ink-100 bg-ink-50 p-4 text-ink-800 md:p-5">
      <h4 class="font-bold text-ink-950">Cash Payment</h4>
      <hr class="my-2 border-ink-200" />
      <p class="text-sm leading-relaxed">
        সোসাইটির দায়িত্বপ্রাপ্ত অর্থ সম্পাদক বা অফিস সম্পাদক বা দায়িত্বপ্রাপ্ত অন্য
        কোন ব্যক্তির নিকট সরাসরি
        {{ Number(props.form.amount).toLocaleString("bn-BD") }} টাকা ক্যাশ দিয়ে মানি
        রিসিট সংগ্রহ করে, তা আপলোড করতে হবে।
      </p>
    </div>

    <p class="text-center text-sm font-medium leading-relaxed text-brand-700">
      উপরে উল্লেখিত যে কোন মাধ্যমে
      <b>{{ Number(props.form.amount).toLocaleString("bn-BD") }}</b> টাকা (বিকাশ হলে
      <b>১.৮৫ %</b> চার্জসহ মোট
      <b>{{
        Number(
          (props.form.amount + props.form.amount * 0.0185).toFixed(0)
        ).toLocaleString("bn-BD")
      }}</b>
      টাকা) পাঠিয়ে, রিসিট/স্ক্রিনশটসহ নিচের ফরমটি সাবমিট করুন।
    </p>

    <div class="grid gap-4">
      <div class="grid gap-4 md:grid-cols-2">
        <div>
          <label class="ui-label">Payment Method</label>
          <select v-model="props.form.method" class="ui-input" required>
            <option value="">Select</option>
            <option value="bKash Transfer">bKash Transfer</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cash payment">Cash payment</option>
          </select>
        </div>

        <div>
          <label class="ui-label">Payment Date</label>
          <input v-model="props.form.paid_at" type="date" class="ui-input" />
        </div>

        <div>
          <label class="ui-label">Amount Paid</label>
          <input :value="props.form.amount" type="number" disabled class="ui-input" />
        </div>
        <div>
          <label class="ui-label">Transaction ID / Scroll &amp; Batch / Receipt No.</label>
          <input v-model="props.form.reference" type="text" class="ui-input" />
        </div>
      </div>

      <div>
        <label class="ui-label">
          Sender Info
          <span class="text-xs font-normal text-ink-600">(Name, Phone, Account no etc.)</span>
        </label>
        <textarea
          v-model="props.form.sender_info"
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
          @change="emit('file-change', $event)"
          class="ui-input"
          required
        />
        <p v-if="!props.form.attachment" class="mt-1 text-xs font-semibold text-brand-700">
          Proof of payment is required (jpg/jpeg/png).
        </p>
      </div>

      <div class="flex justify-center">
        <button
          type="button"
          class="ui-btn-primary px-8"
          :disabled="props.submitting || !props.canPay"
          @click="emit('submit')"
        >
          {{ props.submitting ? "Submitting..." : "Submit Payment Info" }}
        </button>
      </div>
    </div>
  </div>
</template>
