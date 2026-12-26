import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { F as Field_default } from './Field-B5UEEx2S.mjs';
import { I as ImageUpload_default } from './ImageUpload-Dx9DGjDp.mjs';
import { v as defineComponent, n as inject, r as reactive, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, _ as ssrInterpolate, u as unref, ac as withDirectives, j as createVNode, ae as vModelText, Z as ssrRenderAttr, ag as ssrRenderDynamicModel, $ as includeBooleanAttr, a7 as ssrRenderClass, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import './UiPanelHead-DC94gYEF.mjs';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './LaravelErrors-DQXplzNm.mjs';

// app/pages/conference-admin/[id]/content.vue?vue&type=script&setup=true&lang.ts
var content_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "content",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		inject("reloadConference");
		useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const saved = conference.value.content || {};
		const form = reactive({
			hero_intro: saved.hero_intro ?? "",
			about: saved.about ?? "",
			highlights: [...saved.highlights ?? []],
			important_dates: [...saved.important_dates ?? []],
			welcome_messages: [...saved.welcome_messages ?? []],
			venue_details: saved.venue_details ?? "",
			registration_note: saved.registration_note ?? "",
			fee_includes: saved.fee_includes ?? "",
			contact: {
				email: "",
				phone: "",
				address: "",
				...saved.contact ?? {}
			},
			faq: [...saved.faq ?? []],
			notify_phone: saved.notify_phone ?? "",
			seo: {
				title: "",
				description: "",
				...saved.seo ?? {}
			},
			program_pending: saved.program_pending ?? "",
			awards_intro: saved.awards_intro ?? "",
			donation: {
				title: "",
				intro: "",
				levels_note: "",
				venue_note: "",
				contact: "",
				online_enabled: true,
				...saved.donation ?? {},
				dreams: [...saved.donation?.dreams ?? []],
				levels: [...saved.donation?.levels ?? []],
				promises: [...saved.donation?.promises ?? []],
				bank: {
					account_name: "",
					bank_branch: "",
					account_no: "",
					routing_no: "",
					mobile_banking: "",
					...saved.donation?.bank ?? {}
				}
			}
		});
		const saving = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-5xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, {
				title: "Page content",
				subtitle: "Text shown on the public conference website."
			}, null, _parent));
			_push(`<form class="space-y-6"><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Home page</h2>`);
			_push(ssrRenderComponent(Field_default, {
				label: "Hero introduction",
				hint: "Short paragraph under the conference title"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="3" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).hero_intro)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).hero_intro = $event,
						rows: "3",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).hero_intro]])];
				}),
				_: 1
			}, _parent));
			_push(`<div><div class="mb-2 flex items-center justify-between"><label class="text-sm font-semibold text-ink-900">Highlights</label><button type="button" class="text-sm font-bold text-brand-700 hover:underline"><i class="far fa-plus"></i> Add</button></div><!--[-->`);
			ssrRenderList(unref(form).highlights, (h, i) => {
				_push(`<div class="mb-2 grid gap-2 md:flex md:items-center"><input${ssrRenderAttr("value", h.title)} class="ui-input md:!w-1/3 md:shrink-0" placeholder="e.g. 40+ speakers"><input${ssrRenderAttr("value", h.text)} class="ui-input" placeholder="Description"><button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50"><i class="far fa-times"></i></button></div>`);
			});
			_push(`<!--]--></div><div><div class="mb-2 flex items-center justify-between"><label class="text-sm font-semibold text-ink-900">Important dates</label><button type="button" class="text-sm font-bold text-brand-700 hover:underline"><i class="far fa-plus"></i> Add</button></div><!--[-->`);
			ssrRenderList(unref(form).important_dates, (d, i) => {
				_push(`<div class="mb-2 grid gap-2 md:flex md:items-center"><input${ssrRenderAttr("value", d.label)} class="ui-input" placeholder="e.g. Early-bird registration ends"><input${ssrRenderAttr("value", d.date)} type="date" class="ui-input md:!w-48 md:shrink-0"><button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50"><i class="far fa-times"></i></button></div>`);
			});
			_push(`<!--]--></div></section><section class="ui-card space-y-5 p-5 md:p-8"><div class="flex items-center justify-between"><h2 class="text-lg font-extrabold text-ink-900">Welcome messages</h2><button type="button" class="text-sm font-bold text-brand-700 hover:underline"><i class="far fa-plus"></i> Add message</button></div><!--[-->`);
			ssrRenderList(unref(form).welcome_messages, (m, i) => {
				_push(`<div class="space-y-2 rounded-xl border border-ink-200 p-3"><div class="grid gap-2 md:flex md:items-center"><input${ssrRenderAttr("value", m.name)} class="ui-input" placeholder="Name, e.g. Prof. Dr. ..."><input${ssrRenderAttr("value", m.role)} class="ui-input" placeholder="Role, e.g. President, BSPMR"><button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50"><i class="far fa-times"></i></button></div><textarea rows="8" class="ui-input" placeholder="Message (blank line = new paragraph)">${ssrInterpolate(m.message)}</textarea>`);
				_push(ssrRenderComponent(ImageUpload_default, {
					modelValue: m.photo,
					"onUpdate:modelValue": ($event) => m.photo = $event,
					folder: "committee",
					label: "Photo"
				}, null, _parent));
				_push(`</div>`);
			});
			_push(`<!--]--></section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">About &amp; venue</h2>`);
			_push(ssrRenderComponent(Field_default, {
				label: "About the conference",
				hint: "Blank line = new paragraph"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="8" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).about)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).about = $event,
						rows: "8",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).about]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Venue details",
				hint: "Directions, parking, accommodation etc."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="4" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).venue_details)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).venue_details = $event,
						rows: "4",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).venue_details]])];
				}),
				_: 1
			}, _parent));
			_push(`</section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Registration</h2>`);
			_push(ssrRenderComponent(Field_default, {
				label: "What the fee includes",
				hint: "Shown in the fee table"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).fee_includes)} class="ui-input" placeholder="Kit, certificate, lunch &amp; refreshments"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).fee_includes = $event,
						class: "ui-input",
						placeholder: "Kit, certificate, lunch & refreshments"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).fee_includes]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Registration note / terms",
				hint: "Shown under the fee table"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="3" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).registration_note)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).registration_note = $event,
						rows: "3",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).registration_note]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Admin notification mobile",
				hint: "Optional. Gets an SMS for every paid registration. Never shown publicly."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).notify_phone)} class="ui-input md:!w-80 md:shrink-0" placeholder="01XXXXXXXXX"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).notify_phone = $event,
						class: "ui-input md:!w-80 md:shrink-0",
						placeholder: "01XXXXXXXXX"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).notify_phone]])];
				}),
				_: 1
			}, _parent));
			_push(`</section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Program &amp; awards notices</h2>`);
			_push(ssrRenderComponent(Field_default, {
				label: "Program pending notice",
				hint: "Shown on the Program page, e.g. Day 2 awaiting confirmation. Leave empty to hide."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="2" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).program_pending)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).program_pending = $event,
						rows: "2",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).program_pending]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Prizes & awards introduction",
				hint: "Shown at the top of the Prizes & Awards page"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="3" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).awards_intro)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).awards_intro = $event,
						rows: "3",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).awards_intro]])];
				}),
				_: 1
			}, _parent));
			_push(`</section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Donation page</h2>`);
			_push(ssrRenderComponent(Field_default, { label: "Heading" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).donation.title)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).donation.title = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donation.title]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Introduction" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="3" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).donation.intro)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).donation.intro = $event,
						rows: "3",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donation.intro]])];
				}),
				_: 1
			}, _parent));
			_push(`<label class="flex items-center gap-2 text-sm font-semibold text-ink-900"><input${ssrRenderDynamicModel("checkbox", unref(form).donation.online_enabled, void 0)} type="checkbox" class="size-4 accent-brand-600"> Accept online donations (SSLCommerz) </label><div><div class="mb-2 flex items-center justify-between"><label class="text-sm font-semibold text-ink-900">The dream (funds)</label><button type="button" class="text-sm font-bold text-brand-700 hover:underline"><i class="far fa-plus"></i> Add</button></div><!--[-->`);
			ssrRenderList(unref(form).donation.dreams, (d, i) => {
				_push(`<div class="mb-2 space-y-2 rounded-xl border border-ink-200 p-3"><div class="grid gap-2 md:flex md:items-center"><input${ssrRenderAttr("value", d.title)} class="ui-input" placeholder="Title"><input${ssrRenderAttr("value", d.target)} class="ui-input md:!w-48 md:shrink-0" placeholder="Target (BDT)"><button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50"><i class="far fa-times"></i></button></div><textarea rows="2" class="ui-input" placeholder="Description">${ssrInterpolate(d.text)}</textarea></div>`);
			});
			_push(`<!--]--></div><div><div class="mb-2 flex items-center justify-between"><label class="text-sm font-semibold text-ink-900">Giving levels</label><button type="button" class="text-sm font-bold text-brand-700 hover:underline"><i class="far fa-plus"></i> Add</button></div><!--[-->`);
			ssrRenderList(unref(form).donation.levels, (l, i) => {
				_push(`<div class="mb-2 grid gap-2 md:flex md:items-center"><input${ssrRenderAttr("value", l.name)} class="ui-input" placeholder="Friend"><input${ssrRenderAttr("value", l.amount)} class="ui-input md:!w-48 md:shrink-0" placeholder="Minimum amount (BDT)"><button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50"><i class="far fa-times"></i></button></div>`);
			});
			_push(`<!--]--><input${ssrRenderAttr("value", unref(form).donation.levels_note)} class="ui-input" placeholder="Note under the giving levels"></div><div class="grid gap-4 md:grid-cols-2">`);
			_push(ssrRenderComponent(Field_default, { label: "Account name" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).donation.bank.account_name)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).donation.bank.account_name = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donation.bank.account_name]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Bank / branch" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).donation.bank.bank_branch)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).donation.bank.bank_branch = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donation.bank.bank_branch]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Account no." }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).donation.bank.account_no)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).donation.bank.account_no = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donation.bank.account_no]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Routing no." }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).donation.bank.routing_no)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).donation.bank.routing_no = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donation.bank.routing_no]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "bKash / Nagad merchant no." }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).donation.bank.mobile_banking)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).donation.bank.mobile_banking = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donation.bank.mobile_banking]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "At the venue" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).donation.venue_note)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).donation.venue_note = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donation.venue_note]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "For queries",
				class: "md:col-span-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).donation.contact)} class="ui-input" placeholder="Name, role, mobile / email"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).donation.contact = $event,
						class: "ui-input",
						placeholder: "Name, role, mobile / email"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).donation.contact]])];
				}),
				_: 1
			}, _parent));
			_push(`</div><div><div class="mb-2 flex items-center justify-between"><label class="text-sm font-semibold text-ink-900">Our promise to donors</label><button type="button" class="text-sm font-bold text-brand-700 hover:underline"><i class="far fa-plus"></i> Add</button></div><!--[-->`);
			ssrRenderList(unref(form).donation.promises, (p, i) => {
				_push(`<div class="mb-2 grid gap-2 md:flex md:items-center"><input${ssrRenderAttr("value", p.title)} class="ui-input md:!w-60 md:shrink-0" placeholder="Title"><input${ssrRenderAttr("value", p.text)} class="ui-input" placeholder="Text"><button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50"><i class="far fa-times"></i></button></div>`);
			});
			_push(`<!--]--></div></section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Contact</h2><div class="grid gap-4 md:grid-cols-2">`);
			_push(ssrRenderComponent(Field_default, { label: "Email" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).contact.email)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).contact.email = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).contact.email]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Phone" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).contact.phone)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).contact.phone = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).contact.phone]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Secretariat address",
				class: "md:col-span-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="2" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).contact.address)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).contact.address = $event,
						rows: "2",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).contact.address]])];
				}),
				_: 1
			}, _parent));
			_push(`</div></section><section class="ui-card space-y-5 p-5 md:p-8"><div class="flex items-center justify-between"><h2 class="text-lg font-extrabold text-ink-900">FAQ</h2><button type="button" class="text-sm font-bold text-brand-700 hover:underline"><i class="far fa-plus"></i> Add question</button></div><!--[-->`);
			ssrRenderList(unref(form).faq, (f, i) => {
				_push(`<div class="space-y-2 rounded-xl border border-ink-200 p-3"><div class="grid gap-2 md:flex md:items-center"><input${ssrRenderAttr("value", f.q)} class="ui-input" placeholder="Question"><button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50"><i class="far fa-times"></i></button></div><textarea rows="2" class="ui-input" placeholder="Answer">${ssrInterpolate(f.a)}</textarea></div>`);
			});
			_push(`<!--]--></section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">SEO</h2>`);
			_push(ssrRenderComponent(Field_default, { label: "Page title" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).seo.title)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).seo.title = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).seo.title]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Description" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="2" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).seo.description)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).seo.description = $event,
						rows: "2",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).seo.description]])];
				}),
				_: 1
			}, _parent));
			_push(`</section><div class="flex justify-end"><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}><i class="${ssrRenderClass([unref(saving) ? "fa-spinner fa-spin" : "fa-save", "far"])}"></i> Save content </button></div></form></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/content.vue
var _sfc_setup = content_vue_vue_type_script_setup_true_lang_default.setup;
content_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/content.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var content_default = content_vue_vue_type_script_setup_true_lang_default;

export { content_default as default };
//# sourceMappingURL=content-Dpb9Uo6r.mjs.map
