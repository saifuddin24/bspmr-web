<script setup lang="ts">
// ডেটা আগের home/About.vue-র মতোই
const siteContentStore = useSiteContentStore();
const { data: siteContent } = await useAsyncData("about-site-content", () =>
  siteContentStore.fetchSiteContent(),
);

const aboutUs = computed(() => siteContent.value?.about || "");
const managementDetails = computed(
  () => siteContent.value?.management_details || "",
);

const significance = [
  "Enhancing awareness of PM&R among healthcare providers, policymakers, and the public.",
  "Advocating for accessible and equitable rehabilitation services.",
  "Contributing to government policies for persons with disabilities.",
  "Catalyzing national and international collaborations to expand opportunities for members, including training, scholarships, and research.",
  "Liaising with the government and other agencies.",
];
const objectives = [
  "Upholding the highest standards of PM&R practice.",
  "Facilitating continuous professional development.",
  "Encouraging clinical research and innovation.",
  "Fostering national and international collaboration.",
  "Raising public awareness about disability prevention and comprehensive rehabilitation care.",
];
const activities = [
  "Organizing scientific conferences, seminars, and workshops.",
  "Publishing guidelines, journals, and newsletters.",
  "Providing training and capacity-building initiatives.",
  "Advocating for the rights of persons with disabilities.",
  "Supporting research and academic activities.",
  "Conducting community-based rehabilitation awareness programs.",
];
</script>

<template>
  <section class="bg-white py-20">
    <div class="wrap">
      <HomeSectionHead center eyebrow="Who we are" title="About BSPMR" />

      <div class="mx-auto max-w-4xl">
        <!-- CMS কন্টেন্ট থাকলে -->
        <div v-if="aboutUs" class="rounded-3xl border border-ink-100 bg-ink-50 p-6 md:p-10">
          <div class="rich-content whitespace-pre-line leading-relaxed text-ink-700" v-html="aboutUs"></div>
          <div v-if="managementDetails" class="mt-8 border-t border-ink-100 pt-8">
            <h3 class="mb-3 text-xl font-bold text-ink-950">Company and Management Details</h3>
            <div class="rich-content whitespace-pre-line leading-relaxed text-ink-700" v-html="managementDetails"></div>
          </div>
        </div>

        <!-- ডিফল্ট কন্টেন্ট -->
        <template v-else>
          <div class="rounded-3xl border border-ink-100 bg-ink-50 p-6 text-lg leading-relaxed text-ink-700 md:p-10">
            <p>
              Established in <strong class="text-ink-950">1995</strong>, the
              <strong class="text-ink-950">Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR)</strong>
              is the leading professional organization dedicated to advancing
              <strong class="text-ink-950">Physical Medicine and Rehabilitation (PM&amp;R)</strong> in Bangladesh. As the
              primary body of PMR physicians, BSPMR is committed to promoting comprehensive, evidence-based, and
              patient-centered rehabilitation care.
            </p>
            <p class="mt-5">
              BSPMR unites specialists, academicians, researchers, and allied health professionals to enhance the
              quality of life for individuals with impairments, disabilities, and functional limitations. The society
              provides PMR-related medical education through various programs, including
              <span class="font-semibold text-brand-700">CMEs, workshops, fellowships, and national conferences.</span>
            </p>
            <p class="mt-5">
              BSPMR serves as a dynamic platform for knowledge sharing, professional development, advocacy, and
              collaborative research in rehabilitation medicine. It plays a crucial role in:
            </p>
            <ul class="mt-4 space-y-3 text-base">
              <li v-for="s in significance" :key="s" class="flex gap-3">
                <i class="far fa-check-circle mt-1 text-brand-600"></i>
                <span>{{ s }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-6 grid gap-6 md:grid-cols-2">
            <div class="rounded-3xl border border-ink-100 bg-ink-50 p-6 md:p-8">
              <h3 class="text-xl font-bold text-ink-950">Key Objectives</h3>
              <ul class="mt-4 space-y-3 text-sm leading-relaxed text-ink-700">
                <li v-for="o in objectives" :key="o" class="flex gap-3">
                  <i class="far fa-bullseye-arrow mt-0.5 text-brand-600"></i>
                  <span>{{ o }}</span>
                </li>
              </ul>
            </div>
            <div class="rounded-3xl border border-ink-100 bg-ink-50 p-6 md:p-8">
              <h3 class="text-xl font-bold text-ink-950">Core Activities</h3>
              <ul class="mt-4 space-y-3 text-sm leading-relaxed text-ink-700">
                <li v-for="a in activities" :key="a" class="flex gap-3">
                  <i class="far fa-check mt-0.5 text-brand-600"></i>
                  <span>{{ a }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="mt-6 rounded-3xl bg-ink-950 p-6 text-center text-white md:p-10">
            <p class="text-lg leading-relaxed text-ink-100">
              BSPMR is committed to building a healthier, more inclusive, and empowered society where individuals
              with physical challenges receive the care, respect, and opportunities they deserve.
            </p>
            <p class="mt-3 font-semibold text-brand-300">
              Join us in our mission to advance rehabilitation medicine in Bangladesh.
            </p>
          </div>
        </template>

        <div class="mt-8 flex justify-center">
          <NuxtLink
            to="/join"
            class="inline-flex items-center gap-2 rounded-full bg-ink-950 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
          >
            <i class="far fa-sign-in text-xs"></i> Login
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rich-content :deep(p) {
  margin-bottom: 1rem;
}
.rich-content :deep(h3) {
  margin-top: 2rem;
  margin-bottom: 0.75rem;
  color: #0f1630;
  font-size: 1.25rem;
  font-weight: 700;
}
.rich-content :deep(ul) {
  list-style: disc;
  margin-bottom: 1rem;
  padding-left: 1.5rem;
}
.rich-content :deep(li) {
  margin-bottom: 0.5rem;
}
</style>
