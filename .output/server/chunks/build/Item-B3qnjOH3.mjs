import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useNuxtApp, N as NuxtLink } from '../virtual/entry.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, _ as ssrInterpolate, y as withCtx, j as createVNode, a2 as createTextVNode, X as useSSRContext } from '../_/vue.mjs';

// app/components/notice/Item.vue?vue&type=script&setup=true&lang.ts
var Item_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Item",
	__ssrInlineRender: true,
	props: { notice: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const { $swal } = useNuxtApp();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col gap-4 rounded-2xl border border-ink-100 bg-white p-5 transition-all hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5 md:flex-row md:items-center md:p-6" }, _attrs))}><span class="hidden size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 md:flex"><i class="far fa-bullhorn"></i></span><div class="min-w-0 flex-1"><p class="line-clamp-2 text-lg font-bold leading-snug text-ink-900">${ssrInterpolate(__props.notice.title)}</p><p class="mt-1 text-xs font-semibold text-ink-600"><i class="far fa-calendar-alt mr-1.5"></i>${ssrInterpolate(new Date(__props.notice.publish_date).toLocaleDateString("en-GB"))}</p></div><div class="flex shrink-0 flex-wrap gap-2">`);
			if (__props.notice.file) _push(`<button type="button" class="ui-btn-primary px-4 py-2 text-xs"><i class="far fa-file-download"></i> Download </button>`);
			else _push(`<!---->`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/notices/${__props.notice.id}/show`,
				class: "ui-btn-outline px-4 py-2 text-xs"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> Details `);
					else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" Details ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/components/notice/Item.vue
var _sfc_setup = Item_vue_vue_type_script_setup_true_lang_default.setup;
Item_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/notice/Item.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Item_default = Object.assign(Item_vue_vue_type_script_setup_true_lang_default, { __name: "NoticeItem" });

export { Item_default as I };
//# sourceMappingURL=Item-B3qnjOH3.mjs.map
