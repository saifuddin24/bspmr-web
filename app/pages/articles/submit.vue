<script setup lang="ts">
// লজিক আগের articles/submit.vue-র মতোই (লগইন থাকলে /my-articles/add, না থাকলে AuthModal)।
// আগে শুধু token-এর উপস্থিতি দেখা হতো; এখন useAuthState() দিয়ে সার্ভার-যাচাই (AGENTS.md)।
definePageMeta({ layout: "home" });

const { isAuthenticated, verify } = useAuthState();
const isAuthModalOpen = ref(false);
onMounted(verify);

const handleArticleSubmission = () => {
  if (isAuthenticated.value) {
    navigateTo("/my-articles/add");
  } else {
    isAuthModalOpen.value = true;
  }
};
</script>

<template>
  <UiPageHero
    eyebrow="Call for abstracts"
    title="Submit Article / Abstract"
    subtitle="Share your insights and contribute to our platform by submitting your article / abstract."
    :crumbs="[{ label: 'Articles', to: '/articles/published' }, { label: 'Submit' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <div class="ui-card mx-auto max-w-4xl p-6 md:p-10">
        <h2 class="text-2xl font-extrabold leading-snug text-ink-950 md:text-3xl">
          Call for Abstracts: 12th National Conference of Physical Medicine and Rehabilitation
        </h2>
        <p class="mt-4 leading-relaxed text-ink-700">
          The Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR) invites abstract submissions for the
          12th National Conference of Physical Medicine and Rehabilitation, to be held from 19–21 September 2025. This
          conference will bring together experts, researchers, and practitioners to share innovative ideas and
          advancements in the field of physical medicine and rehabilitation.
        </p>

        <h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold text-ink-950">
          <i class="far fa-clipboard-list text-brand-600"></i>
          Article / Abstract Submission Guidelines
        </h3>
        <ul class="list-disc space-y-3 pl-6 text-ink-700 marker:text-brand-500">
          <li>Abstract Word Limit: 300 words (excluding title, authors, and affiliations).</li>
          <li>
            Content: Abstracts should include background, objectives, methods, results, and conclusions. Clearly state
            the relevance to physical medicine and rehabilitation.
          </li>
          <li>
            Format: Submit as a Microsoft Word document (.doc or .docx). Use Times New Roman, 12-point font,
            single-spaced, with 1-inch margins.
          </li>
          <li>
            Authorship: Include names, affiliations, and contact details of all authors. Indicate the presenting
            author.
          </li>
          <li>
            Categories: Submissions are welcome in areas such as neurorehabilitation, musculoskeletal rehabilitation,
            pain management, pediatric rehabilitation, and emerging technologies.
          </li>
        </ul>

        <h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold text-ink-950">
          <i class="far fa-paper-plane text-brand-600"></i>
          Submission Process:
        </h3>
        <ul class="list-disc space-y-3 pl-6 text-ink-700 marker:text-brand-500">
          <li>
            Submit the abstract through the website
            <button
              type="button"
              class="cursor-pointer font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
              @click="handleArticleSubmission"
            >
              bspmr.org
            </button>
            or by email at
            <a
              href="mailto:bspmrcon@gmail.com"
              class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
              >bspmrcon@gmail.com</a
            >
            with the subject line:
            <strong class="text-ink-900">“Abstract Submission – 12th BSPMR Conference”</strong>.
          </li>
          <li>Each author may submit up to two abstracts as the presenting author.</li>
          <li>
            Submissions will undergo peer review, and acceptance notifications will be sent by 15 August 2025.
          </li>
        </ul>

        <h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold text-ink-950">
          <i class="far fa-calendar-alt text-brand-600"></i>
          Key Dates:
        </h3>
        <ul class="grid gap-3 sm:grid-cols-3">
          <li class="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-700">
            <b class="block text-ink-900">Submission Opens</b>
            25 June 2025
          </li>
          <li class="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-700">
            <b class="block text-ink-900">Submission Deadline</b>
            31 July 2025 (11:59 PM BST)
          </li>
          <li class="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-700">
            <b class="block text-ink-900">Notification of Acceptance</b>
            15 August 2025
          </li>
        </ul>

        <div class="mt-8 rounded-xl border-l-4 border-brand-500 bg-brand-50 p-4">
          <p class="font-medium text-ink-900">
            We encourage original research, case studies, and innovative projects that advance the field. Join us in
            shaping the future of physical medicine and rehabilitation in Bangladesh and beyond!
          </p>
        </div>

        <div class="mt-8 flex justify-center">
          <button type="button" class="ui-btn-primary px-7 py-3" @click="handleArticleSubmission">
            Submit Article
          </button>
        </div>
      </div>
    </div>
  </section>

  <AuthModal :isOpen="isAuthModalOpen" target="/my-articles/add" @close="isAuthModalOpen = false" />
</template>
