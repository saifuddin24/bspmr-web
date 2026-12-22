<script setup lang="ts">
// তথ্য আগের contact.vue-র মতোই
const address =
  "Room:130, Block: C, Bangladesh Medical University, Shahbag, Dhaka-1000";
const phone = "01958060780";
const whatsappNumber = "8801958060780";
const email = "bspmrcon@gmail.com";
</script>

<template>
  <div class="grid gap-6 md:grid-cols-3">
    <div class="ui-card p-6 text-center md:p-8">
      <span class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600">
        <i class="far fa-map-marker-alt"></i>
      </span>
      <h2 class="mt-4 text-lg font-bold text-ink-950">Address</h2>
      <p class="mt-2 text-sm leading-relaxed text-ink-600">{{ address }}</p>
    </div>

    <div class="ui-card p-6 text-center md:p-8">
      <span class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600">
        <i class="far fa-phone-alt"></i>
      </span>
      <h2 class="mt-4 text-lg font-bold text-ink-950">Phone &amp; WhatsApp</h2>
      <div class="mt-2 flex flex-col gap-1 text-sm">
        <a :href="`tel:${phone}`" class="font-semibold text-brand-700 transition-colors hover:text-brand-800">{{ phone }}</a>
        <a
          :href="`https://wa.me/${whatsappNumber}`"
          target="_blank"
          rel="noopener"
          class="font-semibold text-brand-700 transition-colors hover:text-brand-800"
        >
          WhatsApp: {{ phone }}
        </a>
      </div>
    </div>

    <div class="ui-card p-6 text-center md:p-8">
      <span class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600">
        <i class="far fa-envelope"></i>
      </span>
      <h2 class="mt-4 text-lg font-bold text-ink-950">Email</h2>
      <a
        :href="`mailto:${email}`"
        class="mt-2 inline-block break-all text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
      >
        {{ email }}
      </a>
    </div>
  </div>
</template>
