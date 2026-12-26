<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

import { storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { usePaymentStore } from "@/stores/payment";

const paymentStore = usePaymentStore();
const { myPayments, loadingMy, errorMy, currentInvoice, loadingInvoice } = storeToRefs(paymentStore);

const showInvoice = ref(false);

// initial fetch (no filters)
await useAsyncData("my-payments", async () => {
  await paymentStore.fetchMyPayments();
  return myPayments.value;
});

// helpers
const fmtAmount = (amt: number | string, cur?: string) => {
  const n = Number(amt || 0);
  const currency = (cur || "BDT").toUpperCase();
  const symbol = currency === "BDT" ? "৳" : currency + " ";
  return `${symbol} ${n.toLocaleString("en-BD", { maximumFractionDigits: 2 })}`;
};

const openInvoice = async (id: number | string) => {
  await paymentStore.fetchInvoice(id);
  showInvoice.value = true;
};

const closeInvoice = () => {
  showInvoice.value = false;
  paymentStore.resetInvoice();
};

const copy = async (txt?: string | null) => {
  if (!txt) return;
  try {
    await navigator.clipboard.writeText(txt);
  } catch {}
};

const totalPaid = computed(() => {
  const sum = (myPayments.value || []).reduce((acc, p: any) => acc + Number(p.amount || 0), 0);
  return fmtAmount(sum, myPayments.value?.[0]?.currency || "BDT");
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="My Payments"
      subtitle="Your payment history and invoices."
      :crumbs="[{ label: 'Dashboard', to: '/dashboard' }, { label: 'My Payments' }]"
    />

    <!-- Top stats -->
    <div class="grid gap-4 md:grid-cols-2">
      <div class="ui-card p-5">
        <div class="text-xs font-bold uppercase tracking-wide text-ink-500">Total Payments</div>
        <div class="mt-1 text-3xl font-extrabold text-ink-900">
          {{ myPayments?.length || 0 }}
        </div>
      </div>
      <div class="ui-card p-5">
        <div class="text-xs font-bold uppercase tracking-wide text-ink-500">Total Amount</div>
        <div class="mt-1 text-3xl font-extrabold text-ink-900">{{ totalPaid }}</div>
      </div>
    </div>

    <UiEmpty v-if="errorMy" tone="error" icon="fa-exclamation-triangle" :message="String(errorMy)" />

    <LoaderCommon v-if="loadingMy" />

    <template v-else-if="myPayments && myPayments.length">
      <!-- =========== Desktop / md+ : TABLE VIEW =========== -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">#</th>
              <th class="px-4 py-3 text-left">Type</th>
              <th class="px-4 py-3 text-left">Details</th>
              <th class="px-4 py-3 text-left">Amount</th>
              <th class="px-4 py-3 text-left">Method</th>
              <th class="px-4 py-3 text-left">Reference</th>
              <th class="whitespace-nowrap px-4 py-3 text-left">Paid At</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(p, idx) in myPayments" :key="p.id" class="border-t border-ink-100 hover:bg-ink-50">
              <td class="px-4 py-3 text-ink-600">{{ idx + 1 }}</td>

              <td class="px-4 py-3">
                <span
                  class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold"
                  :class="p.type === 'EventRegistration' ? 'bg-brand-50 text-brand-700' : 'bg-green-50 text-green-700'"
                >
                  <i class="fas" :class="p.type === 'EventRegistration' ? 'fa-ticket' : 'fa-id-card'"></i>
                  {{ p.type }}
                </span>
                <div class="pt-1 text-center text-sm text-ink-600">
                  <span v-if="p.reg_no">{{ p.reg_no }}</span>
                  <span v-if="p.member_id">MEM-{{ p.member_id }}</span>
                </div>
              </td>

              <td class="px-4 py-3">
                <div v-if="p.type === 'EventRegistration'">
                  <div class="font-semibold text-ink-900">{{ p.event?.name || "Event" }}</div>
                  <div class="text-xs text-ink-500">{{ p.user?.name }} — {{ p.user?.phone }}</div>
                </div>
                <div v-else>
                  <div class="font-semibold text-ink-900">Membership</div>
                  <div class="text-xs text-ink-500">
                    {{ p.member_type || "N/A" }}
                  </div>
                </div>
              </td>

              <td class="whitespace-nowrap px-4 py-3">
                <span class="font-bold text-green-700">
                  {{ fmtAmount(p.amount, p.currency) }}
                </span>
              </td>

              <td class="px-4 py-3">
                <span class="inline-block rounded-md bg-ink-100 px-2 py-1 text-xs font-bold uppercase tracking-wide text-ink-700">
                  {{ p.method || "N/A" }}
                </span>
              </td>

              <td class="px-4 py-3">
                <div class="flex items-center gap-2">
                  <span class="truncate">{{ p.reference || "-" }}</span>
                  <button
                    v-if="p.reference"
                    type="button"
                    class="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-brand-600 hover:text-brand-600"
                    title="Copy"
                    aria-label="Copy reference"
                    @click="copy(p.reference)"
                  >
                    <i class="far fa-copy"></i>
                  </button>
                </div>
              </td>

              <td class="whitespace-nowrap px-4 py-3">
                {{ p.paid_at || "-" }}
              </td>

              <td class="px-4 py-3 text-center">
                <button type="button" class="ui-btn-primary whitespace-nowrap px-4 py-2 text-xs" @click="openInvoice(p.id)">
                  <i class="fas fa-file-invoice"></i> View Invoice
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- =========== Mobile / < md : CARD VIEW =========== -->
      <div class="space-y-3 md:hidden">
        <div v-for="p in myPayments" :key="p.id" class="ui-card p-4">
          <div class="flex items-start justify-between gap-3">
            <span
              class="inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-bold"
              :class="p.type === 'EventRegistration' ? 'bg-brand-50 text-brand-700' : 'bg-green-50 text-green-700'"
            >
              <i class="fas" :class="p.type === 'EventRegistration' ? 'fa-ticket' : 'fa-id-card'"></i>
              {{ p.type }}
            </span>
            <div class="text-right">
              <div class="text-xs text-ink-500">Amount</div>
              <div class="font-extrabold text-green-700">
                {{ fmtAmount(p.amount, p.currency) }}
              </div>
            </div>
          </div>

          <div class="mt-3">
            <div v-if="p.type === 'EventRegistration'">
              <div class="font-semibold text-ink-900">{{ p.event?.name || "Event" }}</div>
              <div class="text-xs text-ink-500">{{ p.user?.name }} — {{ p.user?.phone }}</div>
            </div>
            <div v-else>
              <div class="font-semibold text-ink-900">Membership</div>
              <div class="text-xs text-ink-500">
                {{ p.member_type || "N/A" }}
              </div>
            </div>
          </div>

          <div class="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Method</div>
              <div class="font-semibold uppercase text-ink-900">{{ p.method || "N/A" }}</div>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Paid At</div>
              <div class="font-semibold text-ink-900">{{ p.paid_at || "-" }}</div>
            </div>
          </div>

          <div class="mt-3 flex items-center justify-between gap-2">
            <div class="flex min-w-0 items-center gap-2 text-sm">
              <span class="text-ink-500">Ref:</span>
              <span class="max-w-[160px] truncate">{{ p.reference || "-" }}</span>
              <button
                v-if="p.reference"
                type="button"
                class="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-brand-600 hover:text-brand-600"
                title="Copy"
                aria-label="Copy reference"
                @click="copy(p.reference)"
              >
                <i class="far fa-copy"></i>
              </button>
            </div>
          </div>
          <div class="mt-3 flex justify-center border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-primary" @click="openInvoice(p.id)">
              <i class="fas fa-file-invoice"></i> Save Invoice
            </button>
          </div>
        </div>
      </div>
    </template>

    <UiEmpty v-else icon="fa-money-bill-wave" message="No payments found" />

    <!-- Invoice Modal Component -->
    <MyPaymentInvoiceModal
      v-model:open="showInvoice"
      :invoice="currentInvoice"
      :loading="loadingInvoice"
      @close="closeInvoice"
    />
  </div>
</template>
