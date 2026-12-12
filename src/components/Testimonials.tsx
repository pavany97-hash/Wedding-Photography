import Image from "next/image";
import {
  COLLABORATIONS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PORTFOLIO_ITEMS,
  THREADS_URL,
} from "@/data/portfolio";
import { ArrowUpRightIcon, InstagramIcon } from "./Icons";

export function Testimonials() {
  const instaPreview = [
    PORTFOLIO_ITEMS[1],
    PORTFOLIO_ITEMS[2],
    PORTFOLIO_ITEMS[3],
    PORTFOLIO_ITEMS[7],
  ];

  return (
    <section
      id="stories"
      className="relative border-t border-[#f5efe6]/8 bg-[#100e0c] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#c9a461]">
              Featured Collaborations &amp; Credits
            </p>
            <h2 className="section-headline mt-3 font-display font-normal text-[#f5efe6]">
              Trusted by Artists, Models &amp;{" "}
              <em className="italic text-[#c9a461]">Live Stages</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#b8afa3]">
            Real collaborations documented across concerts, celebrity promos,
            fashion shoots, and music reels on {INSTAGRAM_HANDLE}.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {COLLABORATIONS.map((item) => (
            <article
              key={item.id}
              className="scroll-reveal flex flex-col justify-between rounded-2xl border border-[#f5efe6]/10 bg-[#141210] p-7"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#c9a461]">
                  {item.role}
                </p>
                <h3 className="mt-3 font-display text-2xl font-normal text-[#f5efe6]">
                  {item.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#b8afa3]">
                  {item.note}
                </p>
              </div>
              <footer className="mt-7 border-t border-[#f5efe6]/10 pt-4">
                <p className="font-mono text-xs text-[#dfbc7a]">{item.handle}</p>
                <p className="mt-0.5 font-mono text-[11px] tracking-wider uppercase text-[#7f776b]">
                  {item.location}
                </p>
              </footer>
            </article>
          ))}
        </div>

        {/* Instagram Showcase Band */}
        <div className="scroll-reveal mt-16 overflow-hidden rounded-2xl border border-[#c9a461]/25 bg-gradient-to-r from-[#171410] via-[#12100d] to-[#171410] p-7 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[#c9a461]">
                <InstagramIcon className="h-4 w-4" />
                Live Feed &amp; Highlights
              </span>
              <h3 className="mt-3 font-display text-3xl font-normal text-[#f5efe6] sm:text-4xl">
                Explore More Shoots on{" "}
                <span className="italic text-[#dfbc7a]">
                  {INSTAGRAM_HANDLE}
                </span>
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#b8afa3]">
                Browse story highlights across Pre-Wedding, Portraits, Concert
                Stages, Rap Reels, and Travel Landscapes—updated directly by
                Pavan Yeddala.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#c9a461]/55 bg-[#c9a461]/12 px-6 py-3 text-xs font-semibold tracking-[0.15em] uppercase text-[#dfbc7a] transition-colors hover:bg-[#c9a461] hover:text-[#0a0908]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Open Instagram Profile</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <a
                  href={THREADS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#f5efe6]/15 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#b8afa3] transition-colors hover:border-[#c9a461]/50 hover:text-[#f5efe6]"
                >
                  <span>Threads</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {instaPreview.map((item) => (
                <a
                  key={item.id}
                  href={item.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${item.title} on Instagram`}
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-[#f5efe6]/12 bg-[#0a0908]"
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.subject}`}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    sizes="(max-width: 640px) 45vw, 180px"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#0a0908]/15 transition-opacity group-hover:bg-[#0a0908]/0"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
