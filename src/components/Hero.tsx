"use client";

import { useRef, useState } from "react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/portfolio";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  InstagramIcon,
  PauseIcon,
  PlayIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from "./Icons";

const CREDENTIALS = [
  { metric: "265+ Works", label: "Curated Instagram Archive" },
  { metric: "6 Genres", label: "Portraits · Concerts · Pre-Weddings" },
  { metric: "Bengaluru & AP", label: "Primary Studio Hubs" },
  { metric: "48 hrs", label: "Express Preview Gallery" },
];

const HERO_VIDEO_SRC = "/videos/FP.mp4";
const HERO_IMAGE_SRC = "/images/hero/wsn06716-prewedding.jpg";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    }
  };

  return (
    <section
      id="top"
      className="relative flex flex-col justify-end overflow-hidden bg-[#0a0908] pt-[72px] lg:min-h-[92dvh] lg:pt-28"
    >
      {/* Single responsive video container:
          16:9 uncropped cinema frame on mobile/tablet, full-bleed backdrop on desktop */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#0a0908] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
        <video
          ref={videoRef}
          className="h-full w-full object-contain lg:object-cover"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          poster={HERO_IMAGE_SRC}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-label="Pre-wedding film featuring Pavan Yeddala and Monica"
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
          Your browser does not support HTML5 video playback.
        </video>
        {/* Layered editorial obsidian vignettes for crisp text legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-[#0a0908]/30 lg:bg-gradient-to-r lg:from-[#0a0908]/92 lg:via-[#0a0908]/65 lg:to-[#0a0908]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-t lg:from-[#0a0908] lg:via-transparent lg:to-[#0a0908]/65"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-4 pb-12 sm:px-8 lg:pt-0 lg:pb-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
          {/* Playback & audio controls: directly beneath video on mobile, bottom-right on desktop */}
          <div className="order-1 flex flex-wrap items-center gap-2.5 lg:order-2 lg:self-end">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause hero film" : "Play hero film"}
              aria-pressed={isPlaying}
              className="inline-flex items-center gap-2 rounded-full border border-[#c9a461]/35 bg-[#141210]/85 px-4 py-2 text-[11px] font-mono tracking-[0.14em] uppercase text-[#f5efe6] backdrop-blur-sm transition-colors hover:border-[#c9a461] hover:bg-[#1c1915]"
            >
              {isPlaying ? (
                <PauseIcon className="h-3.5 w-3.5 text-[#c9a461]" />
              ) : (
                <PlayIcon className="h-3.5 w-3.5 text-[#c9a461]" />
              )}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute hero film audio" : "Mute hero film audio"}
              aria-pressed={!isMuted}
              className="inline-flex items-center gap-2 rounded-full border border-[#c9a461]/35 bg-[#141210]/85 px-4 py-2 text-[11px] font-mono tracking-[0.14em] uppercase text-[#dfbc7a] backdrop-blur-sm transition-colors hover:border-[#c9a461] hover:bg-[#1c1915]"
            >
              {isMuted ? (
                <VolumeOffIcon className="h-3.5 w-3.5 text-[#c9a461]" />
              ) : (
                <VolumeOnIcon className="h-3.5 w-3.5 text-[#c9a461]" />
              )}
              <span>{isMuted ? "Sound On" : "Mute"}</span>
            </button>
          </div>

          {/* Primary editorial copy & CTAs */}
          <div className="order-2 max-w-2xl lg:order-1">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#c9a461]/35 bg-[#141210]/80 px-4 py-1.5 backdrop-blur-sm sm:mb-6">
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

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#b8afa3] sm:mt-6 sm:text-lg">
              Editorial model portfolios, live concerts, vibrant pub nightlife,
              and candid pre-wedding storytelling by{" "}
              <span className="text-[#f5efe6]">Pavan Yeddala</span> across
              Bengaluru and Andhra Pradesh.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-9">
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
        </div>

        {/* Bottom editorial trust strip */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#f5efe6]/12 pt-7 sm:mt-14 sm:grid-cols-4">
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
