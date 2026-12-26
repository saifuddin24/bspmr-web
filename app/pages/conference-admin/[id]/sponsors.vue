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
  { key: "tier", label: "Tier", hint: "e.g. Platinum, Gold, Silver, Partner" },
  { key: "url", label: "Website", type: "url", wide: true },
  { key: "logo", label: "Logo", type: "image", folder: "sponsors" },
] as const;

const summary = (s: any) => ({ title: s.name, subtitle: s.url, image: s.logo, badge: s.tier });
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Sponsors" />
    <div class="ui-card p-5 md:p-8">
      <ConfAdminItemManager
        :conference-id="conference.id"
        type="sponsors"
        title="Sponsors &amp; partners"
        :fields="fields as any"
        :summary="summary"
      />
    </div>
  </div>
</template>
