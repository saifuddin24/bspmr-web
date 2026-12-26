<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const conference = inject<Ref<any>>("conference")!;
const reload = inject<() => Promise<void>>("reloadConference")!;
const { api, base, upload, imageUrl, errorMessage } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const saved = conference.value.content || {};
const form = reactive({
  name: "", short_name: "", tagline: "", about: "", latest_issue: "", call_for_papers: "", submit_url: "", email: "", website: "", qr_image: null as string | null, cover_image: null as string | null,
  ...(saved.journal ?? {}),
  features: (saved.journal?.features ?? []).join("\n"),
  article_types: (saved.journal?.article_types ?? []).join("\n"),
  issue_contents: [...(saved.journal?.issue_contents ?? [])] as { type: string; title: string }[],
  editors: (saved.journal?.editors ?? []).map((e: any) => ({ photo: null, ...e })) as { name: string; role: string; photo: string | null }[],
});

const toList = (text: string) => text.split("\n").map((line) => line.trim()).filter(Boolean);

const uploadingIndex = ref<number | null>(null);
async function onPhoto(event: Event, index: number) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  uploadingIndex.value = index;
  try {
    form.editors[index].photo = await upload(file, "committee");
  } catch (error) {
    $swal.fire("Upload failed", errorMessage(error), "error");
  } finally {
    uploadingIndex.value = null;
    input.value = "";
  }
}

function moveEditor(index: number, step: number) {
  const target = index + step;
  if (target < 0 || target >= form.editors.length) return;
  const [item] = form.editors.splice(index, 1);
  form.editors.splice(target, 0, item);
}

const initialsOf = (name: string) =>
  name.replace(/^(prof|dr|md)\.?\s+/gi, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

const saving = ref(false);
async function save() {
  saving.value = true;
  try {
    const journal = JSON.parse(JSON.stringify(form));
    journal.features = toList(form.features);
    journal.article_types = toList(form.article_types);
    const content = { ...saved, journal };
    await api.put(`${base}/conferences/${conference.value.id}/content`, { content });
    toast.success("Journal page saved");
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
    <ConfAdminHead title="Journal page" subtitle="Journal details and editorial board shown on the public conference website." />
  <form class="space-y-6" @submit.prevent="save">
    <section class="ui-card space-y-5 p-5 md:p-8">
      <h2 class="text-lg font-extrabold text-ink-900">Journal page</h2>
      <div class="grid gap-4 md:grid-cols-2">
        <ConfAdminField label="Journal name" class="md:col-span-2"><input v-model="form.name" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="Short name"><input v-model="form.short_name" class="ui-input" placeholder="BJPMR" /></ConfAdminField>
        <ConfAdminField label="Latest issue"><input v-model="form.latest_issue" class="ui-input" placeholder="Volume 2 · Issue 1 · January–June 2026" /></ConfAdminField>
        <ConfAdminField label="Tagline" class="md:col-span-2"><input v-model="form.tagline" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="About the journal" class="md:col-span-2"><textarea v-model="form.about" rows="4" class="ui-input"></textarea></ConfAdminField>
        <ConfAdminField label="Key features" hint="One per line"><textarea v-model="form.features" rows="4" class="ui-input"></textarea></ConfAdminField>
        <ConfAdminField label="Article types accepted" hint="One per line"><textarea v-model="form.article_types" rows="4" class="ui-input"></textarea></ConfAdminField>
        <ConfAdminField label="Call for papers" class="md:col-span-2"><textarea v-model="form.call_for_papers" rows="3" class="ui-input"></textarea></ConfAdminField>
        <ConfAdminField label="Submission link"><input v-model="form.submit_url" class="ui-input" placeholder="https://www.banglajol.info" /></ConfAdminField>
        <ConfAdminField label="Journal email"><input v-model="form.email" class="ui-input" /></ConfAdminField>
        <ConfAdminField label="Website"><input v-model="form.website" class="ui-input" /></ConfAdminField>
      </div>
      <div class="grid gap-4 md:grid-cols-2">
        <ConfAdminImageUpload v-model="form.cover_image" folder="covers" label="Latest issue cover" />
        <ConfAdminImageUpload v-model="form.qr_image" folder="covers" label="QR code (Scan to visit BSPMR & BJPMR)" />
      </div>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-extrabold text-ink-900">In this issue</h2>
        <button type="button" class="text-sm font-bold text-brand-700 hover:underline" @click="form.issue_contents.push({ type: 'Original', title: '' })"><i class="far fa-plus"></i> Add article</button>
      </div>
      <div v-for="(a, i) in form.issue_contents" :key="i" class="grid gap-2 md:flex md:items-center">
        <input v-model="a.type" class="ui-input md:!w-40 md:shrink-0" placeholder="Original" />
        <input v-model="a.title" class="ui-input" placeholder="Article title" />
        <button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50" @click="form.issue_contents.splice(i, 1)"><i class="far fa-times"></i></button>
      </div>
    </section>

    <section class="ui-card space-y-5 p-5 md:p-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-extrabold text-ink-900">Editorial board</h2>
          <p class="text-xs text-ink-500">Shown in this order on the public Journal page. Use the arrows to reorder.</p>
        </div>
        <button type="button" class="ui-btn-outline !py-2" @click="form.editors.push({ name: '', role: '', photo: null })">
          <i class="far fa-plus"></i> Add editor
        </button>
      </div>

      <UiEmpty v-if="!form.editors.length" icon="fa-user-edit" message='No editors yet. Click "Add editor".' />

      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="(e, i) in form.editors" :key="i" class="flex gap-4 rounded-xl border border-ink-200 bg-white p-4">
          <div class="flex shrink-0 flex-col items-center gap-2">
            <label class="group relative block size-20 cursor-pointer overflow-hidden rounded-full border-2 border-brand-100 bg-brand-50" title="Upload photo">
              <img v-if="e.photo" :src="imageUrl(e.photo) || undefined" class="size-full object-cover" alt="" />
              <span v-else class="flex size-full items-center justify-center text-xl font-bold text-brand-700">{{ initialsOf(e.name) || "?" }}</span>
              <span class="absolute inset-0 flex items-center justify-center bg-ink-950/50 text-white transition-opacity" :class="uploadingIndex === i ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'">
                <i class="far" :class="uploadingIndex === i ? 'fa-spinner fa-spin' : 'fa-camera'"></i>
              </span>
              <input type="file" accept="image/*" class="hidden" :disabled="uploadingIndex === i" @change="onPhoto($event, i)" />
            </label>
            <button v-if="e.photo" type="button" class="text-xs font-bold text-red-600 hover:underline" @click="e.photo = null">Remove photo</button>
            <span v-else class="text-xs text-ink-400">Click to upload</span>
          </div>

          <div class="min-w-0 flex-1 space-y-2">
            <input v-model="e.name" class="ui-input" placeholder="Name, e.g. Prof. Dr. ..." />
            <input v-model="e.role" class="ui-input" placeholder="Role, e.g. Editor-in-Chief" />
            <div class="flex items-center justify-between pt-1 text-sm">
              <span class="flex gap-1">
                <button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" :disabled="i === 0" aria-label="Move up" title="Move up" @click="moveEditor(i, -1)"><i class="far fa-arrow-up"></i></button>
                <button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" :disabled="i === form.editors.length - 1" aria-label="Move down" title="Move down" @click="moveEditor(i, 1)"><i class="far fa-arrow-down"></i></button>
              </span>
              <button type="button" class="font-bold text-red-600 hover:underline" @click="form.editors.splice(i, 1)"><i class="far fa-trash"></i> Remove</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="flex justify-end">
      <button type="submit" class="ui-btn-primary" :disabled="saving">
        <i class="far" :class="saving ? 'fa-spinner fa-spin' : 'fa-save'"></i> Save journal page
      </button>
    </div>
  </form>
  </div>
</template>
