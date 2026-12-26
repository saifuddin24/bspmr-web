import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { F as Field_default } from './Field-B5UEEx2S.mjs';
import { I as ImageUpload_default } from './ImageUpload-Dx9DGjDp.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, u as unref, Z as ssrRenderAttr, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, _ as ssrInterpolate, g as ssrRenderComponent, a7 as ssrRenderClass, y as withCtx, ag as ssrRenderDynamicModel, ac as withDirectives, aa as openBlock, ab as createBlock, ae as vModelText, Y as Fragment, a3 as toDisplayString, ad as vModelSelect, j as createVNode, ai as vModelCheckbox, a2 as createTextVNode, N as createCommentVNode, al as vModelDynamic, a9 as withModifiers, D as ref, E as computed, am as useModel, X as useSSRContext } from '../_/vue.mjs';

// app/components/conf-admin/FormFieldsEditor.vue?vue&type=script&setup=true&lang.ts
var iconBtn = "flex size-10 shrink-0 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-600 transition-colors hover:border-ink-900 hover:text-ink-900";
var FormFieldsEditor_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FormFieldsEditor",
	__ssrInlineRender: true,
	props: {
		"modelValue": { default: () => [] },
		"modelModifiers": {}
	},
	emits: ["update:modelValue"],
	setup(__props) {
		const fields = useModel(__props, "modelValue");
		const types = [
			{
				value: "text",
				label: "Short text"
			},
			{
				value: "textarea",
				label: "Long text"
			},
			{
				value: "number",
				label: "Number"
			},
			{
				value: "date",
				label: "Date"
			},
			{
				value: "select",
				label: "Dropdown"
			},
			{
				value: "file",
				label: "File upload (PDF/DOC/JPG/PNG, max 10MB)"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-3" }, _attrs))}><p class="text-xs text-ink-500">Name, mobile and email are always asked. Add the extra questions for this award below.</p><!--[-->`);
			ssrRenderList(fields.value, (field, i) => {
				_push(`<div class="space-y-2 rounded-xl border border-ink-100 bg-ink-50 p-3"><div class="flex flex-wrap items-center gap-2"><input${ssrRenderAttr("value", field.label)} class="ui-input min-w-0 flex-1 basis-48 !bg-white" placeholder="Question, e.g. Title of paper"><select class="ui-input !bg-white md:!w-56"><!--[-->`);
				ssrRenderList(types, (t) => {
					_push(`<option${ssrRenderAttr("value", t.value)}${includeBooleanAttr(Array.isArray(field.type) ? ssrLooseContain(field.type, t.value) : ssrLooseEqual(field.type, t.value)) ? " selected" : ""}>${ssrInterpolate(t.label)}</option>`);
				});
				_push(`<!--]--></select><label class="flex items-center gap-1.5 text-sm font-semibold text-ink-700"><input${ssrRenderDynamicModel("checkbox", field.required, void 0)} type="checkbox" class="size-4 accent-brand-600"> Required </label><button type="button" class="${ssrRenderClass(iconBtn)}" aria-label="Move up" title="Up"><i class="far fa-arrow-up"></i></button><button type="button" class="${ssrRenderClass(iconBtn)}" aria-label="Move down" title="Down"><i class="far fa-arrow-down"></i></button><button type="button" class="${ssrRenderClass([iconBtn, "!text-red-600 hover:!border-red-600"])}" aria-label="Remove" title="Remove"><i class="far fa-times"></i></button></div>`);
				if (field.type === "select") _push(`<textarea rows="3" class="ui-input !bg-white" placeholder="Options, one per line">${ssrInterpolate(field.options)}</textarea>`);
				else _push(`<!---->`);
				_push(`<input${ssrRenderAttr("value", field.hint)} class="ui-input !bg-white" placeholder="Help text (optional)"></div>`);
			});
			_push(`<!--]--><button type="button" class="text-sm font-bold text-brand-700 hover:underline"><i class="far fa-plus"></i> Add question </button></div>`);
		};
	}
});
// app/components/conf-admin/FormFieldsEditor.vue
var _sfc_setup$1 = FormFieldsEditor_vue_vue_type_script_setup_true_lang_default.setup;
FormFieldsEditor_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/conf-admin/FormFieldsEditor.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FormFieldsEditor_default = Object.assign(FormFieldsEditor_vue_vue_type_script_setup_true_lang_default, { __name: "ConfAdminFormFieldsEditor" });
// app/components/conf-admin/ItemManager.vue?vue&type=script&setup=true&lang.ts
var ItemManager_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ItemManager",
	__ssrInlineRender: true,
	props: {
		conferenceId: {},
		type: {},
		title: {},
		fields: {},
		summary: { type: Function },
		sortable: { type: Boolean },
		groupBy: { type: Function },
		subGroupBy: { type: Function },
		groupOrder: {},
		itemFilter: { type: Function },
		defaults: {}
	},
	setup(__props) {
		const props = __props;
		const { api, base, errorMessage, fieldErrors } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const items = ref([]);
		const speakers = ref([]);
		const loading = ref(true);
		const url = computed(() => `${base}/conferences/${props.conferenceId}/items/${props.type}`);
		async function load() {
			loading.value = true;
			try {
				const { data } = await api.get(url.value);
				items.value = props.itemFilter ? data.filter(props.itemFilter) : data;
				if (props.fields.some((f) => f.type === "speakers")) {
					const res = await api.get(`${base}/conferences/${props.conferenceId}/items/speakers`);
					speakers.value = res.data;
				}
			} catch (error) {
				$swal.fire("Error", errorMessage(error), "error");
			} finally {
				loading.value = false;
			}
		}
		const search = ref("");
		const groupFilter = ref("");
		const filtering = computed(() => Boolean(search.value.trim() || groupFilter.value));
		const groupOptions = computed(() => props.groupBy ? [...new Set(items.value.map((i) => props.groupBy(i)))] : []);
		const visibleItems = computed(() => {
			const term = search.value.trim().toLowerCase();
			return items.value.filter((item) => {
				if (groupFilter.value && props.groupBy?.(item) !== groupFilter.value) return false;
				if (!term) return true;
				const sum = props.summary(item);
				return [
					sum.title,
					sum.subtitle,
					props.groupBy?.(item),
					props.subGroupBy?.(item)
				].join(" ").toLowerCase().includes(term);
			});
		});
		const leaves = computed(() => {
			const map = /* @__PURE__ */ new Map();
			for (const item of visibleItems.value) {
				const key = `${props.groupBy?.(item) ?? ""}\u0000${props.subGroupBy?.(item) ?? ""}`;
				if (!map.has(key)) map.set(key, {
					key,
					items: []
				});
				map.get(key).items.push(item);
			}
			return [...map.values()];
		});
		const groups = computed(() => {
			const result = [];
			for (const leaf of leaves.value) {
				const [title, sub] = leaf.key.split("\0");
				let group = result.find((g) => g.title === title);
				if (!group) result.push(group = {
					title,
					leaves: []
				});
				group.leaves.push({
					title: sub,
					key: leaf.key
				});
			}
			const order = props.groupOrder || [];
			const rank = (title) => order.includes(title) ? order.indexOf(title) : order.length;
			return result.sort((a, b) => rank(a.title) - rank(b.title));
		});
		const leafItems = (key) => leaves.value.find((l) => l.key === key)?.items ?? [];
		const comboOptions = (field) => {
			const known = field.options || [];
			const custom = [...new Set(items.value.map((i) => i[field.key]).filter(Boolean))].filter((v) => !known.some((o) => o.value === v)).map((v) => ({
				value: v,
				label: v
			}));
			return [...known, ...custom];
		};
		const comboLabel = (field, value) => (field.options || []).find((o) => o.value === value)?.label ?? value ?? "";
		const comboValue = (field, text) => {
			const typed = text.trim();
			return (field.options || []).find((o) => o.label.toLowerCase() === typed.toLowerCase())?.value ?? typed;
		};
		const avatarInitials = (names) => names.split(",")[0].replace(/(prof|dr|md|mst)\.?/gi, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("") || "?";
		const editing = ref(null);
		const errors = ref({});
		const saving = ref(false);
		function nestKeys(payload) {
			for (const key of Object.keys(payload)) {
				if (!key.includes(".")) continue;
				const [parent, child] = key.split(".");
				payload[parent] = {
					...payload[parent] || {},
					[child]: payload[key]
				};
				delete payload[key];
			}
		}
		async function save() {
			if (!editing.value) return;
			saving.value = true;
			errors.value = {};
			const { id, ...payload } = editing.value;
			for (const key of Object.keys(payload)) if (payload[key] === "") payload[key] = null;
			for (const field of props.fields) if (field.type === "lines") payload[field.key] = String(payload[field.key] || "").split("\n").map((line) => line.trim()).filter(Boolean);
			nestKeys(payload);
			try {
				if (id) await api.put(`${url.value}/${id}`, payload);
				else await api.post(url.value, payload);
				editing.value = null;
				toast.success("Saved");
				await load();
			} catch (error) {
				errors.value = fieldErrors(error);
				if (!props.fields.some((f) => errors.value[f.type === "speakers" ? "speaker_ids" : f.key])) $swal.fire("Error", errorMessage(error), "error");
			} finally {
				saving.value = false;
			}
		}
		function toggleSpeaker(id) {
			if (!editing.value) return;
			const ids = editing.value.speaker_ids || [];
			editing.value.speaker_ids = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
		}
		const dragId = ref(null);
		const overId = ref(null);
		const canSort = computed(() => props.sortable !== false && !filtering.value);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-3">`);
			if (__props.sortable !== false) _push(`<p class="min-w-0 text-xs text-ink-500"> Drag <i class="far fa-grip-vertical"></i> (or use the arrows) to change the order. Clear filters first. </p>`);
			else _push(`<span></span>`);
			_push(`<button type="button" class="ui-btn-primary"><i class="far fa-plus"></i> Add</button></div>`);
			if (!unref(loading) && unref(items).length) {
				_push(`<div class="flex flex-wrap items-center gap-2"><input${ssrRenderAttr("value", unref(search))} type="search" class="ui-input md:!w-72" placeholder="Search name, role, designation...">`);
				if (unref(groupOptions).length > 1) {
					_push(`<select class="ui-input md:!w-72"><option value=""${includeBooleanAttr(Array.isArray(unref(groupFilter)) ? ssrLooseContain(unref(groupFilter), "") : ssrLooseEqual(unref(groupFilter), "")) ? " selected" : ""}>All groups</option><!--[-->`);
					ssrRenderList(unref(groupOptions), (g) => {
						_push(`<option${ssrRenderAttr("value", g)}${includeBooleanAttr(Array.isArray(unref(groupFilter)) ? ssrLooseContain(unref(groupFilter), g) : ssrLooseEqual(unref(groupFilter), g)) ? " selected" : ""}>${ssrInterpolate(g)}</option>`);
					});
					_push(`<!--]--></select>`);
				} else _push(`<!---->`);
				if (unref(filtering)) _push(`<button type="button" class="text-sm font-bold text-brand-700 hover:underline">Clear</button>`);
				else _push(`<!---->`);
				_push(`<span class="ml-auto text-xs font-semibold text-ink-500">${ssrInterpolate(unref(visibleItems).length)} of ${ssrInterpolate(unref(items).length)}</span></div>`);
			} else _push(`<!---->`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(items).length) _push(ssrRenderComponent(UiEmpty_default, { message: "Nothing added yet." }, null, _parent));
			else if (!unref(visibleItems).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-search",
				message: "No match for this filter."
			}, null, _parent));
			else {
				_push(`<div class="space-y-6"><!--[-->`);
				ssrRenderList(unref(groups), (group) => {
					_push(`<div class="space-y-3">`);
					if (group.title) _push(`<h3 class="flex items-center gap-2 border-b border-ink-100 pb-2 text-base font-extrabold text-ink-900">${ssrInterpolate(group.title)} <span class="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">${ssrInterpolate(group.leaves.reduce((n, l) => n + leafItems(l.key).length, 0))}</span></h3>`);
					else _push(`<!---->`);
					_push(`<!--[-->`);
					ssrRenderList(group.leaves, (leaf) => {
						_push(`<div class="${ssrRenderClass([{ "md:pl-3": group.title }, "space-y-2"])}">`);
						if (leaf.title) _push(`<p class="text-xs font-bold uppercase tracking-wide text-ink-500">${ssrInterpolate(leaf.title)} <span class="font-semibold normal-case">(${ssrInterpolate(leafItems(leaf.key).length)})</span></p>`);
						else _push(`<!---->`);
						_push(`<div class="space-y-2"><!--[-->`);
						ssrRenderList(leafItems(leaf.key), (element, idx) => {
							_push(`<div${ssrRenderAttr("draggable", unref(canSort))} class="${ssrRenderClass([
								"flex items-center gap-3 rounded-xl border bg-white p-3 transition-colors",
								unref(overId) === element.id && unref(dragId) !== element.id ? "border-brand-500 bg-brand-50" : "border-ink-100",
								unref(dragId) === element.id ? "opacity-50" : ""
							])}">`);
							if (__props.sortable !== false) _push(`<i class="${ssrRenderClass(["far fa-grip-vertical", unref(canSort) ? "cursor-grab text-ink-400" : "cursor-not-allowed text-ink-200"])}"></i>`);
							else _push(`<!---->`);
							if (__props.summary(element).image) _push(`<img${ssrRenderAttr("src", __props.summary(element).image)} class="${ssrRenderClass([{ "!rounded-full": __props.summary(element).avatarName }, "size-12 shrink-0 rounded-lg object-cover"])}" alt="">`);
							else if (__props.summary(element).avatarName) _push(`<span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">${ssrInterpolate(avatarInitials(__props.summary(element).avatarName))}</span>`);
							else _push(`<!---->`);
							_push(`<div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-x-2 gap-y-1"><p class="min-w-0 truncate font-bold text-ink-900">${ssrInterpolate(__props.summary(element).title)}</p>`);
							if (__props.summary(element).badge) _push(`<span class="shrink-0 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">${ssrInterpolate(__props.summary(element).badge)}</span>`);
							else _push(`<!---->`);
							_push(`</div>`);
							if (__props.summary(element).subtitle) _push(`<p class="truncate text-sm text-ink-600">${ssrInterpolate(__props.summary(element).subtitle)}</p>`);
							else _push(`<!---->`);
							_push(`</div><div class="flex shrink-0 items-center gap-1">`);
							if (unref(canSort)) _push(`<!--[--><button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" aria-label="Move up" title="Move up"${includeBooleanAttr(idx === 0) ? " disabled" : ""}><i class="far fa-arrow-up"></i></button><button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" aria-label="Move down" title="Move down"${includeBooleanAttr(idx === leafItems(leaf.key).length - 1) ? " disabled" : ""}><i class="far fa-arrow-down"></i></button><!--]-->`);
							else _push(`<!---->`);
							_push(`<button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-700" aria-label="Edit" title="Edit"><i class="far fa-edit"></i></button><button type="button" class="flex size-9 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50" aria-label="Delete" title="Delete"><i class="far fa-trash"></i></button></div></div>`);
						});
						_push(`<!--]--></div></div>`);
					});
					_push(`<!--]--></div>`);
				});
				_push(`<!--]--></div>`);
			}
			if (unref(editing)) _push(ssrRenderComponent(OverlyModal_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<form class="flex flex-col"${_scopeId}><div class="flex items-center justify-between border-b border-ink-100 px-4 py-3 md:px-6"${_scopeId}><h3 class="text-lg font-extrabold text-ink-900"${_scopeId}>${ssrInterpolate(unref(editing).id ? "Edit" : "Add")} ${ssrInterpolate(__props.title.toLowerCase())}</h3><button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-600 hover:bg-ink-100" aria-label="Close" title="Close"${_scopeId}><i class="far fa-times"${_scopeId}></i></button></div><div class="grid gap-4 px-4 py-5 md:grid-cols-2 md:px-6"${_scopeId}><!--[-->`);
						ssrRenderList(__props.fields, (field, index) => {
							_push(`<!--[-->`);
							if (field.section && field.section !== __props.fields[index - 1]?.section) _push(`<h4 class="border-b border-ink-100 pb-1 pt-2 text-xs font-bold uppercase tracking-wide text-brand-700 md:col-span-2"${_scopeId}>${ssrInterpolate(field.section)}</h4>`);
							else _push(`<!---->`);
							_push(ssrRenderComponent(Field_default, {
								label: field.label,
								required: field.required,
								hint: field.type === "checkbox" ? void 0 : field.hint,
								errors: unref(errors)[field.type === "speakers" ? "speaker_ids" : field.key],
								class: { "md:col-span-2": field.wide || [
									"textarea",
									"speakers",
									"image",
									"lines",
									"formfields"
								].includes(field.type || "") }
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										if (field.type === "textarea") _push(`<textarea rows="5" class="ui-input"${_scopeId}>${ssrInterpolate(unref(editing)[field.key])}</textarea>`);
										else if (field.type === "select") {
											_push(`<select class="ui-input"${_scopeId}><!--[-->`);
											ssrRenderList(field.options, (opt) => {
												_push(`<option${ssrRenderAttr("value", opt.value)}${includeBooleanAttr(Array.isArray(unref(editing)[field.key]) ? ssrLooseContain(unref(editing)[field.key], opt.value) : ssrLooseEqual(unref(editing)[field.key], opt.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(opt.label)}</option>`);
											});
											_push(`<!--]--></select>`);
										} else if (field.type === "combo") {
											_push(`<!--[--><input${ssrRenderAttr("value", comboLabel(field, unref(editing)[field.key]))}${ssrRenderAttr("list", `combo-${field.key}`)} class="ui-input"${_scopeId}><datalist${ssrRenderAttr("id", `combo-${field.key}`)}${_scopeId}><!--[-->`);
											ssrRenderList(comboOptions(field), (opt) => {
												_push(`<option${ssrRenderAttr("value", opt.label)}${_scopeId}></option>`);
											});
											_push(`<!--]--></datalist><!--]-->`);
										} else if (field.type === "image") _push(ssrRenderComponent(ImageUpload_default, {
											modelValue: unref(editing)[field.key],
											"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
											folder: field.folder || "misc"
										}, null, _parent, _scopeId));
										else if (field.type === "date") _push(`<input${ssrRenderAttr("value", unref(editing)[field.key])} type="date" class="ui-input"${_scopeId}>`);
										else if (field.type === "time") _push(`<input${ssrRenderAttr("value", unref(editing)[field.key])} type="time" class="ui-input"${_scopeId}>`);
										else if (field.type === "datetime") _push(`<input${ssrRenderAttr("value", unref(editing)[field.key])} type="datetime-local" class="ui-input"${_scopeId}>`);
										else if (field.type === "lines") _push(`<textarea rows="5" class="ui-input" placeholder="One item per line"${_scopeId}>${ssrInterpolate(unref(editing)[field.key])}</textarea>`);
										else if (field.type === "color") _push(`<div class="flex items-center gap-2"${_scopeId}><input${ssrRenderAttr("value", unref(editing)[field.key])} type="color" class="h-11 w-14 shrink-0 cursor-pointer rounded-xl border border-ink-200 bg-white p-1"${_scopeId}><input${ssrRenderAttr("value", unref(editing)[field.key])} class="ui-input" placeholder="#D8222A"${_scopeId}></div>`);
										else if (field.type === "checkbox") _push(`<label class="flex items-center gap-2 text-sm text-ink-700"${_scopeId}><input${ssrRenderDynamicModel("checkbox", unref(editing)[field.key], void 0)} type="checkbox" class="size-4 accent-brand-600"${_scopeId}> ${ssrInterpolate(field.hint || "Yes")}</label>`);
										else if (field.type === "formfields") _push(ssrRenderComponent(FormFieldsEditor_default, {
											modelValue: unref(editing)[field.key],
											"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event
										}, null, _parent, _scopeId));
										else if (field.type === "speakers") {
											_push(`<div class="flex flex-wrap gap-2"${_scopeId}>`);
											if (!unref(speakers).length) _push(`<p class="text-sm text-ink-500"${_scopeId}>Add speakers first.</p>`);
											else _push(`<!---->`);
											_push(`<!--[-->`);
											ssrRenderList(unref(speakers), (sp) => {
												_push(`<button type="button" class="${ssrRenderClass([(unref(editing).speaker_ids || []).includes(sp.id) ? "border-brand-600 bg-brand-600 text-white" : "border-ink-200 text-ink-700 hover:border-ink-900", "rounded-full border px-3 py-1 text-sm font-semibold transition-colors"])}"${_scopeId}>${ssrInterpolate(sp.name)}</button>`);
											});
											_push(`<!--]--></div>`);
										} else _push(`<input${ssrRenderDynamicModel(field.type === "url" ? "url" : "text", unref(editing)[field.key], void 0)}${ssrRenderAttr("type", field.type === "url" ? "url" : "text")} class="ui-input"${_scopeId}>`);
									} else return [field.type === "textarea" ? withDirectives((openBlock(), createBlock("textarea", {
										key: 0,
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										rows: "5",
										class: "ui-input"
									}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "select" ? withDirectives((openBlock(), createBlock("select", {
										key: 1,
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										class: "ui-input"
									}, [(openBlock(true), createBlock(Fragment, null, renderList(field.options, (opt) => {
										return openBlock(), createBlock("option", {
											key: opt.value,
											value: opt.value
										}, toDisplayString(opt.label), 9, ["value"]);
									}), 128))], 8, ["onUpdate:modelValue"])), [[vModelSelect, unref(editing)[field.key]]]) : field.type === "combo" ? (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode("input", {
										value: comboLabel(field, unref(editing)[field.key]),
										list: `combo-${field.key}`,
										class: "ui-input",
										onInput: ($event) => unref(editing)[field.key] = comboValue(field, $event.target.value)
									}, null, 40, [
										"value",
										"list",
										"onInput"
									]), createVNode("datalist", { id: `combo-${field.key}` }, [(openBlock(true), createBlock(Fragment, null, renderList(comboOptions(field), (opt) => {
										return openBlock(), createBlock("option", {
											key: opt.value,
											value: opt.label
										}, null, 8, ["value"]);
									}), 128))], 8, ["id"])], 64)) : field.type === "image" ? (openBlock(), createBlock(ImageUpload_default, {
										key: 3,
										modelValue: unref(editing)[field.key],
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										folder: field.folder || "misc"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"folder"
									])) : field.type === "date" ? withDirectives((openBlock(), createBlock("input", {
										key: 4,
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										type: "date",
										class: "ui-input"
									}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "time" ? withDirectives((openBlock(), createBlock("input", {
										key: 5,
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										type: "time",
										class: "ui-input"
									}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "datetime" ? withDirectives((openBlock(), createBlock("input", {
										key: 6,
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										type: "datetime-local",
										class: "ui-input"
									}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "lines" ? withDirectives((openBlock(), createBlock("textarea", {
										key: 7,
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										rows: "5",
										class: "ui-input",
										placeholder: "One item per line"
									}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "color" ? (openBlock(), createBlock("div", {
										key: 8,
										class: "flex items-center gap-2"
									}, [withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										type: "color",
										class: "h-11 w-14 shrink-0 cursor-pointer rounded-xl border border-ink-200 bg-white p-1"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing)[field.key]]]), withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										class: "ui-input",
										placeholder: "#D8222A"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing)[field.key]]])])) : field.type === "checkbox" ? (openBlock(), createBlock("label", {
										key: 9,
										class: "flex items-center gap-2 text-sm text-ink-700"
									}, [withDirectives(createVNode("input", {
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										type: "checkbox",
										class: "size-4 accent-brand-600"
									}, null, 8, ["onUpdate:modelValue"]), [[vModelCheckbox, unref(editing)[field.key]]]), createTextVNode(" " + toDisplayString(field.hint || "Yes"), 1)])) : field.type === "formfields" ? (openBlock(), createBlock(FormFieldsEditor_default, {
										key: 10,
										modelValue: unref(editing)[field.key],
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event
									}, null, 8, ["modelValue", "onUpdate:modelValue"])) : field.type === "speakers" ? (openBlock(), createBlock("div", {
										key: 11,
										class: "flex flex-wrap gap-2"
									}, [!unref(speakers).length ? (openBlock(), createBlock("p", {
										key: 0,
										class: "text-sm text-ink-500"
									}, "Add speakers first.")) : createCommentVNode("", true), (openBlock(true), createBlock(Fragment, null, renderList(unref(speakers), (sp) => {
										return openBlock(), createBlock("button", {
											key: sp.id,
											type: "button",
											class: ["rounded-full border px-3 py-1 text-sm font-semibold transition-colors", (unref(editing).speaker_ids || []).includes(sp.id) ? "border-brand-600 bg-brand-600 text-white" : "border-ink-200 text-ink-700 hover:border-ink-900"],
											onClick: ($event) => toggleSpeaker(sp.id)
										}, toDisplayString(sp.name), 11, ["onClick"]);
									}), 128))])) : withDirectives((openBlock(), createBlock("input", {
										key: 12,
										"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
										type: field.type === "url" ? "url" : "text",
										class: "ui-input"
									}, null, 8, ["onUpdate:modelValue", "type"])), [[vModelDynamic, unref(editing)[field.key]]])];
								}),
								_: 2
							}, _parent, _scopeId));
							_push(`<!--]-->`);
						});
						_push(`<!--]--></div><div class="flex justify-end gap-2 border-t border-ink-100 bg-ink-50 px-4 py-3 md:px-6"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}><i class="${ssrRenderClass([unref(saving) ? "fa-spinner fa-spin" : "fa-save", "far"])}"${_scopeId}></i> Save </button></div></form>`);
					} else return [createVNode("form", {
						class: "flex flex-col",
						onSubmit: withModifiers(save, ["prevent"])
					}, [
						createVNode("div", { class: "flex items-center justify-between border-b border-ink-100 px-4 py-3 md:px-6" }, [createVNode("h3", { class: "text-lg font-extrabold text-ink-900" }, toDisplayString(unref(editing).id ? "Edit" : "Add") + " " + toDisplayString(__props.title.toLowerCase()), 1), createVNode("button", {
							type: "button",
							class: "flex size-9 items-center justify-center rounded-full text-ink-600 hover:bg-ink-100",
							"aria-label": "Close",
							title: "Close",
							onClick: ($event) => editing.value = null
						}, [createVNode("i", { class: "far fa-times" })], 8, ["onClick"])]),
						createVNode("div", { class: "grid gap-4 px-4 py-5 md:grid-cols-2 md:px-6" }, [(openBlock(true), createBlock(Fragment, null, renderList(__props.fields, (field, index) => {
							return openBlock(), createBlock(Fragment, { key: `${field.key}-${index}` }, [field.section && field.section !== __props.fields[index - 1]?.section ? (openBlock(), createBlock("h4", {
								key: 0,
								class: "border-b border-ink-100 pb-1 pt-2 text-xs font-bold uppercase tracking-wide text-brand-700 md:col-span-2"
							}, toDisplayString(field.section), 1)) : createCommentVNode("", true), createVNode(Field_default, {
								label: field.label,
								required: field.required,
								hint: field.type === "checkbox" ? void 0 : field.hint,
								errors: unref(errors)[field.type === "speakers" ? "speaker_ids" : field.key],
								class: { "md:col-span-2": field.wide || [
									"textarea",
									"speakers",
									"image",
									"lines",
									"formfields"
								].includes(field.type || "") }
							}, {
								default: withCtx(() => [field.type === "textarea" ? withDirectives((openBlock(), createBlock("textarea", {
									key: 0,
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									rows: "5",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "select" ? withDirectives((openBlock(), createBlock("select", {
									key: 1,
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									class: "ui-input"
								}, [(openBlock(true), createBlock(Fragment, null, renderList(field.options, (opt) => {
									return openBlock(), createBlock("option", {
										key: opt.value,
										value: opt.value
									}, toDisplayString(opt.label), 9, ["value"]);
								}), 128))], 8, ["onUpdate:modelValue"])), [[vModelSelect, unref(editing)[field.key]]]) : field.type === "combo" ? (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode("input", {
									value: comboLabel(field, unref(editing)[field.key]),
									list: `combo-${field.key}`,
									class: "ui-input",
									onInput: ($event) => unref(editing)[field.key] = comboValue(field, $event.target.value)
								}, null, 40, [
									"value",
									"list",
									"onInput"
								]), createVNode("datalist", { id: `combo-${field.key}` }, [(openBlock(true), createBlock(Fragment, null, renderList(comboOptions(field), (opt) => {
									return openBlock(), createBlock("option", {
										key: opt.value,
										value: opt.label
									}, null, 8, ["value"]);
								}), 128))], 8, ["id"])], 64)) : field.type === "image" ? (openBlock(), createBlock(ImageUpload_default, {
									key: 3,
									modelValue: unref(editing)[field.key],
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									folder: field.folder || "misc"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"folder"
								])) : field.type === "date" ? withDirectives((openBlock(), createBlock("input", {
									key: 4,
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									type: "date",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "time" ? withDirectives((openBlock(), createBlock("input", {
									key: 5,
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									type: "time",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "datetime" ? withDirectives((openBlock(), createBlock("input", {
									key: 6,
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									type: "datetime-local",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "lines" ? withDirectives((openBlock(), createBlock("textarea", {
									key: 7,
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									rows: "5",
									class: "ui-input",
									placeholder: "One item per line"
								}, null, 8, ["onUpdate:modelValue"])), [[vModelText, unref(editing)[field.key]]]) : field.type === "color" ? (openBlock(), createBlock("div", {
									key: 8,
									class: "flex items-center gap-2"
								}, [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									type: "color",
									class: "h-11 w-14 shrink-0 cursor-pointer rounded-xl border border-ink-200 bg-white p-1"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing)[field.key]]]), withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									class: "ui-input",
									placeholder: "#D8222A"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing)[field.key]]])])) : field.type === "checkbox" ? (openBlock(), createBlock("label", {
									key: 9,
									class: "flex items-center gap-2 text-sm text-ink-700"
								}, [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									type: "checkbox",
									class: "size-4 accent-brand-600"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelCheckbox, unref(editing)[field.key]]]), createTextVNode(" " + toDisplayString(field.hint || "Yes"), 1)])) : field.type === "formfields" ? (openBlock(), createBlock(FormFieldsEditor_default, {
									key: 10,
									modelValue: unref(editing)[field.key],
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event
								}, null, 8, ["modelValue", "onUpdate:modelValue"])) : field.type === "speakers" ? (openBlock(), createBlock("div", {
									key: 11,
									class: "flex flex-wrap gap-2"
								}, [!unref(speakers).length ? (openBlock(), createBlock("p", {
									key: 0,
									class: "text-sm text-ink-500"
								}, "Add speakers first.")) : createCommentVNode("", true), (openBlock(true), createBlock(Fragment, null, renderList(unref(speakers), (sp) => {
									return openBlock(), createBlock("button", {
										key: sp.id,
										type: "button",
										class: ["rounded-full border px-3 py-1 text-sm font-semibold transition-colors", (unref(editing).speaker_ids || []).includes(sp.id) ? "border-brand-600 bg-brand-600 text-white" : "border-ink-200 text-ink-700 hover:border-ink-900"],
										onClick: ($event) => toggleSpeaker(sp.id)
									}, toDisplayString(sp.name), 11, ["onClick"]);
								}), 128))])) : withDirectives((openBlock(), createBlock("input", {
									key: 12,
									"onUpdate:modelValue": ($event) => unref(editing)[field.key] = $event,
									type: field.type === "url" ? "url" : "text",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue", "type"])), [[vModelDynamic, unref(editing)[field.key]]])]),
								_: 2
							}, 1032, [
								"label",
								"required",
								"hint",
								"errors",
								"class"
							])], 64);
						}), 128))]),
						createVNode("div", { class: "flex justify-end gap-2 border-t border-ink-100 bg-ink-50 px-4 py-3 md:px-6" }, [createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							onClick: ($event) => editing.value = null
						}, "Cancel", 8, ["onClick"]), createVNode("button", {
							type: "submit",
							class: "ui-btn-primary",
							disabled: unref(saving)
						}, [createVNode("i", { class: ["far", unref(saving) ? "fa-spinner fa-spin" : "fa-save"] }, null, 2), createTextVNode(" Save ")], 8, ["disabled"])])
					], 32)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/conf-admin/ItemManager.vue
var _sfc_setup = ItemManager_vue_vue_type_script_setup_true_lang_default.setup;
ItemManager_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/conf-admin/ItemManager.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ItemManager_default = Object.assign(ItemManager_vue_vue_type_script_setup_true_lang_default, { __name: "ConfAdminItemManager" });

export { ItemManager_default as I };
//# sourceMappingURL=ItemManager-CTGA4MVK.mjs.map
