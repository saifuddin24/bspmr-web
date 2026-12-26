<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const route = useRoute();
const { api, base, errorMessage } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const id = computed(() => route.params.id as string);
const conference = ref<any>(null);
const stats = ref<any>(null);
// Shared with the layout sidebar (name + published badge).
const current = useState<any>("conference-admin-current", () => null);

async function reload() {
  try {
    const { data } = await api.get(`${base}/conferences/${id.value}`);
    conference.value = data.conference;
    stats.value = data.stats;
    current.value = data.conference;
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}
onMounted(reload);
watch(id, () => {
  conference.value = null;
  current.value = null;
  reload();
});
onBeforeUnmount(() => (current.value = null));

provide("conference", conference);
provide("conferenceStats", stats);
provide("reloadConference", reload);
</script>

<template>
  <!-- শিরোনাম/crumbs প্রতিটি চাইল্ড পেজ নিজের ConfAdminHead-এ দেখায় -->
  <div>
    <div v-if="!conference" class="mx-auto w-full max-w-6xl"><LoaderCommon /></div>
    <NuxtPage v-else />
  </div>
</template>
