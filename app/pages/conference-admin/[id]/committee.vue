<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const conference = inject<Ref<any>>("conference")!;

const sections = [
  { value: "executive", label: "Executive Committee (BSPMR)" },
  { value: "conference", label: "Conference Committees" },
];

const fields = [
  { key: "section", label: "Tab on the About page", type: "select", options: sections, required: true },
  { key: "committee", label: "Committee name", required: true, hint: "e.g. Executive Committee, Scientific Committee, Finance Committee" },
  { key: "name", label: "Name", required: true },
  { key: "role", label: "Role", hint: "e.g. Convenor, Member Secretary, Member" },
  { key: "designation", label: "Designation" },
  { key: "photo", label: "Photo", type: "image", folder: "committee" },
] as const;

const summary = (m: any) => ({
  title: m.name,
  subtitle: m.designation,
  image: m.photo,
});

const groupBy = (m: any) => `${m.section === "executive" ? "Executive" : "Conference"} · ${m.committee}`;
const subGroupBy = (m: any) => m.role || "Member";
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Committees" />
    <div class="ui-card p-5 md:p-8">
      <ConfAdminItemManager
        :conference-id="conference.id"
        type="committee"
        title="Committees"
        :fields="fields as any"
        :summary="summary"
        :group-by="groupBy"
        :sub-group-by="subGroupBy"
        :defaults="{ section: 'conference', committee: 'Conference Organizing Committee' }"
      />
    </div>
  </div>
</template>
