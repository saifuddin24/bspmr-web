import { S as Step1_default, a as Step2_default, _ as _sfc_main$1, b as _sfc_main$2 } from './Step4-CpN-P89z.mjs';
import { x as ssrRenderAttrs, g as ssrRenderComponent, D as ref, X as useSSRContext } from '../_/vue.mjs';

// app/components/auth/Modal.vue
var _sfc_main = {
	__name: "AuthModal",
	__ssrInlineRender: true,
	props: {
		isOpen: {
			type: Boolean,
			required: true
		},
		target: {
			type: String,
			default: ""
		}
	},
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		const data = ref({
			step: 1,
			phone: ""
		});
		const emit = __emit;
		const closeModal = () => {
			data.value = {
				step: 1,
				phone: ""
			};
			emit("close");
		};
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.isOpen) {
				_push(`<div${ssrRenderAttrs(_attrs)}><div class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink-950/60 p-4 backdrop-blur-xs"><div role="dialog" aria-modal="true" aria-label="Login or register" class="relative my-auto w-full max-w-md rounded-2xl border border-ink-100 bg-white p-6 shadow-2xl shadow-ink-950/30 sm:p-8"><button type="button" aria-label="Close" class="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-ink-50 hover:text-ink-900 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100"><i class="far fa-times text-base" aria-hidden="true"></i></button>`);
				if (data.value.step === 1) _push(ssrRenderComponent(Step1_default, {
					modelValue: data.value,
					"onUpdate:modelValue": ($event) => data.value = $event,
					onClose: closeModal,
					target: __props.target
				}, null, _parent));
				else _push(`<!---->`);
				if (data.value.step === 2) _push(ssrRenderComponent(Step2_default, {
					modelValue: data.value,
					"onUpdate:modelValue": ($event) => data.value = $event,
					onClose: closeModal,
					target: __props.target
				}, null, _parent));
				else _push(`<!---->`);
				if (data.value.step === 3) _push(ssrRenderComponent(_sfc_main$1, {
					modelValue: data.value,
					"onUpdate:modelValue": ($event) => data.value = $event,
					onClose: closeModal,
					target: __props.target
				}, null, _parent));
				else _push(`<!---->`);
				if (data.value.step === 4) _push(ssrRenderComponent(_sfc_main$2, {
					modelValue: data.value,
					"onUpdate:modelValue": ($event) => data.value = $event,
					onClose: closeModal,
					target: __props.target
				}, null, _parent));
				else _push(`<!---->`);
				_push(`</div></div></div>`);
			} else _push(`<!---->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/auth/Modal.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=Modal-DCDXYNZr.mjs.map
