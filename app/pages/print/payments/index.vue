<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

import { ref, computed, watch } from "vue";
import { usePaymentStore } from "@/stores/payment";

type PaymentRow = {
  id: number;
  type: "EventRegistration" | "Member";
  amount: number | string;
  currency: string;
  method: string;
  reference?: string | null;
  paid_at?: string | null;
  user?: { id: number; name: string; phone?: string } | null;
  member_type?: "General Member" | "Life Member" | null;
  event?: { id: number; name: string } | null;
};

const formatDate = (date: Date) => date.toISOString().split("T")[0];

const today = new Date();
const last30Days = new Date();
last30Days.setDate(today.getDate() - 30);

const startDate = ref<string>(formatDate(last30Days));
const endDate = ref<string>(formatDate(today));

const paymentStore = usePaymentStore();

const paymentFilter = ref<
  "all" | "bKash Transfer" | "Bank Transfer" | "Cash payment"
>("all");
const paymentTypeFilter = ref<"all" | "EventRegistration" | "Member">("all");
const memberTypeFilter = ref<"all" | "General Member" | "Life Member">("all");
const eventFilter = ref<"all" | string>("all");

// --- fetch data (last 30 days by default) ---
const { data, pending } = await useAsyncData<PaymentRow[] | null>(
  "payments",
  async () => {
    const result = await paymentStore.fetchPayments({
      start_date: startDate.value,
      end_date: endDate.value,
    });
    return (result ?? []) as PaymentRow[];
  },
  { watch: [startDate, endDate] }
);

if (Array.isArray(data.value)) {
  paymentStore.payments = data.value;
}

const rows = computed<PaymentRow[]>(() =>
  Array.isArray(paymentStore.payments)
    ? (paymentStore.payments as PaymentRow[])
    : []
);

// --- event options for filter (unchanged) ---
const eventOptions = computed(() => {
  const map = new Map<number, string>();
  for (const r of rows.value) {
    if (r.type === "EventRegistration" && r.event?.id && r.event?.name) {
      map.set(Number(r.event.id), r.event.name);
    }
  }
  return Array.from(map, ([id, name]) => ({ id, name })).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
});

watch(paymentTypeFilter, (val) => {
  if (val === "Member") eventFilter.value = "all";
});

// --- filters applied to table rows ---
const filteredRows = computed(() => {
  return rows.value.filter((r: PaymentRow) => {
    const methodOk =
      paymentFilter.value === "all"
        ? true
        : String(r.method ?? "") === paymentFilter.value;
    const typeOk =
      paymentTypeFilter.value === "all"
        ? true
        : String(r.type ?? "") === paymentTypeFilter.value;
    const memberTypeOk =
      memberTypeFilter.value === "all"
        ? true
        : r.type === "Member" &&
          String(r.member_type ?? "") === memberTypeFilter.value;
    const eventOk =
      eventFilter.value === "all"
        ? true
        : r.type === "EventRegistration" &&
          Number(r.event?.id ?? 0) === Number(eventFilter.value);

    return methodOk && typeOk && memberTypeOk && eventOk;
  });
});

watch([startDate, endDate], async ([s, e]) => {
  if (s && e) {
    await paymentStore.fetchPayments({ start_date: s, end_date: e });
  } else {
    await paymentStore.fetchPayments();
  }
});

// =================== Column controller ===================
type ColKey =
  | "serial"
  | "invoice_no"
  | "name"
  | "type"
  | "amount"
  | "method"
  | "reference"
  | "paid_at";

const columnDefs = [
  { key: "serial", label: "#" },
  { key: "invoice_no", label: "Invoice No" },
  { key: "name", label: "Name" },
  { key: "type", label: "Payment Type" },
  { key: "amount", label: "Amount" },
  { key: "method", label: "Method" },
  { key: "reference", label: "Reference/Trx" },
  { key: "paid_at", label: "Paid At" },
] as const;

const columnState = ref<Record<ColKey, boolean>>({
  serial: true,
  invoice_no: true, // visible by default
  name: true,
  type: true,
  amount: true,
  method: true,
  reference: true,
  paid_at: true,
});

const visibleColCount = computed(
  () => Object.values(columnState.value).filter(Boolean).length
);

// Generate invoice no from id, e.g., INV-000123
const invoiceNo = (p: PaymentRow) => `INV-${String(p.id).padStart(6, "0")}`;

// --- Excel download (same style as member list) ---
const downloadingExcel = ref(false);

const downloadExcel = async () => {
  if (downloadingExcel.value) return;
  downloadingExcel.value = true;

  try {
    const params: Record<string, any> = {};

    if (startDate.value) params.start_date = startDate.value;
    if (endDate.value) params.end_date = endDate.value;

    if (paymentTypeFilter.value !== "all") {
      params.type = paymentTypeFilter.value;
    }
    if (memberTypeFilter.value !== "all") {
      params.member_type = memberTypeFilter.value;
    }
    if (eventFilter.value !== "all") {
      params.event_id = eventFilter.value;
    }
    if (paymentFilter.value !== "all") {
      params.method = paymentFilter.value;
    }

    const selectedColumns = Object.entries(columnState.value)
      .filter(([, v]) => v)
      .map(([k]) => k);
    if (selectedColumns.length) {
      params.columns = selectedColumns.join(",");
    }

    await paymentStore.exportPaymentsExcel(params);
  } finally {
    downloadingExcel.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="Payment List"
      subtitle="Filter by date, type, event and method, then print or export to Excel."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Report & Printing', to: '/print' },
        { label: 'Payments' },
      ]"
    >
      <BackButton />
      <PrintButton />
      <button
        type="button"
        class="ui-btn-outline"
        :disabled="downloadingExcel"
        title="Download Excel"
        @click="downloadExcel"
      >
        <i class="far fa-file-excel"></i>
        {{ downloadingExcel ? "Downloading..." : "Excel" }}
      </button>
    </UiPanelHead>

    <AdminPrintSheet>
      <AdminPrintLetterHead />

      <div class="flex justify-center">
        <h2 class="text-xl font-extrabold text-ink-900 print:font-bold">BSPMR Payment List</h2>
      </div>

      <!-- Filters: প্রিন্টে লুকানো -->
      <div class="grid gap-4 rounded-2xl border border-ink-100 bg-ink-50 p-4 sm:grid-cols-2 lg:grid-cols-3 print:hidden">
        <div>
          <label class="ui-label" for="p-type">Type</label>
          <select id="p-type" v-model="paymentTypeFilter" class="ui-input bg-white" title="Filter by payment type">
            <option value="all">All</option>
            <option value="EventRegistration">EventRegistration</option>
            <option value="Member">Member</option>
          </select>
        </div>

        <div>
          <label class="ui-label" for="p-event">Event</label>
          <select
            id="p-event"
            v-model="eventFilter"
            :disabled="paymentTypeFilter === 'Member'"
            class="ui-input bg-white"
            title="Filter by event"
          >
            <option value="all">All</option>
            <option v-for="ev in eventOptions" :key="ev.id" :value="String(ev.id)">
              {{ ev.name }}
            </option>
          </select>
        </div>

        <div>
          <label class="ui-label" for="p-mtype">Member Type</label>
          <select id="p-mtype" v-model="memberTypeFilter" class="ui-input bg-white" title="Filter by member type">
            <option value="all">All</option>
            <option value="General Member">General Member</option>
            <option value="Life Member">Life Member</option>
          </select>
        </div>

        <div>
          <label class="ui-label" for="p-method">Payment Method</label>
          <select id="p-method" v-model="paymentFilter" class="ui-input bg-white" title="Filter by payment method">
            <option value="all">All</option>
            <option value="bKash Transfer">bKash Transfer</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cash payment">Cash payment</option>
          </select>
        </div>

        <div>
          <label class="ui-label" for="p-start">Start Date</label>
          <input id="p-start" type="date" v-model="startDate" class="ui-input bg-white" />
        </div>
        <div>
          <label class="ui-label" for="p-end">End Date</label>
          <input id="p-end" type="date" v-model="endDate" class="ui-input bg-white" />
        </div>
      </div>

      <!-- Column controller (প্রিন্টে লুকানো) -->
      <details class="rounded-2xl border border-ink-100 bg-white p-4 print:hidden">
        <summary class="select-none text-sm font-bold text-ink-900">Columns</summary>
        <div class="mt-3 flex flex-wrap gap-2">
          <label
            v-for="col in columnDefs"
            :key="col.key"
            class="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-900 transition-colors hover:border-ink-900"
          >
            <input type="checkbox" v-model="columnState[col.key]" class="accent-brand-600" />
            {{ col.label }}
          </label>
        </div>
      </details>

      <AdminPrintTable>
        <thead>
          <tr>
            <th v-if="columnState.serial" class="text-left">#</th>
            <th v-if="columnState.invoice_no" class="text-left">Invoice No</th>
            <th v-if="columnState.name" class="text-left">Name</th>
            <th v-if="columnState.type" class="text-left">Payment Type</th>
            <th v-if="columnState.amount" class="text-center">Amount</th>
            <th v-if="columnState.method" class="text-left">Method</th>
            <th v-if="columnState.reference" class="text-left">Reference/Trx</th>
            <th v-if="columnState.paid_at" class="text-left">Paid At</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="pending">
            <td :colspan="visibleColCount || 1" class="text-center">Loading...</td>
          </tr>

          <template v-else-if="rows.length > 0 && filteredRows.length > 0">
            <tr v-for="(payment, index) in filteredRows" :key="payment.id">
              <td v-if="columnState.serial">{{ index + 1 }}</td>

              <td v-if="columnState.invoice_no" class="whitespace-nowrap">
                {{ invoiceNo(payment) }}
              </td>

              <td v-if="columnState.name">
                {{ payment.user?.name || "N/A" }}<br />
                {{ payment.user?.phone || "N/A" }}
              </td>

              <td v-if="columnState.type" class="w-36">
                {{ payment.type }}<br />
                <span class="text-xs font-bold text-amber-700">
                  {{
                    payment.type === "Member"
                      ? payment.member_type
                      : payment?.event?.name
                  }}
                </span>
              </td>

              <td v-if="columnState.amount" class="whitespace-nowrap text-right">
                {{ `${payment.amount} ${payment.currency}` || "N/A" }}
              </td>

              <td v-if="columnState.method" class="text-center">
                {{ payment.method || "N/A" }}
              </td>

              <td v-if="columnState.reference" class="w-24 break-all text-center">
                {{ payment.reference || "N/A" }}
              </td>

              <td v-if="columnState.paid_at" class="whitespace-nowrap text-center">
                {{ payment.paid_at || "N/A" }}
              </td>
            </tr>
          </template>

          <tr v-else>
            <td :colspan="visibleColCount || 1" class="text-center">No payments found</td>
          </tr>
        </tbody>
      </AdminPrintTable>
    </AdminPrintSheet>
  </div>
</template>
