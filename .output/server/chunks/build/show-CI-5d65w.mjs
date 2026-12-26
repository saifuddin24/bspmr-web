import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, a as useRouter, N as NuxtLink, u as useNuxtApp } from '../virtual/entry.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { u as useRegistrationCategoryStore } from './registration-category-C4RTE6ok.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { L as LaravelErrors_default } from './LaravelErrors-DQXplzNm.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, D as ref, Z as ssrRenderAttr, a8 as ssrRenderStyle, $ as includeBooleanAttr, _ as ssrInterpolate, a7 as ssrRenderClass, a9 as withModifiers, a3 as toDisplayString, ac as withDirectives, O as isRef, ae as vModelText, I as watch, a0 as ssrLooseContain, a1 as ssrLooseEqual, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/registration-category/Modal.vue?vue&type=script&setup=true&lang.ts
var Modal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Modal",
	__ssrInlineRender: true,
	props: {
		mode: {
			type: String,
			required: true
		},
		show: {
			type: Boolean,
			required: true
		},
		categoryId: {
			type: [Number, null],
			default: null
		},
		eventId: {
			type: [Number, null],
			required: true
		}
	},
	emits: ["close", "refresh"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const formErrors = ref();
		const name_for_delete = ref("");
		const form = ref({
			name: "",
			registration_fee: 0,
			registration_currency: "BDT"
		});
		const { fetchRegistrationCategory, createRegistrationCategory, updateRegistrationCategory, deleteRegistrationCategory } = useRegistrationCategoryStore();
		watch(() => props.show, async (val) => {
			if (val && (props.mode === "edit" || props.mode === "delete") && props.categoryId) {
				const category = await fetchRegistrationCategory(props.eventId, props.categoryId);
				form.value = {
					name: category.name,
					registration_fee: category.registration_fee,
					registration_currency: category.registration_currency
				};
			}
			if (val && props.mode === "create") form.value = {
				name: "",
				registration_fee: 0,
				registration_currency: "BDT"
			};
		});
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.show) {
				_push(`<div${ssrRenderAttrs(mergeProps({
					class: "fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs",
					role: "dialog",
					"aria-modal": "true"
				}, _attrs))}><div class="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl md:p-8"><h2 class="mb-5 pr-8 text-xl font-extrabold capitalize text-ink-900">${ssrInterpolate(__props.mode)} Registration Category</h2>`);
				if (__props.mode === "create" || __props.mode === "edit") {
					_push(`<form class="space-y-4"><div><label class="ui-label">Name</label><input${ssrRenderAttr("value", unref(form).name)} type="text" class="ui-input" required>`);
					_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(formErrors)?.name }, null, _parent));
					_push(`</div><div><label class="ui-label">Registration Fee</label><input${ssrRenderAttr("value", unref(form).registration_fee)} type="number" step="0.01" min="0" class="ui-input">`);
					_push(ssrRenderComponent(LaravelErrors_default, { errors: [] }, null, _parent));
					_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(formErrors)?.registration_fee }, null, _parent));
					_push(`</div><div><label class="ui-label">Currency</label><select class="ui-input"><option value="BDT"${includeBooleanAttr(Array.isArray(unref(form).registration_currency) ? ssrLooseContain(unref(form).registration_currency, "BDT") : ssrLooseEqual(unref(form).registration_currency, "BDT")) ? " selected" : ""}>BDT</option><option value="USD"${includeBooleanAttr(Array.isArray(unref(form).registration_currency) ? ssrLooseContain(unref(form).registration_currency, "USD") : ssrLooseEqual(unref(form).registration_currency, "USD")) ? " selected" : ""}>USD</option><option value="URO"${includeBooleanAttr(Array.isArray(unref(form).registration_currency) ? ssrLooseContain(unref(form).registration_currency, "URO") : ssrLooseEqual(unref(form).registration_currency, "URO")) ? " selected" : ""}>URO</option></select>`);
					_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(formErrors)?.registration_currency }, null, _parent));
					_push(`</div><div class="flex justify-end gap-2 pt-2"><button type="button" class="ui-btn-outline">Cancel</button><button type="submit" class="ui-btn-primary">${ssrInterpolate(__props.mode === "create" ? "Create" : "Update")}</button></div></form>`);
				} else if (__props.mode === "delete") _push(`<form class="space-y-4 text-center"><p class="text-ink-800">Are you sure you want to delete this category?</p><div><div class="mb-2 font-semibold text-red-600">Type &quot;${ssrInterpolate(unref(form).name)}&quot;</div><input type="text"${ssrRenderAttr("value", unref(name_for_delete))} class="ui-input text-center text-xl"></div><div class="flex justify-center gap-2 pt-2"><button type="button" class="ui-btn-outline">Cancel</button><button type="submit" class="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"> Delete </button></div></form>`);
				else _push(`<!---->`);
				_push(`<button type="button" aria-label="Close" class="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-900"><i class="far fa-times"></i></button></div></div>`);
			} else _push(`<!---->`);
		};
	}
});
// app/components/registration-category/Modal.vue
var _sfc_setup$4 = Modal_vue_vue_type_script_setup_true_lang_default.setup;
Modal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/registration-category/Modal.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var Modal_default = Object.assign(Modal_vue_vue_type_script_setup_true_lang_default, { __name: "RegistrationCategoryModal" });
// app/components/admin-event/RegistrationCategory.vue?vue&type=script&setup=true&lang.ts
var RegistrationCategory_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RegistrationCategory",
	__ssrInlineRender: true,
	props: { eventId: {
		type: [Number, String],
		required: true
	} },
	setup(__props) {
		const props = __props;
		const registrationCategoryStore = useRegistrationCategoryStore();
		const { fetchRegistrationCategories } = registrationCategoryStore;
		const { categories, loading } = (0, composables_exports.storeToRefs)(registrationCategoryStore);
		const showModal = ref(false);
		const modalMode = ref("create");
		const selectedId = ref(null);
		const fetchData = async () => {
			await fetchRegistrationCategories(props.eventId);
		};
		const closeModal = () => {
			showModal.value = false;
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card p-5 md:p-8" }, _attrs))}><div class="mb-4 flex items-center justify-between gap-3"><h2 class="text-lg font-extrabold text-ink-900">Registration Categories</h2><button type="button" class="ui-btn-primary px-4 py-2"><i class="far fa-plus"></i> Add </button></div>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(categories).length) {
				_push(`<div class="overflow-x-auto rounded-xl border border-ink-100"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">#</th><th class="px-4 py-3 text-left">Name</th><th class="px-4 py-3 text-left">Fee</th><th class="px-4 py-3 text-left">Currency</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(categories), (category, index) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(category.name)}</td><td class="px-4 py-3">${ssrInterpolate(category.registration_fee)}</td><td class="px-4 py-3">${ssrInterpolate(category.registration_currency)}</td><td class="px-4 py-3"><div class="flex items-center justify-center gap-2"><button type="button" class="flex size-9 items-center justify-center rounded-full text-brand-700 transition-colors hover:bg-brand-50" aria-label="Edit category" title="Edit"><i class="far fa-edit"></i></button><button type="button" class="flex size-9 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50" aria-label="Delete category" title="Delete"><i class="far fa-trash-alt"></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-tags",
				message: "No registration categories yet"
			}, null, _parent));
			_push(ssrRenderComponent(Modal_default, {
				mode: unref(modalMode),
				"event-id": __props.eventId,
				"category-id": unref(selectedId),
				show: unref(showModal),
				onClose: closeModal,
				onRefresh: fetchData
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/RegistrationCategory.vue
var _sfc_setup$3 = RegistrationCategory_vue_vue_type_script_setup_true_lang_default.setup;
RegistrationCategory_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/RegistrationCategory.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var RegistrationCategory_default = Object.assign(RegistrationCategory_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventRegistrationCategory" });
// app/components/admin-event/DeleteModal.vue?vue&type=script&setup=true&lang.ts
var DeleteModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DeleteModal",
	__ssrInlineRender: true,
	props: { event: {} },
	emits: ["close", "deleteSuccess"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const name_for_delete = ref("");
		const { deleteEvent } = useEventStore();
		const handleDelete = async () => {
			if (props.event?.id) try {
				await deleteEvent(props.event?.id, name_for_delete.value);
				emit("close");
				emit("deleteSuccess");
				toast.success("Deleted...");
			} catch (err) {
				toast.error(err.response?.data?.message || "Failed to delete!");
				console.log({ err });
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(OverlyModal_default, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<form class="space-y-5 p-6"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600"${_scopeId}><i class="far fa-exclamation-triangle"${_scopeId}></i></span><h3 class="text-lg font-extrabold text-ink-900"${_scopeId}>Delete Event</h3></div><p class="text-sm text-ink-700"${_scopeId}>Are you sure you want to delete this event? This cannot be undone.</p><div${_scopeId}><label for="delete-confirm" class="ui-label"${_scopeId}> Type <span class="break-words text-red-600"${_scopeId}>&quot;${ssrInterpolate(__props.event?.name)}&quot;</span> to delete </label><input id="delete-confirm"${ssrRenderAttr("value", unref(name_for_delete))} type="text" class="ui-input" autocomplete="off"${_scopeId}></div><div class="flex items-center justify-between gap-3"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="submit" class="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"${_scopeId}> Delete Event </button></div></form>`);
					else return [createVNode("form", {
						class: "space-y-5 p-6",
						onSubmit: withModifiers(handleDelete, ["prevent"])
					}, [
						createVNode("div", { class: "flex items-center gap-3" }, [createVNode("span", { class: "flex size-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600" }, [createVNode("i", { class: "far fa-exclamation-triangle" })]), createVNode("h3", { class: "text-lg font-extrabold text-ink-900" }, "Delete Event")]),
						createVNode("p", { class: "text-sm text-ink-700" }, "Are you sure you want to delete this event? This cannot be undone."),
						createVNode("div", null, [createVNode("label", {
							for: "delete-confirm",
							class: "ui-label"
						}, [
							createTextVNode(" Type "),
							createVNode("span", { class: "break-words text-red-600" }, "\"" + toDisplayString(__props.event?.name) + "\"", 1),
							createTextVNode(" to delete ")
						]), withDirectives(createVNode("input", {
							id: "delete-confirm",
							"onUpdate:modelValue": ($event) => isRef(name_for_delete) ? name_for_delete.value = $event : null,
							type: "text",
							class: "ui-input",
							autocomplete: "off"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(name_for_delete)]])]),
						createVNode("div", { class: "flex items-center justify-between gap-3" }, [createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							onClick: ($event) => _ctx.$emit("close")
						}, "Cancel", 8, ["onClick"]), createVNode("button", {
							type: "submit",
							class: "inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"
						}, " Delete Event ")])
					], 32)];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/admin-event/DeleteModal.vue
var _sfc_setup$2 = DeleteModal_vue_vue_type_script_setup_true_lang_default.setup;
DeleteModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/DeleteModal.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var DeleteModal_default = Object.assign(DeleteModal_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventDeleteModal" });
// app/components/admin-event/Show.vue?vue&type=script&setup=true&lang.ts
var Show_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Show",
	__ssrInlineRender: true,
	props: {
		event: {},
		loading: { type: Boolean },
		error: {},
		onSuccess: { type: Function }
	},
	emits: ["deleteSuccess"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { $swal } = useNuxtApp();
		useEventStore();
		const deleteModal = ref(false);
		const imagePreview = ref(null);
		const uploadProgress = ref(0);
		const isUploading = ref(false);
		const formatTime12Hour = (timeString) => {
			if (!timeString) return "";
			const [hours, minutes] = timeString.split(":");
			const hour = parseInt(hours);
			const ampm = hour >= 12 ? "PM" : "AM";
			return `${hour % 12 || 12}:${minutes} ${ampm}`;
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="space-y-6">`);
			if (__props.loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else _push(`<!---->`);
			if (__props.error) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-triangle",
				message: `Error loading event: ${__props.error}`
			}, null, _parent));
			else _push(`<!---->`);
			if (!__props.loading && !__props.error && __props.event) {
				_push(`<!--[--><section class="ui-card p-5 md:p-8"><h2 class="mb-5 text-lg font-extrabold text-ink-900">Event Cover Photo</h2><div class="grid gap-6 md:grid-cols-2"><div class="min-w-0"><h3 class="ui-label">Current Cover</h3><div class="h-52 overflow-hidden rounded-xl bg-ink-50">`);
				if (__props.event.cover_photo) _push(`<img${ssrRenderAttr("src", __props.event.cover_photo)} alt="Current Cover" class="size-full object-cover">`);
				else _push(`<div class="flex size-full items-center justify-center text-ink-300"><i class="far fa-image text-4xl"></i></div>`);
				_push(`</div></div><div class="min-w-0 space-y-4"><h3 class="ui-label">Upload New Cover</h3><label for="cover-photo" class="block cursor-pointer rounded-2xl border-2 border-dashed border-ink-200 bg-ink-50 p-6 text-center transition-colors hover:border-brand-400 focus-within:border-brand-500"><i class="far fa-cloud-upload mb-2 text-3xl text-brand-600"></i><p class="text-sm font-semibold text-ink-700">Click to select an image</p><p class="mt-1 text-xs text-ink-500">JPEG, PNG (Max 5MB)</p><input id="cover-photo" type="file" accept="image/*" class="sr-only"></label>`);
				if (unref(imagePreview)) {
					_push(`<div class="space-y-3"><div class="h-32 overflow-hidden rounded-xl bg-ink-50"><img${ssrRenderAttr("src", unref(imagePreview))} alt="Preview" class="size-full object-cover"></div>`);
					if (unref(isUploading)) _push(`<div class="h-2.5 w-full overflow-hidden rounded-full bg-ink-100"><div class="h-full rounded-full bg-brand-600 transition-all" style="${ssrRenderStyle(`width: ${unref(uploadProgress)}%`)}"></div></div>`);
					else _push(`<!---->`);
					_push(`<button type="button" class="ui-btn-primary w-full"${includeBooleanAttr(unref(isUploading)) ? " disabled" : ""}><i class="far fa-upload"></i>`);
					if (unref(isUploading)) _push(`<span>Uploading... (${ssrInterpolate(unref(uploadProgress))}%)</span>`);
					else _push(`<span>Upload Cover Photo</span>`);
					_push(`</button></div>`);
				} else _push(`<!---->`);
				_push(`</div></div></section><section class="ui-card p-5 md:p-8"><div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between"><div class="min-w-0"><h2 class="text-2xl font-extrabold leading-tight text-ink-900">${ssrInterpolate(__props.event.name)}</h2><div class="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-600"><span><i class="far fa-calendar-alt mr-1.5"></i> ${ssrInterpolate(new Date(__props.event.started_date).toLocaleDateString("en-GB"))} `);
				if (__props.event.start_time) _push(`<span>• ${ssrInterpolate(formatTime12Hour(__props.event.start_time))}</span>`);
				else _push(`<!---->`);
				_push(`</span><span><i class="far fa-clock mr-1.5"></i> ${ssrInterpolate(__props.event.duration || 1)} ${ssrInterpolate(__props.event.duration > 1 ? "days" : "day")}</span><span class="${ssrRenderClass([__props.event.published_at ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700", "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold"])}"><i class="fas fa-circle text-[7px]"></i> ${ssrInterpolate(__props.event.published_at ? "Published" : "Draft")}</span></div></div>`);
				if (!__props.event.published_at) {
					_push(`<div class="flex flex-wrap gap-3"><button type="button" class="ui-btn-primary"><i class="far fa-check-circle"></i> Publish Now </button>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${__props.event.id}/publish-on-date`,
						class: "ui-btn-outline"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-calendar-alt"${_scopeId}></i> Schedule `);
							else return [createVNode("i", { class: "far fa-calendar-alt" }), createTextVNode(" Schedule ")];
						}),
						_: 1
					}, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div><div class="prose-bspmr mt-6">${__props.event.description ?? ""}</div>`);
				if (__props.event.has_abstract_submission) _push(`<div class="mt-6 border-t border-ink-100 pt-6"><h3 class="mb-2 text-lg font-extrabold text-ink-900">Abstract Submission Instructions</h3><div class="prose-bspmr">${__props.event.abstract_submission_instruction ?? ""}</div></div>`);
				else _push(`<!---->`);
				if (__props.event.location) {
					_push(`<div class="mt-6 rounded-xl border border-ink-100 bg-ink-50 p-4 md:p-5"><h3 class="mb-2 flex items-center gap-2 text-lg font-extrabold text-ink-900"><i class="far fa-map-marker-alt text-brand-600"></i> Event Location </h3><p class="text-ink-700">${ssrInterpolate(__props.event.location)}</p>`);
					if (__props.event.google_map_link) _push(`<div class="mt-4"><iframe${ssrRenderAttr("src", __props.event.google_map_link)} width="100%" height="300" style="border:0;" allowfullscreen loading="lazy" class="rounded-xl"></iframe></div>`);
					else _push(`<!---->`);
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</section>`);
				_push(ssrRenderComponent(RegistrationCategory_default, { "event-id": __props.event.id }, null, _parent));
				_push(`<div class="flex flex-wrap gap-3">`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: `/event-list`,
					class: "ui-btn-outline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-arrow-left"${_scopeId}></i> Back to Events `);
						else return [createVNode("i", { class: "far fa-arrow-left" }), createTextVNode(" Back to Events ")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: `/event-list/${__props.event.id}/edit`,
					class: "ui-btn-outline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit Event `);
						else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit Event ")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: `/event-list/${__props.event.id}/edit-properties`,
					class: "ui-btn-outline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-cog"${_scopeId}></i> Edit Form Fields `);
						else return [createVNode("i", { class: "far fa-cog" }), createTextVNode(" Edit Form Fields ")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: `/event-list/${__props.event.id}/duplicate`,
					class: "ui-btn-outline",
					target: "_blank"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-copy"${_scopeId}></i> Duplicate `);
						else return [createVNode("i", { class: "far fa-copy" }), createTextVNode(" Duplicate ")];
					}),
					_: 1
				}, _parent));
				_push(`<button type="button" class="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"><i class="far fa-trash-alt"></i> Delete </button></div><!--]-->`);
			} else _push(`<!---->`);
			_push(`</div>`);
			if (unref(deleteModal)) _push(ssrRenderComponent(DeleteModal_default, {
				event: __props.event,
				onClose: ($event) => deleteModal.value = false,
				onDeleteSuccess: () => emit("deleteSuccess")
			}, null, _parent));
			else _push(`<!---->`);
			_push(`<!--]-->`);
		};
	}
});
// app/components/admin-event/Show.vue
var _sfc_setup$1 = Show_vue_vue_type_script_setup_true_lang_default.setup;
Show_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/Show.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Show_default = Object.assign(Show_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventShow" });
// app/pages/event-list/[id]/show.vue?vue&type=script&setup=true&lang.ts
var show_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "show",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		const router = useRouter();
		useEventStore();
		const loading = ref(true);
		const error = ref(null);
		const event = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Event Details",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
					},
					{ label: "Show" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/event-list/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add New`);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add New")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/event-list/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add New")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Show_default, {
				event: unref(event),
				loading: unref(loading),
				error: unref(error),
				onDeleteSuccess: () => unref(router).push("/event-list")
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/show.vue
var _sfc_setup = show_vue_vue_type_script_setup_true_lang_default.setup;
show_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/show.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var show_default = show_vue_vue_type_script_setup_true_lang_default;

export { show_default as default };
//# sourceMappingURL=show-CI-5d65w.mjs.map
