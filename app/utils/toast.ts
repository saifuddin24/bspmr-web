import { reactive } from "vue";

export type ToastType = "success" | "error" | "info" | "warning";
export type ToastItem = {
  id: number;
  type: ToastType;
  message: string;
  description?: string;
};

export const toastState = reactive<{ items: ToastItem[] }>({ items: [] });

type ToastOpts = { duration?: number; description?: string };

function push(type: ToastType, message: string, opts: ToastOpts = {}) {
  if (import.meta.server) return; // server-এ state শেয়ার হয়ে যাবে, তাই বাদ
  const id = Date.now() + Math.random();
  toastState.items.push({
    id,
    type,
    message: String(message ?? ""),
    description: opts.description,
  });
  setTimeout(() => {
    toastState.items = toastState.items.filter((t) => t.id !== id);
  }, opts.duration ?? 4000);
}

// vue-sonner-এর `toast.success(...)` / `toast.error(...)` এর সাথে একই API
export const toast = Object.assign(
  (message: string, opts?: ToastOpts) => push("info", message, opts),
  {
    success: (m: string, o?: ToastOpts) => push("success", m, o),
    error: (m: string, o?: ToastOpts) => push("error", m, o),
    info: (m: string, o?: ToastOpts) => push("info", m, o),
    warning: (m: string, o?: ToastOpts) => push("warning", m, o),
  },
);
