<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const conference = inject<Ref<any>>("conference")!;

const fields = [
  { key: "name", label: "Name", required: true },
  { key: "role", label: "Role at the conference", hint: "e.g. Chief Guest · Inaugural Session" },
  { key: "designation", label: "Designation", wide: true },
  { key: "photo", label: "Photo", type: "image", folder: "speakers" },
  { key: "intro", label: "Short introduction", type: "textarea" },
] as const;

const summary = (g: any) => ({ title: g.name, subtitle: g.designation, image: g.photo, badge: g.role });
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Distinguished guests" />
    <div class="ui-card p-5 md:p-8">
      <ConfAdminItemManager :conference-id="conference.id" type="guests" title="Distinguished guests" :fields="fields as any" :summary="summary" />
    </div>
  </div>
</template>
