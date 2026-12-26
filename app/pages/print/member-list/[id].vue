<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const route = useRoute();
const memberStore = useMemberStore();

const memberId = Number(route.params.id);

const { data: member } = await useAsyncData("member", async () => {
  await memberStore.fetchMember(memberId);
  return memberStore.member;
});

const fields = computed<{ label: string; value: any; wide?: boolean }[]>(() => {
  const m: any = member.value;
  return [
    { label: "Name", value: m?.user?.name },
    { label: "Phone", value: m?.user?.phone },
    { label: "Email", value: m?.user?.email },
    { label: "Father's Name", value: m?.father_name },
    { label: "Mother's Name", value: m?.mother_name },
    { label: "Gender", value: m?.gender },
    { label: "Date of Birth", value: m?.date_of_birth },
    { label: "Marital Status", value: m?.marital_status },
    { label: "Spouse Name", value: m?.spouse_name },
    { label: "BMDC Reg. No", value: m?.bmdc_reg_no },
    { label: "National ID", value: m?.national_id_no },
    { label: "Orchid ID", value: m?.orchid_id },
    { label: "Specialty", value: m?.specialty },
    { label: "Designation", value: m?.user?.designation },
    { label: "Institute", value: m?.user?.institute?.name },
    { label: "Field of Special Interest", value: m?.field_of_special_interest, wide: true },
    { label: "Member of Other Society", value: m?.member_of_other_society, wide: true },
    { label: "Number of Publications", value: m?.number_of_publications },
    { label: "Status", value: m?.status },
  ];
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Membership Details Print"
      subtitle="Printable membership registration details."
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Report & Printing', to: '/print' },
        { label: 'Member List', to: '/print/member-list' },
        { label: member?.user?.name || 'Details' },
      ]"
    >
      <BackButton />
      <PrintButton />
    </UiPanelHead>

    <!-- Printable Section -->
    <AdminPrintSheet class="print:text-black">
      <div class="flex flex-col gap-4 sm:flex-row sm:gap-10">
        <LightboxImage
          v-if="member?.user?.photo"
          :src="member.user.photo"
          :alt="member?.user?.name || 'Member photo'"
          :caption="member?.user?.name || ''"
          thumb-class="size-28 rounded-md object-cover ring-1 ring-ink-200 hover:ring-brand-600 transition"
        />
        <div
          v-else
          class="grid size-28 shrink-0 place-items-center rounded-md bg-ink-100 text-center text-sm text-ink-400"
        >
          No Photo
        </div>
        <div class="min-w-0 flex-1">
          <AdminPrintLetterHead />
        </div>
      </div>

      <div class="text-center">
        <h2 class="text-xl font-extrabold uppercase text-ink-900 print:font-bold">
          Membership Registration Details
        </h2>
        <p class="font-semibold">
          Member Type: {{ member?.member_type || "N/A" }}
        </p>
      </div>

      <!-- Personal Info -->
      <div class="grid grid-cols-1 gap-x-4 gap-y-3 text-sm sm:grid-cols-2 print:grid-cols-2 print:gap-y-1">
        <div
          v-for="f in fields"
          :key="f.label"
          :class="f.wide ? 'sm:col-span-2 print:col-span-2' : ''"
        >
          <p class="font-semibold text-ink-600 print:text-black">{{ f.label }}:</p>
          <p class="break-words">{{ f.value || "N/A" }}</p>
        </div>
      </div>

      <!-- Address Info -->
      <div class="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 print:grid-cols-2">
        <div>
          <p class="font-semibold text-ink-600 print:text-black">Mailing Address:</p>
          <p>{{ member?.mailing_address || "N/A" }}</p>
        </div>
        <div>
          <p class="font-semibold text-ink-600 print:text-black">Permanent Address:</p>
          <p>{{ member?.permanent_address || "N/A" }}</p>
        </div>
      </div>

      <!-- Education Info -->
      <div>
        <h3 class="mb-2 font-extrabold text-ink-900 print:font-semibold">Education Info:</h3>
        <AdminPrintTable>
          <thead>
            <tr>
              <th class="text-left">Year</th>
              <th class="text-left">Degree</th>
              <th class="text-left">Institute</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(edu, idx) in member?.education_info || []" :key="idx">
              <td>{{ edu.year }}</td>
              <td>{{ edu.degree }}</td>
              <td>{{ edu.institute }}</td>
            </tr>
            <tr v-if="!member?.education_info?.length">
              <td colspan="3" class="text-center">No Data</td>
            </tr>
          </tbody>
        </AdminPrintTable>
      </div>

      <!-- Ongoing Course -->
      <div>
        <h3 class="mb-2 font-extrabold text-ink-900 print:font-semibold">Ongoing Course:</h3>
        <div class="grid grid-cols-1 gap-1 text-sm sm:grid-cols-2 print:grid-cols-2">
          <p>
            <span class="font-semibold">Name:</span>
            {{ member?.ongoing_course?.name || "N/A" }}
          </p>
          <p>
            <span class="font-semibold">Institute:</span>
            {{ member?.ongoing_course?.institute || "N/A" }}
          </p>
          <p>
            <span class="font-semibold">Status:</span>
            {{ member?.ongoing_course?.status || "N/A" }}
          </p>
        </div>
      </div>

      <!-- Attachments (প্রিন্টে লুকানো) -->
      <div class="print:hidden">
        <div class="rounded-2xl border border-ink-100 bg-ink-50 p-5">
          <h3 class="flex items-center text-lg font-extrabold text-ink-900">
            <i class="far fa-paperclip mr-2 text-brand-600"></i>
            Attachments
          </h3>
          <hr class="my-3 border-ink-200" />

          <div
            v-if="member?.attachments && Object.keys(member.attachments).length"
            class="grid gap-4"
          >
            <!-- BMDC Certificate -->
            <div>
              <p class="text-sm text-ink-600">BMDC Certificate</p>
              <p class="font-medium">
                <a
                  v-if="member.attachments.bmdc_certificate"
                  :href="member.attachments.bmdc_certificate"
                  target="_blank"
                  class="font-bold text-brand-700 underline"
                >
                  View Document
                </a>
                <span v-else class="text-ink-400">Not Submitted</span>
              </p>
            </div>

            <!-- FCPS/MD Certificate or Letter -->
            <div v-if="member.member_type === 'Life Member'">
              <p class="text-sm text-ink-600">FCPS/MD Certificate</p>
              <p class="font-medium">
                <a
                  v-if="member.attachments.fcps_or_md_certificate"
                  :href="member.attachments.fcps_or_md_certificate"
                  target="_blank"
                  class="font-bold text-brand-700 underline"
                >
                  View Document
                </a>
                <span v-else class="text-ink-400">Not Submitted</span>
              </p>
            </div>

            <div v-else-if="member.member_type === 'General Member'">
              <p class="text-sm text-ink-600">
                FCPS Part 1 Congratulations Letter / MD Joining Letter
              </p>
              <p class="font-medium">
                <a
                  v-if="member.attachments.fcps_or_md_letter"
                  :href="member.attachments.fcps_or_md_letter"
                  target="_blank"
                  class="font-bold text-brand-700 underline"
                >
                  View Document
                </a>
                <span v-else class="text-ink-400">Not Submitted</span>
              </p>
            </div>
          </div>

          <p v-else class="mt-2 text-center text-sm italic text-ink-500">
            No attachment submitted yet.
          </p>
        </div>
      </div>

      <!-- Signature Section -->
      <div>
        <h3 class="text-center font-semibold">Signature</h3>
        <hr class="border-ink-200 print:border-black" />
        <div class="grid grid-cols-1 gap-6 pt-14 text-sm sm:grid-cols-2 print:grid-cols-2 print:gap-4">
          <div>
            <p class="font-bold">Prof. Dr. Md. Taslim Uddin</p>
            <p>Executive President</p>
            <p>
              Bangladesh Society of Physical Medicine &amp; Rehabilitation (BSPMR)
            </p>
          </div>
          <div>
            <p class="font-bold">Dr. M A K Azad</p>
            <p>General Secretary</p>
            <p>
              Bangladesh Society of Physical Medicine &amp; Rehabilitation (BSPMR)
            </p>
          </div>
        </div>
      </div>
    </AdminPrintSheet>
  </div>
</template>
