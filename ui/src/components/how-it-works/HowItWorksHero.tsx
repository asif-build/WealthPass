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
    <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#001C48] via-[#003087] to-[#0070E0] text-white border-b border-[#003087]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          {/* Left Column: Number, Tag, Title */}
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono font-black text-5xl sm:text-6xl md:text-7xl text-white/20 leading-none select-none">
                {stepNumber}
              </span>
              <div className="h-8 w-[1px] bg-white/20" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#009CDE] font-bold block">
                {stepLabel}
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] mb-6"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl sm:text-2xl md:text-3xl font-medium text-blue-100 leading-snug mb-6"
            >
              "{quote}"
            </motion.p>
          </div>

          {/* Right Column: Supporting Description */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:max-w-md lg:pb-3"
          >
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl">
              <span className="text-[10px] uppercase tracking-widest text-[#009CDE] font-bold block mb-2">
                Overview &amp; Context
              </span>
              <p className="text-sm sm:text-base text-white leading-relaxed">
                {supportingText}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
