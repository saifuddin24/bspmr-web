import { b as useRoute, u as useNuxtApp, f as useState, p as page_default } from '../virtual/entry.mjs';
import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { v as defineComponent, I as watch, p as provide, x as ssrRenderAttrs, u as unref, g as ssrRenderComponent, E as computed, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/conference-admin/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const { api, base, errorMessage } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const id = computed(() => route.params.id);
		const conference = ref(null);
		const stats = ref(null);
		const current = useState("conference-admin-current", () => null);
		async function reload() {
			try {
				const { data } = await api.get(`${base}/conferences/${id.value}`);
				conference.value = data.conference;
				stats.value = data.stats;
				current.value = data.conference;
			} catch (error) {
				$swal.fire("Error", errorMessage(error), "error");
			}
		}
		watch(id, () => {
			conference.value = null;
			current.value = null;
			reload();
		});
		provide("conference", conference);
		provide("conferenceStats", stats);
		provide("reloadConference", reload);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (!unref(conference)) {
				_push(`<div class="mx-auto w-full max-w-6xl">`);
				_push(ssrRenderComponent(common_default, null, null, _parent));
				_push(`</div>`);
			} else _push(ssrRenderComponent(page_default, null, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/conference-admin/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-BVjnJbRG.mjs.map
