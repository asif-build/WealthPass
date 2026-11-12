import React from "react";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";

interface StepNavigationProps {
  prevStep?: {
    name: string;
    path: string;
  };
  nextStep?: {
    name: string;
    path: string;
  };
  onNavigate: (path: string) => void;
}

export const StepNavigation: React.FC<StepNavigationProps> = ({
  prevStep,
  nextStep,
  onNavigate,
}) => {
  return (
    <nav className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#D9E2EC]" aria-label="Step navigation">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Previous Button */}
        {prevStep ? (
          <button
            onClick={() => onNavigate(prevStep.path)}
            className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-[#F5F7FA] border border-[#D9E2EC] text-xs sm:text-sm font-bold text-[#050505] hover:border-[#0070E0] hover:text-[#0070E0] hover:bg-[#EAF5FF] transition-all duration-300 group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0070E0] transition-transform group-hover:-translate-x-1" />
            <span>← {prevStep.name}</span>
          </button>
        ) : (
          <button
            onClick={() => onNavigate("/")}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F5F7FA] border border-[#D9E2EC] text-xs sm:text-sm font-bold text-[#050505] hover:border-[#0070E0] hover:text-[#0070E0] hover:bg-[#EAF5FF] transition-all duration-300 group cursor-pointer"
          >
            <Home className="w-4 h-4 text-[#0070E0]" />
            <span>← Back to WealthPass</span>
          </button>
        )}

        {/* Center: Back to Home link */}
        <button
          onClick={() => onNavigate("/")}
          className="text-xs uppercase tracking-widest text-[#404854] font-bold hover:text-[#0070E0] transition-colors cursor-pointer"
        >
          Overview &amp; Home
        </button>

        {/* Next Button */}
        {nextStep ? (
          <button
            onClick={() => onNavigate(nextStep.path)}
            className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#0070E0] text-white text-xs sm:text-sm font-bold hover:bg-[#003087] transition-all duration-300 group cursor-pointer shadow-md"
          >
            <span>{nextStep.name} →</span>
            <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
          </button>
        ) : (
          <button
            onClick={() => onNavigate("/")}
            className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#0070E0] text-white text-xs sm:text-sm font-bold hover:bg-[#003087] transition-all duration-300 group cursor-pointer shadow-md"
          >
            <span>Back to WealthPass →</span>
            <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </nav>
  );
};
