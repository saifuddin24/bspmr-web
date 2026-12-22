<script setup lang="ts">
const currentYear = new Date().getFullYear();
const route = useRoute();
const siteContentStore = useSiteContentStore();
const { data: siteContent } = await useAsyncData("footer-site-content", () =>
  siteContentStore.fetchSiteContent(),
);

const phone = computed(() => siteContent.value?.phone_number || "01958060780");
const whatsappPhone = computed(() => {
  const digits = String(phone.value).replace(/\D/g, "");
  return digits.startsWith("880") ? digits : `88${digits}`;
});
const email = computed(() => {
  if (route.path === "/journal" || route.path.startsWith("/journal/")) {
    return "journalbspmr@gmail.com";
  }
  return siteContent.value?.email || "bspmrcon@gmail.com";
});
const fbLink = computed(
  () =>
    siteContent.value?.fb_link ||
    "https://www.facebook.com/groups/1585757698700992/",
);
const ytLink = computed(
  () => siteContent.value?.yt_link || "https://www.youtube.com",
);

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Articles", to: "/articles/published" },
  { label: "Events", to: "/events" },
  { label: "Contact Us", to: "/contact" },
];
const companyLinks = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Return & Refund Policy", to: "/return-refund-policy" },
];
</script>

<template>
  <footer class="border-t-4 border-brand-600 bg-ink-950 text-ink-200">
    <div class="wrap grid gap-10 py-14 md:grid-cols-12">
      <div class="md:col-span-5">
        <div class="flex items-center gap-3">
          <img src="/logo.png" alt="BSPMR logo" class="size-12 rounded-full" />
          <div class="leading-tight">
            <p class="text-xl font-extrabold text-white">BSPMR</p>
            <p class="text-xs text-ink-300">Established 1995</p>
          </div>
        </div>
        <p class="mt-4 max-w-sm text-sm leading-relaxed text-ink-300">
          Bangladesh Society of Physical Medicine and Rehabilitation, the
          national body of PM&amp;R physicians.
        </p>
        <p class="mt-4 flex max-w-sm gap-2 text-sm text-ink-300">
          <i class="far fa-map-marker-alt mt-1 text-brand-400"></i>
          <span>
            Room:130, Block: C, Bangladesh Medical University, Shahbag,
            Dhaka-1000
          </span>
        </p>
        <div class="mt-5 flex gap-3">
          <a
            :href="fbLink"
            target="_blank"
            rel="noopener"
            aria-label="Facebook"
            class="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-600"
          >
            <i class="fab fa-facebook-f"></i>
          </a>
          <a
            :href="ytLink"
            target="_blank"
            rel="noopener"
            aria-label="YouTube"
            class="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-600"
          >
            <i class="fab fa-youtube"></i>
          </a>
        </div>
      </div>

      <div class="md:col-span-2">
        <h4 class="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li v-for="l in quickLinks" :key="l.to">
            <NuxtLink :to="l.to" class="text-ink-300 transition-colors hover:text-white">{{ l.label }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div class="md:col-span-2">
        <h4 class="text-sm font-bold uppercase tracking-wider text-white">Company</h4>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li v-for="l in companyLinks" :key="l.to">
            <NuxtLink :to="l.to" class="text-ink-300 transition-colors hover:text-white">{{ l.label }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div class="md:col-span-3">
        <h4 class="text-sm font-bold uppercase tracking-wider text-white">Contact</h4>
        <ul class="mt-4 space-y-3 text-sm">
          <li>
            <a :href="`tel:${phone}`" class="flex items-center gap-3 text-ink-300 transition-colors hover:text-white">
              <i class="far fa-phone-alt w-4 text-brand-400"></i>{{ phone }}
            </a>
          </li>
          <li>
            <a :href="`https://wa.me/${whatsappPhone}`" target="_blank" rel="noopener" class="flex items-center gap-3 text-ink-300 transition-colors hover:text-white">
              <i class="fab fa-whatsapp w-4 text-brand-400"></i>{{ phone }}
            </a>
          </li>
          <li>
            <a :href="`mailto:${email}`" class="flex items-center gap-3 break-all text-ink-300 transition-colors hover:text-white">
              <i class="far fa-envelope w-4 text-brand-400"></i>{{ email }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="wrap py-6">
        <div class="rounded-xl bg-white p-3">
          <img
            class="mx-auto md:hidden"
            src="https://securepay.sslcommerz.com/public/image/SSLCommerz-Pay-With-logo-All-Size-04.png"
            alt="Mobile Payment Logo"
          />
          <img
            class="mx-auto hidden md:block"
            src="https://securepay.sslcommerz.com/public/image/SSLCommerz-Pay-With-logo-All-Size-01.png"
            alt="Desktop Payment Logo"
          />
        </div>
      </div>
    </div>

    <div class="border-t border-white/10 bg-black/20">
      <div class="wrap flex flex-col items-center justify-between gap-2 py-4 text-xs text-ink-300 md:flex-row">
        <p>© {{ currentYear }} bspmr.org. All rights reserved.</p>
        <p>
          Developed by
          <a href="https://medigeneit.com" target="_blank" rel="noopener" class="font-semibold text-white hover:underline">Medigene IT</a>
        </p>
        <a href="tel:+8801714109492">Helpline: <strong class="text-white">01714-109492</strong></a>
      </div>
    </div>
  </footer>
</template>
