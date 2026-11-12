import React, { useState } from "react";
import { HowItWorksHero } from "./HowItWorksHero";
import { HowItWorksSection } from "./HowItWorksSection";
import { StepNavigation } from "./StepNavigation";
import {
  ShieldCheck, UserCheck, ArrowDown,
  ArrowRight, Shield, CheckCircle2, XCircle
} from "lucide-react";

interface VerifyMatchPageProps {
  onNavigate: (path: string) => void;
}

export const VerifyMatchPage: React.FC<VerifyMatchPageProps> = ({ onNavigate }) => {
  const [selectedSourceDetail, setSelectedSourceDetail] = useState<string | null>("BANK");

  return (
    <div className="bg-[#F5F7FA] text-[#050505] min-h-screen">
      {/* HERO */}
      <HowItWorksHero
        stepNumber="01"
        stepLabel="HOW IT WORKS — STEP 01"
        title="VERIFY & MATCH."
        quote="Secure verification before WealthPass begins identifying potential asset matches."
        supportingText="Understand how identity verification, consent and multi-source matching work together to create a secure discovery process."
      />

      {/* QUICK LAUNCH BAR */}
      <div className="max-w-6xl mx-auto px-6 -mt-8 mb-12">
        <div className="bg-white border border-[#D9E2EC] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#0070E0] font-bold flex items-center gap-1.5 mb-1">
              <Shield className="w-4 h-4" /> Ready to test discovery?
            </div>
            <p className="text-xs text-[#404854]">
              Run a privacy-preserving sandbox verification with zero biometric storage.
            </p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => onNavigate("/sources")}
              className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl border border-[#D9E2EC] bg-[#F5F7FA] text-[#050505] hover:bg-[#EAF5FF] hover:border-[#0070E0] text-xs font-bold transition-all text-center cursor-pointer"
            >
              Where We Look (/sources)
            </button>
            <button
              onClick={() => onNavigate("/verify")}
              className="flex-1 sm:flex-none py-2.5 px-5 rounded-xl bg-[#0070E0] hover:bg-[#003087] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              Start Verification
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: CONSENT-BASED DATABASE CHECK */}
      <HowItWorksSection
        id="consent"
        sectionNumber="01.1"
        badge="Consent Protocol"
        title="Consent-Based Database Check"
        description="WealthPass should only access supported information sources through an appropriate user-consent flow. The purpose is to make the discovery process transparent and user-controlled, ensuring no inquiry takes place without explicit authorization."
        points={[
          "User consent: Explicit authorization initiated before any query is dispatched",
          "Controlled access: Scoped strictly to statutory asset discovery repositories",
          "Transparent verification: Full visibility into what data is checked and why",
        ]}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-[#D9E2EC] pb-3">
            <span className="text-[10px] uppercase tracking-widest text-[#0070E0] font-bold">
              Consent Gate Architecture
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold border border-emerald-200">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              Active Consent Verified
            </span>
          </div>

          <div className="bg-[#F5F7FA] p-4 rounded-xl border border-[#D9E2EC] flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#EAF5FF] text-[#0070E0] flex items-center justify-center font-bold text-xs">
                01
              </div>
              <div>
                <p className="text-xs font-bold text-[#050505]">Identity &amp; Mandate Handshake</p>
                <p className="text-[11px] text-[#404854]">Authenticated via Authorized Zero-Knowledge Provider</p>
              </div>
            </div>
            <div className="h-[1px] bg-[#D9E2EC]" />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                ✓
              </div>
              <div>
                <p className="text-xs font-bold text-[#050505]">Zero Unilateral Probing</p>
                <p className="text-[11px] text-[#404854]">Queries run in-memory; full credentials never stored</p>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-[#404854] italic">
            * Every registry handshake complies with statutory data minimization and user-controlled discovery principles.
          </p>
        </div>
      </HowItWorksSection>

      {/* SECTION 2: PRIVACY BY DESIGN VISUAL (PART 26) */}
      <HowItWorksSection
        id="privacy-by-design"
        sectionNumber="01.2"
        badge="Zero-Storage Architecture"
        title="Privacy by Design Flow"
        description="WealthPass was designed from the ground up to never hoard sensitive data. Your Aadhaar verifies your legal identity through an authorized token, but your full 12-digit number, biometric records, and PDFs never enter our database."
        points={[
          "Full Aadhaar strictly omitted: Only masked references (XXXX XXXX 4821) exist",
          "No PDF/Biometric persistence: Zero retention of identity credentials",
          "Auditable verification receipts: Cryptographic reference tokens (WP-VRF-XXXXX)",
        ]}
      >
        <div className="flex flex-col gap-3">
          <span className="text-[10px] uppercase tracking-widest text-[#0070E0] font-bold mb-1">
            Privacy-Preserving Verification Pipeline
          </span>

          <div className="flex flex-col items-center gap-2 text-xs">
            {/* 1. USER */}
            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2.5 rounded-xl border border-[#D9E2EC] text-center font-bold text-[#050505]">
              USER (Claimant)
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            {/* 2. AUTHORIZED VERIFICATION */}
            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2.5 rounded-xl border border-[#D9E2EC] text-center font-bold text-[#0070E0]">
              AUTHORIZED VERIFICATION MECHANISM
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            {/* 3. IDENTITY CONFIRMED */}
            <div className="w-full max-w-sm bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2.5 rounded-xl text-center font-bold flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> IDENTITY CONFIRMED
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            {/* 4. FULL AADHAAR: NOT RETAINED */}
            <div className="w-full max-w-sm bg-red-50 text-red-800 border border-red-200 px-4 py-2.5 rounded-xl text-center font-mono font-bold flex items-center justify-center gap-1.5">
              <XCircle className="w-3.5 h-3.5 text-red-600" /> FULL AADHAAR ✕ NOT RETAINED
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            {/* 5. MASKED REFERENCE */}
            <div className="w-full max-w-sm bg-[#EAF5FF] px-4 py-2.5 rounded-xl border border-[#0070E0]/30 text-center font-mono text-[#003087] font-bold flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0070E0]" /> MASKED REFERENCE (WP-VRF-82A91)
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            {/* 6. CONSENT */}
            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2.5 rounded-xl border border-[#D9E2EC] text-center text-[#404854] font-medium">
              CONSENT GRANTED (Active Purpose Scope)
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            {/* 7. ASSET DISCOVERY */}
            <div className="w-full max-w-sm bg-[#0070E0] text-white px-4 py-2.5 rounded-xl text-center font-bold shadow-md">
              ASSET DISCOVERY ENGINE
            </div>
          </div>
        </div>
      </HowItWorksSection>

      {/* SECTION 3: REAL-TIME PAN VALIDATION */}
      <HowItWorksSection
        id="pan-validation"
        sectionNumber="01.3"
        badge="Registry Sanity"
        title="Real-Time PAN Validation"
        description="The PAN supplied by the user is validated before proceeding with relevant discovery and matching workflows. This prevents erroneous queries and ensures all downstream matches correspond accurately to the deceased or rightful heir."
        points={[
          "Identity consistency: Verifies format, checksum, and status against authoritative databases",
          "Reduced mismatch risk: Filters out typographical errors before inquiries commence",
          "Verification before discovery: Structured gating that protects families from fragmented results",
        ]}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-[#D9E2EC] pb-3">
            <span className="text-[10px] uppercase tracking-widest text-[#0070E0] font-bold">
              PAN Registry Validation
            </span>
            <span className="text-[11px] text-[#0070E0] font-mono font-bold">
              ABCDE1234F
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="bg-[#F5F7FA] p-3.5 rounded-xl border border-[#D9E2EC] text-center">
              <span className="text-[10px] text-[#404854] uppercase tracking-wider font-semibold block mb-1">Format</span>
              <span className="text-xs font-bold text-emerald-700 flex items-center justify-center gap-1">
                ✓ Valid 10-Char
              </span>
            </div>
            <div className="bg-[#F5F7FA] p-3.5 rounded-xl border border-[#D9E2EC] text-center">
              <span className="text-[10px] text-[#404854] uppercase tracking-wider font-semibold block mb-1">Status</span>
              <span className="text-xs font-bold text-emerald-700 flex items-center justify-center gap-1">
                ✓ Verified Active
              </span>
            </div>
            <div className="bg-[#F5F7FA] p-3.5 rounded-xl border border-[#D9E2EC] text-center">
              <span className="text-[10px] text-[#404854] uppercase tracking-wider font-semibold block mb-1">Match Risk</span>
              <span className="text-xs font-bold text-[#0070E0] flex items-center justify-center gap-1">
                Low (0.01%)
              </span>
            </div>
          </div>

          <div className="bg-[#EAF5FF] p-3.5 rounded-xl border border-[#0070E0]/20 flex items-center gap-3">
            <UserCheck className="w-5 h-5 text-[#0070E0] shrink-0" />
            <p className="text-xs text-[#003087] leading-snug font-medium">
              Ensures high accuracy in matching unclaimed balances across banking and insurance records.
            </p>
          </div>
        </div>
      </HowItWorksSection>

      {/* SECTION 4: INTERACTIVE ASSET DISCOVERY DIAGRAM (PART 27) */}
      <HowItWorksSection
        id="interactive-discovery"
        sectionNumber="01.4"
        badge="Interactive Architecture"
        title="How We Find Your Assets"
        description="WealthPass does not possess a magical private database. Instead, our engine orchestrates authorized discovery queries across public regulatory platforms and transparent registries. Click any source below to inspect its operational model:"
      >
        <div className="flex flex-col gap-4">
          {/* Main Interactive Flow */}
          <div className="flex flex-col items-center gap-2 text-xs">
            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2 rounded-xl border border-[#D9E2EC] text-center font-bold text-[#050505]">
              WEALTHPASS
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2 rounded-xl border border-[#D9E2EC] text-center text-[#404854] font-medium">
              VERIFIED USER (Claimant)
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            <div className="w-full max-w-sm bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 text-center text-emerald-800 font-mono font-bold">
              CONSENT LAYER (User Scoped)
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            {/* 4 Interactive Sources */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setSelectedSourceDetail("BANK")}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  selectedSourceDetail === "BANK"
                    ? "bg-[#0070E0] border-[#0070E0] text-white shadow-sm"
                    : "bg-[#F5F7FA] border-[#D9E2EC] text-[#404854] hover:border-[#0070E0]"
                }`}
              >
                <div className="font-bold text-[11px]">BANK</div>
                <div className={`text-[10px] ${selectedSourceDetail === "BANK" ? "text-blue-100" : "text-[#404854]"}`}>RBI UDGAM</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedSourceDetail("INSURANCE")}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  selectedSourceDetail === "INSURANCE"
                    ? "bg-[#0070E0] border-[#0070E0] text-white shadow-sm"
                    : "bg-[#F5F7FA] border-[#D9E2EC] text-[#404854] hover:border-[#0070E0]"
                }`}
              >
                <div className="font-bold text-[11px]">INSURANCE</div>
                <div className={`text-[10px] ${selectedSourceDetail === "INSURANCE" ? "text-blue-100" : "text-[#404854]"}`}>IRDAI</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedSourceDetail("MF")}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  selectedSourceDetail === "MF"
                    ? "bg-[#0070E0] border-[#0070E0] text-white shadow-sm"
                    : "bg-[#F5F7FA] border-[#D9E2EC] text-[#404854] hover:border-[#0070E0]"
                }`}
              >
                <div className="font-bold text-[11px]">MUTUAL FUND</div>
                <div className={`text-[10px] ${selectedSourceDetail === "MF" ? "text-blue-100" : "text-[#404854]"}`}>SEBI MITRA</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedSourceDetail("IEPF")}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  selectedSourceDetail === "IEPF"
                    ? "bg-[#0070E0] border-[#0070E0] text-white shadow-sm"
                    : "bg-[#F5F7FA] border-[#D9E2EC] text-[#404854] hover:border-[#0070E0]"
                }`}
              >
                <div className="font-bold text-[11px]">CORP / SHARES</div>
                <div className={`text-[10px] ${selectedSourceDetail === "IEPF" ? "text-blue-100" : "text-[#404854]"}`}>IEPF</div>
              </button>
            </div>

            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2 rounded-xl border border-[#D9E2EC] text-center font-bold text-[#050505]">
              MATCHING ENGINE (Signal Scoring)
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            <div className="w-full max-w-sm bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 text-center text-emerald-800 font-mono font-bold">
              POTENTIAL ASSETS
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            <div className="w-full max-w-sm bg-[#F5F7FA] px-4 py-2 rounded-xl border border-[#D9E2EC] text-center text-[#404854] font-medium">
              SOURCE TRANSPARENCY PANEL
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            <div className="w-full max-w-sm bg-amber-50 text-amber-900 border border-amber-200 px-4 py-2 rounded-xl text-center text-xs font-mono font-bold">
              INSTITUTIONAL VERIFICATION
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#404854]" />

            <div className="w-full max-w-sm bg-[#0070E0] text-white px-4 py-2.5 rounded-xl text-center font-bold text-xs shadow-md">
              CLAIM RECOVERY
            </div>
          </div>

          {/* Source Interactive Detail Box */}
          <div className="mt-4 p-4 rounded-xl bg-[#EAF5FF] border border-[#0070E0]/20 text-xs text-[#050505] leading-relaxed">
            {selectedSourceDetail === "BANK" && (
              <div>
                <strong className="text-[#003087] block mb-1">RBI UDGAM (Bank Deposits Discovery):</strong>
                Queries eligible unclaimed deposits across 30+ member commercial banks. Uses permissible identifiers (Account holder name, PAN indicator, branch district). Zero account credentials ever requested.
              </div>
            )}
            {selectedSourceDetail === "INSURANCE" && (
              <div>
                <strong className="text-[#003087] block mb-1">IRDAI Bima Bharosa / Insurers:</strong>
                Queries unclaimed death claims, survival benefits, and premium refunds across life insurers like LIC. Transmission requires original claim Form 3783 to the branch.
              </div>
            )}
            {selectedSourceDetail === "MF" && (
              <div>
                <strong className="text-[#003087] block mb-1">SEBI MITRA (Mutual Fund Tracing):</strong>
                Assists investors in tracing inactive and dormant mutual fund folios across Asset Management Companies and RTAs (CAMS/KFintech). Folio transmission handled through KYC verification.
              </div>
            )}
            {selectedSourceDetail === "IEPF" && (
              <div>
                <strong className="text-[#003087] block mb-1">IEPF Authority (Corporate Shares &amp; Dividends):</strong>
                Identifies unclaimed dividends and equity shares transferred under Section 124(5) of the Companies Act. Recovery requires Form IEPF-5 filing and Nodal Officer verification.
              </div>
            )}
          </div>
        </div>
      </HowItWorksSection>

      {/* STEP NAVIGATION */}
      <StepNavigation
        nextStep={{
          name: "02 — Claim Preparation",
          path: "/how-it-works/claim-preparation",
        }}
        onNavigate={onNavigate}
      />
    </div>
  );
};
