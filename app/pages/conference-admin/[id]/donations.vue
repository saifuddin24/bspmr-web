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

const filters = reactive({ search: "", status: "", page: 1 });
const result = ref<any>(null);
const totals = ref({ count: 0, amount: 0 });
const loading = ref(false);

const statusClass: Record<string, string> = {
  paid: "bg-green-50 text-green-700",
  pending: "bg-amber-50 text-amber-700",
  failed: "bg-red-50 text-red-700",
  cancelled: "bg-ink-100 text-ink-600",
};

async function load() {
  loading.value = true;
  try {
    const { data } = await api.get(`${base}/conferences/${conference.value.id}/donations`, { params: filters });
    result.value = data.donations;
    totals.value = data.totals;
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  } finally {
    loading.value = false;
  }
}
onMounted(load);

let searchTimer: ReturnType<typeof setTimeout> | undefined;
watch(() => filters.status, () => { filters.page = 1; load(); });
watch(() => filters.search, () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { filters.page = 1; load(); }, 400);
});

function goTo(page: number) {
  filters.page = page;
  load();
}
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Donations" />

    <div class="grid gap-4 sm:grid-cols-2">
      <div class="ui-card p-5">
        <p class="text-xs font-bold uppercase tracking-wide text-ink-500">Received online</p>
        <p class="mt-1 text-3xl font-extrabold text-ink-900">{{ money(totals.amount) }}</p>
      </div>
      <div class="ui-card p-5">
        <p class="text-xs font-bold uppercase tracking-wide text-ink-500">Successful donations</p>
        <p class="mt-1 text-3xl font-extrabold text-ink-900">{{ totals.count }}</p>
      </div>
    </div>

    <div class="ui-card flex flex-wrap items-center gap-3 p-4">
      <input v-model="filters.search" class="ui-input min-w-0 flex-1 basis-60" placeholder="Search name, mobile, transaction ID" />
      <select v-model="filters.status" class="ui-input md:!w-44">
        <option value="">All status</option>
        <option value="paid">Paid</option>
        <option value="pending">Pending</option>
        <option value="failed">Failed</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>

    <LoaderCommon v-if="loading && !result" />
    <UiEmpty v-else-if="result && !result.data.length" icon="fa-hand-holding-heart" message="No donation yet." />

    <template v-else-if="result">
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">Donor</th>
              <th class="px-4 py-3 text-left">Fund</th>
              <th class="px-4 py-3 text-right">Amount</th>
              <th class="px-4 py-3 text-left">Status</th>
              <th class="px-4 py-3 text-left">Transaction</th>
              <th class="px-4 py-3 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="d in result.data" :key="d.id" class="border-t border-ink-100 hover:bg-ink-50">
              <td class="px-4 py-3">
                <p class="font-bold text-ink-900">{{ d.name }} <span v-if="d.is_anonymous" class="text-xs font-normal text-ink-500">(anonymous)</span></p>
                <p class="text-xs text-ink-600">{{ [d.phone, d.email, d.institution, d.membership_no].filter(Boolean).join(" · ") }}</p>
                <p v-if="d.message" class="text-xs italic text-ink-500">“{{ d.message }}”</p>
              </td>
              <td class="px-4 py-3">{{ d.fund || "General" }}</td>
              <td class="whitespace-nowrap px-4 py-3 text-right font-semibold text-ink-900">{{ money(d.amount, d.currency) }}</td>
              <td class="px-4 py-3">
                <span class="rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass[d.status]">{{ d.status }}</span>
              </td>
              <td class="px-4 py-3 font-mono text-xs">{{ d.tran_id }}<br />{{ d.card_type }}</td>
              <td class="whitespace-nowrap px-4 py-3">{{ formatDateTime(d.paid_at || d.created_at) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="space-y-3 md:hidden">
        <div v-for="d in result.data" :key="d.id" class="ui-card space-y-2 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="font-bold text-ink-900">{{ d.name }} <span v-if="d.is_anonymous" class="text-xs font-normal text-ink-500">(anonymous)</span></p>
              <p class="break-words text-xs text-ink-600">{{ [d.phone, d.email, d.institution, d.membership_no].filter(Boolean).join(" · ") }}</p>
            </div>
            <span class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass[d.status]">{{ d.status }}</span>
          </div>
          <p v-if="d.message" class="text-xs italic text-ink-500">“{{ d.message }}”</p>
          <div class="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span class="text-ink-600">{{ d.fund || "General" }}</span>
            <b class="text-ink-900">{{ money(d.amount, d.currency) }}</b>
          </div>
          <p class="break-all font-mono text-xs text-ink-500">{{ d.tran_id }} {{ d.card_type }}</p>
          <p class="text-xs text-ink-500">{{ formatDateTime(d.paid_at || d.created_at) }}</p>
        </div>
      </div>
    </template>

    <ConfAdminPager :result="result" @go="goTo" />
  </div>
</template>
