import React from "react";
import { motion } from "framer-motion";

interface HowItWorksSectionProps {
  id?: string;
  sectionNumber: string;
  badge?: string;
  title: string;
  description: string;
  points?: string[];
  disclaimer?: string;
  children?: React.ReactNode;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  id,
  sectionNumber,
  badge,
  title,
  description,
  points,
  disclaimer,
  children,
}) => {
  return (
    <section id={id} className="py-16 md:py-24 border-b border-[#E4DDD2] relative bg-[#F5F0E8] text-[#24211D]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Large Section Number (Desktop) */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col items-center lg:items-start gap-3 lg:pt-2">
            <span className="font-mono text-3xl sm:text-4xl lg:text-5xl text-[#8C8275]/50 select-none">
              {sectionNumber}
            </span>
            {badge && (
              <span className="text-[10px] uppercase tracking-widest text-[#1C1A17] bg-[#FAF7F2] border border-[#E4DDD2] px-3 py-1 rounded-full font-mono font-medium">
                {badge}
              </span>
            )}
          </div>

          {/* CENTER: Main Explanation & Checklist */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="font-headline text-2xl sm:text-3xl font-normal text-[#1C1A17] tracking-tight mb-4 leading-snug">
                {title}
              </h2>
              <p className="text-sm sm:text-base text-[#625D55] leading-relaxed mb-8 font-sans">
                {description}
              </p>

              {/* Bullet / Check Points if provided */}
              {points && points.length > 0 && (
                <ul className="flex flex-col gap-3.5 mb-8 bg-white p-5 sm:p-6 rounded-2xl border border-[#E4DDD2] shadow-sm">
                  {points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#4A453E]">
                      <span className="w-5 h-5 rounded-full bg-[#FAF7F2] border border-[#E4DDD2] text-[#1C1A17] flex items-center justify-center shrink-0 mt-0.5 text-xs font-semibold">
                        ✓
                      </span>
                      <span className="leading-snug pt-0.5">{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Disclaimer / Important Note if provided */}
              {disclaimer && (
                <div className="p-4 sm:p-5 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-xs text-[#625D55] leading-relaxed font-normal">
                  <span className="font-mono font-semibold block uppercase tracking-wider text-[10px] text-[#1C1A17] mb-1">
                    Regulatory &amp; Legal Note
                  </span>
                  {disclaimer}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Interactive Visual / Diagram / Checklist */}
          <div className="lg:col-span-5 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4DDD2] shadow-sm relative overflow-hidden text-[#1C1A17]"
            >
              {children}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
