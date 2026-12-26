<script setup lang="ts">
// লজিক আগের members/index.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
const { $swal } = useNuxtApp();
const route = useRoute();
const router = useRouter();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const memberStore = useMemberStore();
const search = ref<string>(route.query.search?.toString() || "");
const searchStatus = ref<string>(route.query.status?.toString() || "");
const searchType = ref<string>(route.query.type?.toString() || "");

await useAsyncData(
  "members",
  async () => {
    const result = await memberStore.fetchMembers({
      search: search.value,
      status: searchStatus.value,
      type: searchType.value,
    });
    return result ?? [];
  },
  {
    watch: [search, searchStatus, searchType],
  },
);

const { members, loading } = storeToRefs(memberStore);
const showStatusModal = ref(false);
const selectedMember = ref<any>(null);
const showLmNoModal = ref(false);

const onStatusChange = async () => {
  const query = { ...route.query, status: searchStatus.value || undefined };
  router.replace({ path: route.path, query });
};

const onTypeChange = async () => {
  const query = { ...route.query, type: searchType.value || undefined };
  router.replace({ path: route.path, query });
};

const openLmNoModal = (member: any) => {
  selectedMember.value = member;
  showLmNoModal.value = true;
};

const openStatusModal = (member: any) => {
  selectedMember.value = member;
  showStatusModal.value = true;
};

const handleStatusSubmit = async (payload: { status: "Active" | "Inactive" | "Pending"; activateAt: string }) => {
  if (!selectedMember.value) return;
  try {
    await memberStore.updateMemberStatus(
      selectedMember.value.id,
      payload.status,
      payload.activateAt,
    );
    showStatusModal.value = false;
    toast.success(`Status updated to ${payload.status}`);
  } catch {
    toast.error("Failed to update status");
  }
};

const handleLmNoSubmit = async (lmNo: number | undefined) => {
  if (!selectedMember.value) return;
  try {
    await memberStore.updateMemberLmNo(selectedMember.value.id, lmNo, {
      ...route.query,
    });
    showLmNoModal.value = false;
    toast.success(`LM no updated to ${lmNo}`);
  } catch (e: any) {
    toast.error(e?.response?.data?.message ?? "Failed to update LM no.");
  }
};

const handleDelete = async (memberId: number) => {
  const confirm = await $swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  if (confirm.isConfirmed) {
    try {
      await memberStore.deleteMember(memberId);
      await memberStore.fetchMembers({
        search: search.value,
        status: searchStatus.value,
        type: searchType.value,
      });
      $swal.fire("Deleted!", "Member has been deleted.", "success");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch {
      $swal.fire("Error", "Failed to delete member.", "error");
    }
  }
};

// টেবিল ও মোবাইল কার্ড একই ক্লাস ব্যবহার করে
const typeClass = (type: string) =>
  type === "Life Member"
    ? "bg-green-50 text-green-700"
    : type === "General Member"
      ? "bg-amber-50 text-amber-700"
      : "bg-ink-100 text-ink-600";
const statusClass = (status: string) =>
  status === "Active"
    ? "bg-green-50 text-green-700"
    : status === "Pending"
      ? "bg-amber-50 text-amber-700"
      : status === "Inactive"
        ? "bg-red-50 text-red-700"
        : "bg-ink-100 text-ink-600";
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="Member List"
      subtitle="All members, their status and membership details"
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Manage Members' }]"
    >
      <BackButton />
      <NuxtLink to="/members/create" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add Member
      </NuxtLink>
    </UiPanelHead>

    <!-- ফিল্টার -->
    <div class="ui-card grid gap-3 p-4 md:grid-cols-[1fr_13rem_13rem]">
      <UiSearch v-model="search" :min-length="3" placeholder="Search by name, phone, or BMDC No" />
      <select v-model="searchStatus" class="ui-input rounded-full" aria-label="Filter by status" @change="onStatusChange">
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Pending">Pending</option>
      </select>
      <select v-model="searchType" class="ui-input rounded-full" aria-label="Filter by type" @change="onTypeChange">
        <option value="">All Type</option>
        <option value="General Member">General Member</option>
        <option value="Life Member">Life Member</option>
      </select>
    </div>

    <LoaderCommon v-if="loading && !members.length" />
    <UiEmpty v-else-if="!members.length" icon="fa-users" message="No members found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto xl:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-3 py-3">#</th>
              <th class="px-3 py-3">Name (EN)</th>
              <th class="px-3 py-3">BMDC No</th>
              <th class="px-3 py-3">Phone</th>
              <th class="px-3 py-3">Chambers</th>
              <th class="px-3 py-3">Type</th>
              <th class="px-3 py-3">LM No</th>
              <th class="px-3 py-3">Activate At</th>
              <th class="px-3 py-3">Status</th>
              <th class="px-3 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(member, index) in members" :key="member.id" class="border-t border-ink-100 align-top hover:bg-ink-50">
              <td class="px-3 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-3 py-3 font-semibold text-ink-900">{{ member.user?.name || "N/A" }}</td>
              <td class="whitespace-nowrap px-3 py-3">{{ member.bmdc_reg_no || "N/A" }}</td>
              <td class="whitespace-nowrap px-3 py-3">{{ member.user?.phone || "N/A" }}</td>
              <td class="px-3 py-3">{{ member.chambers_count || 0 }}</td>
              <td class="px-3 py-3">
                <span class="inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold" :class="typeClass(member.member_type)">
                  {{ member.member_type || "N/A" }}
                </span>
              </td>
              <td class="px-3 py-3">
                <span>{{ member.lm_no || "N/A" }}</span>
                <br />
                <button
                  v-if="member.member_type === 'Life Member'"
                  type="button"
                  class="text-xs font-bold text-brand-700 hover:underline"
                  @click="openLmNoModal(member)"
                >
                  Update
                </button>
              </td>
              <td class="whitespace-nowrap px-3 py-3">
                <div>{{ member.activate_at || "N/A" }}</div>
                <div
                  v-if="member.member_type === 'General Member' && member.days_left !== null && member.status === 'Active'"
                  class="text-[11px]"
                >
                  <span v-if="member.days_left > 0" class="font-semibold text-green-700">(Val: {{ member.days_left }} days)</span>
                  <span v-else class="font-semibold text-red-600">(Expired)</span>
                </div>
              </td>
              <td class="px-3 py-3">
                <span class="inline-block rounded-full px-2.5 py-1 text-xs font-bold" :class="statusClass(member.status)">
                  {{ member.status || "N/A" }}
                </span>
                <br />
                <button type="button" class="mt-1 text-xs font-bold text-brand-700 hover:underline" @click="openStatusModal(member)">
                  Update
                </button>
              </td>
              <td class="px-3 py-3">
                <div class="flex justify-center gap-2">
                  <NuxtLink
                    :to="`/members/${member.id}/edit`"
                    aria-label="Edit"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    <i class="far fa-edit"></i>
                  </NuxtLink>
                  <NuxtLink
                    :to="`/members/${member.id}/show`"
                    aria-label="View"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <button
                    type="button"
                    aria-label="Delete"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"
                    @click="handleDelete(member.id)"
                  >
                    <i class="far fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল/ট্যাবলেট: কার্ড -->
      <div class="space-y-3 xl:hidden">
        <div v-for="member in members" :key="member.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <h2 class="break-words text-base font-bold text-ink-900">{{ member.user?.name || "N/A" }}</h2>
              <p class="text-xs text-ink-600">{{ member.user?.phone || "N/A" }}</p>
            </div>
            <span class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold" :class="statusClass(member.status)">
              {{ member.status || "N/A" }}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">BMDC No</div>
              <div class="break-words font-semibold text-ink-900">{{ member.bmdc_reg_no || "N/A" }}</div>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Chambers</div>
              <div class="font-semibold text-ink-900">{{ member.chambers_count || 0 }}</div>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Type</div>
              <span class="mt-0.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold" :class="typeClass(member.member_type)">
                {{ member.member_type || "N/A" }}
              </span>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">LM No</div>
              <div class="font-semibold text-ink-900">{{ member.lm_no || "N/A" }}</div>
              <button
                v-if="member.member_type === 'Life Member'"
                type="button"
                class="text-xs font-bold text-brand-700 hover:underline"
                @click="openLmNoModal(member)"
              >
                Update
              </button>
            </div>
            <div class="col-span-2 rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Activate At</div>
              <div class="font-semibold text-ink-900">{{ member.activate_at || "N/A" }}</div>
              <div
                v-if="member.member_type === 'General Member' && member.days_left !== null && member.status === 'Active'"
                class="text-[11px]"
              >
                <span v-if="member.days_left > 0" class="font-semibold text-green-700">(Val: {{ member.days_left }} days)</span>
                <span v-else class="font-semibold text-red-600">(Expired)</span>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-outline px-4 py-2 text-xs" @click="openStatusModal(member)">
              <i class="far fa-badge-check"></i> Update Status
            </button>
            <NuxtLink :to="`/members/${member.id}/show`" class="ui-btn-outline px-4 py-2 text-xs">
              <i class="far fa-eye"></i> View
            </NuxtLink>
            <NuxtLink :to="`/members/${member.id}/edit`" class="ui-btn-outline px-4 py-2 text-xs">
              <i class="far fa-edit"></i> Edit
            </NuxtLink>
            <button type="button" class="ui-btn-outline px-4 py-2 text-xs text-red-600" @click="handleDelete(member.id)">
              <i class="far fa-trash"></i> Delete
            </button>
          </div>
        </div>
      </div>
    </template>

    <AdminMemberStatusModal
      :show="showStatusModal"
      :member="selectedMember"
      @close="showStatusModal = false"
      @submit="handleStatusSubmit"
    />
    <AdminMemberLmNoModal
      :show="showLmNoModal"
      :member="selectedMember"
      @close="showLmNoModal = false"
      @submit="handleLmNoSubmit"
    />
  </div>
</template>
