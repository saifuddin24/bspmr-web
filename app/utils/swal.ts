import { reactive } from "vue";

export type SwalOptions = {
  title?: string;
  text?: string;
  html?: string;
  icon?: "success" | "error" | "warning" | "info" | "question";
  imageUrl?: string;
  input?: "text" | "textarea" | "email" | "number" | "password";
  inputLabel?: string;
  inputPlaceholder?: string;
  inputValue?: string;
  showCancelButton?: boolean;
  showConfirmButton?: boolean;
  confirmButtonText?: string;
  cancelButtonText?: string;
  allowOutsideClick?: boolean;
  timer?: number;
  preConfirm?: (value?: any) => any;
  [key: string]: any; // পুরনো কোডের বাকি অপশন (confirmButtonColor ইত্যাদি) ক্ষতি করবে না
};

export type SwalResult = {
  isConfirmed: boolean;
  isDenied: boolean;
  isDismissed: boolean;
  value?: any;
};

type SwalItem = { opts: SwalOptions; resolve: (r: SwalResult) => void };

export const swalState = reactive<{
  current: SwalItem | null;
  queue: SwalItem[];
}>({
  current: null,
  queue: [],
});

// sweetalert2-র `$swal.fire(...)` এর সাথে একই API
export function swalFire(
  arg: SwalOptions | string,
  text?: string,
  icon?: SwalOptions["icon"],
): Promise<SwalResult> {
  const opts: SwalOptions =
    typeof arg === "string" ? { title: arg, text, icon } : arg;
  return new Promise((resolve) => {
    const item: SwalItem = {
      opts,
      resolve: (r) => {
        resolve(r);
        swalState.current = swalState.queue.shift() ?? null;
      },
    };
    if (swalState.current) swalState.queue.push(item);
    else swalState.current = item;
  });
}
