import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { v as defineComponent, n as inject, D as ref, g as ssrRenderComponent, y as withCtx, a4 as ssrRenderSlot, ak as renderSlot, q as mergeProps, u as unref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/conf-admin/Head.vue?vue&type=script&setup=true&lang.ts
var Head_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Head",
	__ssrInlineRender: true,
	props: {
		title: {},
		subtitle: {},
		overview: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const conference = inject("conference", ref(null));
		const crumbs = computed(() => {
			const c = conference.value;
			const list = [{
				label: "Admin",
				to: "/admin"
			}, {
				label: "Conferences",
				to: "/conference-admin"
			}];
			if (c) list.push(props.overview ? { label: c.short_name } : {
				label: c.short_name,
				to: `/conference-admin/${c.id}`
			});
			if (!props.overview && props.title) list.push({ label: props.title });
			return list;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(UiPanelHead_default, mergeProps({
				title: __props.overview ? unref(conference)?.short_name || "" : __props.title || "",
				subtitle: __props.subtitle ?? (__props.overview ? unref(conference)?.title : unref(conference)?.short_name),
				crumbs: unref(crumbs)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// app/components/conf-admin/Head.vue
var _sfc_setup = Head_vue_vue_type_script_setup_true_lang_default.setup;
Head_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/conf-admin/Head.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Head_default = Object.assign(Head_vue_vue_type_script_setup_true_lang_default, { __name: "ConfAdminHead" });

export { Head_default as H };
//# sourceMappingURL=Head-BFc3ch5a.mjs.map
