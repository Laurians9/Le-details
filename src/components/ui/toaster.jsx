import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useToast } from "./use-toast";

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2 max-w-[calc(100vw-2rem)] w-96">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`glass-strong rounded-sm p-4 pr-10 relative shadow-lg ${
              t.variant === "destructive" ? "border-destructive/40" : "border-primary/20"
            }`}
          >
            {t.title && (
              <p className="font-heading font-semibold text-sm text-foreground tracking-wide">
                {t.title}
              </p>
            )}
            {t.description && (
              <p className="text-sm font-body text-muted-foreground mt-1">{t.description}</p>
            )}
            <button
              onClick={() => dismiss(t.id)}
              className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Uždaryti"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default Toaster;
