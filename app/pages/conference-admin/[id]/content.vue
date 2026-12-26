<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

// Fixed-field editor for the per-conference text content (stored as JSON).
const conference = inject<Ref<any>>("conference")!;
const reload = inject<() => Promise<void>>("reloadConference")!;
const { api, base, errorMessage } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const saved = conference.value.content || {};
const form = reactive({
  hero_intro: saved.hero_intro ?? "",
  about: saved.about ?? "",
  highlights: [...(saved.highlights ?? [])] as { title: string; text: string }[],
  important_dates: [...(saved.important_dates ?? [])] as { label: string; date: string }[],
  welcome_messages: [...(saved.welcome_messages ?? [])] as { name: string; role: string; message: string; photo: string | null }[],
  venue_details: saved.venue_details ?? "",
  registration_note: saved.registration_note ?? "",
  fee_includes: saved.fee_includes ?? "",
  contact: { email: "", phone: "", address: "", ...(saved.contact ?? {}) },
  faq: [...(saved.faq ?? [])] as { q: string; a: string }[],
  notify_phone: saved.notify_phone ?? "",
  seo: { title: "", description: "", ...(saved.seo ?? {}) },
  program_pending: saved.program_pending ?? "",
  awards_intro: saved.awards_intro ?? "",
  donation: {
    title: "", intro: "", levels_note: "", venue_note: "", contact: "", online_enabled: true,
    ...(saved.donation ?? {}),
    dreams: [...(saved.donation?.dreams ?? [])] as { title: string; text: string; target: string }[],
    levels: [...(saved.donation?.levels ?? [])] as { name: string; amount: string }[],
    promises: [...(saved.donation?.promises ?? [])] as { title: string; text: string }[],
    bank: { account_name: "", bank_branch: "", account_no: "", routing_no: "", mobile_banking: "", ...(saved.donation?.bank ?? {}) },
  },
});

const saving = ref(false);
async function save() {
  saving.value = true;
  try {
    // Keep any keys this form does not know about (e.g. added later or seeded).
    const content = { ...saved, ...JSON.parse(JSON.stringify(form)) };
    await api.put(`${base}/conferences/${conference.value.id}/content`, { content });
    toast.success("Content saved");
    await reload();
  } catch (error) {
    $swal.fire("Could not save", errorMessage(error), "error");
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div class="mx-auto w-full max-w-5xl space-y-6">
    <ConfAdminHead title="Page content" subtitle="Text shown on the public conference website." />
  <form class="space-y-6" @submit.prevent="save">
    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">Home page</h2>
      <ConfAdminField label="Hero introduction" hint="Short paragraph under the conference title">
        <textarea v-model="form.hero_intro" rows="3" class="ui-input"></textarea>
      </ConfAdminField>
      <div>
        <div class="mb-2 flex items-center justify-between">
          <label class="text-sm font-semibold text-ink-900">Highlights</label>
          <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="form.highlights.push({ title: '', text: '' })"><i class="far fa-plus"></i> Add</button>
        </div>
        <div v-for="(h, i) in form.highlights" :key="i" class="mb-2 grid gap-2 md:flex md:items-center">
          <input v-model="h.title" class="ui-input md:!w-1/3 md:shrink-0" placeholder="e.g. 40+ speakers" />
          <input v-model="h.text" class="ui-input" placeholder="Description" />
          <button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50" @click="form.highlights.splice(i, 1)"><i class="far fa-times"></i></button>
        </div>
      </div>
      <div>
        <div class="mb-2 flex items-center justify-between">
          <label class="text-sm font-semibold text-ink-900">Important dates</label>
          <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="form.important_dates.push({ label: '', date: '' })"><i class="far fa-plus"></i> Add</button>
        </div>
        <div v-for="(d, i) in form.important_dates" :key="i" class="mb-2 grid gap-2 md:flex md:items-center">
          <input v-model="d.label" class="ui-input" placeholder="e.g. Early-bird registration ends" />
          <input v-model="d.date" type="date" class="ui-input md:!w-48 md:shrink-0" />
          <button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50" @click="form.important_dates.splice(i, 1)"><i class="far fa-times"></i></button>
        </div>
      </div>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-extrabold text-ink-900">Welcome messages</h2>
        <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="form.welcome_messages.push({ name: '', role: '', message: '', photo: null })"><i class="far fa-plus"></i> Add message</button>
      </div>
      <div v-for="(m, i) in form.welcome_messages" :key="i" class="space-y-2 rounded-xl border border-ink-200 p-3">
        <div class="grid gap-2 md:flex md:items-center">
          <input v-model="m.name" class="ui-input" placeholder="Name, e.g. Prof. Dr. ..." />
          <input v-model="m.role" class="ui-input" placeholder="Role, e.g. President, BSPMR" />
          <button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50" @click="form.welcome_messages.splice(i, 1)"><i class="far fa-times"></i></button>
        </div>
        <textarea v-model="m.message" rows="8" class="ui-input" placeholder="Message (blank line = new paragraph)"></textarea>
        <ConfAdminImageUpload v-model="m.photo" folder="committee" label="Photo" />
      </div>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">About &amp; venue</h2>
      <ConfAdminField label="About the conference" hint="Blank line = new paragraph">
        <textarea v-model="form.about" rows="8" class="ui-input"></textarea>
      </ConfAdminField>
      <ConfAdminField label="Venue details" hint="Directions, parking, accommodation etc.">
        <textarea v-model="form.venue_details" rows="4" class="ui-input"></textarea>
      </ConfAdminField>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">Registration</h2>
      <ConfAdminField label="What the fee includes" hint="Shown in the fee table">
        <input v-model="form.fee_includes" class="ui-input" placeholder="Kit, certificate, lunch & refreshments" />
      </ConfAdminField>
      <ConfAdminField label="Registration note / terms" hint="Shown under the fee table">
        <textarea v-model="form.registration_note" rows="3" class="ui-input"></textarea>
      </ConfAdminField>
      <ConfAdminField label="Admin notification mobile" hint="Optional. Gets an SMS for every paid registration. Never shown publicly.">
        <input v-model="form.notify_phone" class="ui-input md:!w-80 md:shrink-0" placeholder="01XXXXXXXXX" />
      </ConfAdminField>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">Program &amp; awards notices</h2>
      <ConfAdminField label="Program pending notice" hint="Shown on the Program page, e.g. Day 2 awaiting confirmation. Leave empty to hide.">
        <textarea v-model="form.program_pending" rows="2" class="ui-input"></textarea>
      </ConfAdminField>
      <ConfAdminField label="Prizes & awards introduction" hint="Shown at the top of the Prizes & Awards page">
        <textarea v-model="form.awards_intro" rows="3" class="ui-input"></textarea>
      </ConfAdminField>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">Donation page</h2>
      <ConfAdminField label="Heading"><input v-model="form.donation.title" class="ui-input" /></ConfAdminField>
      <ConfAdminField label="Introduction"><textarea v-model="form.donation.intro" rows="3" class="ui-input"></textarea></ConfAdminField>
      <label class="flex items-center gap-2 text-sm font-semibold text-ink-900">
        <input v-model="form.donation.online_enabled" type="checkbox" class="size-4 accent-brand-600" /> Accept online donations (SSLCommerz)
      </label>
      <div>
        <div class="mb-2 flex items-center justify-between">
          <label class="text-sm font-semibold text-ink-900">The dream (funds)</label>
          <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="form.donation.dreams.push({ title: '', text: '', target: '' })"><i class="far fa-plus"></i> Add</button>
        </div>
        <div v-for="(d, i) in form.donation.dreams" :key="i" class="mb-2 space-y-2 rounded-xl border border-ink-200 p-3">
          <div class="grid gap-2 md:flex md:items-center">
            <input v-model="d.title" class="ui-input" placeholder="Title" />
            <input v-model="d.target" class="ui-input md:!w-48 md:shrink-0" placeholder="Target (BDT)" />
            <button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50" @click="form.donation.dreams.splice(i, 1)"><i class="far fa-times"></i></button>
          </div>
          <textarea v-model="d.text" rows="2" class="ui-input" placeholder="Description"></textarea>
        </div>
      </div>
      <div>
        <div class="mb-2 flex items-center justify-between">
          <label class="text-sm font-semibold text-ink-900">Giving levels</label>
          <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="form.donation.levels.push({ name: '', amount: '' })"><i class="far fa-plus"></i> Add</button>
        </div>
        <div v-for="(l, i) in form.donation.levels" :key="i" class="mb-2 grid gap-2 md:flex md:items-center">
          <input v-model="l.name" class="ui-input" placeholder="Friend" />
          <input v-model="l.amount" class="ui-input md:!w-48 md:shrink-0" placeholder="Minimum amount (BDT)" />
          <button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50" @click="form.donation.levels.splice(i, 1)"><i class="far fa-times"></i></button>
        </div>
        <input v-model="form.donation.levels_note" class="ui-input" placeholder="Note under the giving levels" />
      </div>
      <div class="grid gap-4 md:grid-cols-2">
        <ConfAdminField label="Account name"><input v-model="form.donation.bank.account_name" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="Bank / branch"><input v-model="form.donation.bank.bank_branch" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="Account no."><input v-model="form.donation.bank.account_no" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="Routing no."><input v-model="form.donation.bank.routing_no" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="bKash / Nagad merchant no."><input v-model="form.donation.bank.mobile_banking" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="At the venue"><input v-model="form.donation.venue_note" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="For queries" class="md:col-span-2"><input v-model="form.donation.contact" class="ui-input" placeholder="Name, role, mobile / email" /></ConfAdminField>
      </div>
      <div>
        <div class="mb-2 flex items-center justify-between">
          <label class="text-sm font-semibold text-ink-900">Our promise to donors</label>
          <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="form.donation.promises.push({ title: '', text: '' })"><i class="far fa-plus"></i> Add</button>
        </div>
        <div v-for="(p, i) in form.donation.promises" :key="i" class="mb-2 grid gap-2 md:flex md:items-center">
          <input v-model="p.title" class="ui-input md:!w-60 md:shrink-0" placeholder="Title" />
          <input v-model="p.text" class="ui-input" placeholder="Text" />
          <button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50" @click="form.donation.promises.splice(i, 1)"><i class="far fa-times"></i></button>
        </div>
      </div>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">Contact</h2>
      <div class="grid gap-4 md:grid-cols-2">
        <ConfAdminField label="Email"><input v-model="form.contact.email" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="Phone"><input v-model="form.contact.phone" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="Secretariat address" class="md:col-span-2">
          <textarea v-model="form.contact.address" rows="2" class="ui-input"></textarea>
        </ConfAdminField>
      </div>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-extrabold text-ink-900">FAQ</h2>
        <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="form.faq.push({ q: '', a: '' })"><i class="far fa-plus"></i> Add question</button>
      </div>
      <div v-for="(f, i) in form.faq" :key="i" class="space-y-2 rounded-xl border border-ink-200 p-3">
        <div class="grid gap-2 md:flex md:items-center">
          <input v-model="f.q" class="ui-input" placeholder="Question" />
          <button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50" @click="form.faq.splice(i, 1)"><i class="far fa-times"></i></button>
        </div>
        <textarea v-model="f.a" rows="2" class="ui-input" placeholder="Answer"></textarea>
      </div>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">SEO</h2>
      <ConfAdminField label="Page title"><input v-model="form.seo.title" class="ui-input" /></ConfAdminField>
      <ConfAdminField label="Description"><textarea v-model="form.seo.description" rows="2" class="ui-input"></textarea></ConfAdminField>
    </section>

    <div class="flex justify-end">
      <button type="submit" class="ui-btn-primary" :disabled="saving">
        <i class="far" :class="saving ? 'fa-spinner fa-spin' : 'fa-save'"></i> Save content
      </button>
    </div>
  </form>
  </div>
</template>
