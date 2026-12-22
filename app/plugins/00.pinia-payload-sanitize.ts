function cloneToPlainJson(value: any): any {
  if (Array.isArray(value)) {
    return value.map(cloneToPlainJson);
  }

  if (value && typeof value === "object") {
    const out: Record<string, any> = {};
    for (const [key, child] of Object.entries(value)) {
      out[key] = cloneToPlainJson(child);
    }
    return out;
  }

  return value;
}

export default defineNuxtPlugin((nuxtApp) => {
  // Nuxt payload may contain null-prototype objects (from devalue) which can
  // break Pinia hydration when it calls `obj.hasOwnProperty(...)`.
  const payload: any = nuxtApp.payload as any;
  if (payload?.pinia && typeof payload.pinia === "object") {
    payload.pinia = cloneToPlainJson(payload.pinia);
  }
});
