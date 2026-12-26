<script setup lang="ts">
const ecCommitteeStore = useEcCommitteeStore();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const { $swal } = useNuxtApp();

await useAsyncData("ecCommitteesList", async () => {
  await ecCommitteeStore.fetchAllCommittees();
  return ecCommitteeStore.committeeList;
});

const { committeeList, loading } = storeToRefs(ecCommitteeStore);

const handleDelete = async (id: number) => {
  const confirm = await $swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  if (confirm.isConfirmed) {
    try {
      await ecCommitteeStore.deleteCommittee(id);
      $swal.fire("Deleted!", "Committee has been deleted.", "success");
    } catch (error) {
      $swal.fire("Error", "Failed to delete committee.", "error");
    }
  }
};

// ক্রম বদলের পর priority = index + 1 সেট করে সার্ভারে সেভ (আগের handleDragEnd)
const saveOrder = async () => {
  ecCommitteeStore.committeeList.forEach((item, index) => {
    item.priority = index + 1;
  });

  try {
    const response = await ecCommitteeStore.updatePriorities();
    toast.success(`${response?.data?.message}` || "Update Priority Successfully!");
  } catch (error) {
    toast.error("Failed to update!");
  }
};

const move = async (from: number, to: number) => {
  if (adminMoveItem(committeeList.value, from, to)) await saveOrder();
};

// নেটিভ drag & drop (vuedraggable-এর বদলে)
const dragIndex = ref<number | null>(null);
const overIndex = ref<number | null>(null);

const onDragStart = (e: DragEvent, index: number) => {
  dragIndex.value = index;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(index));
    const row = (e.target as HTMLElement).closest("tr");
    if (row) e.dataTransfer.setDragImage(row, 16, 16);
  }
};
const onDrop = async (index: number) => {
  const from = dragIndex.value;
  dragIndex.value = null;
  overIndex.value = null;
  if (from !== null) await move(from, index);
};
const onDragEnd = () => {
  dragIndex.value = null;
  overIndex.value = null;
};

const iconBtn =
  "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700 disabled:opacity-30 disabled:hover:border-ink-200 disabled:hover:text-ink-700";
const delBtn =
  "flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50";
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="EC Committee List"
      subtitle="Drag the handle (or use the arrows) to change the order; it is saved automatically."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'EC Committee' },
      ]"
    >
      <BackButton />
      <NuxtLink to="/settings/ec-committees/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add EC Committee
      </NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="loading && !committeeList.length" />
    <UiEmpty v-else-if="!committeeList.length" icon="fa-users-class" message="No EC Committee found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="w-12 px-4 py-3"></th>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Post</th>
              <th class="px-4 py-3">Members</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(element, index) in committeeList"
              :key="element.id"
              :class="[
                'border-t border-ink-100 align-top transition-colors',
                overIndex === index && dragIndex !== index ? 'bg-brand-50' : 'hover:bg-ink-50',
                dragIndex === index ? 'opacity-50' : '',
              ]"
              @dragover.prevent="overIndex = index"
              @drop.prevent="onDrop(index)"
            >
              <td class="px-4 py-3">
                <span
                  draggable="true"
                  role="img"
                  aria-label="Drag to reorder"
                  class="flex size-9 cursor-grab items-center justify-center rounded-lg text-ink-400 hover:bg-ink-50 hover:text-ink-700 active:cursor-grabbing"
                  @dragstart="onDragStart($event, index)"
                  @dragend="onDragEnd"
                >
                  <i class="far fa-grip-vertical"></i>
                </span>
              </td>
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3 font-semibold text-ink-900">{{ element.post }}</td>
              <td class="px-4 py-3">
                <ul class="list-inside list-disc space-y-0.5 text-ink-700">
                  <li v-for="(m, i) in element.member_list" :key="i">{{ m.name }}</li>
                </ul>
              </td>
              <td class="px-4 py-3">
                <div class="flex items-center justify-center gap-2">
                  <button type="button" :disabled="index === 0" aria-label="Move up" :class="iconBtn" @click="move(index, index - 1)">
                    <i class="far fa-arrow-up"></i>
                  </button>
                  <button
                    type="button"
                    :disabled="index === committeeList.length - 1"
                    aria-label="Move down"
                    :class="iconBtn"
                    @click="move(index, index + 1)"
                  >
                    <i class="far fa-arrow-down"></i>
                  </button>
                  <NuxtLink :to="`/settings/ec-committees/${element.id}/edit`" aria-label="Edit" :class="iconBtn">
                    <i class="far fa-edit"></i>
                  </NuxtLink>
                  <button type="button" aria-label="Delete" :class="delBtn" @click="handleDelete(element.id)">
                    <i class="far fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল: কার্ড (টাচে drag নেই, তাই ↑↓) -->
      <div class="space-y-3 md:hidden">
        <div v-for="(element, index) in committeeList" :key="element.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start gap-3">
            <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
              {{ index + 1 }}
            </span>
            <h2 class="min-w-0 text-base font-bold text-ink-900">{{ element.post }}</h2>
          </div>
          <ul v-if="element.member_list?.length" class="list-inside list-disc space-y-0.5 text-sm text-ink-700">
            <li v-for="(m, i) in element.member_list" :key="i">{{ m.name }}</li>
          </ul>
          <div class="flex items-center gap-2 border-t border-ink-100 pt-3">
            <button type="button" :disabled="index === 0" aria-label="Move up" :class="iconBtn" @click="move(index, index - 1)">
              <i class="far fa-arrow-up"></i>
            </button>
            <button
              type="button"
              :disabled="index === committeeList.length - 1"
              aria-label="Move down"
              :class="iconBtn"
              @click="move(index, index + 1)"
            >
              <i class="far fa-arrow-down"></i>
            </button>
            <NuxtLink :to="`/settings/ec-committees/${element.id}/edit`" class="ui-btn-outline ml-auto">
              <i class="far fa-edit"></i> Edit
            </NuxtLink>
            <button type="button" aria-label="Delete" :class="delBtn" @click="handleDelete(element.id)">
              <i class="far fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
