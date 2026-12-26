<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});


const conference = inject<Ref<any>>("conference")!;

const fields = [
  { key: "name", label: "Award category", required: true },
  { key: "prize", label: "Prize", hint: "e.g. Crest, certificate & BDT 20,000" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "eligibility", label: "Eligibility", type: "textarea", hint: "One point per line" },
  { key: "requirements", label: "Selection criteria", type: "textarea", hint: "One point per line" },
  { key: "documents", label: "Documents to submit", type: "textarea", hint: "One point per line" },
  { key: "deadline", label: "Application deadline", type: "datetime" },
  { key: "is_open", label: "Applications", type: "checkbox", hint: "Accept online applications" },
  { key: "form_fields", label: "Application form questions", type: "formfields" },
] as const;

const summary = (a: any) => ({
  title: a.name,
  subtitle: [a.prize, `${a.applications_count || 0} application(s)`].filter(Boolean).join(" · "),
  badge: a.is_open ? "Open" : "Closed",
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Prizes & awards">
      <NuxtLink :to="`/conference-admin/${conference.id}/award-applications`" class="ui-btn-outline">
        <i class="far fa-inbox"></i> View applications
      </NuxtLink>
    </ConfAdminHead>
    <div class="ui-card p-5 md:p-8">
      <div class="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        Criteria are taken from the bspmr.org award events of 2025. Check the prize amount and set the application deadline
        once BSPMR confirms them for 2026.
      </div>
      <ConfAdminItemManager
        :conference-id="conference.id"
        type="awards"
        title="Prizes & awards"
        :fields="fields as any"
        :summary="summary"
        :defaults="{ is_open: false }"
      />
    </div>
  </div>
</template>
