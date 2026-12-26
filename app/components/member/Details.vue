<script setup lang="ts">
// লজিক আগের member/Details.vue-র মতোই; শুধু টেমপ্লেট/স্টাইল নতুন
import type { Chamber } from "~/stores/chamber";

const { member } = defineProps<{
  member: any;
  paymentUrl?: string;
  attachmentUrl?: string;
}>();

const userStore = useUserStore();
const uploading = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);
const isLifeMemberModalOpen = ref(member.showLifeModal ? member.showLifeModal : false);

// ছবির cache-bust: SSR-এ Date.now() দিলে hydration mismatch হয়, তাই mount ও আপলোডের পরে বসাই
const photoStamp = ref(0);
onMounted(() => {
  photoStamp.value = Date.now();
});

const isAddModalOpen = ref(false);
const selectedChamber = ref<Chamber | null>(null);

const isEditModalOpen = ref(false);

const openEditModal = (chamber: Chamber) => {
  selectedChamber.value = { ...chamber };
  isEditModalOpen.value = true;
};

const closeEditModal = () => {
  selectedChamber.value = null;
  isEditModalOpen.value = false;
};

const openAddModal = () => {
  selectedChamber.value = null;
  isAddModalOpen.value = true;
};

const closeAddModal = () => {
  isAddModalOpen.value = false;
};

const closeLifeMemberModal = () => {
  isLifeMemberModalOpen.value = false;
};

const handleFileChange = async (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0] && member?.user?.id) {
    uploading.value = true;
    try {
      await userStore.uploadUserPhoto(member.user.id, input.files[0]);
      photoStamp.value = Date.now();
    } catch (err) {
      console.error(err);
    } finally {
      uploading.value = false;
      input.value = "";
    }
  }
};

const triggerFileInput = () => {
  fileInput.value?.click();
};
</script>

<template>
  <div class="space-y-6">
    <!-- Header band -->
    <section class="relative overflow-hidden rounded-3xl bg-ink-900 p-5 text-white md:p-8">
      <div class="absolute -right-20 -top-28 size-80 rounded-full bg-brand-600/30 blur-3xl"></div>
      <div
        class="absolute inset-0 opacity-[0.08]"
        style="background-image: radial-gradient(#fff 1px, transparent 1px); background-size: 22px 22px"
      ></div>

      <div class="relative flex flex-col items-center gap-5 md:flex-row md:items-center md:gap-7">
        <div
          v-if="member?.user.photo"
          class="group relative size-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-lg"
        >
          <img
            :src="member?.user.photo + (photoStamp ? '?t=' + photoStamp : '')"
            alt="Profile Photo"
            class="size-full rounded-full object-cover"
          />

          <!-- Hidden file input -->
          <input
            type="file"
            ref="fileInput"
            accept="image/*"
            class="hidden"
            @change="handleFileChange"
          />

          <!-- Overlay button -->
          <div
            class="absolute bottom-0 left-0 w-full bg-ink-950/70 py-1 text-center text-white opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          >
            <button
              type="button"
              aria-label="Change photo"
              class="inline-flex items-center justify-center gap-1 text-sm font-medium"
              @click="triggerFileInput"
            >
              <i v-if="!uploading" class="far fa-camera text-lg"></i>
              <i v-else class="far fa-spinner fa-spin text-lg"></i>
            </button>
          </div>
        </div>

        <div class="min-w-0 text-center md:text-left">
          <h2 class="text-2xl font-extrabold md:pr-24">{{ member.user?.name || "N/A" }}</h2>

          <p class="mt-0.5 text-sm font-semibold text-brand-300">
            {{ member.user?.designation || "Member" }}
          </p>
          <div
            class="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-ink-100 md:justify-start"
          >
            <div class="flex items-center gap-2">
              <i class="far fa-user-tag text-brand-300"></i>
              <span>{{ member?.member_type || "N/A" }}</span>
              <span
                v-if="
                  member.member_type === 'General Member' &&
                  member.days_left !== null &&
                  member.status === 'Active' &&
                  member.days_left > 0
                "
              >
                (Validity: {{ member.days_left }} days)
              </span>
            </div>
            <div class="flex items-center gap-2">
              <i class="far fa-phone text-brand-300"></i>
              <span>{{ member.user?.phone || "N/A" }}</span>
            </div>
            <div class="flex min-w-0 items-center gap-2">
              <i class="far fa-envelope text-brand-300"></i>
              <span class="break-all">{{ member.user?.email || "N/A" }}</span>
            </div>
            <div class="flex items-center gap-2">
              <i class="far fa-id-card text-brand-300"></i>
              <span>BMDC: {{ member.bmdc_reg_no || "N/A" }}</span>
            </div>
          </div>

          <div v-if="member.member_type === 'General Member'" class="mt-4">
            <button
              type="button"
              class="ui-btn-ghost-dark"
              @click="isLifeMemberModalOpen = !isLifeMemberModalOpen"
            >
              Want to be a life member?
            </button>
          </div>
        </div>
      </div>

      <!-- Status Badge -->
      <div class="relative mt-4 flex justify-center md:absolute md:right-8 md:top-8 md:mt-0">
        <span
          class="inline-block rounded-full px-3 py-1 text-xs font-bold"
          :class="{
            'bg-green-500 text-white': member.status === 'Active',
            'bg-amber-400 text-ink-950': member.status === 'Pending',
            'bg-red-500 text-white': member.status === 'Inactive',
          }"
        >
          {{ member.status || "Unknown" }}
        </span>
      </div>
    </section>

    <!-- Main Content -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div class="space-y-6">
        <!-- Personal Information -->
        <section class="ui-card p-5 md:p-6">
          <h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
            <i class="far fa-user-circle text-brand-600"></i>
            Personal Information
          </h3>
          <hr class="my-3 border-ink-100" />
          <dl class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Date of Birth</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">
                {{
                  member.date_of_birth
                    ? new Date(member.date_of_birth).toLocaleDateString("en-GB")
                    : "N/A"
                }}
              </dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Gender</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.gender || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Father's Name</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.father_name || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Mother's Name</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.mother_name || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Marital Status</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.marital_status || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Spouse Name</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.spouse_name || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">National ID No</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.national_id_no || "N/A" }}</dd>
            </div>
          </dl>
        </section>

        <!-- Address Information -->
        <section class="ui-card p-5 md:p-6">
          <h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
            <i class="far fa-map-marker-alt text-brand-600"></i>
            Address Information
          </h3>
          <hr class="my-3 border-ink-100" />
          <dl class="space-y-4">
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Mailing Address</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.mailing_address || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Permanent Address</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.permanent_address || "N/A" }}</dd>
            </div>
          </dl>
        </section>
      </div>

      <div class="space-y-6">
        <!-- Professional Information -->
        <section class="ui-card p-5 md:p-6">
          <h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
            <i class="far fa-briefcase text-brand-600"></i>
            Professional Information
          </h3>
          <hr class="my-3 border-ink-100" />
          <dl class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Designation</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member?.user?.designation || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Institute Name</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member?.user?.institute?.name || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Specialty</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.specialty || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Field of Special Interest</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.field_of_special_interest || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">BMDC Reg No</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.bmdc_reg_no || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">ORCID ID</dt>
              <dd class="mt-0.5 break-all font-semibold text-ink-900">{{ member.orchid_id || "N/A" }}</dd>
            </div>
          </dl>
        </section>

        <!-- Additional Information -->
        <section class="ui-card p-5 md:p-6">
          <h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
            <i class="far fa-info-circle text-brand-600"></i>
            Additional Information
          </h3>
          <hr class="my-3 border-ink-100" />
          <dl class="space-y-4">
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Member of Other Societies</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.member_of_other_society || "N/A" }}</dd>
            </div>
            <div>
              <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Number of Publications</dt>
              <dd class="mt-0.5 font-semibold text-ink-900">{{ member.number_of_publications || "N/A" }}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>

    <!-- Education Information -->
    <section v-if="member.education_info && member.education_info.length" class="ui-card p-5 md:p-6">
      <h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
        <i class="far fa-graduation-cap text-brand-600"></i>
        Educational Information
      </h3>
      <div class="mt-4 overflow-x-auto rounded-xl border border-ink-100">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th scope="col" class="px-4 py-3">#</th>
              <th scope="col" class="px-4 py-3">Degree</th>
              <th scope="col" class="px-4 py-3">Institute</th>
              <th scope="col" class="px-4 py-3">Year</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(edu, index) in member.education_info"
              :key="index"
              class="border-t border-ink-100 hover:bg-ink-50"
            >
              <td class="whitespace-nowrap px-4 py-3 font-semibold text-ink-900">{{ index + 1 }}</td>
              <td class="px-4 py-3 text-ink-700">{{ edu.degree }}</td>
              <td class="px-4 py-3 text-ink-700">{{ edu.institute }}</td>
              <td class="whitespace-nowrap px-4 py-3 text-ink-700">{{ edu.year }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Chamber Information -->
    <section class="ui-card p-5 md:p-6">
      <div class="flex items-center justify-between gap-3">
        <h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
          <i class="far fa-hospital text-brand-600"></i>
          Chamber Information
        </h3>
        <button
          type="button"
          @click="openAddModal"
          class="flex size-10 items-center justify-center rounded-full text-green-600 transition-colors hover:bg-green-50"
          title="Add Chamber"
          aria-label="Add Chamber"
        >
          <i class="far fa-plus-circle text-xl"></i>
        </button>
      </div>

      <div
        v-if="member.chambers && member.chambers.length"
        class="mt-4 overflow-x-auto rounded-xl border border-ink-100"
      >
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Chamber Name</th>
              <th class="px-4 py-3">Institute/Hospital/Diagnostic Center</th>
              <th class="px-4 py-3">District</th>
              <th class="px-4 py-3">Area</th>
              <th class="px-4 py-3">Schedule</th>
              <th class="px-4 py-3">Serial Contact</th>
              <th class="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(chamber, index) in member.chambers"
              :key="chamber.id"
              class="border-t border-ink-100 hover:bg-ink-50"
            >
              <td class="whitespace-nowrap px-4 py-3 font-semibold text-ink-900">{{ index + 1 }}</td>
              <td class="whitespace-nowrap px-4 py-3 text-ink-700">{{ chamber.chamber_name || "N/A" }}</td>
              <td class="px-4 py-3 text-ink-700">{{ chamber.institute || "N/A" }}</td>
              <td class="whitespace-nowrap px-4 py-3 text-ink-700">{{ chamber.district?.en_name || "N/A" }}</td>
              <td class="whitespace-nowrap px-4 py-3 text-ink-700">{{ chamber.area?.en_name || "N/A" }}</td>
              <td class="px-4 py-3 text-ink-700">{{ chamber.schedule || "N/A" }}</td>
              <td class="whitespace-nowrap px-4 py-3 text-ink-700">{{ chamber.serial_contact || "N/A" }}</td>
              <td class="px-4 py-3 text-right">
                <button
                  type="button"
                  @click="openEditModal(chamber)"
                  class="flex size-8 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-600"
                  title="Edit"
                  aria-label="Edit chamber"
                >
                  <i class="far fa-edit"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="mt-4 py-4 text-center text-sm italic text-ink-600">
        No chamber found for this member.
      </p>
    </section>

    <!-- Payment Information Section -->
    <section class="ui-card p-5 md:p-6">
      <div class="flex items-center justify-between gap-3">
        <h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
          <i class="far fa-money-check-alt text-brand-600"></i>
          Payment Information
        </h3>
        <NuxtLink :to="paymentUrl" class="ui-btn-outline px-4 py-2">
          <i class="far fa-edit"></i> Edit
        </NuxtLink>
      </div>
      <hr class="my-3 border-ink-100" />

      <!-- যদি already_member না হয়, অথবা টাইপ না মিলে, তাহলে পেমেন্ট দেখাও -->
      <div
        v-if="
          !(
            member?.already_member?.is_member === true &&
            member?.already_member?.type === member?.member_type
          )
        "
      >
        <dl v-if="member?.payment_info" class="grid gap-4 md:grid-cols-2">
          <div>
            <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Amount</dt>
            <dd class="mt-0.5 font-semibold text-ink-900">
              {{ member?.payment_info.amount }}
              {{ member?.payment_info.currency }}
            </dd>
          </div>

          <div>
            <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Method</dt>
            <dd class="mt-0.5 font-semibold text-ink-900">{{ member?.payment_info.method }}</dd>
          </div>

          <div v-if="member?.payment_info.reference">
            <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Reference</dt>
            <dd class="mt-0.5 break-all font-semibold text-ink-900">{{ member?.payment_info.reference }}</dd>
          </div>

          <div>
            <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Paid At</dt>
            <dd class="mt-0.5 font-semibold text-ink-900">
              {{ new Date(member?.payment_info.paid_at).toLocaleDateString("en-GB") }}
            </dd>
          </div>

          <div v-if="member?.payment_info.meta?.sender_info">
            <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Sender Info</dt>
            <dd class="mt-0.5 font-semibold text-ink-900">{{ member?.payment_info.meta.sender_info }}</dd>
          </div>

          <div v-if="member?.payment_info.attachment_url">
            <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Attachment</dt>
            <dd class="mt-0.5">
              <a
                :href="member?.payment_info.attachment_url"
                target="_blank"
                class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
              >
                View Receipt
              </a>
            </dd>
          </div>
        </dl>

        <div v-else class="text-center text-sm italic text-ink-600">
          <p>No payment information submitted yet.</p>
          <NuxtLink
            :to="paymentUrl"
            class="mt-2 inline-block font-bold not-italic text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
          >
            Click here to submit payment
          </NuxtLink>
        </div>
      </div>

      <div class="mt-4 space-y-1 text-sm text-ink-800">
        <p>
          <span class="font-bold">Already Member:</span>
          {{ member?.already_member?.is_member ? "Yes" : "No" }}
        </p>

        <p v-if="member?.already_member?.is_member">
          <span class="font-bold">Previous Type:</span>
          {{ member?.already_member?.type }}
        </p>
        <p>
          <span class="font-bold">Current Type:</span>
          {{ member?.member_type }}
        </p>
      </div>
    </section>

    <!-- Attachment Section -->
    <section class="ui-card p-5 md:p-6">
      <div class="flex items-center justify-between gap-3">
        <h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
          <i class="far fa-paperclip text-brand-600"></i>
          Attachments
        </h3>
        <NuxtLink :to="attachmentUrl" class="ui-btn-outline px-4 py-2">
          <i class="far fa-edit"></i> Edit
        </NuxtLink>
      </div>
      <hr class="my-3 border-ink-100" />

      <div
        v-if="member.attachments && Object.keys(member.attachments).length"
        class="grid gap-4"
      >
        <!-- BMDC Certificate -->
        <div>
          <p class="text-xs font-bold uppercase tracking-wide text-ink-600">BMDC Certificate</p>
          <p class="mt-0.5 font-semibold">
            <a
              :href="member.attachments.bmdc_certificate"
              target="_blank"
              class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
              v-if="member.attachments.bmdc_certificate"
            >
              View Document
            </a>
            <span v-else class="text-ink-400">Not Submitted</span>
          </p>
        </div>

        <!-- FCPS/MD Certificate or Letter -->
        <div v-if="member.member_type === 'Life Member'">
          <p class="text-xs font-bold uppercase tracking-wide text-ink-600">FCPS/MD Certificate</p>
          <p class="mt-0.5 font-semibold">
            <a
              :href="member.attachments.fcps_or_md_certificate"
              target="_blank"
              class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
              v-if="member.attachments.fcps_or_md_certificate"
            >
              View Document
            </a>
            <span v-else class="text-ink-400">Not Submitted</span>
          </p>
        </div>

        <div v-else-if="member.member_type === 'General Member'">
          <p class="text-xs font-bold uppercase tracking-wide text-ink-600">
            FCPS Part 1 Congratulations Letter / MD Joining Letter
          </p>
          <p class="mt-0.5 font-semibold">
            <a
              :href="member.attachments.fcps_or_md_letter"
              target="_blank"
              class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
              v-if="member.attachments.fcps_or_md_letter"
            >
              View Document
            </a>
            <span v-else class="text-ink-400">Not Submitted</span>
          </p>
        </div>
      </div>

      <div v-else class="text-center text-sm italic text-ink-600">
        <p>No attachment submitted yet.</p>
        <NuxtLink
          :to="attachmentUrl"
          class="mt-2 inline-block font-bold not-italic text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
        >
          Click here to submit attachments
        </NuxtLink>
      </div>
    </section>
  </div>

  <!-- Separate Modals -->
  <MemberChamberAddModal :show="isAddModalOpen" :memberId="member.id" @close="closeAddModal" />

  <MemberChamberEditModal :show="isEditModalOpen" :editData="selectedChamber" @close="closeEditModal" />
  <MemberForLifeModal :show="isLifeMemberModalOpen" :member="member" @close="closeLifeMemberModal" />
</template>
