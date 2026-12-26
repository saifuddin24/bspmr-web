import { u as useNoticeStore } from './notice-DyYCj7ao.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { I as Item_default } from './Item-B3qnjOH3.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, g as ssrRenderComponent, u as unref, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
import 'pinia';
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
import 'unhead/utils';
import 'axios';
import './nuxt-link-ssr-render-D8MenVSh.mjs';

// app/pages/notices/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const noticeStore = useNoticeStore();
		const publishedNotices = ref(null);
		const loading = computed(() => noticeStore.loading);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Announcements",
				title: "Latest Published Notices",
				subtitle: "Important announcements and circulars from BSPMR.",
				crumbs: [{ label: "Notices" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (unref(loading) || unref(publishedNotices) === null) _push(ssrRenderComponent(common_default, null, null, _parent));
			else {
				_push(`<!--[-->`);
				if (unref(publishedNotices).length > 0) {
					_push(`<div class="mx-auto max-w-4xl space-y-4"><!--[-->`);
					ssrRenderList(unref(publishedNotices), (notice) => {
						_push(ssrRenderComponent(Item_default, {
							key: notice.id,
							notice
						}, null, _parent));
					});
					_push(`<!--]--></div>`);
				} else _push(ssrRenderComponent(UiEmpty_default, {
					icon: "fa-bullhorn",
					message: "No published notices available."
				}, null, _parent));
				_push(`<!--]-->`);
			}
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/notices/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/notices/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var notices_default = index_vue_vue_type_script_setup_true_lang_default;

export { notices_default as default };
//# sourceMappingURL=notices-B5hcVQ0o.mjs.map
