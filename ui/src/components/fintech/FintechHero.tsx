import React from "react";
import { ScrollReveal } from "../motion/ScrollReveal";

interface FintechHeroProps {
  onNavigate: (route: string) => void;
  onSearch?: (query: string) => void;
}

/**
 * WealthPass Premium Emotional Homepage Hero
 *
 * Design Language:
 * - Minimal, warm, human, editorial aesthetic
 * - Warm ivory palette (#F5F0E8 / #F9F6F0)
 * - Elegant serif typography (Instrument Serif / DM Serif Display)
 * - Detailed pencil sketch of father and child walking together
 * - Natural blend with the website background (mix-blend-multiply + soft vignette mask)
 * - Non-interactive, static image presentation
 */
export const FintechHero: React.FC<FintechHeroProps> = ({ onNavigate }) => {
  const handleBeginSearch = () => {
    onNavigate("/register");
  };

  const handleHowItWorks = () => {
    if (window.location.pathname !== "/" && window.location.pathname !== "") {
      onNavigate("/");
      setTimeout(() => {
        const el = document.getElementById("how-it-works");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById("how-it-works");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-[#F5F0E8] text-[#24211D] pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-16 md:pb-28 overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* ==================================================
              LEFT COLUMN: Editorial Typography & Actions
             ================================================== */}
          <div className="lg:col-span-7 flex flex-col items-start justify-center">
            
            {/* 1. Small Introductory Label */}
            <ScrollReveal delay={0} distance={14} duration={480}>
              <span className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#6D685F] mb-5 sm:mb-6 block font-sans select-none">
                YOUR FAMILY. YOUR LEGACY.
              </span>
            </ScrollReveal>

            {/* 2. Main Headline */}
            <ScrollReveal delay={100} distance={20} duration={550}>
              <h1 className="font-headline text-[48px] sm:text-[64px] md:text-[74px] lg:text-[82px] xl:text-[88px] leading-[0.98] tracking-[-0.025em] text-[#24211D] mb-6 sm:mb-7 font-normal">
                Not everything they leave <br className="hidden sm:inline" />
                behind is gone.
              </h1>
            </ScrollReveal>

            {/* 3. Supporting Paragraph */}
            <ScrollReveal delay={220} distance={18} duration={550}>
              <p className="text-[#6D685F] text-base sm:text-[17px] md:text-[18px] leading-[1.65] max-w-xl mb-8 sm:mb-10 font-sans font-normal">
                Financial assets can remain undiscovered long after they&apos;re forgotten. WealthPass helps families explore potential unclaimed assets and navigate the path to recovery.
              </p>
            </ScrollReveal>

            {/* 4. Action Buttons */}
            <ScrollReveal delay={340} distance={16} duration={520}>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                {/* Primary CTA: Dark button with white label */}
                <button
                  type="button"
                  onClick={handleBeginSearch}
                  className="bg-[#24211D] hover:bg-[#111111] text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl font-sans font-medium text-xs sm:text-[13px] tracking-[0.14em] uppercase transition-all duration-150 cursor-pointer shadow-sm hover:shadow active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D]"
                >
                  Begin Search
                </button>

                {/* Optional Secondary CTA */}
                <button
                  type="button"
                  onClick={handleHowItWorks}
                  className="border border-[#24211D]/30 hover:border-[#24211D] text-[#24211D] px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-sans font-medium text-xs sm:text-[13px] tracking-[0.14em] uppercase transition-all duration-150 cursor-pointer hover:bg-black/[0.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D]"
                >
                  How It Works
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* ==================================================
              RIGHT COLUMN: Father & Child Walking Hand-in-Hand Sketch
              - Blends seamlessly into warm ivory background (#F5F0E8)
              - Uses mix-blend-multiply with soft vignette edge fading
              - Completely non-interactive (pointer-events-none select-none)
             ================================================== */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <ScrollReveal delay={160} distance={20} duration={600}>
              <div
                className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[480px] aspect-[2/3] max-h-[580px] lg:max-h-[640px] flex items-center justify-center pointer-events-none select-none"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 90% 90% at 50% 50%, black 72%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 90% 90% at 50% 50%, black 72%, transparent 100%)",
                }}
              >
                <img
                  src="/static/assets/father-child-legacy.jpg"
                  alt="Pencil sketch illustration of a father and young son walking together holding hands in a field"
                  className="w-full h-full object-contain mix-blend-multiply pointer-events-none select-none"
                  loading="eager"
                />
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};
