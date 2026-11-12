import React from "react";
import { HowItWorksHero } from "./HowItWorksHero";
import { HowItWorksSection } from "./HowItWorksSection";
import { StepNavigation } from "./StepNavigation";
import { ArrowDown, DollarSign, RefreshCw } from "lucide-react";

interface InstantLiquidityPageProps {
  onNavigate: (path: string) => void;
}

export const InstantLiquidityPage: React.FC<InstantLiquidityPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F5F7FA] text-[#050505] min-h-screen">
      {/* HERO */}
      <HowItWorksHero
        stepNumber="03"
        stepLabel="HOW IT WORKS — STEP 03"
        title="INSTANT LIQUIDITY."
        quote="Bridge the gap between identifying an asset and receiving its recovery proceeds."
        supportingText="Understand how WealthPass can structure a potential liquidity pathway while the underlying recovery process continues."
      />

      {/* SECTION 1: ZERO-UPFRONT PROCESSING FEE */}
      <HowItWorksSection
        id="zero-fee"
        sectionNumber="03.1"
        badge="Fee Transparency"
        title="Zero-Upfront Processing Fee"
        description="Users should not be required to pay an upfront processing fee within the proposed WealthPass model. We believe families searching for their inheritance should never encounter upfront barriers or hidden discovery costs."
        points={[
          "Zero upfront deposit: No search fees, no mandatory upfront retainer",
          "Transparent economics: Terms and fees are fully disclosed before any authorization",
          "Aligned incentives: The platform focuses on successful documentation and legitimate closure",
        ]}
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-[#D9E2EC] pb-2">
            <span className="text-[10px] uppercase tracking-widest text-[#0070E0] font-bold">
              Transparent Fee Structure
            </span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>

          <div className="space-y-2.5">
            <div className="bg-[#F5F7FA] p-3 rounded-xl border border-[#D9E2EC] flex items-center justify-between">
              <span className="text-xs text-[#050505] font-semibold">Initial Registry Search</span>
              <span className="text-xs font-bold text-emerald-700">₹0 (Free)</span>
            </div>
            <div className="bg-[#F5F7FA] p-3 rounded-xl border border-[#D9E2EC] flex items-center justify-between">
              <span className="text-xs text-[#050505] font-semibold">Identity &amp; Document Check</span>
              <span className="text-xs font-bold text-emerald-700">₹0 (Free)</span>
            </div>
            <div className="bg-[#F5F7FA] p-3 rounded-xl border border-[#D9E2EC] flex items-center justify-between">
              <span className="text-xs text-[#050505] font-semibold">Upfront Platform Retainer</span>
              <span className="text-xs font-bold text-emerald-700">₹0 (Zero Upfront)</span>
            </div>
          </div>

          <p className="text-[11px] text-[#404854] mt-1 italic">
            * Complete transparency is maintained at every phase of the recovery and bridge liquidity roadmap.
          </p>
        </div>
      </HowItWorksSection>

      {/* SECTION 2: IMMEDIATE CASH FLOW FOR FAMILIES */}
      <HowItWorksSection
        id="cash-flow"
        sectionNumber="03.2"
        badge="Liquidity Bridge Concept"
        title="Immediate Cash Flow for Families"
        description="Where eligible and supported, WealthPass can be designed to provide a liquidity bridge for families while the underlying asset recovery process is being completed. Often, claims take 30 to 90 days to settle through statutory institutional queues; an advance helps families cover immediate life obligations."
        disclaimer="Eligible users may be able to access a structured liquidity pathway, subject to verification, eligibility and applicable terms. Approval and advance amounts depend on asset confirmation, underwriting criteria, and regulated partner approval."
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-[#D9E2EC] pb-2">
            <span className="text-[10px] uppercase tracking-widest text-[#0070E0] font-bold">
              The Liquidity Bridge Model
            </span>
            <span className="text-[10px] text-[#0070E0] bg-[#EAF5FF] px-2.5 py-0.5 rounded-full font-bold border border-[#0070E0]/20">
              Concept
            </span>
          </div>

          <div className="bg-[#F5F7FA] p-4 rounded-xl border border-[#D9E2EC] flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#EAF5FF] text-[#0070E0] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                1
              </div>
              <p className="text-xs text-[#404854]">
                <strong className="text-[#050505]">Verified Asset as Foundation:</strong> The confirmed institutional claim serves as the security basis for underwriting.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#EAF5FF] text-[#0070E0] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                2
              </div>
              <p className="text-xs text-[#404854]">
                <strong className="text-[#050505]">Timely Disbursal:</strong> Approved funds can be transferred directly to the verified legal heir's bank account.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#EAF5FF] text-[#0070E0] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                3
              </div>
              <p className="text-xs text-[#404854]">
                <strong className="text-[#050505]">Zero Stress During Waiting:</strong> Urgent expenses are met while the institutional claim finishes its legal cycle.
              </p>
            </div>
          </div>
        </div>
      </HowItWorksSection>

      {/* SECTION 3: SECURE, AUTOMATED PAYBACK PATH */}
      <HowItWorksSection
        id="payback-path"
        sectionNumber="03.3"
        badge="Settlement Mechanism"
        title="Secure, Automated Payback Path"
        description="If a liquidity bridge is provided, repayment/recovery settlement should follow a clearly defined and transparent mechanism. When the institution releases the full claim amount, the advance is settled automatically with zero manual follow-up required."
      >
        <div className="flex flex-col gap-3">
          <span className="text-[10px] uppercase tracking-widest text-[#0070E0] font-bold mb-2">
            Settlement Lifecycle Flow
          </span>

          {/* Visual Lifecycle */}
          <div className="flex flex-col items-center gap-2 text-xs">
            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2 rounded-xl border border-[#D9E2EC] text-center font-bold text-[#050505]">
              ASSET IDENTIFIED
            </div>
            <ArrowDown className="w-3 h-3 text-[#404854]" />

            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2 rounded-xl border border-[#D9E2EC] text-center font-bold text-[#050505]">
              ELIGIBILITY CHECK
            </div>
            <ArrowDown className="w-3 h-3 text-[#404854]" />

            <div className="w-full max-w-sm bg-[#EAF5FF] px-4 py-2 rounded-xl border border-[#0070E0]/30 text-center font-bold text-[#003087]">
              LIQUIDITY BRIDGE
            </div>
            <ArrowDown className="w-3 h-3 text-[#404854]" />

            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2 rounded-xl border border-[#D9E2EC] text-center font-bold text-[#050505]">
              CLAIM RECOVERY
            </div>
            <ArrowDown className="w-3 h-3 text-[#404854]" />

            <div className="w-full max-w-sm bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-xl text-center font-bold">
              SETTLEMENT
            </div>
          </div>

          <div className="mt-2 p-3 bg-[#EAF5FF] rounded-xl border border-[#0070E0]/20 flex items-center gap-2.5">
            <RefreshCw className="w-4 h-4 text-[#0070E0] shrink-0" />
            <p className="text-[11px] text-[#003087] font-medium">
              Remaining balance after advance settlement is transferred directly to the beneficiary.
            </p>
          </div>
        </div>
      </HowItWorksSection>

      {/* SECTION 4: TRANSPARENT STATUS */}
      <HowItWorksSection
        id="transparent-status"
        sectionNumber="03.4"
        badge="Product Concept"
        title="Transparent Status"
        description="A real-time status component provides complete visibility into every checkpoint of the recovery process, showing what has been identified, what is under review, and what is available."
        disclaimer="Important Prototype Notice: This is a product concept and prototype display. WealthPass does not represent fictional transactions as completed or claim fabricated institutional partnerships."
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-[#D9E2EC] pb-2">
            <span className="text-[10px] uppercase tracking-widest text-[#0070E0] font-bold">
              WEALTHPASS RECOVERY
            </span>
            <span className="text-[10px] text-[#404854] uppercase tracking-wider font-semibold">
              Prototype View
            </span>
          </div>

          {/* Mock Status Component */}
          <div className="flex flex-col gap-2.5">
            {/* Status 1 */}
            <div className="bg-emerald-50 px-4 py-3 rounded-xl border border-emerald-200 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-900">Asset</span>
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                Potentially Identified ✓
              </span>
            </div>

            {/* Status 2 */}
            <div className="bg-amber-50 px-4 py-3 rounded-xl border border-amber-200 flex items-center justify-between">
              <span className="text-xs font-bold text-amber-900">Eligibility</span>
              <span className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                Under Review ●
              </span>
            </div>

            {/* Status 3 */}
            <div className="bg-[#F5F7FA] px-4 py-3 rounded-xl border border-[#D9E2EC] flex items-center justify-between opacity-80">
              <span className="text-xs font-bold text-[#404854]">Recovery</span>
              <span className="text-xs font-medium text-[#404854] flex items-center gap-1.5">
                Pending ○
              </span>
            </div>

            {/* Status 4 */}
            <div className="bg-[#EAF5FF] px-4 py-3 rounded-xl border border-[#0070E0]/30 flex items-center justify-between">
              <span className="text-xs font-bold text-[#003087]">Liquidity</span>
              <span className="text-xs font-bold text-[#0070E0] flex items-center gap-1.5">
                Available if Eligible ○
              </span>
            </div>
          </div>
        </div>
      </HowItWorksSection>

      {/* STEP NAVIGATION */}
      <StepNavigation
        prevStep={{
          name: "02 Claim Preparation",
          path: "/how-it-works/claim-preparation",
        }}
        onNavigate={onNavigate}
      />
    </div>
  );
};
