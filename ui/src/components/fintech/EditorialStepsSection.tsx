import React from "react";
import { Search, FileText, ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "../motion/ScrollReveal";

interface EditorialStepsSectionProps {
  onNavigate?: (route: string) => void;
}

/**
 * EditorialStepsSection
 *
 * Minimal, warm 3-column feature section positioned immediately below the hero.
 * Design Language & Motion:
 * - Warm ivory background matching the hero (#F5F0E8)
 * - Centered, large elegant serif heading revealed first
 * - Three evenly spaced columns revealed in smooth sequence
 * - Muted golden-yellow square icon containers
 * - Zero cards, zero heavy shadows, zero badges, generous whitespace
 */
export const EditorialStepsSection: React.FC<EditorialStepsSectionProps> = ({
  onNavigate,
}) => {
  const steps = [
    {
      icon: Search,
      title: "Discover what's out there",
      description:
        "Explore potential unclaimed assets across relevant financial categories and understand where to begin.",
      route: "/discover-assets",
    },
    {
      icon: FileText,
      title: "Know your next steps",
      description:
        "Understand the documents, official resources, and steps that may be needed to pursue a claim.",
      route: "/how-it-works/verify-match",
    },
    {
      icon: ArrowUpRight,
      title: "Move forward with confidence",
      description:
        "Keep the process organized and follow a clearer path toward finding what may belong to your family.",
      route: "/how-it-works/claim-preparation",
    },
  ];

  const handleStepClick = (route?: string) => {
    if (onNavigate && route) {
      onNavigate(route);
    }
  };

  return (
    <section className="bg-[#F5F0E8] text-[#24211D] pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-24 lg:pb-32 px-6 sm:px-8 lg:px-12 border-t border-[#E4DDD2]/60">
      <div className="max-w-6xl mx-auto">
        
        {/* Centered Large Elegant Serif Heading (Revealed First) */}
        <ScrollReveal delay={0} distance={20} duration={550}>
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20 lg:mb-24">
            <h2 className="font-headline text-[38px] sm:text-[48px] md:text-[56px] leading-[1.08] text-[#24211D] font-normal tracking-[-0.02em]">
              Every step, a little clearer.
            </h2>
          </div>
        </ScrollReveal>

        {/* Three Evenly Spaced Columns (Staggered Reveals) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-14">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const staggerDelay = 100 + idx * 120;
            return (
              <ScrollReveal
                key={idx}
                delay={staggerDelay}
                distance={22}
                duration={550}
                className="h-full"
              >
                <div
                  onClick={() => handleStepClick(step.route)}
                  className="group flex flex-col items-start transition-transform duration-200 hover:-translate-y-1 cursor-pointer h-full"
                >
                  {/* Small, simple line icon inside a muted golden-yellow square */}
                  <div
                    className="w-11 h-11 rounded-lg bg-[#EEDC9A] flex items-center justify-center text-[#24211D] mb-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] select-none shrink-0"
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </div>

                  {/* Column Title */}
                  <h3 className="text-xl sm:text-[22px] font-semibold text-[#24211D] font-sans mb-3 tracking-[-0.015em] group-hover:text-[#003087] transition-colors duration-150">
                    {step.title}
                  </h3>

                  {/* Column Description */}
                  <p className="text-[#625D55] text-[15px] sm:text-[16px] leading-[1.65] font-sans font-normal">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
