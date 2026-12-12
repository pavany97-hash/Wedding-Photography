"use client";

import { PACKAGE_TIERS } from "@/data/portfolio";
import { ArrowRightIcon, CheckIcon } from "./Icons";

interface PackagesProps {
  selectedPackage: string;
  onSelectPackage: (packageName: string) => void;
}

export function Packages({
  selectedPackage,
  onSelectPackage,
}: PackagesProps) {
  return (
    <section
      id="packages"
      className="relative border-t border-[#f5efe6]/8 bg-[#0a0908] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#c9a461]">
            Commissions &amp; Investment
          </p>
          <h2 className="section-headline mt-3 font-display font-normal text-[#f5efe6]">
            Curated Collections for{" "}
            <em className="italic text-[#c9a461]">Every Chapter</em>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#b8afa3] sm:text-base">
            Every collection is customizable for multi-venue celebrations,
            destination travel, or intimate elopements. Select a tier below to
            pre-fill your inquiry.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGE_TIERS.map((tier) => {
            const isSelected = selectedPackage === tier.name;
            const highlight = tier.featured || isSelected;

            return (
              <article
                key={tier.id}
                className={`scroll-reveal relative flex flex-col justify-between rounded-2xl border p-7 transition-colors duration-300 sm:p-8 ${
                  highlight
                    ? "border-[#c9a461]/70 bg-gradient-to-b from-[#1b1712] to-[#12100d] shadow-[0_24px_60px_-24px_rgba(201,164,97,0.22)]"
                    : "border-[#f5efe6]/12 bg-[#141210] hover:border-[#c9a461]/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c9a461]">
                      {tier.subtitle}
                    </span>
                    {tier.featured && (
                      <span className="rounded-full bg-[#c9a461] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#0a0908]">
                        Most Requested
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-normal text-[#f5efe6]">
                    {tier.name}
                  </h3>

                  <p className="mt-4 font-display text-3xl font-medium text-[#dfbc7a]">
                    {tier.investment}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#7f776b]">
                    {tier.duration}
                  </p>

                  <p className="mt-5 border-t border-[#f5efe6]/10 pt-5 text-sm leading-relaxed text-[#b8afa3]">
                    {tier.idealFor}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {tier.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#f5efe6]/90"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a461]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(tier.name)}
                    className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase transition-colors ${
                      highlight
                        ? "bg-[#c9a461] text-[#0a0908] hover:bg-[#dfbc7a]"
                        : "border border-[#f5efe6]/20 bg-transparent text-[#f5efe6] hover:border-[#c9a461] hover:bg-[#c9a461]/10"
                    }`}
                  >
                    <span>
                      {isSelected ? "Selected — Complete Inquiry" : "Select Collection"}
                    </span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
