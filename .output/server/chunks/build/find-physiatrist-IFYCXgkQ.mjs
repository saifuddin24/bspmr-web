import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { u as useChamberStore, a as useAddressStore } from './address-ByHI_fu7.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, g as ssrRenderComponent, I as watch, x as ssrRenderAttrs, a7 as ssrRenderClass, Z as ssrRenderAttr, $ as includeBooleanAttr, u as unref, a0 as ssrLooseContain, a1 as ssrLooseEqual, _ as ssrInterpolate, D as ref, X as useSSRContext } from '../_/vue.mjs';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import '../virtual/entry.mjs';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'nostics';
import 'devalue';
import 'nostics/formatters/ansi';
import 'vue-router';
import 'pinia';
import 'unhead/utils';
import 'axios';

// app/components/chamber/ChamberFind.vue?vue&type=script&setup=true&lang.ts
var selectClass = "w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm text-ink-900 transition focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-ink-50 disabled:text-ink-300";
var ChamberFind_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ChamberFind",
	__ssrInlineRender: true,
	setup(__props) {
		const chamberStore = useChamberStore();
		const addressStore = useAddressStore();
		const filters = ref({
			division_id: void 0,
			district_id: void 0,
			area_id: void 0
		});
		const searched = ref(false);
		watch(() => filters.value.division_id, (newVal) => {
			if (newVal) {
				addressStore.fetchDistricts(newVal);
				filters.value.district_id = void 0;
				filters.value.area_id = void 0;
			} else {
				addressStore.districts = [];
				addressStore.areas = [];
			}
		});
		watch(() => filters.value.district_id, (newVal) => {
			if (newVal) {
				addressStore.fetchAreas(newVal);
				filters.value.area_id = void 0;
			} else addressStore.areas = [];
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="mx-auto max-w-5xl rounded-3xl border border-ink-100 bg-white p-5 shadow-xl shadow-ink-900/5 md:p-8"><div class="grid gap-4 md:grid-cols-3"><div><label for="division" class="mb-1.5 block text-sm font-semibold text-ink-800">Division</label><select id="division" class="${ssrRenderClass(selectClass)}"><option${ssrRenderAttr("value", void 0)}${includeBooleanAttr(Array.isArray(unref(filters).division_id) ? ssrLooseContain(unref(filters).division_id, void 0) : ssrLooseEqual(unref(filters).division_id, void 0)) ? " selected" : ""}>Select Division</option><!--[-->`);
			ssrRenderList(unref(addressStore).divisions, (d) => {
				_push(`<option${ssrRenderAttr("value", d.id)}${includeBooleanAttr(Array.isArray(unref(filters).division_id) ? ssrLooseContain(unref(filters).division_id, d.id) : ssrLooseEqual(unref(filters).division_id, d.id)) ? " selected" : ""}>${ssrInterpolate(d.name)}</option>`);
			});
			_push(`<!--]--></select></div><div><label for="district" class="mb-1.5 block text-sm font-semibold text-ink-800">District</label><select id="district"${includeBooleanAttr(!unref(filters).division_id || unref(addressStore).loading) ? " disabled" : ""} class="${ssrRenderClass(selectClass)}"><option${ssrRenderAttr("value", void 0)}${includeBooleanAttr(Array.isArray(unref(filters).district_id) ? ssrLooseContain(unref(filters).district_id, void 0) : ssrLooseEqual(unref(filters).district_id, void 0)) ? " selected" : ""}>Select District</option><!--[-->`);
			ssrRenderList(unref(addressStore).districts, (d) => {
				_push(`<option${ssrRenderAttr("value", d.id)}${includeBooleanAttr(Array.isArray(unref(filters).district_id) ? ssrLooseContain(unref(filters).district_id, d.id) : ssrLooseEqual(unref(filters).district_id, d.id)) ? " selected" : ""}>${ssrInterpolate(d.name)}</option>`);
			});
			_push(`<!--]--></select></div><div><label for="area" class="mb-1.5 block text-sm font-semibold text-ink-800">Area</label><select id="area"${includeBooleanAttr(!unref(filters).district_id || unref(addressStore).loading) ? " disabled" : ""} class="${ssrRenderClass(selectClass)}"><option${ssrRenderAttr("value", void 0)}${includeBooleanAttr(Array.isArray(unref(filters).area_id) ? ssrLooseContain(unref(filters).area_id, void 0) : ssrLooseEqual(unref(filters).area_id, void 0)) ? " selected" : ""}>Select Area</option><!--[-->`);
			ssrRenderList(unref(addressStore).areas, (a) => {
				_push(`<option${ssrRenderAttr("value", a.id)}${includeBooleanAttr(Array.isArray(unref(filters).area_id) ? ssrLooseContain(unref(filters).area_id, a.id) : ssrLooseEqual(unref(filters).area_id, a.id)) ? " selected" : ""}>${ssrInterpolate(a.name)}</option>`);
			});
			_push(`<!--]--></select></div></div><div class="mt-6 flex justify-end gap-3"><button type="button" class="rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink-700 transition-colors hover:bg-ink-100"> Clear </button><button type="button"${includeBooleanAttr(unref(chamberStore).loading) ? " disabled" : ""} class="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60">`);
			if (unref(chamberStore).loading) _push(`<!--[--><i class="fas fa-spinner fa-spin"></i> Searching... <!--]-->`);
			else _push(`<!--[--><i class="far fa-search text-xs"></i> Search <!--]-->`);
			_push(`</button></div></div>`);
			if (unref(chamberStore).error) _push(`<div class="mx-auto mt-6 flex max-w-5xl items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><i class="far fa-exclamation-circle text-red-500"></i> ${ssrInterpolate(unref(chamberStore).error)}</div>`);
			else _push(`<!---->`);
			if (unref(chamberStore).chambers.length > 0) {
				_push(`<div class="mt-10"><div class="mb-5 flex items-center justify-between"><h3 class="text-xl font-bold text-ink-950">Search Results</h3><span class="text-sm text-ink-500">${ssrInterpolate(unref(chamberStore).chambers.length)} results found</span></div><div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(chamberStore).chambers, (chamber) => {
					_push(`<article class="rounded-2xl border border-ink-100 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-ink-900/5">`);
					if (chamber.doctor) {
						_push(`<div class="flex items-center gap-4">`);
						if (chamber.doctor.photo) _push(`<img${ssrRenderAttr("src", chamber.doctor.photo)} alt="Doctor Photo" class="size-14 rounded-full border border-ink-100 object-cover">`);
						else _push(`<!---->`);
						_push(`<div class="min-w-0"><h4 class="font-bold text-ink-950">${ssrInterpolate(chamber.doctor.name)}</h4><p class="text-sm text-ink-600">${ssrInterpolate(chamber.doctor.designation)}</p><p class="text-sm text-ink-500">${ssrInterpolate(chamber.doctor.institute)}</p></div></div>`);
					} else _push(`<!---->`);
					_push(`<div class="mt-5 space-y-3 border-t border-ink-100 pt-5 text-sm text-ink-700"><p class="text-xs font-bold uppercase tracking-wider text-brand-600">Chamber details</p>`);
					if (chamber.chamber_name) _push(`<p class="flex gap-3"><i class="far fa-hospital mt-0.5 w-4 text-ink-400"></i>${ssrInterpolate(chamber.chamber_name)}</p>`);
					else _push(`<!---->`);
					if (chamber.institute) _push(`<p class="flex gap-3"><i class="far fa-hospital mt-0.5 w-4 text-ink-400"></i>${ssrInterpolate(chamber.institute)}</p>`);
					else _push(`<!---->`);
					_push(`<p class="flex gap-3"><i class="far fa-clock mt-0.5 w-4 text-ink-400"></i> ${ssrInterpolate(chamber.schedule || "Schedule not available")}</p><p class="flex gap-3"><i class="far fa-phone-alt mt-0.5 w-4 text-ink-400"></i> ${ssrInterpolate(chamber.serial_contact || "Contact not available")}</p><p class="flex gap-3"><i class="far fa-map-marker-alt mt-0.5 w-4 text-ink-400"></i> ${ssrInterpolate(chamber.division?.name || "N/A")} &gt; ${ssrInterpolate(chamber.district?.name || "N/A")} &gt; ${ssrInterpolate(chamber.area?.name || "N/A")}</p></div></article>`);
				});
				_push(`<!--]--></div></div>`);
			} else if (unref(searched) && !unref(chamberStore).loading && unref(chamberStore).chambers.length === 0) _push(`<div class="mx-auto mt-10 max-w-5xl rounded-2xl border border-dashed border-ink-200 bg-white py-12 text-center"><i class="far fa-search-location text-3xl text-ink-300"></i><h3 class="mt-3 font-semibold text-ink-900">No physiatrists found</h3><p class="mt-1 text-sm text-ink-500"> Try adjusting your search criteria or broaden your search </p><button type="button" class="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"><i class="far fa-times text-xs"></i> Clear filters </button></div>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/chamber/ChamberFind.vue
var _sfc_setup$1 = ChamberFind_vue_vue_type_script_setup_true_lang_default.setup;
ChamberFind_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/chamber/ChamberFind.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ChamberFind_default = Object.assign(ChamberFind_vue_vue_type_script_setup_true_lang_default, { __name: "ChamberFind" });
// app/pages/find-physiatrist/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Directory",
				title: "Find a Physiatrist",
				subtitle: "Search for physiatrists by location",
				crumbs: [{ label: "Find a Physiatrist" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			_push(ssrRenderComponent(ChamberFind_default, null, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/find-physiatrist/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/find-physiatrist/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var find_physiatrist_default = index_vue_vue_type_script_setup_true_lang_default;

export { find_physiatrist_default as default };
//# sourceMappingURL=find-physiatrist-IFYCXgkQ.mjs.map
