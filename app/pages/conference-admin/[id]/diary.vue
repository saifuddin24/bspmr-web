<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const conference = inject<Ref<any>>("conference")!;

const fields = [
  { key: "month", label: "Month", required: true, hint: "e.g. January" },
  { key: "title", label: "Subspecialty", required: true },
  { key: "tagline", label: "Tagline", wide: true },
  { key: "description", label: "Description", type: "textarea" },
  { key: "scope", label: "Scope of practice", type: "lines" },
  { key: "color", label: "Card colour", type: "color" },
  { key: "image", label: "Image (optional)", type: "image", folder: "gallery" },
] as const;

const summary = (d: any) => ({ title: `${d.month} · ${d.title}`, subtitle: d.tagline, image: d.image, badge: "PMR Diary" });
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="PMR Diary" />
    <div class="ui-card p-5 md:p-8">
      <ConfAdminItemManager
        :conference-id="conference.id"
        type="diary"
        title="PMR Diary cards (home page carousel)"
        :fields="fields as any"
        :summary="summary"
        :defaults="{ color: '#D8222A' }"
      />
    </div>
  </div>
</template>
