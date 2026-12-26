<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const router = useRouter();
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Create New Event"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <AdminEventAdd :on-success="(event: any) => router.push(`/event-list/${event.id}/edit-properties`)" />
  </div>
</template>
