import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { b as useRoute, d as useAsyncData } from '../virtual/entry.mjs';
import { u as useEventAbstractStore } from './event-abstract-re4euDrK.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, $ as includeBooleanAttr, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/events/[eventId]/abstracts/form.vue?vue&type=script&setup=true&lang.ts
var form_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "form",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const eventStore = useEventStore();
		const id = useRoute().params.eventId;
		useEventAbstractStore();
		const title = ref("");
		const description = ref("");
		const event = ref(null);
		const errors = ref(null);
		const loading = ref(false);
		const { data: eventData } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`abstract-form-event-${id}`, async () => {
			return await eventStore.fetchEvent(id) ?? null;
		})), __temp = await __temp, __restore(), __temp);
		event.value = eventData.value;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Call for abstracts",
				title: "Submit Abstract",
				subtitle: unref(event)?.name,
				crumbs: [
					{
						label: "Events",
						to: "/events"
					},
					{
						label: unref(event)?.name || "Event",
						to: `/events/${unref(id)}/show`
					},
					{ label: "Submit Abstract" }
				]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap max-w-4xl">`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else {
				_push(`<div class="ui-card space-y-6 p-6 md:p-10"><div class="rounded-2xl bg-ink-50 p-5"><h2 class="text-xl font-bold text-ink-950">Event: ${ssrInterpolate(unref(event)?.name)}</h2>`);
				if (unref(event)?.abstract_submission_instruction) _push(`<!--[--><p class="mt-3 text-sm font-bold uppercase tracking-wider text-brand-700"> Abstract Submission Instructions: </p><div class="prose-bspmr mt-2">${unref(event)?.abstract_submission_instruction ?? ""}</div><!--]-->`);
				else _push(`<!---->`);
				_push(`</div><div><label for="title" class="ui-label">Abstract Title:</label><input id="title"${ssrRenderAttr("value", unref(title))} type="text" class="ui-input" placeholder="Enter article title">`);
				if (unref(errors)?.title) _push(`<p class="mt-1.5 text-sm font-medium text-red-600">${ssrInterpolate(unref(errors).title[0])}</p>`);
				else _push(`<!---->`);
				_push(`</div><div><label for="description" class="ui-label">Abstract Description:</label><textarea id="description" class="ui-input" placeholder="Enter article description" rows="5">${ssrInterpolate(unref(description))}</textarea>`);
				if (unref(errors)?.description) _push(`<p class="mt-1.5 text-sm font-medium text-red-600">${ssrInterpolate(unref(errors).description[0])}</p>`);
				else _push(`<!---->`);
				_push(`</div><div><label for="file" class="ui-label"> Attachment File (PDF/DOCX, Max: 100MB): </label><input id="file" type="file" accept=".pdf,.docx" class="ui-input file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-600 file:px-4 file:py-1.5 file:text-sm file:font-bold file:text-white hover:file:bg-brand-700">`);
				if (unref(errors)?.file) _push(`<p class="mt-1.5 text-sm font-medium text-red-600">${ssrInterpolate(unref(errors).file[0])}</p>`);
				else _push(`<!---->`);
				_push(`</div><div class="flex justify-center"><button type="button" class="ui-btn-primary px-8 py-3.5"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}><span>Submit Abstract</span><i class="far fa-paper-plane"></i></button></div>`);
				if (unref(errors) && typeof unref(errors) === "string") _push(`<div class="text-center text-sm font-medium text-red-600">${ssrInterpolate(unref(errors))}</div>`);
				else _push(`<!---->`);
				_push(`</div>`);
			}
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/events/[eventId]/abstracts/form.vue
var _sfc_setup = form_vue_vue_type_script_setup_true_lang_default.setup;
form_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/events/[eventId]/abstracts/form.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var form_default = form_vue_vue_type_script_setup_true_lang_default;

export { form_default as default };
//# sourceMappingURL=form-CPzVv9gY.mjs.map
