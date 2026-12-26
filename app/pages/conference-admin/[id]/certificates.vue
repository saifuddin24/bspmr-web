<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const conference = inject<Ref<any>>("conference")!;
const config = useRuntimeConfig();
const { api, base, imageUrl, errorMessage, formatDateTime } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const url = computed(() => `${base}/conferences/${conference.value.id}`);
const site = computed(() => (config.public as any).conferenceUrl || "https://conference.bspmr.org");
const certificates = ref<any[]>([]);
const template = reactive<any>({
  background_image: null,
  settings: { name_top: 45, name_size: 44, name_color: "#0F2340", show_reg_no: true },
  signers: [] as any[],
});
const saving = ref(false);
const issuing = ref(false);
const previewName = ref("Dr. Delegate Name");
const backgroundFailed = ref(false);
const backgroundLoading = ref(false);
const backgroundUrl = computed(() => imageUrl(template.background_image));
const previewSigners = computed(() => template.signers.filter((signer: any) => signer.name));
const cqw = (px: number) => `${(px / 1123) * 100}cqw`;

watch(backgroundUrl, (value) => {
  backgroundFailed.value = false;
  backgroundLoading.value = !!value;
});

function backgroundError() {
  backgroundLoading.value = false;
  backgroundFailed.value = true;
}

async function load() {
  try {
    const [tpl, list] = await Promise.all([
      api.get(`${url.value}/certificate-template`),
      api.get(`${url.value}/certificates`),
    ]);
    template.background_image = imageUrl(tpl.data.background_image);
    Object.assign(template.settings, tpl.data.settings || {});
    template.signers = (tpl.data.signers || []).map((signer: any) => ({
      ...signer,
      signature_image: imageUrl(signer.signature_image),
    }));
    certificates.value = list.data;
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}
onMounted(load);

async function saveTemplate() {
  saving.value = true;
  try {
    await api.put(`${url.value}/certificate-template`, template);
    toast.success("Template saved");
  } catch (error) {
    $swal.fire("Could not save", errorMessage(error), "error");
  } finally {
    saving.value = false;
  }
}

async function issueAll() {
  const result = await $swal.fire({
    title: "Issue certificates?",
    text: "A certificate will be issued to every paid registration that does not have one yet.",
    showCancelButton: true,
    confirmButtonText: "Issue",
  });
  if (!result.isConfirmed) return;
  issuing.value = true;
  try {
    const { data } = await api.post(`${url.value}/certificates/issue`);
    toast.success(`${data.issued} certificate(s) issued`);
    await load();
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  } finally {
    issuing.value = false;
  }
}

async function rename(cert: any) {
  const { value, isConfirmed } = await $swal.fire({
    title: "Name on certificate",
    input: "text",
    inputValue: cert.name_on_certificate,
    showCancelButton: true,
  });
  if (!isConfirmed || !value) return;
  try {
    await api.put(`${url.value}/certificates/${cert.id}`, { name_on_certificate: value });
    cert.name_on_certificate = value;
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}

async function revoke(cert: any) {
  const result = await $swal.fire({ title: "Revoke this certificate?", icon: "warning", showCancelButton: true, confirmButtonText: "Revoke" });
  if (!result.isConfirmed) return;
  try {
    await api.delete(`${url.value}/certificates/${cert.id}`);
    certificates.value = certificates.value.filter((c) => c.id !== cert.id);
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <ConfAdminHead
      title="Certificates"
      subtitle="Set your background, personalise the details and preview the certificate before saving."
    >
      <button type="button" class="ui-btn-primary" :disabled="saving || backgroundLoading || backgroundFailed" @click="saveTemplate">
        <i class="far" :class="saving ? 'fa-spinner fa-spin' : 'fa-save'"></i>
        {{ saving ? "Saving..." : "Save template" }}
      </button>
    </ConfAdminHead>

    <section class="ui-card overflow-hidden">
      <div class="grid xl:grid-cols-[320px_minmax(0,1fr)]">
        <div class="min-w-0 divide-y divide-ink-100">
          <section class="space-y-4 p-5">
            <h3 class="flex items-center gap-2 text-sm font-extrabold text-ink-900"><i class="far fa-image text-brand-600"></i> Background</h3>
            <p class="text-xs leading-relaxed text-ink-500">A4 landscape · 3508 × 2480 px recommended. Include your logos, title and signature lines in the design.</p>
            <ConfAdminImageUpload v-model="template.background_image" folder="certificates" label="Certificate background" />
          </section>

          <section class="space-y-4 p-5">
            <h3 class="flex items-center gap-2 text-sm font-extrabold text-ink-900"><i class="far fa-font text-brand-600"></i> Delegate name</h3>
            <ConfAdminField label="Preview name">
              <input v-model="previewName" class="ui-input" placeholder="Dr. Delegate Name" />
            </ConfAdminField>
            <div>
              <label for="certificate-name-top" class="mb-2 flex justify-between text-sm font-semibold text-ink-900">
                Position from top <span class="text-brand-700">{{ template.settings.name_top }}%</span>
              </label>
              <input id="certificate-name-top" v-model.number="template.settings.name_top" type="range" min="0" max="100" step="1" class="w-full accent-brand-600" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <ConfAdminField label="Size (px)">
                <input v-model.number="template.settings.name_size" type="number" min="10" max="120" class="ui-input" />
              </ConfAdminField>
              <ConfAdminField label="Colour">
                <input v-model="template.settings.name_color" type="color" class="h-[46px] w-full cursor-pointer rounded-xl border border-ink-200 bg-white p-1" />
              </ConfAdminField>
            </div>
            <label class="flex items-start gap-2 text-sm text-ink-600">
              <input v-model="template.settings.show_reg_no" type="checkbox" class="mt-0.5 size-4 accent-brand-600" />
              Print registration ID &amp; verification code
            </label>
          </section>

          <section class="space-y-4 p-5">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-ink-900">Signers</h3>
              <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="template.signers.push({ name: '', designation: '', signature_image: null })">
                <i class="far fa-plus"></i> Add signer
              </button>
            </div>
            <p class="text-xs leading-relaxed text-ink-500">Add only if signatures are not already part of the background.</p>
            <div v-for="(s, i) in template.signers" :key="i" class="space-y-3 rounded-xl border border-ink-100 bg-ink-50 p-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wide text-ink-500">Signer {{ Number(i) + 1 }}</span>
                <button type="button" class="text-sm text-red-600" :aria-label="`Remove signer ${Number(i) + 1}`" @click="template.signers.splice(i, 1)"><i class="far fa-times"></i></button>
              </div>
              <input v-model="s.name" class="ui-input !bg-white" placeholder="Name" :aria-label="`Signer ${Number(i) + 1} name`" />
              <input v-model="s.designation" class="ui-input !bg-white" placeholder="Designation" :aria-label="`Signer ${Number(i) + 1} designation`" />
              <ConfAdminImageUpload v-model="s.signature_image" folder="certificates" label="Signature" />
            </div>
          </section>
        </div>

        <div class="min-w-0 border-t border-ink-100 bg-ink-50 p-5 xl:border-l xl:border-t-0 xl:p-7">
          <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-ink-900">Live preview</h3>
            <span class="rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-500">A4 · Landscape</span>
          </div>
          <div v-if="backgroundFailed" role="alert" class="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            The background could not be loaded. Please use Change to upload the image again.
          </div>
          <div v-if="backgroundLoading" role="status" class="mb-3 text-sm text-ink-500"><i class="far fa-spinner fa-spin mr-1"></i> Loading background...</div>
          <div class="certificate-sheet">
            <img v-if="backgroundUrl && !backgroundFailed" :key="backgroundUrl" :src="backgroundUrl" class="certificate-background" alt="" @load="backgroundLoading = false" @error="backgroundError" />
            <template v-if="!backgroundUrl">
              <div class="sample-border"></div>
              <div class="sample-heading" :style="{ top: cqw(170), fontSize: cqw(40) }">CERTIFICATE OF PARTICIPATION</div>
              <p class="sample-copy" :style="{ top: cqw(230), fontSize: cqw(18) }">This is to certify that</p>
              <p class="sample-copy" :style="{ top: `calc(${template.settings.name_top}% + ${cqw(60)})`, fontSize: cqw(17) }">
                participated as a delegate in the<br /><strong>{{ conference.title }}</strong>
              </p>
            </template>
            <p class="certificate-name" :style="{ top: `${template.settings.name_top}%`, color: template.settings.name_color, fontSize: cqw(template.settings.name_size) }">
              {{ previewName || "Dr. Delegate Name" }}
            </p>
            <div v-if="previewSigners.length" class="certificate-signers" :style="{ bottom: cqw(70), gap: cqw(80) }">
              <div v-for="(signer, i) in previewSigners" :key="i" class="certificate-signer" :style="{ width: cqw(220) }">
                <img v-if="signer.signature_image" :src="imageUrl(signer.signature_image) || undefined" alt="" :style="{ height: cqw(50) }" />
                <div class="signature-line"></div>
                <strong :style="{ fontSize: cqw(15) }">{{ signer.name }}</strong>
                <span :style="{ fontSize: cqw(12) }">{{ signer.designation }}</span>
              </div>
            </div>
            <div v-if="template.settings.show_reg_no" class="certificate-meta" :style="{ fontSize: cqw(10), bottom: cqw(18), left: cqw(30), right: cqw(30) }">
              <span>Reg. ID: {{ conference.reg_no_prefix || "BSPMR" }}-00001</span>
              <span>Verify: {{ site }}/certificate/SAMPLE</span>
            </div>
          </div>
          <p class="mt-4 text-center text-xs leading-relaxed text-ink-500">Sample details are shown for preview. Each issued certificate uses the delegate's registered name and verification code.</p>
        </div>
      </div>
    </section>

    <section class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="text-lg font-extrabold text-ink-900">Issued certificates ({{ certificates.length }})</h2>
        <button type="button" class="ui-btn-primary" :disabled="issuing" @click="issueAll">
          <i class="far" :class="issuing ? 'fa-spinner fa-spin' : 'fa-certificate'"></i> Issue to all paid delegates
        </button>
      </div>

      <UiEmpty v-if="!certificates.length" icon="fa-certificate" message="No certificate issued yet." />
      <template v-else>
        <div class="ui-card hidden overflow-x-auto md:block">
          <table class="min-w-full text-sm">
            <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
              <tr>
                <th class="px-4 py-3 text-left">Reg ID</th>
                <th class="px-4 py-3 text-left">Name on certificate</th>
                <th class="px-4 py-3 text-left">Issued</th>
                <th class="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="cert in certificates" :key="cert.id" class="border-t border-ink-100 hover:bg-ink-50">
                <td class="px-4 py-3 font-mono text-xs">{{ cert.registration?.reg_no }}</td>
                <td class="px-4 py-3 font-semibold text-ink-900">{{ cert.name_on_certificate }}</td>
                <td class="px-4 py-3">{{ formatDateTime(cert.issued_at) }}</td>
                <td class="px-4 py-3">
                  <div class="flex justify-end gap-1">
                    <a :href="`${site}/certificate/${cert.code}`" target="_blank" class="flex size-9 items-center justify-center rounded-full text-ink-600 hover:bg-brand-50 hover:text-brand-700" aria-label="View" title="View"><i class="far fa-eye"></i></a>
                    <button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-600 hover:bg-brand-50 hover:text-brand-700" aria-label="Edit name" title="Edit name" @click="rename(cert)"><i class="far fa-edit"></i></button>
                    <button type="button" class="flex size-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50" aria-label="Revoke" title="Revoke" @click="revoke(cert)"><i class="far fa-ban"></i></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="space-y-3 md:hidden">
          <div v-for="cert in certificates" :key="cert.id" class="ui-card space-y-2 p-4">
            <p class="font-bold text-ink-900">{{ cert.name_on_certificate }}</p>
            <p class="flex justify-between gap-2 text-xs text-ink-500">
              <span class="font-mono">{{ cert.registration?.reg_no }}</span><span>{{ formatDateTime(cert.issued_at) }}</span>
            </p>
            <div class="flex gap-2">
              <a :href="`${site}/certificate/${cert.code}`" target="_blank" class="ui-btn-outline flex-1 !py-2"><i class="far fa-eye"></i> View</a>
              <button type="button" class="ui-btn-outline flex-1 !py-2" @click="rename(cert)"><i class="far fa-edit"></i> Edit</button>
              <button type="button" class="ui-btn-outline !py-2 !text-red-600" aria-label="Revoke" @click="revoke(cert)"><i class="far fa-ban"></i></button>
            </div>
          </div>
        </div>
      </template>
    </section>
  </div>
</template>

<style scoped>
/* শুধু সার্টিফিকেটের প্রিভিউ শিট: এটা আসল সার্টিফিকেটের চেহারা, তাই UI থিমের রঙ নয় */
.certificate-sheet { position: relative; width: 100%; aspect-ratio: 297 / 210; overflow: hidden; background: white; container-type: inline-size; color: #0f2340; box-shadow: 0 8px 30px -12px #0f234040; }
.certificate-background { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.certificate-name { position: absolute; left: 5%; right: 5%; text-align: center; transform: translateY(-50%); font-weight: 800; line-height: 1.1; overflow-wrap: anywhere; }
.sample-border { position: absolute; inset: 2.5%; border: 3px solid #0f2340; outline: 1px solid #dc2626; outline-offset: -10px; }
.sample-heading { position: absolute; left: 6%; right: 6%; text-align: center; color: #b91c1c; font-weight: 800; letter-spacing: 1px; }
.sample-copy { position: absolute; left: 10%; right: 10%; text-align: center; color: #64748b; line-height: 1.6; }
.certificate-signers { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
.certificate-signer { display: flex; flex-direction: column; align-items: center; text-align: center; }
.certificate-signer img { max-width: 100%; object-fit: contain; }
.signature-line { width: 100%; border-top: 1px solid #0f2340; margin: 4px 0; }
.certificate-signer span { color: #64748b; }
.certificate-meta { position: absolute; display: flex; justify-content: space-between; gap: 8px; color: #64748b; }
</style>
