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
    <section id={id} className="py-16 md:py-24 border-b border-[#D9E2EC] relative bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Large Section Number (Desktop) */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:pt-2">
            <span className="font-mono font-black text-3xl sm:text-4xl lg:text-5xl text-[#0070E0]/30 select-none">
              {sectionNumber}
            </span>
            {badge && (
              <span className="text-[10px] uppercase tracking-widest text-[#0070E0] bg-[#EAF5FF] border border-[#0070E0]/20 px-3 py-1 rounded-full font-bold">
                {badge}
              </span>
            )}
          </div>

          {/* CENTER: Main Explanation & Checklist */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#050505] tracking-tight mb-5 leading-snug">
                {title}
              </h2>
              <p className="text-sm sm:text-base text-[#404854] leading-relaxed mb-8">
                {description}
              </p>

              {/* Bullet / Check Points if provided */}
              {points && points.length > 0 && (
                <ul className="flex flex-col gap-3.5 mb-8 bg-white p-5 sm:p-6 rounded-2xl border border-[#D9E2EC] shadow-sm">
                  {points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#404854]">
                      <span className="w-5 h-5 rounded-full bg-[#EAF5FF] text-[#0070E0] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                        ✓
                      </span>
                      <span className="leading-snug pt-0.5">{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Disclaimer / Important Note if provided */}
              {disclaimer && (
                <div className="p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed font-normal">
                  <span className="font-bold block uppercase tracking-wider text-[10px] text-amber-800 mb-1">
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
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D9E2EC] shadow-sm relative overflow-hidden text-[#050505]"
            >
              {children}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
