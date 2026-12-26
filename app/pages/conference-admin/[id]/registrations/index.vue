<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const conference = inject<Ref<any>>("conference")!;
const { api, base, errorMessage, formatDateTime, money } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const filters = reactive({ search: "", status: "", category_id: "", page: 1 });
const result = ref<any>(null);
const categories = ref<any[]>([]);
const loading = ref(false);
const exporting = ref(false);

const url = computed(() => `${base}/conferences/${conference.value.id}`);

async function load() {
  loading.value = true;
  try {
    const { data } = await api.get(`${url.value}/registrations`, { params: filters });
    result.value = data;
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  } finally {
    loading.value = false;
  }
}

const fromEvent = computed(() => !!conference.value.event_id);
const categoryOptions = computed(() => (fromEvent.value ? result.value?.categories || [] : categories.value));
const statusOptions = computed(() =>
  fromEvent.value
    ? [["approved", "Approved"], ["pending", "Pending"], ["rejected", "Rejected"]]
    : [["paid", "Paid"], ["pending", "Pending"], ["cancelled", "Cancelled"]],
);

onMounted(async () => {
  load();
  if (!fromEvent.value) categories.value = (await api.get(`${url.value}/categories`)).data;
});

function openRow(r: any) {
  if (fromEvent.value) return;
  navigateTo(`/conference-admin/${conference.value.id}/registrations/${r.id}`);
}

let searchTimer: ReturnType<typeof setTimeout> | undefined;
watch(() => [filters.status, filters.category_id], () => { filters.page = 1; load(); });
watch(() => filters.search, () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { filters.page = 1; load(); }, 400);
});

function goTo(page: number) {
  filters.page = page;
  load();
}

async function exportCsv() {
  exporting.value = true;
  try {
    const { data } = await api.get(`${url.value}/registrations-export`, {
      params: { search: filters.search, status: filters.status, category_id: filters.category_id },
      responseType: "blob",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(data);
    link.download = `${conference.value.slug}-registrations.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  } catch (error) {
    $swal.fire("Export failed", errorMessage(error), "error");
  } finally {
    exporting.value = false;
  }
}

const statusClass: Record<string, string> = {
  paid: "bg-green-50 text-green-700",
  approved: "bg-green-50 text-green-700",
  verified: "bg-green-50 text-green-700",
  pending: "bg-amber-50 text-amber-700",
  submitted: "bg-brand-50 text-brand-700",
  unpaid: "bg-ink-100 text-ink-600",
  cancelled: "bg-ink-100 text-ink-600",
  rejected: "bg-red-50 text-red-700",
};
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <ConfAdminHead title="Registrations">
      <button type="button" class="ui-btn-outline" :disabled="exporting" @click="exportCsv">
        <i class="far" :class="exporting ? 'fa-spinner fa-spin' : 'fa-file-csv'"></i> Export CSV
      </button>
    </ConfAdminHead>

    <div
      v-if="fromEvent"
      class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 text-sm text-ink-900"
    >
      <span class="min-w-0">
        These are the registrations of bspmr.org event #{{ conference.event_id }} (read-only). Verify payments and issue certificates on the event page.
      </span>
      <NuxtLink :to="`/event-list/${conference.event_id}/response`" class="ui-btn-outline shrink-0 !py-2"><i class="far fa-external-link-alt"></i> Manage on event page</NuxtLink>
    </div>

    <div class="ui-card flex flex-wrap items-center gap-3 p-4">
      <input v-model="filters.search" class="ui-input min-w-0 flex-1 basis-60" placeholder="Search name, ID, mobile, email" />
      <select v-model="filters.status" class="ui-input md:!w-44">
        <option value="">All status</option>
        <option v-for="[value, label] in statusOptions" :key="value" :value="value">{{ label }}</option>
      </select>
      <select v-model="filters.category_id" class="ui-input md:!w-56">
        <option value="">All categories</option>
        <option v-for="c in categoryOptions" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
    </div>

    <LoaderCommon v-if="loading && !result" />
    <UiEmpty v-else-if="result && !result.data.length" icon="fa-id-badge" message="No registration found." />

    <template v-else-if="result">
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">Reg ID</th>
              <th class="px-4 py-3 text-left">Name</th>
              <th class="px-4 py-3 text-left">Mobile</th>
              <th class="px-4 py-3 text-left">Category</th>
              <th class="px-4 py-3 text-right">Fee</th>
              <th class="px-4 py-3 text-left">Status</th>
              <th v-if="fromEvent" class="px-4 py-3 text-left">Payment</th>
              <th v-if="fromEvent" class="px-4 py-3 text-left">Certificate</th>
              <th class="px-4 py-3 text-left">Registered</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="r in result.data"
              :key="r.id"
              class="border-t border-ink-100"
              :class="fromEvent ? '' : 'cursor-pointer hover:bg-ink-50'"
              @click="openRow(r)"
            >
              <td class="whitespace-nowrap px-4 py-3 font-mono text-xs"><template v-if="r.reg_no">{{ r.reg_no }}</template><span v-else class="font-sans text-xs text-ink-400">Not generated</span></td>
              <td class="px-4 py-3">
                <p class="font-bold text-ink-900">{{ r.name }}</p>
                <p v-if="r.bmdc_no" class="text-xs text-ink-600">BMDC: {{ r.bmdc_no }}</p>
                <p v-else-if="r.institution || r.designation" class="text-xs text-ink-600">{{ [r.designation, r.institution].filter(Boolean).join(", ") }}</p>
              </td>
              <td class="px-4 py-3">{{ r.phone }}</td>
              <td class="px-4 py-3">{{ r.category?.name }}</td>
              <td class="whitespace-nowrap px-4 py-3 text-right font-semibold text-ink-900">{{ money(r.fee, r.currency) }}</td>
              <td class="px-4 py-3">
                <span class="rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass[r.status]">{{ r.status }}</span>
              </td>
              <td v-if="fromEvent" class="px-4 py-3">
                <span class="rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass[r.payment_status]">{{ r.payment_status }}</span>
              </td>
              <td v-if="fromEvent" class="px-4 py-3 text-xs">{{ r.certificate_code ? "Issued" : "Not issued" }}</td>
              <td class="whitespace-nowrap px-4 py-3">{{ formatDateTime(r.created_at) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="space-y-3 md:hidden">
        <div
          v-for="r in result.data"
          :key="r.id"
          class="ui-card space-y-2 p-4"
          :class="fromEvent ? '' : 'cursor-pointer'"
          @click="openRow(r)"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="font-bold text-ink-900">{{ r.name }}</p>
              <p v-if="r.bmdc_no" class="text-xs text-ink-600">BMDC: {{ r.bmdc_no }}</p>
              <p v-else-if="r.institution || r.designation" class="text-xs text-ink-600">{{ [r.designation, r.institution].filter(Boolean).join(", ") }}</p>
            </div>
            <span class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass[r.status]">{{ r.status }}</span>
          </div>
          <p class="font-mono text-xs text-ink-700"><template v-if="r.reg_no">{{ r.reg_no }}</template><span v-else class="font-sans text-ink-400">Not generated</span></p>
          <div class="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span class="text-ink-700">{{ r.category?.name }}</span>
            <b class="text-ink-900">{{ money(r.fee, r.currency) }}</b>
          </div>
          <div v-if="fromEvent" class="flex flex-wrap items-center gap-2 text-xs">
            <span class="rounded-full px-2.5 py-1 font-bold capitalize" :class="statusClass[r.payment_status]">{{ r.payment_status }}</span>
            <span class="text-ink-600">Certificate: {{ r.certificate_code ? "Issued" : "Not issued" }}</span>
          </div>
          <p class="flex justify-between gap-2 text-xs text-ink-500"><span>{{ r.phone }}</span><span>{{ formatDateTime(r.created_at) }}</span></p>
        </div>
      </div>
    </template>

    <ConfAdminPager :result="result" @go="goTo" />
  </div>
</template>
