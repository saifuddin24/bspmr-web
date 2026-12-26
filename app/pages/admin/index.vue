<script setup lang="ts">
// অ্যাডমিন প্যানেলের হোম। পুরনো dashboard-এর নিচের অ্যাডমিন কার্ডগুলো এখন এখানে (একই লিংক, একই role শর্ত)।
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const { data: user } = await usePanelUser();

const cards = [
  { label: "Manage Members", to: "/members", icon: "fa-users", hint: "Members, payments, attachments" },
  { label: "Manage Applications", to: "/applications", icon: "fa-file", hint: "Membership applications" },
  { label: "Manage Events", to: "/event-list", icon: "fa-copy", hint: "Events, registrations, abstracts" },
  { label: "Conferences", to: "/conference-admin", icon: "fa-users-class", hint: "Conference website content" },
  { label: "Manage Researches", to: "/researches", icon: "fa-newspaper", hint: "Submitted researches" },
  { label: "Report & Printing", to: "/print", icon: "fa-print", hint: "Lists and reports" },
  { label: "Settings", to: "/settings", icon: "fa-cog", hint: "Site content and configuration" },
];
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-8">
    <section class="relative overflow-hidden rounded-3xl bg-ink-900 p-6 text-white md:p-10">
      <div class="absolute -right-20 -top-28 size-80 rounded-full bg-brand-500/30 blur-3xl"></div>
      <div
        class="absolute inset-0 opacity-[0.08]"
        style="background-image: radial-gradient(#fff 1px, transparent 1px); background-size: 22px 22px"
      ></div>
      <div v-if="user" class="relative">
        <p class="text-sm font-semibold text-ink-200">
          Hello <span class="font-bold text-white">{{ user?.name }}!</span>
        </p>
        <h1 class="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Admin panel</h1>
      </div>
      <div v-else class="relative h-16"></div>
    </section>

    <section>
      <div class="grid grid-cols-2 gap-4 md:grid-cols-3">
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
    </section>
  </div>
</template>
