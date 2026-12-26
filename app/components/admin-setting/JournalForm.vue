<script setup lang="ts">
// Journal issue add/edit ফর্ম: লজিক আগের journal/Form.vue-র হুবহু, শুধু টেমপ্লেট/স্টাইল নতুন।
// ক্রম বদল আগের মতোই ↑↓ বাটনে (move())।
const props = defineProps<{ issue: any }>();
const { $apiClient } = useNuxtApp();
const form = reactive<any>({
  volume: "",
  number: "",
  year: "",
  period: "",
  description: "",
  published_at: "",
  status: "Draft",
  is_current: false,
  ...props.issue,
});
let nextEditorKey = 0;
const groups = ref<{ key: number; category: string; articles: any[] }[]>([]);
for (const article of props.issue?.articles || []) {
  let group = groups.value.find((item) => item.category === article.category);
  if (!group) {
    group = { key: nextEditorKey++, category: article.category, articles: [] };
    groups.value.push(group);
  }
  group.articles.push({
    ...article,
    editorKey: nextEditorKey++,
    pdfFile: null,
    remove_pdf: false,
  });
}
// Preserve the API contract while editing categories once per group.
const articles = computed(() =>
  groups.value.flatMap((group) =>
    group.articles.map((article) => ({
      ...article,
      category: group.category.trim(),
    })),
  ),
);
const fields = [
  {
    key: "cover_image",
    label: "Cover image",
    accept: "image/jpeg,image/png,image/webp",
  },
  { key: "full_pdf", label: "Full issue PDF", accept: "application/pdf" },
  { key: "cover_pdf", label: "Cover PDF", accept: "application/pdf" },
  { key: "contents_pdf", label: "Contents PDF", accept: "application/pdf" },
  {
    key: "committee_pdf",
    label: "Editorial Board PDF",
    accept: "application/pdf",
  },
];
const files = reactive<Record<string, File | null>>({});
const removals = reactive<Record<string, boolean>>({});
const errors = ref<Record<string, string[]>>({});
const message = ref("");
const saving = ref(false);
function selectFile(event: Event) {
  return (event.target as HTMLInputElement).files?.[0] || null;
}
function addArticle(group: (typeof groups.value)[number]) {
  group.articles.push({
    editorKey: nextEditorKey++,
    title: "",
    authors: "",
    page_start: "",
    page_end: "",
    pdfFile: null,
    remove_pdf: false,
  });
}
function addCategory() {
  const group = { key: nextEditorKey++, category: "", articles: [] };
  addArticle(group);
  groups.value.push(group);
}
function move(items: any[], index: number, delta: number) {
  const target = index + delta;
  if (target < 0 || target >= items.length) return;
  [items[index], items[target]] = [items[target], items[index]];
}
async function save() {
  if (saving.value) return;
  errors.value = {};
  message.value = "";
  const categoryNames = new Set<string>();
  groups.value.forEach((group, index) => {
    const name = group.category.trim();
    if (!name)
      errors.value[`category.${index + 1}`] = ["Enter a category name."];
    else if (categoryNames.has(name.toLowerCase()))
      errors.value[`category.${index + 1}`] = [
        "This category already exists. Add articles under the existing category.",
      ];
    categoryNames.add(name.toLowerCase());
    if (!group.articles.length)
      errors.value[`category.${index + 1}.articles`] = [
        "Add an article or remove this empty category.",
      ];
  });
  let totalBytes = 0;
  for (const field of fields) {
    const file = files[field.key];
    if (!file) continue;
    totalBytes += file.size;
    const limit = field.key === "cover_image" ? 5 : 100;
    if (file.size > limit * 1024 * 1024)
      errors.value[field.key] = [
        `${field.label} must be ${limit} MB or smaller.`,
      ];
  }
  articles.value.forEach((article, index) => {
    if (!article.pdfFile) return;
    totalBytes += article.pdfFile.size;
    if (article.pdfFile.size > 100 * 1024 * 1024)
      errors.value[`articles.${index}.pdf`] = [
        "Article PDF must be 100 MB or smaller.",
      ];
  });
  if (totalBytes > 500 * 1024 * 1024)
    errors.value.files = [
      "Select no more than 500 MB of files per save. Save the issue and add more articles in another edit.",
    ];
  if (Object.keys(errors.value).length) {
    message.value = "Please correct the errors below.";
    return;
  }
  saving.value = true;
  const body = new FormData();
  for (const key of [
    "volume",
    "number",
    "year",
    "period",
    "description",
    "published_at",
    "status",
  ])
    body.append(key, String(form[key] ?? ""));
  body.append("is_current", form.is_current ? "1" : "0");
  body.append("replace_articles", "1");
  for (const field of fields) {
    if (files[field.key]) body.append(field.key, files[field.key]!);
    body.append(`remove_${field.key}`, removals[field.key] ? "1" : "0");
  }
  articles.value.forEach((article, index) => {
    for (const key of [
      "id",
      "category",
      "title",
      "authors",
      "page_start",
      "page_end",
    ]) {
      if (key !== "id" || article.id)
        body.append(`articles[${index}][${key}]`, String(article[key] ?? ""));
    }
    if (article.pdfFile)
      body.append(`articles[${index}][pdf]`, article.pdfFile);
    body.append(
      `articles[${index}][remove_pdf]`,
      article.remove_pdf ? "1" : "0",
    );
  });
  if (props.issue?.id) body.append("_method", "PUT");
  try {
    const response = await $apiClient.post(
      `/admin/journals${props.issue?.id ? `/${props.issue.id}` : ""}`,
      body,
      { headers: { "Content-Type": "multipart/form-data" } },
    );
    message.value = response.data.message;
    await navigateTo("/settings/journals?saved=1");
  } catch (e: any) {
    errors.value = e.response?.data?.errors || {};
    message.value =
      e.response?.status === 413
        ? "The selected files exceed the server upload limit. Reduce the files or increase the server upload configuration."
        : e.response?.status === 422
          ? "Please correct the errors below."
          : "Unable to save this issue. Please try again.";
  } finally {
    saving.value = false;
  }
}

const fileClass =
  "ui-input file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-1.5 file:text-xs file:font-bold file:text-brand-700";
const ctrlBtn =
  "flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors hover:bg-ink-50 hover:text-brand-700 disabled:opacity-30";
const dangerBtn =
  "inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-50";
</script>
<template>
  <form class="min-w-0 space-y-6" @submit.prevent="save">
    <p class="text-sm text-ink-600"><span class="font-bold text-red-600" aria-hidden="true">*</span> Required fields</p>
    <div v-if="message" role="alert" class="rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">
      {{ message }}
    </div>
    <ul v-if="Object.keys(errors).length" role="alert" class="space-y-1 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
      <li v-for="(messages, key) in errors" :key="key">
        <strong>{{ key }}:</strong> {{ messages.join(" ") }}
      </li>
    </ul>
    <fieldset :disabled="saving" class="min-w-0 space-y-6">
      <section class="ui-card space-y-5 p-5 md:p-8">
        <h2 class="text-lg font-extrabold text-ink-900">Issue information</h2>
        <div class="grid gap-4 sm:grid-cols-3">
          <label class="block min-w-0">
            <span class="ui-label">Volume <span class="text-red-600" aria-hidden="true">*</span></span>
            <input v-model="form.volume" class="ui-input" type="number" min="1" max="65535" required />
          </label>
          <label class="block min-w-0">
            <span class="ui-label">Issue number <span class="text-red-600" aria-hidden="true">*</span></span>
            <input v-model="form.number" class="ui-input" type="number" min="1" max="65535" required />
          </label>
          <label class="block min-w-0">
            <span class="ui-label">Year <span class="text-red-600" aria-hidden="true">*</span></span>
            <input v-model="form.year" class="ui-input" type="number" min="1900" max="9999" required />
          </label>
        </div>
        <label class="block min-w-0">
          <span class="ui-label">Period (without year) <span class="text-red-600" aria-hidden="true">*</span></span>
          <input v-model="form.period" class="ui-input" maxlength="255" placeholder="January – June" required />
        </label>
        <label class="block min-w-0">
          <span class="ui-label">Description</span>
          <textarea v-model="form.description" class="ui-input resize-y" rows="4" maxlength="20000"></textarea>
        </label>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="block min-w-0">
            <span class="ui-label">Status <span class="text-red-600" aria-hidden="true">*</span></span>
            <select
              v-model="form.status"
              class="ui-input"
              required
              @change="form.status !== 'Published' && (form.is_current = false)"
            >
              <option>Draft</option>
              <option>Coming soon</option>
              <option>Published</option>
            </select>
          </label>
          <label class="block min-w-0">
            <span class="ui-label">Publication date <span class="text-red-600" aria-hidden="true">*</span></span>
            <input
              v-model="form.published_at"
              class="ui-input"
              type="date"
              :required="form.status === 'Published'"
              aria-describedby="publication-date-help"
            />
            <span id="publication-date-help" class="mt-1 block text-xs text-ink-500">Required when status is Published.</span>
          </label>
        </div>
        <label class="flex items-start gap-3 text-sm font-semibold text-ink-900">
          <input
            v-model="form.is_current"
            type="checkbox"
            class="mt-0.5 size-4 shrink-0 accent-brand-600"
            :disabled="form.status !== 'Published'"
          />
          Pin as Current Issue
        </label>
        <p class="text-sm text-ink-600">
          Only published issues can be pinned. When no issue is pinned, the Current Issue section is hidden. Drafts are
          private; Coming soon issues appear in the public list. Published issues require a full PDF.
        </p>
        <p class="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          <i class="far fa-exclamation-triangle mt-0.5 shrink-0" aria-hidden="true"></i>
          <span>
            <strong>Warning:</strong> Saving this issue as Current Issue will automatically unpin the previously pinned
            issue. Only one issue can be pinned at a time.
          </span>
        </p>
      </section>

      <section class="ui-card space-y-5 p-5 md:p-8">
        <h2 class="text-lg font-extrabold text-ink-900">Issue files</h2>
        <p class="text-sm text-ink-600">
          Cover: JPG, PNG or WebP, up to 5 MB. PDFs: up to 100 MB each. Leave a field empty to keep its current file.
          Total uploads per save: up to 500 MB.
        </p>
        <div v-for="field in fields" :key="field.key" class="space-y-2 border-b border-ink-100 pb-4 last:border-0 last:pb-0">
          <label class="block min-w-0">
            <span class="ui-label">
              {{ field.label }}
              <span class="text-xs font-normal text-ink-500">(Max {{ field.key === "cover_image" ? 5 : 100 }} MB)</span>
              <span v-if="field.key === 'full_pdf' && form.status === 'Published'" class="text-red-600" aria-hidden="true">*</span>
            </span>
            <input :class="fileClass" :accept="field.accept" type="file" @change="files[field.key] = selectFile($event)" />
          </label>
          <div v-if="form[field.key]" class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a
              :href="form[field.key]"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2 font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
            >
              <i class="far fa-eye" aria-hidden="true"></i>
              {{ field.key === "cover_image" ? "View uploaded image" : "View uploaded PDF" }}
            </a>
            <label class="flex items-center gap-2 font-semibold text-ink-900">
              <input v-model="removals[field.key]" type="checkbox" class="size-4 accent-brand-600" />Remove existing file
            </label>
          </div>
        </div>
      </section>

      <section class="ui-card space-y-5 p-5 md:p-8">
        <h2 class="text-lg font-extrabold text-ink-900">Article categories</h2>
        <p class="text-sm text-ink-600">
          Create a category once, then add all its articles below. For example, add multiple titles under Original
          Articles. Use the arrows to reorder categories or articles.
        </p>
        <p v-if="!groups.length" class="text-sm text-ink-500">No categories yet. Add a category to start entering articles.</p>
        <datalist id="journal-category-suggestions">
          <option value="Editorial" />
          <option value="Review Article" />
          <option value="Original Articles" />
          <option value="Case Report" />
          <option value="Perspective" />
        </datalist>

        <section v-for="(group, groupIndex) in groups" :key="group.key" class="overflow-hidden rounded-2xl border border-ink-100 bg-ink-50">
          <div class="space-y-3 border-b border-ink-100 bg-brand-50 p-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h3 class="font-extrabold text-ink-900">
                Category {{ groupIndex + 1 }}
                <span class="text-sm font-normal text-ink-600">· {{ group.articles.length }} articles</span>
              </h3>
              <div class="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  :class="ctrlBtn"
                  :disabled="groupIndex === 0"
                  :aria-label="`Move category ${groupIndex + 1} up`"
                  @click="move(groups, groupIndex, -1)"
                >
                  <i class="far fa-arrow-up"></i>
                </button>
                <button
                  type="button"
                  :class="ctrlBtn"
                  :disabled="groupIndex === groups.length - 1"
                  :aria-label="`Move category ${groupIndex + 1} down`"
                  @click="move(groups, groupIndex, 1)"
                >
                  <i class="far fa-arrow-down"></i>
                </button>
                <button type="button" :class="dangerBtn" @click="groups.splice(groupIndex, 1)">
                  <i class="far fa-trash"></i> Remove Category
                </button>
              </div>
            </div>
            <label class="block min-w-0">
              <span class="ui-label">Category name <span class="text-red-600" aria-hidden="true">*</span></span>
              <input
                v-model="group.category"
                class="ui-input"
                list="journal-category-suggestions"
                required
                maxlength="100"
                placeholder="e.g. Original Articles"
              />
            </label>
          </div>

          <div class="space-y-4 p-3 sm:p-4">
            <p v-if="!group.articles.length" class="text-sm text-ink-500">
              No articles in this category. Add an article or remove the empty category.
            </p>
            <div v-for="(article, index) in group.articles" :key="article.editorKey" class="space-y-4 rounded-2xl border border-ink-100 bg-white p-4">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <h4 class="font-bold text-ink-900">Article {{ index + 1 }}</h4>
                <div class="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    :class="ctrlBtn"
                    :disabled="index === 0"
                    :aria-label="`Move article ${index + 1} up in ${group.category || 'category'}`"
                    @click="move(group.articles, index, -1)"
                  >
                    <i class="far fa-arrow-up"></i>
                  </button>
                  <button
                    type="button"
                    :class="ctrlBtn"
                    :disabled="index === group.articles.length - 1"
                    :aria-label="`Move article ${index + 1} down in ${group.category || 'category'}`"
                    @click="move(group.articles, index, 1)"
                  >
                    <i class="far fa-arrow-down"></i>
                  </button>
                  <button type="button" :class="dangerBtn" @click="group.articles.splice(index, 1)">
                    <i class="far fa-trash"></i> Remove Article
                  </button>
                </div>
              </div>
              <label class="block min-w-0">
                <span class="ui-label">Title <span class="text-red-600" aria-hidden="true">*</span></span>
                <input v-model="article.title" class="ui-input" required maxlength="1000" />
              </label>
              <label class="block min-w-0">
                <span class="ui-label">Authors</span>
                <textarea v-model="article.authors" class="ui-input resize-y" rows="2" maxlength="10000"></textarea>
              </label>
              <div class="grid gap-4 sm:grid-cols-2">
                <label class="block min-w-0">
                  <span class="ui-label">First page</span>
                  <input v-model="article.page_start" class="ui-input" type="number" min="1" max="65535" />
                </label>
                <label class="block min-w-0">
                  <span class="ui-label">
                    Last page
                    <span v-if="article.page_start" class="text-red-600" aria-hidden="true">*</span>
                  </span>
                  <input
                    v-model="article.page_end"
                    class="ui-input"
                    type="number"
                    :min="article.page_start || 1"
                    max="65535"
                    :required="!!article.page_start"
                  />
                </label>
              </div>
              <label class="block min-w-0">
                <span class="ui-label">Article PDF <span class="text-xs font-normal text-ink-500">(Max 100 MB)</span></span>
                <input :class="fileClass" type="file" accept="application/pdf" @change="article.pdfFile = selectFile($event)" />
              </label>
              <div v-if="article.pdf" class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a
                  :href="article.pdf"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-2 font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
                >
                  <i class="far fa-eye" aria-hidden="true"></i>View uploaded PDF
                </a>
                <label class="flex items-center gap-2 font-semibold text-ink-900">
                  <input v-model="article.remove_pdf" type="checkbox" class="size-4 accent-brand-600" />Remove existing article PDF
                </label>
              </div>
            </div>
            <button type="button" class="ui-btn-outline max-w-full flex-wrap text-center" @click="addArticle(group)">
              <i class="far fa-plus"></i> Add Article<span v-if="group.category.trim()" class="break-all"> to {{ group.category }}</span>
            </button>
          </div>
        </section>

        <div class="flex flex-wrap items-center justify-end gap-3">
          <button type="button" class="ui-btn-outline" @click="addCategory"><i class="far fa-plus"></i> Add Category</button>
        </div>
      </section>

      <button class="ui-btn-primary w-full sm:w-auto" type="submit">{{ saving ? "Saving…" : "Save Issue" }}</button>
    </fieldset>
  </form>
</template>
