<script setup lang="ts">
// লজিক আগের ec-committee/index.vue-র মতোই: onMounted-এ fetchEcCommitteeMembers
const ecCommitteeStore = useEcCommitteeStore();

onMounted(async () => {
  await ecCommitteeStore.fetchEcCommitteeMembers();
});
</script>

<template>
  <div>
    <LoaderCommon v-if="ecCommitteeStore.loading" />

    <UiEmpty
      v-else-if="ecCommitteeStore.committeeList?.length === 0"
      icon="fa-users"
      message="No ec committee found."
    />

    <div v-else class="space-y-6">
      <article
        v-for="committee in ecCommitteeStore.committeeList"
        :key="committee.id"
        class="ui-card overflow-hidden"
      >
        <header class="flex items-center gap-3 border-b border-ink-100 bg-ink-50 px-6 py-4">
          <span class="h-5 w-1 rounded-full bg-brand-600"></span>
          <h2 class="text-lg font-bold text-ink-950">{{ committee.post }}</h2>
        </header>

        <ul class="divide-y divide-ink-100">
          <li
            v-for="(member, index) in committee.member_list"
            :key="index"
            class="flex items-center justify-between gap-4 px-6 py-4"
          >
            <div class="min-w-0 space-y-0.5 text-sm">
              <p class="text-base font-bold text-ink-950">
                {{ member.prefix ? member.prefix + " " : "" }}{{ member.name }}
              </p>
              <p class="text-ink-600">{{ member.designation }}</p>
              <p v-if="member.institute" class="text-ink-500">{{ member.institute }}</p>
              <p v-if="member.email" class="flex items-center gap-1.5 pt-1">
                <i class="far fa-envelope text-brand-600"></i>
                <a :href="`mailto:${member.email}`" class="break-all font-semibold text-brand-700 hover:text-brand-800">
                  {{ member.email }}
                </a>
              </p>
            </div>

            <div class="h-24 w-20 shrink-0">
              <img
                v-if="member.photo"
                :src="member.photo"
                alt="Member Photo"
                class="size-full rounded-xl border border-ink-100 object-cover"
              />
              <div
                v-else
                class="flex size-full flex-col items-center justify-center gap-1 rounded-xl border border-ink-100 bg-ink-50 text-center text-xs text-ink-400"
              >
                <i class="far fa-user text-xl"></i>
                No Photo
              </div>
            </div>
          </li>
        </ul>
      </article>
    </div>
  </div>
</template>
