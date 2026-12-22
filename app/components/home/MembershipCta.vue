<script setup lang="ts">
// লজিক আগের home/Cta.vue-র মতোই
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
  <section class="py-20">
    <div class="wrap">
    <div class="relative overflow-hidden rounded-3xl bg-ink-900 px-6 py-12 text-white md:px-12 md:py-16">
    <div class="absolute -right-24 -top-24 size-96 rounded-full bg-brand-600/25 blur-3xl"></div>
    <div class="absolute -bottom-32 -left-20 size-96 rounded-full bg-ink-500/25 blur-3xl"></div>

    <div class="relative grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <HomeSectionHead
          dark
          eyebrow="Membership"
          title="Become a BSPMR Member"
          subtitle="Join the Bangladesh Society of Physical Medicine and Rehabilitation today and connect with a dynamic community of medical professionals dedicated to advancing rehabilitation science across the nation."
          class="!mb-8"
        />
        <ul class="grid gap-3 sm:grid-cols-2">
          <li
            v-for="b in benefits"
            :key="b.text"
            class="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-600/90 text-sm">
              <i :class="['far', b.icon]"></i>
            </span>
            <span class="text-sm leading-snug text-ink-100">{{ b.text }}</span>
          </li>
        </ul>
        <button
          type="button"
          class="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition-colors hover:bg-brand-700"
          @click="applyMembership"
        >
          Apply for Membership
          <i class="far fa-arrow-right text-xs"></i>
        </button>
      </div>

      <div class="hidden lg:col-span-5 lg:flex lg:justify-center">
        <div class="relative">
          <div class="absolute inset-0 -m-6 rounded-full border border-white/10"></div>
          <div class="absolute inset-0 -m-12 rounded-full border border-white/5"></div>
          <img
            src="/logo.png"
            alt="Join BSPMR"
            class="relative size-72 rounded-full shadow-2xl ring-8 ring-white/10"
          />
        </div>
      </div>
    </div>

    </div>
    </div>

    <AuthModal
      :isOpen="isAuthModalOpen"
      target="/my-membership"
      @close="isAuthModalOpen = false"
    />
  </section>
</template>
