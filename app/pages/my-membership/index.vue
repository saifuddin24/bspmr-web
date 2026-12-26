<script setup lang="ts">
// লজিক আগের my-membership/index.vue-র মতোই; শুধু ডিজাইন নতুন
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const memberStore = useMemberStore();
const warningText = ref<boolean>(false);
const { data: member } = await useAsyncData("member", () => {
  return memberStore.fetchMyMembership();
});
const isLifeMemberModalOpen = ref(false);

const oneYearAgo = new Date();
oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

const closeLifeMemberModal = () => {
  isLifeMemberModalOpen.value = false;
};

watchEffect(() => {
  if (member.value) {
    if (member.value.days_left <= 30) {
      warningText.value = true;
    }
  }
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="My Membership"
      subtitle="Your membership status, payment and documents"
      :crumbs="[{ label: 'Dashboard', to: '/dashboard' }, { label: 'My Membership' }]"
    >
      <NuxtLink
        v-if="member?.status !== 'Inactive'"
        to="/my-membership/edit"
        class="ui-btn-primary"
      >
        <i class="far fa-edit"></i> Edit
      </NuxtLink>
    </UiPanelHead>

    <div
      v-if="
        member?.payment_info?.for_membership_renewal &&
        member?.status === 'Inactive'
      "
      class="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800"
    >
      <i class="far fa-exclamation-triangle mt-0.5"></i>
      <p>
        আপনার মেম্বারশিপ রিনিউয়াল পেমেন্ট সাবমিট করা হয়েছে। অ্যাডমিনের অনুমোদনের
        অপেক্ষায় আছে।
      </p>
    </div>

    <div
      v-if="warningText && member?.days_left > 0 && member?.status === 'Active'"
      class="flex items-start justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800"
    >
      <div class="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <p class="flex items-start gap-3">
          <i class="far fa-exclamation-triangle mt-0.5"></i>
          <span>
            আপনার জেনারেল মেম্বারশিপের মেয়াদ
            {{ Number(member?.days_left).toLocaleString("bn-BD") }} দিনের মধ্যে
            শেষ হবে।
          </span>
        </p>
        <NuxtLink to="/my-membership/payment-renew" class="ui-btn-primary self-start">
          Renew
        </NuxtLink>
      </div>
      <button
        type="button"
        aria-label="Dismiss"
        class="flex size-8 shrink-0 items-center justify-center rounded-full text-amber-700 transition-colors hover:bg-amber-100"
        @click="warningText = false"
      >
        <i class="far fa-times"></i>
      </button>
    </div>

    <div
      v-if="member?.is_expired"
      class="ui-card flex flex-col items-center justify-center space-y-3 p-8 text-center md:p-12"
    >
      <p v-if="!member?.payment_info" class="text-xl font-extrabold text-red-600">
        Your membership has expired
      </p>
      <p v-if="!member?.payment_info" class="max-w-md text-base text-ink-600">
        To continue enjoying all the exclusive benefits, please renew your
        membership now.
      </p>
      <div
        class="flex flex-wrap items-center justify-center gap-3 py-2"
        v-if="member.member_type === 'General Member'"
      >
        <button
          type="button"
          class="ui-btn-outline"
          @click="isLifeMemberModalOpen = !isLifeMemberModalOpen"
        >
          Apply for life member
        </button>
        <NuxtLink to="/my-membership/payment-renew" class="ui-btn-primary">
          Renew General Membership
        </NuxtLink>
      </div>
    </div>

    <MemberDetails
      v-else-if="member"
      :member="member"
      paymentUrl="/my-membership/payment"
      attachmentUrl="/my-membership/attachments"
    />

    <div
      v-else
      class="ui-card flex flex-col items-center justify-center space-y-4 p-8 text-center md:p-12"
    >
      <span class="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600">
        <i class="far fa-id-card"></i>
      </span>
      <p class="text-lg font-semibold text-ink-800">You are not yet a registered member.</p>
      <NuxtLink to="/my-membership/register" class="ui-btn-primary">
        Apply for Membership
      </NuxtLink>
    </div>
  </div>

  <MemberForLifeModal
    :show="isLifeMemberModalOpen"
    :member="member"
    @close="closeLifeMemberModal"
  />
</template>
