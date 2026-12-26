import { S as Shell_default } from './Shell-RBr8q6v-.mjs';
import { v as defineComponent, g as ssrRenderComponent, y as withCtx, a4 as ssrRenderSlot, ak as renderSlot, q as mergeProps, X as useSSRContext } from '../_/vue.mjs';
import '../virtual/entry.mjs';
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
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './usePanelUser-Cqz0jRq-.mjs';
import './render-list-T7RaFHiu.mjs';
import './_virtual_public-DqK29zmn.mjs';
import './useAuthState-MHVa3w4j.mjs';

// app/layouts/app.vue?vue&type=script&setup=true&lang.ts
var app_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "app",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Shell_default, mergeProps({ panel: "member" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// app/layouts/app.vue
var _sfc_setup = app_vue_vue_type_script_setup_true_lang_default.setup;
app_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/app.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var app_default = app_vue_vue_type_script_setup_true_lang_default;

export { app_default as default };
//# sourceMappingURL=app-DcgxyRih.mjs.map
