<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const conference = inject<Ref<any>>("conference")!;
const reload = inject<() => Promise<void>>("reloadConference")!;
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Settings & dates" />
    <ConfAdminConferenceForm :key="conference.updated_at" :conference="conference" @saved="reload" />
  </div>
</template>
