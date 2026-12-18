"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Radio, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useFestival } from "@/context/FestivalContext";

const NAV_ITEMS = [
  { code: "01", label: "Signal", href: "/" },
  { code: "02", label: "Lineup", href: "/lineup" },
  { code: "03", label: "Posters", href: "/posters" },
  { code: "04", label: "Passes", href: "/tickets" },
];

export function SignalNav() {
  const pathname = usePathname();
  const { activePreset, savedSetIds } = useFestival();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-asphalt/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-8 lg:px-10">
          {/* Brand + Live Signal Indicator */}
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="AFTERHOURS Festival Home"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center border border-acid bg-acid text-asphalt">
              <Radio className="h-3.5 w-3.5" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold uppercase tracking-[0.06em] text-chalk sm:text-xl">
                AFTERHOURS
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-concrete-dim">
                VOL. IX // 72H TRANSMISSION
              </span>
            </div>
          </Link>

          {/* Desktop Center Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center border border-hairline bg-bunker md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border-r border-hairline px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors last:border-r-0 ${
                    active
                      ? "bg-acid font-bold text-asphalt"
                      : "text-chalk hover:bg-steel hover:text-acid"
                  }`}
                >
                  <span className={active ? "opacity-70" : "text-acid"}>
                    {item.code}.
                  </span>{" "}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Telemetry Badge + Ticket CTA */}
          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-2 border border-hairline bg-bunker px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-concrete-dim xl:flex">
              <span
                className="h-2 w-2"
                style={{ backgroundColor: activePreset.accent }}
              />
              <span>{activePreset.shortLabel}</span>
              <span className="text-hairline">|</span>
              <span className="text-chalk">ORDER ({savedSetIds.length})</span>
            </div>

            <Link
              href="/#tickets"
              className="hidden border border-vermilion bg-vermilion px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-asphalt transition-colors hover:border-acid hover:bg-acid sm:inline-flex"
            >
              Acquire Pass
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="afterhours-mobile-drawer"
              aria-label={open ? "Close Menu" : "Open Menu"}
              className="inline-flex h-9 w-9 items-center justify-center border border-chalk/30 text-chalk hover:border-acid hover:text-acid md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="afterhours-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-asphalt px-5 pb-8 pt-24 text-chalk md:hidden"
          >
            <nav className="flex flex-col border-t border-hairline">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-hairline py-5 font-display text-3xl font-extrabold uppercase tracking-tight hover:text-acid"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-acid">
                    [{item.code}]
                  </span>
                </Link>
              ))}
              <Link
                href="/#timetable"
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-hairline py-5 font-display text-3xl font-extrabold uppercase tracking-tight text-vermilion"
              >
                <span>Timetable ({savedSetIds.length})</span>
                <span className="font-mono text-xs">[05]</span>
              </Link>
            </nav>

            <div className="border border-hairline bg-bunker p-4 font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
              DOCKLAND SECTOR IX // CONCEPT AUDIO-VISUAL FESTIVAL
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
