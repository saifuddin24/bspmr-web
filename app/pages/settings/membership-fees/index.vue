<script setup lang="ts">
const { $swal } = useNuxtApp();
const membershipFeeStore = useMembershipFeeStore();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const { data: membershipFees, pending } = await useAsyncData("membership-fees", () =>
  membershipFeeStore.fetchMembershipFees(),
);

// Edit modal
const showEditModal = ref(false);
const editingFee = ref<any>(null);
const editFeeValue = ref<number>(0);
const saving = ref(false);

const openEditModal = (fee: any) => {
  editingFee.value = fee;
  editFeeValue.value = fee.fee;
  showEditModal.value = true;
};

const closeEditModal = () => {
  showEditModal.value = false;
  editingFee.value = null;
};

const handleUpdate = async () => {
  saving.value = true;
  try {
    await membershipFeeStore.updateMembershipFee(editingFee.value.id, editFeeValue.value);
    membershipFees.value = await membershipFeeStore.fetchMembershipFees();
    closeEditModal();
    $swal.fire("Updated!", "Membership fee updated successfully.", "success");
  } catch {
    $swal.fire("Error", "Failed to update membership fee.", "error");
  } finally {
    saving.value = false;
  }
};

// History expand
const expandedHistoryId = ref<number | null>(null);

const toggleHistory = (id: number) => {
  expandedHistoryId.value = expandedHistoryId.value === id ? null : id;
};

const formatDateTime = (dateStr: string | null) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const iconBtn =
  "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700";
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Membership Fees"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Membership Fees' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <LoaderCommon v-if="pending" />
    <UiEmpty v-else-if="!membershipFees?.length" icon="fa-money-bill-wave" message="No membership fees found." />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Member Type</th>
              <th class="px-4 py-3">Fee (BDT)</th>
              <th class="px-4 py-3">Last Updated</th>
              <th class="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(fee, index) in membershipFees" :key="fee.id">
              <tr class="border-t border-ink-100 hover:bg-ink-50">
                <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
                <td class="px-4 py-3 font-semibold text-ink-900">{{ fee.member_type }}</td>
                <td class="px-4 py-3 font-semibold text-ink-900">{{ fee.fee.toLocaleString() }} BDT</td>
                <td class="px-4 py-3 text-xs text-ink-600">{{ formatDateTime(fee.updated_at) }}</td>
                <td class="px-4 py-3">
                  <div class="flex gap-2">
                    <button type="button" aria-label="Edit Fee" title="Edit Fee" :class="iconBtn" @click="openEditModal(fee)">
                      <i class="far fa-edit"></i>
                    </button>
                    <button
                      v-if="fee.edit_histories && fee.edit_histories.length > 0"
                      type="button"
                      :aria-label="expandedHistoryId === fee.id ? 'Hide History' : 'View Previous Fees'"
                      :title="expandedHistoryId === fee.id ? 'Hide History' : 'View Previous Fees'"
                      :aria-expanded="expandedHistoryId === fee.id"
                      :class="[iconBtn, expandedHistoryId === fee.id ? 'border-brand-500! bg-brand-50 text-brand-700!' : '']"
                      @click="toggleHistory(fee.id)"
                    >
                      <i class="far fa-history"></i>
                    </button>
                  </div>
                </td>
              </tr>

              <!-- আগের ফি-র ইতিহাস -->
              <tr v-if="expandedHistoryId === fee.id">
                <td colspan="5" class="bg-brand-50/50 px-4 py-4 sm:px-8">
                  <p v-if="!fee.edit_histories || fee.edit_histories.length === 0" class="text-sm italic text-ink-500">
                    No previous fee history.
                  </p>
                  <template v-else>
                    <h2 class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-600">Previous Fees</h2>
                    <table class="w-full text-sm">
                      <thead>
                        <tr class="border-b border-brand-100 text-xs font-bold text-ink-600">
                          <th class="py-1.5 pr-6 text-left">#</th>
                          <th class="py-1.5 pr-6 text-center">Fee</th>
                          <th class="py-1.5 pr-6 text-center">Duration</th>
                          <th class="py-1.5 text-center">Updated By</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="(h, hi) in [...fee.edit_histories].reverse()"
                          :key="hi"
                          class="border-b border-brand-100 last:border-0"
                        >
                          <td class="py-1.5 pr-6">{{ hi + 1 }}</td>
                          <td class="py-1.5 pr-6 text-center font-semibold text-red-600">
                            {{ h.previous_fee?.toLocaleString() }} BDT
                          </td>
                          <td class="whitespace-nowrap py-1.5 pr-6 text-center text-xs text-ink-600">
                            {{ formatDateTime(h.previous_fee_set_at) }} &mdash; {{ formatDateTime(h.updated_at) }}
                          </td>
                          <td class="py-1.5 text-center">{{ h.updated_by ?? "—" }}</td>
                        </tr>
                      </tbody>
                    </table>
                  </template>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল: কার্ড -->
      <div class="space-y-3 md:hidden">
        <div v-for="(fee, index) in membershipFees" :key="fee.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="text-xs font-semibold text-ink-500">#{{ index + 1 }}</p>
              <h2 class="text-base font-bold text-ink-900">{{ fee.member_type }}</h2>
              <p class="mt-0.5 text-xs text-ink-600">Updated {{ formatDateTime(fee.updated_at) }}</p>
            </div>
            <p class="shrink-0 text-lg font-extrabold text-ink-900">{{ fee.fee.toLocaleString() }} BDT</p>
          </div>

          <div class="flex gap-2 border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-outline flex-1" @click="openEditModal(fee)">
              <i class="far fa-edit"></i> Edit Fee
            </button>
            <button
              v-if="fee.edit_histories && fee.edit_histories.length > 0"
              type="button"
              class="ui-btn-outline flex-1"
              :aria-expanded="expandedHistoryId === fee.id"
              @click="toggleHistory(fee.id)"
            >
              <i class="far fa-history"></i> {{ expandedHistoryId === fee.id ? "Hide History" : "History" }}
            </button>
          </div>

          <div v-if="expandedHistoryId === fee.id && fee.edit_histories?.length" class="space-y-2 rounded-xl bg-ink-50 p-3">
            <h3 class="text-xs font-bold uppercase tracking-wide text-ink-600">Previous Fees</h3>
            <div
              v-for="(h, hi) in [...fee.edit_histories].reverse()"
              :key="hi"
              class="border-t border-ink-100 pt-2 text-sm first:border-0 first:pt-0"
            >
              <p class="font-semibold text-red-600">{{ h.previous_fee?.toLocaleString() }} BDT</p>
              <p class="text-xs text-ink-600">
                {{ formatDateTime(h.previous_fee_set_at) }} &mdash; {{ formatDateTime(h.updated_at) }}
              </p>
              <p class="text-xs text-ink-600">By {{ h.updated_by ?? "—" }}</p>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- ফি সম্পাদনা মডাল -->
    <OverlyModal v-if="showEditModal" @click.self="closeEditModal">
      <form class="space-y-4 p-6" @submit.prevent="handleUpdate">
        <div class="flex items-center justify-between gap-3">
          <h2 class="text-lg font-extrabold text-ink-900">Edit Membership Fee</h2>
          <button
            type="button"
            aria-label="Close"
            class="flex size-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-900"
            @click="closeEditModal"
          >
            <i class="far fa-times text-lg"></i>
          </button>
        </div>

        <div class="space-y-3">
          <div>
            <label class="ui-label">Member Type</label>
            <input :value="editingFee?.member_type" disabled class="ui-input" />
          </div>
          <div>
            <label class="ui-label">Current Fee (BDT)</label>
            <input :value="editingFee?.fee?.toLocaleString()" disabled class="ui-input" />
          </div>
          <div>
            <label for="new-fee" class="ui-label">New Fee (BDT) <span class="text-red-600">*</span></label>
            <input id="new-fee" v-model.number="editFeeValue" type="number" min="0" class="ui-input" autofocus />
          </div>
        </div>

        <div class="flex justify-end gap-3 pt-2">
          <button type="button" class="ui-btn-outline" @click="closeEditModal">Cancel</button>
          <button type="submit" class="ui-btn-primary" :disabled="saving">
            <i class="far fa-save"></i> {{ saving ? "Saving..." : "Save" }}
          </button>
        </div>
      </form>
    </OverlyModal>
  </div>
</template>
