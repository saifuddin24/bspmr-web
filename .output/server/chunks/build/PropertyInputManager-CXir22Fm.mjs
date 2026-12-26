import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { P as PropertiesEditor_default } from './PropertiesEditor-Om-kIuqj.mjs';
import { v as defineComponent, D as ref, x as ssrRenderAttrs, q as mergeProps, Z as ssrRenderAttr, ag as ssrRenderDynamicModel, u as unref, _ as ssrInterpolate, g as ssrRenderComponent, O as isRef, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-event/PropertyInputManager.vue?vue&type=script&setup=true&lang.ts
var PropertyInputManager_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PropertyInputManager",
	__ssrInlineRender: true,
	props: {
		modelValue: {
			type: Array,
			default: () => []
		},
		errors: {
			type: Object,
			default: () => ({})
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const mp = (label, input_type, meta = {}) => ({
			uuid: crypto.randomUUID(),
			source: "member",
			label,
			input_type,
			is_required: false,
			meta
		});
		const memberProperties = ref([
			mp("father_name", "text"),
			mp("mother_name", "text"),
			mp("spouse_name", "text"),
			mp("gender", "radio", { options: [
				"Male",
				"Female",
				"Other"
			] }),
			mp("date_of_birth", "date"),
			mp("marital_status", "select"),
			mp("mailing_address", "textarea"),
			mp("permanent_address", "textarea"),
			mp("bmdc_reg_no", "text"),
			mp("national_id_no", "text"),
			mp("orchid_id", "text"),
			mp("specialty", "text"),
			mp("field_of_special_interest", "text"),
			mp("member_of_other_society", "text"),
			mp("number_of_publications", "number")
		]);
		const selectedMemberProperties = computed({
			set: (propertyLabels) => {
				emitModelValue(propertyLabels, getOtherProperties());
			},
			get: () => {
				return getPropertiesToLabels();
			}
		});
		const otherProperties = computed({
			get: () => getOtherProperties(),
			set: (otherProps) => {
				emitModelValue(selectedMemberProperties.value, otherProps);
			}
		});
		function emitModelValue(memberPropertyLabels, otherProps) {
			emit("update:modelValue", [...memberProperties.value.filter((m) => {
				return memberPropertyLabels.includes(m.label);
			}), ...otherProps]);
		}
		function getPropertiesToLabels() {
			return props.modelValue.filter((prop) => !!prop.source).map((prop) => prop.label) || [];
		}
		function getOtherProperties() {
			return props.modelValue?.length > 0 ? props.modelValue.filter((prop) => !prop.source) : [];
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-8" }, _attrs))}><div><h4 class="text-base font-extrabold text-ink-900">Select Form Properties of Member</h4><div class="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
			ssrRenderList(unref(memberProperties), (property) => {
				_push(`<label${ssrRenderAttr("for", `member_property_${property.label}`)} class="flex items-center gap-2 text-sm text-ink-700"><input${ssrRenderAttr("id", `member_property_${property.label}`)}${ssrRenderDynamicModel("checkbox", unref(selectedMemberProperties), property.label)} type="checkbox" class="size-4 shrink-0 accent-brand-600"${ssrRenderAttr("value", property.label)}><span class="min-w-0 break-words">${ssrInterpolate(property.label)}</span></label>`);
			});
			_push(`<!--]--></div></div>`);
			_push(ssrRenderComponent(PropertiesEditor_default, {
				modelValue: unref(memberProperties),
				"onUpdate:modelValue": ($event) => isRef(memberProperties) ? memberProperties.value = $event : null,
				"selected-member-properties": unref(selectedMemberProperties),
				errors: __props.errors,
				"is-default": true
			}, null, _parent));
			_push(ssrRenderComponent(PropertiesEditor_default, {
				modelValue: unref(otherProperties),
				"onUpdate:modelValue": ($event) => isRef(otherProperties) ? otherProperties.value = $event : null,
				errors: __props.errors
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/PropertyInputManager.vue
var _sfc_setup = PropertyInputManager_vue_vue_type_script_setup_true_lang_default.setup;
PropertyInputManager_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/PropertyInputManager.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PropertyInputManager_default = Object.assign(PropertyInputManager_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventPropertyInputManager" });

export { PropertyInputManager_default as P };
//# sourceMappingURL=PropertyInputManager-CXir22Fm.mjs.map
