<script setup lang="ts">
// লজিক আগের members/[id]/payment.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true, // আগের পেজে ছিল না: লগআউট অবস্থায় খালি শেল দেখাত, এখন /join-এ যায়
});

const route = useRoute();
const memberStore = useMemberStore();

const memberId = Number(route.params.id);

const { data: member, pending: loading } = await useAsyncData("member", async () => {
  await memberStore.fetchMember(memberId);
  return memberStore.member;
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Confirm Membership Payment"
      subtitle="Review the membership fee and submit the payment"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Members', to: '/members' },
        { label: 'Payment' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <LoaderCommon v-if="loading" />
    <MemberPayment v-else-if="member" :member="member" redirect="/members" />
    <UiEmpty v-else tone="error" icon="fa-exclamation-triangle" message="Member not found." />
  </div>
</template>
