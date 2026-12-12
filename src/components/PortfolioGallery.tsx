"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio";
import { attachDialogBehavior, closeDialogAnimated } from "@/lib/dialogHelpers";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CameraApertureIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  InstagramIcon,
} from "./Icons";

interface PortfolioGalleryProps {
  onInquireWithPackage: (packageName: string) => void;
}

export function PortfolioGallery({
  onInquireWithPackage,
}: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<
    "All" | PortfolioCategory
  >("All");
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory !== "All") {
      return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
    }
    if (showAllArchive) return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.featuredInAll);
  }, [activeCategory, showAllArchive]);

  const activeIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredItems.findIndex((item) => item.id === selectedId);
  }, [filteredItems, selectedId]);

  const selectedItem: PortfolioItem | null =
    activeIndex >= 0 ? filteredItems[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    void closeDialogAnimated(dialogRef.current, () => setSelectedId(null));
  }, []);

  const openLightbox = (id: string) => {
    setSelectedId(id);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const showPrev = useCallback(() => {
    if (filteredItems.length <= 1 || activeIndex < 0) return;
    const prevIndex =
      (activeIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedId(filteredItems[prevIndex].id);
  }, [activeIndex, filteredItems]);

  const showNext = useCallback(() => {
    if (filteredItems.length <= 1 || activeIndex < 0) return;
    const nextIndex = (activeIndex + 1) % filteredItems.length;
    setSelectedId(filteredItems[nextIndex].id);
  }, [activeIndex, filteredItems]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return attachDialogBehavior(dialog, () => setSelectedId(null));
  }, []);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem, showNext, showPrev]);

  const handleInquireFromLightbox = (packageSuggestion: string) => {
    closeLightbox();
    onInquireWithPackage(packageSuggestion);
  };

  const handleToggleArchive = () => {
    if (showAllArchive) {
      setShowAllArchive(false);
      requestAnimationFrame(() => {
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        sectionRef.current?.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
      });
      return;
    }
    setShowAllArchive(true);
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative scroll-mt-16 border-t border-[#f5efe6]/8 bg-[#0a0908] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#c9a461]">
              From @pavanykphotographyofficial · Real Archive
            </p>
            <h2 className="section-headline mt-3 font-display font-normal text-[#f5efe6]">
              Selected Works Across{" "}
              <em className="italic text-[#c9a461]">Stage, Street &amp; Story</em>
            </h2>
          </div>

          {/* Category filter bar */}
          <div
            role="tablist"
            aria-label="Filter portfolio by photography category"
            className="flex flex-wrap gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? PORTFOLIO_ITEMS.length
                  : PORTFOLIO_ITEMS.filter((i) => i.category === category)
                      .length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs tracking-wider uppercase transition-colors ${
                    isActive
                      ? "border-[#c9a461] bg-[#c9a461]/15 text-[#f5efe6]"
                      : "border-[#f5efe6]/12 bg-[#141210] text-[#b8afa3] hover:border-[#c9a461]/40 hover:text-[#f5efe6]"
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[10px] text-[#7f776b]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

          {/* Asymmetric editorial gallery grid */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="scroll-reveal group break-inside-avoid overflow-hidden rounded-2xl border border-[#f5efe6]/10 bg-[#141210] transition-colors duration-300 hover:border-[#c9a461]/45"
            >
              <button
                type="button"
                onClick={() => openLightbox(item.id)}
                className="block w-full text-left focus-visible:outline-offset-[-2px]"
                aria-label={`View ${item.title} — ${item.subject} in lightbox`}
              >
                <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.subject} photographed at ${item.location}`}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/80 via-transparent to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <span className="absolute top-4 left-4 rounded-full border border-[#f5efe6]/20 bg-[#0a0908]/75 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[#dfbc7a] backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-display text-2xl font-normal text-[#f5efe6] transition-colors group-hover:text-[#c9a461]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs tracking-wide text-[#b8afa3]">
                      {item.subject} · {item.location}
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 rounded-full border border-[#f5efe6]/12 px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase text-[#7f776b] transition-colors group-hover:border-[#c9a461]/45 group-hover:text-[#dfbc7a]">
                    Open
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>

        {activeCategory === "All" && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={handleToggleArchive}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#c9a461]/50 bg-[#141210] px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#dfbc7a] transition-colors hover:bg-[#c9a461] hover:text-[#0a0908]"
            >
              <span>
                {showAllArchive
                  ? "Show Featured 9 Highlights"
                  : `Explore All ${PORTFOLIO_ITEMS.length} Curated Works`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Top-layer Lightbox Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="editorial-dialog w-[min(94vw,1120px)] overflow-hidden rounded-2xl shadow-2xl"
      >
        {selectedItem && (
          <div className="grid max-h-[90dvh] grid-cols-1 lg:grid-cols-[1.35fr_0.95fr]">
            {/* Image Stage */}
            <div className="relative flex min-h-[320px] items-center justify-center bg-[#070605] p-3 sm:min-h-[460px] sm:p-6">
              <Image
                src={selectedItem.image}
                alt={`${selectedItem.title} — ${selectedItem.subject}`}
                width={selectedItem.width}
                height={selectedItem.height}
                fetchPriority="low"
                className="max-h-[62dvh] w-auto rounded-lg object-contain lg:max-h-[80dvh]"
              />

              {filteredItems.length > 1 && (
                <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f5efe6]/20 bg-[#0a0908]/80 text-[#f5efe6] backdrop-blur-sm transition-colors hover:border-[#c9a461] hover:text-[#c9a461]"
                  >
                    <ChevronLeftIcon className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f5efe6]/20 bg-[#0a0908]/80 text-[#f5efe6] backdrop-blur-sm transition-colors hover:border-[#c9a461] hover:text-[#c9a461]"
                  >
                    <ChevronRightIcon className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Editorial Story & Credits */}
            <div className="flex flex-col justify-between overflow-y-auto border-t border-[#f5efe6]/10 bg-[#141210] p-6 sm:p-8 lg:border-t-0 lg:border-l">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#c9a461]">
                    {selectedItem.category} · {selectedItem.date}
                  </span>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close gallery lightbox"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f5efe6]/15 text-[#b8afa3] transition-colors hover:border-[#c9a461] hover:text-[#f5efe6]"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>

                <h3
                  id="lightbox-title"
                  className="mt-5 font-display text-3xl font-normal text-[#f5efe6] sm:text-4xl"
                >
                  {selectedItem.title}
                </h3>

                <p className="mt-2 text-sm text-[#dfbc7a]">
                  {selectedItem.subject} — {selectedItem.location}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#b8afa3]">
                  {selectedItem.story}
                </p>

                <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#f5efe6]/10 bg-[#0a0908]/70 px-4 py-3 font-mono text-xs text-[#b8afa3]">
                  <CameraApertureIcon className="h-4 w-4 shrink-0 text-[#c9a461]" />
                  <span>{selectedItem.tags}</span>
                </div>

                <a
                  href={selectedItem.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#dfbc7a] transition-colors hover:text-[#f5efe6]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>View Original Post on Instagram</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-8 border-t border-[#f5efe6]/10 pt-6">
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#7f776b]">
                  Book Similar Coverage
                </p>
                <p className="mt-1 font-display text-xl text-[#f5efe6]">
                  {selectedItem.packageSuggestion}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleInquireFromLightbox(selectedItem.packageSuggestion)
                  }
                  className="mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#c9a461] px-6 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#0a0908] transition-colors hover:bg-[#dfbc7a]"
                >
                  Inquire About This Style
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
