import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/portfolio";
import { ArrowUpRightIcon, InstagramIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-[#f5efe6]/10 bg-[#070605] py-14">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c9a461]/45 font-display text-sm tracking-[0.18em] text-[#c9a461]">
              PYK
            </span>
            <div>
              <p className="font-display text-xl tracking-[0.14em] uppercase text-[#f5efe6]">
                Pavan Yeddala Photography
              </p>
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#7f776b]">
                Portraits · Concerts · Nightlife · Pre-Weddings
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-xs leading-relaxed text-[#7f776b]">
            Available across Bengaluru, Sullurpeta, Andhra Pradesh, Hyderabad,
            Chennai, and destination bookings across India.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <div className="flex flex-wrap items-center gap-6 text-xs tracking-[0.15em] uppercase text-[#b8afa3]">
            <a href="#portfolio" className="transition-colors hover:text-[#c9a461]">
              Portfolio
            </a>
            <a href="#story" className="transition-colors hover:text-[#c9a461]">
              The Studio
            </a>
            <a href="#packages" className="transition-colors hover:text-[#c9a461]">
              Investment
            </a>
            <a href="#inquire" className="transition-colors hover:text-[#c9a461]">
              Inquire
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#dfbc7a] transition-colors hover:text-[#f5efe6]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              <span>{INSTAGRAM_HANDLE}</span>
              <ArrowUpRightIcon className="h-3 w-3" />
            </a>
          </div>
          <p className="font-mono text-[11px] text-[#7f776b]">
            © 2026 Pavan Yeddala Photography. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
