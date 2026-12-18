"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";

export function RouteTransitionVeil() {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const [transitionKey, setTransitionKey] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const raf = requestAnimationFrame(() => setTransitionKey(pathname));
    const timer = setTimeout(() => setTransitionKey(null), 420);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [pathname, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {transitionKey && (
        <motion.div
          key={transitionKey}
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "top" }}
          className="pointer-events-none fixed inset-0 z-50 flex items-end border-b-4 border-acid bg-asphalt px-6 pb-8"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-acid">
            ROUTING SIGNAL // {transitionKey === "/" ? "FREQUENCY_HOME" : transitionKey.toUpperCase()}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
