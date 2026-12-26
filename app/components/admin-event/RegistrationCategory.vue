<script setup lang="ts">
// লজিক আগের event/RegistrationCategory.vue-র মতোই; শুধু ডিজাইন নতুন
const props = defineProps({
  eventId: {
    type: [Number, String],
    required: true,
  },
});

const registrationCategoryStore = useRegistrationCategoryStore();

const { fetchRegistrationCategories } = registrationCategoryStore;

const { categories, loading } = storeToRefs(registrationCategoryStore);
const showModal = ref(false);
const modalMode = ref("create"); // 'create' | 'edit' | 'delete'
const selectedId = ref<any>(null);

const fetchData = async () => {
  await fetchRegistrationCategories(props.eventId as any);
};

const openModal = (mode: string, id: any = null) => {
  modalMode.value = mode;
  selectedId.value = id;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

onMounted(fetchData);
</script>

<template>
  <div class="ui-card p-5 md:p-8">
    <div class="mb-4 flex items-center justify-between gap-3">
      <h2 class="text-lg font-extrabold text-ink-900">Registration Categories</h2>
      <button type="button" class="ui-btn-primary px-4 py-2" @click="openModal('create')">
        <i class="far fa-plus"></i> Add
      </button>
    </div>

    <LoaderCommon v-if="loading" />

    <template v-else-if="categories.length">
      <div class="overflow-x-auto rounded-xl border border-ink-100">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">#</th>
              <th class="px-4 py-3 text-left">Name</th>
              <th class="px-4 py-3 text-left">Fee</th>
              <th class="px-4 py-3 text-left">Currency</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(category, index) in categories" :key="category.id" class="border-t border-ink-100 hover:bg-ink-50">
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3 font-semibold text-ink-900">{{ category.name }}</td>
              <td class="px-4 py-3">{{ category.registration_fee }}</td>
              <td class="px-4 py-3">{{ category.registration_currency }}</td>
              <td class="px-4 py-3">
                <div class="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    class="flex size-9 items-center justify-center rounded-full text-brand-700 transition-colors hover:bg-brand-50"
                    aria-label="Edit category"
                    title="Edit"
                    @click="openModal('edit', category.id)"
                  >
                    <i class="far fa-edit"></i>
                  </button>
                  <button
                    type="button"
                    class="flex size-9 items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50"
                    aria-label="Delete category"
                    title="Delete"
                    @click="openModal('delete', category.id)"
                  >
                    <i class="far fa-trash-alt"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <UiEmpty v-else icon="fa-tags" message="No registration categories yet" />

    <!-- Modal Control -->
    <RegistrationCategoryModal
      :mode="modalMode"
      :event-id="eventId"
      :category-id="selectedId"
      :show="showModal"
      @close="closeModal"
      @refresh="fetchData"
    />
  </div>
</template>
