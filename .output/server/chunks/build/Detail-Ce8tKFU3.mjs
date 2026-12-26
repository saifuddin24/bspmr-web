import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { S as StatusBadge_default } from './StatusBadge-rFn6CVT_.mjs';
import { v as defineComponent, x as ssrRenderAttrs, g as ssrRenderComponent, _ as ssrInterpolate, Z as ssrRenderAttr, X as useSSRContext } from '../_/vue.mjs';

// app/components/my-article/Detail.vue?vue&type=script&setup=true&lang.ts
var Detail_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Detail",
	__ssrInlineRender: true,
	props: {
		article: {},
		loading: { type: Boolean },
		error: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (__props.loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (__props.error) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-circle",
				message: `Error loading article: ${__props.error}`
			}, null, _parent));
			else if (__props.article) {
				_push(`<article class="ui-card space-y-8 p-5 md:p-8"><header class="flex flex-col gap-3 border-b border-ink-100 pb-6 sm:flex-row sm:items-start sm:justify-between"><div class="min-w-0"><h2 class="break-words text-2xl font-extrabold leading-tight text-ink-900 md:text-3xl">${ssrInterpolate(__props.article.title)}</h2><p class="mt-2 text-sm text-ink-600"><i class="far fa-calendar-alt mr-1.5 text-brand-600"></i>${ssrInterpolate(new Date(__props.article.created_at).toLocaleDateString("en-GB"))}</p></div>`);
				_push(ssrRenderComponent(StatusBadge_default, {
					status: __props.article.status,
					class: "shrink-0 self-start"
				}, null, _parent));
				_push(`</header><p class="whitespace-pre-line break-words text-base leading-relaxed text-ink-700">${ssrInterpolate(__props.article.description)}</p>`);
				if (__props.article.tags && __props.article.tags.length > 0) {
					_push(`<section><h3 class="mb-3 flex items-center gap-2 text-base font-extrabold text-ink-900"><i class="far fa-tags text-brand-600"></i> Tags </h3><div class="flex flex-wrap gap-2"><!--[-->`);
					ssrRenderList(__props.article.tags, (tag, index) => {
						_push(`<span class="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700"><i class="far fa-hashtag mr-1 text-xs"></i>${ssrInterpolate(tag)}</span>`);
					});
					_push(`<!--]--></div></section>`);
				} else _push(`<!---->`);
				if (__props.article.note) _push(`<section class="rounded-xl border border-amber-200 bg-amber-50 p-4"><h3 class="mb-2 flex items-center gap-2 text-base font-extrabold text-ink-900"><i class="far fa-sticky-note text-amber-600"></i> Admin Note </h3><p class="break-words text-sm italic text-ink-700">${ssrInterpolate(__props.article.note)}</p></section>`);
				else _push(`<!---->`);
				_push(`<section><h3 class="mb-3 flex items-center gap-2 text-base font-extrabold text-ink-900"><i class="far fa-paperclip text-brand-600"></i> Attachment </h3>`);
				if (__props.article.file) _push(`<div class="flex items-center gap-4"><span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600"><i class="far fa-file-alt"></i></span><div><a${ssrRenderAttr("href", __props.article.file)} target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:underline"> Download File <i class="far fa-external-link-alt text-xs"></i></a><p class="mt-0.5 text-xs text-ink-600">Click to view/download</p></div></div>`);
				else _push(`<div class="rounded-xl bg-ink-50 p-4 text-center text-sm text-ink-600"><i class="far fa-folder-open mr-2"></i>No file attached </div>`);
				_push(`</section><footer class="border-t border-ink-100 pt-6 text-sm text-ink-600"><p class="text-xs font-bold uppercase tracking-wide">Author</p><div class="mt-3 flex gap-3">`);
				if (__props.article.user?.photo) _push(`<img${ssrRenderAttr("src", __props.article.user.photo)} alt="" class="size-10 shrink-0 rounded-full object-cover">`);
				else _push(`<span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-400"><i class="far fa-user"></i></span>`);
				_push(`<div class="min-w-0"><p class="font-extrabold text-ink-900">${ssrInterpolate(__props.article.user?.name || "Unknown Author")}</p><p>${ssrInterpolate(__props.article.user?.designation || "Unknown Author")}</p><p>${ssrInterpolate(__props.article.user?.institute?.name || "Unknown Author")}</p></div></div></footer></article>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/my-article/Detail.vue
var _sfc_setup = Detail_vue_vue_type_script_setup_true_lang_default.setup;
Detail_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-article/Detail.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Detail_default = Object.assign(Detail_vue_vue_type_script_setup_true_lang_default, { __name: "MyArticleDetail" });

export { Detail_default as D };
//# sourceMappingURL=Detail-Ce8tKFU3.mjs.map
