<script setup lang="ts">
// আগের পেজে roles ছিল না; মেটা অপরিবর্তিত (শুধু layout app -> admin)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
});

const router = useRouter();
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Edit Event Properties"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Edit Properties' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <AdminEventEditProperties :on-success="(event: any) => router.push(`/event-list/${event.id}/show`)" />
  </div>
</template>
