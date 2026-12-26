<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const conference = inject<Ref<any>>("conference")!;

const types = [
  { value: "distinguished", label: "Distinguished speaker" },
  { value: "keynote", label: "Keynote" },
  { value: "international", label: "International" },
  { value: "national", label: "National" },
  { value: "resource", label: "Resource person" },
  { value: "plenary", label: "Plenary" },
  { value: "invited", label: "Invited" },
  { value: "guest", label: "Guest" },
];

const fields = [
  { key: "name", label: "Name", required: true, section: "Basic information" },
  { key: "type", label: "Category", type: "combo", options: types, required: true, hint: "Pick one or type a new category, e.g. Young Researcher", section: "Basic information" },
  { key: "designation", label: "Designation", section: "Basic information" },
  { key: "institution", label: "Institution", section: "Basic information" },
  { key: "country", label: "Country", section: "Basic information" },
  { key: "photo", label: "Photo", type: "image", folder: "speakers", section: "Basic information" },
  { key: "bio", label: "Short bio", type: "textarea", section: "Basic information" },
  { key: "profile.degrees", label: "Degrees", hint: "e.g. MBBS, FCPS (PMR)", section: "Profile popup (optional)" },
  { key: "profile.role", label: "Role / position", hint: "e.g. Secretary General, BSPMR", section: "Profile popup (optional)" },
  { key: "profile.stats", label: "Highlights (up to 3)", type: "lines", hint: "One per line: value | label, e.g. 60+ | National & international publications", section: "Profile popup (optional)" },
  { key: "profile.expertise", label: "Interest & expertise", type: "lines", hint: "One per line", section: "Profile popup (optional)" },
  { key: "profile.quote", label: "Citation / quote", type: "textarea", section: "Profile popup (optional)" },
  { key: "profile.talks", label: "Talk(s)", type: "lines", hint: "One per line: title | details, e.g. Robotic Rehabilitation | Plenary 3 · 5 Dec 2026 · 3:00 – 3:15 PM · Hall B. Leave empty to use the linked program sessions.", section: "Profile popup (optional)" },
] as const;

const summary = (s: any) => ({
  title: s.name,
  subtitle: [s.designation, s.institution, s.country].filter(Boolean).join(", "),
  image: s.photo,
});

const groupBy = (s: any) => types.find((t) => t.value === s.type)?.label || s.type;
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Speakers" />
    <div class="ui-card p-5 md:p-8">
      <ConfAdminItemManager
        :conference-id="conference.id"
        type="speakers"
        title="Speakers"
        :fields="fields as any"
        :summary="summary"
        :group-by="groupBy"
        :defaults="{ type: 'distinguished' }"
      />
    </div>
  </div>
</template>
