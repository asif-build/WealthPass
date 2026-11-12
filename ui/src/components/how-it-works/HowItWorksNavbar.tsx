import React from "react";
import { ArrowLeft, ArrowRight, Shield } from "lucide-react";

interface HowItWorksNavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const HowItWorksNavbar: React.FC<HowItWorksNavbarProps> = ({
  currentPath,
  onNavigate,
}) => {
  const steps = [
    { num: "01", name: "Verify & Match", path: "/how-it-works/verify-match" },
    { num: "02", name: "Claim Preparation", path: "/how-it-works/claim-preparation" },
    { num: "03", name: "Instant Liquidity", path: "/how-it-works/instant-liquidity" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl border-b border-[#D9E2EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Back Link */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => onNavigate("/")}
            className="flex items-center gap-2.5 group text-left transition-colors cursor-pointer"
            aria-label="Return to homepage"
          >
            <div className="w-8 h-8 rounded-full bg-[#EAF5FF] border border-[#0070E0]/20 flex items-center justify-center text-[#0070E0] group-hover:bg-[#0070E0] group-hover:text-white transition-all shrink-0">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            </div>
            <span className="text-xs uppercase tracking-wider text-[#404854] font-bold group-hover:text-[#0070E0] transition-colors">
              Back to Home
            </span>
          </button>
        </div>

        {/* Step Indicator Pills (Desktop) */}
        <nav className="hidden md:flex items-center gap-1.5 bg-[#F5F7FA] p-1.5 rounded-full border border-[#D9E2EC] shadow-sm" aria-label="Process steps">
          {steps.map((step) => {
            const isActive = currentPath === step.path;
            return (
              <button
                key={step.path}
                onClick={() => onNavigate(step.path)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-[#0070E0] text-white shadow-sm"
                    : "text-[#404854] hover:text-[#0070E0] hover:bg-white"
                }`}
              >
                <span className={`font-mono text-xs ${isActive ? "text-white" : "text-[#0070E0]"}`}>{step.num}</span>
                <span>{step.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate("/sources")}
            className="hidden sm:inline-flex items-center text-xs text-[#404854] font-semibold hover:text-[#0070E0] px-3.5 py-2 rounded-full border border-[#D9E2EC] hover:border-[#0070E0] transition-all cursor-pointer bg-white shadow-sm"
          >
            Sources
          </button>
          <button
            type="button"
            onClick={() => onNavigate("/verify")}
            className="group inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#0070E0] text-white text-xs sm:text-sm font-bold hover:bg-[#003087] transition-all duration-300 cursor-pointer shadow-md"
          >
            <Shield className="w-3.5 h-3.5 text-white" />
            <span>Verify Identity</span>
            <div className="bg-white rounded-full w-7 h-7 flex items-center justify-center group-hover:scale-105 transition-transform">
              <ArrowRight className="w-3.5 h-3.5 text-[#0070E0]" />
            </div>
          </button>
        </div>
      </div>

      {/* Step Indicator Bar (Mobile) */}
      <div className="md:hidden flex border-t border-[#D9E2EC] bg-[#F5F7FA] px-3 py-2 overflow-x-auto gap-2 scrollbar-none">
        {steps.map((step) => {
          const isActive = currentPath === step.path;
          return (
            <button
              key={step.path}
              onClick={() => onNavigate(step.path)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-[11px] font-bold transition-colors flex items-center gap-1.5 ${
                isActive
                  ? "bg-[#0070E0] text-white shadow-sm"
                  : "text-[#404854] hover:text-[#0070E0] bg-white border border-[#D9E2EC]"
              }`}
            >
              <span className={`font-mono ${isActive ? "text-white" : "text-[#0070E0]"}`}>{step.num}</span>
              <span>{step.name}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
