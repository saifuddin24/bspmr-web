<script setup lang="ts">
// সদস্যের Application add/edit ফর্ম (আগের application/Form.vue-র লজিক অপরিবর্তিত)
const props = defineProps<{
  formData: any;
  isEdit?: boolean;
  onSubmit: () => void;
}>();

// Store
const committeeStore = useEcCommitteeStore();
const authStore = useAuthStore();
const loading = ref(false);
const error = ref<string | null>(null);
const committeeList = ref<any[]>([]);

// Fetch committees
const fetchAllCommittees = async () => {
  try {
    loading.value = true;
    await committeeStore.fetchAllCommittees();
    committeeList.value = committeeStore.committeeList || [];
  } catch (err: any) {
    error.value = err.message;
    committeeList.value = [];
  } finally {
    loading.value = false;
  }
};

// CC fields
const addCcField = () => {
  if (!Array.isArray(props.formData.cc)) {
    props.formData.cc = [];
  }
  props.formData.cc.push("");
};

const removeCcField = (index: number) => {
  props.formData.cc.splice(index, 1);
};

onMounted(() => {
  if (!Array.isArray(props.formData.cc)) {
    props.formData.cc = [""];
  }
  fetchAllCommittees();
});
</script>

<template>
  <div class="ui-card space-y-6 p-5 md:p-8">
    <!-- To (EC Committees) -->
    <div>
      <label for="app-to" class="ui-label">To</label>
      <select id="app-to" v-model="formData.ec_committee_id" class="ui-input">
        <option value="">-- Select To --</option>
        <option v-for="committee in committeeList" :key="committee.id" :value="committee.id">
          {{ committee.post }}
        </option>
      </select>
      <p v-if="loading" class="mt-1 text-sm text-ink-500">Loading committees...</p>
      <p v-if="error" class="mt-1 text-sm text-red-600">{{ error }}</p>
    </div>

    <!-- Subject -->
    <div>
      <label for="app-subject" class="ui-label">Subject</label>
      <input id="app-subject" v-model="formData.subject" class="ui-input" type="text" />
    </div>

    <!-- CC Fields -->
    <div>
      <div class="mb-1.5 flex items-center justify-between gap-3">
        <span class="text-sm font-semibold text-ink-900">CC</span>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700"
          @click="addCcField"
        >
          <i class="far fa-plus"></i> Add CC
        </button>
      </div>
      <div class="space-y-2">
        <div v-for="(email, index) in formData.cc" :key="index" class="flex items-center gap-2">
          <input
            v-model="formData.cc[index]"
            class="ui-input min-w-0 flex-1"
            type="email"
            placeholder="Email address"
          />
          <button
            type="button"
            aria-label="Remove CC"
            class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-ink-200 text-brand-600 transition-colors hover:border-brand-500 hover:bg-brand-50"
            @click="removeCcField(index)"
          >
            <i class="far fa-trash"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Description -->
    <div>
      <span class="ui-label">Description</span>
      <TextEditor v-model="formData.description" />
    </div>

    <!-- সাইন-অফ -->
    <div class="rounded-2xl bg-ink-50 p-5 text-left">
      <p class="mb-5 text-sm text-ink-600">Yours,</p>
      <p class="font-bold text-ink-900">{{ authStore?.user?.name }}</p>
      <p class="text-sm text-ink-600">{{ authStore?.user?.designation }}</p>
      <p class="text-sm text-ink-600">{{ authStore?.user?.institute?.name }}</p>
    </div>

    <!-- Submit -->
    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="button" class="ui-btn-primary" @click="onSubmit">
        {{ isEdit ? "Update Application" : "Create Application" }}
      </button>
    </div>
  </div>
</template>
