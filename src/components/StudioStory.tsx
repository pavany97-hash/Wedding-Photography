import Image from "next/image";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/portfolio";
import { ArrowUpRightIcon, InstagramIcon } from "./Icons";

const PILLARS = [
  {
    index: "01",
    title: "Portraits, Models & Personal Brands",
    description:
      "Crisp subject separation, natural confidence coaching, and rich outdoor or editorial lighting designed to make models, artists, and professionals stand out effortlessly.",
  },
  {
    index: "02",
    title: "Concerts, Pubs & Live Celebrations",
    description:
      "Fast low-light prime and telephoto mastery for live music stages, pub nightlife, and energetic celebrations—capturing atmosphere without disrupting the moment.",
  },
  {
    index: "03",
    title: "Pre-Weddings, Weddings & Reels",
    description:
      "Combining candid photography with filmmaker motion reels so couples, performers, and brands receive both timeless stills and share-ready visual stories.",
  },
];

export function StudioStory() {
  return (
    <section
      id="story"
      className="relative border-t border-[#f5efe6]/8 bg-[#100e0c] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        {/* Real Portrait of Pavan Yeddala */}
        <div className="scroll-reveal relative mx-auto w-full max-w-md lg:mx-0">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-2xl border border-[#c9a461]/25"
          />
          <div className="relative overflow-hidden rounded-2xl border border-[#f5efe6]/12 bg-[#141210]">
            <Image
              src="/images/ig/pavan-portrait.webp"
              alt="Pavan Yeddala on location with his Canon DSLR and telephoto prime lens in Bengaluru"
              width={1440}
              height={1440}
              loading="lazy"
              sizes="(max-width: 1024px) 90vw, 440px"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="border-t border-[#f5efe6]/10 bg-[#141210]/95 px-6 py-4">
              <p className="font-display text-xl text-[#f5efe6]">
                Pavan Yeddala · Photographer &amp; Filmmaker
              </p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#c9a461] transition-colors hover:text-[#dfbc7a]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>{INSTAGRAM_HANDLE}</span>
                <ArrowUpRightIcon className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Manifesto & Pillars */}
        <div className="scroll-reveal">
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#c9a461]">
            Behind The Lens · Bengaluru &amp; Andhra Pradesh
          </p>
          <h2 className="section-headline mt-3 font-display font-normal text-[#f5efe6]">
            Versatile Craft From{" "}
            <em className="italic text-[#c9a461]">Stage Lights to Quiet Glances</em>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#b8afa3]">
            Whether framing a live concert in Sullurpeta, a model portfolio in
            JP Nagar, an after-hours pub set at Orion Mall, or an intimate
            pre-wedding dance,{" "}
            <span className="text-[#f5efe6]">Pavan Yeddala</span> brings fast
            telephoto precision, bold color contrast, and calm creative
            direction to every commission.
          </p>

          <div className="mt-10 divide-y divide-[#f5efe6]/10 border-y border-[#f5efe6]/10">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="grid grid-cols-[44px_1fr] gap-4 py-6"
              >
                <span className="font-mono text-xs tracking-[0.2em] text-[#c9a461]">
                  {pillar.index}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-normal text-[#f5efe6]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b8afa3]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
