<script setup lang="ts">
// লজিক আগের institute/input.vue-র (headlessui Combobox) মতোই; headlessui বাদ দিয়ে নিজের কম্বোবক্স (event/InstituteInput-এর কপি, নিজস্ব area)
const props = defineProps({
  modelValue: {
    type: Number,
    default: null,
  },
  canAddNew: {
    type: Boolean,
    default: true,
  },
  clearable: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);
const instituteStore = useInstituteStore();

const selectedInstitute = ref<number | null>(null);
const query = ref("");
const open = ref(false);
const showAddModal = ref(false);
const newInstituteName = ref("");
const newInstituteType = ref<"Govt" | "Private">("Govt");
const root = ref<HTMLElement | null>(null);

onMounted(async () => {
  await instituteStore.fetchActiveInstitutes();
});

watch(
  () => props.modelValue,
  (val) => {
    if (typeof val === "number") {
      selectedInstitute.value = val;
    } else {
      selectedInstitute.value = null;
    }
  },
  { immediate: true }
);

const filteredInstitutes = computed(() => {
  const cleanList = JSON.parse(JSON.stringify(instituteStore.institutes));
  if (!query.value) return cleanList;
  return cleanList.filter((i: any) =>
    i.name.toLowerCase().includes(query.value.toLowerCase())
  );
});

const handleSelect = (val: number | null) => {
  selectedInstitute.value = val;
  query.value = "";
  open.value = false;
  emit("update:modelValue", val);
};

const addInstitute = async () => {
  if (!newInstituteName.value) return;
  const newData = {
    name: newInstituteName.value,
    type: newInstituteType.value,
    status: "Active" as "Active",
  };
  try {
    const res = await instituteStore.createInstitute(newData);
    showAddModal.value = false;
    newInstituteName.value = "";
    await instituteStore.fetchActiveInstitutes();
    selectedInstitute.value = res.id;
    emit("update:modelValue", res.id);
  } catch (err) {
    console.error("Failed to add institute", err);
  }
};

const selectedInstituteName = computed(() => {
  const institute = instituteStore.institutes.find(
    (i) => i.id === selectedInstitute.value
  );
  return institute ? `${institute.name} (${institute.type})` : "";
});

// খোলা অবস্থায় টাইপ করা query, বন্ধ অবস্থায় বাছাই করা নাম দেখাবে
const inputText = computed(() =>
  open.value ? query.value : selectedInstituteName.value
);

// বাইরে ক্লিক করলে dropdown বন্ধ
function onDocClick(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) {
    open.value = false;
    query.value = "";
  }
}
onMounted(() => document.addEventListener("click", onDocClick));
onBeforeUnmount(() => document.removeEventListener("click", onDocClick));
</script>

<template>
  <div ref="root">
    <div
      class="relative"
      :class="{ 'animate-pulse opacity-50': instituteStore.loading }"
    >
      <input
        type="text"
        class="ui-input pr-10"
        placeholder="Search or Select an Institute"
        autocomplete="off"
        :value="inputText"
        @focus="open = true"
        @input="
          open = true;
          query = ($event.target as HTMLInputElement).value;
        "
        @keydown.esc="open = false"
      />

      <button
        type="button"
        aria-label="Clear institute"
        class="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink-400 transition-colors hover:text-ink-900"
        @click.prevent="handleSelect(null)"
      >
        <i class="far fa-times"></i>
      </button>

      <ul
        v-if="open"
        class="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-ink-100 bg-white py-1 shadow-xl shadow-ink-900/10"
      >
        <li class="px-4 py-2 text-sm text-ink-400">Select an institute</li>
        <li
          v-for="institute in filteredInstitutes"
          :key="institute.id"
          role="option"
          class="cursor-pointer px-4 py-2 text-sm text-ink-800 transition-colors hover:bg-brand-50"
          :class="{ 'bg-brand-50 font-semibold text-brand-700': institute.id === selectedInstitute }"
          @click="handleSelect(institute.id)"
        >
          {{ institute.name }} ({{ institute.type }})
        </li>
        <li v-if="filteredInstitutes.length === 0" class="px-4 py-3 text-sm text-ink-500">
          No match found.
        </li>
      </ul>
    </div>

    <template v-if="canAddNew === true">
      <button
        class="mt-2 text-sm font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
        type="button"
        @click="showAddModal = true"
      >
        Can't find your institute? Add new
      </button>

      <Teleport to="body">
        <div
          v-if="showAddModal"
          class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 px-4 backdrop-blur-xs"
          @click.self="showAddModal = false"
        >
          <div class="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl">
            <h3 class="text-center text-xl font-bold text-ink-950">Add New Institute</h3>
            <div>
              <label class="ui-label">Name</label>
              <input
                v-model="newInstituteName"
                class="ui-input"
                type="text"
                placeholder="Institute Name"
              />
            </div>
            <div>
              <label class="ui-label">Type</label>
              <select v-model="newInstituteType" class="ui-input">
                <option value="Govt">Govt</option>
                <option value="Private">Private</option>
              </select>
            </div>
            <div class="flex justify-center gap-3 pt-2">
              <button class="ui-btn-outline" type="button" @click="showAddModal = false">
                Cancel
              </button>
              <button class="ui-btn-primary" type="button" @click="addInstitute">Add</button>
            </div>
          </div>
        </div>
      </Teleport>
    </template>
  </div>
</template>
