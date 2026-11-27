import React from "react";
import { motion } from "framer-motion";

interface HowItWorksHeroProps {
  stepNumber: string;
  stepLabel: string;
  title: string;
  quote: string;
  supportingText: string;
}

export const HowItWorksHero: React.FC<HowItWorksHeroProps> = ({
  stepNumber,
  stepLabel,
  title,
  quote,
  supportingText,
}) => {
  return (
    <section className="relative pt-14 pb-16 md:pt-20 md:pb-24 px-6 sm:px-8 lg:px-12 bg-[#1C1A17] text-[#EDE7DF] border-b border-[#2E2A24] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          {/* Left Column: Number, Tag, Title */}
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono text-4xl sm:text-5xl text-[#8C8275] leading-none select-none">
                {stepNumber}
              </span>
              <div className="h-6 w-[1px] bg-[#38332B]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A89E90] block">
                {stepLabel}
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal leading-[1.08] tracking-[-0.02em] mb-5"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="text-lg sm:text-xl font-normal text-[#D5CEC4] leading-relaxed mb-4 max-w-2xl font-sans"
            >
              {quote}
            </motion.p>
          </div>

          {/* Right Column: Supporting Description */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="lg:max-w-md lg:pb-2"
          >
            <div className="bg-[#25221E] p-6 rounded-2xl border border-[#38332B] shadow-lg">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8275] font-semibold block mb-2">
                Overview &amp; Context
              </span>
              <p className="text-xs sm:text-sm text-[#D5CEC4] leading-relaxed font-sans">
                {supportingText}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
