<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const router = useRouter();
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="New conference"
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Conferences', to: '/conference-admin' }, { label: 'New' }]"
    >
      <BackButton />
    </UiPanelHead>
    <ConfAdminConferenceForm @saved="(c) => router.push(`/conference-admin/${c.id}`)" />
  </div>
</template>
