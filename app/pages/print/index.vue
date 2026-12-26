<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

// আগের পেজে তিনটি লিংক: Member List, Events, Payments
const reports = [
  { label: "Member List", to: "/print/member-list", icon: "fa-id-card", hint: "Print or export the member directory" },
  { label: "Events", to: "/print/event-response", icon: "fa-calendar-check", hint: "Registration responses per event" },
  { label: "Payments", to: "/print/payments", icon: "fa-receipt", hint: "Payment list and Excel export" },
];
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Reports & Printing"
      subtitle="Printable lists and reports."
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Report & Printing' }]"
    />

    <div class="grid gap-4 md:grid-cols-3">
      <NuxtLink
        v-for="r in reports"
        :key="r.to"
        :to="r.to"
        class="ui-card-hover group flex items-center gap-4 p-5"
      >
        <span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-700">
          <i class="far" :class="r.icon"></i>
        </span>
        <span class="min-w-0">
          <span class="block text-base font-extrabold text-ink-900">{{ r.label }}</span>
          <span class="block text-xs text-ink-600">{{ r.hint }}</span>
        </span>
        <i class="far fa-arrow-right ml-auto text-sm text-brand-700 transition-transform group-hover:translate-x-1"></i>
      </NuxtLink>
    </div>
  </div>
</template>
