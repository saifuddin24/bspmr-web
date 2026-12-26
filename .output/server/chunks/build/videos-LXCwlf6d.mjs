import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { u as useVideoStore } from './video-Bo0Kz760.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, g as ssrRenderComponent, x as ssrRenderAttrs, u as unref, Z as ssrRenderAttr, _ as ssrInterpolate, af as ssrRenderTeleport, D as ref, X as useSSRContext } from '../_/vue.mjs';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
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

// app/components/video/Items.vue?vue&type=script&setup=true&lang.ts
var Items_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Items",
	__ssrInlineRender: true,
	props: { count: { default: 0 } },
	setup(__props) {
		const videoStore = useVideoStore();
		const loading = ref(true);
		const selectedVideo = ref(null);
		const showModal = ref(false);
		const iframeLoading = ref(true);
		function extractYouTubeId(url) {
			try {
				const u = new URL(url);
				if (u.hostname.includes("youtube.com") && u.searchParams.get("v")) return u.searchParams.get("v");
				if (u.hostname === "youtu.be") return u.pathname.split("/")[1] ?? null;
				if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] ?? null;
				if (u.pathname.startsWith("/embed/")) return u.pathname.split("/")[2] ?? null;
				const match = url.match(/[A-Za-z0-9_-]{11}/);
				return match ? match[0] : null;
			} catch {
				return null;
			}
		}
		function getYoutubeThumbnail(url) {
			const id = extractYouTubeId(url);
			return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "https://via.placeholder.com/480x360?text=No+Thumbnail";
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(videoStore).videos.length === 0) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-video-slash",
				message: "No videos available."
			}, null, _parent));
			else {
				_push(`<div class="grid gap-6 md:grid-cols-2"><!--[-->`);
				ssrRenderList(unref(videoStore).videos, (video) => {
					_push(`<article class="group overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"><button type="button" class="relative block w-full text-left"${ssrRenderAttr("aria-label", `Play ${video.title}`)}><img${ssrRenderAttr("src", video.thumbnail || getYoutubeThumbnail(video.link))}${ssrRenderAttr("alt", video.title)} class="aspect-video w-full object-cover"><span class="absolute inset-0 flex items-center justify-center bg-ink-950/30 transition-colors group-hover:bg-ink-950/40"><span class="flex size-16 items-center justify-center rounded-full bg-white text-brand-600 shadow-lg transition-transform group-hover:scale-110"><i class="fas fa-play ml-0.5 text-lg"></i></span></span></button><div class="p-5"><h3 class="line-clamp-2 text-lg font-bold leading-snug text-ink-900">${ssrInterpolate(video.title)}</h3></div></article>`);
				});
				_push(`<!--]--></div>`);
			}
			ssrRenderTeleport(_push, (_push) => {
				if (unref(showModal)) {
					_push(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/80 px-4 backdrop-blur-xs"><div class="relative aspect-video w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl"><button type="button" class="absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-full bg-white/90 text-ink-900 hover:bg-white" aria-label="Close video"><i class="far fa-times"></i></button>`);
					if (unref(iframeLoading)) _push(`<div class="absolute inset-0 z-10 flex items-center justify-center text-white"><i class="fas fa-spinner fa-spin text-2xl"></i></div>`);
					else _push(`<!---->`);
					if (unref(selectedVideo)) _push(`<iframe class="size-full"${ssrRenderAttr("src", unref(selectedVideo).embedUrl)} frameborder="0" allowfullscreen></iframe>`);
					else _push(`<!---->`);
					_push(`</div></div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
			_push(`</div>`);
		};
	}
});
// app/components/video/Items.vue
var _sfc_setup$1 = Items_vue_vue_type_script_setup_true_lang_default.setup;
Items_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/video/Items.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Items_default = Object.assign(Items_vue_vue_type_script_setup_true_lang_default, { __name: "VideoItems" });
// app/pages/videos/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Watch",
				title: "Latest Published Videos",
				subtitle: "Recent talks, workshops and highlights from BSPMR.",
				crumbs: [{ label: "Videos" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			_push(ssrRenderComponent(Items_default, null, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/videos/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/videos/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var videos_default = index_vue_vue_type_script_setup_true_lang_default;

export { videos_default as default };
//# sourceMappingURL=videos-LXCwlf6d.mjs.map
