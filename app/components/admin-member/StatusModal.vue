<script setup lang="ts">
// সদস্যের status আপডেট মডাল (আগের members/index.vue-র inline মডাল; লজিক একই)।
// selectedStatus/activateAt আগে পেজে ছিল, এখন মডাল খোলার সময় এখানেই member থেকে সেট হয়।
const props = defineProps<{
  show: boolean;
  member: any;
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "submit", payload: { status: "Active" | "Inactive" | "Pending"; activateAt: string }): void;
}>();

const selectedStatus = ref<"Active" | "Inactive" | "Pending">("Active");
const activateAt = ref<string>("");

watch(
  () => props.show,
  (open) => {
    if (!open || !props.member) return;
    selectedStatus.value = props.member.status;
    activateAt.value = !props.member.is_expired ? props.member.activate_at : "";
  },
  { immediate: true },
);

const getExpiredAt = (value: string) => {
  if (value?.length) {
    let date = new Date(value);

    date.setFullYear(date.getFullYear() + 1);

    return date.toISOString().split("T")[0];
  }
};

const statuses = ["Active", "Pending", "Inactive"] as const;
</script>

<template>
  <Teleport to="body">
    <OverlyModal v-if="show && member" class="!z-[100]" @click.self="emit('close')">
      <div class="p-5 md:p-7">
        <h3 class="text-xl font-extrabold text-ink-900">Update Member Status</h3>
        <div class="mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700">
          <p>Name: <strong class="text-ink-900">{{ member?.user?.name }}</strong></p>
          <p>BMDC No: <strong class="text-ink-900">{{ member?.bmdc_reg_no }}</strong></p>
        </div>

        <div
          v-if="
            member.member_type === 'General Member' &&
            member.status === 'Active' &&
            member.activate_at === null
          "
          class="mt-4"
        >
          <label for="activateAt" class="ui-label">Activate at</label>
          <input
            id="activateAt"
            v-model="activateAt"
            class="ui-input"
            :disabled="!!member?.activate_at?.length"
            type="date"
          />
          <p class="mt-2 text-sm text-red-600">
            Expired At: <b>{{ getExpiredAt(activateAt) }}</b>
          </p>
        </div>

        <div v-if="member.payment_info" class="mt-4 space-y-2 rounded-xl bg-ink-50 p-4 text-sm text-ink-700">
          <p><b class="text-ink-900">Amount:</b> {{ member.payment_info.amount }} {{ member.payment_info.currency }}</p>
          <p><b class="text-ink-900">Method:</b> {{ member.payment_info.method }}</p>
          <p><b class="text-ink-900">Paid At:</b> {{ member.payment_info.paid_at }}</p>
          <p class="break-words"><b class="text-ink-900">Reference:</b> {{ member.payment_info.reference }}</p>

          <div v-if="member.payment_info.meta" class="space-y-2">
            <p class="break-words"><b class="text-ink-900">Sender Info:</b> {{ member.payment_info.meta.sender_info }}</p>
            <p v-if="member.payment_info.meta.note" class="break-words">
              <b class="text-ink-900">Note:</b> {{ member.payment_info.meta.note }}
            </p>
          </div>

          <div v-if="member.payment_info.attachment_url">
            <b class="text-ink-900">Attachment:</b><br />
            <a
              :href="member.payment_info.attachment_url"
              target="_blank"
              rel="noopener"
              class="font-semibold text-brand-700 underline"
            >
              View Attachment
            </a>
          </div>

          <p v-if="member.payment_info.for_membership_renewal" class="font-semibold text-amber-700">
            ✔ This payment is for membership renewal
          </p>
          <p v-else class="font-semibold text-green-700">✔ This payment is for membership</p>
        </div>

        <div class="mt-5 flex flex-wrap gap-2">
          <label
            v-for="status in statuses"
            :key="status"
            :for="`status-${status}`"
            class="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors"
            :class="
              selectedStatus === status
                ? 'border-brand-600 bg-brand-50 text-brand-700'
                : 'border-ink-200 text-ink-700 hover:border-ink-900'
            "
          >
            <input
              :id="`status-${status}`"
              v-model="selectedStatus"
              type="radio"
              :value="status"
              class="size-4 accent-brand-600"
            />
            {{ status }}
          </label>
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <button type="button" class="ui-btn-outline" @click="emit('close')">Cancel</button>
          <button type="button" class="ui-btn-primary" @click="emit('submit', { status: selectedStatus, activateAt })">
            Update and Verify
          </button>
        </div>
      </div>
    </OverlyModal>
  </Teleport>
</template>
