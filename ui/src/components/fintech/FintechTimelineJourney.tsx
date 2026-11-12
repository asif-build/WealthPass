import React, { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "../motion/ScrollReveal";

interface FintechTimelineJourneyProps {
  onNavigate?: (route: string) => void;
}

interface TimelineStep {
  number: string;
  heading: string;
  description: string;
}

/**
 * FintechTimelineJourney
 *
 * Editorial 5-step vertical timeline showing how WealthPass guides families
 * from the first inquiry to a clearer next step.
 *
 * Design Direction:
 * - Warm ivory background (#F5F0E8)
 * - Two-column desktop layout (48% left sticky text+image, 52% right timeline)
 * - Vertical connecting line filled with charcoal (#24211D) on scroll (NEVER orange/gold)
 * - Active step number indicator in charcoal (#24211D) with warm white text (#F7F4EE)
 * - Inactive steps remain readable and clear
 * - Wide, understated bottom CTA panel: "Learn more about how WealthPass works"
 * - Responsive: smooth stacking on mobile without sticky trapping
 */
export const FintechTimelineJourney: React.FC<FintechTimelineJourneyProps> = ({
  onNavigate,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [lineProgressHeight, setLineProgressHeight] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const steps: TimelineStep[] = [
    {
      number: "01",
      heading: "Start with what you know",
      description:
        "Share the relevant details available to you and identify the information that may help guide your search.",
    },
    {
      number: "02",
      heading: "Explore possible asset sources",
      description:
        "Understand which financial categories and official resources may be relevant to your situation.",
    },
    {
      number: "03",
      heading: "Make sense of the next steps",
      description:
        "Review the information, records, and documents that may be needed to investigate a potential asset.",
    },
    {
      number: "04",
      heading: "Keep your search organized",
      description:
        "Bring the process into clearer focus by keeping track of what you have explored and what still needs attention.",
    },
    {
      number: "05",
      heading: "Move forward with clarity",
      description:
        "Use the guidance available to you to decide which institutions or official channels to contact about a potential claim.",
    },
  ];

  // Monitor scroll position to update active step and connecting progress line
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!timelineRef.current) {
            ticking = false;
            return;
          }

          const viewportCenter = window.innerHeight * 0.45;
          let currentActive = 0;

          // Find step closest to viewport center
          stepRefs.current.forEach((el, index) => {
            if (!el) return;
            const rect = el.getBoundingClientRect();
            if (rect.top <= viewportCenter) {
              currentActive = index;
            }
          });

          setActiveStep(currentActive);

          // Calculate line fill height based on active step's vertical position
          const firstStepEl = stepRefs.current[0];
          const activeStepEl = stepRefs.current[currentActive];

          if (firstStepEl && activeStepEl && timelineRef.current) {
            const timelineRect = timelineRef.current.getBoundingClientRect();
            const activeRect = activeStepEl.getBoundingClientRect();
            // Calculate distance from top of timeline to center of active step node
            const fillHeight = Math.max(
              0,
              Math.min(
                activeRect.top - timelineRect.top + 28,
                timelineRect.height
              )
            );
            setLineProgressHeight(fillHeight);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCtaClick = () => {
    if (window.location.pathname !== "/" && window.location.pathname !== "") {
      onNavigate?.("/");
      setTimeout(() => {
        const el = document.getElementById("how-it-works");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById("how-it-works");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        onNavigate?.("/how-it-works/verify-match");
      }
    }
  };

  return (
    <section
      id="path-forward"
      ref={containerRef}
      className="bg-[#F5F0E8] text-[#25231F] py-20 sm:py-24 lg:py-32 border-t border-[#E5DED4]/80 relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative">
          
          {/* ==================================================
              LEFT COLUMN: Editorial Heading & Sticky Image (~48%)
             ================================================== */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <div>
              {/* Eyebrow */}
              <ScrollReveal delay={0} distance={14} duration={480}>
                <span className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#6D685F] mb-4 block font-sans select-none">
                  A CLEARER PATH FORWARD
                </span>
              </ScrollReveal>

              {/* Main Headline */}
              <ScrollReveal delay={80} distance={18} duration={520}>
                <h2 className="font-headline text-[38px] sm:text-[46px] md:text-[52px] lg:text-[56px] leading-[1.04] tracking-[-0.025em] text-[#25231F] mb-5 font-normal">
                  From the first question to a clearer next step.
                </h2>
              </ScrollReveal>

              {/* Supporting Paragraph */}
              <ScrollReveal delay={160} distance={16} duration={500}>
                <p className="text-[#6D685F] text-base sm:text-[17px] leading-[1.65] mb-8 lg:mb-10 font-sans font-normal max-w-lg">
                  Finding forgotten financial assets can feel complicated when records are scattered and the right starting point is unclear. WealthPass helps you organize the search, explore relevant resources, and understand what to do next.
                </p>
              </ScrollReveal>
            </div>

            {/* Editorial Sticky Image (stays pinned on desktop while timeline scrolls) */}
            <div className="hidden lg:block sticky top-28 self-start pt-2">
              <ScrollReveal delay={220} distance={22} duration={580}>
                <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] rounded-[28px] sm:rounded-[32px] overflow-hidden border border-[#E5DED4] shadow-[0_16px_40px_rgba(37,35,31,0.06)] bg-[#E5DED4]/30">
                  <img
                    src="/static/assets/clearer-path-forward.jpg"
                    alt="Illustration of a person walking along a sunlit pathway toward the horizon, symbolizing a clearer path forward"
                    className="w-full h-full object-cover select-none"
                    loading="lazy"
                  />
                </div>
              </ScrollReveal>
            </div>

            {/* Mobile-only inline image presentation */}
            <div className="lg:hidden mb-10">
              <div className="relative w-full aspect-[3/2] rounded-[24px] overflow-hidden border border-[#E5DED4] shadow-[0_12px_28px_rgba(37,35,31,0.05)] bg-[#E5DED4]/30">
                <img
                  src="/static/assets/clearer-path-forward.jpg"
                  alt="Illustration of a person walking along a sunlit pathway toward the horizon"
                  className="w-full h-full object-cover select-none"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* ==================================================
              RIGHT COLUMN: 5-Step Vertical Timeline (~52%)
             ================================================== */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div ref={timelineRef} className="relative flex flex-col gap-12 sm:gap-14 lg:gap-16 pb-12">
              
              {/* Vertical Connecting Line Track */}
              <div
                className="absolute left-[24px] sm:left-[27px] top-[26px] bottom-[40px] w-[2px] bg-[#DED7CD] -translate-x-1/2 pointer-events-none"
                aria-hidden="true"
              />

              {/* Active Charcoal Progress Line (NEVER orange or gold) */}
              <div
                className="absolute left-[24px] sm:left-[27px] top-[26px] w-[2px] bg-[#24211D] -translate-x-1/2 pointer-events-none transition-all duration-300 ease-out"
                style={{
                  height: `${lineProgressHeight}px`,
                }}
                aria-hidden="true"
              />

              {/* Five Sequential Timeline Steps */}
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isCompleted = activeStep > idx;

                return (
                  <div
                    key={idx}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    className="relative flex items-start gap-5 sm:gap-6 group"
                  >
                    {/* Step Number Indicator (~48-54px) */}
                    <div
                      className={`relative z-10 w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-[14px] flex items-center justify-center font-sans font-semibold text-sm sm:text-base transition-all duration-300 select-none shrink-0 ${
                        isActive || isCompleted
                          ? "bg-[#24211D] border-[#24211D] text-[#F7F4EE] shadow-[0_4px_12px_rgba(36,33,29,0.18)] scale-[1.02]"
                          : "bg-[#F5F0E8] border border-[#DED7CD] text-[#8C8275]"
                      }`}
                    >
                      {step.number}
                    </div>

                    {/* Step Text Content */}
                    <div className="flex-1 pt-1 sm:pt-1.5 pr-2">
                      <h3
                        className={`font-headline text-2xl sm:text-[26px] font-normal tracking-[-0.015em] mb-2 sm:mb-2.5 transition-colors duration-300 ${
                          isActive
                            ? "text-[#25231F]"
                            : isCompleted
                            ? "text-[#25231F]/90"
                            : "text-[#25231F]/65"
                        }`}
                      >
                        {step.heading}
                      </h3>
                      <p
                        className={`text-[15px] sm:text-[16px] leading-[1.62] font-sans font-normal transition-colors duration-300 ${
                          isActive
                            ? "text-[#6D685F]"
                            : isCompleted
                            ? "text-[#6D685F]/90"
                            : "text-[#6D685F]/75"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* ==================================================
                END-OF-SECTION CTA PANEL (Understated Charcoal Black)
               ================================================== */}
            <ScrollReveal delay={140} distance={20} duration={550}>
              <div
                onClick={handleCtaClick}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleCtaClick();
                  }
                }}
                tabIndex={0}
                role="button"
                className="group relative w-full bg-[#24211D] hover:bg-[#332F2A] active:bg-[#1A1815] text-[#F7F4EE] rounded-[22px] sm:rounded-[24px] p-6 sm:p-7 md:p-8 flex items-center justify-between gap-6 transition-all duration-200 cursor-pointer shadow-[0_12px_32px_rgba(36,33,29,0.12)] border border-[#24211D] outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] focus-visible:ring-offset-2"
              >
                <div className="flex-1">
                  <h4 className="font-headline text-xl sm:text-2xl md:text-[26px] font-normal leading-snug tracking-[-0.015em] text-[#F7F4EE]">
                    Learn more about how WealthPass works
                  </h4>
                </div>

                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl border border-white/20 bg-white/5 flex items-center justify-center text-white shrink-0 transition-transform duration-200 group-hover:translate-x-1.5 group-hover:bg-white/10">
                  <ArrowRight className="w-5 h-5 stroke-[2]" />
                </div>
              </div>
            </ScrollReveal>

          </div>

        </div>
      </div>
    </section>
  );
};
