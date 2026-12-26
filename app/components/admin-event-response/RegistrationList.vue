<script setup lang="ts">
// লজিক আগের event/registration/list.vue-র মতোই (ফিল্টার, query-string, certificate issue, verify/delete); শুধু ডিজাইন নতুন
import { storeToRefs } from "pinia";

const props = defineProps<{
  eventId: number | string;
}>();

const registrationStore = useEventRegistrationStore();
const registrationCategoryStore = useRegistrationCategoryStore();
const certificateStore = useCertificateStore();

const paymentModal = reactive<{
  eventId: string | number | "";
  regId: string | number | "";
  open: boolean;
  registration: any | null;
}>({
  eventId: "",
  regId: "",
  open: false,
  registration: null,
});

const deleteModal = reactive<{
  eventId: string | number | "";
  regId: string | number | "";
  open: boolean;
}>({
  eventId: "",
  regId: "",
  open: false,
});

const route = useRoute();
const router = useRouter();

const search = ref<string>(route.query.search?.toString() || "");
const searchStatus = ref<string>(route.query.status?.toString() || "");
const searchCategory = ref<string>(route.query.category?.toString() || "");
const searchInstituteId = ref<string>(route.query.institute_id?.toString() || "");
const membersOnly = ref<string>(route.query.members_only?.toString() || "");

// InstituteInput-এর modelValue Number; string ref সরাসরি দিলে Vue prop warn করে, তাই wrapper
const instituteModel = computed<number | null>({
  get: () => (searchInstituteId.value ? Number(searchInstituteId.value) : null),
  set: (v) => {
    searchInstituteId.value = v == null ? "" : String(v);
  },
});

const { data } = await useAsyncData(
  "admin-event-registrations",
  async () => {
    const result = await registrationStore.fetchRegistrations(props.eventId, {
      search: search.value,
      status: searchStatus.value,
      category: searchCategory.value,
      institute_id: searchInstituteId.value,
      members_only: membersOnly.value,
    });
    return result ?? [];
  },
  { watch: [search, searchStatus, searchCategory, searchInstituteId, membersOnly] }
);

async function handleRegistrationDeleteSuccess() {
  const result = await registrationStore.fetchRegistrations(props.eventId);
  return result ?? [];
}

const { registrations, loading } = storeToRefs(registrationStore);
const { categories } = storeToRefs(registrationCategoryStore);

const onSearchInput = async (val: string) => {
  const query = { ...route.query, search: val || undefined };
  router.replace({ path: route.path, query });
  await registrationStore.fetchRegistrations(props.eventId, {
    search: search.value,
    status: searchStatus.value,
    category: searchCategory.value,
  });
};

const onStatusChange = async () => {
  const query = { ...route.query, status: searchStatus.value || undefined };
  router.replace({ path: route.path, query });
  await registrationStore.fetchRegistrations(props.eventId, {
    search: search.value,
    status: searchStatus.value,
    category: searchCategory.value,
  });
};

const onCategoryChange = async () => {
  const query = { ...route.query, category: searchCategory.value || undefined };
  router.replace({ path: route.path, query });
  await registrationStore.fetchRegistrations(props.eventId, {
    search: search.value,
    status: searchStatus.value,
    category: searchCategory.value,
  });
};

async function handleVerifyPayment(eventId: any, regId: any) {
  paymentModal.registration = null;
  paymentModal.eventId = eventId;
  paymentModal.regId = regId;
  paymentModal.open = true;

  const res = await registrationStore.getRegistration(eventId, regId);
  paymentModal.registration = res?.data?.registration ?? null;
}

async function handleDelete(eventId: any, regId: any) {
  deleteModal.eventId = eventId;
  deleteModal.regId = regId;
  deleteModal.open = true;
}

onMounted(async () => {
  await registrationCategoryStore.fetchRegistrationCategories(props.eventId);
});

// ---- Certificate issue ----
const selectedIds = ref<number[]>([]);
const forceRegen = ref(false);

const allSelected = computed(
  () =>
    registrations.value?.length > 0 &&
    selectedIds.value.length === registrations.value.length
);

const toggleAll = (e: Event) => {
  const checked = (e.target as HTMLInputElement).checked;
  selectedIds.value = checked ? registrations.value.map((r: any) => r.id) : [];
};

const onIssue = async () => {
  try {
    const payload =
      selectedIds.value.length > 0
        ? {
            registration_ids: selectedIds.value,
            force_regenerate: forceRegen.value,
          }
        : { force_regenerate: forceRegen.value };

    await certificateStore.issueCertificates(props.eventId, payload);

    // রিফ্রেশ লিস্ট (ইস্যুর পর)
    await registrationStore.fetchRegistrations(props.eventId, {
      search: search.value,
      status: searchStatus.value,
      category: searchCategory.value,
    });

    selectedIds.value = [];
  } catch (e) {
    console.error(e);
  }
};

const openCertificate = (code?: string) => {
  if (!code) return;
  router.push(`/certificates/${code}`); // একই ট্যাবে ন্যাভিগেট
};

const statusClass = (status: string) => ({
  "bg-amber-50 text-amber-700": status === "pending",
  "bg-green-50 text-green-700": status === "approved",
  "bg-red-50 text-red-700": status === "rejected",
  "bg-ink-100 text-ink-700": !["pending", "approved", "rejected"].includes(status),
});

const memberTypeClass = (type?: string) =>
  type === "Life Member" ? "bg-green-50 text-green-700" : "bg-ink-100 text-ink-700";
</script>

<template>
  <div class="space-y-5">
    <!-- Filters -->
    <div class="ui-card grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
      <div class="sm:col-span-2 lg:col-span-4">
        <label class="ui-label">Search</label>
        <UiSearch
          v-model="search"
          :min-length="3"
          placeholder="Search by name, phone"
          @search="onSearchInput"
        />
      </div>

      <div class="lg:col-span-2">
        <label class="ui-label" for="reg-status">Status</label>
        <select id="reg-status" v-model="searchStatus" class="ui-input" @change="onStatusChange">
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div class="lg:col-span-3">
        <label class="ui-label" for="reg-category">Category</label>
        <select id="reg-category" v-model="searchCategory" class="ui-input" @change="onCategoryChange">
          <option value="">All Category</option>
          <option v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
      </div>

      <div class="sm:col-span-2 lg:col-span-3">
        <label class="ui-label">Institute</label>
        <InstituteInput v-model="instituteModel" :can-add-new="false" />
      </div>

      <label class="flex items-center gap-2 text-sm font-semibold text-ink-900 sm:col-span-2 lg:col-span-12">
        <input v-model="membersOnly" type="checkbox" class="size-4 accent-brand-600" />
        <span class="whitespace-nowrap">Members Only</span>
      </label>
    </div>

    <!-- Certificate issue action bar -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-3">
        <button
          type="button"
          class="ui-btn-primary"
          :disabled="certificateStore.issuing"
          @click="onIssue"
        >
          <i class="far fa-certificate"></i>
          {{ certificateStore.issuing ? "Issuing..." : "সার্টিফিকেট ইস্যু" }}
        </button>
        <label class="inline-flex items-center gap-2 text-sm font-medium text-ink-800">
          <input v-model="forceRegen" type="checkbox" class="size-4 accent-brand-600" />
          Force re-issue
        </label>
        <span
          v-if="selectedIds.length"
          class="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700"
        >
          {{ selectedIds.length }} selected
        </span>
      </div>

      <NuxtLink
        :to="`/event-list/${props.eventId}/form`"
        class="inline-flex size-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-900 transition-colors hover:border-ink-900"
        title="Add registration form"
        aria-label="Registration form"
      >
        <i class="fas fa-plus"></i>
      </NuxtLink>
    </div>

    <!-- Heading -->
    <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h2 class="text-xl font-extrabold text-ink-900">Event Registrations</h2>
      <p class="text-sm font-semibold text-ink-600">Total {{ registrations.length }}</p>
    </div>

    <!-- Modals -->
    <AdminEventResponsePaymentVerifyModal
      v-if="paymentModal.open"
      :registration="paymentModal.registration"
      @closeClick="paymentModal.open = false"
    />
    <AdminEventResponseDeleteModal
      v-if="deleteModal.open"
      :eventId="deleteModal.eventId"
      :registrationId="deleteModal.regId"
      @closeClick="deleteModal.open = false"
      @delete="handleRegistrationDeleteSuccess"
    />

    <LoaderCommon v-if="loading" />

    <UiEmpty v-else-if="registrations.length === 0" icon="fa-clipboard-list" message="No registrations found" />

    <template v-else>
      <!-- Desktop / lg+ : table -->
      <div class="ui-card hidden overflow-x-auto lg:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">
                <input
                  type="checkbox"
                  class="size-4 accent-brand-600"
                  aria-label="Select all"
                  :checked="allSelected"
                  @change="toggleAll"
                />
              </th>
              <th class="px-4 py-3 text-left">#</th>
              <th class="px-4 py-3 text-left">Reg No</th>
              <th class="px-4 py-3 text-left">Name</th>
              <th class="px-4 py-3 text-left">Phone</th>
              <th class="px-4 py-3 text-left">Category</th>
              <th class="px-4 py-3 text-left">Fee</th>
              <th class="px-4 py-3 text-left">Status</th>
              <th class="px-4 py-3 text-left">Certificate</th>
              <th class="whitespace-nowrap px-4 py-3 text-left">Registered At</th>
              <th class="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(reg, index) in registrations"
              :key="reg.id"
              class="border-t border-ink-100 align-top hover:bg-ink-50"
            >
              <td class="px-4 py-3">
                <input
                  v-model="selectedIds"
                  type="checkbox"
                  class="size-4 accent-brand-600"
                  :value="reg.id"
                  :aria-label="`Select ${reg.user?.name || reg.name}`"
                />
              </td>
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="whitespace-nowrap px-4 py-3">{{ reg.reg_no || "Not Generated" }}</td>
              <td class="px-4 py-3">
                <div class="flex flex-wrap items-center gap-2 font-semibold text-ink-900">
                  {{ reg.user?.name }}
                  <span
                    v-if="reg.user?.member?.member_type"
                    class="inline-block rounded-full px-2.5 py-0.5 text-xs font-bold"
                    :class="memberTypeClass(reg.user?.member?.member_type)"
                  >
                    {{ reg.user?.member?.member_type }}
                  </span>
                </div>
                <div class="mt-1 text-xs text-ink-500">{{ reg.institute?.name }}</div>
              </td>
              <td class="whitespace-nowrap px-4 py-3">{{ reg.phone }}</td>
              <td class="px-4 py-3">{{ reg.registration_category?.name }}</td>
              <td class="whitespace-nowrap px-4 py-3">
                {{ reg.registration_fee }} {{ reg.registration_currency }}
              </td>
              <td class="px-4 py-3">
                <span class="rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass(reg.status)">
                  {{ reg.status }}
                </span>
              </td>
              <td class="px-4 py-3">
                <button
                  v-if="reg.certificate_issued"
                  type="button"
                  class="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"
                  @click="openCertificate(reg.certificate?.code)"
                >
                  View
                </button>
                <span v-else class="text-ink-500">Not issued</span>
              </td>
              <td class="whitespace-nowrap px-4 py-3">
                {{ new Date(reg.created_at).toLocaleDateString("en-GB") }}
              </td>
              <td class="px-4 py-3">
                <AdminEventResponseRegistrationActions
                  :reg="reg"
                  @verify="handleVerifyPayment"
                  @delete="handleDelete"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile / < lg : stacked cards -->
      <div class="space-y-3 lg:hidden">
        <label class="inline-flex items-center gap-2 text-sm font-semibold text-ink-800">
          <input type="checkbox" class="size-4 accent-brand-600" :checked="allSelected" @change="toggleAll" />
          Select all
        </label>

        <article v-for="(reg, index) in registrations" :key="reg.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start gap-3">
            <input
              v-model="selectedIds"
              type="checkbox"
              class="mt-1 size-4 shrink-0 accent-brand-600"
              :value="reg.id"
              :aria-label="`Select ${reg.user?.name || reg.name}`"
            />
            <div class="min-w-0 flex-1">
              <p class="text-xs font-bold text-ink-500">
                #{{ index + 1 }} · {{ reg.reg_no || "Not Generated" }}
              </p>
              <h3 class="break-words text-base font-extrabold text-ink-900">{{ reg.user?.name }}</h3>
              <div class="mt-1 flex flex-wrap items-center gap-2">
                <span
                  v-if="reg.user?.member?.member_type"
                  class="inline-block rounded-full px-2.5 py-0.5 text-xs font-bold"
                  :class="memberTypeClass(reg.user?.member?.member_type)"
                >
                  {{ reg.user?.member?.member_type }}
                </span>
                <span class="rounded-full px-2.5 py-0.5 text-xs font-bold capitalize" :class="statusClass(reg.status)">
                  {{ reg.status }}
                </span>
              </div>
              <p v-if="reg.institute?.name" class="mt-1 text-xs text-ink-500">{{ reg.institute?.name }}</p>
            </div>
          </div>

          <dl class="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Phone</dt>
              <dd class="text-ink-900">{{ reg.phone }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Category</dt>
              <dd class="text-ink-900">{{ reg.registration_category?.name }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Fee</dt>
              <dd class="text-ink-900">{{ reg.registration_fee }} {{ reg.registration_currency }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Registered At</dt>
              <dd class="text-ink-900">{{ new Date(reg.created_at).toLocaleDateString("en-GB") }}</dd>
            </div>
            <div class="col-span-2">
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Certificate</dt>
              <dd>
                <button
                  v-if="reg.certificate_issued"
                  type="button"
                  class="mt-1 rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"
                  @click="openCertificate(reg.certificate?.code)"
                >
                  View
                </button>
                <span v-else class="text-ink-500">Not issued</span>
              </dd>
            </div>
          </dl>

          <div class="border-t border-ink-100 pt-3">
            <AdminEventResponseRegistrationActions
              :reg="reg"
              @verify="handleVerifyPayment"
              @delete="handleDelete"
            />
          </div>
        </article>
      </div>
    </template>
  </div>
</template>
