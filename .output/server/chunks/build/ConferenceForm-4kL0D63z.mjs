import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { F as Field_default } from './Field-B5UEEx2S.mjs';
import { I as ImageUpload_default } from './ImageUpload-Dx9DGjDp.mjs';
import { v as defineComponent, r as reactive, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, Z as ssrRenderAttr, u as unref, ac as withDirectives, j as createVNode, ae as vModelText, ag as ssrRenderDynamicModel, $ as includeBooleanAttr, a7 as ssrRenderClass, D as ref, X as useSSRContext } from '../_/vue.mjs';

// app/components/conf-admin/ConferenceForm.vue?vue&type=script&setup=true&lang.ts
var ConferenceForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ConferenceForm",
	__ssrInlineRender: true,
	props: { conference: {} },
	emits: ["saved"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const { toInputDateTime } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const c = props.conference || {};
		const form = reactive({
			slug: c.slug ?? String((/* @__PURE__ */ new Date()).getFullYear()),
			title: c.title ?? "",
			short_name: c.short_name ?? "",
			edition: c.edition ?? "",
			theme: c.theme ?? "",
			starts_at: toInputDateTime(c.starts_at),
			ends_at: toInputDateTime(c.ends_at),
			venue_name: c.venue_name ?? "",
			venue_address: c.venue_address ?? "",
			map_url: c.map_url ?? "",
			cover_image: c.cover_image ?? null,
			reg_no_prefix: c.reg_no_prefix ?? "",
			early_bird_deadline: toInputDateTime(c.early_bird_deadline),
			registration_opens_at: toInputDateTime(c.registration_opens_at),
			registration_closes_at: toInputDateTime(c.registration_closes_at),
			capacity: c.capacity ?? null,
			is_published: c.is_published ?? false,
			event_id: c.event_id ?? null
		});
		const errors = ref({});
		const saving = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Basic information</h2><div class="grid gap-4 md:grid-cols-2">`);
			_push(ssrRenderComponent(Field_default, {
				label: "Title",
				required: "",
				errors: unref(errors).title
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).title)} class="ui-input" placeholder="13th National Conference of BSPMR"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).title = $event,
						class: "ui-input",
						placeholder: "13th National Conference of BSPMR"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).title]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Short name",
				required: "",
				errors: unref(errors).short_name,
				hint: "Shown in header and SMS"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).short_name)} class="ui-input" placeholder="BSPMR CON 2026"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).short_name = $event,
						class: "ui-input",
						placeholder: "BSPMR CON 2026"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).short_name]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Slug",
				required: "",
				errors: unref(errors).slug,
				hint: "Used in the URL, e.g. 2026"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).slug)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).slug = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).slug]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Edition",
				errors: unref(errors).edition
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).edition)} class="ui-input" placeholder="13th"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).edition = $event,
						class: "ui-input",
						placeholder: "13th"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).edition]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Theme / tagline",
				errors: unref(errors).theme,
				class: "md:col-span-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).theme)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).theme = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).theme]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Starts at",
				required: "",
				errors: unref(errors).starts_at
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).starts_at)} type="datetime-local" class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).starts_at = $event,
						type: "datetime-local",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).starts_at]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Ends at",
				required: "",
				errors: unref(errors).ends_at
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).ends_at)} type="datetime-local" class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).ends_at = $event,
						type: "datetime-local",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).ends_at]])];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(ImageUpload_default, {
				modelValue: unref(form).cover_image,
				"onUpdate:modelValue": ($event) => unref(form).cover_image = $event,
				folder: "covers",
				label: "Cover image"
			}, null, _parent));
			_push(`</section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Venue</h2><div class="grid gap-4 md:grid-cols-2">`);
			_push(ssrRenderComponent(Field_default, {
				label: "Venue name",
				errors: unref(errors).venue_name
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).venue_name)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).venue_name = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).venue_name]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Venue address",
				errors: unref(errors).venue_address
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).venue_address)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).venue_address = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).venue_address]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Google map link / embed URL",
				errors: unref(errors).map_url,
				class: "md:col-span-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).map_url)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).map_url = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).map_url]])];
				}),
				_: 1
			}, _parent));
			_push(`</div></section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Registration</h2>`);
			_push(ssrRenderComponent(Field_default, {
				label: "Linked bspmr.org event ID",
				errors: unref(errors).event_id,
				hint: "When set, delegates register on bspmr.org (event page) and fees are read from that event. Leave empty to use this site's own registration."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).event_id)} type="number" min="1" class="ui-input md:!w-48" placeholder="e.g. 32"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).event_id = $event,
						type: "number",
						min: "1",
						class: "ui-input md:!w-48",
						placeholder: "e.g. 32"
					}, null, 8, ["onUpdate:modelValue"]), [[
						vModelText,
						unref(form).event_id,
						void 0,
						{ number: true }
					]])];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid gap-4 md:grid-cols-2">`);
			_push(ssrRenderComponent(Field_default, {
				label: "Registration ID prefix",
				required: "",
				errors: unref(errors).reg_no_prefix,
				hint: "e.g. BSPMR-26 → BSPMR-26-00001"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).reg_no_prefix)} class="ui-input uppercase"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).reg_no_prefix = $event,
						class: "ui-input uppercase",
						onInput: ($event) => unref(form).reg_no_prefix = unref(form).reg_no_prefix.toUpperCase()
					}, null, 40, ["onUpdate:modelValue", "onInput"]), [[vModelText, unref(form).reg_no_prefix]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Capacity (seats)",
				errors: unref(errors).capacity,
				hint: "Leave empty for unlimited"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).capacity)} type="number" min="1" class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).capacity = $event,
						type: "number",
						min: "1",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[
						vModelText,
						unref(form).capacity,
						void 0,
						{ number: true }
					]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Early-bird deadline",
				errors: unref(errors).early_bird_deadline
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).early_bird_deadline)} type="datetime-local" class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).early_bird_deadline = $event,
						type: "datetime-local",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).early_bird_deadline]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Registration opens at",
				errors: unref(errors).registration_opens_at,
				hint: "Empty = open immediately"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).registration_opens_at)} type="datetime-local" class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).registration_opens_at = $event,
						type: "datetime-local",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).registration_opens_at]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Registration closes at",
				errors: unref(errors).registration_closes_at,
				hint: "Empty = closes when the conference starts"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).registration_closes_at)} type="datetime-local" class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).registration_closes_at = $event,
						type: "datetime-local",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).registration_closes_at]])];
				}),
				_: 1
			}, _parent));
			_push(`</div><label class="flex items-center gap-2 text-sm font-semibold text-ink-900"><input${ssrRenderDynamicModel("checkbox", unref(form).is_published, void 0)} type="checkbox" class="size-4 accent-brand-600"> Published (visible on conference.bspmr.org) </label></section><div class="flex justify-end"><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}><i class="${ssrRenderClass([unref(saving) ? "fa-spinner fa-spin" : "fa-save", "far"])}"></i> Save </button></div></form>`);
		};
	}
});
// app/components/conf-admin/ConferenceForm.vue
var _sfc_setup = ConferenceForm_vue_vue_type_script_setup_true_lang_default.setup;
ConferenceForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/conf-admin/ConferenceForm.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ConferenceForm_default = Object.assign(ConferenceForm_vue_vue_type_script_setup_true_lang_default, { __name: "ConfAdminConferenceForm" });

export { ConferenceForm_default as C };
//# sourceMappingURL=ConferenceForm-4kL0D63z.mjs.map
