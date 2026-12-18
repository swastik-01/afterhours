import Link from "next/link";

export function AfterhoursFooter() {
  return (
    <footer className="border-t border-hairline bg-asphalt px-4 py-14 text-chalk sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 border-b border-hairline pb-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="font-display text-3xl font-extrabold uppercase tracking-[0.04em] text-acid">
            AFTERHOURS // IX
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-concrete-dim">
            Seventy-two uninterrupted hours of concrete acoustics, modular
            synthesis, and stroboscopic light architecture across four tuned
            industrial chambers.
          </p>
          <p className="mt-4 border-l-2 border-vermilion pl-3 font-mono text-[10px] uppercase tracking-[0.18em] text-concrete-dim">
            Portfolio Concept Showcase · Fictional festival identity, roster,
            and acoustic telemetry built with WebGL & Next.js.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-acid">
            Chambers
          </div>
          <ul className="mt-3 space-y-2 font-mono text-xs uppercase tracking-[0.14em] text-concrete-dim">
            <li>01 // Turbine Hall · 1,800 Cap</li>
            <li>02 // Sub-Vault · 640 Cap</li>
            <li>03 // Quad Reactor · 420 Cap</li>
            <li>04 // Concrete Roof · 900 Cap</li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-acid">
            Signal Directory
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs uppercase tracking-[0.16em]">
            <Link
              href="/"
              className="border border-hairline px-3 py-2 text-chalk hover:border-acid hover:text-acid"
            >
              Frequency 3D
            </Link>
            <Link
              href="/lineup"
              className="border border-hairline px-3 py-2 text-chalk hover:border-acid hover:text-acid"
            >
              Full Roster
            </Link>
            <Link
              href="/posters"
              className="border border-hairline px-3 py-2 text-chalk hover:border-acid hover:text-acid"
            >
              Poster Engine
            </Link>
            <Link
              href="/tickets"
              className="border border-hairline px-3 py-2 text-chalk hover:border-acid hover:text-acid"
            >
              Pass Portal
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-[1440px] flex-col justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim sm:flex-row">
        <span>AFTERHOURS VOL. IX · 52.49°N · 13.48°E</span>
        <span>ZERO FLASH PHOTOGRAPHY · EAR PROTECTION ADVISED</span>
      </div>
    </footer>
  );
}
