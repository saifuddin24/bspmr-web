<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const conference = inject<Ref<any>>("conference")!;

const fields = [
  { key: "url", label: "Photo", type: "image", folder: "gallery", required: true },
  { key: "caption", label: "Caption" },
  { key: "album", label: "Album (optional)", hint: "e.g. Inaugural Session, BSPMRCON 2025. Same name = same album." },
] as const;

const summary = (g: any) => ({
  title: g.caption || "Photo",
  subtitle: g.album || undefined,
  image: g.url,
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Photo gallery" />
    <div class="ui-card p-5 md:p-8">
      <ConfAdminItemManager
        :conference-id="conference.id"
        type="gallery"
        title="Photo gallery"
        :fields="fields as any"
        :summary="summary"
        :item-filter="(g: any) => g.type === 'photo'"
        :group-by="(g: any) => g.album || 'No album'"
        :defaults="{ type: 'photo' }"
      />
    </div>
  </div>
</template>
