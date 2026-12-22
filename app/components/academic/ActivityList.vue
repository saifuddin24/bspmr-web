<script setup lang="ts">
// লজিক আগের academic-activities/index.vue-র মতোই (search/category query, onMounted-এ fetch)
const academicActivitiesStore = useAcademicActivitiesStore();
const route = useRoute();
const router = useRouter();

const search = ref<string>((route.query.search as string) || "");
const selectedCategory = ref<string>((route.query.category as string) || "");

// query builder
const buildQuery = () => {
  const q: Record<string, any> = { ...route.query };

  if (search.value && search.value.trim()) q.search = search.value.trim();
  else delete q.search;

  if (selectedCategory.value) q.category = selectedCategory.value;
  else delete q.category;

  return q;
};

const onSearchInput = async (val: string) => {
  search.value = val || "";
  const query = buildQuery();
  await router.replace({ path: route.path, query });
  await academicActivitiesStore.fetchPublishedAcademicActivities({
    params: query,
  });
};

watch(search, (newVal) => {
  if (!newVal.length) {
    onSearchInput(newVal);
  }
});

const onCategoryChange = async () => {
  const query = buildQuery();
  await router.replace({ path: route.path, query }); // push দরকার নেই
  await academicActivitiesStore.fetchPublishedAcademicActivities({
    params: query,
  });
};

// route-based first load
onMounted(async () => {
  await academicActivitiesStore.fetchAcademicActivityCategories();
  await academicActivitiesStore.fetchPublishedAcademicActivities({
    params: { ...route.query },
  });
});
</script>

<template>
  <div>
    <div
      v-if="academicActivitiesStore.activityCategories?.length > 0"
      class="ui-card mb-8 grid gap-3 p-4 md:grid-cols-[1fr_16rem]"
    >
      <UiSearch
        v-model="search"
        :min-length="3"
        placeholder="Search by title"
        @search="onSearchInput"
      />
      <select v-model="selectedCategory" aria-label="Category" class="ui-input !rounded-full" @change="onCategoryChange">
        <option value="">All Category</option>
        <option
          v-for="category in academicActivitiesStore.activityCategories"
          :key="category"
          :value="category"
        >
          {{ category }}
        </option>
      </select>
    </div>

    <LoaderCommon v-if="academicActivitiesStore.loading" />

    <UiEmpty
      v-else-if="academicActivitiesStore.academicActivitiesList?.length === 0"
      icon="fa-graduation-cap"
      message="No academic activities found."
    />

    <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <AcademicActivityCard
        v-for="item in academicActivitiesStore.academicActivitiesList"
        :key="item.id"
        :academic-activity="item"
      />
    </div>
  </div>
</template>
