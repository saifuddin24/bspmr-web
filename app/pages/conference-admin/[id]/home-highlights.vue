<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

type Entry = { kind: "guest" | "speaker"; id: number };

const conference = inject<Ref<any>>("conference")!;
const reload = inject<() => Promise<void>>("reloadConference")!;
const { api, base, imageUrl, errorMessage } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const saved = conference.value.content || {};
const selected = ref<Entry[]>((saved.home_featured ?? []).map((e: Entry) => ({ kind: e.kind, id: e.id })));
const guests = ref<any[]>([]);
const speakers = ref<any[]>([]);
const loading = ref(true);
const saving = ref(false);

async function load() {
  try {
    const root = `${base}/conferences/${conference.value.id}/items`;
    const [g, s] = await Promise.all([api.get(`${root}/guests`), api.get(`${root}/speakers`)]);
    guests.value = g.data;
    speakers.value = s.data;
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  } finally {
    loading.value = false;
  }
}
onMounted(load);

const find = (entry: Entry) => (entry.kind === "guest" ? guests.value : speakers.value).find((p) => p.id === entry.id);
const isSelected = (kind: Entry["kind"], id: number) => selected.value.some((e) => e.kind === kind && e.id === id);

// Entries whose guest/speaker was deleted are hidden here and dropped on the next save.
const selectedPeople = computed(() =>
  selected.value.map((entry) => ({ entry, person: find(entry) })).filter((row) => row.person),
);

function toggle(kind: Entry["kind"], id: number) {
  selected.value = isSelected(kind, id)
    ? selected.value.filter((e) => !(e.kind === kind && e.id === id))
    : [...selected.value, { kind, id }];
}

function move(entry: Entry, step: number) {
  const index = selected.value.indexOf(entry);
  const target = index + step;
  if (target < 0 || target >= selected.value.length) return;
  const list = [...selected.value];
  list.splice(index, 1);
  list.splice(target, 0, entry);
  selected.value = list;
}

const initialsOf = (name: string) =>
  name.replace(/^((prof|dr|md)\.?\s+)+/gi, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

async function save() {
  saving.value = true;
  try {
    const home_featured = selectedPeople.value.map((row) => row.entry);
    await api.put(`${base}/conferences/${conference.value.id}/content`, { content: { ...saved, home_featured } });
    toast.success("Home highlights saved");
    await reload();
  } catch (error) {
    $swal.fire("Could not save", errorMessage(error), "error");
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead
      title="Home highlights"
      subtitle="Choose the guests and speakers shown in &quot;Honoured Guests &amp; Speakers&quot; on the home page."
    >
      <button type="button" class="ui-btn-primary" :disabled="saving" @click="save">
        <i class="far" :class="saving ? 'fa-spinner fa-spin' : 'fa-save'"></i> Save
      </button>
    </ConfAdminHead>

    <LoaderCommon v-if="loading" />

    <template v-else>
      <section class="ui-card space-y-3 p-5 md:p-8">
        <h2 class="text-sm font-extrabold uppercase tracking-wide text-brand-700">Shown on home page ({{ selectedPeople.length }})</h2>
        <UiEmpty v-if="!selectedPeople.length" icon="fa-star" message="Nothing selected. The section stays hidden on the home page." />
        <div
          v-for="({ entry, person }, i) in selectedPeople"
          :key="`${entry.kind}-${entry.id}`"
          class="flex items-center gap-3 rounded-xl border border-ink-100 bg-white p-3"
        >
          <img v-if="person.photo" :src="imageUrl(person.photo) || undefined" class="size-12 shrink-0 rounded-full object-cover" alt="" />
          <span v-else class="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">{{ initialsOf(person.name) }}</span>
          <div class="min-w-0 flex-1">
            <p class="truncate font-bold text-ink-900">{{ person.name }}</p>
            <p class="truncate text-sm text-ink-600">{{ person.designation }}</p>
          </div>
          <span class="hidden shrink-0 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700 sm:inline-block">{{ entry.kind === "guest" ? "Guest" : "Speaker" }}</span>
          <div class="flex shrink-0 items-center gap-1">
            <button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" :disabled="i === 0" aria-label="Move up" title="Move up" @click="move(entry, -1)"><i class="far fa-arrow-up"></i></button>
            <button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" :disabled="i === selectedPeople.length - 1" aria-label="Move down" title="Move down" @click="move(entry, 1)"><i class="far fa-arrow-down"></i></button>
            <button type="button" class="flex size-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50" aria-label="Remove" title="Remove" @click="toggle(entry.kind, entry.id)"><i class="far fa-times"></i></button>
          </div>
        </div>
      </section>

      <div class="grid gap-6 lg:grid-cols-2">
        <section
          v-for="group in [{ kind: 'guest', title: 'Distinguished guests', list: guests }, { kind: 'speaker', title: 'Speakers', list: speakers }] as const"
          :key="group.kind"
          class="ui-card space-y-2 p-5 md:p-8"
        >
          <h3 class="text-sm font-extrabold uppercase tracking-wide text-brand-700">{{ group.title }} ({{ group.list.length }})</h3>
          <p v-if="!group.list.length" class="text-sm text-ink-500">None added yet.</p>
          <label
            v-for="person in group.list"
            :key="person.id"
            class="flex cursor-pointer items-center gap-3 rounded-xl border border-ink-100 p-2 transition-colors hover:bg-ink-50"
            :class="{ '!border-brand-400 bg-brand-50/50': isSelected(group.kind, person.id) }"
          >
            <input type="checkbox" class="size-4 accent-brand-600" :checked="isSelected(group.kind, person.id)" @change="toggle(group.kind, person.id)" />
            <img v-if="person.photo" :src="imageUrl(person.photo) || undefined" class="size-9 shrink-0 rounded-full object-cover" alt="" />
            <span v-else class="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">{{ initialsOf(person.name) }}</span>
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm font-semibold text-ink-900">{{ person.name }}</span>
              <span class="block truncate text-xs text-ink-600">{{ person.designation }}</span>
            </span>
          </label>
        </section>
      </div>
    </template>
  </div>
</template>
