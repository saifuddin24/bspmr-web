<script setup lang="ts">
// লজিক আগের home/Cta.vue-র মতোই (login থাকলে /my-membership, না হলে AuthModal)
const router = useRouter();
const { isAuthenticated, verify } = useAuthState();
const isAuthModalOpen = ref(false);
onMounted(verify);

const applyMembership = () => {
  if (isAuthenticated.value) {
    router.push("/my-membership");
  } else {
    isAuthModalOpen.value = true;
  }
};

const benefits = [
  { icon: "fa-chalkboard-teacher", text: "Exclusive access to seminars & workshops" },
  { icon: "fa-award", text: "Recognition & certificate from BSPMR" },
  { icon: "fa-pen-nib", text: "Publish articles in our official portal" },
  { icon: "fa-network-wired", text: "Join our nationwide professional network" },
  { icon: "fa-users", text: "Participate in national conferences" },
];
</script>

<template>
  <div class="grid items-center gap-10 lg:grid-cols-12">
    <div class="lg:col-span-7">
      <p class="text-lg leading-relaxed text-ink-700">
        Join the Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR) today and connect with a
        dynamic community of medical professionals dedicated to advancing rehabilitation science across the nation.
      </p>

      <ul class="mt-8 grid gap-4 sm:grid-cols-2">
        <li
          v-for="b in benefits"
          :key="b.text"
          class="ui-card flex items-start gap-3 p-5"
        >
          <span class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <i :class="['far', b.icon]"></i>
          </span>
          <span class="text-sm font-medium leading-snug text-ink-800">{{ b.text }}</span>
        </li>
      </ul>

      <button type="button" class="ui-btn-primary mt-8 px-7 py-3.5" @click="applyMembership">
        Apply for Membership
        <i class="far fa-arrow-right text-xs"></i>
      </button>
    </div>

    <div class="flex justify-center py-8 lg:col-span-5 lg:py-0">
      <div class="relative">
        <div class="absolute inset-0 -m-6 rounded-full border border-ink-100"></div>
        <div class="absolute inset-0 -m-12 rounded-full border border-ink-100/60"></div>
        <img
          src="/logo.png"
          alt="Join BSPMR"
          class="relative size-56 rounded-full shadow-2xl ring-8 ring-white md:size-72"
        />
      </div>
    </div>

    <AuthModal :isOpen="isAuthModalOpen" target="/my-membership" @close="isAuthModalOpen = false" />
  </div>
</template>
