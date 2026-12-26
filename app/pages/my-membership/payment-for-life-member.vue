<script setup lang="ts">
// লজিক আগের my-membership/payment-for-life-member.vue-র মতোই; শুধু ডিজাইন নতুন
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const memberStore = useMemberStore();

const { data: member, pending: loading } = await useAsyncData(
  "my-membership",
  () => memberStore.fetchMyMembership()
);
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Confirm Membership Payment"
      subtitle="Review your membership fee and submit your payment"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Membership', to: '/my-membership' },
        { label: 'Life Member Payment' },
      ]"
    />

    <LoaderCommon v-if="loading" />

    <div v-else-if="member" class="space-y-6">
      <MemberPaymentForLifeMember :member="member" redirect="/my-membership" />
      <div class="flex justify-center">
        <NuxtLink class="ui-btn-outline" to="/my-membership">
          <i class="far fa-arrow-left"></i> Back to My Membership
        </NuxtLink>
      </div>
    </div>

    <UiEmpty
      v-else
      tone="error"
      icon="fa-exclamation-triangle"
      message="You are not a member yet. Please apply first."
    />
  </div>
</template>
