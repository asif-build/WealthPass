import React from "react";
import { Shield } from "lucide-react";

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
    <header className="sticky top-0 z-50 w-full bg-[#1C1A17] border-b border-[#2E2A24] text-[#EDE7DF] shadow-md">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-18 flex items-center justify-between gap-4">
        {/* Back Link with Brand */}
        <div className="flex items-center gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="flex items-center gap-2.5 focus:outline-none select-none group"
            aria-label="WealthPass Home"
          >
            <div className="w-8 h-8 rounded-xl bg-black border border-[#38332B] flex items-center justify-center p-1.5 text-white shrink-0 group-hover:scale-105 transition-transform">
              <svg
                viewBox="0 0 100 100"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full block text-white"
                aria-hidden="true"
              >
                <path d="M 28.5 0 L 33.7 38.5 L 57.5 31.2 L 34.0 54.0 L 28.5 98.0 L 23.5 59.5 L 0 67.5 L 23.5 43.5 Z" />
                <path d="M 69.5 0 L 74.5 38.5 L 99.5 31.2 L 74.5 54.0 L 69.5 98.0 L 64.5 59.5 L 41.5 67.5 L 64.5 43.5 Z" />
              </svg>
            </div>
            <span className="text-lg font-sans font-medium text-white tracking-tight">
              WealthPass
            </span>
          </a>
        </div>

        {/* Step Indicator Pills (Desktop) */}
        <nav className="hidden md:flex items-center gap-1.5 bg-[#25221E] p-1.5 rounded-full border border-[#38332B]" aria-label="Process steps">
          {steps.map((step) => {
            const isActive = currentPath === step.path;
            return (
              <button
                key={step.path}
                onClick={() => onNavigate(step.path)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-[#FAF7F2] text-[#1C1A17] font-semibold shadow-sm"
                    : "text-[#D5CEC4] hover:text-white hover:bg-[#38332B]/50"
                }`}
              >
                <span className={`font-mono text-xs ${isActive ? "text-[#1C1A17]" : "text-[#8C8275]"}`}>{step.num}</span>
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
            className="hidden sm:inline-flex items-center text-xs text-[#D5CEC4] font-medium hover:text-white px-3.5 py-1.5 rounded-full border border-[#38332B] hover:border-[#D5CEC4]/40 transition-all cursor-pointer bg-[#25221E]"
          >
            Sources
          </button>
          <button
            type="button"
            onClick={() => onNavigate("/verify")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FAF7F2] text-[#1C1A17] text-xs font-semibold hover:bg-white transition-all cursor-pointer shadow-sm active:scale-[0.98]"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Verify Identity</span>
          </button>
        </div>
      </div>

      {/* Step Indicator Bar (Mobile) */}
      <div className="md:hidden flex border-t border-[#2E2A24] bg-[#25221E] px-4 py-2 overflow-x-auto gap-2 scrollbar-none">
        {steps.map((step) => {
          const isActive = currentPath === step.path;
          return (
            <button
              key={step.path}
              onClick={() => onNavigate(step.path)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-[11px] font-medium transition-colors flex items-center gap-1.5 ${
                isActive
                  ? "bg-[#FAF7F2] text-[#1C1A17] font-semibold shadow-sm"
                  : "text-[#D5CEC4] hover:text-white bg-[#1C1A17] border border-[#38332B]"
              }`}
            >
              <span className={`font-mono ${isActive ? "text-[#1C1A17]" : "text-[#8C8275]"}`}>{step.num}</span>
              <span>{step.name}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
