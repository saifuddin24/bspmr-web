<script setup lang="ts">
// life / general দুই তালিকার লজিক আগের life-members/general-members পেজের মতোই:
// onMounted-এ fetch, নাম/পদবি/ইনস্টিটিউটে regex সার্চ (invalid regex হলে খালি)
const props = defineProps<{ type: "life" | "general" }>();

const memberStore = useMemberStore();
const isLife = props.type === "life";

const search = ref("");

const members = computed(() => (isLife ? memberStore.lifeMembers : memberStore.generalMembers));
const noLabel = isLife ? "LM No" : "GM No";

const filteredMembers = computed(() => {
  if (!search.value.trim()) return members.value;

  try {
    const regex = new RegExp(search.value, "i"); // i = case insensitive

    return members.value.filter((member: any) => {
      const name = member.user?.name || "";
      const designation = member.user?.designation || "";
      const institute = member.user?.institute?.name || "";

      return regex.test(name) || regex.test(designation) || regex.test(institute);
    });
  } catch (e) {
    // invalid regex হলে fallback empty
    return [];
  }
});

onMounted(async () => {
  if (isLife) await memberStore.fetchLifeMembers();
  else await memberStore.fetchGeneralMembers();
});
</script>

<template>
  <div>
    <div class="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p v-if="!memberStore.loading && members?.length" class="text-sm font-semibold text-ink-600">
        {{ filteredMembers.length }} of {{ members.length }} members
      </p>
      <span v-else></span>
      <div class="relative w-full sm:w-96">
        <i class="far fa-search pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-ink-400"></i>
        <input
          v-model="search"
          type="text"
          placeholder="Search by name, designation or institute"
          aria-label="Search members"
          class="w-full rounded-full border border-ink-200 bg-white py-3 pl-11 pr-4 text-sm text-ink-900 transition placeholder:text-ink-400 focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-100"
        />
      </div>
    </div>

    <LoaderCommon v-if="memberStore.loading" />

    <UiEmpty
      v-else-if="members?.length === 0"
      icon="fa-users"
      :message="isLife ? 'No life members found.' : 'No general members found.'"
    />

    <UiEmpty v-else-if="!filteredMembers.length" icon="fa-search" message="No members match your search." />

    <ul v-else class="grid gap-5 md:grid-cols-2">
      <li
        v-for="(member, index) in filteredMembers"
        :key="member.id"
        class="ui-card-hover flex items-center gap-4 p-5"
      >
        <div class="relative shrink-0">
          <img
            v-if="member.user.photo"
            :src="member.user.photo"
            alt="Member Photo"
            class="h-28 w-24 rounded-xl border border-ink-100 object-cover"
          />
          <div
            v-else
            class="flex h-28 w-24 flex-col items-center justify-center gap-1 rounded-xl border border-ink-100 bg-ink-50 text-xs text-ink-400"
          >
            <i class="far fa-user text-2xl"></i>
            No Photo
          </div>
        </div>

        <div class="min-w-0 flex-1">
          <span class="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
            {{ noLabel }}: {{ isLife ? member.lm_no : index + 1 }}
          </span>
          <h2 class="mt-2 text-base font-bold leading-snug text-ink-950">{{ member.user.name }}</h2>
          <p v-if="member.user.designation" class="text-sm text-ink-600">{{ member.user.designation }}</p>
          <p v-if="member.user.institute" class="text-sm text-ink-500">{{ member.user.institute.name }}</p>
          <div v-if="member.education_info?.length" class="mt-2 space-y-0.5 border-t border-ink-100 pt-2">
            <p v-for="education in member.education_info" :key="education.year" class="text-xs text-ink-500">
              <span>{{ education.degree }}</span>
              <span v-if="education.institute">, {{ education.institute }}</span>
            </p>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>
