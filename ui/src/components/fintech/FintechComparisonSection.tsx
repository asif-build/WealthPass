import React from "react";
import { Check, X } from "lucide-react";
import { ScrollReveal } from "../motion/ScrollReveal";

interface FintechComparisonSectionProps {
  onNavigate?: (route: string) => void;
}

/**
 * FintechComparisonSection
 *
 * Exact visual recreation matching the reference screenshot:
 * - Left side: Large elegant serif headline + cinematic mobile app photo
 * - Right side: Outer warm-beige container (#ECE5DA)
 *   - Left column ("On your own"): light background, serif header with ✕, pure clean rows with hairlines
 *   - Right column ("With WealthPass"): nested dark charcoal card (#1E1C18), serif header with ✓, pure clean rows with hairlines
 * - Perfect row-to-row alignment across all 5 comparison points
 * - No eyebrows, no "RECOMMENDED" badges, no bottom CTA buttons
 */
export const FintechComparisonSection: React.FC<
  FintechComparisonSectionProps
> = () => {
  const comparisonRows = [
    {
      onYourOwn: "Search through scattered records and documents",
      withWealthPass: "Explore potential assets through a more organized search",
    },
    {
      onYourOwn: "Try to work out which institutions to contact",
      withWealthPass: "Find guidance on where to look next",
    },
    {
      onYourOwn: "Figure out paperwork and claim requirements",
      withWealthPass: "Understand the steps and documents that may be required",
    },
    {
      onYourOwn: "Keep track of searches and follow-ups yourself",
      withWealthPass: "Keep your discovery process clearer and more organized",
    },
    {
      onYourOwn: "Wonder whether something has been overlooked",
      withWealthPass: "Move forward with greater clarity and confidence",
    },
  ];

  return (
    <section
      id="comparison"
      className="bg-[#F5F0E8] text-[#25231F] py-20 sm:py-24 lg:py-32 border-t border-[#E5DED4]/80 relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          
          {/* ==================================================
              LEFT SIDE: Headline & Person-Using-Phone Image (~42%)
             ================================================== */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              {/* Optional Subtle Label */}
              <ScrollReveal delay={0} distance={14} duration={480}>
                <span className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#6D685F] mb-4 block font-sans select-none">
                  A BETTER APPROACH
                </span>
              </ScrollReveal>

              {/* Main Headline */}
              <ScrollReveal delay={80} distance={18} duration={520}>
                <h2 className="font-headline text-[38px] sm:text-[46px] md:text-[52px] leading-[1.04] tracking-[-0.025em] text-[#25231F] mb-5 font-normal">
                  There&apos;s a clearer way <br className="hidden sm:inline" />
                  to find what was left <br className="hidden sm:inline" />
                  behind.
                </h2>
              </ScrollReveal>

              {/* Supporting Line */}
              <ScrollReveal delay={160} distance={16} duration={500}>
                <p className="text-[#6D685F] text-base sm:text-[17px] leading-[1.65] mb-8 lg:mb-10 font-sans font-normal max-w-md">
                  Searching for forgotten assets shouldn&apos;t mean navigating the uncertainty alone.
                </p>
              </ScrollReveal>
            </div>

            {/* Left Image: Person holding phone with WealthPass app */}
            <ScrollReveal delay={240} distance={22} duration={580}>
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] rounded-[24px] sm:rounded-[28px] overflow-hidden border border-[#E5DED4] shadow-[0_12px_32px_rgba(37,35,31,0.06)] bg-[#E5DED4]/30">
                <img
                  src="/static/assets/wealthpass-mobile-app.jpg"
                  alt="Person holding a smartphone using the WealthPass application to discover unclaimed family assets"
                  className="w-full h-full object-cover object-center select-none"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* ==================================================
              RIGHT SIDE: Exact Reference Card Layout (~58%)
              - Light warm-beige outer panel (#ECE5DA)
              - Left side: "✕ On your own" in elegant serif
              - Right side: Nested dark card (#1E1C18) with "✓ With WealthPass" in elegant serif
              - Clean horizontal hairline separators
              - No row icons, no eyebrows, no CTA buttons
             ================================================== */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={120} distance={24} duration={600}>
              <div className="bg-[#ECE5DA] rounded-[28px] sm:rounded-[32px] p-3 sm:p-4 md:p-5 shadow-[0_16px_40px_rgba(37,35,31,0.06)] border border-[#DDD5C7]">
                <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
                  
                  {/* -----------------------------------------------
                      LEFT COLUMN: "On your own"
                     ----------------------------------------------- */}
                  <div className="px-6 sm:px-8 py-5 sm:py-6 flex flex-col justify-between">
                    {/* Header */}
                    <div className="h-14 sm:h-16 flex items-center gap-3 border-b border-[#DDD5C7]">
                      <X className="w-4 h-4 text-[#4A463F] stroke-[2.2]" />
                      <h3 className="font-headline text-2xl sm:text-[26px] font-normal text-[#25231F] tracking-[-0.015em]">
                        On your own
                      </h3>
                    </div>

                    {/* 5 Rows */}
                    <div className="flex-1 flex flex-col justify-between">
                      {comparisonRows.map((row, idx) => (
                        <div
                          key={idx}
                          className="py-5 sm:py-6 border-b border-[#DDD5C7] last:border-b-0 min-h-[82px] sm:min-h-[88px] flex items-center"
                        >
                          <p className="text-[15px] sm:text-[16px] text-[#25231F] font-sans font-normal leading-[1.5]">
                            {row.onYourOwn}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* -----------------------------------------------
                      RIGHT COLUMN: Nested Dark Card "With WealthPass"
                     ----------------------------------------------- */}
                  <div className="bg-[#1E1C18] text-[#F7F4EE] rounded-[22px] sm:rounded-[24px] px-6 sm:px-8 py-5 sm:py-6 shadow-[0_12px_32px_rgba(0,0,0,0.18)] flex flex-col justify-between transition-transform duration-300 hover:scale-[1.01]">
                    {/* Header */}
                    <div className="h-14 sm:h-16 flex items-center gap-3 border-b border-white/10">
                      <Check className="w-4 h-4 text-[#E6C687] stroke-[2.5]" />
                      <h3 className="font-headline text-2xl sm:text-[26px] font-normal text-[#F7F4EE] tracking-[-0.015em]">
                        With WealthPass
                      </h3>
                    </div>

                    {/* 5 Rows */}
                    <div className="flex-1 flex flex-col justify-between">
                      {comparisonRows.map((row, idx) => (
                        <div
                          key={idx}
                          className="py-5 sm:py-6 border-b border-white/10 last:border-b-0 min-h-[82px] sm:min-h-[88px] flex items-center"
                        >
                          <p className="text-[15px] sm:text-[16px] text-[#F7F4EE] font-sans font-normal leading-[1.5]">
                            {row.withWealthPass}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};
