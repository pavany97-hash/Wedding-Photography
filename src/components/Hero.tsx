import Image from "next/image";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, InstagramIcon } from "./Icons";

const CREDENTIALS = [
  { metric: "265+ Works", label: "Curated Instagram Archive" },
  { metric: "6 Genres", label: "Portraits · Concerts · Pre-Weddings" },
  { metric: "Bengaluru & AP", label: "Primary Studio Hubs" },
  { metric: "48 hrs", label: "Express Preview Gallery" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92dvh] flex-col justify-end overflow-hidden bg-[#0a0908] pt-28"
    >
      {/* Full-bleed LCP photograph from @pavanykphotographyofficial */}
      <div className="absolute inset-0">
        <Image
          src="/images/ig/mangli-concert.webp"
          alt="Live concert stage photography by Pavan Yeddala featuring Mangli performing under atmospheric blue beams"
          fill
          preload
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          className="object-cover object-[72%_22%] sm:object-[68%_22%]"
        />
        {/* Layered editorial obsidian vignettes for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0a0908] via-[#0a0908]/82 to-[#0a0908]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-[#0a0908]/65"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#c9a461]/35 bg-[#141210]/80 px-4 py-1.5 backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#c9a461]"
            />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#dfbc7a]">
              Pavan Yeddala · Photographer &amp; Filmmaker
            </span>
          </div>

          <h1 className="hero-headline font-display font-normal text-[#f5efe6]">
            Frames Charged With{" "}
            <em className="font-normal italic text-[#c9a461]">
              Light, Motion &amp; Soul.
            </em>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#b8afa3] sm:text-lg">
            Editorial model portfolios, live concerts, vibrant pub nightlife,
            and candid pre-wedding storytelling by{" "}
            <span className="text-[#f5efe6]">Pavan Yeddala</span> across
            Bengaluru and Andhra Pradesh.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#inquire"
              className="group inline-flex items-center gap-3 rounded-full bg-[#c9a461] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#0a0908] transition-colors hover:bg-[#dfbc7a]"
            >
              Book a Shoot
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#f5efe6]/25 bg-[#141210]/65 px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#f5efe6] backdrop-blur-sm transition-colors hover:border-[#c9a461]/60 hover:bg-[#1c1915]"
            >
              View Real Portfolio
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-2 py-2 text-xs tracking-wider text-[#b8afa3] transition-colors hover:text-[#c9a461]"
            >
              <InstagramIcon className="h-4 w-4 text-[#c9a461]" />
              <span>{INSTAGRAM_HANDLE}</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom editorial trust strip */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#f5efe6]/12 pt-7 sm:grid-cols-4">
          {CREDENTIALS.map((item) => (
            <div key={item.label}>
              <p className="font-display text-2xl font-medium text-[#f5efe6] sm:text-3xl">
                {item.metric}
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-[0.14em] uppercase text-[#7f776b]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
