<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const conference = inject<Ref<any>>("conference")!;
const { api, base, errorMessage, formatDateTime } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const filters = reactive({ search: "", status: "", award: "", page: 1 });
const result = ref<any>(null);
const awards = ref<any[]>([]);
const loading = ref(false);
const selected = ref<any | null>(null);
const saving = ref(false);

const url = computed(() => `${base}/conferences/${conference.value.id}`);
const statuses = ["submitted", "shortlisted", "rejected", "winner"];
const statusClass: Record<string, string> = {
  submitted: "bg-brand-50 text-brand-700",
  shortlisted: "bg-amber-50 text-amber-700",
  rejected: "bg-ink-100 text-ink-600",
  winner: "bg-green-50 text-green-700",
};

async function load() {
  loading.value = true;
  try {
    const { data } = await api.get(`${url.value}/award-applications`, { params: filters });
    result.value = data;
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  } finally {
    loading.value = false;
  }
}

onMounted(async () => {
  load();
  awards.value = (await api.get(`${url.value}/items/awards`)).data;
});

let searchTimer: ReturnType<typeof setTimeout> | undefined;
watch(() => [filters.status, filters.award], () => { filters.page = 1; load(); });
watch(() => filters.search, () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { filters.page = 1; load(); }, 400);
});

function goTo(page: number) {
  filters.page = page;
  load();
}

function open(application: any) {
  selected.value = { ...application };
}

async function save() {
  if (!selected.value) return;
  saving.value = true;
  try {
    await api.put(`${url.value}/award-applications/${selected.value.id}`, {
      status: selected.value.status,
      admin_note: selected.value.admin_note,
    });
    toast.success("Saved");
    selected.value = null;
    load();
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  } finally {
    saving.value = false;
  }
}

async function remove() {
  if (!selected.value) return;
  const confirm = await $swal.fire({ title: "Delete this application?", icon: "warning", showCancelButton: true, confirmButtonText: "Delete" });
  if (!confirm.isConfirmed) return;
  try {
    await api.delete(`${url.value}/award-applications/${selected.value.id}`);
    selected.value = null;
    load();
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}

const isUrl = (value: unknown) => typeof value === "string" && /^https?:\/\//.test(value);
const reference = (a: any) => `AWD-${String(a.id).padStart(5, "0")}`;
const textAnswers = computed(() => (selected.value?.answers || []).filter((a: any) => a.type !== "file"));
const fileAnswers = computed(() => (selected.value?.answers || []).filter((a: any) => a.type === "file"));
const extension = (url: string) => (url.split("?")[0].split(".").pop() || "").toLowerCase();
const fileType = (url: string) => `${extension(url).toUpperCase()} file`;
const fileIcon = (value: unknown) => {
  if (typeof value !== "string" || !value) return "fa-file";
  const ext = extension(value);
  if (ext === "pdf") return "fa-file-pdf";
  if (["doc", "docx"].includes(ext)) return "fa-file-word";
  if (["jpg", "jpeg", "png"].includes(ext)) return "fa-file-image";
  return "fa-file";
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Award applications">
      <NuxtLink :to="`/conference-admin/${conference.id}/awards`" class="ui-btn-outline"><i class="far fa-trophy"></i> Prizes & awards</NuxtLink>
    </ConfAdminHead>

    <div class="ui-card flex flex-wrap items-center gap-3 p-4">
      <input v-model="filters.search" class="ui-input min-w-0 flex-1 basis-60" placeholder="Search name, mobile, email" />
      <select v-model="filters.award" class="ui-input md:!w-64">
        <option value="">All awards</option>
        <option v-for="a in awards" :key="a.id" :value="a.id">{{ a.name }}</option>
      </select>
      <select v-model="filters.status" class="ui-input md:!w-44">
        <option value="">All status</option>
        <option v-for="s in statuses" :key="s" :value="s" class="capitalize">{{ s }}</option>
      </select>
    </div>

    <LoaderCommon v-if="loading && !result" />
    <UiEmpty v-else-if="result && !result.data.length" icon="fa-inbox" message="No application yet." />

    <template v-else-if="result">
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">Ref</th>
              <th class="px-4 py-3 text-left">Applicant</th>
              <th class="px-4 py-3 text-left">Award</th>
              <th class="px-4 py-3 text-left">Status</th>
              <th class="px-4 py-3 text-left">Submitted</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="a in result.data" :key="a.id" class="cursor-pointer border-t border-ink-100 hover:bg-ink-50" @click="open(a)">
              <td class="whitespace-nowrap px-4 py-3 font-mono text-xs">{{ reference(a) }}</td>
              <td class="px-4 py-3">
                <p class="font-bold text-ink-900">{{ a.name }}</p>
                <p class="text-xs text-ink-600">{{ a.phone }} · {{ a.email }}</p>
              </td>
              <td class="px-4 py-3">{{ a.category?.name }}</td>
              <td class="px-4 py-3">
                <span class="rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass[a.status]">{{ a.status }}</span>
              </td>
              <td class="whitespace-nowrap px-4 py-3">{{ formatDateTime(a.created_at) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="space-y-3 md:hidden">
        <button v-for="a in result.data" :key="a.id" type="button" class="ui-card block w-full space-y-2 p-4 text-left" @click="open(a)">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="font-bold text-ink-900">{{ a.name }}</p>
              <p class="break-words text-xs text-ink-600">{{ a.phone }} · {{ a.email }}</p>
            </div>
            <span class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass[a.status]">{{ a.status }}</span>
          </div>
          <p class="text-sm text-ink-700">{{ a.category?.name }}</p>
          <p class="flex justify-between gap-2 text-xs text-ink-500">
            <span class="font-mono">{{ reference(a) }}</span><span>{{ formatDateTime(a.created_at) }}</span>
          </p>
        </button>
      </div>
    </template>

    <ConfAdminPager :result="result" @go="goTo" />

    <div v-if="selected" class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs" @click.self="selected = null">
      <div class="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl shadow-ink-950/30">
        <div class="flex items-start justify-between gap-4 bg-ink-900 px-5 py-5 text-white md:px-6">
          <div class="min-w-0">
            <p class="text-xs font-bold uppercase tracking-wide text-brand-300">{{ selected.category?.name }}</p>
            <h3 class="truncate text-xl font-extrabold">{{ selected.name }}</h3>
            <p class="mt-1 text-sm text-ink-200">
              <span class="font-mono">{{ reference(selected) }}</span> · Submitted {{ formatDateTime(selected.created_at) }}
            </p>
          </div>
          <div class="flex shrink-0 items-center gap-3">
            <span class="hidden rounded-full px-2.5 py-1 text-xs font-bold capitalize sm:inline-block" :class="statusClass[selected.status]">{{ selected.status }}</span>
            <button type="button" class="flex size-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close" @click="selected = null">
              <i class="far fa-times"></i>
            </button>
          </div>
        </div>

        <div class="flex-1 space-y-5 overflow-y-auto p-5 md:p-6">
          <section>
            <h4 class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-500">Applicant</h4>
            <div class="grid gap-3 rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm sm:grid-cols-3">
              <div>
                <p class="text-xs text-ink-500">Mobile</p>
                <a :href="`tel:${selected.phone}`" class="font-semibold text-ink-900 hover:text-brand-700">{{ selected.phone }}</a>
              </div>
              <div class="min-w-0">
                <p class="text-xs text-ink-500">Email</p>
                <a :href="`mailto:${selected.email}`" class="block truncate font-semibold text-ink-900 hover:text-brand-700">{{ selected.email }}</a>
              </div>
              <div>
                <p class="text-xs text-ink-500">BMDC no.</p>
                <p class="font-semibold text-ink-900">{{ selected.bmdc_no || "—" }}</p>
              </div>
            </div>
          </section>

          <section v-if="textAnswers.length">
            <h4 class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-500">Application details</h4>
            <div class="divide-y divide-ink-100 rounded-xl border border-ink-100 text-sm">
              <div v-for="answer in textAnswers" :key="answer.key" class="grid gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
                <p class="text-ink-500">{{ answer.label }}</p>
                <p v-if="answer.value === null || answer.value === ''" class="text-ink-400 sm:col-span-2">Not provided</p>
                <p v-else class="whitespace-pre-line break-words font-medium text-ink-900 sm:col-span-2">{{ answer.value }}</p>
              </div>
            </div>
          </section>

          <section v-if="fileAnswers.length">
            <h4 class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-500">Documents</h4>
            <div class="grid gap-3 sm:grid-cols-2">
              <div v-for="answer in fileAnswers" :key="answer.key" class="flex items-center gap-3 rounded-xl border border-ink-100 p-3" :class="isUrl(answer.value) ? '' : 'bg-ink-50'">
                <span class="flex size-10 shrink-0 items-center justify-center rounded-lg text-lg" :class="isUrl(answer.value) ? 'bg-brand-50 text-brand-700' : 'bg-ink-100 text-ink-400'">
                  <i class="far" :class="fileIcon(answer.value)"></i>
                </span>
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-semibold text-ink-900">{{ answer.label }}</p>
                  <p class="text-xs text-ink-500">{{ isUrl(answer.value) ? fileType(answer.value) : "Not uploaded" }}</p>
                </div>
                <a v-if="isUrl(answer.value)" :href="answer.value" target="_blank" rel="noopener" class="ui-btn-outline shrink-0 !px-3 !py-1.5">
                  <i class="far fa-external-link-alt"></i> View
                </a>
              </div>
            </div>
          </section>

          <section class="space-y-3">
            <h4 class="text-xs font-bold uppercase tracking-wide text-ink-500">Review</h4>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="s in statuses"
                :key="s"
                type="button"
                class="rounded-full border px-4 py-1.5 text-sm font-bold capitalize transition-colors"
                :class="selected.status === s ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-200 text-ink-700 hover:border-ink-900'"
                @click="selected.status = s"
              >
                {{ s }}
              </button>
            </div>
            <textarea v-model="selected.admin_note" rows="3" class="ui-input" placeholder="Internal note (not shown to the applicant)"></textarea>
          </section>
        </div>

        <div class="flex items-center justify-between gap-2 border-t border-ink-100 bg-ink-50 px-5 py-3 md:px-6">
          <button type="button" class="text-sm font-bold text-red-600 hover:underline" @click="remove"><i class="far fa-trash"></i> Delete</button>
          <div class="flex gap-2">
            <button type="button" class="ui-btn-outline" @click="selected = null">Close</button>
            <button type="button" class="ui-btn-primary" :disabled="saving" @click="save">
              <i class="far" :class="saving ? 'fa-spinner fa-spin' : 'fa-save'"></i> Save
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
