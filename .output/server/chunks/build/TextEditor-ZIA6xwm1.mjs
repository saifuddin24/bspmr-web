import { I as watch, x as ssrRenderAttrs, q as mergeProps, a7 as ssrRenderClass, a8 as ssrRenderStyle, _ as ssrInterpolate, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/TextEditor.vue
var _sfc_main = {
	__name: "TextEditor",
	__ssrInlineRender: true,
	props: { modelValue: String },
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const editor = ref(null);
		const activeCommands = ref({
			bold: false,
			italic: false,
			underline: false,
			insertUnorderedList: false,
			insertOrderedList: false,
			justifyLeft: false,
			justifyCenter: false,
			justifyRight: false,
			foreColor: "",
			fontSize: "16px"
		});
		const showAlignmentDropdown = ref(false);
		const showColorDropdown = ref(false);
		const showFontSizeDropdown = ref(false);
		const currentAlignmentIcon = computed(() => {
			if (activeCommands.value.justifyLeft) return "fa-align-left";
			if (activeCommands.value.justifyCenter) return "fa-align-center";
			if (activeCommands.value.justifyRight) return "fa-align-right";
			return "fa-align-left";
		});
		const currentTextColor = computed(() => {
			return activeCommands.value.foreColor || "black";
		});
		watch(() => props.modelValue, (newVal) => {
			if (editor.value && editor.value.innerHTML !== newVal) editor.value.innerHTML = newVal;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full mx-auto" }, _attrs))}><div class="flex flex-wrap items-center gap-x-1 rounded-t-xl border border-ink-200 bg-white px-2 py-1.5 text-xs md:gap-x-1.5 md:text-sm"><button type="button" class="${ssrRenderClass([{
				"bg-brand-50 text-brand-700": activeCommands.value.bold,
				"hover:bg-ink-100": !activeCommands.value.bold
			}, "flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"])}"><i class="fas fa-bold"></i></button><button type="button" class="${ssrRenderClass([{
				"bg-brand-50 text-brand-700": activeCommands.value.italic,
				"hover:bg-ink-100": !activeCommands.value.italic
			}, "flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"])}"><i class="fas fa-italic"></i></button><button type="button" class="${ssrRenderClass([{
				"bg-brand-50 text-brand-700": activeCommands.value.underline,
				"hover:bg-ink-100": !activeCommands.value.underline
			}, "flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"])}"><i class="fas fa-underline"></i></button><button type="button" class="${ssrRenderClass([{
				"bg-brand-50 text-brand-700": activeCommands.value.insertUnorderedList,
				"hover:bg-ink-100": !activeCommands.value.insertUnorderedList
			}, "flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"])}"><i class="fas fa-list-ul"></i></button><button type="button" class="${ssrRenderClass([{
				"bg-brand-50 text-brand-700": activeCommands.value.insertOrderedList,
				"hover:bg-ink-100": !activeCommands.value.insertOrderedList
			}, "flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"])}"><i class="fas fa-list-ol"></i></button><div class="relative alignment-dropdown"><button class="flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-ink-700 transition-colors hover:bg-ink-100"><i class="${ssrRenderClass(`fas ${currentAlignmentIcon.value}`)}"></i><i class="fas fa-chevron-down ml-1"></i></button>`);
			if (showAlignmentDropdown.value) _push(`<div class="absolute z-10 mt-1 flex overflow-hidden rounded-xl border border-ink-200 bg-white shadow-lg shadow-ink-900/10"><button class="${ssrRenderClass([{
				"bg-brand-50 text-brand-700": activeCommands.value.justifyLeft,
				"hover:bg-ink-100": !activeCommands.value.justifyLeft
			}, "flex size-9 items-center justify-center text-ink-700 transition-colors"])}"><i class="fas fa-align-left"></i></button><button class="${ssrRenderClass([{
				"bg-brand-50 text-brand-700": activeCommands.value.justifyCenter,
				"hover:bg-ink-100": !activeCommands.value.justifyCenter
			}, "flex size-9 items-center justify-center text-ink-700 transition-colors"])}"><i class="fas fa-align-center"></i></button><button class="${ssrRenderClass([{
				"bg-brand-50 text-brand-700": activeCommands.value.justifyRight,
				"hover:bg-ink-100": !activeCommands.value.justifyRight
			}, "flex size-9 items-center justify-center text-ink-700 transition-colors"])}"><i class="fas fa-align-right"></i></button></div>`);
			else _push(`<!---->`);
			_push(`</div><div class="relative color-dropdown"><button class="flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-ink-700 transition-colors hover:bg-ink-100"><span style="${ssrRenderStyle({ color: currentTextColor.value })}"><i class="fas fa-palette"></i></span><i class="fas fa-chevron-down ml-1"></i></button>`);
			if (showColorDropdown.value) _push(`<div class="absolute z-10 mt-1 flex gap-1.5 rounded-xl border border-ink-200 bg-white p-2 shadow-lg shadow-ink-900/10"><button class="size-5 rounded border border-ink-200" style="background:black;"></button><button class="size-5 rounded border border-ink-200" style="background:red;"></button><button class="size-5 rounded border border-ink-200" style="background:green;"></button><button class="size-5 rounded border border-ink-200" style="background:blue;"></button></div>`);
			else _push(`<!---->`);
			_push(`</div><div class="relative font-size-dropdown"><button class="flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-ink-700 transition-colors hover:bg-ink-100">${ssrInterpolate(activeCommands.value.fontSize)} <i class="fas fa-chevron-down ml-1"></i></button>`);
			if (showFontSizeDropdown.value) _push(`<div class="absolute z-10 mt-1 grid w-max grid-cols-2 overflow-hidden rounded-xl border border-ink-200 bg-white text-sm shadow-lg shadow-ink-900/10"><button class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"> 10px </button><button class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"> 13px </button><button class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"> 16px </button><button class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"> 18px </button><button class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"> 24px </button><button class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"> 32px </button><button class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"> 48px </button></div>`);
			else _push(`<!---->`);
			_push(`</div></div><div contenteditable="true" class="min-h-[120px] rounded-b-xl border border-ink-200 bg-ink-50 p-4 text-sm text-ink-900 transition focus:border-brand-500 focus:bg-white focus:outline-hidden focus:ring-4 focus:ring-brand-100" placeholder="Description"></div></div>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TextEditor.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=TextEditor-ZIA6xwm1.mjs.map
