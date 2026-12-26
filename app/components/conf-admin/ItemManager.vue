<script setup lang="ts">
type ItemField = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "select" | "combo" | "image" | "date" | "time" | "datetime" | "speakers" | "url" | "lines" | "color" | "checkbox" | "formfields";
  options?: { value: string; label: string }[];
  required?: boolean;
  folder?: string;
  hint?: string;
  wide?: boolean;
  // Heading shown above this field when it differs from the previous field's section.
  section?: string;
};

const props = defineProps<{
  conferenceId: number | string;
  type: "speakers" | "sessions" | "committee" | "sponsors" | "gallery" | "guests" | "abstracts" | "diary" | "awards";
  title: string;
  fields: ItemField[];
  // Builds the one-line summary shown for each item in the list.
  summary: (item: any) => { title: string; subtitle?: string; image?: string | null; badge?: string; avatarName?: string };
  sortable?: boolean;
  // Optional two-level grouping in the list (e.g. committee > role). Order is saved per group.
  groupBy?: (item: any) => string;
  subGroupBy?: (item: any) => string;
  // Fixed display order for group titles; groups not listed follow in the order they appear.
  groupOrder?: string[];
  // Only manage a subset of the items (e.g. photos vs videos); order is saved for that subset only.
  itemFilter?: (item: any) => boolean;
  defaults?: Record<string, any>;
}>();

const { api, base, errorMessage, fieldErrors } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const items = ref<any[]>([]);
const speakers = ref<any[]>([]);
const loading = ref(true);
const url = computed(() => `${base}/conferences/${props.conferenceId}/items/${props.type}`);

async function load() {
  loading.value = true;
  try {
    const { data } = await api.get(url.value);
    items.value = props.itemFilter ? data.filter(props.itemFilter) : data;
    if (props.fields.some((f) => f.type === "speakers")) {
      const res = await api.get(`${base}/conferences/${props.conferenceId}/items/speakers`);
      speakers.value = res.data;
    }
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  } finally {
    loading.value = false;
  }
}
onMounted(load);

type Leaf = { key: string; items: any[] };
type Group = { title: string; leaves: { title: string; key: string }[] };

// Groups keep the order in which they first appear in the saved list.
const search = ref("");
const groupFilter = ref("");
const filtering = computed(() => Boolean(search.value.trim() || groupFilter.value));
const groupOptions = computed(() => (props.groupBy ? [...new Set(items.value.map((i) => props.groupBy!(i)))] : []));

const visibleItems = computed(() => {
  const term = search.value.trim().toLowerCase();
  return items.value.filter((item) => {
    if (groupFilter.value && props.groupBy?.(item) !== groupFilter.value) return false;
    if (!term) return true;
    const sum = props.summary(item);
    const haystack = [sum.title, sum.subtitle, props.groupBy?.(item), props.subGroupBy?.(item)].join(" ").toLowerCase();
    return haystack.includes(term);
  });
});

const leaves = computed<Leaf[]>(() => {
  const map = new Map<string, Leaf>();
  for (const item of visibleItems.value) {
    const key = `${props.groupBy?.(item) ?? ""}\u0000${props.subGroupBy?.(item) ?? ""}`;
    if (!map.has(key)) map.set(key, { key, items: [] });
    map.get(key)!.items.push(item);
  }
  return [...map.values()];
});

const groups = computed<Group[]>(() => {
  const result: Group[] = [];
  for (const leaf of leaves.value) {
    const [title, sub] = leaf.key.split("\u0000");
    let group = result.find((g) => g.title === title);
    if (!group) result.push((group = { title, leaves: [] }));
    group.leaves.push({ title: sub, key: leaf.key });
  }
  const order = props.groupOrder || [];
  const rank = (title: string) => (order.includes(title) ? order.indexOf(title) : order.length);
  return result.sort((a, b) => rank(a.title) - rank(b.title));
});

const leafItems = (key: string) => leaves.value.find((l) => l.key === key)?.items ?? [];

function updateLeaf(key: string, newItems: any[]) {
  items.value = leaves.value.flatMap((l) => (l.key === key ? newItems : l.items));
}

// "combo" fields: pick a known option or type a new value (existing custom values are suggested too).
const comboOptions = (field: ItemField) => {
  const known = field.options || [];
  const custom = [...new Set(items.value.map((i) => i[field.key]).filter(Boolean))]
    .filter((v) => !known.some((o) => o.value === v))
    .map((v) => ({ value: v, label: v }));
  return [...known, ...custom];
};
const comboLabel = (field: ItemField, value: string) => (field.options || []).find((o) => o.value === value)?.label ?? value ?? "";
const comboValue = (field: ItemField, text: string) => {
  const typed = text.trim();
  return (field.options || []).find((o) => o.label.toLowerCase() === typed.toLowerCase())?.value ?? typed;
};

// Initials of the first name in a comma-separated list, ignoring titles such as Prof./Dr./Md.
const avatarInitials = (names: string) =>
  names.split(",")[0].replace(/(prof|dr|md|mst)\.?/gi, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("") || "?";

const editing = ref<Record<string, any> | null>(null);
const errors = ref<Record<string, string[]>>({});
const saving = ref(false);

// Keys like "profile.degrees" read from / write to nested objects.
const readKey = (obj: any, key: string) => key.split(".").reduce((acc, part) => acc?.[part], obj);
function nestKeys(payload: Record<string, any>) {
  for (const key of Object.keys(payload)) {
    if (!key.includes(".")) continue;
    const [parent, child] = key.split(".");
    payload[parent] = { ...(payload[parent] || {}), [child]: payload[key] };
    delete payload[key];
  }
}

function openForm(item?: any) {
  errors.value = {};
  const values: Record<string, any> = { ...(props.defaults || {}) };
  if (item) {
    const nested = props.fields.filter((f) => f.key.includes(".")).map((f) => [f.key, readKey(item, f.key)]);
    item = { ...item, ...Object.fromEntries(nested) };
  }
  for (const field of props.fields) {
    if (field.type === "speakers") {
      values.speaker_ids = item ? (item.speakers || []).map((s: any) => s.id) : [];
    } else if (field.type === "time") {
      values[field.key] = item?.[field.key] ? String(item[field.key]).slice(0, 5) : "";
    } else if (field.type === "lines") {
      values[field.key] = (item?.[field.key] || []).join("\n");
    } else if (field.type === "checkbox") {
      values[field.key] = Boolean(item?.[field.key] ?? values[field.key]);
    } else if (field.type === "formfields") {
      values[field.key] = JSON.parse(JSON.stringify(item?.[field.key] || []));
    } else if (field.type === "datetime") {
      values[field.key] = item?.[field.key] ? String(item[field.key]).replace(" ", "T").slice(0, 16) : "";
    } else if (field.type === "date") {
      values[field.key] = item?.[field.key] ? String(item[field.key]).slice(0, 10) : values[field.key] ?? "";
    } else {
      values[field.key] = item?.[field.key] ?? values[field.key] ?? "";
    }
  }
  values.id = item?.id ?? null;
  editing.value = values;
}

async function save() {
  if (!editing.value) return;
  saving.value = true;
  errors.value = {};
  const { id, ...payload } = editing.value;
  for (const key of Object.keys(payload)) {
    if (payload[key] === "") payload[key] = null;
  }
  for (const field of props.fields) {
    if (field.type === "lines") {
      payload[field.key] = String(payload[field.key] || "").split("\n").map((line) => line.trim()).filter(Boolean);
    }
  }
  nestKeys(payload);
  try {
    if (id) {
      await api.put(`${url.value}/${id}`, payload);
    } else {
      await api.post(url.value, payload);
    }
    editing.value = null;
    toast.success("Saved");
    await load();
  } catch (error) {
    errors.value = fieldErrors(error);
    const shownInForm = props.fields.some((f) => errors.value[f.type === "speakers" ? "speaker_ids" : f.key]);
    if (!shownInForm) {
      $swal.fire("Error", errorMessage(error), "error");
    }
  } finally {
    saving.value = false;
  }
}

async function remove(item: any) {
  const result = await $swal.fire({
    title: "Delete?",
    text: props.summary(item).title,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Delete",
  });
  if (!result.isConfirmed) return;
  try {
    await api.delete(`${url.value}/${item.id}`);
    items.value = items.value.filter((i) => i.id !== item.id);
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}

async function saveOrder() {
  try {
    await api.put(`${url.value}/reorder`, { ids: items.value.map((i) => i.id) });
    toast.success("Order saved");
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}

function toggleSpeaker(id: number) {
  if (!editing.value) return;
  const ids: number[] = editing.value.speaker_ids || [];
  editing.value.speaker_ids = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}

// vuedraggable-এর বদলে native HTML5 drag (একই leaf-এর ভেতরে) + up/down বাটন (টাচ ডিভাইসের জন্য); সেভ হওয়া order একই
const dragId = ref<number | null>(null);
const overId = ref<number | null>(null);
const canSort = computed(() => props.sortable !== false && !filtering.value);

function onDragStart(event: DragEvent, item: any) {
  if (!canSort.value) return;
  dragId.value = item.id;
  event.dataTransfer?.setData("text/plain", String(item.id));
  if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
}

function onDragEnd() {
  dragId.value = null;
  overId.value = null;
}

async function onDrop(leafKey: string, target: any) {
  const from = dragId.value;
  onDragEnd();
  if (from === null || from === target.id) return;
  const list = [...leafItems(leafKey)];
  const fromIndex = list.findIndex((i) => i.id === from);
  const toIndex = list.findIndex((i) => i.id === target.id);
  if (fromIndex < 0 || toIndex < 0) return; // অন্য leaf থেকে ড্র্যাগ করলে উপেক্ষা
  const [moved] = list.splice(fromIndex, 1);
  list.splice(toIndex, 0, moved);
  updateLeaf(leafKey, list);
  await saveOrder();
}

async function moveItem(leafKey: string, index: number, dir: number) {
  const list = [...leafItems(leafKey)];
  const target = index + dir;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target], list[index]];
  updateLeaf(leafKey, list);
  await saveOrder();
}
</script>

<template>
  <div class="space-y-5">
    <!-- পেজের শিরোনাম UiPanelHead-এ; এখানে শুধু hint + Add -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <p v-if="sortable !== false" class="min-w-0 text-xs text-ink-500">
        Drag <i class="far fa-grip-vertical"></i> (or use the arrows) to change the order. Clear filters first.
      </p>
      <span v-else></span>
      <button type="button" class="ui-btn-primary" @click="openForm()"><i class="far fa-plus"></i> Add</button>
    </div>

    <div v-if="!loading && items.length" class="flex flex-wrap items-center gap-2">
      <input v-model="search" type="search" class="ui-input md:!w-72" placeholder="Search name, role, designation..." />
      <select v-if="groupOptions.length > 1" v-model="groupFilter" class="ui-input md:!w-72">
        <option value="">All groups</option>
        <option v-for="g in groupOptions" :key="g" :value="g">{{ g }}</option>
      </select>
      <button v-if="filtering" type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="search = ''; groupFilter = ''">Clear</button>
      <span class="ml-auto text-xs font-semibold text-ink-500">{{ visibleItems.length }} of {{ items.length }}</span>
    </div>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!items.length" message="Nothing added yet." />
    <UiEmpty v-else-if="!visibleItems.length" icon="fa-search" message="No match for this filter." />

    <div v-else class="space-y-6">
      <div v-for="group in groups" :key="group.title" class="space-y-3">
        <h3 v-if="group.title" class="flex items-center gap-2 border-b border-ink-100 pb-2 text-base font-extrabold text-ink-900">
          {{ group.title }}
          <span class="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">
            {{ group.leaves.reduce((n, l) => n + leafItems(l.key).length, 0) }}
          </span>
        </h3>
        <div v-for="leaf in group.leaves" :key="leaf.key" class="space-y-2" :class="{ 'md:pl-3': group.title }">
          <p v-if="leaf.title" class="text-xs font-bold uppercase tracking-wide text-ink-500">
            {{ leaf.title }} <span class="font-semibold normal-case">({{ leafItems(leaf.key).length }})</span>
          </p>
          <div class="space-y-2">
            <div
              v-for="(element, idx) in leafItems(leaf.key)"
              :key="element.id"
              :draggable="canSort"
              :class="[
                'flex items-center gap-3 rounded-xl border bg-white p-3 transition-colors',
                overId === element.id && dragId !== element.id ? 'border-brand-500 bg-brand-50' : 'border-ink-100',
                dragId === element.id ? 'opacity-50' : '',
              ]"
              @dragstart="onDragStart($event, element)"
              @dragend="onDragEnd"
              @dragover.prevent="canSort && dragId !== null && (overId = element.id)"
              @drop.prevent="canSort && onDrop(leaf.key, element)"
            >
              <i
                v-if="sortable !== false"
                :class="['far fa-grip-vertical', canSort ? 'cursor-grab text-ink-400' : 'cursor-not-allowed text-ink-200']"
              ></i>
              <img
                v-if="summary(element).image"
                :src="summary(element).image!"
                class="size-12 shrink-0 rounded-lg object-cover"
                :class="{ '!rounded-full': summary(element).avatarName }"
                alt=""
              />
              <span
                v-else-if="summary(element).avatarName"
                class="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700"
              >
                {{ avatarInitials(summary(element).avatarName!) }}
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p class="min-w-0 truncate font-bold text-ink-900">{{ summary(element).title }}</p>
                  <span v-if="summary(element).badge" class="shrink-0 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                    {{ summary(element).badge }}
                  </span>
                </div>
                <p v-if="summary(element).subtitle" class="truncate text-sm text-ink-600">{{ summary(element).subtitle }}</p>
              </div>
              <div class="flex shrink-0 items-center gap-1">
                <template v-if="canSort">
                  <button
                    type="button"
                    class="flex size-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30"
                    aria-label="Move up"
                    title="Move up"
                    :disabled="idx === 0"
                    @click="moveItem(leaf.key, idx, -1)"
                  >
                    <i class="far fa-arrow-up"></i>
                  </button>
                  <button
                    type="button"
                    class="flex size-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30"
                    aria-label="Move down"
                    title="Move down"
                    :disabled="idx === leafItems(leaf.key).length - 1"
                    @click="moveItem(leaf.key, idx, 1)"
                  >
                    <i class="far fa-arrow-down"></i>
                  </button>
                </template>
                <button
                  type="button"
                  class="flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
                  aria-label="Edit"
                  title="Edit"
                  @click="openForm(element)"
                >
                  <i class="far fa-edit"></i>
                </button>
                <button
                  type="button"
                  class="flex size-9 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50"
                  aria-label="Delete"
                  title="Delete"
                  @click="remove(element)"
                >
                  <i class="far fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <OverlyModal v-if="editing">
      <form class="flex flex-col" @submit.prevent="save">
        <div class="flex items-center justify-between border-b border-ink-100 px-4 py-3 md:px-6">
          <h3 class="text-lg font-extrabold text-ink-900">{{ editing.id ? "Edit" : "Add" }} {{ title.toLowerCase() }}</h3>
          <button
            type="button"
            class="flex size-9 items-center justify-center rounded-full text-ink-600 hover:bg-ink-100"
            aria-label="Close"
            title="Close"
            @click="editing = null"
          >
            <i class="far fa-times"></i>
          </button>
        </div>
        <div class="grid gap-4 px-4 py-5 md:grid-cols-2 md:px-6">
          <template v-for="(field, index) in fields" :key="`${field.key}-${index}`">
            <h4
              v-if="field.section && field.section !== fields[index - 1]?.section"
              class="border-b border-ink-100 pb-1 pt-2 text-xs font-bold uppercase tracking-wide text-brand-700 md:col-span-2"
            >
              {{ field.section }}
            </h4>
            <ConfAdminField
              :label="field.label"
              :required="field.required"
              :hint="field.type === 'checkbox' ? undefined : field.hint"
              :errors="errors[field.type === 'speakers' ? 'speaker_ids' : field.key]"
              :class="{ 'md:col-span-2': field.wide || ['textarea', 'speakers', 'image', 'lines', 'formfields'].includes(field.type || '') }"
            >
              <textarea v-if="field.type === 'textarea'" v-model="editing[field.key]" rows="5" class="ui-input"></textarea>
              <select v-else-if="field.type === 'select'" v-model="editing[field.key]" class="ui-input">
                <option v-for="opt in field.options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
              </select>
              <template v-else-if="field.type === 'combo'">
                <input
                  :value="comboLabel(field, editing[field.key])"
                  :list="`combo-${field.key}`"
                  class="ui-input"
                  @input="editing[field.key] = comboValue(field, ($event.target as HTMLInputElement).value)"
                />
                <datalist :id="`combo-${field.key}`">
                  <option v-for="opt in comboOptions(field)" :key="opt.value" :value="opt.label" />
                </datalist>
              </template>
              <ConfAdminImageUpload v-else-if="field.type === 'image'" v-model="editing[field.key]" :folder="field.folder || 'misc'" />
              <input v-else-if="field.type === 'date'" v-model="editing[field.key]" type="date" class="ui-input" />
              <input v-else-if="field.type === 'time'" v-model="editing[field.key]" type="time" class="ui-input" />
              <input v-else-if="field.type === 'datetime'" v-model="editing[field.key]" type="datetime-local" class="ui-input" />
              <textarea v-else-if="field.type === 'lines'" v-model="editing[field.key]" rows="5" class="ui-input" placeholder="One item per line"></textarea>
              <div v-else-if="field.type === 'color'" class="flex items-center gap-2">
                <input v-model="editing[field.key]" type="color" class="h-11 w-14 shrink-0 cursor-pointer rounded-xl border border-ink-200 bg-white p-1" />
                <input v-model="editing[field.key]" class="ui-input" placeholder="#D8222A" />
              </div>
              <label v-else-if="field.type === 'checkbox'" class="flex items-center gap-2 text-sm text-ink-700">
                <input v-model="editing[field.key]" type="checkbox" class="size-4 accent-brand-600" /> {{ field.hint || "Yes" }}
              </label>
              <ConfAdminFormFieldsEditor v-else-if="field.type === 'formfields'" v-model="editing[field.key]" />
              <div v-else-if="field.type === 'speakers'" class="flex flex-wrap gap-2">
                <p v-if="!speakers.length" class="text-sm text-ink-500">Add speakers first.</p>
                <button
                  v-for="sp in speakers"
                  :key="sp.id"
                  type="button"
                  class="rounded-full border px-3 py-1 text-sm font-semibold transition-colors"
                  :class="(editing.speaker_ids || []).includes(sp.id) ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-200 text-ink-700 hover:border-ink-900'"
                  @click="toggleSpeaker(sp.id)"
                >
                  {{ sp.name }}
                </button>
              </div>
              <input v-else v-model="editing[field.key]" :type="field.type === 'url' ? 'url' : 'text'" class="ui-input" />
            </ConfAdminField>
          </template>
        </div>
        <div class="flex justify-end gap-2 border-t border-ink-100 bg-ink-50 px-4 py-3 md:px-6">
          <button type="button" class="ui-btn-outline" @click="editing = null">Cancel</button>
          <button type="submit" class="ui-btn-primary" :disabled="saving">
            <i class="far" :class="saving ? 'fa-spinner fa-spin' : 'fa-save'"></i> Save
          </button>
        </div>
      </form>
    </OverlyModal>
  </div>
</template>
