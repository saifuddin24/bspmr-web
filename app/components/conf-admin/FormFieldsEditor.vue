<script setup lang="ts">
// Builds the list of questions shown on a public award application form.
type FormField = { key: string; label: string; type: string; required: boolean; options?: string; hint?: string };

const fields = defineModel<FormField[]>({ default: () => [] });

const types = [
  { value: "text", label: "Short text" },
  { value: "textarea", label: "Long text" },
  { value: "number", label: "Number" },
  { value: "date", label: "Date" },
  { value: "select", label: "Dropdown" },
  { value: "file", label: "File upload (PDF/DOC/JPG/PNG, max 10MB)" },
];

const slug = (label: string) =>
  label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 40) || "field";

function add() {
  fields.value = [...fields.value, { key: "", label: "", type: "text", required: false, options: "", hint: "" }];
}

function setLabel(field: FormField, label: string) {
  const autoKey = !field.key || field.key === slug(field.label);
  field.label = label;
  if (autoKey) field.key = slug(label);
}

function move(index: number, dir: number) {
  const list = [...fields.value];
  const target = index + dir;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target], list[index]];
  fields.value = list;
}

const iconBtn =
  "flex size-10 shrink-0 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-600 transition-colors hover:border-ink-900 hover:text-ink-900";
</script>

<template>
  <div class="space-y-3">
    <p class="text-xs text-ink-500">Name, mobile and email are always asked. Add the extra questions for this award below.</p>
    <div v-for="(field, i) in fields" :key="i" class="space-y-2 rounded-xl border border-ink-100 bg-ink-50 p-3">
      <div class="flex flex-wrap items-center gap-2">
        <input
          :value="field.label"
          class="ui-input min-w-0 flex-1 basis-48 !bg-white"
          placeholder="Question, e.g. Title of paper"
          @input="setLabel(field, ($event.target as HTMLInputElement).value)"
        />
        <select v-model="field.type" class="ui-input !bg-white md:!w-56">
          <option v-for="t in types" :key="t.value" :value="t.value">{{ t.label }}</option>
        </select>
        <label class="flex items-center gap-1.5 text-sm font-semibold text-ink-700">
          <input v-model="field.required" type="checkbox" class="size-4 accent-brand-600" /> Required
        </label>
        <button type="button" :class="iconBtn" aria-label="Move up" title="Up" @click="move(i, -1)"><i class="far fa-arrow-up"></i></button>
        <button type="button" :class="iconBtn" aria-label="Move down" title="Down" @click="move(i, 1)"><i class="far fa-arrow-down"></i></button>
        <button type="button" :class="[iconBtn, '!text-red-600 hover:!border-red-600']" aria-label="Remove" title="Remove" @click="fields.splice(i, 1)">
          <i class="far fa-times"></i>
        </button>
      </div>
      <textarea v-if="field.type === 'select'" v-model="field.options" rows="3" class="ui-input !bg-white" placeholder="Options, one per line"></textarea>
      <input v-model="field.hint" class="ui-input !bg-white" placeholder="Help text (optional)" />
    </div>
    <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="add">
      <i class="far fa-plus"></i> Add question
    </button>
  </div>
</template>
