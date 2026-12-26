import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, u as useNuxtApp, a as useRouter, N as NuxtLink, h as useRuntimeConfig } from '../virtual/entry.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { u as useAuthState } from './useAuthState-MHVa3w4j.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { _ as _sfc_main } from './Modal-DCDXYNZr.mjs';
import { v as defineComponent, g as ssrRenderComponent, u as unref, Z as ssrRenderAttr, _ as ssrInterpolate, y as withCtx, j as createVNode, a2 as createTextVNode, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './Step4-CpN-P89z.mjs';

// app/pages/events/[eventId]/show.vue?vue&type=script&setup=true&lang.ts
var show_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "show",
	__ssrInlineRender: true,
	setup(__props) {
		const id = useRoute().params.eventId;
		const store = useEventStore();
		const { $swal } = useNuxtApp();
		const loading = ref(true);
		useRouter();
		useAuthState();
		const isAuthModalOpen = ref(false);
		const config = useRuntimeConfig();
		const conferenceLink = computed(() => String(id) === String(config.public.conferenceEventId) ? config.public.conferenceUrl : "");
		const eventFormLink = computed(() => {
			return `/events/${store.event?.id}/registrations/form`;
		});
		const formatDateTime = (dateString, timeString) => {
			const options = {
				weekday: "long",
				year: "numeric",
				month: "long",
				day: "numeric",
				hour: "2-digit",
				minute: "2-digit"
			};
			if (timeString) {
				const [hours, minutes] = timeString.split(":");
				const date = new Date(dateString);
				date.setHours(parseInt(hours), parseInt(minutes));
				return date.toLocaleDateString("en-US", options);
			}
			return new Date(dateString).toLocaleDateString("en-US", options);
		};
		const formatTime12Hour = (timeString) => {
			if (!timeString) return "";
			const [hours, minutes] = timeString.split(":");
			const hour = parseInt(hours);
			const ampm = hour >= 12 ? "PM" : "AM";
			return `${hour % 12 || 12}:${minutes} ${ampm}`;
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Event",
				title: !unref(loading) && unref(store).event?.name || "Event details",
				crumbs: [{
					label: "Events",
					to: "/events"
				}, { label: !unref(loading) && unref(store).event?.name || "Details" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else {
				_push(`<div class="grid items-start gap-8 lg:grid-cols-3"><div class="min-w-0 space-y-6 lg:col-span-2"><div class="overflow-hidden rounded-3xl border border-ink-100 bg-white">`);
				if (unref(store).event?.cover_photo) _push(`<img${ssrRenderAttr("src", unref(store).event.cover_photo)} class="h-64 w-full object-cover sm:h-80 lg:h-96" alt="Event cover">`);
				else _push(`<div class="flex h-64 w-full items-center justify-center bg-ink-900 sm:h-80 lg:h-96"><i class="far fa-calendar-alt text-6xl text-white/20"></i></div>`);
				_push(`</div><section class="ui-card p-6 md:p-8"><h2 class="mb-4 flex items-center gap-3 text-2xl font-bold text-ink-950"><span class="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><i class="far fa-info-circle"></i></span> About This Event </h2><div class="prose-bspmr whitespace-pre-line">${unref(store).event?.description ?? ""}</div></section><section class="ui-card p-6 md:p-8"><h2 class="mb-4 flex items-center gap-3 text-2xl font-bold text-ink-950"><span class="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><i class="far fa-clock"></i></span> Event Schedule </h2><div class="flex items-start gap-4 rounded-2xl bg-ink-50 p-5"><div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white"><i class="far fa-calendar-day"></i></div><div class="min-w-0"><h3 class="font-bold text-ink-950">Date &amp; Time</h3><p class="mt-1 text-ink-600">${ssrInterpolate(formatDateTime(unref(store).event?.started_date, unref(store).event?.start_time))}</p>`);
				if (unref(store).event?.duration) _push(`<p class="mt-1 text-sm text-ink-600"> Duration: ${ssrInterpolate(unref(store).event?.duration)} ${ssrInterpolate(unref(store).event?.duration > 1 ? "days" : "day")}</p>`);
				else _push(`<!---->`);
				_push(`</div></div></section>`);
				if (unref(store).event?.registration_categories?.length) {
					_push(`<section class="ui-card p-6 md:p-8"><h2 class="mb-4 flex items-center gap-3 text-2xl font-bold text-ink-950"><span class="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><i class="far fa-ticket-alt"></i></span> Registration Options </h2><div class="grid gap-3 sm:grid-cols-2"><!--[-->`);
					ssrRenderList(unref(store).event.registration_categories, (category) => {
						_push(`<div class="rounded-2xl border border-ink-100 bg-ink-50 p-4"><h3 class="font-bold text-ink-950">${ssrInterpolate(category.name)}</h3><p class="mt-1 font-semibold text-brand-700">${ssrInterpolate(category.registration_currency)} ${ssrInterpolate(category.registration_fee)}</p></div>`);
					});
					_push(`<!--]--></div></section>`);
				} else _push(`<!---->`);
				if (unref(store).event?.location) {
					_push(`<section class="ui-card p-6 md:p-8"><h2 class="mb-4 flex items-center gap-3 text-2xl font-bold text-ink-950"><span class="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><i class="far fa-map-marked-alt"></i></span> Event Location </h2><div class="flex items-start gap-4 rounded-2xl bg-ink-50 p-5"><div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white"><i class="far fa-map-marker-alt"></i></div><div class="min-w-0"><h3 class="font-bold text-ink-950">Venue</h3><p class="mt-1 text-ink-600">${ssrInterpolate(unref(store).event?.location)}</p></div></div>`);
					if (unref(store).event?.google_map_link) _push(`<div class="mt-4 h-64 overflow-hidden rounded-2xl bg-ink-100"><iframe${ssrRenderAttr("src", unref(store).event.google_map_link)} width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>`);
					else _push(`<div class="mt-4 flex h-64 items-center justify-center rounded-2xl bg-ink-100 text-ink-400"><i class="far fa-map text-4xl opacity-40"></i></div>`);
					_push(`</section>`);
				} else _push(`<!---->`);
				_push(`</div><aside class="lg:sticky lg:top-24"><div class="ui-card space-y-5 p-6">`);
				if (unref(conferenceLink)) _push(`<div class="grid gap-3 border-b border-ink-100 pb-5"><h3 class="text-xl font-bold text-ink-950">Conference Website</h3><p class="text-sm text-ink-600"> Speakers, scientific program, committees, venue and more. </p><a${ssrRenderAttr("href", unref(conferenceLink))} target="_blank" rel="noopener" class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-ink-950"><i class="far fa-globe"></i> Visit Conference Website </a></div>`);
				else _push(`<!---->`);
				_push(`<div class="grid gap-3"><h3 class="text-xl font-bold text-ink-950">Register Now</h3><dl class="space-y-2 text-sm"><div class="flex items-center justify-between gap-3"><dt class="text-ink-600">Date:</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(new Date(unref(store).event?.started_date).toLocaleDateString())}</dd></div>`);
				if (unref(store).event?.start_time) _push(`<div class="flex items-center justify-between gap-3"><dt class="text-ink-600">Time:</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(formatTime12Hour(unref(store).event.start_time))}</dd></div>`);
				else _push(`<!---->`);
				if (unref(store).event?.duration) _push(`<div class="flex items-center justify-between gap-3"><dt class="text-ink-600">Duration:</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(unref(store).event?.duration)} ${ssrInterpolate(unref(store).event?.duration > 1 ? "days" : "day")}</dd></div>`);
				else _push(`<!---->`);
				_push(`</dl>`);
				if (unref(store).event.capacity) _push(`<div class="rounded-xl bg-ink-50 px-4 py-3 text-sm text-ink-700"><p>Seat Limit: <b>${ssrInterpolate(unref(store).event.capacity)}</b></p><p>Available Seats: <b>${ssrInterpolate(unref(store).event.available_seats)}</b></p></div>`);
				else _push(`<!---->`);
				_push(`<div>`);
				if (unref(store).event.available_seats === null || unref(store).event.available_seats > 0) _push(`<button type="button" class="ui-btn-primary w-full py-3.5"><i class="far fa-user-plus"></i> Register Now </button>`);
				else _push(`<!---->`);
				if (unref(store).event.available_seats === 0) _push(`<p class="rounded-xl bg-red-50 p-3 text-center text-sm font-medium text-red-700"> Registration quota is filled up. Registration is closed. </p>`);
				else _push(`<!---->`);
				_push(`</div></div>`);
				if (unref(store).event?.has_abstract_submission) {
					_push(`<div class="grid gap-3 border-t border-ink-100 pt-5"><h3 class="text-xl font-bold text-ink-950">Call for Abstracts</h3><p class="text-sm text-ink-600"> Submit your abstract for consideration in this event. </p>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/events/${unref(store).event?.id}/abstracts/form`,
						class: "inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-ink-950"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-paper-plane"${_scopeId}></i> Submit Abstract `);
							else return [createVNode("i", { class: "far fa-paper-plane" }), createTextVNode(" Submit Abstract ")];
						}),
						_: 1
					}, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`<div class="border-t border-ink-100 pt-5"><h4 class="mb-3 text-sm font-semibold text-ink-900">Share this event:</h4><div class="flex justify-center gap-3"><a href="#" aria-label="Share on Facebook" class="flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors hover:border-brand-600 hover:text-brand-600"><i class="fab fa-facebook-f"></i></a><a href="#" aria-label="Share on Twitter" class="flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors hover:border-brand-600 hover:text-brand-600"><i class="fab fa-twitter"></i></a><a href="#" aria-label="Share on LinkedIn" class="flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors hover:border-brand-600 hover:text-brand-600"><i class="fab fa-linkedin-in"></i></a><a href="#" aria-label="Share by email" class="flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors hover:border-brand-600 hover:text-brand-600"><i class="far fa-envelope"></i></a></div></div></div></aside></div>`);
			}
			_push(`</div></section>`);
			_push(ssrRenderComponent(_sfc_main, {
				isOpen: unref(isAuthModalOpen),
				onClose: ($event) => isAuthModalOpen.value = false,
				target: unref(eventFormLink)
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
// app/pages/events/[eventId]/show.vue
var _sfc_setup = show_vue_vue_type_script_setup_true_lang_default.setup;
show_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/events/[eventId]/show.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var show_default = show_vue_vue_type_script_setup_true_lang_default;

export { show_default as default };
//# sourceMappingURL=show-SLsKQiqf.mjs.map
