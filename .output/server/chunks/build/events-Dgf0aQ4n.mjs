import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { d as useAsyncData } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { E as EventCard_default } from './EventCard-CcLoUrH8.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, u as unref, X as useSSRContext } from '../_/vue.mjs';
import 'pinia';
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
import './useAuthState-MHVa3w4j.mjs';
import './Modal-DCDXYNZr.mjs';
import './Step4-CpN-P89z.mjs';

// app/pages/events/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const eventStore = useEventStore();
		const { events } = (0, composables_exports.storeToRefs)(eventStore);
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("events", async () => {
			return await eventStore.fetchPublishedEvents() ?? [];
		})), await __temp, __restore();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "What's on",
				title: "Our Events",
				subtitle: "Conferences, CMEs and workshops organised by BSPMR. Register early to secure your seat.",
				crumbs: [{ label: "Events" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (unref(events)?.length) {
				_push(`<div class="grid items-stretch gap-6 md:grid-cols-2"><!--[-->`);
				ssrRenderList(unref(events), (event) => {
					_push(ssrRenderComponent(EventCard_default, {
						key: event.id,
						event
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-calendar-times",
				message: "No upcoming events right now. Please check back soon."
			}, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/events/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/events/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var events_default = index_vue_vue_type_script_setup_true_lang_default;

export { events_default as default };
//# sourceMappingURL=events-Dgf0aQ4n.mjs.map
