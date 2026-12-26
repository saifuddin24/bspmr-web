<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const siteContentStore = useSiteContentStore();
const { $swal } = useNuxtApp();

const form = reactive<Record<string, any>>({
  company_name: "",
  company_address: "",
  registered_address: "",
  phone_number: "",
  alt_phone: "",
  email: "",
  fb_link: "",
  yt_link: "",
  about: "",
  management_details: "",
  terms_conditions: "",
  privacy_policy: "",
  return_refund_policy:
    "Refunds will be processed within 7 to 10 working days after approval.",
  delivery_time: "Inside Dhaka: 5 days\nOutside Dhaka: 10 days",
});

const fields = [
  { key: "terms_conditions", label: "Terms and Conditions" },
  { key: "privacy_policy", label: "Privacy Policy" },
  { key: "return_refund_policy", label: "Return and Refund Policy" },
];

const { data } = await useAsyncData("site-content-admin", () =>
  siteContentStore.fetchAdminContent(),
);

if (data.value) {
  Object.assign(form, Object.fromEntries(
    Object.entries(form).map(([key, fallback]) => [
      key,
      data.value?.[key] ?? fallback,
    ]),
  ));
}

const saving = ref(false);

const handleSubmit = async () => {
  saving.value = true;
  try {
    await siteContentStore.updateContent({
      terms_conditions: form.terms_conditions,
      privacy_policy: form.privacy_policy,
      return_refund_policy: form.return_refund_policy,
    });
    toast.success("Site content updated successfully");
  } catch {
    $swal.fire("Error", "Failed to update site content.", "error");
  } finally {
    saving.value = false;
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Site Content"
      subtitle="Terms, privacy and refund policy shown across the website."
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Settings', to: '/settings' }, { label: 'Site Content' }]"
    >
      <BackButton />
    </UiPanelHead>

    <form class="ui-card space-y-6 p-5 md:p-8" @submit.prevent="handleSubmit">
      <div v-for="field in fields" :key="field.key">
        <span class="ui-label">{{ field.label }}</span>
        <TextEditor v-model="form[field.key]" />
      </div>

      <div class="flex justify-end border-t border-ink-100 pt-5">
        <button type="submit" class="ui-btn-primary" :disabled="saving">
          {{ saving ? "Saving..." : "Save Changes" }}
        </button>
      </div>
    </form>
  </div>
</template>
