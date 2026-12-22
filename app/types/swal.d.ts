import type { swalFire } from "~/utils/swal";

type SwalApi = { fire: typeof swalFire };

declare module "#app" {
  interface NuxtApp {
    $swal: SwalApi;
  }
}
declare module "vue" {
  interface ComponentCustomProperties {
    $swal: SwalApi;
  }
}
export {};
