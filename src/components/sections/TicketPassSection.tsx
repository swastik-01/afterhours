"use client";

import { useState } from "react";
import { Check, Minus, Plus, Ticket } from "lucide-react";
import { PASS_TIERS } from "@/data/afterhours";

export function TicketPassSection() {
  const [selectedTierId, setSelectedTierId] = useState(PASS_TIERS[0].id);
  const [quantity, setQuantity] = useState(1);
  const [lockerAdded, setLockerAdded] = useState(false);
  const [vinylAdded, setVinylAdded] = useState(false);
  const [attendeeName, setAttendeeName] = useState("");
  const [attendeeEmail, setAttendeeEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [passCode, setPassCode] = useState<string | null>(null);

  const selectedTier =
    PASS_TIERS.find((t) => t.id === selectedTierId) ?? PASS_TIERS[0];

  const totalEur =
    selectedTier.priceEur * quantity +
    (lockerAdded ? 12 : 0) +
    (vinylAdded ? 34 : 0);

  const handleIssuePass = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!attendeeName.trim() || attendeeName.trim().length < 2) {
      setErrorMsg("Enter attendee full name.");
      return;
    }
    if (!attendeeEmail.includes("@") || !attendeeEmail.includes(".")) {
      setErrorMsg("Enter a valid dispatch email address.");
      return;
    }
    const hash =
      1000 + ((attendeeName.length * 131 + selectedTier.priceEur * 7) % 8999);
    setPassCode(`AH-IX-${hash}`);
  };

  return (
    <section
      id="tickets"
      className="signal-grid scroll-mt-16 bg-bunker px-4 py-20 text-chalk sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-hairline pb-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-vermilion">
            CHAPTER 05 // SIGNAL ALLOCATION & PASSES
          </div>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,6vw,3.35rem)] font-extrabold uppercase leading-none tracking-tight">
            Claim transmission{" "}
            <span className="text-acid">credentials.</span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Pass Tier Cards + Add-Ons (7 cols) */}
          <div className="space-y-4 lg:col-span-7">
            {PASS_TIERS.map((tier) => {
              const active = tier.id === selectedTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  aria-pressed={active}
                  className={`flex w-full flex-col justify-between gap-4 border p-5 text-left transition-colors sm:flex-row sm:items-center sm:p-6 ${
                    active
                      ? "border-acid bg-asphalt"
                      : "border-hairline bg-asphalt/70 hover:border-chalk/40"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                      <span className={active ? "text-acid" : "text-vermilion"}>
                        {tier.code}
                      </span>
                      <span className="text-concrete-dim">
                        {tier.accessWindow}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-chalk">
                      {tier.name}
                    </h3>
                    <ul className="mt-2 space-y-1 text-xs text-concrete-dim">
                      {tier.perks.map((perk) => (
                        <li key={perk}>+ {perk}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex shrink-0 flex-col items-start sm:items-end">
                    <span
                      className={`font-display text-3xl font-extrabold tabular-nums ${
                        active ? "text-acid" : "text-chalk"
                      }`}
                    >
                      €{tier.priceEur}
                    </span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-concrete-dim">
                      {tier.availability}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Optional Add-Ons */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setLockerAdded((v) => !v)}
                aria-pressed={lockerAdded}
                className={`flex items-center justify-between border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] ${
                  lockerAdded
                    ? "border-acid bg-acid font-bold text-asphalt"
                    : "border-hairline bg-asphalt text-chalk hover:border-chalk/50"
                }`}
              >
                <span>72H Heated Locker</span>
                <span>+€12</span>
              </button>

              <button
                type="button"
                onClick={() => setVinylAdded((v) => !v)}
                aria-pressed={vinylAdded}
                className={`flex items-center justify-between border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] ${
                  vinylAdded
                    ? "border-acid bg-acid font-bold text-asphalt"
                    : "border-hairline bg-asphalt text-chalk hover:border-chalk/50"
                }`}
              >
                <span>180g Archive Double Vinyl</span>
                <span>+€34</span>
              </button>
            </div>
          </div>

          {/* Right Checkout / Credential Generator Form (5 cols) */}
          <div className="border border-hairline bg-asphalt p-6 sm:p-8 lg:col-span-5">
            {passCode ? (
              <div className="space-y-6 py-4">
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-acid bg-acid text-asphalt">
                    <Check className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid">
                    CREDENTIAL ISSUED // VALIDATED
                  </span>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
                    DIGITAL ENTRY BARCODE
                  </div>
                  <div className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-chalk">
                    {passCode}
                  </div>
                </div>

                {/* Stylized Industrial Barcode SVG */}
                <div className="border border-hairline bg-chalk p-4">
                  <svg
                    viewBox="0 0 280 54"
                    className="h-12 w-full"
                    aria-hidden="true"
                  >
                    {[
                      4, 12, 18, 28, 34, 46, 52, 60, 72, 82, 88, 98, 108, 114,
                      126, 134, 144, 152, 166, 174, 184, 194, 206, 214, 226,
                      236, 248, 258, 268,
                    ].map((x, idx) => (
                      <rect
                        key={x}
                        x={x}
                        y="2"
                        width={idx % 3 === 0 ? 5 : 2.5}
                        height="50"
                        fill="#09090B"
                      />
                    ))}
                  </svg>
                  <div className="mt-2 flex justify-between font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-asphalt">
                    <span>{attendeeName.toUpperCase()}</span>
                    <span>
                      {quantity}X {selectedTier.code} · €{totalEur}
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-concrete-dim">
                  Portfolio concept demonstration for{" "}
                  <strong className="text-chalk">{attendeeEmail}</strong>. No
                  financial transaction has been processed.
                </p>

                <button
                  type="button"
                  onClick={() => setPassCode(null)}
                  className="w-full border border-chalk py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-chalk hover:border-acid hover:text-acid"
                >
                  Allocate Another Pass
                </button>
              </div>
            ) : (
              <form onSubmit={handleIssuePass} className="space-y-5">
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
                      ALLOCATION SUMMARY
                    </div>
                    <div className="mt-1 font-display text-xl font-extrabold uppercase text-chalk">
                      {selectedTier.name}
                    </div>
                  </div>
                  <Ticket className="h-5 w-5 text-vermilion" />
                </div>

                <div className="flex items-center justify-between border border-hairline bg-bunker px-4 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
                    PASS QUANTITY
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease Quantity"
                      className="flex h-7 w-7 items-center justify-center border border-hairline text-chalk hover:border-acid"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center font-mono text-sm font-bold tabular-nums text-acid">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(6, q + 1))}
                      aria-label="Increase Quantity"
                      className="flex h-7 w-7 items-center justify-center border border-hairline text-chalk hover:border-acid"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ah-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim"
                  >
                    Attendee Legal Name
                  </label>
                  <input
                    id="ah-name"
                    type="text"
                    value={attendeeName}
                    onChange={(e) => setAttendeeName(e.target.value)}
                    placeholder="Soren K. Weber"
                    className="mt-2 w-full border border-hairline bg-bunker px-4 py-3 text-sm text-chalk placeholder:text-concrete-dim/50 focus:border-acid focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ah-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim"
                  >
                    Dispatch Email Address
                  </label>
                  <input
                    id="ah-email"
                    type="email"
                    value={attendeeEmail}
                    onChange={(e) => setAttendeeEmail(e.target.value)}
                    placeholder="listener@domain.org"
                    className="mt-2 w-full border border-hairline bg-bunker px-4 py-3 text-sm text-chalk placeholder:text-concrete-dim/50 focus:border-acid focus:outline-none"
                  />
                </div>

                <div className="flex items-baseline justify-between border-t border-hairline pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
                    TOTAL ALLOCATION
                  </span>
                  <span className="font-display text-3xl font-extrabold text-acid tabular-nums">
                    €{totalEur}
                  </span>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="border border-vermilion bg-vermilion/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-vermilion"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full border border-vermilion bg-vermilion py-4 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-asphalt transition-colors hover:border-acid hover:bg-acid"
                >
                  Issue Pass Credential
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
