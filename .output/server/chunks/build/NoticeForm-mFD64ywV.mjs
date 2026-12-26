import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { _ as _sfc_main } from './TextEditor-ZIA6xwm1.mjs';
import { v as defineComponent, D as ref, x as ssrRenderAttrs, q as mergeProps, Z as ssrRenderAttr, u as unref, _ as ssrInterpolate, g as ssrRenderComponent, O as isRef, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-content/NoticeForm.vue?vue&type=script&setup=true&lang.ts
var NoticeForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "NoticeForm",
	__ssrInlineRender: true,
	props: { noticeData: {
		type: Object,
		default: null
	} },
	emits: ["submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
		const title = ref(props.noticeData?.title || "");
		const description = ref(props.noticeData?.description || "");
		const type = ref(props.noticeData?.type || "");
		const publish_date = ref(props.noticeData?.publish_date || today);
		const errors = ref(null);
		const loading = ref(false);
		const allowedTypes = [
			"Official Notice",
			"Job Circular",
			"Scholarship",
			"Training Programs",
			"Fellowship",
			"Others"
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-6 p-5 md:p-8" }, _attrs))}><div><label for="notice-title" class="ui-label">Title</label><input id="notice-title"${ssrRenderAttr("value", unref(title))} type="text" class="ui-input" placeholder="Enter notice title">`);
			if (unref(errors)?.title) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(errors).title[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><span class="ui-label">Description</span>`);
			_push(ssrRenderComponent(_sfc_main, {
				modelValue: unref(description),
				"onUpdate:modelValue": ($event) => isRef(description) ? description.value = $event : null,
				placeholder: "Enter notice description"
			}, null, _parent));
			if (unref(errors)?.description) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(errors).description[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="grid gap-6 md:grid-cols-2"><div><label for="notice-type" class="ui-label">Type</label><select id="notice-type" class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(unref(type)) ? ssrLooseContain(unref(type), "") : ssrLooseEqual(unref(type), "")) ? " selected" : ""}>Select type</option><!--[-->`);
			ssrRenderList(allowedTypes, (t) => {
				_push(`<option${ssrRenderAttr("value", t)}${includeBooleanAttr(Array.isArray(unref(type)) ? ssrLooseContain(unref(type), t) : ssrLooseEqual(unref(type), t)) ? " selected" : ""}>${ssrInterpolate(t)}</option>`);
			});
			_push(`<!--]--></select>`);
			if (unref(errors)?.type) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(errors).type[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="notice-date" class="ui-label">Publish Date</label><input id="notice-date"${ssrRenderAttr("value", unref(publish_date))} type="date" class="ui-input">`);
			if (unref(errors)?.publish_date) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(errors).publish_date[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div></div><div><label for="notice-file" class="ui-label">Attachment File (Max 50MB)</label><input id="notice-file" type="file" class="ui-input">`);
			if (unref(errors)?.file) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(errors).file[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="flex justify-end border-t border-ink-100 pt-5"><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>${ssrInterpolate(unref(loading) ? "Processing..." : __props.noticeData ? "Update Notice" : "Save Notice")}</button></div></div>`);
		};
	}
});
// app/components/admin-content/NoticeForm.vue
var _sfc_setup = NoticeForm_vue_vue_type_script_setup_true_lang_default.setup;
NoticeForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-content/NoticeForm.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var NoticeForm_default = Object.assign(NoticeForm_vue_vue_type_script_setup_true_lang_default, { __name: "AdminContentNoticeForm" });

export { NoticeForm_default as N };
//# sourceMappingURL=NoticeForm-mFD64ywV.mjs.map
