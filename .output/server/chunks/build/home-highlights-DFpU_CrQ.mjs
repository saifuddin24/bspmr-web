import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, n as inject, D as ref, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, $ as includeBooleanAttr, u as unref, a7 as ssrRenderClass, j as createVNode, a2 as createTextVNode, _ as ssrInterpolate, Z as ssrRenderAttr, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/conference-admin/[id]/home-highlights.vue?vue&type=script&setup=true&lang.ts
var home_highlights_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "home-highlights",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const reload = inject("reloadConference");
		const { api, base, imageUrl, errorMessage } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const saved = conference.value.content || {};
		const selected = ref((saved.home_featured ?? []).map((e) => ({
			kind: e.kind,
			id: e.id
		})));
		const guests = ref([]);
		const speakers = ref([]);
		const loading = ref(true);
		const saving = ref(false);
		const find = (entry) => (entry.kind === "guest" ? guests.value : speakers.value).find((p) => p.id === entry.id);
		const isSelected = (kind, id) => selected.value.some((e) => e.kind === kind && e.id === id);
		const selectedPeople = computed(() => selected.value.map((entry) => ({
			entry,
			person: find(entry)
		})).filter((row) => row.person));
		const initialsOf = (name) => name.replace(/^((prof|dr|md)\.?\s+)+/gi, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");
		async function save() {
			saving.value = true;
			try {
				const home_featured = selectedPeople.value.map((row) => row.entry);
				await api.put(`${base}/conferences/${conference.value.id}/content`, { content: {
					...saved,
					home_featured
				} });
				toast.success("Home highlights saved");
				await reload();
			} catch (error) {
				$swal.fire("Could not save", errorMessage(error), "error");
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, {
				title: "Home highlights",
				subtitle: "Choose the guests and speakers shown in \"Honoured Guests & Speakers\" on the home page."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}><i class="${ssrRenderClass([unref(saving) ? "fa-spinner fa-spin" : "fa-save", "far"])}"${_scopeId}></i> Save </button>`);
					else return [createVNode("button", {
						type: "button",
						class: "ui-btn-primary",
						disabled: unref(saving),
						onClick: save
					}, [createVNode("i", { class: ["far", unref(saving) ? "fa-spinner fa-spin" : "fa-save"] }, null, 2), createTextVNode(" Save ")], 8, ["disabled"])];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else {
				_push(`<!--[--><section class="ui-card space-y-3 p-5 md:p-8"><h2 class="text-sm font-extrabold uppercase tracking-wide text-brand-700">Shown on home page (${ssrInterpolate(unref(selectedPeople).length)})</h2>`);
				if (!unref(selectedPeople).length) _push(ssrRenderComponent(UiEmpty_default, {
					icon: "fa-star",
					message: "Nothing selected. The section stays hidden on the home page."
				}, null, _parent));
				else _push(`<!---->`);
				_push(`<!--[-->`);
				ssrRenderList(unref(selectedPeople), ({ entry, person }, i) => {
					_push(`<div class="flex items-center gap-3 rounded-xl border border-ink-100 bg-white p-3">`);
					if (person.photo) _push(`<img${ssrRenderAttr("src", unref(imageUrl)(person.photo) || void 0)} class="size-12 shrink-0 rounded-full object-cover" alt="">`);
					else _push(`<span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">${ssrInterpolate(initialsOf(person.name))}</span>`);
					_push(`<div class="min-w-0 flex-1"><p class="truncate font-bold text-ink-900">${ssrInterpolate(person.name)}</p><p class="truncate text-sm text-ink-600">${ssrInterpolate(person.designation)}</p></div><span class="hidden shrink-0 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700 sm:inline-block">${ssrInterpolate(entry.kind === "guest" ? "Guest" : "Speaker")}</span><div class="flex shrink-0 items-center gap-1"><button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30"${includeBooleanAttr(i === 0) ? " disabled" : ""} aria-label="Move up" title="Move up"><i class="far fa-arrow-up"></i></button><button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30"${includeBooleanAttr(i === unref(selectedPeople).length - 1) ? " disabled" : ""} aria-label="Move down" title="Move down"><i class="far fa-arrow-down"></i></button><button type="button" class="flex size-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50" aria-label="Remove" title="Remove"><i class="far fa-times"></i></button></div></div>`);
				});
				_push(`<!--]--></section><div class="grid gap-6 lg:grid-cols-2"><!--[-->`);
				ssrRenderList([{
					kind: "guest",
					title: "Distinguished guests",
					list: unref(guests)
				}, {
					kind: "speaker",
					title: "Speakers",
					list: unref(speakers)
				}], (group) => {
					_push(`<section class="ui-card space-y-2 p-5 md:p-8"><h3 class="text-sm font-extrabold uppercase tracking-wide text-brand-700">${ssrInterpolate(group.title)} (${ssrInterpolate(group.list.length)})</h3>`);
					if (!group.list.length) _push(`<p class="text-sm text-ink-500">None added yet.</p>`);
					else _push(`<!---->`);
					_push(`<!--[-->`);
					ssrRenderList(group.list, (person) => {
						_push(`<label class="${ssrRenderClass([{ "!border-brand-400 bg-brand-50/50": isSelected(group.kind, person.id) }, "flex cursor-pointer items-center gap-3 rounded-xl border border-ink-100 p-2 transition-colors hover:bg-ink-50"])}"><input type="checkbox" class="size-4 accent-brand-600"${includeBooleanAttr(isSelected(group.kind, person.id)) ? " checked" : ""}>`);
						if (person.photo) _push(`<img${ssrRenderAttr("src", unref(imageUrl)(person.photo) || void 0)} class="size-9 shrink-0 rounded-full object-cover" alt="">`);
						else _push(`<span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">${ssrInterpolate(initialsOf(person.name))}</span>`);
						_push(`<span class="min-w-0 flex-1"><span class="block truncate text-sm font-semibold text-ink-900">${ssrInterpolate(person.name)}</span><span class="block truncate text-xs text-ink-600">${ssrInterpolate(person.designation)}</span></span></label>`);
					});
					_push(`<!--]--></section>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/conference-admin/[id]/home-highlights.vue
var _sfc_setup = home_highlights_vue_vue_type_script_setup_true_lang_default.setup;
home_highlights_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/home-highlights.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var home_highlights_default = home_highlights_vue_vue_type_script_setup_true_lang_default;

export { home_highlights_default as default };
//# sourceMappingURL=home-highlights-DFpU_CrQ.mjs.map
