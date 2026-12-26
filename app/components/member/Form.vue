<script setup lang="ts">
// লজিক আগের member/Form.vue-র মতোই; শুধু টেমপ্লেট/স্টাইল নতুন
const route = useRoute();
const membershipFeeStore = useMembershipFeeStore();

const props = withDefaults(
  defineProps<{
    form: any;
    userForm: any;
    loading?: boolean;
    formError?: string | null;
  }>(),
  {
    loading: false,
    formError: null,
    form: () => ({}),
    userForm: () => ({}),
  }
);

const emit = defineEmits<{
  (e: "submit"): void;
  (e: "addEducation"): void;
  (e: "removeEducation", index: number): void;
}>();

const isEditMode = computed(() => route.path.startsWith("/my-membership/edit"));

const handleInstituteChange = (value: number | null) => {
  props.userForm.institute_id = value;
};

const hasAnyUserField = computed(() => {
  return Object.values(props.userForm).some((v) => v);
});

const membershipFees = computed(() => membershipFeeStore.membershipFees);

const syncFeeIdFromMemberType = () => {
  if (props.form.member_type && !props.form.membership_fee_id) {
    const matched = membershipFeeStore.membershipFees.find(
      (f: any) => f.member_type === props.form.member_type
    );
    if (matched) props.form.membership_fee_id = matched.id;
  }
};

onMounted(async () => {
  if (!membershipFeeStore.membershipFees.length) {
    await membershipFeeStore.fetchMembershipFees();
  }
  syncFeeIdFromMemberType();
});

// Also watch form.member_type in case it arrives after mount (async parent load)
watch(() => props.form.member_type, () => syncFeeIdFromMemberType());

// When "Already a Member?" type changes, sync membership_fee_id
watch(
  () => props.form.already_member,
  (val) => {
    if (val?.is_member && val.type) {
      const matched = membershipFeeStore.membershipFees.find(
        (f: any) => f.member_type === val.type
      );
      if (matched) props.form.membership_fee_id = matched.id;
    }
  },
  { deep: true }
);
</script>

<template>
  <form @submit.prevent="emit('submit')" class="space-y-6">
    <div
      v-if="formError"
      class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
    >
      {{ formError }}
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <template v-if="hasAnyUserField">
        <div>
          <label class="ui-label">Name</label>
          <input v-model="userForm.name" type="text" class="ui-input" required />
        </div>

        <div>
          <label class="ui-label">Email</label>
          <input v-model="userForm.email" type="email" class="ui-input" />
        </div>

        <div>
          <label class="ui-label">Designation</label>
          <input v-model="userForm.designation" type="text" class="ui-input" />
        </div>

        <div>
          <label for="institute_id" class="ui-label">Institute</label>
          <InstituteInput
            v-model="userForm.institute_id"
            @update:modelValue="handleInstituteChange"
          />
        </div>
      </template>

      <div>
        <label class="ui-label">Date of Birth</label>
        <DateInput v-model="form.date_of_birth" />
      </div>

      <div>
        <label class="ui-label">Gender<span class="text-brand-600">*</span></label>
        <select v-model="form.gender" class="ui-input" required>
          <option value="" disabled>Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label class="ui-label">National ID No</label>
        <input v-model="form.national_id_no" type="text" class="ui-input" />
      </div>
      <div>
        <label class="ui-label">Father's Name</label>
        <input v-model="form.father_name" type="text" class="ui-input" />
      </div>
      <div>
        <label class="ui-label">Mother's Name</label>
        <input v-model="form.mother_name" type="text" class="ui-input" />
      </div>
      <div>
        <label class="ui-label">Marital Status</label>
        <select v-model="form.marital_status" class="ui-input">
          <option value="" disabled>Select</option>
          <option value="Married">Married</option>
          <option value="Unmarried">Unmarried</option>
        </select>
      </div>
      <div>
        <label class="ui-label">Spouse Name</label>
        <input v-model="form.spouse_name" type="text" class="ui-input" />
      </div>
      <div>
        <label class="ui-label">BMDC Reg No<span class="text-brand-600">*</span></label>
        <input v-model="form.bmdc_reg_no" type="text" class="ui-input" />
      </div>
      <div>
        <label class="ui-label">Orchid ID</label>
        <input v-model="form.orchid_id" type="text" class="ui-input" />
      </div>
      <div>
        <label class="ui-label">Specialty</label>
        <input v-model="form.specialty" type="text" class="ui-input" />
      </div>
    </div>

    <!-- Education -->
    <div class="space-y-3">
      <label class="ui-label mb-0">
        Educational Information<span class="text-brand-600">*</span>
      </label>
      <div
        v-for="(edu, index) in form.education_info"
        :key="index"
        class="flex items-start gap-2"
      >
        <div class="grid min-w-0 flex-1 grid-cols-1 gap-2 md:grid-cols-3">
          <input v-model="edu.degree" type="text" placeholder="Degree" class="ui-input" />
          <input v-model="edu.year" type="number" placeholder="Year" class="ui-input" />
          <input v-model="edu.institute" type="text" placeholder="Institute" class="ui-input" />
        </div>
        <button
          @click="emit('removeEducation', index)"
          type="button"
          aria-label="Remove degree"
          class="flex size-11 shrink-0 items-center justify-center rounded-xl text-red-500 transition-colors hover:bg-red-50"
        >
          <i class="far fa-trash"></i>
        </button>
      </div>
      <div class="flex justify-center">
        <button type="button" class="ui-btn-outline" @click="emit('addEducation')">
          <i class="far fa-plus"></i> Add Degree
        </button>
      </div>
    </div>

    <!-- Ongoing Course -->
    <div class="space-y-3 rounded-2xl border border-ink-100 bg-ink-50 p-4 md:p-5">
      <h3 class="text-sm font-bold text-ink-900">
        If Any Ongoing Course (for PMR Students)
      </h3>
      <div class="grid grid-cols-1 gap-2 md:grid-cols-3">
        <input
          v-model="form.ongoing_course.name"
          type="text"
          placeholder="Course Name"
          class="ui-input bg-white"
        />
        <input
          v-model="form.ongoing_course.institute"
          type="text"
          placeholder="Institute"
          class="ui-input bg-white"
        />
        <input
          v-model="form.ongoing_course.status"
          type="text"
          placeholder="Status"
          class="ui-input bg-white"
        />
      </div>
    </div>

    <!-- Other Fields -->
    <div>
      <label class="ui-label">Field of Special Interest</label>
      <textarea v-model="form.field_of_special_interest" rows="3" class="ui-input" />
    </div>
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label class="ui-label">Member of Other Societies</label>
        <input v-model="form.member_of_other_society" type="text" class="ui-input" />
      </div>
      <div>
        <label class="ui-label">Number of Publications</label>
        <input v-model="form.number_of_publications" type="number" class="ui-input" />
      </div>
    </div>

    <!-- Address -->
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div>
        <label class="ui-label">Mailing Address</label>
        <textarea v-model="form.mailing_address" rows="3" class="ui-input" />
      </div>
      <div>
        <label class="ui-label">Permanent Address</label>
        <textarea v-model="form.permanent_address" rows="3" class="ui-input" />
      </div>
    </div>

    <!-- Already Member Info -->
    <div
      v-if="!isEditMode && form.already_member"
      class="grid gap-4 rounded-2xl border border-brand-100 bg-brand-50 p-4 md:p-5"
    >
      <div>
        <label class="ui-label">Already a Member?</label>
        <div class="mt-2 flex items-center gap-2">
          <input
            type="checkbox"
            id="is_member"
            v-model="form.already_member.is_member"
            class="size-4 rounded accent-brand-600"
          />
          <label for="is_member" class="text-sm text-ink-800">
            Check if you're already a member
          </label>
        </div>
      </div>

      <div>
        <label class="ui-label">Membership Type</label>
        <select
          v-model="form.already_member.type"
          class="ui-input bg-white"
          :disabled="!form.already_member.is_member"
          :required="form.already_member.is_member"
        >
          <option value="" disabled>Select Type</option>
          <option v-for="fee in membershipFees" :key="fee.id" :value="fee.member_type">
            {{ fee.member_type }}
          </option>
        </select>
      </div>
      <p class="text-sm font-medium text-brand-800">
        If the current membership type and the desired type are the same, no
        payment will be needed.
      </p>
    </div>

    <!-- Desired Membership Type (dynamic) -->
    <div v-if="!isEditMode">
      <label class="ui-label">
        Desired Membership Type<span class="text-brand-600">*</span>
      </label>
      <div v-if="membershipFees.length === 0" class="ui-input text-ink-400">
        Loading...
      </div>
      <select
        v-else
        v-model="form.membership_fee_id"
        class="ui-input"
        required
        :disabled="
          form.already_member.is_member &&
          form.already_member.type === 'Life Member'
        "
      >
        <option :value="null" disabled>Select</option>
        <option
          v-for="fee in membershipFees"
          :key="fee.id"
          :value="fee.id"
          :disabled="
            form.already_member.is_member &&
            form.already_member.type === 'Life Member' &&
            fee.member_type !== 'Life Member'
          "
        >
          {{ fee.member_type }} (Fee {{ fee.fee.toLocaleString() }} BDT)
        </option>
      </select>
    </div>

    <!-- Submit -->
    <div class="flex justify-center">
      <button type="submit" class="ui-btn-primary px-8" :disabled="loading || !form.user_id">
        {{ loading ? "Submitting..." : "Submit Application" }}
      </button>
    </div>
  </form>
</template>
