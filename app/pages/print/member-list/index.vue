<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const memberStore = useMemberStore();
const { members, loading } = storeToRefs(memberStore);
const memberTypeFilter = ref<"all" | "General Member" | "Life Member">("all");
const statusFilter = ref<"all" | "Pending" | "Active" | "Inactive">("all");

await useAsyncData("members", async () => {
  const result = await memberStore.fetchMembers();
  return result ?? [];
});
const rows = computed(() =>
  Array.isArray(memberStore.members) ? memberStore.members : []
);

const filteredRows = computed(() => {
  return rows.value.filter((r) => {
    const memberTypeSel = memberTypeFilter.value;
    const statusSel = statusFilter.value;

    // Member Type (apply only to Member rows)
    const memberTypeOk =
      memberTypeSel === "all"
        ? true
        : String(r.member_type ?? "") === memberTypeSel;

    const statusOk =
      statusSel === "all" ? true : String(r.status ?? "") === statusSel;

    return memberTypeOk && statusOk;
  });
});

// ✅ Column toggle system
const availableColumns = [
  { key: "index", label: "#" },
  { key: "photo", label: "Photo" },
  { key: "name", label: "Name" },
  { key: "member_type", label: "Member Type" },
  { key: "lm_no", label: "LM no." },
  { key: "bmdc_reg_no", label: "BMDC No" },
  { key: "phone", label: "Phone" },
  { key: "email", label: "Email" },
  { key: "education_info", label: "Edu Info" },
  { key: "status", label: "Status" },
];

const selectedColumns = ref<string[]>(availableColumns.map((c) => c.key));
type EducationItem = {
  year?: number | string;
  degree?: string;
  institute?: string;
};

const eduArr = (val: unknown): EducationItem[] => {
  if (!val) return [];
  if (Array.isArray(val)) return val as EducationItem[];
  if (typeof val === "string") {
    try {
      const j = JSON.parse(val);
      return Array.isArray(j) ? (j as EducationItem[]) : [];
    } catch {
      return [];
    }
  }
  return [];
};

// ✅ Excel download
const downloadingExcel = ref(false);

const downloadExcel = async () => {
  if (downloadingExcel.value) return;
  downloadingExcel.value = true;

  try {
    const params: Record<string, any> = {};

    // backend এ status/type query নিচ্ছে
    if (statusFilter.value !== "all") params.status = statusFilter.value;
    if (memberTypeFilter.value !== "all") params.type = memberTypeFilter.value;

    // selected columns -> backend export() এ columns query
    if (selectedColumns.value?.length) {
      params.columns = selectedColumns.value.join(",");
    }

    await memberStore.exportMembersExcel(params);
  } finally {
    downloadingExcel.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="Member List"
      subtitle="Filter, choose columns, then print or export to Excel."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Report & Printing', to: '/print' },
        { label: 'Member List' },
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
        <h2 class="text-xl font-extrabold text-ink-900 print:font-bold">BSPMR Member List</h2>
      </div>

      <!-- Filters + column picker: প্রিন্টে লুকানো -->
      <div class="grid gap-4 rounded-2xl border border-ink-100 bg-ink-50 p-4 sm:grid-cols-2 lg:max-w-xl print:hidden">
        <div>
          <label class="ui-label" for="m-type">Member Type</label>
          <select id="m-type" v-model="memberTypeFilter" class="ui-input bg-white" title="Filter by member type">
            <option value="all">All</option>
            <option value="General Member">General Member</option>
            <option value="Life Member">Life Member</option>
          </select>
        </div>
        <div>
          <label class="ui-label" for="m-status">Status</label>
          <select id="m-status" v-model="statusFilter" class="ui-input bg-white" title="Filter by status">
            <option value="all">All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2 print:hidden">
        <span class="mr-1 text-xs font-bold uppercase tracking-wide text-ink-600">Select Columns</span>
        <label
          v-for="col in availableColumns"
          :key="col.key"
          class="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-900 transition-colors hover:border-ink-900"
        >
          <input type="checkbox" v-model="selectedColumns" :value="col.key" class="accent-brand-600" />
          {{ col.label }}
        </label>
      </div>

      <AdminPrintTable>
        <thead>
          <tr>
            <th v-if="selectedColumns.includes('index')" class="text-left">#</th>
            <th v-if="selectedColumns.includes('photo')" class="text-left">Photo</th>
            <th v-if="selectedColumns.includes('name')" class="text-left">Name</th>
            <th v-if="selectedColumns.includes('member_type')" class="text-left">Member Type</th>
            <th v-if="selectedColumns.includes('lm_no')" class="text-left">LM no.</th>
            <th v-if="selectedColumns.includes('bmdc_reg_no')" class="text-left">BMDC No</th>
            <th v-if="selectedColumns.includes('phone')" class="text-left">Phone</th>
            <th v-if="selectedColumns.includes('email')" class="text-left">Email</th>
            <th v-if="selectedColumns.includes('education_info')" class="text-left">Edu Info</th>
            <th v-if="selectedColumns.includes('status')" class="text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td :colspan="selectedColumns.length || 1" class="text-center">Loading...</td>
          </tr>
          <template v-else-if="members.length > 0 && filteredRows.length > 0">
            <tr v-for="(member, index) in filteredRows" :key="member.id">
              <td v-if="selectedColumns.includes('index')">{{ index + 1 }}</td>
              <td v-if="selectedColumns.includes('photo')">
                <div class="h-16 w-14 shrink-0">
                  <img
                    v-if="member.user?.photo"
                    :src="member.user?.photo"
                    alt="Member Photo"
                    class="size-full rounded border border-ink-200 object-cover"
                  />
                  <div
                    v-else
                    class="flex size-full items-center justify-center rounded border border-ink-200 bg-ink-100 text-center text-xs text-ink-400"
                  >
                    No Photo
                  </div>
                </div>
              </td>
              <td v-if="selectedColumns.includes('name')">
                <NuxtLink
                  :to="`/print/member-list/${member.id}`"
                  class="font-semibold text-brand-700 hover:underline print:text-black print:no-underline"
                >
                  {{ member.user?.name || "N/A" }}
                </NuxtLink>
                <p class="text-xs font-bold">
                  {{ member.user?.designation || "N/A" }}
                </p>
                <p class="text-xs">
                  {{ member.user?.institute?.name || "N/A" }}
                </p>
              </td>
              <td v-if="selectedColumns.includes('member_type')">{{ member.member_type }}</td>
              <td v-if="selectedColumns.includes('lm_no')">{{ member.lm_no || "N/A" }}</td>
              <td v-if="selectedColumns.includes('bmdc_reg_no')">{{ member.bmdc_reg_no || "N/A" }}</td>
              <td v-if="selectedColumns.includes('phone')" class="whitespace-nowrap">{{ member.user?.phone || "N/A" }}</td>
              <td v-if="selectedColumns.includes('email')">{{ member.user?.email || "N/A" }}</td>
              <td v-if="selectedColumns.includes('education_info')" class="align-top">
                <template v-if="eduArr(member.education_info).length">
                  <div
                    v-for="(e, i) in eduArr(member.education_info)"
                    :key="i"
                    class="leading-tight"
                  >
                    <p>
                      <b v-if="e.degree">{{ e.degree }}</b>
                      <b v-if="e.year"> — {{ e.year }}</b>
                    </p>
                    <p v-if="e.institute" class="text-xs">{{ e.institute }}</p>
                    <hr
                      v-if="i < eduArr(member.education_info).length - 1"
                      class="my-0.5 border-ink-200 print:border-black"
                    />
                  </div>
                </template>

                <span v-if="eduArr(member.education_info).length === 0">N/A</span>
              </td>
              <td v-if="selectedColumns.includes('status')">
                <AdminPrintStatus :value="member.status" />
              </td>
            </tr>
          </template>
          <tr v-else>
            <td :colspan="selectedColumns.length || 1" class="text-center">No members found</td>
          </tr>
        </tbody>
      </AdminPrintTable>
    </AdminPrintSheet>
  </div>
</template>
