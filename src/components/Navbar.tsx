"use client";

import { useEffect, useRef, useState } from "react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/portfolio";
import { attachDialogBehavior, closeDialogAnimated } from "@/lib/dialogHelpers";
import { CloseIcon, InstagramIcon, MenuIcon } from "./Icons";

const NAV_LINKS = [
  { href: "#portfolio", label: "Portfolio" },
  { href: "#story", label: "About" },
  { href: "#packages", label: "Packages" },
  { href: "#stories", label: "Credits" },
  { href: "#inquire", label: "Inquire" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    return attachDialogBehavior(dialog, () => setMenuOpen(false));
  }, []);

  const openMenu = () => {
    const dialog = drawerRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setMenuOpen(true);
  };

  const closeMenu = () => {
    void closeDialogAnimated(drawerRef.current, () => setMenuOpen(false));
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "bg-[#0a0908]/88 backdrop-blur-md border-b border-[#c9a461]/20"
            : "bg-gradient-to-b from-[#0a0908]/85 via-[#0a0908]/45 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3 text-ivory"
            aria-label="Pavan Yeddala Photography home"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#c9a461]/45 bg-[#141210]/90 font-display text-sm tracking-[0.18em] text-[#c9a461] transition-colors group-hover:border-[#c9a461] group-hover:bg-[#c9a461]/10">
              PYK
            </span>
            <span className="flex flex-col whitespace-nowrap">
              <span className="font-display text-lg font-medium tracking-[0.16em] uppercase text-[#f5efe6]">
                Pavan Yeddala
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#b8afa3]">
                Photography
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 xl:gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-xs font-medium tracking-[0.18em] uppercase text-[#b8afa3] transition-colors hover:text-[#f5efe6]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              title={INSTAGRAM_HANDLE}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#f5efe6]/15 px-4 py-2 text-xs tracking-wide text-[#b8afa3] transition-colors hover:border-[#c9a461]/50 hover:text-[#f5efe6]"
              aria-label={`Visit ${INSTAGRAM_HANDLE} on Instagram`}
            >
              <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-[#c9a461]" />
              <span>Instagram</span>
            </a>
            <a
              href="#inquire"
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#c9a461] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0a0908] transition-colors hover:bg-[#dfbc7a]"
            >
              Check Availability
            </a>
          </div>

          <button
            type="button"
            onClick={openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-dialog"
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f5efe6]/15 bg-[#141210]/80 text-[#f5efe6] transition-colors hover:border-[#c9a461]/50 lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </header>

      <dialog
        id="mobile-nav-dialog"
        ref={drawerRef}
        aria-labelledby="mobile-nav-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="editorial-dialog w-[min(90vw,380px)] rounded-2xl p-6"
      >
        <div className="flex items-center justify-between border-b border-[#f5efe6]/10 pb-4">
          <div>
            <p
              id="mobile-nav-title"
              className="font-display text-xl tracking-[0.12em] uppercase text-[#f5efe6]"
            >
              Pavan Yeddala
            </p>
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#c9a461]">
              {INSTAGRAM_HANDLE}
            </p>
          </div>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f5efe6]/15 text-[#b8afa3] transition-colors hover:border-[#c9a461] hover:text-[#f5efe6]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-xl px-3 py-3 font-display text-2xl text-[#f5efe6] transition-colors hover:bg-[#1c1915] hover:text-[#c9a461]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#f5efe6]/10 pt-5">
          <a
            href="#inquire"
            onClick={closeMenu}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#c9a461] px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase text-[#0a0908] transition-colors hover:bg-[#dfbc7a]"
          >
            Reserve Your Date
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f5efe6]/15 px-5 py-3 text-xs font-medium tracking-wider text-[#b8afa3] transition-colors hover:border-[#c9a461]/50 hover:text-[#f5efe6]"
          >
            <InstagramIcon className="h-4 w-4 text-[#c9a461]" />
            Follow {INSTAGRAM_HANDLE}
          </a>
        </div>
      </dialog>
    </>
  );
}
