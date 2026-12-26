<script setup lang="ts">
// লজিক আগের members/[id]/show.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  roles: ["Admin", "Super Admin"],
});

const route = useRoute();
const memberStore = useMemberStore();

const formError = ref<string | null>(null);
const memberId = Number(route.params.id);

const { data: member, pending: loading } = await useAsyncData("member", async () => {
  await memberStore.fetchMember(memberId);
  return memberStore.member;
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Member Details"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Members', to: '/members' },
        { label: 'Show' },
      ]"
    >
      <BackButton />
      <NuxtLink :to="`/members/${memberId}/edit`" class="ui-btn-primary">
        <i class="far fa-edit"></i>
        <span class="hidden md:inline">Edit</span>
      </NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="formError" tone="error" icon="fa-exclamation-circle" :message="formError" />
    <MemberDetails
      v-else-if="member"
      :member="member"
      :paymentUrl="`/members/${member.id}/payment`"
      :attachmentUrl="`/members/${member.id}/attachments`"
    />
  </div>
</template>
