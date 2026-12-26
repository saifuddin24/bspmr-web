<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps({
  modelValue: String,
});

const emit = defineEmits(["update:modelValue"]);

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
  fontSize: "16px", // default font size
});

// Dropdown visibility states
const showAlignmentDropdown = ref(false);
const showColorDropdown = ref(false);
const showFontSizeDropdown = ref(false);

// Mapping font size values to human-readable format
const fontSizeMap = {
  1: "10px",
  2: "13px",
  3: "16px",
  4: "18px",
  5: "24px",
  6: "32px",
  7: "48px",
};

// Computed property to get the current alignment icon
const currentAlignmentIcon = computed(() => {
  if (activeCommands.value.justifyLeft) return "fa-align-left";
  if (activeCommands.value.justifyCenter) return "fa-align-center";
  if (activeCommands.value.justifyRight) return "fa-align-right";
  return "fa-align-left"; // Default alignment
});

// Computed property to get the current text color
const currentTextColor = computed(() => {
  return activeCommands.value.foreColor || "black";
});

watch(
  () => props.modelValue,
  (newVal) => {
    if (editor.value && editor.value.innerHTML !== newVal) {
      editor.value.innerHTML = newVal;
    }
  }
);

const formatText = (command, value = null) => {
  document.execCommand(command, false, value);
  updateActiveCommands();
};

const onDescriptionInput = () => {
  emit("update:modelValue", editor.value.innerHTML);
};

const updateActiveCommands = () => {
  activeCommands.value = {
    bold: document.queryCommandState("bold"),
    italic: document.queryCommandState("italic"),
    underline: document.queryCommandState("underline"),
    insertUnorderedList: document.queryCommandState("insertUnorderedList"),
    insertOrderedList: document.queryCommandState("insertOrderedList"),
    justifyLeft: document.queryCommandState("justifyLeft"),
    justifyCenter: document.queryCommandState("justifyCenter"),
    justifyRight: document.queryCommandState("justifyRight"),
    foreColor: document.queryCommandValue("foreColor"),
    fontSize: fontSizeMap[document.queryCommandValue("fontSize")] || "16px",
  };
};

const handleSelectionChange = () => {
  updateActiveCommands();
};

onMounted(() => {
  document.addEventListener("selectionchange", handleSelectionChange);

  // Handle plain text paste
  editor.value.addEventListener("paste", (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  });

  editor.value.innerHTML = props.modelValue;
});

onBeforeUnmount(() => {
  document.removeEventListener("selectionchange", handleSelectionChange);
});

// Close dropdowns when clicking outside
const handleClickOutside = (event) => {
  if (
    !event.target.closest(".alignment-dropdown") &&
    !event.target.closest(".color-dropdown") &&
    !event.target.closest(".font-size-dropdown")
  ) {
    showAlignmentDropdown.value = false;
    showColorDropdown.value = false;
    showFontSizeDropdown.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<template>
  <div class="w-full mx-auto">
    <div
      class="flex flex-wrap items-center gap-x-1 rounded-t-xl border border-ink-200 bg-white px-2 py-1.5 text-xs md:gap-x-1.5 md:text-sm"
    >
      <button
        type="button"
        @click.stop.prevent="formatText('bold')"
        :class="{
          'bg-brand-50 text-brand-700': activeCommands.bold,
          'hover:bg-ink-100': !activeCommands.bold,
        }"
        class="flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"
      >
        <i class="fas fa-bold"></i>
      </button>
      <button
        type="button"
        @click.stop.prevent="formatText('italic')"
        :class="{
          'bg-brand-50 text-brand-700': activeCommands.italic,
          'hover:bg-ink-100': !activeCommands.italic,
        }"
        class="flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"
      >
        <i class="fas fa-italic"></i>
      </button>
      <button
        type="button"
        @click.stop.prevent="formatText('underline')"
        :class="{
          'bg-brand-50 text-brand-700': activeCommands.underline,
          'hover:bg-ink-100': !activeCommands.underline,
        }"
        class="flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"
      >
        <i class="fas fa-underline"></i>
      </button>
      <button
        type="button"
        @click.stop.prevent="formatText('insertUnorderedList')"
        :class="{
          'bg-brand-50 text-brand-700': activeCommands.insertUnorderedList,
          'hover:bg-ink-100': !activeCommands.insertUnorderedList,
        }"
        class="flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"
      >
        <i class="fas fa-list-ul"></i>
      </button>
      <button
        type="button"
        @click.stop.prevent="formatText('insertOrderedList')"
        :class="{
          'bg-brand-50 text-brand-700': activeCommands.insertOrderedList,
          'hover:bg-ink-100': !activeCommands.insertOrderedList,
        }"
        class="flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors"
      >
        <i class="fas fa-list-ol"></i>
      </button>

      <!-- Alignment Dropdown -->
      <div class="relative alignment-dropdown">
        <button
          @click.stop.prevent="showAlignmentDropdown = !showAlignmentDropdown"
          class="flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-ink-700 transition-colors hover:bg-ink-100"
        >
          <i :class="`fas ${currentAlignmentIcon}`"></i>
          <i class="fas fa-chevron-down ml-1"></i>
        </button>
        <div
          v-if="showAlignmentDropdown"
          class="absolute z-10 mt-1 flex overflow-hidden rounded-xl border border-ink-200 bg-white shadow-lg shadow-ink-900/10"
        >
          <button
            @click.stop.prevent="formatText('justifyLeft')"
            :class="{
              'bg-brand-50 text-brand-700': activeCommands.justifyLeft,
              'hover:bg-ink-100': !activeCommands.justifyLeft,
            }"
            class="flex size-9 items-center justify-center text-ink-700 transition-colors"
          >
            <i class="fas fa-align-left"></i>
          </button>
          <button
            @click.stop.prevent="formatText('justifyCenter')"
            :class="{
              'bg-brand-50 text-brand-700': activeCommands.justifyCenter,
              'hover:bg-ink-100': !activeCommands.justifyCenter,
            }"
            class="flex size-9 items-center justify-center text-ink-700 transition-colors"
          >
            <i class="fas fa-align-center"></i>
          </button>
          <button
            @click.stop.prevent="formatText('justifyRight')"
            :class="{
              'bg-brand-50 text-brand-700': activeCommands.justifyRight,
              'hover:bg-ink-100': !activeCommands.justifyRight,
            }"
            class="flex size-9 items-center justify-center text-ink-700 transition-colors"
          >
            <i class="fas fa-align-right"></i>
          </button>
        </div>
      </div>

      <!-- Text Color Dropdown -->
      <div class="relative color-dropdown">
        <button
          @click.stop.prevent="showColorDropdown = !showColorDropdown"
          class="flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-ink-700 transition-colors hover:bg-ink-100"
        >
          <span :style="{ color: currentTextColor }">
            <i class="fas fa-palette"></i>
          </span>
          <i class="fas fa-chevron-down ml-1"></i>
        </button>
        <div
          v-if="showColorDropdown"
          class="absolute z-10 mt-1 flex gap-1.5 rounded-xl border border-ink-200 bg-white p-2 shadow-lg shadow-ink-900/10"
        >
          <button
            @click.stop.prevent="formatText('foreColor', 'black')"
            class="size-5 rounded border border-ink-200"
            style="background: black"
          ></button>
          <button
            @click.stop.prevent="formatText('foreColor', 'red')"
            class="size-5 rounded border border-ink-200"
            style="background: red"
          ></button>
          <button
            @click.stop.prevent="formatText('foreColor', 'green')"
            class="size-5 rounded border border-ink-200"
            style="background: green"
          ></button>
          <button
            @click.stop.prevent="formatText('foreColor', 'blue')"
            class="size-5 rounded border border-ink-200"
            style="background: blue"
          ></button>
        </div>
      </div>

      <!-- Font Size Dropdown -->
      <div class="relative font-size-dropdown">
        <button
          @click.stop.prevent="showFontSizeDropdown = !showFontSizeDropdown"
          class="flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-ink-700 transition-colors hover:bg-ink-100"
        >
          {{ activeCommands.fontSize }}
          <i class="fas fa-chevron-down ml-1"></i>
        </button>
        <div
          v-if="showFontSizeDropdown"
          class="absolute z-10 mt-1 grid w-max grid-cols-2 overflow-hidden rounded-xl border border-ink-200 bg-white text-sm shadow-lg shadow-ink-900/10"
        >
          <button
            @click.stop.prevent="formatText('fontSize', '1')"
            class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"
          >
            10px
          </button>
          <button
            @click.stop.prevent="formatText('fontSize', '2')"
            class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"
          >
            13px
          </button>
          <button
            @click.stop.prevent="formatText('fontSize', '3')"
            class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"
          >
            16px
          </button>
          <button
            @click.stop.prevent="formatText('fontSize', '4')"
            class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"
          >
            18px
          </button>
          <button
            @click.stop.prevent="formatText('fontSize', '5')"
            class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"
          >
            24px
          </button>
          <button
            @click.stop.prevent="formatText('fontSize', '6')"
            class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"
          >
            32px
          </button>
          <button
            @click.stop.prevent="formatText('fontSize', '7')"
            class="px-3 py-1 text-xs text-ink-700 transition-colors hover:bg-ink-100 md:text-sm"
          >
            48px
          </button>
        </div>
      </div>
    </div>
    <div
      ref="editor"
      contenteditable="true"
      @input="onDescriptionInput"
      class="min-h-[120px] rounded-b-xl border border-ink-200 bg-ink-50 p-4 text-sm text-ink-900 transition focus:border-brand-500 focus:bg-white focus:outline-hidden focus:ring-4 focus:ring-brand-100"
      placeholder="Description"
    ></div>
  </div>
</template>

<style>
[contenteditable="true"] ul,
[contenteditable="true"] ol {
  padding-left: 20px;
}

[contenteditable="true"] ul {
  list-style-type: disc;
}

[contenteditable="true"] ol {
  list-style-type: decimal;
}
</style>
