import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, x as ssrRenderAttrs, Z as ssrRenderAttr, _ as ssrInterpolate, $ as includeBooleanAttr, a1 as ssrLooseEqual, u as unref, h as renderVNode, j as createVNode, y as withCtx, aa as openBlock, ab as createBlock, Y as Fragment, a3 as toDisplayString, N as createCommentVNode, q as mergeProps, k as resolveDynamicComponent, a4 as ssrRenderSlot, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/event/PropertyInputView.vue?vue&type=script&setup=true&lang.ts
var PropertyInputView_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PropertyInputView",
	__ssrInlineRender: true,
	props: {
		property: {},
		modelValue: {}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const inputValue = computed({
			get: () => {
				if (props.property.input_type == "checkbox") return Array.isArray(props.modelValue) ? props.modelValue : [];
				else return props.modelValue;
			},
			set: (val) => {
				emits("update:modelValue", val);
			}
		});
		function getComponentType(inputType) {
			return {
				text: "input",
				email: "input",
				number: "input",
				tel: "input",
				textarea: "textarea",
				select: "select",
				checkbox: "div",
				radio: "div",
				date: "input",
				file: "input"
			}[inputType] || "input";
		}
		function getComponentProps(property) {
			const props = { name: property.label };
			if (property.input_type === "file") props.accept = "image/*,.pdf,.doc,.docx";
			else props.value = inputValue.value;
			if ([
				"text",
				"email",
				"number",
				"tel",
				"date",
				"file"
			].includes(property.input_type)) props.type = property.input_type;
			return props;
		}
		const handlePhotoChange = (event) => {
			const file = event.target?.files?.[0];
			if (file) inputValue.value = file;
		};
		function handleInputChange(e) {
			if (e.target.type == "file") handlePhotoChange(e);
			else inputValue.value = e.target.value;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><label${ssrRenderAttr("for", __props.property.label)} class="ui-label">${ssrInterpolate(__props.property.label)} `);
			if (__props.property.is_required) _push(`<span class="text-brand-600">*</span>`);
			else _push(`<!---->`);
			_push(`</label>`);
			if (["radio", "checkbox"].includes(__props.property.input_type)) {
				_push(`<!--[-->`);
				if (__props.property.input_type === "radio") {
					_push(`<!--[-->`);
					ssrRenderList(__props.property.meta?.options || [], (opt, i) => {
						_push(`<label class="flex items-center gap-2 py-1 text-sm text-ink-800"><input type="radio"${ssrRenderAttr("name", __props.property.label)}${ssrRenderAttr("value", opt)}${includeBooleanAttr(ssrLooseEqual(unref(inputValue), opt)) ? " checked" : ""} class="size-4 accent-brand-600"><span>${ssrInterpolate(opt)}</span></label>`);
					});
					_push(`<!--]-->`);
				} else _push(`<!---->`);
				if (__props.property.input_type === "checkbox" && Array.isArray(__props.property.meta?.options)) {
					_push(`<!--[-->`);
					ssrRenderList(__props.property.meta?.options, (opt, i) => {
						_push(`<label class="flex items-center gap-2 py-1 text-sm text-ink-800"><input type="checkbox"${ssrRenderAttr("name", __props.property.label)}${ssrRenderAttr("value", opt)} class="size-4 accent-brand-600"><span>${ssrInterpolate(opt)}</span></label>`);
					});
					_push(`<!--]-->`);
				} else _push(`<!---->`);
				_push(`<!--]-->`);
			} else renderVNode(_push, createVNode(resolveDynamicComponent(getComponentType(__props.property.input_type)), mergeProps(getComponentProps(__props.property), {
				onInput: handleInputChange,
				class: "ui-input"
			}), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (__props.property.input_type === "select") {
							_push(`<!--[--><option value=""${_scopeId}>--Select---</option><!--[-->`);
							ssrRenderList(__props.property.meta?.options || [], (opt, i) => {
								_push(`<option${ssrRenderAttr("value", opt)}${_scopeId}>${ssrInterpolate(opt)}</option>`);
							});
							_push(`<!--]--><!--]-->`);
						} else _push(`<!---->`);
					} else return [__props.property.input_type === "select" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode("option", { value: "" }, "--Select---"), (openBlock(true), createBlock(Fragment, null, renderList(__props.property.meta?.options || [], (opt, i) => {
						return openBlock(), createBlock("option", {
							key: i,
							value: opt
						}, toDisplayString(opt), 9, ["value"]);
					}), 128))], 64)) : createCommentVNode("", true)];
				}),
				_: 1
			}), _parent);
			if (__props.property.input_type == "file") _push(`<div class="mt-1 text-xs text-ink-500"><span class="font-semibold text-ink-700">Allowed file type:</span><span> Images (JPG, PNG, etc.), DOC, DOCX, PDF </span></div>`);
			else _push(`<!---->`);
			ssrRenderSlot(_ctx.$slots, "error", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
// app/components/event/PropertyInputView.vue
var _sfc_setup = PropertyInputView_vue_vue_type_script_setup_true_lang_default.setup;
PropertyInputView_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/event/PropertyInputView.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PropertyInputView_default = Object.assign(PropertyInputView_vue_vue_type_script_setup_true_lang_default, { __name: "EventPropertyInputView" });

export { PropertyInputView_default as P };
//# sourceMappingURL=PropertyInputView-DcL-DSvq.mjs.map
