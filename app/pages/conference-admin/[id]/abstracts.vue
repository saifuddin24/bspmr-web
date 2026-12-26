<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const conference = inject<Ref<any>>("conference")!;

const types = [
  { value: "free_paper", label: "Free paper" },
  { value: "poster", label: "Poster" },
  { value: "plenary", label: "Plenary" },
];

const fields = [
  { key: "type", label: "Type", type: "select", options: types, required: true },
  { key: "code", label: "Number", hint: "e.g. 7 (shown as Paper 7 / Poster 7 / Plenary 7)" },
  { key: "title", label: "Title", required: true, wide: true },
  { key: "authors", label: "Author(s)", required: true, wide: true, hint: "Separate names with commas. The presenting author should be first." },
  { key: "photo", label: "Presenting author photo (avatar)", type: "image", folder: "speakers" },
  { key: "affiliation", label: "Designation, department & institution", type: "textarea" },
  { key: "session", label: "Session", hint: "e.g. Free Paper Session II · Hall A" },
  { key: "schedule", label: "Time", hint: "e.g. 15:00 – 15:10" },
  { key: "body", label: "Abstract text (optional)", type: "textarea" },
] as const;

const summary = (a: any) => ({
  title: `${a.code ? a.code + ". " : ""}${a.title}`,
  subtitle: a.authors,
  image: a.photo,
  avatarName: a.authors,
});

const groupBy = (a: any) => types.find((t) => t.value === a.type)?.label || a.type;
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Abstracts" />
    <div class="ui-card p-5 md:p-8">
      <ConfAdminItemManager
        :conference-id="conference.id"
        type="abstracts"
        title="Abstracts (free papers, posters & plenary)"
        :fields="fields as any"
        :summary="summary"
        :group-by="groupBy"
        :group-order="types.map((t) => t.label)"
        :defaults="{ type: 'free_paper' }"
      />
    </div>
  </div>
</template>
