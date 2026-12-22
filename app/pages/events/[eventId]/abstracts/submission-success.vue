<script lang="ts" setup>
// আগের abstracts/submission-success.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({
  layout: "home",
  middleware: "auth",
  requiresAuth: true,
});
</script>

<template>
  <UiPageHero
    eyebrow="Call for abstracts"
    title="Abstract Submitted"
    :crumbs="[{ label: 'Events', to: '/events' }, { label: 'Abstract Submitted' }]"
  />

  <section class="py-16">
    <div class="wrap max-w-2xl">
      <div class="ui-card flex flex-col items-center p-8 text-center md:p-12">
        <span class="flex size-20 items-center justify-center rounded-full bg-green-50 text-green-600">
          <i class="far fa-check-circle text-5xl"></i>
        </span>
        <p class="mt-5 text-xl font-bold text-green-700">
          Abstract Successfully Submitted
        </p>
        <p class="mt-1 font-semibold text-ink-700">
          Thank you for your response
        </p>
        <div class="mt-8 flex items-center justify-center">
          <NuxtLink to="/my-registrations" class="ui-btn-primary">View Abstracts</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
