import React from "react";
import { ScrollReveal } from "../motion/ScrollReveal";

interface FintechFinalCTAProps {
  onNavigate: (route: string) => void;
}

export const FintechFinalCTA: React.FC<FintechFinalCTAProps> = ({ onNavigate }) => {
  return (
    <section className="bg-[#F5F0E8] py-12 sm:py-16 lg:py-24 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal delay={0} distance={24} duration={600}>
          <div className="relative rounded-[32px] sm:rounded-[36px] overflow-hidden bg-gradient-to-r from-[#EDE7DF] via-[#EAE3DA] to-[#E5DDD2] border border-[#DED7CC] shadow-[0_20px_50px_rgba(37,35,31,0.05)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center z-10">
              <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.08] tracking-[-0.025em] text-[#25231F] font-normal mb-5">
                Take care of what they left behind
              </h2>

              <p className="text-[#6D685F] text-base sm:text-lg leading-[1.6] max-w-lg mb-8 font-sans font-normal">
                Start finding all assets and accounts now. All you need is a name and basic details to get started.
              </p>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate("/register")}
                  className="bg-[#24211D] text-[#F7F4EE] hover:bg-[#38342F] px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md hover:scale-[1.02] active:scale-[0.98] select-none"
                >
                  BEGIN SEARCH
                </button>
              </div>
            </div>

            {/* Right Image Column (Fills entire right half of card) */}
            <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] overflow-hidden z-10">
              <img
                src="/static/assets/mother-daughter-legacy.jpg"
                alt="Mother and daughter looking lovingly at a framed family photograph together"
                className="w-full h-full object-cover object-center select-none"
                loading="lazy"
              />
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
