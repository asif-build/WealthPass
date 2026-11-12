"use client";

import React, { useState } from "react";
import {
  Landmark,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { ScrollReveal } from "../motion/ScrollReveal";

interface FintechBankAccountSearchSectionProps {
  onNavigate?: (route: string) => void;
}

interface BankPolicy {
  name: string;
  code: string;
  simplifiedLimit: string;
  deaTurnoverTime: string;
  nomineeRule: string;
  tatDays: string;
  formsRequired: string[];
}

const INDIAN_BANKS: BankPolicy[] = [
  {
    name: "State Bank of India (SBI)",
    code: "SBI",
    simplifiedLimit: "Up to ₹5,00,000",
    deaTurnoverTime: "10 Years inoperative",
    nomineeRule: "Settlement within 15 days on KYC & Death Certificate",
    tatDays: "15-21 working days",
    formsRequired: ["Annexure A (Claim Form)", "Annexure C (Indemnity Bond)", "Death Certificate", "Legal Heir KYC"],
  },
  {
    name: "HDFC Bank",
    code: "HDFC",
    simplifiedLimit: "Up to ₹5,00,000",
    deaTurnoverTime: "10 Years inoperative",
    nomineeRule: "Immediate settlement to registered nominee under RBI Rule 45ZA",
    tatDays: "10-15 working days",
    formsRequired: ["Deceased Claim Form (Form 15H)", "Letter of Disclaimer", "Proof of Legal Heirship", "Original Deposit Receipts"],
  },
  {
    name: "ICICI Bank",
    code: "ICICI",
    simplifiedLimit: "Up to ₹5,00,000",
    deaTurnoverTime: "10 Years inoperative",
    nomineeRule: "Streamlined verification with DigiLocker integration",
    tatDays: "12-18 working days",
    formsRequired: ["Settlement of Deceased Account Form", "Annexure II (Affidavit)", "Indemnity Form", "Death Certificate"],
  },
  {
    name: "Punjab National Bank (PNB)",
    code: "PNB",
    simplifiedLimit: "Up to ₹2,50,000",
    deaTurnoverTime: "10 Years inoperative",
    nomineeRule: "Fast-track processing for registered surviving joint holders",
    tatDays: "20-25 working days",
    formsRequired: ["Deceased Claim Application", "Surety / Guarantor Form", "Legal Heir Affidavit", "Passbook / TDR Certificate"],
  },
  {
    name: "Bank of Baroda",
    code: "BOB",
    simplifiedLimit: "Up to ₹5,00,000",
    deaTurnoverTime: "10 Years inoperative",
    nomineeRule: "Direct credit to claimant verified account upon KYC clearance",
    tatDays: "15-20 working days",
    formsRequired: ["Form 49 (Claim Form)", "Indemnity Letter (Format 1)", "Death Certificate", "Heir Identity Proofs"],
  },
  {
    name: "Axis Bank",
    code: "AXIS",
    simplifiedLimit: "Up to ₹5,00,000",
    deaTurnoverTime: "10 Years inoperative",
    nomineeRule: "Digital verification available for pre-registered survivors",
    tatDays: "14-18 working days",
    formsRequired: ["Deceased Settlement Form", "Indemnity with Sureties", "Legal Heir Declaration", "PAN & Aadhaar Copies"],
  },
];

export const FintechBankAccountSearchSection: React.FC<FintechBankAccountSearchSectionProps> = ({
  onNavigate,
}) => {
  const [selectedBankIndex, setSelectedBankIndex] = useState(0);
  const selectedBank = INDIAN_BANKS[selectedBankIndex];

  const handleStartSearch = () => {
    if (onNavigate) {
      onNavigate("/register");
    } else {
      window.location.href = "/register";
    }
  };

  return (
    <section
      id="bank-account-search"
      className="bg-[#FAF7F2] text-[#25231F] py-20 sm:py-28 lg:py-32 border-t border-[#E5DED4]/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* ============================================================ */}
        {/* HEADER: Editorial Category Eyebrow & Main Title */}
        {/* ============================================================ */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16 sm:mb-20">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5DED4]/60 border border-[#D5CEC4] text-[#003087] text-xs font-mono font-medium tracking-wider uppercase mb-2">
              <Landmark className="w-3.5 h-3.5 text-[#0070E0]" />
              <span>Statutory Banking Asset Discovery</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="font-headline text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] text-[#111111] font-normal tracking-[-0.02em]">
              Find bank accounts of a deceased person across Indian institutions.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-sm sm:text-base lg:text-[17px] text-[#545D68] leading-relaxed max-w-2xl mx-auto font-sans">
              Over <strong className="text-[#111111] font-semibold">₹78,200 Crores</strong> in forgotten savings, dormant accounts, and maturing fixed deposits are held across Indian public and private banks. WealthPass conducts confidential, non-alerting cross-registry searches without triggering premature account freezes.
            </p>
          </ScrollReveal>
        </div>

        {/* ============================================================ */}
        {/* 4 KEY STATUTORY METRICS (In Indian Rupees & Indian Banking Context) */}
        {/* ============================================================ */}
        <ScrollReveal delay={250}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-16 sm:mb-20">
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5DED4] shadow-sm space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#0070E0] font-semibold block">
                RBI DEA Fund Pool
              </span>
              <div className="text-2xl sm:text-3xl font-bold text-[#111111] font-sans tracking-tight">
                ₹78,213+ Cr
              </div>
              <p className="text-xs text-[#545D68] leading-relaxed">
                Unclaimed balances transferred under Banking Regulation Act Section 26A.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5DED4] shadow-sm space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#003087] font-semibold block">
                Covered Institutions
              </span>
              <div className="text-2xl sm:text-3xl font-bold text-[#111111] font-sans tracking-tight">
                30+ Banks
              </div>
              <p className="text-xs text-[#545D68] leading-relaxed">
                Integrated search spanning SBI, HDFC, ICICI, PNB, BoB &amp; regional rural banks.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5DED4] shadow-sm space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#108043] font-semibold block">
                Non-Alerting Discovery
              </span>
              <div className="text-2xl sm:text-3xl font-bold text-[#111111] font-sans tracking-tight">
                100% Read-Only
              </div>
              <p className="text-xs text-[#545D68] leading-relaxed">
                No notification to branch managers; prevents accidental debit freezes on survivor accounts.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5DED4] shadow-sm space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-semibold block">
                Simplified Settlement
              </span>
              <div className="text-2xl sm:text-3xl font-bold text-[#111111] font-sans tracking-tight">
                Up to ₹5 Lakh
              </div>
              <p className="text-xs text-[#545D68] leading-relaxed">
                Claimable by legal heirs without court probate or succession certificate under RBI limits.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* ============================================================ */}
        {/* TWO-COLUMN EDITORIAL HERO: The Problem vs The Solution */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16 sm:mb-24">
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal>
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest text-[#0070E0] font-bold">
                  The Indian Banking Maze
                </span>
                <h3 className="font-headline text-2xl sm:text-3xl lg:text-[36px] leading-tight text-[#111111]">
                  Why searching for family bank accounts manually fails.
                </h3>
                <p className="text-sm sm:text-base text-[#545D68] leading-relaxed font-sans">
                  When a parent or relative passes away in India, their bank accounts don’t come with a central directory. Families are left sifting through old passbooks, locked almirahs, and tax receipts.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/70 border border-[#E5DED4]">
                  <div className="w-6 h-6 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✕
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#111111]">
                      Branch-by-Branch Inquiries
                    </h4>
                    <p className="text-xs text-[#545D68] leading-relaxed">
                      Visiting dozens of individual bank branches with no certainty that an account even exists there.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/70 border border-[#E5DED4]">
                  <div className="w-6 h-6 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✕
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#111111]">
                      Premature Account Freezes
                    </h4>
                    <p className="text-xs text-[#545D68] leading-relaxed">
                      Informing a branch too early can cause immediate debit blocks on joint accounts that living family members still rely on for daily expenses.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/70 border border-[#E5DED4]">
                  <div className="w-6 h-6 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✕
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#111111]">
                      Complex Statutory Paperwork
                    </h4>
                    <p className="text-xs text-[#545D68] leading-relaxed">
                      Navigating bank-specific Annexure A, indemnity bonds with sureties, and succession laws without legal guidance.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal>
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5DED4] shadow-lg space-y-6">
                <div className="flex items-center justify-between border-b border-[#F0ECE1] pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#EAF5FF] text-[#003087] flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-[#0070E0]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#111111]">
                        The WealthPass Bank Search
                      </h4>
                      <span className="text-[11px] text-[#545D68]">
                        Digital • Confidential • Automated
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    RBI UDGAM Aligned
                  </span>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-[#404854]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#111111]">Consolidated Search Across 30+ Banks:</strong> Enter basic deceased identification (Name, PAN, state) to query public, private, and regional banks simultaneously.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#111111]">Zero Premature Freeze Risk:</strong> Our preliminary inquiry is read-only and non-alerting. Banks are not notified of the death until you explicitly choose to file a formal claim.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#111111]">Full Balance &amp; Interest Visibility:</strong> Discover uncredited term deposit interest, dormant savings balances, and funds transferred to the RBI DEA Fund.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#111111]">Pre-filled Heir Claim Dossiers:</strong> Download bank-approved claim packets (Annexure A, indemnity formats, checklist) tailored specifically to your relative’s institution.
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#F0ECE1]">
                  <button
                    onClick={handleStartSearch}
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer hover:scale-[1.02]"
                  >
                    <span>Start Free Bank Account Search</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-center text-[10px] text-[#545D68] mt-2">
                    Takes ~2 minutes • Strictly confidential • No credit card required
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* ============================================================ */}
        {/* INTERACTIVE BANK POLICY & DECEASED CLAIM LOOKUP */}
        {/* ============================================================ */}
        <ScrollReveal>
          <div className="p-6 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#E5DED4] shadow-md space-y-8 mb-16 sm:mb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#F0ECE1] pb-6">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#0070E0] font-bold">
                  Interactive Policy Directory
                </span>
                <h3 className="font-headline text-2xl sm:text-3xl text-[#111111]">
                  Explore Deceased Claim Policies Across Major Indian Banks
                </h3>
                <p className="text-xs sm:text-sm text-[#545D68]">
                  Select an institution to inspect its simplified settlement thresholds, processing timelines, and statutory documentation.
                </p>
              </div>

              {/* Bank selector pill buttons */}
              <div className="flex flex-wrap gap-2">
                {INDIAN_BANKS.map((bank, idx) => (
                  <button
                    key={bank.code}
                    onClick={() => setSelectedBankIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      selectedBankIndex === idx
                        ? "bg-[#003087] text-white shadow-sm"
                        : "bg-[#F5F0E8] text-[#545D68] hover:bg-[#E5DED4]"
                    }`}
                  >
                    {bank.code}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Bank Details Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5DED4] space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-[#545D68] font-bold block">
                  Institution Name
                </span>
                <span className="text-base font-bold text-[#111111] block">
                  {selectedBank.name}
                </span>
                <span className="text-[11px] text-[#0070E0] font-medium block">
                  Scheduled Commercial Bank
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5DED4] space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-[#545D68] font-bold block">
                  Simplified Settlement Cap
                </span>
                <span className="text-base font-bold text-emerald-700 block">
                  {selectedBank.simplifiedLimit}
                </span>
                <span className="text-[10px] text-[#545D68] block">
                  No court succession certificate required
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5DED4] space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-[#545D68] font-bold block">
                  Turnaround Time (TAT)
                </span>
                <span className="text-base font-bold text-[#111111] block">
                  {selectedBank.tatDays}
                </span>
                <span className="text-[10px] text-[#545D68] block">
                  Upon complete dossier submission
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5DED4] space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-[#545D68] font-bold block">
                  Dormancy to DEA Fund
                </span>
                <span className="text-base font-bold text-[#B45309] block">
                  {selectedBank.deaTurnoverTime}
                </span>
                <span className="text-[10px] text-[#545D68] block">
                  Interest continues to accrue per RBI rates
                </span>
              </div>
            </div>

            {/* Required forms for this bank */}
            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E5DED4] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-[#111111] font-bold flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#0070E0]" />
                  <span>Statutory Forms Generated by WealthPass for {selectedBank.code}:</span>
                </span>
                <span className="text-[11px] text-[#0070E0] font-semibold hidden sm:inline">
                  Pre-filled automatically from your case
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {selectedBank.formsRequired.map((form, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#E5DED4] text-xs text-[#25231F]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium truncate">{form}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* ============================================================ */}
        {/* HOW IT WORKS: 3 SIMPLE STEPS IN INDIA */}
        {/* ============================================================ */}
        <div className="mb-16 sm:mb-24">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest text-[#0070E0] font-bold">
              Step-by-step
            </span>
            <h3 className="font-headline text-3xl sm:text-4xl text-[#111111]">
              How the Indian Bank Account Search Works
            </h3>
            <p className="text-xs sm:text-sm text-[#545D68]">
              From preliminary discovery to final heirship settlement in three guided steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Step 1 */}
            <ScrollReveal delay={100}>
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#E5DED4] shadow-sm space-y-4 h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#EAF5FF] text-[#003087] flex items-center justify-center font-mono font-bold text-sm">
                    01
                  </div>
                  <h4 className="text-lg font-bold text-[#111111]">
                    Enter Deceased Identification
                  </h4>
                  <p className="text-xs sm:text-sm text-[#545D68] leading-relaxed">
                    Provide the relative&apos;s legal name and Permanent Account Number (PAN). If PAN is unknown, WealthPass can search using Date of Birth/Death and last known residential state.
                  </p>
                </div>
                <div className="pt-2 text-[11px] text-[#0070E0] font-mono font-medium">
                  Confidential • SSL 256-bit Encrypted
                </div>
              </div>
            </ScrollReveal>

            {/* Step 2 */}
            <ScrollReveal delay={200}>
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#E5DED4] shadow-sm space-y-4 h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#EAF5FF] text-[#003087] flex items-center justify-center font-mono font-bold text-sm">
                    02
                  </div>
                  <h4 className="text-lg font-bold text-[#111111]">
                    Non-Alerting Cross-Bank Search
                  </h4>
                  <p className="text-xs sm:text-sm text-[#545D68] leading-relaxed">
                    Our system scans the RBI UDGAM repository, 30+ scheduled commercial banks, and post office savings databases. Your search is read-only and zero notification is dispatched to branches.
                  </p>
                </div>
                <div className="pt-2 text-[11px] text-emerald-700 font-mono font-medium">
                  Zero Freeze Risk • Non-Alerting
                </div>
              </div>
            </ScrollReveal>

            {/* Step 3 */}
            <ScrollReveal delay={300}>
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#E5DED4] shadow-sm space-y-4 h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#EAF5FF] text-[#003087] flex items-center justify-center font-mono font-bold text-sm">
                    03
                  </div>
                  <h4 className="text-lg font-bold text-[#111111]">
                    Generate Settlement Dossier
                  </h4>
                  <p className="text-xs sm:text-sm text-[#545D68] leading-relaxed">
                    Receive a consolidated report detailing identified balances in Indian Rupees (₹). Download pre-filled, bank-specific claim forms or request immediate bridge liquidity from regulated partners.
                  </p>
                </div>
                <div className="pt-2 text-[11px] text-[#003087] font-mono font-medium">
                  Direct Bank Credit • Partner Liquidity
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* ============================================================ */}
        {/* BOTTOM FINAL CALL TO ACTION (Warm Editorial Card) */}
        {/* ============================================================ */}
        <ScrollReveal>
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#003087] via-[#004BB5] to-[#0070E0] text-white shadow-xl relative overflow-hidden text-center space-y-6">
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#EAF5FF]">
                Begin Your Family Search
              </span>
              <h3 className="font-headline text-3xl sm:text-4xl text-white font-normal">
                Discover what your family left behind in Indian banks.
              </h3>
              <p className="text-xs sm:text-sm text-[#EAF5FF]/90 leading-relaxed font-sans max-w-lg mx-auto">
                No branch lines. No accidental account freezes. Search across 30+ Indian financial institutions with genuine heir protection.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleStartSearch}
                  className="w-full sm:w-auto flex items-center justify-center gap-2.5 py-3.5 px-8 rounded-full bg-white text-[#003087] font-bold text-sm shadow-lg hover:bg-[#EAF5FF] transition-all cursor-pointer hover:scale-105"
                >
                  <span>Search Bank Accounts Now</span>
                  <ArrowRight className="w-4 h-4 text-[#0070E0]" />
                </button>
              </div>
              <p className="text-[11px] text-[#EAF5FF]/70">
                Encrypted in accordance with Reserve Bank of India data localization &amp; DPDP Act standards.
              </p>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
