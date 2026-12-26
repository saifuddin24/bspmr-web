<script setup lang="ts">
// চেম্বার এডিট মডাল (আগের chamber/EditModal.vue-র লজিক; member/ প্যানেলের জন্য নিজস্ব কপি)
import type { Chamber } from "~/stores/chamber";

const props = defineProps<{
  show: boolean;
  editData: Chamber | null;
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();

const chamberStore = useChamberStore();
const addressStore = useAddressStore();

const chamberForm = ref<Chamber>({
  id: 0,
  member_id: 0,
  chamber_name: "",
  institute: "",
  division_id: null,
  district_id: null,
  area_id: null,
  schedule: "",
  serial_contact: "",
});

watch(
  () => props.editData,
  async (data) => {
    if (data) {
      chamberForm.value = { ...data };

      await addressStore.fetchDivisions();
      if (data.division_id) {
        await addressStore.fetchDistricts(data.division_id);
      }
      if (data.district_id) {
        await addressStore.fetchAreas(data.district_id);
      }
    }
  },
  { immediate: true }
);

watch(
  () => chamberForm.value.division_id,
  async (divisionId, prevDivisionId) => {
    if (divisionId && divisionId !== prevDivisionId) {
      await addressStore.fetchDistricts(divisionId);

      // পুরনো district নতুন division এ নেই কিনা তা যাচাই করে রিসেট করো
      const matched = addressStore.districts.some(
        (d) => d.id === chamberForm.value.district_id
      );
      if (!matched) {
        chamberForm.value.district_id = null;
        chamberForm.value.area_id = null;
      }
    }
  }
);

watch(
  () => chamberForm.value.district_id,
  async (districtId, prevDistrictId) => {
    if (districtId && districtId !== prevDistrictId) {
      await addressStore.fetchAreas(districtId);

      const matched = addressStore.areas.some(
        (a) => a.id === chamberForm.value.area_id
      );
      if (!matched) {
        chamberForm.value.area_id = null;
      }
    }
  }
);

const updateChamberData = async () => {
  if (!props.editData) return;

  try {
    await chamberStore.updateChamber(props.editData.id, chamberForm.value);
    emit("close");
    window.location.reload(); // চাইলে আলাদা রিফ্রেশের বদলে emit দিয়ে বাইরে থেকে list update করাও যেতে পারে
  } catch (error) {
    console.error(error);
  }
};
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink-950/60 px-4 py-8 backdrop-blur-xs"
      @click.self="emit('close')"
    >
      <div class="relative w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl md:p-8">
        <h2 class="pr-10 text-xl font-extrabold text-ink-900">Edit Chamber</h2>
        <button
          type="button"
          aria-label="Close"
          class="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-ink-50 hover:text-brand-600"
          @click="emit('close')"
        >
          <i class="far fa-times text-lg"></i>
        </button>

        <form @submit.prevent="updateChamberData" class="mt-5 space-y-4">
          <div>
            <label class="ui-label">Chamber Name (Short)</label>
            <input v-model="chamberForm.chamber_name" type="text" class="ui-input" />
          </div>

          <div>
            <label class="ui-label">Institute/Hospital/Diagnostic Center</label>
            <input v-model="chamberForm.institute" type="text" class="ui-input" />
          </div>

          <div>
            <label class="ui-label">Division</label>
            <select v-model="chamberForm.division_id" class="ui-input">
              <option value="" disabled>Select Division</option>
              <option
                v-for="division in addressStore.divisions"
                :key="division.id"
                :value="division.id"
              >
                {{ division.en_name }} - ({{ division.name }})
              </option>
            </select>
          </div>

          <div v-if="chamberForm.division_id">
            <label class="ui-label">District</label>
            <select v-model="chamberForm.district_id" class="ui-input">
              <option value="" disabled>Select District</option>
              <template v-if="addressStore.districts.length">
                <option
                  v-for="district in addressStore.districts"
                  :key="district.id"
                  :value="district.id"
                >
                  {{ district.en_name }} - ({{ district.name }})
                </option>
              </template>
              <option v-else value="" disabled>Loading districts...</option>
            </select>
          </div>

          <div v-if="chamberForm.district_id">
            <label class="ui-label">Area / Upazila</label>
            <select v-model="chamberForm.area_id" class="ui-input">
              <option value="" disabled>Select Area</option>
              <template v-if="addressStore.areas.length">
                <option
                  v-for="area in addressStore.areas"
                  :key="area.id"
                  :value="area.id"
                >
                  {{ area.en_name }} - ({{ area.name }})
                </option>
              </template>
              <option v-else value="" disabled>Loading areas...</option>
            </select>
          </div>

          <div>
            <label class="ui-label">Schedule</label>
            <input v-model="chamberForm.schedule" type="text" class="ui-input" />
          </div>

          <div>
            <label class="ui-label">Serial Contact</label>
            <input v-model="chamberForm.serial_contact" type="text" class="ui-input" />
          </div>

          <div class="flex items-center justify-center pt-2">
            <button type="submit" class="ui-btn-primary px-8">Update</button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
