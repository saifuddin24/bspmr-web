<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const conference = inject<Ref<any>>("conference")!;

const types = [
  { value: "ceremony", label: "Ceremony" },
  { value: "keynote", label: "Keynote" },
  { value: "plenary", label: "Plenary session" },
  { value: "scientific", label: "Scientific session" },
  { value: "workshop", label: "Workshop" },
  { value: "break", label: "Break / Lunch" },
  { value: "social", label: "Social / Dinner" },
];

const fields = [
  { key: "title", label: "Title", required: true, wide: true },
  { key: "date", label: "Date", type: "date", required: true },
  { key: "type", label: "Type", type: "select", options: types, required: true },
  { key: "start_time", label: "Start time", type: "time" },
  { key: "end_time", label: "End time", type: "time" },
  { key: "hall", label: "Hall / room" },
  { key: "chairpersons", label: "Chairperson(s)" },
  { key: "speaker_ids", label: "Speakers", type: "speakers" },
  { key: "description", label: "Description", type: "textarea" },
] as const;

const dayLabel = (s: any) => {
  const date = new Date(`${String(s.date).slice(0, 10)}T00:00:00Z`);
  return date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
};

const summary = (s: any) => ({
  title: s.title,
  subtitle: [
    [s.start_time?.slice(0, 5), s.end_time?.slice(0, 5)].filter(Boolean).join("–"),
    s.hall,
    (s.speakers || []).map((sp: any) => sp.name).join(", "),
  ].filter(Boolean).join(" · "),
  badge: types.find((t) => t.value === s.type)?.label,
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Program" />
    <div class="ui-card p-5 md:p-8">
      <ConfAdminItemManager
        :conference-id="conference.id"
        type="sessions"
        title="Scientific program"
        :fields="fields as any"
        :summary="summary"
        :sortable="false"
        :group-by="dayLabel"
        :defaults="{ type: 'scientific', date: (conference.starts_at || '').slice(0, 10) }"
      />
    </div>
  </div>
</template>
