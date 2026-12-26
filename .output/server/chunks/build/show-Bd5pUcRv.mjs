import { b as useRoute } from '../virtual/entry.mjs';
import { u as useApplicationsStore } from './application-COvMLM6f.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import './render-list-T7RaFHiu.mjs';

// app/pages/applications/[id]/show.vue?vue&type=script&setup=true&lang.ts
var show_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "show",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		const applicationStore = useApplicationsStore();
		const loading = ref(true);
		const error = ref(null);
		const printApplication = () => {
			(void 0).print();
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Application Details",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Applications",
						to: "/applications"
					},
					{ label: "Show" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(`<button type="button" class="ui-btn-primary"${_scopeId}><i class="far fa-print"${_scopeId}></i> Print </button>`);
					} else return [createVNode(BackButton_default), createVNode("button", {
						type: "button",
						class: "ui-btn-primary",
						onClick: printApplication
					}, [createVNode("i", { class: "far fa-print" }), createTextVNode(" Print ")])];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(error)) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-circle",
				message: unref(error)
			}, null, _parent));
			else if (unref(applicationStore)?.application) {
				_push(`<div id="application-letter" class="ui-card mx-auto max-w-3xl p-6 text-ink-900 md:p-10 print:max-w-none print:rounded-none print:border-0 print:p-0"><div class="mb-1 text-left"><p>${ssrInterpolate(new Date(unref(applicationStore)?.application.created_at).toLocaleDateString("en-GB", {
					day: "2-digit",
					month: "long",
					year: "numeric"
				}))}</p></div><div class="mb-6"><p class="mb-1">To,</p><p>${ssrInterpolate(unref(applicationStore)?.application.committee)}</p></div><div class="mb-6"><p class="break-words font-semibold"> Subject: ${ssrInterpolate(unref(applicationStore)?.application.subject)}</p></div>`);
				if (unref(applicationStore)?.application.cc) _push(`<div class="mt-6"><p><strong>CC:</strong> ${ssrInterpolate(unref(applicationStore)?.application.cc)}</p></div>`);
				else _push(`<!---->`);
				_push(`<div class="mb-4"><p>Sir,</p></div><div class="prose-bspmr mb-6 break-words text-justify leading-relaxed">${unref(applicationStore)?.application.description ?? ""}</div><div class="mb-12"><p>Therefore, I pray and hope that you would kindly consider my application.</p></div><div class="text-left"><p class="mb-8">Yours,</p><p class="font-semibold">${ssrInterpolate(unref(applicationStore)?.application.member_name)}</p><p class="text-sm">${ssrInterpolate(unref(applicationStore)?.application.designation)}</p><p class="text-sm">${ssrInterpolate(unref(applicationStore)?.application.institute)}</p></div><div class="mt-6 border-t border-ink-100 pt-4 print:hidden"><p class="flex items-center gap-2 text-sm"><strong>Status:</strong><span class="${ssrRenderClass([{
					"bg-amber-50 text-amber-700": unref(applicationStore)?.application.status === "Pending",
					"bg-green-50 text-green-700": unref(applicationStore)?.application.status === "Approved",
					"bg-red-50 text-red-700": unref(applicationStore)?.application.status === "Rejected"
				}, "rounded-full px-2.5 py-1 text-xs font-bold"])}">${ssrInterpolate(unref(applicationStore)?.application.status)}</span></p></div></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/applications/[id]/show.vue
var _sfc_setup = show_vue_vue_type_script_setup_true_lang_default.setup;
show_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/applications/[id]/show.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var show_default = show_vue_vue_type_script_setup_true_lang_default;

export { show_default as default };
//# sourceMappingURL=show-Bd5pUcRv.mjs.map
