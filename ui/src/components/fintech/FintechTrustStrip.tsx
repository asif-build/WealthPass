import React from "react";
import { Landmark, ShieldCheck, Lock, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "../motion/ScrollReveal";

export const FintechTrustStrip: React.FC = () => {
  const trustItems = [
    {
      icon: Landmark,
      title: "RBI Standard Forms",
      description:
        "Annexure I-A to I-H compliant with RBI 2025/26 deceased depositor settlement protocols.",
    },
    {
      icon: ShieldCheck,
      title: "Statutory Coverage",
      description:
        "Direct verified guidance from RBI UDGAM, IRDAI, SEBI, IEPF, and EPFO repositories.",
    },
    {
      icon: Lock,
      title: "Privacy-Preserving e-KYC",
      description:
        "Bank-grade 256-bit encryption. Zero plaintext Aadhaar retention under UIDAI guidelines.",
    },
    {
      icon: CheckCircle2,
      title: "Zero Upfront Fees",
      description:
        "Success-based model with transparent milestones and direct NEFT/RTGS settlement.",
    },
  ];

  return (
    <section
      id="pricing"
      className="bg-[#F9F6F0] border-b border-[#E4DDD2]/80 py-12 px-6 sm:px-8 lg:px-12 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={idx}
                delay={idx * 80}
                distance={16}
                duration={480}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EEDC9A] text-[#24211D] flex items-center justify-center shrink-0 mt-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#24211D] font-sans">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#625D55] mt-1 leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
