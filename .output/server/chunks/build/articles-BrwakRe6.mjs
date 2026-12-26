import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useArticleStore } from './article-MyIinfhn.mjs';
import { d as useAsyncData, u as useNuxtApp, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { S as StatusBadge_default } from './StatusBadge-B0lt09xa.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, a2 as createTextVNode, D as ref, I as watch, af as ssrRenderTeleport, a7 as ssrRenderClass, $ as includeBooleanAttr, a1 as ssrLooseEqual, a3 as toDisplayString, aa as openBlock, ab as createBlock, Y as Fragment, ac as withDirectives, O as isRef, aj as vModelRadio, ae as vModelText, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-article/StatusModal.vue?vue&type=script&setup=true&lang.ts
var StatusModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StatusModal",
	__ssrInlineRender: true,
	props: {
		show: { type: Boolean },
		article: {},
		processing: { type: Boolean }
	},
	emits: ["close", "submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const statusOptions = [
			"Pending",
			"Published",
			"Rejected",
			"Archived"
		];
		const selectedStatus = ref("Pending");
		const note = ref("");
		watch(() => props.show, (open) => {
			if (open && props.article) selectedStatus.value = props.article.status;
		}, { immediate: true });
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (__props.show && __props.article) _push(ssrRenderComponent(OverlyModal_default, {
					class: "!z-[100]",
					onClick: ($event) => emit("close")
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="p-5 md:p-7"${_scopeId}><h3 class="text-xl font-extrabold text-ink-900"${_scopeId}>Update Article Status</h3><div class="mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700"${_scopeId}><p class="break-words"${_scopeId}>Title: <strong class="text-ink-900"${_scopeId}>${ssrInterpolate(__props.article?.title)}</strong></p><p${_scopeId}>Author: <strong class="text-ink-900"${_scopeId}>${ssrInterpolate(__props.article?.user?.name)}</strong></p></div><div class="mt-5 grid grid-cols-2 gap-2"${_scopeId}><!--[-->`);
							ssrRenderList(statusOptions, (status) => {
								_push(`<label${ssrRenderAttr("for", `article-status-${status}`)} class="${ssrRenderClass([unref(selectedStatus) === status ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-700 hover:border-ink-900", "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors"])}"${_scopeId}><input${ssrRenderAttr("id", `article-status-${status}`)}${includeBooleanAttr(ssrLooseEqual(unref(selectedStatus), status)) ? " checked" : ""} type="radio"${ssrRenderAttr("value", status)} class="size-4 accent-brand-600"${_scopeId}> ${ssrInterpolate(status)}</label>`);
							});
							_push(`<!--]--></div><div class="mt-5"${_scopeId}><label for="note" class="ui-label"${_scopeId}>Note (optional)</label><textarea id="note" rows="3" class="ui-input" placeholder="Add any comment for this status change..."${_scopeId}>${ssrInterpolate(unref(note))}</textarea></div><div class="mt-6 flex justify-end gap-3"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="button" class="ui-btn-primary"${includeBooleanAttr(__props.processing) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(__props.processing ? "Updating..." : "Update")}</button></div></div>`);
						} else return [createVNode("div", { class: "p-5 md:p-7" }, [
							createVNode("h3", { class: "text-xl font-extrabold text-ink-900" }, "Update Article Status"),
							createVNode("div", { class: "mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700" }, [createVNode("p", { class: "break-words" }, [createTextVNode("Title: "), createVNode("strong", { class: "text-ink-900" }, toDisplayString(__props.article?.title), 1)]), createVNode("p", null, [createTextVNode("Author: "), createVNode("strong", { class: "text-ink-900" }, toDisplayString(__props.article?.user?.name), 1)])]),
							createVNode("div", { class: "mt-5 grid grid-cols-2 gap-2" }, [(openBlock(), createBlock(Fragment, null, renderList(statusOptions, (status) => {
								return createVNode("label", {
									key: status,
									for: `article-status-${status}`,
									class: ["flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors", unref(selectedStatus) === status ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-700 hover:border-ink-900"]
								}, [withDirectives(createVNode("input", {
									id: `article-status-${status}`,
									"onUpdate:modelValue": ($event) => isRef(selectedStatus) ? selectedStatus.value = $event : null,
									type: "radio",
									value: status,
									class: "size-4 accent-brand-600"
								}, null, 8, [
									"id",
									"onUpdate:modelValue",
									"value"
								]), [[vModelRadio, unref(selectedStatus)]]), createTextVNode(" " + toDisplayString(status), 1)], 10, ["for"]);
							}), 64))]),
							createVNode("div", { class: "mt-5" }, [createVNode("label", {
								for: "note",
								class: "ui-label"
							}, "Note (optional)"), withDirectives(createVNode("textarea", {
								id: "note",
								"onUpdate:modelValue": ($event) => isRef(note) ? note.value = $event : null,
								rows: "3",
								class: "ui-input",
								placeholder: "Add any comment for this status change..."
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(note)]])]),
							createVNode("div", { class: "mt-6 flex justify-end gap-3" }, [createVNode("button", {
								type: "button",
								class: "ui-btn-outline",
								onClick: ($event) => emit("close")
							}, "Cancel", 8, ["onClick"]), createVNode("button", {
								type: "button",
								class: "ui-btn-primary",
								disabled: __props.processing,
								onClick: ($event) => emit("submit", {
									status: unref(selectedStatus),
									note: unref(note)
								})
							}, toDisplayString(__props.processing ? "Updating..." : "Update"), 9, ["disabled", "onClick"])])
						])];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
// app/components/admin-article/StatusModal.vue
var _sfc_setup$1 = StatusModal_vue_vue_type_script_setup_true_lang_default.setup;
StatusModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-article/StatusModal.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var StatusModal_default = Object.assign(StatusModal_vue_vue_type_script_setup_true_lang_default, { __name: "AdminArticleStatusModal" });
// app/pages/articles/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const articleStore = useArticleStore();
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("all-articles", async () => {
			return await articleStore.fetchAllArticles() ?? [];
		})), await __temp, __restore();
		const { articles, loading } = (0, composables_exports.storeToRefs)(articleStore);
		const selectedFileName = ref(null);
		const processing = ref(false);
		const selectedArticle = ref(null);
		const { $swal } = useNuxtApp();
		const showStatusModal = ref(false);
		const handleStatusUpdate = async (payload) => {
			if (!selectedArticle.value) return;
			processing.value = true;
			try {
				await articleStore.updateStatus(selectedArticle.value.id, payload.status, payload.note);
				showStatusModal.value = false;
				$swal.fire("Success", "Status updated successfully", "success");
				setTimeout(() => {
					(void 0).location.reload();
				}, 1e3);
			} catch (err) {
				$swal.fire("Error", "Failed to update status", "error");
			} finally {
				processing.value = false;
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "All Articles",
				subtitle: "Articles submitted by members",
				crumbs: [{
					label: "Admin",
					to: "/admin"
				}, { label: "Articles" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(`<input type="file" accept=".pdf, .docx, .doc" class="hidden">`);
			if (unref(loading) && !unref(articles).length) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(articles).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-newspaper",
				message: "No articles found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Title</th><th class="px-4 py-3">Author</th><th class="px-4 py-3">Created At</th><th class="px-4 py-3">Attachment</th><th class="px-4 py-3">Status</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(articles), (article, index) => {
					_push(`<tr class="border-t border-ink-100 align-top hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="max-w-xs px-4 py-3"><span class="line-clamp-1 font-semibold text-ink-900">${ssrInterpolate(article.title)}</span></td><td class="px-4 py-3">${ssrInterpolate(article.user.name)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(article.created_at).toLocaleDateString("en-GB"))}</td><td class="px-4 py-3">`);
					if (article.file) _push(`<div class="flex flex-col items-start gap-1.5"><a${ssrRenderAttr("href", article.file)} target="_blank" rel="noopener" class="font-semibold text-brand-700 hover:underline"> View File </a><button type="button" class="text-xs font-bold text-ink-700 hover:text-brand-700"> Replace </button></div>`);
					else {
						_push(`<div class="flex flex-col items-start gap-1.5"><p class="text-ink-500">No Attachment</p><button type="button" class="text-xs font-bold text-ink-700 hover:text-brand-700"><i class="far fa-paperclip"></i> Upload </button>`);
						if (unref(selectedFileName)) _push(`<span class="text-xs text-ink-500">${ssrInterpolate(unref(selectedFileName))}</span>`);
						else _push(`<!---->`);
						_push(`</div>`);
					}
					_push(`</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(StatusBadge_default, { status: article.status }, null, _parent));
					_push(`<br><button type="button" class="mt-1 text-xs font-bold text-brand-700 hover:underline"> Update </button></td><td class="px-4 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/articles/${article.id}/show`,
						"aria-label": "View",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"><i class="far fa-trash"></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(articles), (article) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><h2 class="min-w-0 break-words text-base font-bold text-ink-900">${ssrInterpolate(article.title)}</h2>`);
					_push(ssrRenderComponent(StatusBadge_default, {
						status: article.status,
						class: "shrink-0"
					}, null, _parent));
					_push(`</div><div class="grid grid-cols-2 gap-3 text-sm"><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Author</div><div class="break-words font-semibold text-ink-900">${ssrInterpolate(article.user.name)}</div></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Created At</div><div class="font-semibold text-ink-900">${ssrInterpolate(new Date(article.created_at).toLocaleDateString("en-GB"))}</div></div><div class="col-span-2 rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Attachment</div><div class="flex flex-wrap items-center gap-3">`);
					if (article.file) _push(`<a${ssrRenderAttr("href", article.file)} target="_blank" rel="noopener" class="font-semibold text-brand-700 hover:underline"> View File </a>`);
					else _push(`<span class="text-ink-500">No Attachment</span>`);
					_push(`<button type="button" class="text-xs font-bold text-ink-700 hover:text-brand-700"><i class="far fa-paperclip"></i> ${ssrInterpolate(article.file ? "Replace" : "Upload")}</button></div></div></div><div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3"><button type="button" class="ui-btn-outline px-4 py-2 text-xs"><i class="far fa-badge-check"></i> Update Status </button>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/articles/${article.id}/show`,
						class: "ui-btn-outline px-4 py-2 text-xs"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View `);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View ")];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" class="ui-btn-outline px-4 py-2 text-xs text-red-600"><i class="far fa-trash"></i> Delete </button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(ssrRenderComponent(StatusModal_default, {
				show: unref(showStatusModal),
				article: unref(selectedArticle),
				processing: unref(processing),
				onClose: ($event) => showStatusModal.value = false,
				onSubmit: handleStatusUpdate
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/articles/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/articles/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var articles_default = index_vue_vue_type_script_setup_true_lang_default;

export { articles_default as default };
//# sourceMappingURL=articles-BrwakRe6.mjs.map
