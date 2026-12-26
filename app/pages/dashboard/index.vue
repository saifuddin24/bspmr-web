<script setup lang="ts">
// লজিক আগের dashboard/index.vue-র মতোই; শুধু ডিজাইন নতুন। অ্যাডমিন কার্ড এখানে আসবে না।
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});


const { data: user } = await usePanelUser();

const isMember = computed(() => {
  const id = (user.value as any)?.member?.id;
  return !!id && id !== 0;
});

const cards = computed(() =>
  [
    { label: "My Profile", to: "/my-profile", icon: "fa-user", hint: "Personal information" },
    { label: "My Membership", to: "/my-membership", icon: "fa-id-card", hint: "Status and renewal" },
    { label: "My Event Activities", to: "/my-registrations", icon: "fa-calendar-check", hint: "Registrations" },
    { label: "My Publications", to: "/my-publication", icon: "fa-books", hint: "Orders and downloads" },
    ...(isMember.value
      ? [{ label: "My Activities", to: "/my-activities", icon: "fa-list", hint: "News, research, videos" }]
      : []),
    { label: "My Payments", to: "/my-payments", icon: "fa-money-bill-wave", hint: "Payment history" },
  ],
);
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-8">
    <!-- স্বাগত ব্যান্ড -->
    <section class="relative overflow-hidden rounded-3xl bg-ink-900 p-6 text-white md:p-10">
      <div class="absolute -right-20 -top-28 size-80 rounded-full bg-brand-600/30 blur-3xl"></div>
      <div
        class="absolute inset-0 opacity-[0.08]"
        style="background-image: radial-gradient(#fff 1px, transparent 1px); background-size: 22px 22px"
      ></div>
      <div v-if="user" class="relative">
        <p class="text-sm font-semibold text-ink-200">
          Hello <span class="font-bold text-white">{{ user?.name }}!</span>
        </p>
        <h1 class="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Welcome back</h1>
      </div>
      <div v-else class="relative h-16"></div>
    </section>

    <!-- দ্রুত লিংক -->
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

    <Notice3Items />
  </div>
</template>
