<script setup lang="ts">
// লজিক আগের members/create.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)
const router = useRouter();
const memberStore = useMemberStore();
const userStore = useUserStore();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const loading = ref(false);
const formError = ref<string | null>(null);

const phone = ref("");
const foundUser = ref<any>(null);
const searching = ref(false);
const userNotFound = ref(false);

const newUserForm = ref<any>({
  name: "",
  email: "",
  phone: "",
  designation: "",
  institute_id: "",
});

const editableUser = ref<any>({});

const form = ref<any>({
  user_id: null,
  father_name: "",
  mother_name: "",
  spouse_name: "",
  date_of_birth: "",
  gender: "",
  marital_status: "",
  mailing_address: "",
  permanent_address: "",
  bmdc_reg_no: "",
  national_id_no: "",
  orchid_id: "",
  specialty: "",
  field_of_special_interest: "",
  member_of_other_society: "",
  number_of_publications: null,
  education_info: [
    {
      degree: "",
      year: null,
      institute: "",
    },
  ] as { degree: string; year: number | null; institute: string }[],

  ongoing_course: {
    name: "",
    institute: "",
    status: "",
  },

  membership_fee_id: null as any,
  already_member: {
    is_member: false,
    type: "",
  },
});

// Search User by Phone
const searchUserByPhone = async () => {
  searching.value = true;
  try {
    const res = await userStore.searchUserByPhone(phone.value);
    if (res) {
      foundUser.value = res;
      editableUser.value = { ...res };
      form.value.user_id = res.id;
      userNotFound.value = false;
    } else {
      foundUser.value = null;
      userNotFound.value = true;
    }
  } catch (error) {
    console.error("Search error", error);
    foundUser.value = null;
    userNotFound.value = true;
  } finally {
    searching.value = false;
  }
};

const createNewUser = async () => {
  try {
    loading.value = true;
    const payload = {
      name: newUserForm.value.name,
      email: newUserForm.value.email,
      phone: phone.value,
      designation: newUserForm.value.designation,
      institute_id: newUserForm.value.institute_id,
    };
    const newUser = await userStore.createUser(payload as any);
    foundUser.value = newUser;
    form.value.user_id = newUser.id;
    userNotFound.value = false;
  } catch (error) {
    console.error("Create user error", error);
    formError.value = "Failed to create user.";
  } finally {
    loading.value = false;
  }
};

const updateUser = async () => {
  try {
    loading.value = true;
    const updated = await userStore.updateUser(editableUser.value.id, {
      name: editableUser.value.name,
      email: editableUser.value.email,
      designation: editableUser.value.designation,
      institute_id: editableUser.value.institute_id,
    });
    foundUser.value = updated;
    toast.success("User updated successfully");
  } catch (error) {
    toast.error("Failed to update user");
  } finally {
    loading.value = false;
  }
};

const addEducation = () => {
  form.value.education_info.push({
    degree: "",
    year: new Date().getFullYear(),
    institute: "",
  });
};

const removeEducation = (index: number) => {
  form.value.education_info.splice(index, 1);
};

const submitForm = async () => {
  try {
    loading.value = true;

    const newMember = await memberStore.createMember(form.value as any);

    if (!newMember?.id) {
      throw new Error("Member creation failed or ID missing");
    }

    router.push(`/members/${newMember.id}/attachments`);
  } catch (error) {
    formError.value = "Failed to create member.";
    console.error(error);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Add New Member"
      subtitle="Find an existing user by phone number or create a new one, then fill in the membership details"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Members', to: '/members' },
        { label: 'Create' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <div class="ui-card space-y-6 p-5 md:p-8">
      <!-- ফোন নম্বর দিয়ে ইউজার খোঁজা -->
      <div>
        <label for="member-phone" class="ui-label">Enter Phone Number</label>
        <div class="flex flex-col gap-3 sm:flex-row">
          <input
            id="member-phone"
            v-model="phone"
            type="text"
            class="ui-input flex-1"
            placeholder="Phone number"
          />
          <button type="button" class="ui-btn-primary" :disabled="searching" @click="searchUserByPhone">
            <i class="far fa-search"></i>
            {{ searching ? "Searching..." : "Search" }}
          </button>
        </div>
      </div>

      <!-- ইউজার পাওয়া যায়নি: নতুন বানানো -->
      <div v-if="userNotFound" class="space-y-4 rounded-2xl border border-red-200 bg-red-50/50 p-4 md:p-6">
        <h3 class="text-center text-base font-extrabold text-red-600">Existing Data Not Found! Create New</h3>
        <div class="grid gap-4 md:grid-cols-2">
          <input v-model="newUserForm.name" type="text" class="ui-input" placeholder="Full Name" aria-label="Full Name" />
          <input :value="phone" type="text" class="ui-input" disabled aria-label="Phone" />
          <input v-model="newUserForm.email" type="email" class="ui-input" placeholder="Email" aria-label="Email" />
          <input v-model="newUserForm.designation" type="text" class="ui-input" placeholder="Designation" aria-label="Designation" />
          <div class="md:col-span-2">
            <InstituteInput v-model="newUserForm.institute_id" />
          </div>
        </div>
        <div class="flex justify-center">
          <button type="button" class="ui-btn-primary" :disabled="loading" @click="createNewUser">
            {{ loading ? "Creating..." : "Create User" }}
          </button>
        </div>
      </div>

      <!-- ইউজার পাওয়া গেছে: এডিট করা যাবে -->
      <div v-if="foundUser" class="space-y-4 rounded-2xl border border-green-200 bg-green-50/50 p-4 md:p-6">
        <h3 class="text-center text-base font-extrabold text-green-700">Existing Data Found</h3>
        <div class="grid gap-4 md:grid-cols-2">
          <input v-model="editableUser.name" type="text" class="ui-input" placeholder="Name" aria-label="Name" />
          <input v-model="editableUser.email" type="email" class="ui-input" placeholder="Email" aria-label="Email" />
          <input v-model="editableUser.designation" type="text" class="ui-input" placeholder="Designation" aria-label="Designation" />
          <InstituteInput v-model="editableUser.institute_id" />
        </div>
        <div class="flex justify-center">
          <button type="button" class="ui-btn-primary" :disabled="loading" @click="updateUser">
            {{ loading ? "Updating..." : "Update User Info" }}
          </button>
        </div>
      </div>

      <MemberForm
        :form="form"
        :userForm="{}"
        :loading="loading"
        :formError="formError"
        @submit="submitForm"
        @addEducation="addEducation"
        @removeEducation="removeEducation"
      />
    </div>
  </div>
</template>
