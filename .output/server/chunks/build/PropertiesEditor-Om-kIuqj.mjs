import { u as useNuxtApp } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { L as LaravelErrors_default } from './LaravelErrors-DQXplzNm.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, E as computed, Z as ssrRenderAttr, $ as includeBooleanAttr, ag as ssrRenderDynamicModel, D as ref, I as watch, a0 as ssrLooseContain, a1 as ssrLooseEqual, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-event/InputTypeSelect.vue?vue&type=script&setup=true&lang.ts
var InputTypeSelect_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "InputTypeSelect",
	__ssrInlineRender: true,
	props: { modelValue: String },
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const input_type = ref(props.modelValue || "text");
		watch(() => input_type.value, (val) => emit("update:modelValue", val));
		const inputTypes = {
			text: "Short Text (max: 255 character)",
			textarea: "Long Text",
			number: "Numeric",
			email: "Email",
			checkbox: "Checkbox",
			radio: "Radio Buttons",
			select: "Dropdown",
			date: "Date",
			file: "File Upload"
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<select${ssrRenderAttrs(mergeProps({ class: "ui-input bg-white py-2.5" }, _attrs))}><option disabled value=""${includeBooleanAttr(Array.isArray(unref(input_type)) ? ssrLooseContain(unref(input_type), "") : ssrLooseEqual(unref(input_type), "")) ? " selected" : ""}>Select input type</option><!--[-->`);
			ssrRenderList(inputTypes, (label, value) => {
				_push(`<option${ssrRenderAttr("value", value)}${includeBooleanAttr(Array.isArray(unref(input_type)) ? ssrLooseContain(unref(input_type), value) : ssrLooseEqual(unref(input_type), value)) ? " selected" : ""}>${ssrInterpolate(label)}</option>`);
			});
			_push(`<!--]--></select>`);
		};
	}
});
// app/components/admin-event/InputTypeSelect.vue
var _sfc_setup$3 = InputTypeSelect_vue_vue_type_script_setup_true_lang_default.setup;
InputTypeSelect_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/InputTypeSelect.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var InputTypeSelect_default = Object.assign(InputTypeSelect_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventInputTypeSelect" });
// app/components/admin-event/FieldOptionsEditor.vue?vue&type=script&setup=true&lang.ts
var FieldOptionsEditor_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FieldOptionsEditor",
	__ssrInlineRender: true,
	props: {
		modelValue: {},
		optionsEditable: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const options = computed({
			get: () => props.modelValue || [],
			set: (val) => emit("update:modelValue", val)
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-4 border-t border-ink-100 pt-3" }, _attrs))}><span class="ui-label">Options</span><div class="space-y-2"><!--[-->`);
			ssrRenderList(unref(options), (_opt, index) => {
				_push(`<div class="flex items-center gap-2"><input${ssrRenderAttr("value", unref(options)[index])} class="ui-input flex-1 bg-white py-2" placeholder="Option label"${includeBooleanAttr(!props.optionsEditable) ? " disabled" : ""}>`);
				if (props.optionsEditable) _push(`<button type="button" class="flex size-9 shrink-0 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50" aria-label="Remove option"><i class="far fa-times"></i></button>`);
				else _push(`<!---->`);
				_push(`</div>`);
			});
			_push(`<!--]--></div>`);
			if (props.optionsEditable) _push(`<button type="button" class="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600"><i class="far fa-plus"></i> Add Option </button>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/FieldOptionsEditor.vue
var _sfc_setup$2 = FieldOptionsEditor_vue_vue_type_script_setup_true_lang_default.setup;
FieldOptionsEditor_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/FieldOptionsEditor.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var FieldOptionsEditor_default = Object.assign(FieldOptionsEditor_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventFieldOptionsEditor" });
// app/components/admin-event/PropertyItem.vue?vue&type=script&setup=true&lang.ts
var PropertyItem_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PropertyItem",
	__ssrInlineRender: true,
	props: {
		property: {
			type: Object,
			required: true
		},
		errors: Object,
		index: Number,
		optionsEditable: {
			type: Boolean,
			default: true
		}
	},
	emits: ["remove"],
	setup(__props) {
		const props = __props;
		function getErrors(field) {
			return (props?.errors || {})[`properties.${props.index}.${field}`] || [];
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "relative rounded-xl border border-ink-100 bg-ink-50 p-4" }, _attrs))}>`);
			if (!__props.property.source) _push(`<button type="button" class="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50" aria-label="Remove field"><i class="far fa-trash-alt"></i></button>`);
			else _push(`<!---->`);
			_push(`<div class="grid items-end gap-4 pr-8 md:grid-cols-[1fr_1fr_auto]"><div class="min-w-0"><label class="ui-label">Label</label><input${ssrRenderAttr("value", __props.property.label)} type="text" placeholder="Field Label" class="ui-input bg-white py-2.5"${includeBooleanAttr(__props.property.source) ? " disabled" : ""}>`);
			if (getErrors("label").length) _push(ssrRenderComponent(LaravelErrors_default, { errors: getErrors("label") }, null, _parent));
			else _push(`<!---->`);
			_push(`</div><div class="min-w-0"><label class="ui-label">Type</label>`);
			_push(ssrRenderComponent(InputTypeSelect_default, {
				modelValue: __props.property.input_type,
				"onUpdate:modelValue": ($event) => __props.property.input_type = $event,
				disabled: __props.property.source
			}, null, _parent));
			if (getErrors("input_type").length) _push(ssrRenderComponent(LaravelErrors_default, { errors: getErrors("input_type") }, null, _parent));
			else _push(`<!---->`);
			_push(`</div><div><label class="flex items-center gap-2 pb-2.5 text-sm font-semibold text-red-700"><input${ssrRenderDynamicModel("checkbox", __props.property.is_required, void 0)} type="checkbox" class="size-4 accent-brand-600"> Required </label>`);
			if (getErrors("is_required").length) _push(ssrRenderComponent(LaravelErrors_default, { errors: getErrors("is_required") }, null, _parent));
			else _push(`<!---->`);
			_push(`</div></div>`);
			if ([
				"select",
				"radio",
				"checkbox"
			].includes(__props.property.input_type)) _push(ssrRenderComponent(FieldOptionsEditor_default, {
				modelValue: __props.property.meta.options,
				"onUpdate:modelValue": ($event) => __props.property.meta.options = $event,
				"options-editable": __props.optionsEditable
			}, null, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/PropertyItem.vue
var _sfc_setup$1 = PropertyItem_vue_vue_type_script_setup_true_lang_default.setup;
PropertyItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/PropertyItem.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var PropertyItem_default = Object.assign(PropertyItem_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventPropertyItem" });
// app/components/admin-event/PropertiesEditor.vue?vue&type=script&setup=true&lang.ts
var PropertiesEditor_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PropertiesEditor",
	__ssrInlineRender: true,
	props: {
		modelValue: Array,
		selectedMemberProperties: {
			type: Array,
			default: () => []
		},
		errors: Object,
		isDefault: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue", "removeItem"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { $swal } = useNuxtApp();
		const properties = computed({
			get: () => props.modelValue || [],
			set: (val) => emit("update:modelValue", val)
		});
		const remove = async (uuid, id) => {
			if (!(await $swal.fire({
				title: "Remove this input property?",
				icon: "question",
				showCancelButton: true,
				confirmButtonText: "Remove"
			})).isConfirmed) return;
			properties.value = properties.value.filter((prop) => {
				if (uuid && prop.uuid === uuid) return false;
				if (id && prop.id === id) return false;
				return true;
			});
			if (!uuid && !id) {
				console.error("No valid identifier provided for removal.");
				return;
			}
			emit("removeItem", uuid);
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><!--[-->`);
			ssrRenderList(unref(properties), (prop, index) => {
				_push(`<!--[-->`);
				if (!props.isDefault || props.selectedMemberProperties.includes(prop.label)) _push(ssrRenderComponent(PropertyItem_default, {
					property: unref(properties)[index],
					"onUpdate:property": ($event) => unref(properties)[index] = $event,
					errors: __props.errors,
					index,
					"options-editable": !props.isDefault,
					onRemove: ($event) => remove(prop.uuid, prop.id)
				}, null, _parent));
				else _push(`<!---->`);
				_push(`<!--]-->`);
			});
			_push(`<!--]-->`);
			if (!props.isDefault) _push(`<div class="flex justify-center"><button type="button" class="ui-btn-outline"><i class="far fa-plus-circle"></i> Add More Field </button></div>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/PropertiesEditor.vue
var _sfc_setup = PropertiesEditor_vue_vue_type_script_setup_true_lang_default.setup;
PropertiesEditor_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/PropertiesEditor.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PropertiesEditor_default = Object.assign(PropertiesEditor_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventPropertiesEditor" });

export { PropertiesEditor_default as P };
//# sourceMappingURL=PropertiesEditor-Om-kIuqj.mjs.map
