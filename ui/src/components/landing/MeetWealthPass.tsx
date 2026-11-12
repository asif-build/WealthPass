import React from "react";
import { ArrowRight, Search, FileCheck, HelpCircle, CheckSquare } from "lucide-react";

export const MeetWealthPass: React.FC = () => {
  const handleScrollToHowItWorks = () => {
    const el = document.getElementById("how-it-works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="meet-wealthpass"
      className="bg-[#F5F7FA] px-6 py-24 select-none border-b border-[#D9E2EC]"
      aria-label="Meet WealthPass"
    >
      <div className="max-w-[88rem] mx-auto">
        {/* ROW 1: Two-column editorial header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16 items-start">
          {/* Left Column */}
          <div>
            <h2
              className="text-4xl md:text-6xl font-bold leading-tight mb-8 text-[#050505] tracking-tight font-sans"
              style={{ letterSpacing: "-0.04em" }}
            >
              Meet WealthPass.
            </h2>
            <button
              type="button"
              onClick={handleScrollToHowItWorks}
              className="inline-flex items-center gap-3 bg-[#0070E0] text-white pl-6 pr-2 py-2 rounded-full hover:bg-[#005BB5] transition-all duration-200 group text-sm md:text-base font-semibold shadow-sm cursor-pointer"
            >
              <span>Discover How It Works</span>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <ArrowRight className="w-4 h-4 text-[#0070E0]" />
              </div>
            </button>
          </div>

          {/* Right Column */}
          <div>
            <p className="text-[#404854] text-xl sm:text-2xl md:text-3xl leading-relaxed font-normal">
              WealthPass helps families navigate the complex journey of finding and claiming financial assets left behind by loved ones.
            </p>
          </div>
        </div>

        {/* ROW 2: 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* CARD 1: Spans two columns on large screens — Crisp White Surface */}
          <div className="lg:col-span-2 rounded-2xl min-h-[320px] p-8 flex flex-col justify-between bg-white border border-[#D9E2EC] transition-all duration-300 hover:-translate-y-1 hover:border-[#0070E0]/50 shadow-sm relative overflow-hidden group">
            {/* Subtle decorative background watermarks */}
            <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
              <Search className="w-48 h-48 text-[#0070E0]" />
            </div>

            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#0070E0] bg-[#EAF5FF] border border-[#D9E2EC] mb-6">
                Discovery Engine
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#050505] leading-snug mb-3">
                Find What Belongs to You
              </h3>
            </div>

            <div className="relative z-10">
              <p className="text-[#404854] text-sm sm:text-base max-w-sm leading-relaxed">
                Bring relevant information together and identify potential unclaimed assets through supported discovery workflows.
              </p>
            </div>
          </div>

          {/* CARD 2: Deep Signature PayPal Blue */}
          <div className="rounded-2xl min-h-[320px] p-7 flex flex-col justify-between bg-gradient-to-br from-[#003087] via-[#004BB5] to-[#0070E0] text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-sm border border-white/10">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-6 border border-white/20">
                <FileCheck className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-bold leading-snug text-white whitespace-pre-line mb-3">
                Clear Steps.{"\n"}Less Confusion.
              </h3>
            </div>
            <div>
              <p className="text-white/90 text-sm leading-relaxed">
                Understand the documents, requirements, and next steps associated with your claim.
              </p>
            </div>
          </div>

          {/* CARD 3: Soft Ice Blue */}
          <div className="rounded-2xl min-h-[320px] p-7 flex flex-col justify-between bg-[#EAF5FF] border border-[#D9E2EC] transition-all duration-300 hover:-translate-y-1 hover:border-[#0070E0]/50 shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-6 border border-[#D9E2EC]">
                <HelpCircle className="w-5 h-5 text-[#0070E0]" />
              </div>
              <h3 className="text-2xl font-bold text-[#003087] leading-snug whitespace-pre-line mb-3">
                Guidance{"\n"}That Helps
              </h3>
            </div>
            <div>
              <p className="text-[#404854] text-sm leading-relaxed">
                Get simple explanations of claim fields and document requirements with WealthPass Claim Copilot.
              </p>
            </div>
          </div>

          {/* CARD 4: Clean White Surface */}
          <div className="rounded-2xl min-h-[320px] p-7 flex flex-col justify-between bg-white border border-[#D9E2EC] transition-all duration-300 hover:-translate-y-1 hover:border-[#0070E0]/50 shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] flex items-center justify-center mb-6 border border-[#D9E2EC]">
                <CheckSquare className="w-5 h-5 text-[#0070E0]" />
              </div>
              <h3 className="text-2xl font-bold text-[#050505] leading-snug whitespace-pre-line mb-3">
                Track Your{"\n"}Progress
              </h3>
            </div>
            <div>
              <p className="text-[#404854] text-sm leading-relaxed">
                Keep prepared claims, outstanding tasks, and recorded status updates organized in one place.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
