<script setup lang="ts">
const props = defineProps<{ conference?: Record<string, any> | null }>();
const emit = defineEmits<{ saved: [conference: Record<string, any>] }>();

const { api, base, errorMessage, fieldErrors, toInputDateTime } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const c = props.conference || {};
const form = reactive({
  slug: c.slug ?? String(new Date().getFullYear()),
  title: c.title ?? "",
  short_name: c.short_name ?? "",
  edition: c.edition ?? "",
  theme: c.theme ?? "",
  starts_at: toInputDateTime(c.starts_at),
  ends_at: toInputDateTime(c.ends_at),
  venue_name: c.venue_name ?? "",
  venue_address: c.venue_address ?? "",
  map_url: c.map_url ?? "",
  cover_image: c.cover_image ?? null,
  reg_no_prefix: c.reg_no_prefix ?? "",
  early_bird_deadline: toInputDateTime(c.early_bird_deadline),
  registration_opens_at: toInputDateTime(c.registration_opens_at),
  registration_closes_at: toInputDateTime(c.registration_closes_at),
  capacity: c.capacity ?? null,
  is_published: c.is_published ?? false,
  event_id: c.event_id ?? null,
});

const errors = ref<Record<string, string[]>>({});
const saving = ref(false);

async function submit() {
  saving.value = true;
  errors.value = {};
  const payload = {
    ...form,
    capacity: form.capacity || null,
    event_id: form.event_id || null,
    early_bird_deadline: form.early_bird_deadline || null,
    registration_opens_at: form.registration_opens_at || null,
    registration_closes_at: form.registration_closes_at || null,
  };
  try {
    const { data } = props.conference?.id
      ? await api.put(`${base}/conferences/${props.conference.id}`, payload)
      : await api.post(`${base}/conferences`, payload);
    toast.success("Conference saved");
    emit("saved", data);
  } catch (error) {
    errors.value = fieldErrors(error);
    $swal.fire("Could not save", errorMessage(error), "error");
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="submit">
    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">Basic information</h2>
      <div class="grid gap-4 md:grid-cols-2">
        <ConfAdminField label="Title" required :errors="errors.title">
          <input v-model="form.title" class="ui-input" placeholder="13th National Conference of BSPMR" />
        </ConfAdminField>
        <ConfAdminField label="Short name" required :errors="errors.short_name" hint="Shown in header and SMS">
          <input v-model="form.short_name" class="ui-input" placeholder="BSPMR CON 2026" />
        </ConfAdminField>
        <ConfAdminField label="Slug" required :errors="errors.slug" hint="Used in the URL, e.g. 2026">
          <input v-model="form.slug" class="ui-input" />
        </ConfAdminField>
        <ConfAdminField label="Edition" :errors="errors.edition">
          <input v-model="form.edition" class="ui-input" placeholder="13th" />
        </ConfAdminField>
        <ConfAdminField label="Theme / tagline" :errors="errors.theme" class="md:col-span-2">
          <input v-model="form.theme" class="ui-input" />
        </ConfAdminField>
        <ConfAdminField label="Starts at" required :errors="errors.starts_at">
          <input v-model="form.starts_at" type="datetime-local" class="ui-input" />
        </ConfAdminField>
        <ConfAdminField label="Ends at" required :errors="errors.ends_at">
          <input v-model="form.ends_at" type="datetime-local" class="ui-input" />
        </ConfAdminField>
      </div>
      <ConfAdminImageUpload v-model="form.cover_image" folder="covers" label="Cover image" />
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">Venue</h2>
      <div class="grid gap-4 md:grid-cols-2">
        <ConfAdminField label="Venue name" :errors="errors.venue_name">
          <input v-model="form.venue_name" class="ui-input" />
        </ConfAdminField>
        <ConfAdminField label="Venue address" :errors="errors.venue_address">
          <input v-model="form.venue_address" class="ui-input" />
        </ConfAdminField>
        <ConfAdminField label="Google map link / embed URL" :errors="errors.map_url" class="md:col-span-2">
          <input v-model="form.map_url" class="ui-input" />
        </ConfAdminField>
      </div>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">Registration</h2>
      <ConfAdminField
        label="Linked bspmr.org event ID"
        :errors="errors.event_id"
        hint="When set, delegates register on bspmr.org (event page) and fees are read from that event. Leave empty to use this site's own registration."
      >
        <input v-model.number="form.event_id" type="number" min="1" class="ui-input md:!w-48" placeholder="e.g. 32" />
      </ConfAdminField>
      <div class="grid gap-4 md:grid-cols-2">
        <ConfAdminField label="Registration ID prefix" required :errors="errors.reg_no_prefix" hint="e.g. BSPMR-26 → BSPMR-26-00001">
          <input v-model="form.reg_no_prefix" class="ui-input uppercase" @input="form.reg_no_prefix = form.reg_no_prefix.toUpperCase()" />
        </ConfAdminField>
        <ConfAdminField label="Capacity (seats)" :errors="errors.capacity" hint="Leave empty for unlimited">
          <input v-model.number="form.capacity" type="number" min="1" class="ui-input" />
        </ConfAdminField>
        <ConfAdminField label="Early-bird deadline" :errors="errors.early_bird_deadline">
          <input v-model="form.early_bird_deadline" type="datetime-local" class="ui-input" />
        </ConfAdminField>
        <ConfAdminField label="Registration opens at" :errors="errors.registration_opens_at" hint="Empty = open immediately">
          <input v-model="form.registration_opens_at" type="datetime-local" class="ui-input" />
        </ConfAdminField>
        <ConfAdminField label="Registration closes at" :errors="errors.registration_closes_at" hint="Empty = closes when the conference starts">
          <input v-model="form.registration_closes_at" type="datetime-local" class="ui-input" />
        </ConfAdminField>
      </div>
      <label class="flex items-center gap-2 text-sm font-semibold text-ink-900">
        <input v-model="form.is_published" type="checkbox" class="size-4 accent-brand-600" />
        Published (visible on conference.bspmr.org)
      </label>
    </section>

    <div class="flex justify-end">
      <button type="submit" class="ui-btn-primary" :disabled="saving">
        <i class="far" :class="saving ? 'fa-spinner fa-spin' : 'fa-save'"></i>
        Save
      </button>
    </div>
  </form>
</template>
