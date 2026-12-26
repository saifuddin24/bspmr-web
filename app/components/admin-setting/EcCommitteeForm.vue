<script setup lang="ts">
// EC Committee add/edit ফর্ম (আগের ec/CommitteesForm.vue-র লজিক অপরিবর্তিত)।
// vuedraggable বাদ: সদস্যদের ক্রম এখন নেটিভ drag অথবা ↑↓ বাটনে, priority আগের মতোই index+1।
const props = defineProps<{
  formData: any;
  isEdit?: boolean;
  members?: any[];
  errors?: Record<string, string[]>;
  onSubmit: () => void;
}>();

const addMemberField = () => {
  if (!Array.isArray(props.formData.member_infos)) {
    props.formData.member_infos = [];
  }
  props.formData.member_infos.push({
    id: "",
    priority: props.formData.member_infos.length + 1,
    prefix: "",
  });
};

const reorderPriorities = () => {
  props.formData.member_infos.forEach((item: any, index: number) => {
    item.priority = index + 1;
  });
};

const removeMemberField = (index: number) => {
  props.formData.member_infos.splice(index, 1);
};

const move = (from: number, to: number) => {
  if (adminMoveItem(props.formData.member_infos, from, to)) reorderPriorities();
};

// নেটিভ drag & drop
const dragIndex = ref<number | null>(null);
const overIndex = ref<number | null>(null);

const onDragStart = (e: DragEvent, index: number) => {
  dragIndex.value = index;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(index));
    const row = (e.target as HTMLElement).closest("[data-drag-row]");
    if (row) e.dataTransfer.setDragImage(row, 16, 16);
  }
};
const onDrop = (index: number) => {
  if (dragIndex.value !== null) move(dragIndex.value, index);
  dragIndex.value = null;
  overIndex.value = null;
};
const onDragEnd = () => {
  dragIndex.value = null;
  overIndex.value = null;
};

onMounted(() => {
  if (!Array.isArray(props.formData.member_infos) || props.formData.member_infos.length === 0) {
    props.formData.member_infos = [{ id: "", priority: 1, prefix: "" }];
  }
});
</script>

<template>
  <form class="ui-card space-y-6 p-5 md:p-8" @submit.prevent="onSubmit">
    <div>
      <label for="ec-post" class="ui-label">Post</label>
      <input id="ec-post" v-model="formData.post" class="ui-input" type="text" />
      <ul v-if="errors?.post" class="mt-1.5 list-disc space-y-0.5 pl-5 text-sm font-medium text-red-600">
        <li v-for="(err, i) in errors.post" :key="i">{{ err }}</li>
      </ul>
    </div>

    <div>
      <div class="mb-1.5 flex items-center justify-between gap-3">
        <span class="text-sm font-semibold text-ink-900">Members</span>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700"
          @click="addMemberField"
        >
          <i class="far fa-plus"></i> Add member
        </button>
      </div>

      <div class="space-y-2">
        <div
          v-for="(element, index) in formData.member_infos"
          :key="index"
          data-drag-row
          :class="[
            'flex flex-wrap items-center gap-2 rounded-xl border p-2 transition-colors sm:flex-nowrap',
            overIndex === index && dragIndex !== index ? 'border-brand-500 bg-brand-50' : 'border-ink-100 bg-white',
            dragIndex === index ? 'opacity-50' : '',
          ]"
          @dragover.prevent="overIndex = index"
          @drop.prevent="onDrop(index)"
        >
          <span
            draggable="true"
            role="img"
            aria-label="Drag to reorder"
            class="flex size-9 shrink-0 cursor-grab items-center justify-center rounded-lg text-ink-400 hover:bg-ink-50 hover:text-ink-700 active:cursor-grabbing"
            @dragstart="onDragStart($event, index)"
            @dragend="onDragEnd"
          >
            <i class="far fa-grip-vertical"></i>
          </span>

          <input
            v-model="element.prefix"
            class="ui-input min-w-0 flex-1 sm:w-44 sm:flex-none"
            type="text"
            placeholder="Prefix"
            aria-label="Prefix"
          />

          <select v-model="element.id" class="ui-input min-w-0 flex-[2_1_12rem]" aria-label="Member">
            <option value="">Select Member</option>
            <option v-for="member in members" :key="member.id" :value="member.id">
              {{ member.name }}
            </option>
          </select>

          <div class="ml-auto flex shrink-0 items-center gap-1">
            <button
              type="button"
              :disabled="index === 0"
              aria-label="Move up"
              class="flex size-9 items-center justify-center rounded-lg text-ink-600 transition-colors hover:bg-ink-50 hover:text-brand-700 disabled:opacity-30"
              @click="move(index, index - 1)"
            >
              <i class="far fa-arrow-up"></i>
            </button>
            <button
              type="button"
              :disabled="index === formData.member_infos.length - 1"
              aria-label="Move down"
              class="flex size-9 items-center justify-center rounded-lg text-ink-600 transition-colors hover:bg-ink-50 hover:text-brand-700 disabled:opacity-30"
              @click="move(index, index + 1)"
            >
              <i class="far fa-arrow-down"></i>
            </button>
            <button
              type="button"
              aria-label="Remove member"
              class="flex size-9 items-center justify-center rounded-lg text-red-600 transition-colors hover:bg-red-50"
              @click="removeMemberField(index)"
            >
              <i class="far fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="submit" class="ui-btn-primary">
        {{ isEdit ? "Update EC Committee" : "Create EC Committee" }}
      </button>
    </div>
  </form>
</template>
