<script setup lang="ts">
// লজিক আগের my-profile/index.vue-র মতোই; শুধু ডিজাইন নতুন
const authStore = useAuthStore();

definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const { data: user, pending: loading } = await useAsyncData(
  "user",
  async () => {
    if (!authStore.user) {
      await authStore.fetchUser();
    }
    return authStore.user;
  }
);

const photoFile = ref<File | null>(null);
const photoPreview = ref<string | null>(null);
const uploading = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);

const triggerFileSelect = () => {
  fileInput.value?.click();
};

const handlePhotoChange = (event: Event) => {
  const file = (event.target as HTMLInputElement)?.files?.[0];
  if (file) {
    photoFile.value = file;
    const reader = new FileReader();
    reader.onload = () => {
      photoPreview.value = reader.result as string;
    };
    reader.readAsDataURL(file);
  }
};

const uploadPhoto = async () => {
  if (!photoFile.value) {
    triggerFileSelect();
    return;
  }

  try {
    uploading.value = true;
    await authStore.uploadPhoto(photoFile.value);

    toast.success("Photo uploaded successfully!");
    photoFile.value = null;
    photoPreview.value = null;

    setTimeout(() => {
      window.location.reload();
    }, 500);
  } catch (err: any) {
    toast.error(err.message || "Photo upload failed");
  } finally {
    uploading.value = false;
  }
};

const fields = computed(() => [
  { label: "Name", value: user.value?.name, icon: "fa-user" },
  { label: "Phone", value: user.value?.phone, icon: "fa-phone" },
  { label: "Email", value: user.value?.email || "N/A", icon: "fa-envelope" },
  { label: "Designation", value: user.value?.designation || "N/A", icon: "fa-briefcase" },
  { label: "Institute", value: user.value?.institute?.name || "N/A", icon: "fa-hospital" },
]);
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="My Profile"
      subtitle="Your personal information and account settings"
      :crumbs="[{ label: 'Dashboard', to: '/dashboard' }, { label: 'My Profile' }]"
    >
      <NuxtLink to="/my-profile/update" class="ui-btn-primary">
        <i class="far fa-edit"></i> Edit
      </NuxtLink>
      <NuxtLink to="/my-profile/change-password" class="ui-btn-outline">
        <i class="far fa-lock"></i> Change Password
      </NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="loading" />

    <div v-else-if="user" class="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <!-- ছবি -->
      <section class="ui-card flex flex-col items-center gap-4 p-5 md:p-8">
        <div class="relative">
          <!-- ছবি না থাকলে খালি জায়গার বদলে প্লেসহোল্ডার (LightboxImage src ফাঁকা হলে কিছু আঁকে না) -->
          <div
            v-if="!photoPreview && !user.photo"
            class="flex size-40 items-center justify-center rounded-2xl bg-ink-50 text-5xl text-ink-300 ring-1 ring-ink-200"
          >
            <i class="far fa-user"></i>
          </div>
          <LightboxImage
            :src="photoPreview || user.photo || ''"
            alt="Profile Picture"
            :caption="user?.name || ''"
            thumb-class="size-40 rounded-2xl object-cover ring-1 ring-ink-200 transition hover:ring-brand-500"
          />

          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            class="hidden"
            @change="handlePhotoChange"
          />
        </div>

        <p class="text-center text-lg font-extrabold text-ink-900">{{ user.name }}</p>

        <button
          type="button"
          :class="photoFile ? 'ui-btn-primary' : 'ui-btn-outline'"
          @click="uploadPhoto"
          :disabled="uploading"
        >
          <i class="far fa-camera"></i>
          {{
            photoFile
              ? uploading
                ? "Uploading..."
                : "Upload Photo"
              : "Change Photo"
          }}
        </button>
      </section>

      <!-- User Info -->
      <section class="ui-card p-5 md:p-8">
        <h2 class="text-lg font-extrabold text-ink-900">Personal information</h2>
        <dl class="mt-4 grid gap-4 sm:grid-cols-2">
          <div
            v-for="f in fields"
            :key="f.label"
            class="flex items-start gap-3 rounded-xl border border-ink-100 bg-ink-50 p-4"
          >
            <span
              class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"
            >
              <i :class="['far', f.icon]"></i>
            </span>
            <div class="min-w-0">
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">{{ f.label }}</dt>
              <dd class="mt-0.5 break-words text-base font-semibold text-ink-900">{{ f.value }}</dd>
            </div>
          </div>
        </dl>
      </section>
    </div>

    <p v-else class="text-center text-sm text-ink-600">Loading profile...</p>
  </div>
</template>
