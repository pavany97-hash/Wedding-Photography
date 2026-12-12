"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  buildWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PACKAGE_TIERS,
  WHATSAPP_NUMBER,
} from "@/data/portfolio";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  InstagramIcon,
} from "./Icons";

interface BookingSectionProps {
  selectedPackage: string;
  onPackageChange: (packageName: string) => void;
}

interface SubmissionReceipt {
  referenceCode: string;
  name: string;
  eventDate: string;
  packageTier: string;
  location: string;
  whatsappMessage: string;
  whatsappUrl: string;
}

function formatWhatsAppInquiry(details: {
  referenceCode: string;
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  packageTier: string;
  location: string;
  guestScale: string;
  story: string;
}): string {
  const lines = [
    "Hello Pavan Yeddala Photography! I'd like to inquire about booking a shoot.",
    "",
    `Ref: ${details.referenceCode}`,
    `Name: ${details.name}`,
    `Collection: ${details.packageTier}`,
    `Date: ${details.eventDate}`,
    `Location: ${details.location || "To be finalized"}`,
    `Scale: ${details.guestScale}`,
    `Phone: ${details.phone}`,
    `Email: ${details.email}`,
  ];
  if (details.story.trim()) {
    lines.push(`Vision / Notes: ${details.story.trim()}`);
  }
  return lines.join("\n");
}

/**
 * Syncs aria-invalid, aria-describedby error linking, and polite live-region
 * announcements with CSS :user-invalid / fallback validity state.
 */
function useAccessibleFormValidation(
  formRef: React.RefObject<HTMLFormElement | null>,
  announcerRef: React.RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const dirtyState = new WeakMap<
      Element,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      const announcer = announcerRef.current;
      if (!errorId || !announcer) return;
      const errorNode = document.getElementById(errorId);
      if (!errorNode) return;
      const labelEl = form.querySelector(`label[for="${el.id}"]`);
      const labelText = labelEl?.textContent?.trim()
        ? `${labelEl.textContent.trim()}: `
        : "";
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent =
          labelText + (errorNode.textContent?.replace(/\s+/g, " ").trim() || "");
      }, 500);
    };

    const syncAria = (target: EventTarget | null, announce = false) => {
      if (!(target instanceof HTMLElement)) return;
      if (!target.matches("input, select, textarea")) return;
      const control = target as
        | HTMLInputElement
        | HTMLSelectElement
        | HTMLTextAreaElement;

      const isInvalid = supportsUserInvalid
        ? control.matches(":user-invalid")
        : control.classList.contains("user-invalid-fallback");

      if (isInvalid) {
        if (announce && !announced.has(control)) {
          announceError(control);
          announced.add(control);
        }
        control.setAttribute("aria-invalid", "true");
        linkError(control, true);
        flagged.add(control);
      } else if (
        flagged.has(control) ||
        control.getAttribute("aria-invalid") !== "true"
      ) {
        control.setAttribute("aria-invalid", "false");
        linkError(control, false);
        flagged.delete(control);
        announced.delete(control);
        if (announcedField === control && announcerRef.current) {
          clearTimeout(announceTimer);
          announcerRef.current.textContent = "";
        }
      }
    };

    const updateFallback = (
      control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    ) => {
      const valid = control.validity.valid;
      control.classList.toggle("user-invalid-fallback", !valid);
      control.classList.toggle("user-valid-fallback", valid);
      syncAria(control, !valid);
    };

    form
      .querySelectorAll("input, select, textarea")
      .forEach((el) => syncAria(el));

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasBlurred = true;
        dirtyState.set(target, state);
        if (state.hasInteracted) updateFallback(target);
      } else {
        syncAria(target, true);
      }
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(target, state);
        if (state.hasBlurred) updateFallback(target);
      } else if (
        target instanceof HTMLElement &&
        target.hasAttribute("aria-invalid")
      ) {
        syncAria(target, false);
      }
    };

    const onChange = (e: Event) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
        updateFallback(target);
      } else {
        syncAria(target, true);
      }
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        announced.add(target);
        if (!supportsUserInvalid) {
          dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
          updateFallback(target);
        } else {
          syncAria(target, false);
        }
      }
    };

    const onReset = () => {
      setTimeout(() => {
        form.querySelectorAll("input, select, textarea").forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
          syncAria(el, false);
        });
      });
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("reset", onReset, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
      form.removeEventListener("reset", onReset, true);
    };
  }, [announcerRef, formRef]);
}

export function BookingSection({
  selectedPackage,
  onPackageChange,
}: BookingSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [guestScale, setGuestScale] = useState("150–300 Guests");
  const [story, setStory] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useAccessibleFormValidation(formRef, announcerRef);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(
        "input:invalid, select:invalid, textarea:invalid"
      );
      firstInvalid?.focus();
      return;
    }

    const referenceCode = `PYK-${new Date()
      .getFullYear()
      .toString()
      .slice(-2)}${Math.floor(1000 + Math.random() * 9000)}`;
    const resolvedLocation = location.trim() || "To be finalized";
    const whatsappMessage = formatWhatsAppInquiry({
      referenceCode,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      eventDate,
      packageTier: selectedPackage,
      location: resolvedLocation,
      guestScale,
      story,
    });
    const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

    // Open WhatsApp synchronously inside the user submit gesture so popups aren't blocked.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceCode,
          name,
          email,
          phone,
          eventDate,
          packageTier: selectedPackage,
          location: resolvedLocation,
          guestScale,
          story,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerError(
          data.error || "Something went wrong. Please verify your details."
        );
        return;
      }

      setReceipt({
        referenceCode: data.referenceCode,
        name: data.summary.name,
        eventDate: data.summary.eventDate,
        packageTier: data.summary.packageTier,
        location: data.summary.location,
        whatsappMessage,
        whatsappUrl,
      });
    } catch {
      // Even if the local API call fails, keep the WhatsApp handoff ready for the client.
      setReceipt({
        referenceCode,
        name: name.trim(),
        eventDate,
        packageTier: selectedPackage,
        location: resolvedLocation,
        whatsappMessage,
        whatsappUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const resetInquiry = () => {
    setReceipt(null);
    setCopied(false);
    setName("");
    setEmail("");
    setPhone("");
    setEventDate("");
    setLocation("");
    setStory("");
    setServerError(null);
  };

  return (
    <section
      id="inquire"
      className="relative border-t border-[#f5efe6]/8 bg-[#0a0908] py-20 sm:py-28"
    >
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Left Concierge Column */}
        <div className="scroll-reveal">
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#c9a461]">
            Reservations &amp; Availability
          </p>
          <h2 className="section-headline mt-3 font-display font-normal text-[#f5efe6]">
            Tell Us About{" "}
            <em className="italic text-[#c9a461]">Your Celebration</em>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#b8afa3] sm:text-base">
            Available across Bengaluru, Sullurpeta, Hyderabad, Chennai, and
            destination venues. Share your shoot date, event type, or creative
            brief and Pavan Yeddala will reply within 24 hours with availability
            and a tailored quote.
          </p>

          <div className="mt-8 space-y-5 rounded-2xl border border-[#f5efe6]/10 bg-[#141210] p-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#7f776b]">
                Booking Process
              </p>
              <ol className="mt-3 space-y-3 text-sm text-[#f5efe6]/90">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#c9a461]">01</span>
                  <span>
                    Send your date, location, and shoot goals using the inquiry
                    form.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#c9a461]">02</span>
                  <span>
                    Schedule a quick 15-minute call with Pavan Yeddala to align
                    on styling, lighting, and deliverables.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#c9a461]">03</span>
                  <span>
                    Lock your shoot date and receive curated highlights within
                    48 hours.
                  </span>
                </li>
              </ol>
            </div>

            <div className="border-t border-[#f5efe6]/10 pt-5">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#7f776b]">
                Direct Studio Concierge
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    "Hi Pavan Yeddala Photography! I'd like to inquire about booking a shoot."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c9a461] px-4 py-2 text-xs font-semibold text-[#0a0908] transition-colors hover:bg-[#dfbc7a]"
                >
                  <span>
                    {WHATSAPP_NUMBER ? "Chat on WhatsApp" : "WhatsApp Inquiry"}
                  </span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c9a461]/45 bg-[#c9a461]/10 px-4 py-2 text-xs font-medium text-[#dfbc7a] transition-colors hover:bg-[#c9a461] hover:text-[#0a0908]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>DM {INSTAGRAM_HANDLE}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Inquiry Form */}
        <div className="scroll-reveal rounded-2xl border border-[#c9a461]/25 bg-[#12100d] p-6 sm:p-9">
          {receipt ? (
            <div className="py-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#c9a461]/50 bg-[#c9a461]/15 text-[#c9a461]">
                <CheckIcon className="h-6 w-6" />
              </div>
              <p className="mt-5 font-mono text-xs tracking-[0.2em] uppercase text-[#c9a461]">
                Inquiry Logged · Ref {receipt.referenceCode}
              </p>
              <h3 className="mt-2 font-display text-3xl text-[#f5efe6]">
                Thank you, {receipt.name}.
              </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#b8afa3]">
                Your inquiry for{" "}
                <span className="text-[#f5efe6]">{receipt.eventDate}</span> (
                <span className="text-[#dfbc7a]">{receipt.packageTier}</span> in{" "}
                <span className="text-[#f5efe6]">{receipt.location}</span>) has
                been prepared for WhatsApp. If WhatsApp did not open
                automatically, tap below to send your pre-filled details.
              </p>

              <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#f5efe6]/10 bg-[#0a0908]/80 p-4 font-mono text-xs leading-relaxed text-[#b8afa3]">
                {receipt.whatsappMessage}
              </pre>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={receipt.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c9a461] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#0a0908] transition-colors hover:bg-[#dfbc7a]"
                >
                  <span>Open WhatsApp Chat</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center rounded-full border border-[#c9a461]/45 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#dfbc7a] transition-colors hover:bg-[#c9a461]/10"
                >
                  {copied ? "Copied!" : "Copy Details"}
                </button>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#f5efe6]/20 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#f5efe6] transition-colors hover:border-[#c9a461]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#c9a461]" />
                  <span>Instagram DM</span>
                </a>
                <button
                  type="button"
                  onClick={resetInquiry}
                  className="inline-flex items-center rounded-full border border-[#f5efe6]/12 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#b8afa3] transition-colors hover:text-[#f5efe6]"
                >
                  Edit / New Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="couple-name"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#f5efe6]"
                  >
                    Your Names *
                  </label>
                  <span
                    id="couple-name-hint"
                    className="mt-1 mb-2 block text-xs text-[#7f776b]"
                  >
                    Your name, couple names, or brand / artist name
                  </span>
                  <input
                    id="couple-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-describedby="couple-name-hint"
                    data-error="couple-name-error"
                    placeholder="Ananya & Siddharth"
                    className="field-control w-full rounded-xl px-4 py-3 text-sm"
                  />
                  <div id="couple-name-error" className="error-msg">
                    <span role="img" aria-label="Error">
                      !
                    </span>{" "}
                    Please enter your name or couple names.
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="client-email"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#f5efe6]"
                  >
                    Email Address *
                  </label>
                  <span
                    id="client-email-hint"
                    className="mt-1 mb-2 block text-xs text-[#7f776b]"
                  >
                    Format: you@example.com
                  </span>
                  <input
                    id="client-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby="client-email-hint"
                    data-error="client-email-error"
                    placeholder="you@example.com"
                    className="field-control w-full rounded-xl px-4 py-3 text-sm"
                  />
                  <div id="client-email-error" className="error-msg">
                    <span role="img" aria-label="Error">
                      !
                    </span>{" "}
                    Enter an email address in the format you@example.com.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="client-phone"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#f5efe6]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <span
                    id="client-phone-hint"
                    className="mt-1 mb-2 block text-xs text-[#7f776b]"
                  >
                    Include country code if outside India
                  </span>
                  <input
                    id="client-phone"
                    name="phone"
                    type="tel"
                    required
                    minLength={8}
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-describedby="client-phone-hint"
                    data-error="client-phone-error"
                    placeholder="+91 98XXX XXXXX"
                    className="field-control w-full rounded-xl px-4 py-3 text-sm"
                  />
                  <div id="client-phone-error" className="error-msg">
                    <span role="img" aria-label="Error">
                      !
                    </span>{" "}
                    Please provide a valid phone or WhatsApp number.
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="event-date"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#f5efe6]"
                  >
                    Celebration Date *
                  </label>
                  <span
                    id="event-date-hint"
                    className="mt-1 mb-2 block text-xs text-[#7f776b]"
                  >
                    Approximate date is fine if flexible
                  </span>
                  <input
                    id="event-date"
                    name="eventDate"
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    aria-describedby="event-date-hint"
                    data-error="event-date-error"
                    className="field-control w-full rounded-xl px-4 py-3 text-sm"
                  />
                  <div id="event-date-error" className="error-msg">
                    <span role="img" aria-label="Error">
                      !
                    </span>{" "}
                    Please choose your celebration or shoot date.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="package-tier"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#f5efe6]"
                  >
                    Preferred Collection *
                  </label>
                  <span
                    id="package-tier-hint"
                    className="mt-1 mb-2 block text-xs text-[#7f776b]"
                  >
                    Customizable after our consultation call
                  </span>
                  <select
                    id="package-tier"
                    name="packageTier"
                    required
                    value={selectedPackage}
                    onChange={(e) => onPackageChange(e.target.value)}
                    aria-describedby="package-tier-hint"
                    data-error="package-tier-error"
                    className="field-control w-full rounded-xl px-4 py-3 text-sm"
                  >
                    {PACKAGE_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.name}>
                        {tier.name} ({tier.investment})
                      </option>
                    ))}
                    <option value="Custom Multi-City / Bespoke">
                      Custom Multi-City / Bespoke Commission
                    </option>
                  </select>
                  <div id="package-tier-error" className="error-msg">
                    <span role="img" aria-label="Error">
                      !
                    </span>{" "}
                    Please select a photography collection.
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="event-location"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#f5efe6]"
                  >
                    Venue &amp; City
                  </label>
                  <span
                    id="event-location-hint"
                    className="mt-1 mb-2 block text-xs text-[#7f776b]"
                  >
                    e.g. Bengaluru, Sullurpeta, Hyderabad, or Destination
                  </span>
                  <input
                    id="event-location"
                    name="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    aria-describedby="event-location-hint"
                    placeholder="City / Venue / Studio"
                    className="field-control w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="guest-scale"
                  className="block text-xs font-medium tracking-[0.14em] uppercase text-[#f5efe6]"
                >
                  Celebration Scale
                </label>
                <span
                  id="guest-scale-hint"
                  className="mt-1 mb-2 block text-xs text-[#7f776b]"
                >
                  Helps us recommend the ideal photographer count
                </span>
                <select
                  id="guest-scale"
                  name="guestScale"
                  value={guestScale}
                  onChange={(e) => setGuestScale(e.target.value)}
                  aria-describedby="guest-scale-hint"
                  className="field-control w-full rounded-xl px-4 py-3 text-sm"
                >
                  <option value="Intimate (Couple Only / < 50 Guests)">
                    Intimate (Couple Only / Under 50 Guests)
                  </option>
                  <option value="50–150 Guests">50–150 Guests</option>
                  <option value="150–300 Guests">150–300 Guests</option>
                  <option value="300+ Grand Celebration">
                    300+ Grand Multi-Day Celebration
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="couple-story"
                  className="block text-xs font-medium tracking-[0.14em] uppercase text-[#f5efe6]"
                >
                  Your Story &amp; Aesthetic Vision
                </label>
                <span
                  id="couple-story-hint"
                  className="mt-1 mb-2 block text-xs text-[#7f776b]"
                >
                  Tell us about your rituals, favorite lighting, or what drew
                  you to our frames
                </span>
                <textarea
                  id="couple-story"
                  name="story"
                  rows={4}
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  aria-describedby="couple-story-hint"
                  placeholder="We're planning an intimate sunset ceremony with warm candlelit portraits..."
                  className="field-control w-full resize-y rounded-xl px-4 py-3 text-sm"
                />
              </div>

              {serverError && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#e06c5f]/40 bg-[#e06c5f]/10 px-4 py-3 text-xs text-[#f08a7e]"
                >
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#c9a461] px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#0a0908] transition-colors hover:bg-[#dfbc7a] disabled:cursor-not-allowed disabled:opacity-65"
              >
                <span>
                  {submitting
                    ? "Opening WhatsApp..."
                    : "Send Inquiry via WhatsApp"}
                </span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <p className="text-center text-xs text-[#7f776b]">
                Opens WhatsApp with your shoot details pre-filled and logs a
                studio reference ID.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
