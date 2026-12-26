<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const conference = inject<Ref<any>>("conference")!;

const fields = [
  { key: "url", label: "YouTube link", required: true, wide: true, hint: "e.g. https://www.youtube.com/watch?v=..." },
  { key: "caption", label: "Caption" },
  { key: "album", label: "Album (optional)", hint: "Same name = same album." },
] as const;

const youtubeId = (url: string) => url?.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? null;

const summary = (g: any) => {
  const id = youtubeId(g.url);
  return {
    title: g.caption || "Video",
    subtitle: g.url,
    image: id ? `https://img.youtube.com/vi/${id}/mqdefault.jpg` : null,
  };
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Video gallery" />
    <div class="ui-card p-5 md:p-8">
      <ConfAdminItemManager
        :conference-id="conference.id"
        type="gallery"
        title="Video gallery"
        :fields="fields as any"
        :summary="summary"
        :item-filter="(g: any) => g.type === 'video'"
        :group-by="(g: any) => g.album || 'No album'"
        :defaults="{ type: 'video' }"
      />
    </div>
  </div>
</template>
