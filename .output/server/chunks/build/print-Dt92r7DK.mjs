import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { N as NuxtLink } from '../virtual/entry.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, a7 as ssrRenderClass, _ as ssrInterpolate, j as createVNode, a3 as toDisplayString, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/print/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const reports = [
			{
				label: "Member List",
				to: "/print/member-list",
				icon: "fa-id-card",
				hint: "Print or export the member directory"
			},
			{
				label: "Events",
				to: "/print/event-response",
				icon: "fa-calendar-check",
				hint: "Registration responses per event"
			},
			{
				label: "Payments",
				to: "/print/payments",
				icon: "fa-receipt",
				hint: "Payment list and Excel export"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Reports & Printing",
				subtitle: "Printable lists and reports.",
				crumbs: [{
					label: "Admin",
					to: "/admin"
				}, { label: "Report & Printing" }]
			}, null, _parent));
			_push(`<div class="grid gap-4 md:grid-cols-3"><!--[-->`);
			ssrRenderList(reports, (r) => {
				_push(ssrRenderNuxtLink(NuxtLink, {
					key: r.to,
					to: r.to,
					class: "ui-card-hover group flex items-center gap-4 p-5"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-700"${_scopeId}><i class="${ssrRenderClass([r.icon, "far"])}"${_scopeId}></i></span><span class="min-w-0"${_scopeId}><span class="block text-base font-extrabold text-ink-900"${_scopeId}>${ssrInterpolate(r.label)}</span><span class="block text-xs text-ink-600"${_scopeId}>${ssrInterpolate(r.hint)}</span></span><i class="far fa-arrow-right ml-auto text-sm text-brand-700 transition-transform group-hover:translate-x-1"${_scopeId}></i>`);
						else return [
							createVNode("span", { class: "flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-700" }, [createVNode("i", { class: ["far", r.icon] }, null, 2)]),
							createVNode("span", { class: "min-w-0" }, [createVNode("span", { class: "block text-base font-extrabold text-ink-900" }, toDisplayString(r.label), 1), createVNode("span", { class: "block text-xs text-ink-600" }, toDisplayString(r.hint), 1)]),
							createVNode("i", { class: "far fa-arrow-right ml-auto text-sm text-brand-700 transition-transform group-hover:translate-x-1" })
						];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></div>`);
		};
	}
});
// app/pages/print/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/print/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var print_default = index_vue_vue_type_script_setup_true_lang_default;

export { print_default as default };
//# sourceMappingURL=print-Dt92r7DK.mjs.map
