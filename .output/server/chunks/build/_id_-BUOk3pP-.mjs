import { b as useRoute, d as useAsyncData } from '../virtual/entry.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { _ as _sfc_main } from './PrintButton-C1wnJgfq.mjs';
import { L as LetterHead_default, S as Sheet_default } from './LetterHead-Bo4YFPOF.mjs';
import { L as LightboxImage_default } from './LightboxImage-CMx4ir_Q.mjs';
import { T as Table_default } from './Table-BlySVJ2H.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, aa as openBlock, ab as createBlock, Y as Fragment, a3 as toDisplayString, N as createCommentVNode, Z as ssrRenderAttr, a2 as createTextVNode, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './_virtual_public-C90oZgW0.mjs';

// app/pages/print/member-list/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const memberStore = useMemberStore();
		const memberId = Number(route.params.id);
		const { data: member } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("member", async () => {
			await memberStore.fetchMember(memberId);
			return memberStore.member;
		})), __temp = await __temp, __restore(), __temp);
		const fields = computed(() => {
			const m = member.value;
			return [
				{
					label: "Name",
					value: m?.user?.name
				},
				{
					label: "Phone",
					value: m?.user?.phone
				},
				{
					label: "Email",
					value: m?.user?.email
				},
				{
					label: "Father's Name",
					value: m?.father_name
				},
				{
					label: "Mother's Name",
					value: m?.mother_name
				},
				{
					label: "Gender",
					value: m?.gender
				},
				{
					label: "Date of Birth",
					value: m?.date_of_birth
				},
				{
					label: "Marital Status",
					value: m?.marital_status
				},
				{
					label: "Spouse Name",
					value: m?.spouse_name
				},
				{
					label: "BMDC Reg. No",
					value: m?.bmdc_reg_no
				},
				{
					label: "National ID",
					value: m?.national_id_no
				},
				{
					label: "Orchid ID",
					value: m?.orchid_id
				},
				{
					label: "Specialty",
					value: m?.specialty
				},
				{
					label: "Designation",
					value: m?.user?.designation
				},
				{
					label: "Institute",
					value: m?.user?.institute?.name
				},
				{
					label: "Field of Special Interest",
					value: m?.field_of_special_interest,
					wide: true
				},
				{
					label: "Member of Other Society",
					value: m?.member_of_other_society,
					wide: true
				},
				{
					label: "Number of Publications",
					value: m?.number_of_publications
				},
				{
					label: "Status",
					value: m?.status
				}
			];
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Membership Details Print",
				subtitle: "Printable membership registration details.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Report & Printing",
						to: "/print"
					},
					{
						label: "Member List",
						to: "/print/member-list"
					},
					{ label: unref(member)?.user?.name || "Details" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main, null, null, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(_sfc_main)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Sheet_default, { class: "print:text-black" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex flex-col gap-4 sm:flex-row sm:gap-10"${_scopeId}>`);
						if (unref(member)?.user?.photo) _push(ssrRenderComponent(LightboxImage_default, {
							src: unref(member).user.photo,
							alt: unref(member)?.user?.name || "Member photo",
							caption: unref(member)?.user?.name || "",
							"thumb-class": "size-28 rounded-md object-cover ring-1 ring-ink-200 hover:ring-brand-600 transition"
						}, null, _parent, _scopeId));
						else _push(`<div class="grid size-28 shrink-0 place-items-center rounded-md bg-ink-100 text-center text-sm text-ink-400"${_scopeId}> No Photo </div>`);
						_push(`<div class="min-w-0 flex-1"${_scopeId}>`);
						_push(ssrRenderComponent(LetterHead_default, null, null, _parent, _scopeId));
						_push(`</div></div><div class="text-center"${_scopeId}><h2 class="text-xl font-extrabold uppercase text-ink-900 print:font-bold"${_scopeId}> Membership Registration Details </h2><p class="font-semibold"${_scopeId}> Member Type: ${ssrInterpolate(unref(member)?.member_type || "N/A")}</p></div><div class="grid grid-cols-1 gap-x-4 gap-y-3 text-sm sm:grid-cols-2 print:grid-cols-2 print:gap-y-1"${_scopeId}><!--[-->`);
						ssrRenderList(unref(fields), (f) => {
							_push(`<div class="${ssrRenderClass(f.wide ? "sm:col-span-2 print:col-span-2" : "")}"${_scopeId}><p class="font-semibold text-ink-600 print:text-black"${_scopeId}>${ssrInterpolate(f.label)}:</p><p class="break-words"${_scopeId}>${ssrInterpolate(f.value || "N/A")}</p></div>`);
						});
						_push(`<!--]--></div><div class="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 print:grid-cols-2"${_scopeId}><div${_scopeId}><p class="font-semibold text-ink-600 print:text-black"${_scopeId}>Mailing Address:</p><p${_scopeId}>${ssrInterpolate(unref(member)?.mailing_address || "N/A")}</p></div><div${_scopeId}><p class="font-semibold text-ink-600 print:text-black"${_scopeId}>Permanent Address:</p><p${_scopeId}>${ssrInterpolate(unref(member)?.permanent_address || "N/A")}</p></div></div><div${_scopeId}><h3 class="mb-2 font-extrabold text-ink-900 print:font-semibold"${_scopeId}>Education Info:</h3>`);
						_push(ssrRenderComponent(Table_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<thead${_scopeId}><tr${_scopeId}><th class="text-left"${_scopeId}>Year</th><th class="text-left"${_scopeId}>Degree</th><th class="text-left"${_scopeId}>Institute</th></tr></thead><tbody${_scopeId}><!--[-->`);
									ssrRenderList(unref(member)?.education_info || [], (edu, idx) => {
										_push(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(edu.year)}</td><td${_scopeId}>${ssrInterpolate(edu.degree)}</td><td${_scopeId}>${ssrInterpolate(edu.institute)}</td></tr>`);
									});
									_push(`<!--]-->`);
									if (!unref(member)?.education_info?.length) _push(`<tr${_scopeId}><td colspan="3" class="text-center"${_scopeId}>No Data</td></tr>`);
									else _push(`<!---->`);
									_push(`</tbody>`);
								} else return [createVNode("thead", null, [createVNode("tr", null, [
									createVNode("th", { class: "text-left" }, "Year"),
									createVNode("th", { class: "text-left" }, "Degree"),
									createVNode("th", { class: "text-left" }, "Institute")
								])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(member)?.education_info || [], (edu, idx) => {
									return openBlock(), createBlock("tr", { key: idx }, [
										createVNode("td", null, toDisplayString(edu.year), 1),
										createVNode("td", null, toDisplayString(edu.degree), 1),
										createVNode("td", null, toDisplayString(edu.institute), 1)
									]);
								}), 128)), !unref(member)?.education_info?.length ? (openBlock(), createBlock("tr", { key: 0 }, [createVNode("td", {
									colspan: "3",
									class: "text-center"
								}, "No Data")])) : createCommentVNode("", true)])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div><div${_scopeId}><h3 class="mb-2 font-extrabold text-ink-900 print:font-semibold"${_scopeId}>Ongoing Course:</h3><div class="grid grid-cols-1 gap-1 text-sm sm:grid-cols-2 print:grid-cols-2"${_scopeId}><p${_scopeId}><span class="font-semibold"${_scopeId}>Name:</span> ${ssrInterpolate(unref(member)?.ongoing_course?.name || "N/A")}</p><p${_scopeId}><span class="font-semibold"${_scopeId}>Institute:</span> ${ssrInterpolate(unref(member)?.ongoing_course?.institute || "N/A")}</p><p${_scopeId}><span class="font-semibold"${_scopeId}>Status:</span> ${ssrInterpolate(unref(member)?.ongoing_course?.status || "N/A")}</p></div></div><div class="print:hidden"${_scopeId}><div class="rounded-2xl border border-ink-100 bg-ink-50 p-5"${_scopeId}><h3 class="flex items-center text-lg font-extrabold text-ink-900"${_scopeId}><i class="far fa-paperclip mr-2 text-brand-600"${_scopeId}></i> Attachments </h3><hr class="my-3 border-ink-200"${_scopeId}>`);
						if (unref(member)?.attachments && Object.keys(unref(member).attachments).length) {
							_push(`<div class="grid gap-4"${_scopeId}><div${_scopeId}><p class="text-sm text-ink-600"${_scopeId}>BMDC Certificate</p><p class="font-medium"${_scopeId}>`);
							if (unref(member).attachments.bmdc_certificate) _push(`<a${ssrRenderAttr("href", unref(member).attachments.bmdc_certificate)} target="_blank" class="font-bold text-brand-700 underline"${_scopeId}> View Document </a>`);
							else _push(`<span class="text-ink-400"${_scopeId}>Not Submitted</span>`);
							_push(`</p></div>`);
							if (unref(member).member_type === "Life Member") {
								_push(`<div${_scopeId}><p class="text-sm text-ink-600"${_scopeId}>FCPS/MD Certificate</p><p class="font-medium"${_scopeId}>`);
								if (unref(member).attachments.fcps_or_md_certificate) _push(`<a${ssrRenderAttr("href", unref(member).attachments.fcps_or_md_certificate)} target="_blank" class="font-bold text-brand-700 underline"${_scopeId}> View Document </a>`);
								else _push(`<span class="text-ink-400"${_scopeId}>Not Submitted</span>`);
								_push(`</p></div>`);
							} else if (unref(member).member_type === "General Member") {
								_push(`<div${_scopeId}><p class="text-sm text-ink-600"${_scopeId}> FCPS Part 1 Congratulations Letter / MD Joining Letter </p><p class="font-medium"${_scopeId}>`);
								if (unref(member).attachments.fcps_or_md_letter) _push(`<a${ssrRenderAttr("href", unref(member).attachments.fcps_or_md_letter)} target="_blank" class="font-bold text-brand-700 underline"${_scopeId}> View Document </a>`);
								else _push(`<span class="text-ink-400"${_scopeId}>Not Submitted</span>`);
								_push(`</p></div>`);
							} else _push(`<!---->`);
							_push(`</div>`);
						} else _push(`<p class="mt-2 text-center text-sm italic text-ink-500"${_scopeId}> No attachment submitted yet. </p>`);
						_push(`</div></div><div${_scopeId}><h3 class="text-center font-semibold"${_scopeId}>Signature</h3><hr class="border-ink-200 print:border-black"${_scopeId}><div class="grid grid-cols-1 gap-6 pt-14 text-sm sm:grid-cols-2 print:grid-cols-2 print:gap-4"${_scopeId}><div${_scopeId}><p class="font-bold"${_scopeId}>Prof. Dr. Md. Taslim Uddin</p><p${_scopeId}>Executive President</p><p${_scopeId}> Bangladesh Society of Physical Medicine &amp; Rehabilitation (BSPMR) </p></div><div${_scopeId}><p class="font-bold"${_scopeId}>Dr. M A K Azad</p><p${_scopeId}>General Secretary</p><p${_scopeId}> Bangladesh Society of Physical Medicine &amp; Rehabilitation (BSPMR) </p></div></div></div>`);
					} else return [
						createVNode("div", { class: "flex flex-col gap-4 sm:flex-row sm:gap-10" }, [unref(member)?.user?.photo ? (openBlock(), createBlock(LightboxImage_default, {
							key: 0,
							src: unref(member).user.photo,
							alt: unref(member)?.user?.name || "Member photo",
							caption: unref(member)?.user?.name || "",
							"thumb-class": "size-28 rounded-md object-cover ring-1 ring-ink-200 hover:ring-brand-600 transition"
						}, null, 8, [
							"src",
							"alt",
							"caption"
						])) : (openBlock(), createBlock("div", {
							key: 1,
							class: "grid size-28 shrink-0 place-items-center rounded-md bg-ink-100 text-center text-sm text-ink-400"
						}, " No Photo ")), createVNode("div", { class: "min-w-0 flex-1" }, [createVNode(LetterHead_default)])]),
						createVNode("div", { class: "text-center" }, [createVNode("h2", { class: "text-xl font-extrabold uppercase text-ink-900 print:font-bold" }, " Membership Registration Details "), createVNode("p", { class: "font-semibold" }, " Member Type: " + toDisplayString(unref(member)?.member_type || "N/A"), 1)]),
						createVNode("div", { class: "grid grid-cols-1 gap-x-4 gap-y-3 text-sm sm:grid-cols-2 print:grid-cols-2 print:gap-y-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(fields), (f) => {
							return openBlock(), createBlock("div", {
								key: f.label,
								class: f.wide ? "sm:col-span-2 print:col-span-2" : ""
							}, [createVNode("p", { class: "font-semibold text-ink-600 print:text-black" }, toDisplayString(f.label) + ":", 1), createVNode("p", { class: "break-words" }, toDisplayString(f.value || "N/A"), 1)], 2);
						}), 128))]),
						createVNode("div", { class: "grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 print:grid-cols-2" }, [createVNode("div", null, [createVNode("p", { class: "font-semibold text-ink-600 print:text-black" }, "Mailing Address:"), createVNode("p", null, toDisplayString(unref(member)?.mailing_address || "N/A"), 1)]), createVNode("div", null, [createVNode("p", { class: "font-semibold text-ink-600 print:text-black" }, "Permanent Address:"), createVNode("p", null, toDisplayString(unref(member)?.permanent_address || "N/A"), 1)])]),
						createVNode("div", null, [createVNode("h3", { class: "mb-2 font-extrabold text-ink-900 print:font-semibold" }, "Education Info:"), createVNode(Table_default, null, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", { class: "text-left" }, "Year"),
								createVNode("th", { class: "text-left" }, "Degree"),
								createVNode("th", { class: "text-left" }, "Institute")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(unref(member)?.education_info || [], (edu, idx) => {
								return openBlock(), createBlock("tr", { key: idx }, [
									createVNode("td", null, toDisplayString(edu.year), 1),
									createVNode("td", null, toDisplayString(edu.degree), 1),
									createVNode("td", null, toDisplayString(edu.institute), 1)
								]);
							}), 128)), !unref(member)?.education_info?.length ? (openBlock(), createBlock("tr", { key: 0 }, [createVNode("td", {
								colspan: "3",
								class: "text-center"
							}, "No Data")])) : createCommentVNode("", true)])]),
							_: 1
						})]),
						createVNode("div", null, [createVNode("h3", { class: "mb-2 font-extrabold text-ink-900 print:font-semibold" }, "Ongoing Course:"), createVNode("div", { class: "grid grid-cols-1 gap-1 text-sm sm:grid-cols-2 print:grid-cols-2" }, [
							createVNode("p", null, [createVNode("span", { class: "font-semibold" }, "Name:"), createTextVNode(" " + toDisplayString(unref(member)?.ongoing_course?.name || "N/A"), 1)]),
							createVNode("p", null, [createVNode("span", { class: "font-semibold" }, "Institute:"), createTextVNode(" " + toDisplayString(unref(member)?.ongoing_course?.institute || "N/A"), 1)]),
							createVNode("p", null, [createVNode("span", { class: "font-semibold" }, "Status:"), createTextVNode(" " + toDisplayString(unref(member)?.ongoing_course?.status || "N/A"), 1)])
						])]),
						createVNode("div", { class: "print:hidden" }, [createVNode("div", { class: "rounded-2xl border border-ink-100 bg-ink-50 p-5" }, [
							createVNode("h3", { class: "flex items-center text-lg font-extrabold text-ink-900" }, [createVNode("i", { class: "far fa-paperclip mr-2 text-brand-600" }), createTextVNode(" Attachments ")]),
							createVNode("hr", { class: "my-3 border-ink-200" }),
							unref(member)?.attachments && Object.keys(unref(member).attachments).length ? (openBlock(), createBlock("div", {
								key: 0,
								class: "grid gap-4"
							}, [createVNode("div", null, [createVNode("p", { class: "text-sm text-ink-600" }, "BMDC Certificate"), createVNode("p", { class: "font-medium" }, [unref(member).attachments.bmdc_certificate ? (openBlock(), createBlock("a", {
								key: 0,
								href: unref(member).attachments.bmdc_certificate,
								target: "_blank",
								class: "font-bold text-brand-700 underline"
							}, " View Document ", 8, ["href"])) : (openBlock(), createBlock("span", {
								key: 1,
								class: "text-ink-400"
							}, "Not Submitted"))])]), unref(member).member_type === "Life Member" ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("p", { class: "text-sm text-ink-600" }, "FCPS/MD Certificate"), createVNode("p", { class: "font-medium" }, [unref(member).attachments.fcps_or_md_certificate ? (openBlock(), createBlock("a", {
								key: 0,
								href: unref(member).attachments.fcps_or_md_certificate,
								target: "_blank",
								class: "font-bold text-brand-700 underline"
							}, " View Document ", 8, ["href"])) : (openBlock(), createBlock("span", {
								key: 1,
								class: "text-ink-400"
							}, "Not Submitted"))])])) : unref(member).member_type === "General Member" ? (openBlock(), createBlock("div", { key: 1 }, [createVNode("p", { class: "text-sm text-ink-600" }, " FCPS Part 1 Congratulations Letter / MD Joining Letter "), createVNode("p", { class: "font-medium" }, [unref(member).attachments.fcps_or_md_letter ? (openBlock(), createBlock("a", {
								key: 0,
								href: unref(member).attachments.fcps_or_md_letter,
								target: "_blank",
								class: "font-bold text-brand-700 underline"
							}, " View Document ", 8, ["href"])) : (openBlock(), createBlock("span", {
								key: 1,
								class: "text-ink-400"
							}, "Not Submitted"))])])) : createCommentVNode("", true)])) : (openBlock(), createBlock("p", {
								key: 1,
								class: "mt-2 text-center text-sm italic text-ink-500"
							}, " No attachment submitted yet. "))
						])]),
						createVNode("div", null, [
							createVNode("h3", { class: "text-center font-semibold" }, "Signature"),
							createVNode("hr", { class: "border-ink-200 print:border-black" }),
							createVNode("div", { class: "grid grid-cols-1 gap-6 pt-14 text-sm sm:grid-cols-2 print:grid-cols-2 print:gap-4" }, [createVNode("div", null, [
								createVNode("p", { class: "font-bold" }, "Prof. Dr. Md. Taslim Uddin"),
								createVNode("p", null, "Executive President"),
								createVNode("p", null, " Bangladesh Society of Physical Medicine & Rehabilitation (BSPMR) ")
							]), createVNode("div", null, [
								createVNode("p", { class: "font-bold" }, "Dr. M A K Azad"),
								createVNode("p", null, "General Secretary"),
								createVNode("p", null, " Bangladesh Society of Physical Medicine & Rehabilitation (BSPMR) ")
							])])
						])
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/print/member-list/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/print/member-list/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-BUOk3pP-.mjs.map
