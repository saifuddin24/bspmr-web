import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, g as ssrRenderComponent, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/members/MemberDirectory.vue?vue&type=script&setup=true&lang.ts
var MemberDirectory_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "MemberDirectory",
	__ssrInlineRender: true,
	props: { type: {} },
	setup(__props) {
		const props = __props;
		const memberStore = useMemberStore();
		const isLife = props.type === "life";
		const search = ref("");
		const members = computed(() => isLife ? memberStore.lifeMembers : memberStore.generalMembers);
		const noLabel = isLife ? "LM No" : "GM No";
		const filteredMembers = computed(() => {
			if (!search.value.trim()) return members.value;
			try {
				const regex = new RegExp(search.value, "i");
				return members.value.filter((member) => {
					const name = member.user?.name || "";
					const designation = member.user?.designation || "";
					const institute = member.user?.institute?.name || "";
					return regex.test(name) || regex.test(designation) || regex.test(institute);
				});
			} catch (e) {
				return [];
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">`);
			if (!unref(memberStore).loading && unref(members)?.length) _push(`<p class="text-sm font-semibold text-ink-600">${ssrInterpolate(unref(filteredMembers).length)} of ${ssrInterpolate(unref(members).length)} members </p>`);
			else _push(`<span></span>`);
			_push(`<div class="relative w-full sm:w-96"><i class="far fa-search pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-ink-400"></i><input${ssrRenderAttr("value", unref(search))} type="text" placeholder="Search by name, designation or institute" aria-label="Search members" class="w-full rounded-full border border-ink-200 bg-white py-3 pl-11 pr-4 text-sm text-ink-900 transition placeholder:text-ink-400 focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-100"></div></div>`);
			if (unref(memberStore).loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(members)?.length === 0) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-users",
				message: isLife ? "No life members found." : "No general members found."
			}, null, _parent));
			else if (!unref(filteredMembers).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-search",
				message: "No members match your search."
			}, null, _parent));
			else {
				_push(`<ul class="grid gap-5 md:grid-cols-2"><!--[-->`);
				ssrRenderList(unref(filteredMembers), (member, index) => {
					_push(`<li class="ui-card-hover flex items-center gap-4 p-5"><div class="relative shrink-0">`);
					if (member.user.photo) _push(`<img${ssrRenderAttr("src", member.user.photo)} alt="Member Photo" class="h-28 w-24 rounded-xl border border-ink-100 object-cover">`);
					else _push(`<div class="flex h-28 w-24 flex-col items-center justify-center gap-1 rounded-xl border border-ink-100 bg-ink-50 text-xs text-ink-400"><i class="far fa-user text-2xl"></i> No Photo </div>`);
					_push(`</div><div class="min-w-0 flex-1"><span class="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">${ssrInterpolate(unref(noLabel))}: ${ssrInterpolate(isLife ? member.lm_no : index + 1)}</span><h2 class="mt-2 text-base font-bold leading-snug text-ink-950">${ssrInterpolate(member.user.name)}</h2>`);
					if (member.user.designation) _push(`<p class="text-sm text-ink-600">${ssrInterpolate(member.user.designation)}</p>`);
					else _push(`<!---->`);
					if (member.user.institute) _push(`<p class="text-sm text-ink-500">${ssrInterpolate(member.user.institute.name)}</p>`);
					else _push(`<!---->`);
					if (member.education_info?.length) {
						_push(`<div class="mt-2 space-y-0.5 border-t border-ink-100 pt-2"><!--[-->`);
						ssrRenderList(member.education_info, (education) => {
							_push(`<p class="text-xs text-ink-500"><span>${ssrInterpolate(education.degree)}</span>`);
							if (education.institute) _push(`<span>, ${ssrInterpolate(education.institute)}</span>`);
							else _push(`<!---->`);
							_push(`</p>`);
						});
						_push(`<!--]--></div>`);
					} else _push(`<!---->`);
					_push(`</div></li>`);
				});
				_push(`<!--]--></ul>`);
			}
			_push(`</div>`);
		};
	}
});
// app/components/members/MemberDirectory.vue
var _sfc_setup = MemberDirectory_vue_vue_type_script_setup_true_lang_default.setup;
MemberDirectory_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/members/MemberDirectory.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var MemberDirectory_default = Object.assign(MemberDirectory_vue_vue_type_script_setup_true_lang_default, { __name: "MembersMemberDirectory" });

export { MemberDirectory_default as M };
//# sourceMappingURL=MemberDirectory-Bp79WZH4.mjs.map
