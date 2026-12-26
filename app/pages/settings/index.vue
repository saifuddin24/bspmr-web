<script setup lang="ts">
// সেটিংস হাব: আগের লিংকগুলো হুবহু একই, শুধু কার্ড ডিজাইন
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const cards = [
  { label: "User List", to: "/settings/user-list", icon: "fa-users", hint: "Registered users" },
  { label: "Photo Gallery", to: "/settings/gallery", icon: "fa-image", hint: "Homepage photos" },
  { label: "Institutes", to: "/settings/institutes", icon: "fa-hospital", hint: "Hospitals and institutes" },
  { label: "Notices", to: "/settings/notices", icon: "fa-file", hint: "Public notices" },
  { label: "News", to: "/settings/news", icon: "fa-newspaper", hint: "News posts" },
  { label: "Academic Activity", to: "/settings/academic-activity", icon: "fa-university", hint: "Academic activities" },
  { label: "Videos", to: "/settings/videos", icon: "fa-video", hint: "Video links" },
  { label: "EC Comittee", to: "/settings/ec-committees", icon: "fa-users-class", hint: "Posts and members, ordering" },
  { label: "Publications", to: "/settings/publications", icon: "fa-books", hint: "Publications and orders" },
  { label: "Membership Fees", to: "/settings/membership-fees", icon: "fa-money-bill-wave", hint: "Fees and fee history" },
  { label: "Journal Issues", to: "/settings/journals", icon: "fa-book-open", hint: "Issues and articles" },
  { label: "Site Content", to: "/settings/site-content", icon: "fa-file-alt", hint: "Pages and site texts" },
];
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Settings"
      subtitle="Site content and configuration"
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Settings' }]"
    />

    <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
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
        <span class="min-w-0">
          <span class="block text-base font-extrabold text-ink-900">{{ c.label }}</span>
          <span class="mt-0.5 hidden text-xs font-semibold text-ink-600 sm:block">{{ c.hint }}</span>
        </span>
      </NuxtLink>
    </div>
  </div>
</template>
