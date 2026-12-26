<script setup lang="ts">
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const { data } = await useAsyncData("users", async () => {
  const result = await userStore.fetchUsers();
  return result ?? [];
});

const search = ref<string>(route.query.search?.toString() || "");
const role = ref<string>(route.query.status?.toString() || "");

const onSearchInput = async (val: string) => {
  const query = { ...route.query, search: val || undefined };
  router.replace({ path: route.path, query });

  await userStore.fetchUsers({
    search: search.value,
    role: role.value,
  });
};

const onRoleChange = async () => {
  const query = { ...route.query, role: role.value || undefined };
  router.replace({ path: route.path, query });
  await userStore.fetchUsers({
    search: search.value,
    role: role.value,
  });
};

const { users, loading } = storeToRefs(userStore);

if (Array.isArray(data)) {
  userStore.users = data;
}

const fileInputs = ref<Record<number, HTMLInputElement | null>>({});
const selectedFiles = ref<Record<number, File | null>>({});
const showUploadButton = ref<Record<number, boolean>>({});

const triggerFileInput = (userId: number) => {
  const input = fileInputs.value[userId];
  if (input) {
    input.click();
  }
};

const handlePhotoChange = (event: Event, userId: number) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;

  selectedFiles.value[userId] = file;
  showUploadButton.value[userId] = true;
};

const handleUpload = async (userId: number) => {
  const file = selectedFiles.value[userId];
  if (!file) return;

  try {
    await userStore.uploadUserPhoto(userId, file);
    window.location.reload(); // Full page reload
  } catch (err) {
    alert("Failed to upload photo");
  }
};

const { $swal } = useNuxtApp();

const handleDelete = async (userId: number) => {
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
      await userStore.deleteUser(userId);
      await userStore.fetchUsers({
        search: search.value,
        role: role.value,
      });
      $swal.fire("Deleted!", "User has been deleted.", "success");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      $swal.fire("Error", "Failed to delete user.", "error");
    }
  }
};

const roleTone = (r?: string) =>
  r === "Super Admin"
    ? "bg-brand-50 text-brand-700"
    : r === "Admin"
      ? "bg-amber-50 text-amber-700"
      : "bg-ink-100 text-ink-700";
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="User List"
      subtitle="All user accounts and their roles."
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Settings', to: '/settings' }, { label: 'User List' }]"
    >
      <BackButton />
      <NuxtLink to="/settings/user-list/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add User
      </NuxtLink>
    </UiPanelHead>

    <!-- Search + role filter -->
    <div class="ui-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
      <UiSearch
        v-model="search"
        :min-length="3"
        placeholder="Search by name, phone"
        class="min-w-0 flex-1"
        @search="onSearchInput"
      />
      <select v-model="role" aria-label="Filter by role" class="ui-input sm:w-52" @change="onRoleChange">
        <option value="">All Role</option>
        <option value="Super Admin">Super Admin</option>
        <option value="Admin">Admin</option>
        <option value="User">User</option>
      </select>
    </div>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!users.length" icon="fa-users" message="No users found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Photo</th>
              <th class="px-4 py-3">Name</th>
              <th class="px-4 py-3">Phone</th>
              <th class="px-4 py-3">Role</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(user, index) in users"
              :key="user.id"
              class="border-t border-ink-100 align-middle hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3">
                <div class="flex items-center gap-2">
                  <div class="relative inline-block">
                    <img
                      v-if="user.photo"
                      :src="user.photo"
                      alt="User Photo"
                      class="size-10 cursor-pointer rounded-full border border-ink-100 object-cover"
                      @click="() => triggerFileInput(user.id)"
                    />
                    <div
                      v-else
                      role="button"
                      tabindex="0"
                      aria-label="Upload photo"
                      class="flex size-10 cursor-pointer items-center justify-center rounded-full bg-ink-100 text-ink-500"
                      @click="() => triggerFileInput(user.id)"
                      @keydown.enter.prevent="() => triggerFileInput(user.id)"
                    >
                      <i class="far fa-user"></i>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      class="hidden"
                      :ref="(el) => (fileInputs[user.id] = el as HTMLInputElement | null)"
                      @change="(e) => handlePhotoChange(e, user.id)"
                    />
                  </div>
                  <button
                    v-if="showUploadButton[user.id]"
                    type="button"
                    class="ui-btn-primary px-3 py-1 text-xs"
                    @click="() => handleUpload(user.id)"
                  >
                    Upload
                  </button>
                </div>
              </td>
              <td class="px-4 py-3 font-semibold text-ink-900">{{ user.name }}</td>
              <td class="whitespace-nowrap px-4 py-3">{{ user.phone }}</td>
              <td class="px-4 py-3">
                <span :class="['inline-block rounded-full px-2.5 py-1 text-xs font-bold', roleTone(user.role)]">
                  {{ user.role || "N/A" }}
                </span>
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-center gap-2">
                  <AdminContentIconBtn :to="`/settings/user-list/${user.id}`" icon="fa-edit" label="Edit" />
                  <AdminContentIconBtn icon="fa-trash" label="Delete" danger @click="() => handleDelete(user.id)" />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল: কার্ড -->
      <div class="space-y-3 md:hidden">
        <div v-for="user in users" :key="user.id" class="ui-card space-y-3 p-4">
          <div class="flex items-center gap-3">
            <div class="relative shrink-0">
              <img
                v-if="user.photo"
                :src="user.photo"
                alt="User Photo"
                class="size-12 cursor-pointer rounded-full border border-ink-100 object-cover"
                @click="() => triggerFileInput(user.id)"
              />
              <div
                v-else
                role="button"
                tabindex="0"
                aria-label="Upload photo"
                class="flex size-12 cursor-pointer items-center justify-center rounded-full bg-ink-100 text-ink-500"
                @click="() => triggerFileInput(user.id)"
                @keydown.enter.prevent="() => triggerFileInput(user.id)"
              >
                <i class="far fa-user"></i>
              </div>
            </div>
            <div class="min-w-0 flex-1">
              <p class="truncate font-bold text-ink-900">{{ user.name }}</p>
              <p class="text-sm text-ink-600">{{ user.phone }}</p>
            </div>
            <span :class="['shrink-0 rounded-full px-2.5 py-1 text-xs font-bold', roleTone(user.role)]">
              {{ user.role || "N/A" }}
            </span>
          </div>
          <div class="flex items-center gap-2 border-t border-ink-100 pt-3">
            <button
              v-if="showUploadButton[user.id]"
              type="button"
              class="ui-btn-primary px-4 py-2 text-xs"
              @click="() => handleUpload(user.id)"
            >
              Upload photo
            </button>
            <div class="ml-auto flex gap-2">
              <AdminContentIconBtn :to="`/settings/user-list/${user.id}`" icon="fa-edit" label="Edit" />
              <AdminContentIconBtn icon="fa-trash" label="Delete" danger @click="() => handleDelete(user.id)" />
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
