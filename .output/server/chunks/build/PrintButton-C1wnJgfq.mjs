import { x as ssrRenderAttrs, q as mergeProps, X as useSSRContext } from '../_/vue.mjs';

// app/components/PrintButton.vue
var _sfc_main = {
	__name: "PrintButton",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<button${ssrRenderAttrs(mergeProps({
				type: "button",
				class: "ui-btn-primary"
			}, _attrs))}><i class="far fa-print"></i> Print </button>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PrintButton.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=PrintButton-C1wnJgfq.mjs.map
