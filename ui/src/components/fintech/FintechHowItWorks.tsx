import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  FileText,
  Banknote,
  CheckCircle2,
  ArrowRight,
  Shield,
  Layers,
  FileCheck,
  Building2,
  Lock,
} from "lucide-react";
import { ScrollReveal } from "../motion/ScrollReveal";

interface FintechHowItWorksProps {
  onNavigate: (route: string) => void;
}

export const FintechHowItWorks: React.FC<FintechHowItWorksProps> = ({
  onNavigate,
}) => {
  const [activeStep, setActiveStep] = useState(0);

  const step0Ref = useRef<HTMLDivElement>(null);
  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);

  // Monitor which step card is closest to the middle of the viewport on desktop
  useEffect(() => {
    const handleScroll = () => {
      const refs = [step0Ref, step1Ref, step2Ref];
      const viewportCenter = window.innerHeight * 0.45;

      let closestIndex = 0;
      let minDistance = Infinity;

      refs.forEach((ref, index) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        // Distance from card center to viewport center
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      setActiveStep(closestIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const steps = [
    {
      step: "01",
      tag: "DISCOVERY & VERIFICATION",
      icon: Search,
      title: "Verify & Match Across Repositories",
      description:
        "Search official statutory directories across 100+ Indian banks (UDGAM), LIC & life insurers, IEPF shares, and provident funds with privacy-preserving Aadhaar e-KYC.",
      points: [
        "Consolidated search across 100+ scheduled commercial banks",
        "Official NSDL & UIDAI identity clearance",
        "Aadhaar numbers masked — zero biometric storage",
      ],
      route: "/how-it-works/verify-match",
      actionText: "Explore Discovery Workflow",
    },
    {
      step: "02",
      tag: "STATUTORY DOCUMENTATION",
      icon: FileText,
      title: "Generate Official Bank Claim Packets",
      description:
        "Avoid branch rejections. Auto-generate compliant RBI Annexure I-A to I-H forms, pre-filled Bank Form 14, indemnity bonds, and legal heir affidavits with grounded copilot guidance.",
      points: [
        "RBI Master Directions 2025/26 compliant forms",
        "Pre-filled Bank Form 14 & indemnity bonds",
        "Branch submission checklist & officer instructions",
      ],
      route: "/how-it-works/claim-preparation",
      actionText: "View Documentation Packet",
    },
    {
      step: "03",
      tag: "SETTLEMENT & LIQUIDITY",
      icon: Banknote,
      title: "Direct Settlement & 0% Bridge Advance",
      description:
        "Receive direct NEFT/RTGS settlement from banks to verified legal heir accounts. Access 0% bridge advance liquidity while statutory bank verification processes.",
      points: [
        "Zero upfront fees — pay only upon claim success",
        "0% bridge advance while banks process claims",
        "Direct bank-to-bank settlement to verified heirs",
      ],
      route: "/how-it-works/instant-liquidity",
      actionText: "Explore Settlement & Liquidity",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="bg-[#F9F6F0] text-[#24211D] py-20 sm:py-24 lg:py-32 border-t border-b border-[#E4DDD2]/70 relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* ==================================================
            SECTION HEADER: Centered Editorial Style
           ================================================== */}
        <ScrollReveal delay={0} distance={20} duration={550}>
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 lg:mb-24">
            <span className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#625D55] mb-4 block font-sans select-none">
              DISCOVERY & SETTLEMENT JOURNEY
            </span>
            <h2 className="font-headline text-[36px] sm:text-[46px] md:text-[54px] leading-[1.05] tracking-[-0.02em] text-[#24211D] mb-5 font-normal">
              From discovery to settlement in three guided steps.
            </h2>
            <p className="text-[#625D55] text-base sm:text-[17px] leading-[1.65] max-w-2xl mx-auto font-sans font-normal">
              We transform multi-agency bureaucracy and fragmented branch visits into a structured, bank-grade digital process you can initiate from home.
            </p>
          </div>
        </ScrollReveal>

        {/* ==================================================
            STICKY SCROLL CONTAINER (Desktop 2-Col, Mobile 1-Col)
           ================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative">
          
          {/* ==================================================
              LEFT COLUMN: Explanatory Content Scrolling Naturally
             ================================================== */}
          <div className="lg:col-span-6 flex flex-col gap-16 sm:gap-20 lg:gap-28">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeStep === idx;
              const cardRef =
                idx === 0 ? step0Ref : idx === 1 ? step1Ref : step2Ref;

              return (
                <div
                  key={idx}
                  ref={cardRef}
                  className={`transition-all duration-300 rounded-3xl p-6 sm:p-8 border ${
                    isActive
                      ? "bg-white border-[#E4DDD2] shadow-[0_12px_32px_rgba(36,33,29,0.04)]"
                      : "bg-white/60 border-transparent hover:bg-white/90 hover:border-[#E4DDD2]/60"
                  }`}
                >
                  <ScrollReveal delay={idx * 80} distance={20} duration={500}>
                    {/* Step Number & Category Tag */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-headline text-3xl sm:text-4xl font-normal text-[#24211D]">
                        {item.step}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#625D55] bg-[#F5F0E8] px-3 py-1 rounded-full border border-[#E4DDD2]">
                        {item.tag}
                      </span>
                    </div>

                    {/* Step Icon & Title */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#EEDC9A] flex items-center justify-center text-[#24211D] shrink-0 mt-0.5">
                        <Icon className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <h3 className="text-xl sm:text-[22px] font-semibold text-[#24211D] font-sans leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-[#625D55] text-[15px] sm:text-[16px] leading-[1.65] font-sans mb-6">
                      {item.description}
                    </p>

                    {/* Point Checks */}
                    <ul className="space-y-3 pt-5 border-t border-[#E4DDD2]/60 mb-6">
                      {item.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-3 text-[14px] text-[#24211D] font-normal"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#003087] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mobile-only inline preview widget */}
                    <div className="lg:hidden my-6 p-4 rounded-2xl bg-[#F5F0E8] border border-[#E4DDD2]">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#625D55] mb-2 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#003087]" />
                        <span>Interactive Milestone {item.step}</span>
                      </div>
                      <p className="text-xs text-[#24211D]">
                        {idx === 0 && "100+ Commercial Banks · IRDAI · IEPF · EPFO live connected"}
                        {idx === 1 && "Compliant Annexure I-A & Bank Form 14 auto-generated"}
                        {idx === 2 && "Direct NEFT/RTGS to verified legal heir · Zero upfront fee"}
                      </p>
                    </div>

                    {/* Link Button */}
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#003087] hover:text-[#002266] transition-colors group cursor-pointer"
                    >
                      <span>{item.actionText}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>

          {/* ==================================================
              RIGHT COLUMN: Sticky Visual Stage Panel (Desktop Only)
              - Native CSS position: sticky
              - Dynamically updates as steps are scrolled
              - Releases naturally when section ends
             ================================================== */}
          <div className="hidden lg:block lg:col-span-6 sticky top-28 self-start">
            <div className="bg-white rounded-3xl border border-[#E4DDD2] p-8 shadow-[0_16px_40px_rgba(36,33,29,0.06)] relative overflow-hidden transition-all duration-300">
              
              {/* Top Navigation Progress Indicators */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#E4DDD2]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#003087]" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#24211D]">
                    Stage {steps[activeStep].step} of 03
                  </span>
                </div>
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        const targetRef =
                          i === 0 ? step0Ref : i === 1 ? step1Ref : step2Ref;
                        targetRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        });
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeStep === i
                          ? "w-8 bg-[#003087]"
                          : "w-2 bg-[#E4DDD2] hover:bg-[#625D55]"
                      }`}
                      aria-label={`Go to step ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Dynamic Step Content Crossfade */}
              <div className="min-h-[380px] flex flex-col justify-between">
                {/* Visual Stage 01: Repository Directory Engine */}
                {activeStep === 0 && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#625D55]">
                        Multi-Repository Clearance
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#003087] bg-[#EAF8FF] px-2.5 py-0.5 rounded-full border border-[#D9E2EC]">
                        <Building2 className="w-3 h-3" />
                        Live Repositories
                      </span>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      {[
                        { name: "RBI UDGAM (100+ Scheduled Banks)", status: "Connected", tag: "Statutory" },
                        { name: "IRDAI Unclaimed Life Insurance", status: "Indexed", tag: "24 Insurers" },
                        { name: "IEPF Unpaid Dividends & Shares", status: "Verified", tag: "MCA Direct" },
                        { name: "EPFO Inoperative Pension Folios", status: "Active", tag: "EPF 2025" },
                      ].map((repo, rIdx) => (
                        <div
                          key={rIdx}
                          className="flex items-center justify-between p-3.5 rounded-xl bg-[#F9F6F0] border border-[#E4DDD2]/80"
                        >
                          <div className="flex items-center gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#003087]" />
                            <span className="text-sm font-medium text-[#24211D]">
                              {repo.name}
                            </span>
                          </div>
                          <span className="text-[11px] font-semibold text-[#625D55] bg-white px-2 py-0.5 rounded border border-[#E4DDD2]">
                            {repo.tag}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 p-3.5 rounded-xl bg-[#F5F0E8] border border-[#E4DDD2] flex items-center gap-3">
                      <Lock className="w-4 h-4 text-[#003087] shrink-0" />
                      <p className="text-xs text-[#625D55]">
                        Bank-grade 256-bit encryption. Zero biometric storage under UIDAI guidelines.
                      </p>
                    </div>
                  </div>
                )}

                {/* Visual Stage 02: Statutory Documentation Dossier */}
                {activeStep === 1 && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#625D55]">
                        Standardized RBI Claim Packet
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#003087] bg-[#EAF8FF] px-2.5 py-0.5 rounded-full border border-[#D9E2EC]">
                        <FileCheck className="w-3 h-3" />
                        Branch Rejection Guard
                      </span>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      {[
                        { title: "RBI Annexure I-A to I-H Forms", note: "Deceased Depositor Settlement", ready: true },
                        { title: "Bank Form 14 Deceased Claim", note: "Auto-filled with account metadata", ready: true },
                        { title: "Indemnity Bond & Legal Heir Affidavit", note: "Stamp duty calculation included", ready: true },
                        { title: "Branch Officer Submission Checklist", note: "5-point verification audit", ready: true },
                      ].map((doc, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-center justify-between p-3.5 rounded-xl bg-[#F9F6F0] border border-[#E4DDD2]/80"
                        >
                          <div>
                            <div className="text-sm font-medium text-[#24211D]">
                              {doc.title}
                            </div>
                            <div className="text-xs text-[#625D55]">
                              {doc.note}
                            </div>
                          </div>
                          <span className="text-[11px] font-semibold text-[#108043] bg-[#E6F4EA] px-2 py-0.5 rounded">
                            Ready
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 p-3.5 rounded-xl bg-[#F5F0E8] border border-[#E4DDD2] flex items-center gap-3">
                      <Shield className="w-4 h-4 text-[#003087] shrink-0" />
                      <p className="text-xs text-[#625D55]">
                        Pre-checked against RBI Master Directions 2025 to prevent branch return trips.
                      </p>
                    </div>
                  </div>
                )}

                {/* Visual Stage 03: Direct Settlement & Liquidity */}
                {activeStep === 2 && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#625D55]">
                        Settlement & Direct Disbursement
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#108043] bg-[#E6F4EA] px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        Direct NEFT/RTGS
                      </span>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="p-4 rounded-xl bg-[#F9F6F0] border border-[#E4DDD2]">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#625D55]">
                            Disbursement Channel
                          </span>
                          <span className="text-xs font-semibold text-[#003087]">
                            Direct Bank-to-Bank
                          </span>
                        </div>
                        <p className="text-sm text-[#24211D] font-medium">
                          Settlement funds credited directly to legal heir bank account via NEFT/RTGS.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-[#F9F6F0] border border-[#E4DDD2]">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#625D55]">
                            Fee Protocol
                          </span>
                          <span className="text-xs font-semibold text-[#108043]">
                            Zero Upfront Fees
                          </span>
                        </div>
                        <p className="text-sm text-[#24211D] font-medium">
                          Success-based milestone. No cost incurred if claim does not succeed.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-[#F9F6F0] border border-[#E4DDD2]">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#625D55]">
                            Instant Liquidity Option
                          </span>
                          <span className="text-xs font-semibold text-[#003087]">
                            0% Bridge Advance
                          </span>
                        </div>
                        <p className="text-sm text-[#24211D] font-medium">
                          Optional advance liquidity while statutory bank verification completes.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-6 mt-6 border-t border-[#E4DDD2] flex items-center justify-between text-xs text-[#625D55]">
                <span>WealthPass Recovery Protocol</span>
                <span className="font-semibold text-[#24211D]">
                  Step {steps[activeStep].step} Active
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
