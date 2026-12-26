import { u as useInstituteStore } from './institute-1eVug-oX.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, I as watch, x as ssrRenderAttrs, q as mergeProps, a7 as ssrRenderClass, u as unref, Z as ssrRenderAttr, _ as ssrInterpolate, af as ssrRenderTeleport, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/institute/Input.vue?vue&type=script&setup=true&lang.ts
var Input_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Input",
	__ssrInlineRender: true,
	props: {
		modelValue: {
			type: Number,
			default: null
		},
		canAddNew: {
			type: Boolean,
			default: true
		},
		clearable: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const instituteStore = useInstituteStore();
		const selectedInstitute = ref(null);
		const query = ref("");
		const open = ref(false);
		const showAddModal = ref(false);
		const newInstituteName = ref("");
		const newInstituteType = ref("Govt");
		const root = ref(null);
		watch(() => props.modelValue, (val) => {
			if (typeof val === "number") selectedInstitute.value = val;
			else selectedInstitute.value = null;
		}, { immediate: true });
		const filteredInstitutes = computed(() => {
			const cleanList = JSON.parse(JSON.stringify(instituteStore.institutes));
			if (!query.value) return cleanList;
			return cleanList.filter((i) => i.name.toLowerCase().includes(query.value.toLowerCase()));
		});
		const selectedInstituteName = computed(() => {
			const institute = instituteStore.institutes.find((i) => i.id === selectedInstitute.value);
			return institute ? `${institute.name} (${institute.type})` : "";
		});
		const inputText = computed(() => open.value ? query.value : selectedInstituteName.value);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "root",
				ref: root
			}, _attrs))}><div class="${ssrRenderClass([{ "animate-pulse opacity-50": unref(instituteStore).loading }, "relative"])}"><input type="text" class="ui-input pr-10" placeholder="Search or Select an Institute" autocomplete="off"${ssrRenderAttr("value", unref(inputText))}><button type="button" aria-label="Clear institute" class="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink-400 transition-colors hover:text-ink-900"><i class="far fa-times"></i></button>`);
			if (unref(open)) {
				_push(`<ul class="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-ink-100 bg-white py-1 shadow-xl shadow-ink-900/10"><li class="px-4 py-2 text-sm text-ink-400">Select an institute</li><!--[-->`);
				ssrRenderList(unref(filteredInstitutes), (institute) => {
					_push(`<li role="option" class="${ssrRenderClass([{ "bg-brand-50 font-semibold text-brand-700": institute.id === unref(selectedInstitute) }, "cursor-pointer px-4 py-2 text-sm text-ink-800 transition-colors hover:bg-brand-50"])}">${ssrInterpolate(institute.name)} (${ssrInterpolate(institute.type)}) </li>`);
				});
				_push(`<!--]-->`);
				if (unref(filteredInstitutes).length === 0) _push(`<li class="px-4 py-3 text-sm text-ink-500"> No match found. </li>`);
				else _push(`<!---->`);
				_push(`</ul>`);
			} else _push(`<!---->`);
			_push(`</div>`);
			if (__props.canAddNew === true) {
				_push(`<!--[--><button class="mt-2 text-sm font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800" type="button"> Can&#39;t find your institute? Add new </button>`);
				ssrRenderTeleport(_push, (_push) => {
					if (unref(showAddModal)) _push(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 px-4 backdrop-blur-xs"><div class="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl"><h3 class="text-center text-xl font-bold text-ink-950">Add New Institute</h3><div><label class="ui-label">Name</label><input${ssrRenderAttr("value", unref(newInstituteName))} class="ui-input" type="text" placeholder="Institute Name"></div><div><label class="ui-label">Type</label><select class="ui-input"><option value="Govt"${includeBooleanAttr(Array.isArray(unref(newInstituteType)) ? ssrLooseContain(unref(newInstituteType), "Govt") : ssrLooseEqual(unref(newInstituteType), "Govt")) ? " selected" : ""}>Govt</option><option value="Private"${includeBooleanAttr(Array.isArray(unref(newInstituteType)) ? ssrLooseContain(unref(newInstituteType), "Private") : ssrLooseEqual(unref(newInstituteType), "Private")) ? " selected" : ""}>Private</option></select></div><div class="flex justify-center gap-3 pt-2"><button class="ui-btn-outline" type="button"> Cancel </button><button class="ui-btn-primary" type="button">Add</button></div></div></div>`);
					else _push(`<!---->`);
				}, "body", false, _parent);
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/institute/Input.vue
var _sfc_setup = Input_vue_vue_type_script_setup_true_lang_default.setup;
Input_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/institute/Input.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Input_default = Object.assign(Input_vue_vue_type_script_setup_true_lang_default, { __name: "InstituteInput" });

export { Input_default as I };
//# sourceMappingURL=Input-C-OeTFsn.mjs.map
