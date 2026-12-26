import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useUserStore } from './user-tYs5Neib.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { N as NuxtLink, a as useRouter } from '../virtual/entry.mjs';
import { u as useChamberStore, a as useAddressStore } from './address-ByHI_fu7.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { v as defineComponent, D as ref, Z as ssrRenderAttr, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, y as withCtx, j as createVNode, a2 as createTextVNode, g as ssrRenderComponent, af as ssrRenderTeleport, $ as includeBooleanAttr, I as watch, a0 as ssrLooseContain, a1 as ssrLooseEqual, X as useSSRContext } from '../_/vue.mjs';

// app/components/member/ChamberAddModal.vue?vue&type=script&setup=true&lang.ts
var ChamberAddModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ChamberAddModal",
	__ssrInlineRender: true,
	props: {
		memberId: {},
		show: { type: Boolean }
	},
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		useChamberStore();
		const addressStore = useAddressStore();
		const newChamber = ref({
			id: 0,
			member_id: 0,
			chamber_name: "",
			institute: "",
			division_id: null,
			district_id: null,
			area_id: null,
			schedule: "",
			serial_contact: ""
		});
		watch(() => props.memberId, (id) => {
			if (id) newChamber.value.member_id = id;
		});
		watch(() => newChamber.value.division_id, async (divisionId) => {
			if (divisionId) {
				await addressStore.fetchDistricts(divisionId);
				newChamber.value.district_id = null;
				newChamber.value.area_id = null;
			}
		});
		watch(() => newChamber.value.district_id, async (districtId) => {
			if (districtId) {
				await addressStore.fetchAreas(districtId);
				newChamber.value.area_id = null;
			}
		});
		watch(() => props.show, async (isVisible) => {
			if (isVisible) {
				await addressStore.fetchDivisions();
				newChamber.value = {
					id: 0,
					member_id: props.memberId || 0,
					chamber_name: "",
					institute: "",
					division_id: null,
					district_id: null,
					area_id: null,
					schedule: "",
					serial_contact: ""
				};
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (__props.show) {
					_push(`<div class="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink-950/60 px-4 py-8 backdrop-blur-xs"><div class="relative w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl md:p-8"><h2 class="pr-10 text-xl font-extrabold text-ink-900">Add New Chamber</h2><button type="button" aria-label="Close" class="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-ink-50 hover:text-brand-600"><i class="far fa-times text-lg"></i></button><form class="mt-5 space-y-4"><div><label class="ui-label">Chamber Name (Short)</label><input${ssrRenderAttr("value", unref(newChamber).chamber_name)} type="text" class="ui-input"></div><div><label class="ui-label">Institute/Hospital/Diagnostic Center</label><input${ssrRenderAttr("value", unref(newChamber).institute)} type="text" class="ui-input"></div><div><label class="ui-label">Division</label><select class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(unref(newChamber).division_id) ? ssrLooseContain(unref(newChamber).division_id, "") : ssrLooseEqual(unref(newChamber).division_id, "")) ? " selected" : ""}>Select Division</option><!--[-->`);
					ssrRenderList(unref(addressStore).divisions, (division) => {
						_push(`<option${ssrRenderAttr("value", division.id)}${includeBooleanAttr(Array.isArray(unref(newChamber).division_id) ? ssrLooseContain(unref(newChamber).division_id, division.id) : ssrLooseEqual(unref(newChamber).division_id, division.id)) ? " selected" : ""}>${ssrInterpolate(division.en_name)} - (${ssrInterpolate(division.name)}) </option>`);
					});
					_push(`<!--]--></select></div>`);
					if (unref(newChamber).division_id) {
						_push(`<div><label class="ui-label">District</label><select class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(unref(newChamber).district_id) ? ssrLooseContain(unref(newChamber).district_id, "") : ssrLooseEqual(unref(newChamber).district_id, "")) ? " selected" : ""}>Select District</option>`);
						if (unref(addressStore).districts.length) {
							_push(`<!--[-->`);
							ssrRenderList(unref(addressStore).districts, (district) => {
								_push(`<option${ssrRenderAttr("value", district.id)}${includeBooleanAttr(Array.isArray(unref(newChamber).district_id) ? ssrLooseContain(unref(newChamber).district_id, district.id) : ssrLooseEqual(unref(newChamber).district_id, district.id)) ? " selected" : ""}>${ssrInterpolate(district.en_name)} - (${ssrInterpolate(district.name)}) </option>`);
							});
							_push(`<!--]-->`);
						} else _push(`<option value="" disabled${includeBooleanAttr(Array.isArray(unref(newChamber).district_id) ? ssrLooseContain(unref(newChamber).district_id, "") : ssrLooseEqual(unref(newChamber).district_id, "")) ? " selected" : ""}>Loading districts...</option>`);
						_push(`</select></div>`);
					} else _push(`<!---->`);
					if (unref(newChamber).district_id) {
						_push(`<div><label class="ui-label">Area / Upazila</label><select class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(unref(newChamber).area_id) ? ssrLooseContain(unref(newChamber).area_id, "") : ssrLooseEqual(unref(newChamber).area_id, "")) ? " selected" : ""}>Select Area</option>`);
						if (unref(addressStore).areas.length) {
							_push(`<!--[-->`);
							ssrRenderList(unref(addressStore).areas, (area) => {
								_push(`<option${ssrRenderAttr("value", area.id)}${includeBooleanAttr(Array.isArray(unref(newChamber).area_id) ? ssrLooseContain(unref(newChamber).area_id, area.id) : ssrLooseEqual(unref(newChamber).area_id, area.id)) ? " selected" : ""}>${ssrInterpolate(area.en_name)} - (${ssrInterpolate(area.name)}) </option>`);
							});
							_push(`<!--]-->`);
						} else _push(`<option value="" disabled${includeBooleanAttr(Array.isArray(unref(newChamber).area_id) ? ssrLooseContain(unref(newChamber).area_id, "") : ssrLooseEqual(unref(newChamber).area_id, "")) ? " selected" : ""}>Loading areas...</option>`);
						_push(`</select></div>`);
					} else _push(`<!---->`);
					_push(`<div><label class="ui-label">Schedule</label><input${ssrRenderAttr("value", unref(newChamber).schedule)} type="text" class="ui-input"></div><div><label class="ui-label">Serial Contact</label><input${ssrRenderAttr("value", unref(newChamber).serial_contact)} type="text" class="ui-input"></div><div class="flex items-center justify-center pt-2"><button type="submit" class="ui-btn-primary px-8">Save</button></div></form></div></div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
// app/components/member/ChamberAddModal.vue
var _sfc_setup$3 = ChamberAddModal_vue_vue_type_script_setup_true_lang_default.setup;
ChamberAddModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/member/ChamberAddModal.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var ChamberAddModal_default = Object.assign(ChamberAddModal_vue_vue_type_script_setup_true_lang_default, { __name: "MemberChamberAddModal" });
// app/components/member/ChamberEditModal.vue?vue&type=script&setup=true&lang.ts
var ChamberEditModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ChamberEditModal",
	__ssrInlineRender: true,
	props: {
		show: { type: Boolean },
		editData: {}
	},
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		useChamberStore();
		const addressStore = useAddressStore();
		const chamberForm = ref({
			id: 0,
			member_id: 0,
			chamber_name: "",
			institute: "",
			division_id: null,
			district_id: null,
			area_id: null,
			schedule: "",
			serial_contact: ""
		});
		watch(() => props.editData, async (data) => {
			if (data) {
				chamberForm.value = { ...data };
				await addressStore.fetchDivisions();
				if (data.division_id) await addressStore.fetchDistricts(data.division_id);
				if (data.district_id) await addressStore.fetchAreas(data.district_id);
			}
		}, { immediate: true });
		watch(() => chamberForm.value.division_id, async (divisionId, prevDivisionId) => {
			if (divisionId && divisionId !== prevDivisionId) {
				await addressStore.fetchDistricts(divisionId);
				if (!addressStore.districts.some((d) => d.id === chamberForm.value.district_id)) {
					chamberForm.value.district_id = null;
					chamberForm.value.area_id = null;
				}
			}
		});
		watch(() => chamberForm.value.district_id, async (districtId, prevDistrictId) => {
			if (districtId && districtId !== prevDistrictId) {
				await addressStore.fetchAreas(districtId);
				if (!addressStore.areas.some((a) => a.id === chamberForm.value.area_id)) chamberForm.value.area_id = null;
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (__props.show) {
					_push(`<div class="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink-950/60 px-4 py-8 backdrop-blur-xs"><div class="relative w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl md:p-8"><h2 class="pr-10 text-xl font-extrabold text-ink-900">Edit Chamber</h2><button type="button" aria-label="Close" class="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-ink-50 hover:text-brand-600"><i class="far fa-times text-lg"></i></button><form class="mt-5 space-y-4"><div><label class="ui-label">Chamber Name (Short)</label><input${ssrRenderAttr("value", unref(chamberForm).chamber_name)} type="text" class="ui-input"></div><div><label class="ui-label">Institute/Hospital/Diagnostic Center</label><input${ssrRenderAttr("value", unref(chamberForm).institute)} type="text" class="ui-input"></div><div><label class="ui-label">Division</label><select class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(unref(chamberForm).division_id) ? ssrLooseContain(unref(chamberForm).division_id, "") : ssrLooseEqual(unref(chamberForm).division_id, "")) ? " selected" : ""}>Select Division</option><!--[-->`);
					ssrRenderList(unref(addressStore).divisions, (division) => {
						_push(`<option${ssrRenderAttr("value", division.id)}${includeBooleanAttr(Array.isArray(unref(chamberForm).division_id) ? ssrLooseContain(unref(chamberForm).division_id, division.id) : ssrLooseEqual(unref(chamberForm).division_id, division.id)) ? " selected" : ""}>${ssrInterpolate(division.en_name)} - (${ssrInterpolate(division.name)}) </option>`);
					});
					_push(`<!--]--></select></div>`);
					if (unref(chamberForm).division_id) {
						_push(`<div><label class="ui-label">District</label><select class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(unref(chamberForm).district_id) ? ssrLooseContain(unref(chamberForm).district_id, "") : ssrLooseEqual(unref(chamberForm).district_id, "")) ? " selected" : ""}>Select District</option>`);
						if (unref(addressStore).districts.length) {
							_push(`<!--[-->`);
							ssrRenderList(unref(addressStore).districts, (district) => {
								_push(`<option${ssrRenderAttr("value", district.id)}${includeBooleanAttr(Array.isArray(unref(chamberForm).district_id) ? ssrLooseContain(unref(chamberForm).district_id, district.id) : ssrLooseEqual(unref(chamberForm).district_id, district.id)) ? " selected" : ""}>${ssrInterpolate(district.en_name)} - (${ssrInterpolate(district.name)}) </option>`);
							});
							_push(`<!--]-->`);
						} else _push(`<option value="" disabled${includeBooleanAttr(Array.isArray(unref(chamberForm).district_id) ? ssrLooseContain(unref(chamberForm).district_id, "") : ssrLooseEqual(unref(chamberForm).district_id, "")) ? " selected" : ""}>Loading districts...</option>`);
						_push(`</select></div>`);
					} else _push(`<!---->`);
					if (unref(chamberForm).district_id) {
						_push(`<div><label class="ui-label">Area / Upazila</label><select class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(unref(chamberForm).area_id) ? ssrLooseContain(unref(chamberForm).area_id, "") : ssrLooseEqual(unref(chamberForm).area_id, "")) ? " selected" : ""}>Select Area</option>`);
						if (unref(addressStore).areas.length) {
							_push(`<!--[-->`);
							ssrRenderList(unref(addressStore).areas, (area) => {
								_push(`<option${ssrRenderAttr("value", area.id)}${includeBooleanAttr(Array.isArray(unref(chamberForm).area_id) ? ssrLooseContain(unref(chamberForm).area_id, area.id) : ssrLooseEqual(unref(chamberForm).area_id, area.id)) ? " selected" : ""}>${ssrInterpolate(area.en_name)} - (${ssrInterpolate(area.name)}) </option>`);
							});
							_push(`<!--]-->`);
						} else _push(`<option value="" disabled${includeBooleanAttr(Array.isArray(unref(chamberForm).area_id) ? ssrLooseContain(unref(chamberForm).area_id, "") : ssrLooseEqual(unref(chamberForm).area_id, "")) ? " selected" : ""}>Loading areas...</option>`);
						_push(`</select></div>`);
					} else _push(`<!---->`);
					_push(`<div><label class="ui-label">Schedule</label><input${ssrRenderAttr("value", unref(chamberForm).schedule)} type="text" class="ui-input"></div><div><label class="ui-label">Serial Contact</label><input${ssrRenderAttr("value", unref(chamberForm).serial_contact)} type="text" class="ui-input"></div><div class="flex items-center justify-center pt-2"><button type="submit" class="ui-btn-primary px-8">Update</button></div></form></div></div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
// app/components/member/ChamberEditModal.vue
var _sfc_setup$2 = ChamberEditModal_vue_vue_type_script_setup_true_lang_default.setup;
ChamberEditModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/member/ChamberEditModal.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var ChamberEditModal_default = Object.assign(ChamberEditModal_vue_vue_type_script_setup_true_lang_default, { __name: "MemberChamberEditModal" });
// app/components/member/ForLifeModal.vue?vue&type=script&setup=true&lang.ts
var ForLifeModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ForLifeModal",
	__ssrInlineRender: true,
	props: {
		member: {},
		show: { type: Boolean }
	},
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		useRouter();
		useMemberStore();
		const loading = ref(false);
		const formError = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (__props.show) {
					_push(`<div class="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-ink-950/60 px-4 py-8 backdrop-blur-xs"><div class="relative w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl md:p-8"><h2 class="pr-10 text-xl font-extrabold text-ink-900">Add Attachment</h2><button type="button" aria-label="Close" class="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-ink-50 hover:text-brand-600"><i class="far fa-times text-lg"></i></button><div class="mt-4">`);
					if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
					else {
						_push(`<form class="space-y-5"><h4 class="text-base font-bold text-ink-900">Upload the required documents</h4>`);
						if (unref(formError)) _push(`<div class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">${ssrInterpolate(unref(formError))}</div>`);
						else _push(`<!---->`);
						_push(`<div><label class="ui-label"> FCPS/MD Certificate <span class="text-brand-600">*</span></label><input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="ui-input">`);
						if (__props.member.member_type === "Life Member" && __props.member.attachments?.fcps_or_md_certificate) _push(`<div class="mt-1.5 text-sm"><p class="text-ink-600">Already uploaded:</p><a${ssrRenderAttr("href", __props.member.attachments.fcps_or_md_certificate)} target="_blank" class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View Existing </a></div>`);
						else _push(`<!---->`);
						_push(`</div><div class="flex justify-center"><button type="submit" class="ui-btn-primary px-8"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>${ssrInterpolate(unref(loading) ? "Uploading..." : "Submit Attachments")}</button></div></form>`);
					}
					_push(`</div></div></div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
// app/components/member/ForLifeModal.vue
var _sfc_setup$1 = ForLifeModal_vue_vue_type_script_setup_true_lang_default.setup;
ForLifeModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/member/ForLifeModal.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ForLifeModal_default = Object.assign(ForLifeModal_vue_vue_type_script_setup_true_lang_default, { __name: "MemberForLifeModal" });
// app/components/member/Details.vue?vue&type=script&setup=true&lang.ts
var Details_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Details",
	__ssrInlineRender: true,
	props: {
		member: {},
		paymentUrl: {},
		attachmentUrl: {}
	},
	setup(__props) {
		useUserStore();
		const uploading = ref(false);
		const isLifeMemberModalOpen = ref(__props.member.showLifeModal ? __props.member.showLifeModal : false);
		const photoStamp = ref(0);
		const isAddModalOpen = ref(false);
		const selectedChamber = ref(null);
		const isEditModalOpen = ref(false);
		const closeEditModal = () => {
			selectedChamber.value = null;
			isEditModalOpen.value = false;
		};
		const closeAddModal = () => {
			isAddModalOpen.value = false;
		};
		const closeLifeMemberModal = () => {
			isLifeMemberModalOpen.value = false;
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="space-y-6"><section class="relative overflow-hidden rounded-3xl bg-ink-900 p-5 text-white md:p-8"><div class="absolute -right-20 -top-28 size-80 rounded-full bg-brand-600/30 blur-3xl"></div><div class="absolute inset-0 opacity-[0.08]" style="background-image:radial-gradient(#fff 1px, transparent 1px);background-size:22px 22px;"></div><div class="relative flex flex-col items-center gap-5 md:flex-row md:items-center md:gap-7">`);
			if (__props.member?.user.photo) {
				_push(`<div class="group relative size-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-lg"><img${ssrRenderAttr("src", __props.member?.user.photo + (unref(photoStamp) ? "?t=" + unref(photoStamp) : ""))} alt="Profile Photo" class="size-full rounded-full object-cover"><input type="file" accept="image/*" class="hidden"><div class="absolute bottom-0 left-0 w-full bg-ink-950/70 py-1 text-center text-white opacity-60 transition-opacity duration-300 group-hover:opacity-100"><button type="button" aria-label="Change photo" class="inline-flex items-center justify-center gap-1 text-sm font-medium">`);
				if (!unref(uploading)) _push(`<i class="far fa-camera text-lg"></i>`);
				else _push(`<i class="far fa-spinner fa-spin text-lg"></i>`);
				_push(`</button></div></div>`);
			} else _push(`<!---->`);
			_push(`<div class="min-w-0 text-center md:text-left"><h2 class="text-2xl font-extrabold md:pr-24">${ssrInterpolate(__props.member.user?.name || "N/A")}</h2><p class="mt-0.5 text-sm font-semibold text-brand-300">${ssrInterpolate(__props.member.user?.designation || "Member")}</p><div class="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-ink-100 md:justify-start"><div class="flex items-center gap-2"><i class="far fa-user-tag text-brand-300"></i><span>${ssrInterpolate(__props.member?.member_type || "N/A")}</span>`);
			if (__props.member.member_type === "General Member" && __props.member.days_left !== null && __props.member.status === "Active" && __props.member.days_left > 0) _push(`<span> (Validity: ${ssrInterpolate(__props.member.days_left)} days) </span>`);
			else _push(`<!---->`);
			_push(`</div><div class="flex items-center gap-2"><i class="far fa-phone text-brand-300"></i><span>${ssrInterpolate(__props.member.user?.phone || "N/A")}</span></div><div class="flex min-w-0 items-center gap-2"><i class="far fa-envelope text-brand-300"></i><span class="break-all">${ssrInterpolate(__props.member.user?.email || "N/A")}</span></div><div class="flex items-center gap-2"><i class="far fa-id-card text-brand-300"></i><span>BMDC: ${ssrInterpolate(__props.member.bmdc_reg_no || "N/A")}</span></div></div>`);
			if (__props.member.member_type === "General Member") _push(`<div class="mt-4"><button type="button" class="ui-btn-ghost-dark"> Want to be a life member? </button></div>`);
			else _push(`<!---->`);
			_push(`</div></div><div class="relative mt-4 flex justify-center md:absolute md:right-8 md:top-8 md:mt-0"><span class="${ssrRenderClass([{
				"bg-green-500 text-white": __props.member.status === "Active",
				"bg-amber-400 text-ink-950": __props.member.status === "Pending",
				"bg-red-500 text-white": __props.member.status === "Inactive"
			}, "inline-block rounded-full px-3 py-1 text-xs font-bold"])}">${ssrInterpolate(__props.member.status || "Unknown")}</span></div></section><div class="grid grid-cols-1 gap-6 lg:grid-cols-2"><div class="space-y-6"><section class="ui-card p-5 md:p-6"><h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900"><i class="far fa-user-circle text-brand-600"></i> Personal Information </h3><hr class="my-3 border-ink-100"><dl class="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Date of Birth</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.date_of_birth ? new Date(__props.member.date_of_birth).toLocaleDateString("en-GB") : "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Gender</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.gender || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Father&#39;s Name</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.father_name || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Mother&#39;s Name</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.mother_name || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Marital Status</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.marital_status || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Spouse Name</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.spouse_name || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">National ID No</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.national_id_no || "N/A")}</dd></div></dl></section><section class="ui-card p-5 md:p-6"><h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900"><i class="far fa-map-marker-alt text-brand-600"></i> Address Information </h3><hr class="my-3 border-ink-100"><dl class="space-y-4"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Mailing Address</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.mailing_address || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Permanent Address</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.permanent_address || "N/A")}</dd></div></dl></section></div><div class="space-y-6"><section class="ui-card p-5 md:p-6"><h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900"><i class="far fa-briefcase text-brand-600"></i> Professional Information </h3><hr class="my-3 border-ink-100"><dl class="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Designation</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member?.user?.designation || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Institute Name</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member?.user?.institute?.name || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Specialty</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.specialty || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Field of Special Interest</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.field_of_special_interest || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">BMDC Reg No</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.bmdc_reg_no || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">ORCID ID</dt><dd class="mt-0.5 break-all font-semibold text-ink-900">${ssrInterpolate(__props.member.orchid_id || "N/A")}</dd></div></dl></section><section class="ui-card p-5 md:p-6"><h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900"><i class="far fa-info-circle text-brand-600"></i> Additional Information </h3><hr class="my-3 border-ink-100"><dl class="space-y-4"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Member of Other Societies</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.member_of_other_society || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Number of Publications</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member.number_of_publications || "N/A")}</dd></div></dl></section></div></div>`);
			if (__props.member.education_info && __props.member.education_info.length) {
				_push(`<section class="ui-card p-5 md:p-6"><h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900"><i class="far fa-graduation-cap text-brand-600"></i> Educational Information </h3><div class="mt-4 overflow-x-auto rounded-xl border border-ink-100"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th scope="col" class="px-4 py-3">#</th><th scope="col" class="px-4 py-3">Degree</th><th scope="col" class="px-4 py-3">Institute</th><th scope="col" class="px-4 py-3">Year</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(__props.member.education_info, (edu, index) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="whitespace-nowrap px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(edu.degree)}</td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(edu.institute)}</td><td class="whitespace-nowrap px-4 py-3 text-ink-700">${ssrInterpolate(edu.year)}</td></tr>`);
				});
				_push(`<!--]--></tbody></table></div></section>`);
			} else _push(`<!---->`);
			_push(`<section class="ui-card p-5 md:p-6"><div class="flex items-center justify-between gap-3"><h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900"><i class="far fa-hospital text-brand-600"></i> Chamber Information </h3><button type="button" class="flex size-10 items-center justify-center rounded-full text-green-600 transition-colors hover:bg-green-50" title="Add Chamber" aria-label="Add Chamber"><i class="far fa-plus-circle text-xl"></i></button></div>`);
			if (__props.member.chambers && __props.member.chambers.length) {
				_push(`<div class="mt-4 overflow-x-auto rounded-xl border border-ink-100"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Chamber Name</th><th class="px-4 py-3">Institute/Hospital/Diagnostic Center</th><th class="px-4 py-3">District</th><th class="px-4 py-3">Area</th><th class="px-4 py-3">Schedule</th><th class="px-4 py-3">Serial Contact</th><th class="px-4 py-3 text-right">Action</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(__props.member.chambers, (chamber, index) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="whitespace-nowrap px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(index + 1)}</td><td class="whitespace-nowrap px-4 py-3 text-ink-700">${ssrInterpolate(chamber.chamber_name || "N/A")}</td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(chamber.institute || "N/A")}</td><td class="whitespace-nowrap px-4 py-3 text-ink-700">${ssrInterpolate(chamber.district?.en_name || "N/A")}</td><td class="whitespace-nowrap px-4 py-3 text-ink-700">${ssrInterpolate(chamber.area?.en_name || "N/A")}</td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(chamber.schedule || "N/A")}</td><td class="whitespace-nowrap px-4 py-3 text-ink-700">${ssrInterpolate(chamber.serial_contact || "N/A")}</td><td class="px-4 py-3 text-right"><button type="button" class="flex size-8 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-600" title="Edit" aria-label="Edit chamber"><i class="far fa-edit"></i></button></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div>`);
			} else _push(`<p class="mt-4 py-4 text-center text-sm italic text-ink-600"> No chamber found for this member. </p>`);
			_push(`</section><section class="ui-card p-5 md:p-6"><div class="flex items-center justify-between gap-3"><h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900"><i class="far fa-money-check-alt text-brand-600"></i> Payment Information </h3>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: __props.paymentUrl,
				class: "ui-btn-outline px-4 py-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
					else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
				}),
				_: 1
			}, _parent));
			_push(`</div><hr class="my-3 border-ink-100">`);
			if (!(__props.member?.already_member?.is_member === true && __props.member?.already_member?.type === __props.member?.member_type)) {
				_push(`<div>`);
				if (__props.member?.payment_info) {
					_push(`<dl class="grid gap-4 md:grid-cols-2"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Amount</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member?.payment_info.amount)} ${ssrInterpolate(__props.member?.payment_info.currency)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Method</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member?.payment_info.method)}</dd></div>`);
					if (__props.member?.payment_info.reference) _push(`<div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Reference</dt><dd class="mt-0.5 break-all font-semibold text-ink-900">${ssrInterpolate(__props.member?.payment_info.reference)}</dd></div>`);
					else _push(`<!---->`);
					_push(`<div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Paid At</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(new Date(__props.member?.payment_info.paid_at).toLocaleDateString("en-GB"))}</dd></div>`);
					if (__props.member?.payment_info.meta?.sender_info) _push(`<div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Sender Info</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(__props.member?.payment_info.meta.sender_info)}</dd></div>`);
					else _push(`<!---->`);
					if (__props.member?.payment_info.attachment_url) _push(`<div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Attachment</dt><dd class="mt-0.5"><a${ssrRenderAttr("href", __props.member?.payment_info.attachment_url)} target="_blank" class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View Receipt </a></dd></div>`);
					else _push(`<!---->`);
					_push(`</dl>`);
				} else {
					_push(`<div class="text-center text-sm italic text-ink-600"><p>No payment information submitted yet.</p>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: __props.paymentUrl,
						class: "mt-2 inline-block font-bold not-italic text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(` Click here to submit payment `);
							else return [createTextVNode(" Click here to submit payment ")];
						}),
						_: 1
					}, _parent));
					_push(`</div>`);
				}
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`<div class="mt-4 space-y-1 text-sm text-ink-800"><p><span class="font-bold">Already Member:</span> ${ssrInterpolate(__props.member?.already_member?.is_member ? "Yes" : "No")}</p>`);
			if (__props.member?.already_member?.is_member) _push(`<p><span class="font-bold">Previous Type:</span> ${ssrInterpolate(__props.member?.already_member?.type)}</p>`);
			else _push(`<!---->`);
			_push(`<p><span class="font-bold">Current Type:</span> ${ssrInterpolate(__props.member?.member_type)}</p></div></section><section class="ui-card p-5 md:p-6"><div class="flex items-center justify-between gap-3"><h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900"><i class="far fa-paperclip text-brand-600"></i> Attachments </h3>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: __props.attachmentUrl,
				class: "ui-btn-outline px-4 py-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
					else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
				}),
				_: 1
			}, _parent));
			_push(`</div><hr class="my-3 border-ink-100">`);
			if (__props.member.attachments && Object.keys(__props.member.attachments).length) {
				_push(`<div class="grid gap-4"><div><p class="text-xs font-bold uppercase tracking-wide text-ink-600">BMDC Certificate</p><p class="mt-0.5 font-semibold">`);
				if (__props.member.attachments.bmdc_certificate) _push(`<a${ssrRenderAttr("href", __props.member.attachments.bmdc_certificate)} target="_blank" class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View Document </a>`);
				else _push(`<span class="text-ink-400">Not Submitted</span>`);
				_push(`</p></div>`);
				if (__props.member.member_type === "Life Member") {
					_push(`<div><p class="text-xs font-bold uppercase tracking-wide text-ink-600">FCPS/MD Certificate</p><p class="mt-0.5 font-semibold">`);
					if (__props.member.attachments.fcps_or_md_certificate) _push(`<a${ssrRenderAttr("href", __props.member.attachments.fcps_or_md_certificate)} target="_blank" class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View Document </a>`);
					else _push(`<span class="text-ink-400">Not Submitted</span>`);
					_push(`</p></div>`);
				} else if (__props.member.member_type === "General Member") {
					_push(`<div><p class="text-xs font-bold uppercase tracking-wide text-ink-600"> FCPS Part 1 Congratulations Letter / MD Joining Letter </p><p class="mt-0.5 font-semibold">`);
					if (__props.member.attachments.fcps_or_md_letter) _push(`<a${ssrRenderAttr("href", __props.member.attachments.fcps_or_md_letter)} target="_blank" class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View Document </a>`);
					else _push(`<span class="text-ink-400">Not Submitted</span>`);
					_push(`</p></div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			} else {
				_push(`<div class="text-center text-sm italic text-ink-600"><p>No attachment submitted yet.</p>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: __props.attachmentUrl,
					class: "mt-2 inline-block font-bold not-italic text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Click here to submit attachments `);
						else return [createTextVNode(" Click here to submit attachments ")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			_push(`</section></div>`);
			_push(ssrRenderComponent(ChamberAddModal_default, {
				show: unref(isAddModalOpen),
				memberId: __props.member.id,
				onClose: closeAddModal
			}, null, _parent));
			_push(ssrRenderComponent(ChamberEditModal_default, {
				show: unref(isEditModalOpen),
				editData: unref(selectedChamber),
				onClose: closeEditModal
			}, null, _parent));
			_push(ssrRenderComponent(ForLifeModal_default, {
				show: unref(isLifeMemberModalOpen),
				member: __props.member,
				onClose: closeLifeMemberModal
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
// app/components/member/Details.vue
var _sfc_setup = Details_vue_vue_type_script_setup_true_lang_default.setup;
Details_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/member/Details.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Details_default = Object.assign(Details_vue_vue_type_script_setup_true_lang_default, { __name: "MemberDetails" });

export { Details_default as D, ForLifeModal_default as F };
//# sourceMappingURL=Details-B1q4-b6k.mjs.map
