<script setup>
// লগইন/রেজিস্টার পেজ: লজিক (sanitizeNextPath, redirect) আগের join.vue-র হুবহু; শুধু শেল নতুন
definePageMeta({ layout: "home" });

const data = ref({
  step: 1,
  phone: "",
});

const isAuthenticated = useState("isAuthenticated", () => false);
const route = useRoute();

const sanitizeNextPath = (value) => {
  const routePath = decodeURIComponent(value || "").toLowerCase();

  if (typeof routePath !== "string") return "/dashboard";
  if (!routePath.startsWith("/") || routePath.startsWith("//")) return "/dashboard";
  return routePath;
};

const redirectTarget = computed(() => sanitizeNextPath(route.query.next));

onMounted(() => {
  if (isAuthenticated.value) {
    navigateTo(redirectTarget.value);
  }
});
</script>

<template>
  <section class="flex min-h-[70vh] items-center justify-center bg-ink-50 px-4 py-16">
    <div class="w-full max-w-md rounded-3xl border border-ink-100 bg-white p-6 shadow-xl shadow-ink-900/5 sm:p-10">
      <AuthStep1 v-if="data.step === 1" v-model="data" :target="redirectTarget" />
      <AuthStep2 v-if="data.step === 2" v-model="data" :target="redirectTarget" />
      <AuthStep3 v-if="data.step === 3" v-model="data" :target="redirectTarget" />
      <AuthStep4 v-if="data.step === 4" v-model="data" :target="redirectTarget" />
    </div>
  </section>
</template>
