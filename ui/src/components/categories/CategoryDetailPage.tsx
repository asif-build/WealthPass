import React, { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { FintechNavbar } from "../fintech/FintechNavbar";
import { FintechFooter } from "../fintech/FintechFooter";
import { ScrollReveal } from "../motion/ScrollReveal";
import type { CategoryInfo } from "./categoryData";
import { CATEGORIES_DATA } from "./categoryData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Flip);
}

const CATEGORY_TAG_MAP: Record<string, string> = {
  "bank-accounts": "Banking & Debt",
  "credit-cards-debts": "Banking & Debt",
  "unclaimed-property": "Banking & Debt",
  "life-insurance": "Insurance & Pension",
  "retirement-accounts": "Insurance & Pension",
  "investment-accounts": "Insurance & Pension",
  "real-estate": "Property & Business",
  "vehicles": "Property & Business",
  "business-ownership": "Property & Business",
};

const FILTER_TABS = ["All", "Banking & Debt", "Insurance & Pension", "Property & Business"] as const;

interface CategoryDetailPageProps {
  category: CategoryInfo;
  onNavigate: (route: string) => void;
  currentUser?: any;
}

export const CategoryDetailPage: React.FC<CategoryDetailPageProps> = ({
  category,
  onNavigate,
  currentUser,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const otherCategories = Object.values(CATEGORIES_DATA).filter(
    (c) => c.slug !== category.slug
  );

  const [activeFilter, setActiveFilter] = useState<string>("All");

  const handleFilterClick = (tab: string) => {
    if (tab === activeFilter) return;

    // 1. FIRST: Capture bounding boxes & positions of all cards before DOM update
    const state = Flip.getState(".flip-category-card", {
      props: "opacity,transform",
    });

    // 2. LAST: Mutate state causing React to re-render elements in new positions
    setActiveFilter(tab);

    // 3. INVERT & PLAY: Animate the transition between layouts at 60fps
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.03,
        scale: true,
        absolute: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.9, y: 12 },
            { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "power2.out" }
          ),
        onLeave: (elements) =>
          gsap.to(elements, {
            opacity: 0,
            scale: 0.9,
            duration: 0.22,
            ease: "power2.in",
          }),
      });
    });
  };

  const filteredCategories = otherCategories.filter((cat) => {
    if (activeFilter === "All") return true;
    return CATEGORY_TAG_MAP[cat.slug] === activeFilter;
  });

  return (
    <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen font-sans selection:bg-[#E4DDD2] selection:text-[#24211D]">
      {/* 1. Global Consistent Navbar */}
      <FintechNavbar
        currentPath={`/what-we-find/${category.slug}`}
        onNavigate={onNavigate}
        currentUser={currentUser}
      />

      <main>
        {/* ============================================================ */}
        {/* SECTION A: HERO SECTION (Sunset-style Centered Composition)  */}
        {/* ============================================================ */}
        <section className="pt-10 sm:pt-14 md:pt-18 pb-16 sm:pb-20 lg:pb-24 border-b border-[#E4DDD2]/70 bg-[#F5F0E8]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Minimal Breadcrumb */}
            <ScrollReveal delay={0}>
              <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-[#6D685F] mb-6 sm:mb-8 font-sans select-none">
                <button
                  type="button"
                  onClick={() => onNavigate("/")}
                  className="hover:text-[#24211D] transition-colors cursor-pointer"
                >
                  WealthPass
                </button>
                <span>/</span>
                <span className="hover:text-[#24211D] transition-colors cursor-pointer" onClick={() => onNavigate("/")}>What We Find</span>
                <span>/</span>
                <span className="text-[#24211D] font-medium">{category.name}</span>
              </nav>
            </ScrollReveal>

            {/* Centered Hero Content Block */}
            <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
              <ScrollReveal delay={40}>
                <span className="text-xs sm:text-[13px] font-semibold tracking-[0.24em] uppercase text-[#6D685F] mb-4 sm:mb-5 block font-sans select-none">
                  {category.slug === "bank-accounts" ? "BANK ACCOUNTS" : (category.eyebrow || category.name.toUpperCase())}
                </span>
              </ScrollReveal>

              <ScrollReveal delay={90}>
                <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.06] text-[#24211D] font-normal tracking-[-0.025em] mb-5 sm:mb-6 max-w-4xl">
                  {category.heroTitle}
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={140}>
                <p className="text-[#6D685F] text-base sm:text-lg md:text-xl leading-[1.65] max-w-3xl mx-auto mb-8 sm:mb-10 font-sans font-normal">
                  {category.heroDescription}
                </p>
              </ScrollReveal>

              {/* Centered CTA Buttons */}
              <ScrollReveal delay={190}>
                <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-10 sm:mb-14">
                  <button
                    type="button"
                    onClick={() => onNavigate(currentUser ? "/dashboard" : "/register")}
                    className="bg-[#24211D] hover:bg-[#111111] text-white px-8 sm:px-9 py-3.5 sm:py-4 rounded-xl font-sans font-medium text-xs sm:text-[13px] tracking-[0.14em] uppercase transition-all duration-150 cursor-pointer shadow-sm hover:shadow active:scale-[0.98]"
                  >
                    Start Discovery
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate("/how-it-works/verify-match")}
                    className="border border-[#24211D]/30 hover:border-[#24211D] text-[#24211D] px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl font-sans font-medium text-xs sm:text-[13px] tracking-[0.14em] uppercase transition-all duration-150 cursor-pointer hover:bg-black/[0.02] active:scale-[0.98]"
                  >
                    How It Works
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* 3. Full-width Hero Image Banner - Expanded width coverage like Sunset reference */}
          <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 mt-1 sm:mt-3">
            <ScrollReveal delay={240}>
              <div className="w-full overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[#E4DDD2]/80 bg-[#EAE5DC] shadow-[0_4px_28px_-6px_rgba(36,33,29,0.07)]">
                <img
                  src={category.image || "/static/assets/bank-accounts-hero-banner.png"}
                  alt={category.imageAlt || `${category.name} hero banner`}
                  className="w-full h-auto block select-none pointer-events-none"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* 4. Underlying Information Preserved in a Dedicated Metrics Section Below the Banner */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal delay={280}>
              <div className="mt-12 sm:mt-16 pt-10 border-t border-[#E4DDD2]/70">
                {category.slug === "bank-accounts" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {/* Metric 1: RBI DEA Fund Pool */}
                    <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E4DDD2] flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D685F] font-semibold block font-sans mb-2">
                          RBI DEA FUND POOL
                        </span>
                        <div className="font-headline text-3xl sm:text-4xl text-[#24211D] tracking-tight mb-2">
                          {category.heroStat.value}
                        </div>
                      </div>
                      <p className="text-xs text-[#6D685F] leading-relaxed font-sans">
                        {category.heroStat.detail}
                      </p>
                    </div>

                    {/* Metric 2: Covered Institutions */}
                    <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E4DDD2] flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D685F] font-semibold block font-sans mb-2">
                          COVERED INSTITUTIONS
                        </span>
                        <div className="font-headline text-3xl sm:text-4xl text-[#24211D] tracking-tight mb-2">
                          30+ Banks
                        </div>
                      </div>
                      <p className="text-xs text-[#6D685F] leading-relaxed font-sans">
                        Integrated search spanning SBI, HDFC, ICICI, PNB, BoB &amp; regional rural banks.
                      </p>
                    </div>

                    {/* Metric 3: Non-Alerting Discovery */}
                    <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E4DDD2] flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D685F] font-semibold block font-sans mb-2">
                          NON-ALERTING DISCOVERY
                        </span>
                        <div className="font-headline text-3xl sm:text-4xl text-[#24211D] tracking-tight mb-2">
                          100% Read-Only
                        </div>
                      </div>
                      <p className="text-xs text-[#6D685F] leading-relaxed font-sans">
                        No notification to branch managers; prevents accidental debit freezes on survivor accounts.
                      </p>
                    </div>

                    {/* Metric 4: Simplified Settlement */}
                    <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E4DDD2] flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D685F] font-semibold block font-sans mb-2">
                          SIMPLIFIED SETTLEMENT
                        </span>
                        <div className="font-headline text-3xl sm:text-4xl text-[#24211D] tracking-tight mb-2">
                          Up to ₹5 Lakh
                        </div>
                      </div>
                      <p className="text-xs text-[#6D685F] leading-relaxed font-sans">
                        Claimable by legal heirs without court probate or succession certificate under RBI limits.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E4DDD2] flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D685F] font-semibold block font-sans mb-2">
                          {category.heroStat.label.toUpperCase()}
                        </span>
                        <div className="font-headline text-3xl sm:text-4xl text-[#24211D] tracking-tight mb-2">
                          {category.heroStat.value}
                        </div>
                      </div>
                      <p className="text-xs text-[#6D685F] leading-relaxed font-sans">
                        {category.heroStat.detail}
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E4DDD2] flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D685F] font-semibold block font-sans mb-2">
                          VERIFIED SEARCH
                        </span>
                        <div className="font-headline text-3xl sm:text-4xl text-[#24211D] tracking-tight mb-2">
                          Pan-India
                        </div>
                      </div>
                      <p className="text-xs text-[#6D685F] leading-relaxed font-sans">
                        Direct cross-referencing across institutional registries and official depository networks.
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E4DDD2] flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D685F] font-semibold block font-sans mb-2">
                          CONFIDENTIALITY
                        </span>
                        <div className="font-headline text-3xl sm:text-4xl text-[#24211D] tracking-tight mb-2">
                          100% Read-Only
                        </div>
                      </div>
                      <p className="text-xs text-[#6D685F] leading-relaxed font-sans">
                        Zero automated freeze flags; protects claimant privacy and estate governance.
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E4DDD2] flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D685F] font-semibold block font-sans mb-2">
                          CLAIM READINESS
                        </span>
                        <div className="font-headline text-3xl sm:text-4xl text-[#24211D] tracking-tight mb-2">
                          Structured Dossier
                        </div>
                      </div>
                      <p className="text-xs text-[#6D685F] leading-relaxed font-sans">
                        Complete evidentiary compilation matching statutory legal-heir standards.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION B: UNDERSTANDING THIS ASSET CATEGORY                  */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-24 lg:py-28 px-6 sm:px-8 lg:px-12 border-b border-[#E4DDD2]/70 bg-[#FAF7F2]">
          <div className="max-w-6xl mx-auto space-y-14">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#6D685F] font-semibold block font-sans">
                OVERVIEW
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#24211D] font-normal">
                Understanding {category.name.toLowerCase()} in family estates
              </h2>
              <p className="text-sm sm:text-base text-[#6D685F] leading-relaxed font-sans">
                A clear explanation of what this category includes, why records go missing, and what information helps initiate a verified search.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {/* 1. What it includes */}
              <ScrollReveal delay={40}>
                <div className="p-7 sm:p-8 rounded-2xl bg-white border border-[#E5DED4] space-y-4 h-full">
                  <h3 className="font-headline text-2xl text-[#24211D] font-normal">
                    What this includes
                  </h3>
                  <ul className="space-y-3 pt-1">
                    {category.understanding.includes.map((item, i) => (
                      <li key={i} className="text-xs sm:text-sm text-[#545D68] leading-relaxed font-sans pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[#24211D]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* 2. Why families lose track */}
              <ScrollReveal delay={80}>
                <div className="p-7 sm:p-8 rounded-2xl bg-white border border-[#E5DED4] space-y-4 h-full">
                  <h3 className="font-headline text-2xl text-[#24211D] font-normal">
                    Why records are lost
                  </h3>
                  <div className="space-y-4 pt-1">
                    {category.understanding.whyLost.map((reason, i) => (
                      <div key={i} className="space-y-1">
                        <h4 className="text-sm font-semibold text-[#24211D] font-sans">
                          {reason.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-[#6D685F] leading-relaxed font-sans">
                          {reason.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* 3. Common situations */}
              <ScrollReveal delay={120}>
                <div className="p-7 sm:p-8 rounded-2xl bg-white border border-[#E5DED4] space-y-4 h-full">
                  <h3 className="font-headline text-2xl text-[#24211D] font-normal">
                    Key institutional rules
                  </h3>
                  <div className="space-y-4 pt-1">
                    {category.understanding.commonSituations.map((sit, i) => (
                      <div key={i} className="space-y-1">
                        <h4 className="text-sm font-semibold text-[#24211D] font-sans">
                          {sit.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-[#6D685F] leading-relaxed font-sans">
                          {sit.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* 4. What information helps begin searching */}
              <ScrollReveal delay={160}>
                <div className="p-7 sm:p-8 rounded-2xl bg-white border border-[#E5DED4] space-y-4 h-full">
                  <h3 className="font-headline text-2xl text-[#24211D] font-normal">
                    Helpful search details
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#6D685F] leading-relaxed font-sans">
                    You do not need complete documentation to start. Having one or two of these details allows the search to begin:
                  </p>
                  <ul className="space-y-3 pt-1">
                    {category.understanding.searchInfo.map((info, i) => (
                      <li key={i} className="text-xs sm:text-sm text-[#24211D] font-medium leading-relaxed font-sans pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[#24211D]">
                        {info}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION C: WHAT WEALTHPASS HELPS WITH                        */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-24 lg:py-28 px-6 sm:px-8 lg:px-12 border-b border-[#E4DDD2]/70">
          <div className="max-w-6xl mx-auto space-y-14">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#6D685F] font-semibold block font-sans">
                CAPABILITIES
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#24211D] font-normal">
                How WealthPass assists
              </h2>
              <p className="text-sm sm:text-base text-[#6D685F] leading-relaxed font-sans">
                Clear and transparent assistance. Here is what we organize, guide, and help compile for official review.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {category.capabilities.map((cap, idx) => (
                <ScrollReveal key={idx} delay={idx * 50}>
                  <div className="p-7 sm:p-8 rounded-2xl bg-white border border-[#E5DED4] space-y-3 h-full">
                    <h3 className="font-headline text-2xl text-[#24211D] font-normal">
                      {cap.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6D685F] leading-relaxed font-sans">
                      {cap.description}
                    </p>
                    {cap.officialNote && (
                      <p className="text-[11px] text-[#8C857B] font-sans pt-2 border-t border-[#F0ECE1]">
                        {cap.officialNote}
                      </p>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION D: DOCUMENTS AND INFORMATION                         */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-24 lg:py-28 px-6 sm:px-8 lg:px-12 border-b border-[#E4DDD2]/70 bg-[#FAF7F2]">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#6D685F] font-semibold block font-sans">
                DOCUMENTATION
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#24211D] font-normal">
                Documents &amp; records that may be needed
              </h2>
              <p className="text-sm sm:text-base text-[#6D685F] leading-relaxed font-sans">
                Requirements depend on account balances, nomination status, and the institution involved.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5DED4] p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.documents.items.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#FAF7F2] border border-[#E5DED4]/70 space-y-1.5"
                  >
                    <h4 className="text-sm font-semibold text-[#24211D] font-sans">
                      {doc.name}
                    </h4>
                    <p className="text-xs text-[#6D685F] leading-relaxed font-sans">
                      {doc.purpose}
                    </p>
                  </div>
                ))}
              </div>

              {/* Minimal honest disclaimer */}
              <div className="pt-4 border-t border-[#E5DED4] text-xs text-[#6D685F] leading-relaxed font-sans">
                {category.documents.disclaimer}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION E: HOW THE DISCOVERY PROCESS WORKS                   */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-24 lg:py-28 px-6 sm:px-8 lg:px-12 border-b border-[#E4DDD2]/70">
          <div className="max-w-6xl mx-auto space-y-14">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#6D685F] font-semibold block font-sans">
                HOW IT WORKS
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#24211D] font-normal">
                Four simple steps forward
              </h2>
              <p className="text-sm sm:text-base text-[#6D685F] leading-relaxed font-sans">
                A structured and organized path from initial inquiry to final claim resolution.
              </p>
            </div>

            {/* 4-Step Visual Layout matching EditorialStepsSection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {category.processSteps.map((step, idx) => (
                <ScrollReveal key={idx} delay={idx * 50}>
                  <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E5DED4] space-y-3 h-full">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6D685F] block font-sans">
                      {step.number} &mdash; {step.name}
                    </span>
                    <h3 className="font-headline text-xl text-[#24211D] font-normal">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#6D685F] leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION F: FREQUENTLY ASKED QUESTIONS                        */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-24 lg:py-28 px-6 sm:px-8 lg:px-12 border-b border-[#E4DDD2]/70 bg-[#FAF7F2]">
          <div className="max-w-3xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#6D685F] font-semibold block font-sans">
                QUESTIONS &amp; CLARITY
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#24211D] font-normal">
                Frequently asked questions
              </h2>
              <p className="text-xs sm:text-sm text-[#6D685F] font-sans">
                Clear answers regarding asset verification, legal rights, and settlement.
              </p>
            </div>

            <div className="space-y-3">
              {category.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-[#E5DED4] bg-white overflow-hidden transition-all duration-150"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none select-none"
                    >
                      <span className="text-base sm:text-[17px] font-medium text-[#24211D] font-sans">
                        {faq.question}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#FAF7F2] border border-[#E5DED4] flex items-center justify-center shrink-0 text-[#24211D]">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 text-xs sm:text-sm text-[#6D685F] leading-relaxed font-sans border-t border-[#F0ECE1] pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* EXPLORE OTHER CATEGORIES SWITCHER (GSAP Flip Powered)        */}
        {/* ============================================================ */}
        <section className="py-16 sm:py-20 px-6 sm:px-8 lg:px-12 border-b border-[#E4DDD2]/70">
          <div className="max-w-6xl mx-auto space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#6D685F] font-semibold block font-sans">
                  EXPLORE
                </span>
                <h3 className="font-headline text-2xl sm:text-3xl text-[#24211D] font-normal">
                  Other asset categories
                </h3>
              </div>
              <p className="text-xs text-[#6D685F] max-w-md font-sans">
                Explore guided information across other financial categories.
              </p>
            </div>

            {/* GSAP FLIP Filter Controls */}
            <div className="flex flex-wrap items-center gap-2 pt-1 pb-1">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleFilterClick(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-150 cursor-pointer ${
                      isActive
                        ? "bg-[#24211D] text-white shadow-sm"
                        : "bg-[#EAE4D9]/80 hover:bg-[#E2DBCF] text-[#6D685F] hover:text-[#24211D]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* FLIP-animated Responsive Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4 min-h-[105px]">
              {filteredCategories.slice(0, 8).map((cat) => (
                <button
                  key={cat.slug}
                  data-flip-id={`card-${cat.slug}`}
                  type="button"
                  onClick={() => onNavigate(`/what-we-find/${cat.slug}`)}
                  className="flip-category-card p-4 rounded-xl bg-white border border-[#E5DED4] hover:border-[#24211D] text-left transition-colors duration-150 cursor-pointer group flex flex-col justify-between h-24 hover:shadow-sm"
                >
                  <span className="text-[11px] uppercase tracking-wider text-[#6D685F] block font-sans">
                    Category
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#24211D] font-sans">
                      {cat.name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#A8A196] group-hover:text-[#24211D] group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION G: MINIMAL FINAL CTA                                 */}
        {/* ============================================================ */}
        <section className="py-16 sm:py-20 lg:py-24 px-6 sm:px-8 lg:px-12 bg-[#F5F0E8]">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal delay={0}>
              <div className="rounded-3xl bg-[#EDE7DF] border border-[#DED7CC] p-8 sm:p-12 lg:p-14 text-center space-y-6">
                <div className="max-w-xl mx-auto space-y-3">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#6D685F] font-semibold block font-sans">
                    GET STARTED
                  </span>
                  <h3 className="font-headline text-3xl sm:text-4xl text-[#24211D] font-normal">
                    {category.finalCta.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6D685F] leading-relaxed font-sans max-w-md mx-auto">
                    {category.finalCta.description}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(currentUser ? "/dashboard" : "/register")}
                    className="bg-[#24211D] hover:bg-[#111111] text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl font-sans font-medium text-xs sm:text-[13px] tracking-[0.14em] uppercase transition-all duration-150 cursor-pointer shadow-sm active:scale-[0.98]"
                  >
                    Start Discovery
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("/")}
                    className="border border-[#24211D]/30 hover:border-[#24211D] text-[#24211D] px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-sans font-medium text-xs sm:text-[13px] tracking-[0.14em] uppercase transition-all duration-150 cursor-pointer hover:bg-black/[0.02] active:scale-[0.98]"
                  >
                    Home
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Global Consistent Footer */}
      <FintechFooter onNavigate={onNavigate} />
    </div>
  );
};
