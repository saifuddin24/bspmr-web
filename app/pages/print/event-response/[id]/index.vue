<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

import { computed, onMounted, ref, watch } from "vue";

/* ==== Stores & Route ==== */
const registrationStore = useEventRegistrationStore();
const eventStore = useEventStore();
const categoryStore = useRegistrationCategoryStore();
const route = useRoute();
const eventId = Number(route.params.id);

/* ==== Registrations ==== */
const {
  data: registrations,
  pending,
  error,
} = await useAsyncData("registrations", async () => {
  const result = await registrationStore.fetchRegistrations(eventId);
  return result ?? [];
});
const rows = computed(() =>
  Array.isArray(registrations.value) ? registrations.value : []
);

/* ==== Event info ==== */
const {
  data: eventData,
  pending: eventPending,
  error: eventError,
} = await useAsyncData(`event:${eventId}`, () =>
  eventStore.fetchEvent(eventId)
);
const ev = computed<any>(() => eventData.value || eventStore.event || {});

/* ==== Categories ==== */
const {
  data: categoriesData,
  pending: catsPending,
  error: catsError,
} = await useAsyncData(`event:${eventId}:categories`, () =>
  categoryStore.fetchRegistrationCategories(eventId)
);
const categories = computed<any[]>(() =>
  Array.isArray(categoriesData.value)
    ? categoriesData.value
    : categoryStore.categories || []
);

/* ==== Filters ==== */
const statusFilter = ref<"all" | "pending" | "approved" | "rejected">("all");
// Payment method নাম ফিল্টারের জন্য string
const paymentFilter = ref<string>("all");
const categoryFilter = ref<string>("all"); // 'all' | 'uncategorized' | '<id>'
const instituteFilter = ref<number | null>(null);
const membersOnlyFilter = ref<boolean>(false);

/* ==== Counts ==== */
const statusCounts = computed(() => {
  const c = { pending: 0, approved: 0, rejected: 0 };
  for (const r of rows.value) {
    const s = String(r?.status || "").toLowerCase() as
      | "pending"
      | "approved"
      | "rejected";
    if (s in c) c[s]++;
  }
  return c;
});

type CatCountMap = Record<string, number> & { __uncategorized?: number };
const categoryCountMap = computed<CatCountMap>(() => {
  const m: CatCountMap = {};
  let unc = 0;
  for (const r of rows.value as any[]) {
    const id = r?.registration_category?.id;
    if (id == null) unc++;
    else {
      const k = String(id);
      m[k] = (m[k] || 0) + 1;
    }
  }
  if (unc) m.__uncategorized = unc;
  return m;
});

/* ==== Final filtered rows ==== */
const filteredRows = computed(() => {
  return rows.value.filter((r: any) => {
    const stat = String(r?.status || "").toLowerCase();
    const catId = r?.registration_category?.id;
    const paymentMethod = r?.payment_info?.method;

    const statusOk =
      statusFilter.value === "all" ? true : stat === statusFilter.value;

    const catSel = categoryFilter.value;
    const categoryOk =
      catSel === "all"
        ? true
        : catSel === "uncategorized"
        ? catId == null
        : String(catId ?? "") === catSel;

    const pmSel = paymentFilter.value;
    const paymentMethodOk =
      pmSel === "all" ? true : String(paymentMethod ?? "") === pmSel;

    const instituteOk = !instituteFilter.value
      ? true
      : r?.institute?.id === instituteFilter.value;

    const membersOnlyOk = !membersOnlyFilter.value || r?.user?.member;

    return (
      statusOk &&
      categoryOk &&
      paymentMethodOk &&
      instituteOk &&
      membersOnlyOk
    );
  });
});

/* ==== Helpers ==== */
function fmtDate(d?: string | Date | null) {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}
function eventDateRange(e: any) {
  const start = e?.started_date || e?.start_date || e?.start_at;
  const end = e?.ended_date || e?.end_date || e?.end_at;
  if (start && end) return `${fmtDate(start)} – ${fmtDate(end)}`;
  if (start && e?.duration) {
    const s = new Date(start);
    const endCalc = new Date(s);
    endCalc.setDate(s.getDate() + Number(e.duration) - 1);
    const days = Number(e.duration);
    return `${fmtDate(s)} – ${fmtDate(endCalc)} (${days} day${
      days > 1 ? "s" : ""
    })`;
  }
  return fmtDate(start);
}
const invoiceNo = (p: any) => `INV-${String(p.id).padStart(6, "0")}`;

/* ==== Column Controller ==== */
type ColKey =
  | "reg_no"
  | "phone_email"
  | "category"
  | "payment"
  | "fee"
  | "invoice"
  | "registered_at"
  | "status";

const colDefs: { key: ColKey; label: string }[] = [
  { key: "reg_no", label: "Reg No" },
  { key: "phone_email", label: "Phone & Email" },
  { key: "category", label: "Category" },
  { key: "payment", label: "Payment Info" },
  { key: "fee", label: "Fee" },
  { key: "invoice", label: "Invoice" },
  { key: "registered_at", label: "Registered At" },
  { key: "status", label: "Status" },
];

const defaultVisibleCols: Record<ColKey, boolean> = {
  reg_no: true,
  phone_email: true,
  category: true,
  payment: true,
  fee: true,
  invoice: true,
  registered_at: true,
  status: true,
};
const visibleCols = ref<Record<ColKey, boolean>>({ ...defaultVisibleCols });

const LS_KEY = `event:${eventId}:reg_cols`;

onMounted(() => {
  if (import.meta.client) {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try {
        const saved = JSON.parse(raw);
        visibleCols.value = { ...defaultVisibleCols, ...saved };
      } catch {}
    }
  }
});

watch(
  visibleCols,
  (val) => {
    if (import.meta.client) {
      localStorage.setItem(LS_KEY, JSON.stringify(val));
    }
  },
  { deep: true }
);

const selectAllCols = () => {
  for (const k in visibleCols.value) visibleCols.value[k as ColKey] = true;
};
const selectNoneCols = () => {
  for (const k in visibleCols.value) visibleCols.value[k as ColKey] = false;
};
const resetCols = () => {
  visibleCols.value = { ...defaultVisibleCols };
};

// index (#) + name সর্বদা থাকে => 2
const visibleColspan = computed(
  () => 2 + Object.values(visibleCols.value).filter(Boolean).length
);
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6 print:m-0 print:max-w-none print:space-y-2 print:p-0">
    <UiPanelHead
      title="Event Registrations"
      subtitle="Filter, choose columns and print the registration list."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Report & Printing', to: '/print' },
        { label: 'Events', to: '/print/event-response' },
        { label: ev?.name || 'Registrations' },
      ]"
    >
      <BackButton />
      <PrintButton />
    </UiPanelHead>

    <!-- Print header -->
    <div class="mb-2 hidden print:block">
      <h1 class="text-base font-semibold">Event Registrations</h1>
    </div>

    <!-- Event Info -->
    <div class="ui-card p-4 text-sm md:p-6 print:rounded-md print:border-black print:p-2 print:text-xs">
      <div v-if="eventPending" class="text-center">Loading event info…</div>
      <div v-else-if="eventError" class="text-center text-red-600">
        Failed to load event info.
      </div>
      <template v-else>
        <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 class="text-lg font-extrabold text-ink-900 print:text-base print:font-semibold">
            {{ ev?.name || "—" }}
          </h2>
          <span class="text-xs text-ink-600 print:text-[10px]">
            Report date: {{ new Date().toLocaleDateString("en-GB") }}
          </span>
        </div>
        <div class="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <span class="font-semibold">Date:</span> {{ eventDateRange(ev) }}
          </div>
          <div v-if="ev?.location">
            <span class="font-semibold">Location:</span> {{ ev.location }}
          </div>
          <div v-if="ev?.capacity">
            <span class="font-semibold">Seat Limit:</span> {{ ev.capacity }}
          </div>
          <div v-if="ev?.published_at">
            <span class="font-semibold">Published:</span>
            {{ fmtDate(ev.published_at) }}
          </div>
        </div>
      </template>
    </div>

    <!-- Filters -->
    <div class="ui-card grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4 print:hidden">
      <div>
        <label class="ui-label" for="f-category">Category</label>
        <select
          id="f-category"
          v-model="categoryFilter"
          class="ui-input"
          :disabled="catsPending"
          title="Filter by category"
        >
          <option value="all">All ({{ rows.length }})</option>
          <option
            v-for="cat in categories"
            :key="cat.id"
            :value="String(cat.id)"
          >
            {{ cat.name }}
            ({{ categoryCountMap[String(cat.id)] || 0 }})
          </option>
          <option v-if="categoryCountMap.__uncategorized" value="uncategorized">
            Uncategorized ({{ categoryCountMap.__uncategorized }})
          </option>
        </select>
      </div>

      <div>
        <label class="ui-label" for="f-status">Status</label>
        <select
          id="f-status"
          v-model="statusFilter"
          class="ui-input"
          title="Filter by status"
        >
          <option value="all">All ({{ rows.length }})</option>
          <option value="pending">Pending ({{ statusCounts.pending }})</option>
          <option value="approved">
            Approved ({{ statusCounts.approved }})
          </option>
          <option value="rejected">
            Rejected ({{ statusCounts.rejected }})
          </option>
        </select>
      </div>

      <div>
        <label class="ui-label" for="f-payment">Payment By</label>
        <select
          id="f-payment"
          v-model="paymentFilter"
          class="ui-input"
          title="Filter by payment method"
        >
          <option value="all">All</option>
          <option value="bKash Transfer">bKash Transfer</option>
          <option value="Bank Transfer">Bank Transfer</option>
          <option value="Cash payment">Cash payment</option>
        </select>
      </div>

      <div>
        <span class="ui-label">Institutes</span>
        <AdminPrintInstituteFilter v-model="instituteFilter" :clearable="true" />
      </div>

      <label class="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink-900">
        <input type="checkbox" v-model="membersOnlyFilter" class="size-4 accent-brand-600" />
        <span class="whitespace-nowrap">Members Only</span>
      </label>
    </div>

    <!-- Column controller -->
    <div class="ui-card flex flex-col gap-3 p-4 print:hidden lg:flex-row lg:items-center lg:justify-between">
      <div class="flex flex-wrap items-center gap-2">
        <span class="mr-1 text-xs font-bold uppercase tracking-wide text-ink-600">Show/Hide Columns</span>
        <label
          v-for="col in colDefs"
          :key="col.key"
          class="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-900 transition-colors hover:border-ink-900"
        >
          <input type="checkbox" v-model="visibleCols[col.key]" class="accent-brand-600" />
          {{ col.label }}
        </label>
      </div>
      <div class="flex gap-2">
        <button type="button" class="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900" @click="selectAllCols">All</button>
        <button type="button" class="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900" @click="selectNoneCols">None</button>
        <button type="button" class="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900" @click="resetCols">Reset</button>
      </div>
    </div>

    <!-- Table -->
    <div class="ui-card p-3 md:p-4 print:rounded-none print:border-0 print:p-0">
      <AdminPrintTable compact>
        <thead>
          <tr class="avoid-break">
            <th class="text-left">#</th>
            <th v-if="visibleCols.reg_no" class="text-left">Reg No</th>
            <th class="text-left">Name</th>
            <th v-if="visibleCols.phone_email" class="text-left">Phone & Email</th>
            <th v-if="visibleCols.category" class="text-left">Category</th>
            <th v-if="visibleCols.payment" class="text-left">Payment Info</th>
            <th v-if="visibleCols.fee" class="text-left">Fee</th>
            <th v-if="visibleCols.invoice" class="text-left">Invoice</th>
            <th v-if="visibleCols.registered_at" class="whitespace-nowrap text-left">Registered At</th>
            <th v-if="visibleCols.status" class="whitespace-nowrap text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          <!-- Loading -->
          <tr v-if="pending" class="avoid-break">
            <td :colspan="visibleColspan" class="text-center">Loading...</td>
          </tr>

          <!-- Error -->
          <tr v-else-if="error" class="avoid-break">
            <td :colspan="visibleColspan" class="text-center text-red-600">
              Failed to load registrations.
            </td>
          </tr>

          <!-- Empty (after filters) -->
          <tr v-else-if="filteredRows.length === 0" class="avoid-break">
            <td :colspan="visibleColspan" class="text-center">
              No registrations found
            </td>
          </tr>

          <!-- Data rows -->
          <template v-else>
            <tr
              v-for="(reg, index) in filteredRows"
              :key="reg.id ?? index"
              class="avoid-break"
            >
              <td>{{ index + 1 }}</td>

              <td v-if="visibleCols.reg_no" class="whitespace-nowrap">
                {{ reg.reg_no || "N/A" }}
              </td>

              <!-- Name -->
              <td>
                <div class="min-w-44">
                  <NuxtLink
                    :to="`/print/event-response/${ev.id}/${reg.id}`"
                    class="font-semibold text-brand-700 hover:underline print:text-black print:no-underline"
                  >
                    {{ reg.name }}
                  </NuxtLink>
                  <p class="text-xs font-bold">{{ reg?.designation || "N/A" }}</p>
                  <p class="text-xs">{{ reg?.institute?.name || "N/A" }}</p>
                  <p class="text-xs font-semibold">
                    <span v-if="reg?.user?.member" class="text-green-700">
                      {{ reg?.user?.member?.member_type }}
                    </span>
                    <span v-else class="text-ink-500">Non-member</span>
                  </p>
                </div>
              </td>

              <td v-if="visibleCols.phone_email" class="whitespace-nowrap">
                <p>
                  <a :href="`tel:${reg?.phone}`" class="text-brand-700 hover:underline print:text-black print:no-underline">{{ reg?.phone }}</a>
                </p>
                <p>
                  <a :href="`mailto:${reg?.email}`" class="text-brand-700 hover:underline print:text-black print:no-underline">{{ reg?.email }}</a>
                </p>
              </td>

              <td v-if="visibleCols.category">
                {{ reg.registration_category?.name || "N/A" }}
              </td>

              <td v-if="visibleCols.payment" class="whitespace-nowrap text-xs">
                <div v-if="reg?.payment_info">
                  <p>Method: {{ reg?.payment_info?.method }}</p>
                  <p>
                    Date:
                    {{
                      new Date(reg?.payment_info?.paid_at).toLocaleDateString(
                        "en-GB"
                      )
                    }}
                  </p>
                  <p>{{ reg?.payment_info?.reference }}</p>
                </div>
                <div v-else>Not Found</div>
              </td>

              <td v-if="visibleCols.fee" class="whitespace-nowrap">
                {{ reg.registration_fee }} {{ reg.registration_currency }}
              </td>

              <td v-if="visibleCols.invoice" class="whitespace-nowrap">
                {{ reg?.payment?.id ? invoiceNo(reg?.payment) : "N/A" }}
              </td>

              <td v-if="visibleCols.registered_at" class="whitespace-nowrap">
                {{ new Date(reg.created_at).toLocaleDateString("en-GB") }}
              </td>

              <td v-if="visibleCols.status" class="whitespace-nowrap">
                <AdminPrintStatus :value="reg.status" />
              </td>
            </tr>
          </template>
        </tbody>
      </AdminPrintTable>
    </div>

    <div class="text-sm text-ink-600 print:hidden">
      Is there any problem?
      <NuxtLink :to="`/event-list/${ev.id}/response`" class="font-bold text-brand-700 hover:underline">
        Back to Management Page
      </NuxtLink>
    </div>
  </div>
</template>

<style>
@media print {
  .avoid-break {
    page-break-inside: avoid;
    break-inside: avoid;
  }
}
</style>
