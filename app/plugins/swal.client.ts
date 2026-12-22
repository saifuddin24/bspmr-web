export default defineNuxtPlugin(() => ({
  provide: { swal: { fire: swalFire } },
}));
