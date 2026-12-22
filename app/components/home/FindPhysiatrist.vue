<script setup lang="ts">
// লজিক আগের chamber/Find.vue-র মতোই
const chamberStore = useChamberStore();
const addressStore = useAddressStore();

// onMounted-এ ফেচ: SSR-এ ফেচ করলে <select> hydration mismatch হয়
onMounted(() => addressStore.fetchDivisions());

const filters = ref({
  division_id: undefined as number | undefined,
  district_id: undefined as number | undefined,
  area_id: undefined as number | undefined,
});

const searched = ref(false);

watch(
  () => filters.value.division_id,
  (newVal) => {
    if (newVal) {
      addressStore.fetchDistricts(newVal);
      filters.value.district_id = undefined;
      filters.value.area_id = undefined;
    } else {
      addressStore.districts = [];
      addressStore.areas = [];
    }
  },
);

watch(
  () => filters.value.district_id,
  (newVal) => {
    if (newVal) {
      addressStore.fetchAreas(newVal);
      filters.value.area_id = undefined;
    } else {
      addressStore.areas = [];
    }
  },
);

const searchPhysiatrists = async () => {
  searched.value = true;
  await chamberStore.findPhysiatrists({
    division_id: filters.value.division_id,
    district_id: filters.value.district_id,
    area_id: filters.value.area_id,
  });
};

const clearSearch = () => {
  filters.value = {
    division_id: undefined,
    district_id: undefined,
    area_id: undefined,
  };
  chamberStore.chambers = [];
  searched.value = false;
};

const selectClass =
  "w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm text-ink-900 transition focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-ink-50 disabled:text-ink-300";
</script>

<template>
  <section class="py-20">
    <div class="wrap">
      <HomeSectionHead
        center
        eyebrow="Directory"
        title="Find a Physiatrist"
        subtitle="Search for physiatrists by location."
      />

      <div class="mx-auto max-w-5xl rounded-3xl border border-ink-100 bg-white p-5 shadow-xl shadow-ink-900/5 md:p-8">
        <div class="grid gap-4 md:grid-cols-3">
          <div>
            <label for="division" class="mb-1.5 block text-sm font-semibold text-ink-800">Division</label>
            <select id="division" v-model="filters.division_id" :class="selectClass">
              <option :value="undefined">Select Division</option>
              <option v-for="d in addressStore.divisions" :key="d.id" :value="d.id">
                {{ d.name }}
              </option>
            </select>
          </div>
          <div>
            <label for="district" class="mb-1.5 block text-sm font-semibold text-ink-800">District</label>
            <select
              id="district"
              v-model="filters.district_id"
              :disabled="!filters.division_id || addressStore.loading"
              :class="selectClass"
            >
              <option :value="undefined">Select District</option>
              <option v-for="d in addressStore.districts" :key="d.id" :value="d.id">
                {{ d.name }}
              </option>
            </select>
          </div>
          <div>
            <label for="area" class="mb-1.5 block text-sm font-semibold text-ink-800">Area</label>
            <select
              id="area"
              v-model="filters.area_id"
              :disabled="!filters.district_id || addressStore.loading"
              :class="selectClass"
            >
              <option :value="undefined">Select Area</option>
              <option v-for="a in addressStore.areas" :key="a.id" :value="a.id">
                {{ a.name }}
              </option>
            </select>
          </div>
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <button
            type="button"
            class="rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink-700 transition-colors hover:bg-ink-100"
            @click="clearSearch"
          >
            Clear
          </button>
          <button
            type="button"
            :disabled="chamberStore.loading"
            class="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            @click="searchPhysiatrists"
          >
            <template v-if="chamberStore.loading">
              <i class="fas fa-spinner fa-spin"></i> Searching...
            </template>
            <template v-else>
              <i class="far fa-search text-xs"></i> Search
            </template>
          </button>
        </div>
      </div>

      <div
        v-if="chamberStore.error"
        class="mx-auto mt-6 flex max-w-5xl items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
      >
        <i class="far fa-exclamation-circle text-red-500"></i>
        {{ chamberStore.error }}
      </div>

      <!-- results -->
      <div v-if="chamberStore.chambers.length > 0" class="mt-10">
        <div class="mb-5 flex items-center justify-between">
          <h3 class="text-xl font-bold text-ink-950">Search Results</h3>
          <span class="text-sm text-ink-500">{{ chamberStore.chambers.length }} results found</span>
        </div>

        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="chamber in chamberStore.chambers"
            :key="chamber.id"
            class="rounded-2xl border border-ink-100 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-ink-900/5"
          >
            <div v-if="chamber.doctor" class="flex items-center gap-4">
              <img
                v-if="chamber.doctor.photo"
                :src="chamber.doctor.photo"
                alt="Doctor Photo"
                class="size-14 rounded-full border border-ink-100 object-cover"
              />
              <div class="min-w-0">
                <h4 class="font-bold text-ink-950">{{ chamber.doctor.name }}</h4>
                <p class="text-sm text-ink-600">{{ chamber.doctor.designation }}</p>
                <p class="text-sm text-ink-500">{{ chamber.doctor.institute }}</p>
              </div>
            </div>

            <div class="mt-5 space-y-3 border-t border-ink-100 pt-5 text-sm text-ink-700">
              <p class="text-xs font-bold uppercase tracking-wider text-brand-600">Chamber details</p>
              <p v-if="chamber.chamber_name" class="flex gap-3">
                <i class="far fa-hospital mt-0.5 w-4 text-ink-400"></i>{{ chamber.chamber_name }}
              </p>
              <p v-if="chamber.institute" class="flex gap-3">
                <i class="far fa-hospital mt-0.5 w-4 text-ink-400"></i>{{ chamber.institute }}
              </p>
              <p class="flex gap-3">
                <i class="far fa-clock mt-0.5 w-4 text-ink-400"></i>
                {{ chamber.schedule || "Schedule not available" }}
              </p>
              <p class="flex gap-3">
                <i class="far fa-phone-alt mt-0.5 w-4 text-ink-400"></i>
                {{ chamber.serial_contact || "Contact not available" }}
              </p>
              <p class="flex gap-3">
                <i class="far fa-map-marker-alt mt-0.5 w-4 text-ink-400"></i>
                {{ chamber.division?.name || "N/A" }} &gt;
                {{ chamber.district?.name || "N/A" }} &gt;
                {{ chamber.area?.name || "N/A" }}
              </p>
            </div>
          </article>
        </div>
      </div>

      <div
        v-else-if="searched && !chamberStore.loading && chamberStore.chambers.length === 0"
        class="mx-auto mt-10 max-w-5xl rounded-2xl border border-dashed border-ink-200 bg-white py-12 text-center"
      >
        <i class="far fa-search-location text-3xl text-ink-300"></i>
        <h3 class="mt-3 font-semibold text-ink-900">No physiatrists found</h3>
        <p class="mt-1 text-sm text-ink-500">
          Try adjusting your search criteria or broaden your search
        </p>
        <button
          type="button"
          class="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          @click="clearSearch"
        >
          <i class="far fa-times text-xs"></i> Clear filters
        </button>
      </div>
    </div>
  </section>
</template>
