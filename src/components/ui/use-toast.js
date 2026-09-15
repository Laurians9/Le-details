import { useEffect, useState } from "react";

// Lengvasvorė toast sistema (be Radix). Suderinama su shadcn/ui API:
// const { toast } = useToast(); toast({ title, description, variant })

let listeners = [];
let toasts = [];
let counter = 0;

function emit() {
  const snapshot = [...toasts];
  listeners.forEach((listener) => listener(snapshot));
}

export function toast({ title, description, variant = "default", duration = 4000 }) {
  const id = ++counter;
  toasts = [...toasts, { id, title, description, variant }];
  emit();

  const timer = setTimeout(() => {
    dismiss(id);
  }, duration);

  return { id, dismiss: () => { clearTimeout(timer); dismiss(id); } };
}

export function dismiss(id) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

export function useToast() {
  const [state, setState] = useState(toasts);

  useEffect(() => {
    listeners.push(setState);
    return () => {
      listeners = listeners.filter((l) => l !== setState);
    };
  }, []);

  return { toast, dismiss, toasts: state };
}
