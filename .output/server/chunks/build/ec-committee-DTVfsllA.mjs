import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { u as useEcCommitteeStore } from './ec-committee-B0XTxBqr.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, g as ssrRenderComponent, x as ssrRenderAttrs, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, X as useSSRContext } from '../_/vue.mjs';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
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

// app/components/ec/CommitteeList.vue?vue&type=script&setup=true&lang.ts
var CommitteeList_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CommitteeList",
	__ssrInlineRender: true,
	setup(__props) {
		const ecCommitteeStore = useEcCommitteeStore();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (unref(ecCommitteeStore).loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(ecCommitteeStore).committeeList?.length === 0) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-users",
				message: "No ec committee found."
			}, null, _parent));
			else {
				_push(`<div class="space-y-6"><!--[-->`);
				ssrRenderList(unref(ecCommitteeStore).committeeList, (committee) => {
					_push(`<article class="ui-card overflow-hidden"><header class="flex items-center gap-3 border-b border-ink-100 bg-ink-50 px-6 py-4"><span class="h-5 w-1 rounded-full bg-brand-600"></span><h2 class="text-lg font-bold text-ink-950">${ssrInterpolate(committee.post)}</h2></header><ul class="divide-y divide-ink-100"><!--[-->`);
					ssrRenderList(committee.member_list, (member, index) => {
						_push(`<li class="flex items-center justify-between gap-4 px-6 py-4"><div class="min-w-0 space-y-0.5 text-sm"><p class="text-base font-bold text-ink-950">${ssrInterpolate(member.prefix ? member.prefix + " " : "")}${ssrInterpolate(member.name)}</p><p class="text-ink-600">${ssrInterpolate(member.designation)}</p>`);
						if (member.institute) _push(`<p class="text-ink-500">${ssrInterpolate(member.institute)}</p>`);
						else _push(`<!---->`);
						if (member.email) _push(`<p class="flex items-center gap-1.5 pt-1"><i class="far fa-envelope text-brand-600"></i><a${ssrRenderAttr("href", `mailto:${member.email}`)} class="break-all font-semibold text-brand-700 hover:text-brand-800">${ssrInterpolate(member.email)}</a></p>`);
						else _push(`<!---->`);
						_push(`</div><div class="h-24 w-20 shrink-0">`);
						if (member.photo) _push(`<img${ssrRenderAttr("src", member.photo)} alt="Member Photo" class="size-full rounded-xl border border-ink-100 object-cover">`);
						else _push(`<div class="flex size-full flex-col items-center justify-center gap-1 rounded-xl border border-ink-100 bg-ink-50 text-center text-xs text-ink-400"><i class="far fa-user text-xl"></i> No Photo </div>`);
						_push(`</div></li>`);
					});
					_push(`<!--]--></ul></article>`);
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div>`);
		};
	}
});
// app/components/ec/CommitteeList.vue
var _sfc_setup$1 = CommitteeList_vue_vue_type_script_setup_true_lang_default.setup;
CommitteeList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ec/CommitteeList.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var CommitteeList_default = Object.assign(CommitteeList_vue_vue_type_script_setup_true_lang_default, { __name: "EcCommitteeList" });
// app/pages/ec-committee/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Leadership",
				title: "EC Committee Members",
				crumbs: [{ label: "EC Committee" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			_push(ssrRenderComponent(CommitteeList_default, null, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/ec-committee/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/ec-committee/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ec_committee_default = index_vue_vue_type_script_setup_true_lang_default;

export { ec_committee_default as default };
//# sourceMappingURL=ec-committee-DTVfsllA.mjs.map
