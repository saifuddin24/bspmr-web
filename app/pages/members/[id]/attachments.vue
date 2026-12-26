<script setup lang="ts">
// লজিক আগের members/[id]/attachments.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const route = useRoute();
const memberStore = useMemberStore();

const memberId = Number(route.params.id);

const { data: member, pending: loading } = await useAsyncData(
  "member",
  async () => {
    await memberStore.fetchMember(memberId);
    return memberStore.member;
  }
);

// ✅ ফাংশন: Redirect path নির্ধারণ
function getRedirectPath(member: any): string {
  const already = member?.already_member;
  const type = member?.member_type;

  if (already?.is_member) {
    if (already.type === "Life Member") {
      return `/members/${member.id}/show`;
    } else if (already.type === "General Member" && type === "General Member") {
      return `/members/${member.id}/show`;
    } else {
      return `/members/${member.id}/payment`;
    }
  }
  return `/members/${member.id}/payment`;
}
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Attachments"
      subtitle="Upload the documents required for the membership"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Members', to: '/members' },
        { label: 'Attachments' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <LoaderCommon v-if="loading" />

    <MemberAttachment v-else-if="member" :member="member" :redirectPath="getRedirectPath(member)" />

    <UiEmpty
      v-else
      tone="error"
      icon="fa-exclamation-triangle"
      message="You are not a member yet. Please apply first."
    />
  </div>
</template>
