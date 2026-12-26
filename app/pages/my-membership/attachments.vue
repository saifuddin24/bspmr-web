<script setup lang="ts">
// লজিক আগের my-membership/attachments.vue-র মতোই; শুধু ডিজাইন নতুন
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

const redirectPath = computed(() => {
  const alreadyMember = member.value?.already_member;
  const expectedType = member.value?.member_type;

  if (!alreadyMember?.is_member) {
    return "/my-membership/payment";
  }

  const alreadyType = alreadyMember.type;

  if (alreadyType === expectedType) {
    return "/my-membership";
  }

  return "/my-membership/payment";
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Attachments"
      subtitle="Upload the documents required for your membership"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Membership', to: '/my-membership' },
        { label: 'Attachments' },
      ]"
    />

    <LoaderCommon v-if="loading" />

    <MemberAttachment v-else-if="member" :member="member" :redirectPath="redirectPath" />

    <UiEmpty
      v-else
      tone="error"
      icon="fa-exclamation-triangle"
      message="You are not a member yet. Please apply first."
    />

    <div class="flex flex-wrap justify-center gap-3">
      <BackButton />
      <NuxtLink to="/my-membership/payment" class="ui-btn-outline">
        Skip Now
        <i class="far fa-arrow-right"></i>
      </NuxtLink>
    </div>
  </div>
</template>
