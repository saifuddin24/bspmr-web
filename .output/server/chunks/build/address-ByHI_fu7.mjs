import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/chamber.ts
var useChamberStore = defineStore("chamber", () => {
	const chambers = ref([]);
	const chamber = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient } = useNuxtApp();
	const findPhysiatrists = async (filters) => {
		try {
			loading.value = true;
			error.value = null;
			const response = await $apiClient.get("/find-physiatrist", { params: filters });
			chambers.value = response.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const createChamber = async (chamberData) => {
		try {
			await $apiClient.post("/chambers", chamberData);
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const updateChamber = async (id, chamberData) => {
		try {
			await $apiClient.put(`/chambers/${id}`, chamberData);
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const deleteChamber = async (id) => {
		try {
			await $apiClient.delete(`/chambers/${id}`);
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	return {
		chambers,
		chamber,
		loading,
		error,
		findPhysiatrists,
		createChamber,
		updateChamber,
		deleteChamber
	};
});
// app/stores/address.ts
var useAddressStore = defineStore("address", () => {
	const divisions = ref([]);
	const districts = ref([]);
	const areas = ref([]);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClientPub } = useNuxtApp();
	const fetchDivisions = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/divisions");
			divisions.value = response.data || [];
		} catch (err) {
			error.value = err.message;
			divisions.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchDistricts = async (divisionId) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/districts", { params: { division_id: divisionId } });
			districts.value = response.data || [];
		} catch (err) {
			error.value = err.message;
			districts.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchAreas = async (districtId) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/areas", { params: { district_id: districtId } });
			areas.value = response.data || [];
		} catch (err) {
			error.value = err.message;
			areas.value = [];
		} finally {
			loading.value = false;
		}
	};
	return {
		divisions,
		districts,
		areas,
		loading,
		error,
		fetchDivisions,
		fetchDistricts,
		fetchAreas
	};
});

export { useAddressStore as a, useChamberStore as u };
//# sourceMappingURL=address-ByHI_fu7.mjs.map
