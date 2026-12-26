<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const conference = inject<Ref<any>>("conference")!;
const { api, base, errorMessage, fieldErrors, money } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const url = computed(() => `${base}/conferences/${conference.value.id}/categories`);
const categories = ref<any[]>([]);
const loading = ref(true);

async function load() {
  loading.value = true;
  try {
    categories.value = (await api.get(url.value)).data;
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  } finally {
    loading.value = false;
  }
}
onMounted(load);

const editing = ref<any>(null);
const errors = ref<Record<string, string[]>>({});
const saving = ref(false);

function openForm(category?: any) {
  errors.value = {};
  editing.value = category
    ? { ...category }
    : {
        name: "",
        description: "",
        currency: "BDT",
        regular_fee: null,
        early_bird_fee: null,
        requires_member_verification: false,
        required_member_type: null,
        is_active: true,
        sort_order: categories.value.length,
      };
}

async function save() {
  saving.value = true;
  errors.value = {};
  const payload = { ...editing.value, early_bird_fee: editing.value.early_bird_fee === "" ? null : editing.value.early_bird_fee };
  try {
    if (payload.id) await api.put(`${url.value}/${payload.id}`, payload);
    else await api.post(url.value, payload);
    editing.value = null;
    toast.success("Saved");
    await load();
  } catch (error) {
    errors.value = fieldErrors(error);
    if (!Object.keys(errors.value).length) $swal.fire("Error", errorMessage(error), "error");
  } finally {
    saving.value = false;
  }
}

async function remove(category: any) {
  const result = await $swal.fire({ title: `Delete "${category.name}"?`, icon: "warning", showCancelButton: true, confirmButtonText: "Delete" });
  if (!result.isConfirmed) return;
  try {
    await api.delete(`${url.value}/${category.id}`);
    await load();
  } catch (error) {
    $swal.fire("Could not delete", errorMessage(error), "error");
  }
}
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead title="Fees & categories" subtitle="Early-bird fee applies until the early-bird deadline set in Settings.">
      <button type="button" class="ui-btn-primary" @click="openForm()"><i class="far fa-plus"></i> Add category</button>
    </ConfAdminHead>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!categories.length" icon="fa-tags" message="No category yet." />

    <template v-else>
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">Category</th>
              <th class="px-4 py-3 text-right">Early-bird</th>
              <th class="px-4 py-3 text-right">Regular</th>
              <th class="px-4 py-3 text-center">Member check</th>
              <th class="px-4 py-3 text-center">Registrations</th>
              <th class="px-4 py-3 text-center">Active</th>
              <th class="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="cat in categories" :key="cat.id" class="border-t border-ink-100 hover:bg-ink-50">
              <td class="px-4 py-3">
                <p class="font-bold text-ink-900">{{ cat.name }}</p>
                <p class="text-xs text-ink-600">{{ cat.description }}</p>
              </td>
              <td class="px-4 py-3 text-right">{{ cat.early_bird_fee !== null ? money(cat.early_bird_fee, cat.currency) : "—" }}</td>
              <td class="px-4 py-3 text-right font-semibold text-ink-900">{{ money(cat.regular_fee, cat.currency) }}</td>
              <td class="px-4 py-3 text-center">{{ cat.requires_member_verification ? cat.required_member_type || "Any member" : "—" }}</td>
              <td class="px-4 py-3 text-center">{{ cat.registrations_count }}</td>
              <td class="px-4 py-3 text-center">
                <i class="far" :class="cat.is_active ? 'fa-check text-green-600' : 'fa-times text-ink-400'"></i>
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-end gap-1">
                  <button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-600 hover:bg-brand-50 hover:text-brand-700" aria-label="Edit" @click="openForm(cat)"><i class="far fa-edit"></i></button>
                  <button type="button" class="flex size-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50" aria-label="Delete" @click="remove(cat)"><i class="far fa-trash"></i></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="space-y-3 md:hidden">
        <div v-for="cat in categories" :key="cat.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="font-bold text-ink-900">{{ cat.name }}</p>
              <p v-if="cat.description" class="text-xs text-ink-600">{{ cat.description }}</p>
            </div>
            <span
              class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold"
              :class="cat.is_active ? 'bg-green-50 text-green-700' : 'bg-ink-100 text-ink-600'"
            >
              {{ cat.is_active ? "Active" : "Inactive" }}
            </span>
          </div>
          <dl class="grid grid-cols-2 gap-2 text-sm">
            <div><dt class="text-xs text-ink-500">Early-bird</dt><dd class="font-semibold">{{ cat.early_bird_fee !== null ? money(cat.early_bird_fee, cat.currency) : "—" }}</dd></div>
            <div><dt class="text-xs text-ink-500">Regular</dt><dd class="font-semibold">{{ money(cat.regular_fee, cat.currency) }}</dd></div>
            <div><dt class="text-xs text-ink-500">Member check</dt><dd class="font-semibold">{{ cat.requires_member_verification ? cat.required_member_type || "Any member" : "—" }}</dd></div>
            <div><dt class="text-xs text-ink-500">Registrations</dt><dd class="font-semibold">{{ cat.registrations_count }}</dd></div>
          </dl>
          <div class="flex gap-2">
            <button type="button" class="ui-btn-outline flex-1 !py-2" @click="openForm(cat)"><i class="far fa-edit"></i> Edit</button>
            <button type="button" class="ui-btn-outline !py-2 !text-red-600" aria-label="Delete" @click="remove(cat)"><i class="far fa-trash"></i></button>
          </div>
        </div>
      </div>
    </template>

    <OverlyModal v-if="editing">
      <form class="space-y-5 p-5 md:p-6" @submit.prevent="save">
        <h3 class="text-lg font-extrabold text-ink-900">{{ editing.id ? "Edit category" : "Add category" }}</h3>
        <div class="grid gap-4 md:grid-cols-2">
          <ConfAdminField label="Name" required :errors="errors.name" class="md:col-span-2">
            <input v-model="editing.name" class="ui-input" placeholder="BSPMR Member" />
          </ConfAdminField>
          <ConfAdminField label="Description" :errors="errors.description" class="md:col-span-2" hint="Optional short note">
            <input v-model="editing.description" class="ui-input" />
          </ConfAdminField>
          <ConfAdminField label="Currency" required :errors="errors.currency">
            <select v-model="editing.currency" class="ui-input">
              <option value="BDT">BDT (৳)</option>
              <option value="USD">USD ($)</option>
            </select>
          </ConfAdminField>
          <ConfAdminField label="Sort order" :errors="errors.sort_order">
            <input v-model.number="editing.sort_order" type="number" min="0" class="ui-input" />
          </ConfAdminField>
          <ConfAdminField label="Early-bird fee" :errors="errors.early_bird_fee" hint="Empty = no early-bird price">
            <input v-model="editing.early_bird_fee" type="number" min="0" step="0.01" class="ui-input" />
          </ConfAdminField>
          <ConfAdminField label="Regular fee" required :errors="errors.regular_fee">
            <input v-model="editing.regular_fee" type="number" min="0" step="0.01" class="ui-input" />
          </ConfAdminField>
        </div>
        <label class="flex items-center gap-2 text-sm font-semibold text-ink-900">
          <input v-model="editing.requires_member_verification" type="checkbox" class="size-4 accent-brand-600" />
          Verify BMDC number against active BSPMR members
        </label>
        <ConfAdminField v-if="editing.requires_member_verification" label="Required membership" :errors="errors.required_member_type">
          <select v-model="editing.required_member_type" class="ui-input md:!w-72">
            <option :value="null">Any active member</option>
            <option value="Life Member">Life Member only</option>
            <option value="General Member">General Member only</option>
          </select>
        </ConfAdminField>
        <label class="flex items-center gap-2 text-sm font-semibold text-ink-900">
          <input v-model="editing.is_active" type="checkbox" class="size-4 accent-brand-600" />
          Active (shown on the registration form)
        </label>
        <div class="flex justify-end gap-2 border-t border-ink-100 pt-4">
          <button type="button" class="ui-btn-outline" @click="editing = null">Cancel</button>
          <button type="submit" class="ui-btn-primary" :disabled="saving">Save</button>
        </div>
      </form>
    </OverlyModal>
  </div>
</template>
