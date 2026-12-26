<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const conference = inject<Ref<any>>("conference")!;
const reloadConference = inject<() => Promise<void>>("reloadConference")!;
const route = useRoute();
const router = useRouter();
const config = useRuntimeConfig();
const { api, base, errorMessage, fieldErrors, formatDateTime, money } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const url = computed(() => `${base}/conferences/${conference.value.id}/registrations/${route.params.regId}`);
const registration = ref<any>(null);
const form = ref<any>(null);
const errors = ref<Record<string, string[]>>({});
const saving = ref(false);

const publicLink = computed(() => {
  const site = (config.public as any).conferenceUrl || "https://conference.bspmr.org";
  return registration.value ? `${site}/registration/${registration.value.access_token}` : "";
});

async function load() {
  try {
    const { data } = await api.get(url.value);
    registration.value = data;
    form.value = {
      name: data.name,
      bmdc_no: data.bmdc_no,
      designation: data.designation,
      institution: data.institution,
      phone: data.phone,
      email: data.email,
      status: data.status,
      admin_note: data.admin_note,
    };
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}
onMounted(load);

async function save() {
  saving.value = true;
  errors.value = {};
  try {
    await api.put(url.value, form.value);
    toast.success("Saved");
    await load();
  } catch (error) {
    errors.value = fieldErrors(error);
    $swal.fire("Could not save", errorMessage(error), "error");
  } finally {
    saving.value = false;
  }
}

async function recordPayment() {
  const r = registration.value;
  const { value, isConfirmed } = await $swal.fire({
    title: "Record manual payment",
    html: `
      <label class="ui-label text-left">Amount (${r.currency})</label>
      <input id="mp-amount" type="number" class="ui-input mb-2" value="${r.fee}">
      <label class="ui-label mt-2 text-left">Method</label>
      <select id="mp-method" class="ui-input mb-2">
        <option value="cash">Cash</option><option value="bank">Bank</option>
        <option value="bkash">bKash</option><option value="nagad">Nagad</option>
      </select>
      <input id="mp-note" class="ui-input mb-2" placeholder="Note / reference">`,
    showCancelButton: true,
    confirmButtonText: "Mark as paid",
    preConfirm: () => {
      const v = (id: string) => (document.getElementById(id) as HTMLInputElement).value;
      return { amount: v("mp-amount"), method: v("mp-method"), note: v("mp-note") };
    },
  });
  if (!isConfirmed) return;
  try {
    await api.post(`${url.value}/payments`, value);
    toast.success("Payment recorded, SMS sent");
    await load();
    reloadConference();
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}

async function remove() {
  const result = await $swal.fire({ title: "Delete this registration?", icon: "warning", showCancelButton: true, confirmButtonText: "Delete" });
  if (!result.isConfirmed) return;
  try {
    await api.delete(url.value);
    router.push(`/conference-admin/${conference.value.id}/registrations`);
  } catch (error) {
    $swal.fire("Could not delete", errorMessage(error), "error");
  }
}

async function copyLink() {
  await navigator.clipboard.writeText(publicLink.value);
  toast.success("Link copied");
}
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead :title="registration?.reg_no || 'Registration'" subtitle="Registration details">
      <template v-if="registration && form">
        <button type="button" class="ui-btn-outline" @click="copyLink"><i class="far fa-link"></i> Copy public link</button>
        <button v-if="registration.status !== 'paid'" type="button" class="ui-btn-primary" @click="recordPayment"><i class="far fa-money-bill"></i> Record payment</button>
      </template>
    </ConfAdminHead>

    <template v-if="registration && form">
      <div class="flex flex-wrap items-center gap-3">
        <NuxtLink :to="`/conference-admin/${conference.id}/registrations`" class="ui-btn-outline !py-2"><i class="far fa-arrow-left"></i> All registrations</NuxtLink>
        <span
          class="rounded-full px-3 py-1 text-xs font-bold capitalize"
          :class="registration.status === 'paid' ? 'bg-green-50 text-green-700' : registration.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-ink-100 text-ink-600'"
        >
          {{ registration.status }}
        </span>
      </div>

      <div class="grid gap-6 lg:grid-cols-3">
        <form class="ui-card space-y-5 p-5 md:p-8 lg:col-span-2" @submit.prevent="save">
          <div class="grid gap-4 md:grid-cols-2">
            <ConfAdminField label="Name" required :errors="errors.name"><input v-model="form.name" class="ui-input" /></ConfAdminField>
            <ConfAdminField label="BMDC no" required :errors="errors.bmdc_no"><input v-model="form.bmdc_no" class="ui-input" /></ConfAdminField>
            <ConfAdminField label="Designation" :errors="errors.designation"><input v-model="form.designation" class="ui-input" /></ConfAdminField>
            <ConfAdminField label="Institution" :errors="errors.institution"><input v-model="form.institution" class="ui-input" /></ConfAdminField>
            <ConfAdminField label="Mobile" required :errors="errors.phone"><input v-model="form.phone" class="ui-input" /></ConfAdminField>
            <ConfAdminField label="Email" required :errors="errors.email"><input v-model="form.email" class="ui-input" /></ConfAdminField>
            <ConfAdminField label="Status" :errors="errors.status">
              <select v-model="form.status" class="ui-input">
                <option value="pending">Pending</option>
                <option value="paid" :disabled="registration.status !== 'paid'">Paid</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </ConfAdminField>
            <ConfAdminField label="Admin note" class="md:col-span-2"><textarea v-model="form.admin_note" rows="2" class="ui-input"></textarea></ConfAdminField>
          </div>
          <div class="flex items-center justify-between border-t border-ink-100 pt-5">
            <button
              v-if="registration.status !== 'paid'"
              type="button"
              class="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white"
              @click="remove"
            >
              <i class="far fa-trash"></i> Delete
            </button>
            <span v-else></span>
            <button type="submit" class="ui-btn-primary" :disabled="saving">Save</button>
          </div>
        </form>

        <div class="space-y-6">
          <div class="ui-card space-y-1.5 p-5 text-sm text-ink-700">
            <p><b class="text-ink-900">Category:</b> {{ registration.category?.name }}</p>
            <p><b class="text-ink-900">Fee:</b> {{ money(registration.fee, registration.currency) }} ({{ registration.fee_type }})</p>
            <p><b class="text-ink-900">Member verified:</b> {{ registration.member_id ? "Yes" : "—" }}</p>
            <p><b class="text-ink-900">Registered:</b> {{ formatDateTime(registration.created_at) }}</p>
            <p><b class="text-ink-900">Paid:</b> {{ formatDateTime(registration.paid_at) }}</p>
            <p><b class="text-ink-900">Certificate:</b> {{ registration.certificate?.code || "Not issued" }}</p>
          </div>
          <div class="ui-card p-5 text-sm">
            <h3 class="mb-2 font-extrabold text-ink-900">Payments</h3>
            <p v-if="!registration.payments.length" class="text-ink-500">No payment attempt yet.</p>
            <div v-for="p in registration.payments" :key="p.id" class="border-b border-ink-100 py-2 last:border-0">
              <div class="flex justify-between gap-2">
                <span class="font-bold text-ink-900">{{ money(p.amount, p.currency) }}</span>
                <span class="font-semibold capitalize" :class="p.status === 'paid' ? 'text-green-700' : 'text-ink-500'">{{ p.status }}</span>
              </div>
              <p class="text-xs text-ink-600">{{ p.method }}{{ p.card_type ? ` · ${p.card_type}` : "" }} · {{ formatDateTime(p.paid_at || p.created_at) }}</p>
              <p class="break-all font-mono text-xs text-ink-400">{{ p.tran_id }}</p>
              <p v-if="p.note" class="text-xs text-ink-700">{{ p.note }}</p>
            </div>
          </div>
        </div>
      </div>
    </template>
    <LoaderCommon v-else />
  </div>
</template>
