import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { v as defineComponent, g as ssrRenderComponent, x as ssrRenderAttrs, q as mergeProps, _ as ssrInterpolate, Z as ssrRenderAttr, X as useSSRContext } from '../_/vue.mjs';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './render-list-T7RaFHiu.mjs';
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

// app/components/contact/ContactInfo.vue?vue&type=script&setup=true&lang.ts
var address = "Room:130, Block: C, Bangladesh Medical University, Shahbag, Dhaka-1000";
var phone = "01958060780";
var whatsappNumber = "8801958060780";
var email = "bspmrcon@gmail.com";
var ContactInfo_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ContactInfo",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid gap-6 md:grid-cols-3" }, _attrs))}><div class="ui-card p-6 text-center md:p-8"><span class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600"><i class="far fa-map-marker-alt"></i></span><h2 class="mt-4 text-lg font-bold text-ink-950">Address</h2><p class="mt-2 text-sm leading-relaxed text-ink-600">${ssrInterpolate(address)}</p></div><div class="ui-card p-6 text-center md:p-8"><span class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600"><i class="far fa-phone-alt"></i></span><h2 class="mt-4 text-lg font-bold text-ink-950">Phone &amp; WhatsApp</h2><div class="mt-2 flex flex-col gap-1 text-sm"><a${ssrRenderAttr("href", `tel:${phone}`)} class="font-semibold text-brand-700 transition-colors hover:text-brand-800">${ssrInterpolate(phone)}</a><a${ssrRenderAttr("href", `https://wa.me/${whatsappNumber}`)} target="_blank" rel="noopener" class="font-semibold text-brand-700 transition-colors hover:text-brand-800"> WhatsApp: ${ssrInterpolate(phone)}</a></div></div><div class="ui-card p-6 text-center md:p-8"><span class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600"><i class="far fa-envelope"></i></span><h2 class="mt-4 text-lg font-bold text-ink-950">Email</h2><a${ssrRenderAttr("href", `mailto:${email}`)} class="mt-2 inline-block break-all text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800">${ssrInterpolate(email)}</a></div></div>`);
		};
	}
});
// app/components/contact/ContactInfo.vue
var _sfc_setup$1 = ContactInfo_vue_vue_type_script_setup_true_lang_default.setup;
ContactInfo_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/contact/ContactInfo.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ContactInfo_default = Object.assign(ContactInfo_vue_vue_type_script_setup_true_lang_default, { __name: "ContactInfo" });
// app/pages/contact.vue?vue&type=script&setup=true&lang.ts
var contact_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "contact",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Reach us",
				title: "Contact Us",
				subtitle: "Get in touch with BSPMR.",
				crumbs: [{ label: "Contact" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			_push(ssrRenderComponent(ContactInfo_default, null, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/contact.vue
var _sfc_setup = contact_vue_vue_type_script_setup_true_lang_default.setup;
contact_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var contact_default = contact_vue_vue_type_script_setup_true_lang_default;

export { contact_default as default };
//# sourceMappingURL=contact-BUlsm385.mjs.map
