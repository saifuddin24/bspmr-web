import { u as useNuxtApp } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { L as LaravelErrors_default } from './LaravelErrors-DQXplzNm.mjs';
import { v as defineComponent, D as ref, I as watch, x as ssrRenderAttrs, Z as ssrRenderAttr, u as unref, _ as ssrInterpolate, q as mergeProps, g as ssrRenderComponent, E as computed, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-event/form/NameInput.vue?vue&type=script&setup=true&lang.ts
var NameInput_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "NameInput",
	__ssrInlineRender: true,
	props: {
		modelValue: String,
		errors: Array
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const title = ref(props?.modelValue || "");
		watch(title, (val) => emits("update:modelValue", val));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><label for="event-title" class="ui-label">Event Name</label><input id="event-title"${ssrRenderAttr("value", unref(title))} type="text" class="ui-input" placeholder="Enter event name">`);
			if (__props.errors?.length) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(__props.errors[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/form/NameInput.vue
var _sfc_setup$4 = NameInput_vue_vue_type_script_setup_true_lang_default.setup;
NameInput_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/form/NameInput.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var NameInput_default = Object.assign(NameInput_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventFormNameInput" });
// app/components/admin-event/form/StartDateInput.vue?vue&type=script&setup=true&lang.ts
var StartDateInput_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StartDateInput",
	__ssrInlineRender: true,
	props: {
		modelValue: String,
		errors: Array
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const started_date = ref(props?.modelValue || "");
		watch(started_date, (val) => emits("update:modelValue", val));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "min-w-0" }, _attrs))}><label for="event-started-date" class="ui-label">Start Date</label><input id="event-started-date"${ssrRenderAttr("value", unref(started_date))} type="date" class="ui-input">`);
			if (__props.errors?.length) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(__props.errors[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/form/StartDateInput.vue
var _sfc_setup$3 = StartDateInput_vue_vue_type_script_setup_true_lang_default.setup;
StartDateInput_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/form/StartDateInput.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var StartDateInput_default = Object.assign(StartDateInput_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventFormStartDateInput" });
// app/components/admin-event/form/DurationInput.vue?vue&type=script&setup=true&lang.ts
var DurationInput_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DurationInput",
	__ssrInlineRender: true,
	props: {
		modelValue: Number,
		errors: Array
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const durationMonthDay = ref({
			months: Math.floor((props.modelValue ?? 0) / 30),
			days: Math.floor((props.modelValue ?? 0) % 30)
		});
		watch(() => ({
			months: Number(durationMonthDay.value.months),
			days: Number(durationMonthDay.value.days)
		}), (val) => {
			emits("update:modelValue", val.days + val.months * 30);
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "min-w-0" }, _attrs))}><div class="grid grid-cols-2 gap-4"><div><label for="event-months" class="ui-label">Duration Month(s)</label><input id="event-months"${ssrRenderAttr("value", unref(durationMonthDay).months)} type="number" min="0" max="12" class="ui-input"></div><div><label for="event-days" class="ui-label">Duration Day(s)</label><input id="event-days"${ssrRenderAttr("value", unref(durationMonthDay).days)} type="number" min="0" max="29" class="ui-input"></div></div>`);
			if (__props.errors?.length) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(__props.errors[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/form/DurationInput.vue
var _sfc_setup$2 = DurationInput_vue_vue_type_script_setup_true_lang_default.setup;
DurationInput_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/form/DurationInput.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var DurationInput_default = Object.assign(DurationInput_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventFormDurationInput" });
// app/components/admin-event/CategoryInputItem.vue?vue&type=script&setup=true&lang.ts
var CategoryInputItem_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CategoryInputItem",
	__ssrInlineRender: true,
	props: {
		category: {
			type: Object,
			required: true
		},
		errors: Object,
		index: Number
	},
	emits: ["update:category", "remove"],
	setup(__props) {
		const props = __props;
		function getErrors(field) {
			return (props?.errors || {})[`registration_categories.${props.index}.${field}`] || [];
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "relative rounded-xl border border-ink-100 bg-ink-50 p-4" }, _attrs))}><button type="button" class="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50" aria-label="Remove category"><i class="far fa-trash-alt"></i></button><div class="grid gap-4 pr-8 md:grid-cols-[1fr_minmax(0,18rem)]"><div class="min-w-0"><label class="ui-label">Category Name</label><input${ssrRenderAttr("value", __props.category.name)} type="text" placeholder="Type Category Name" class="ui-input bg-white">`);
			if (getErrors("name").length) _push(ssrRenderComponent(LaravelErrors_default, { errors: getErrors("name") }, null, _parent));
			else _push(`<!---->`);
			_push(`</div><div class="min-w-0"><label class="ui-label whitespace-nowrap">Registration fee</label><div class="flex items-stretch"><input${ssrRenderAttr("value", __props.category.registration_fee)} type="number" min="0" max="50000" step="1" placeholder="Fee" class="ui-input min-w-0 flex-1 rounded-r-none border-r-0 bg-white"><select class="ui-input w-24 shrink-0 rounded-l-none bg-white"><option value="BDT"${includeBooleanAttr(Array.isArray(__props.category.registration_currency) ? ssrLooseContain(__props.category.registration_currency, "BDT") : ssrLooseEqual(__props.category.registration_currency, "BDT")) ? " selected" : ""}>BDT</option><option value="USD"${includeBooleanAttr(Array.isArray(__props.category.registration_currency) ? ssrLooseContain(__props.category.registration_currency, "USD") : ssrLooseEqual(__props.category.registration_currency, "USD")) ? " selected" : ""}>USD</option><option value="EUR"${includeBooleanAttr(Array.isArray(__props.category.registration_currency) ? ssrLooseContain(__props.category.registration_currency, "EUR") : ssrLooseEqual(__props.category.registration_currency, "EUR")) ? " selected" : ""}>EUR</option></select></div>`);
			if (getErrors("registration_currency").length || getErrors("registration_fee").length) _push(ssrRenderComponent(LaravelErrors_default, { errors: [...getErrors("registration_fee"), ...getErrors("registration_currency")] }, null, _parent));
			else _push(`<!---->`);
			_push(`</div></div></div>`);
		};
	}
});
// app/components/admin-event/CategoryInputItem.vue
var _sfc_setup$1 = CategoryInputItem_vue_vue_type_script_setup_true_lang_default.setup;
CategoryInputItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/CategoryInputItem.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var CategoryInputItem_default = Object.assign(CategoryInputItem_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventCategoryInputItem" });
// app/components/admin-event/RegistrationCategoriesEditor.vue?vue&type=script&setup=true&lang.ts
var RegistrationCategoriesEditor_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RegistrationCategoriesEditor",
	__ssrInlineRender: true,
	props: {
		modelValue: {
			type: Array,
			default: () => []
		},
		errors: Object
	},
	emits: ["update:modelValue", "removeItem"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { $swal } = useNuxtApp();
		const categories = computed({
			get: () => props.modelValue,
			set: (val) => emit("update:modelValue", val)
		});
		const remove = async (uuid, id) => {
			if (!(await $swal.fire({
				title: "Remove this registration category?",
				icon: "question",
				showCancelButton: true,
				confirmButtonText: "Remove"
			})).isConfirmed) return;
			categories.value = categories.value.filter((cat) => {
				if (uuid && cat.uuid === uuid) return false;
				if (id && cat.id === id) return false;
				return true;
			});
			emit("removeItem", uuid || id);
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><!--[-->`);
			ssrRenderList(unref(categories), (category, index) => {
				_push(ssrRenderComponent(CategoryInputItem_default, {
					key: category.uuid || category.id,
					category: unref(categories)[index],
					"onUpdate:category": ($event) => unref(categories)[index] = $event,
					errors: __props.errors,
					index,
					onRemove: ($event) => remove(category?.uuid, category?.id)
				}, null, _parent));
			});
			_push(`<!--]--><div class="flex justify-center"><button type="button" class="ui-btn-outline"><i class="far fa-plus-circle"></i> Add More Category </button></div></div>`);
		};
	}
});
// app/components/admin-event/RegistrationCategoriesEditor.vue
var _sfc_setup = RegistrationCategoriesEditor_vue_vue_type_script_setup_true_lang_default.setup;
RegistrationCategoriesEditor_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/RegistrationCategoriesEditor.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var RegistrationCategoriesEditor_default = Object.assign(RegistrationCategoriesEditor_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventRegistrationCategoriesEditor" });

export { DurationInput_default as D, NameInput_default as N, RegistrationCategoriesEditor_default as R, StartDateInput_default as S };
//# sourceMappingURL=RegistrationCategoriesEditor-dPKWN0Xw.mjs.map
