<script setup lang="ts">
// লজিক আগের publications/[id].vue-র মতোই (fetch, my-order চেক, free/approved/pending/rejected অবস্থা,
// payment লিংক); শুধু টেমপ্লেট নতুন। লগইন চেক এখন useAuthState() দিয়ে (পুরনো token থেকে 403-redirect এড়াতে)।
definePageMeta({ layout: "home" });

const route = useRoute();
const publicationStore = usePublicationStore();
const { isAuthenticated, verify } = useAuthState();

const publication = ref<any>(null);
const myOrder = ref<any>(null);
// প্রথম fetch শেষ হওয়ার আগে "not available" ঝলক না দেখানোর জন্য
const loaded = ref(false);

onMounted(async () => {
  await publicationStore.fetchActivePublication(Number(route.params.id));
  publication.value = publicationStore.publication;
  loaded.value = true;

  // ✅ শুধু লগইন থাকলে কল হবে
  await verify();
  if (isAuthenticated.value && publication.value) {
    myOrder.value = await publicationStore.checkMyOrder(publication.value.id);
  }
});
</script>

<template>
  <UiPageHero
    eyebrow="Publications"
    title="Publication Details"
    :crumbs="[{ label: 'Publications', to: '/publications' }, { label: 'Details' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <LoaderCommon v-if="publicationStore.loading || !loaded" />

      <article v-else-if="publication" class="ui-card mx-auto max-w-5xl p-6 md:p-10">
        <div class="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <!-- Thumbnail -->
          <div class="mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-xl border border-ink-100 bg-ink-50 lg:max-w-none">
            <img
              v-if="publication.thumbnail"
              :src="publication.thumbnail"
              :alt="publication.title"
              class="size-full object-cover"
            />
            <div v-else class="flex size-full flex-col items-center justify-center gap-2 text-ink-300">
              <i class="far fa-book text-5xl"></i>
              <span class="text-sm font-semibold text-ink-400">No Thumbnail</span>
            </div>
          </div>

          <div class="min-w-0">
            <!-- Title + Price -->
            <div class="flex flex-wrap items-start justify-between gap-3">
              <h2 class="min-w-0 text-2xl font-bold text-ink-900 md:text-3xl">{{ publication.title }}</h2>
              <span
                class="rounded-full px-4 py-1.5 text-base font-bold"
                :class="publication.price > 0 ? 'bg-brand-50 text-brand-700' : 'bg-green-100 text-green-700'"
              >
                {{ publication.price > 0 ? `৳ ${publication.price}` : "Free" }}
              </span>
            </div>

            <!-- Description -->
            <div class="prose-bspmr mt-4" v-html="publication.description"></div>
          </div>
        </div>

        <!-- Content -->
        <div class="mt-10 border-t border-ink-100 pt-8">
          <!-- যদি ফ্রি হয় বা order approved -->
          <PublicationFiles
            v-if="publication.price == 0 || myOrder?.status === 'approved'"
            :files="publication.contents"
          />

          <!-- যদি Paid Publication হয় -->
          <template v-else>
            <!-- যদি payment approved থাকে -->
            <PublicationFiles v-if="publication.my_order?.status === 'approved'" :files="publication.contents" />

            <!-- যদি payment না হয় বা pending থাকে -->
            <div
              v-else
              class="flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between"
              :class="
                myOrder?.status === 'pending'
                  ? 'border-green-200 bg-green-50'
                  : myOrder?.status === 'rejected'
                    ? 'border-red-200 bg-red-50'
                    : 'border-amber-200 bg-amber-50'
              "
            >
              <div v-if="myOrder?.status === 'pending'" class="font-medium text-green-700">
                Your payment is <b>pending</b>. Please wait for admin approval.
              </div>

              <div v-else-if="myOrder?.status === 'rejected'" class="font-medium text-red-700">
                Your payment was <b>rejected</b>. Please resubmit payment.
              </div>

              <div v-else class="font-medium text-amber-700">Please pay first to access this content.</div>

              <NuxtLink :to="`/settings/publications/${publication.id}/payment`" class="ui-btn-primary shrink-0">
                {{ myOrder?.status === "pending" ? "Edit Payment" : "Pay now" }}
              </NuxtLink>
            </div>
          </template>
        </div>
      </article>

      <UiEmpty v-else icon="fa-book" message="Publication is not available" />
    </div>
  </section>
</template>
