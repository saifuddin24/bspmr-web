import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { a as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useAuthState } from './useAuthState-MHVa3w4j.mjs';
import { _ as _sfc_main } from './Modal-DCDXYNZr.mjs';
import { v as defineComponent, _ as ssrInterpolate, u as unref, y as withCtx, a2 as createTextVNode, a3 as toDisplayString, j as createVNode, g as ssrRenderComponent, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/home/EventCard.vue?vue&type=script&setup=true&lang.ts
var EventCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "EventCard",
	__ssrInlineRender: true,
	props: { event: {} },
	setup(__props) {
		const props = __props;
		useRouter();
		useAuthState();
		const isAuthModalOpen = ref(false);
		const eventFormLink = computed(() => `/events/${props.event.id}/registrations/form`);
		const date = computed(() => new Date(props.event.started_date));
		const day = computed(() => date.value.getDate());
		const month = computed(() => date.value.toLocaleString("en-US", { month: "short" }).toUpperCase());
		const weekday = computed(() => date.value.toLocaleDateString("en-US", { weekday: "long" }));
		const hasSeats = computed(() => props.event.available_seats === null || props.event.available_seats > 0);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><article class="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"><div class="flex items-center justify-between gap-3 bg-ink-50 px-6 py-4"><div class="flex items-center gap-3"><div class="flex size-14 flex-col items-center justify-center rounded-xl bg-brand-600 text-white"><span class="text-xl font-extrabold leading-none">${ssrInterpolate(unref(day))}</span><span class="mt-0.5 text-[11px] font-bold tracking-wider">${ssrInterpolate(unref(month))}</span></div><div><p class="font-semibold text-ink-900">${ssrInterpolate(unref(weekday))}</p>`);
			if (__props.event.location) _push(`<p class="text-xs text-ink-500"><i class="far fa-map-marker-alt mr-1 text-brand-500"></i>${ssrInterpolate(__props.event.location)}</p>`);
			else _push(`<!---->`);
			_push(`</div></div>`);
			if (__props.event.duration) _push(`<span class="shrink-0 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-700">${ssrInterpolate(__props.event.duration > 1 ? `${__props.event.duration} days` : "1 day")}</span>`);
			else _push(`<!---->`);
			_push(`</div><div class="flex grow flex-col p-6">`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/events/${__props.event.id}/show`,
				class: "text-xl font-bold leading-snug text-ink-950 transition-colors hover:text-brand-700"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.event.name)}`);
					else return [createTextVNode(toDisplayString(__props.event.name), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="mt-3 line-clamp-3 grow text-sm leading-relaxed text-ink-600">${__props.event.description ?? ""}</div>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/events/${__props.event.id}/show`,
				class: "group/link mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Event details <i class="far fa-arrow-right text-xs transition-transform group-hover/link:translate-x-1"${_scopeId}></i>`);
					else return [createTextVNode(" Event details "), createVNode("i", { class: "far fa-arrow-right text-xs transition-transform group-hover/link:translate-x-1" })];
				}),
				_: 1
			}, _parent));
			if (__props.event.capacity) _push(`<div class="mt-4 flex gap-6 rounded-xl bg-ink-50 px-4 py-3 text-xs text-ink-600"><p>Seat limit: <strong class="text-ink-900">${ssrInterpolate(__props.event.capacity)}</strong></p><p>Available: <strong class="text-ink-900">${ssrInterpolate(__props.event.available_seats)}</strong></p></div>`);
			else _push(`<!---->`);
			_push(`<div class="mt-5 flex flex-col gap-3 border-t border-ink-100 pt-5 sm:flex-row">`);
			if (unref(hasSeats)) _push(`<button type="button" class="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"><i class="far fa-calendar-plus text-xs"></i> Register Now </button>`);
			else _push(`<!---->`);
			if (__props.event?.has_abstract_submission) _push(ssrRenderNuxtLink(NuxtLink, {
				to: `/events/${__props.event?.id}/abstracts/form`,
				class: "inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink-200 px-5 py-2.5 text-sm font-semibold text-ink-800 transition-colors hover:border-ink-900 hover:bg-ink-950 hover:text-white"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="far fa-paper-plane text-xs"${_scopeId}></i> Submit Abstract `);
					else return [createVNode("i", { class: "far fa-paper-plane text-xs" }), createTextVNode(" Submit Abstract ")];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div></div></article>`);
			_push(ssrRenderComponent(_sfc_main, {
				isOpen: unref(isAuthModalOpen),
				target: unref(eventFormLink),
				onClose: ($event) => isAuthModalOpen.value = false
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
// app/components/home/EventCard.vue
var _sfc_setup = EventCard_vue_vue_type_script_setup_true_lang_default.setup;
EventCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/EventCard.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var EventCard_default = Object.assign(EventCard_vue_vue_type_script_setup_true_lang_default, { __name: "HomeEventCard" });

export { EventCard_default as E };
//# sourceMappingURL=EventCard-CcLoUrH8.mjs.map
