import { u as useNoticeStore } from './notice-DyYCj7ao.mjs';
import { a as useRouter } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { N as NoticeForm_default } from './NoticeForm-mFD64ywV.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, X as useSSRContext } from '../_/vue.mjs';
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
import './render-list-T7RaFHiu.mjs';
import './TextEditor-ZIA6xwm1.mjs';

// app/pages/settings/notices/add.vue?vue&type=script&setup=true&lang.ts
var add_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "add",
	__ssrInlineRender: true,
	setup(__props) {
		const noticeStore = useNoticeStore();
		const router = useRouter();
		const handleSubmit = async (payload) => {
			try {
				await noticeStore.createNotice(payload);
				router.push("/settings/notices");
			} catch (err) {
				console.error("Failed to submit notice", err);
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Add New Notice",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{
						label: "Notices",
						to: "/settings/notices"
					},
					{ label: "Add" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(NoticeForm_default, { onSubmit: handleSubmit }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/settings/notices/add.vue
var _sfc_setup = add_vue_vue_type_script_setup_true_lang_default.setup;
add_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/notices/add.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var add_default = add_vue_vue_type_script_setup_true_lang_default;

export { add_default as default };
//# sourceMappingURL=add-D0GGHsIn.mjs.map
