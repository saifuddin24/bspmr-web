<script setup lang="ts">
// লজিক আগের my-activities/index.vue-র মতোই: শুধু সদস্য হলে সাব-সেকশনের লিংক দেখায়
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const memberStore = useMemberStore();

const { data: existingMember, pending: checkingMember } = await useAsyncData("check-membership", () =>
  memberStore.fetchMyMembership(),
);

const cards = [
  { label: "News", to: "/my-activities/news", icon: "fa-newspaper" },
  { label: "Academic Activity", to: "/my-activities/academic-activity", icon: "fa-university" },
  { label: "My Researches", to: "/my-activities/researches", icon: "fa-file-search" },
  { label: "My Applications", to: "/my-activities/applications", icon: "fa-file" },
  { label: "My Videos", to: "/my-activities/videos", icon: "fa-video" },
];
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="My Activities"
      :crumbs="[{ label: 'Dashboard', to: '/dashboard' }, { label: 'My Activities' }]"
    />

    <LoaderCommon v-if="checkingMember" />

    <div v-else-if="existingMember" class="grid grid-cols-2 gap-4 md:grid-cols-3">
      <NuxtLink
        v-for="c in cards"
        :key="c.to"
        :to="c.to"
        class="ui-card-hover group flex flex-col gap-4 p-5 md:p-6"
      >
        <span
          class="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"
        >
          <i :class="['far', c.icon]"></i>
        </span>
        <span class="block text-base font-extrabold text-ink-900">{{ c.label }}</span>
      </NuxtLink>
    </div>

    <UiEmpty
      v-else
      icon="fa-lock"
      message="You are not a member of BSPMR. You can not use this feature."
    />
  </div>
</template>
