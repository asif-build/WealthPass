import React from "react";
import {
  Landmark,
  ShieldCheck,
  TrendingUp,
  Wallet,
  FileText,
  ArrowRight,
} from "lucide-react";
import { ScrollReveal } from "../motion/ScrollReveal";

interface FintechAssetCategoriesProps {
  onNavigate: (route: string) => void;
}

export const FintechAssetCategories: React.FC<FintechAssetCategoriesProps> = ({
  onNavigate,
}) => {
  const categories = [
    {
      icon: Landmark,
      title: "Inoperative Bank Deposits",
      subtitle: "Savings, Current & Term Deposits",
      description:
        "Accounts inactive for over 10 years transferred to RBI’s Depositor Education and Awareness Fund (DEAF). Claimable via standard Annexures across all scheduled commercial banks.",
      metric: "₹48,000+ Cr in DEAF",
      tag: "RBI UDGAM",
      route: "/guide/banks/",
      isExternal: true,
      actionText: "Explore Bank Directory",
    },
    {
      icon: ShieldCheck,
      title: "Unclaimed Life Insurance",
      subtitle: "Death Claims & Maturity Proceeds",
      description:
        "Matured insurance policies, survival benefits, and unsettled death claims held across LIC of India and 23 private life insurers regulated under IRDAI directives.",
      metric: "₹25,000+ Cr with Insurers",
      tag: "IRDAI DIRECTIVES",
      route: "/discover-assets",
      isExternal: false,
      actionText: "Start Policy Inquiry",
    },
    {
      icon: TrendingUp,
      title: "IEPF Shares & Dividends",
      subtitle: "Unpaid Corporate Dividends & Equity",
      description:
        "Shares and dividends unpaid for 7 consecutive years transferred to the Investor Education and Protection Fund Authority. Claimable via Form IEPF-5 verification dossiers.",
      metric: "₹18,000+ Cr in IEPF",
      tag: "MCA / IEPF-5",
      route: "/discover-assets",
      isExternal: false,
      actionText: "Verify Equity Folios",
    },
    {
      icon: Wallet,
      title: "Inoperative EPF & Pensions",
      subtitle: "Provident Fund & Pension Dues",
      description:
        "Dormant EPF balances and EPS pension funds lying in inoperative accounts with the Employees’ Provident Fund Organisation across past employment tenures.",
      metric: "₹11,000+ Cr in EPF",
      tag: "EPFO REPOSITORIES",
      route: "/discover-assets",
      isExternal: false,
      actionText: "Explore EPF Workflow",
    },
    {
      icon: FileText,
      title: "Post Office & National Savings",
      subtitle: "PPF, NSC, KVP & Savings Certificates",
      description:
        "Matured Kisan Vikas Patra (KVP), National Savings Certificates (NSC), and Public Provident Fund (PPF) deposits held across the Department of Posts network.",
      metric: "₹3,500+ Cr in Small Savings",
      tag: "INDIA POST",
      route: "/discover-assets",
      isExternal: false,
      actionText: "Explore Small Savings",
    },
  ];

  return (
    <section
      id="asset-categories"
      className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E4DDD2]/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <ScrollReveal delay={0} distance={20} duration={550}>
          <div className="max-w-3xl mb-16 sm:mb-20">
            <span className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#625D55] mb-4 block font-sans select-none">
              SUPPORTED FINANCIAL REPOSITORIES
            </span>
            <h2 className="font-headline text-[36px] sm:text-[46px] md:text-[52px] leading-[1.08] tracking-[-0.02em] text-[#24211D] mb-4 font-normal">
              Covering every statutory asset class in India.
            </h2>
            <p className="text-[#625D55] text-base sm:text-[17px] leading-[1.65] font-sans">
              Different financial institutions have unique legal requirements for deceased claims. WealthPass provides specialized documentation for each asset classification.
            </p>
          </div>
        </ScrollReveal>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <ScrollReveal
                key={idx}
                delay={60 + idx * 70}
                distance={20}
                duration={500}
                className="h-full"
              >
                <div className="bg-[#F9F6F0] rounded-3xl border border-[#E4DDD2] p-7 sm:p-8 flex flex-col justify-between hover:border-[#24211D] hover:shadow-[0_12px_28px_rgba(36,33,29,0.05)] transition-all duration-300 group h-full">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#EEDC9A] flex items-center justify-center text-[#24211D] group-hover:scale-105 transition-transform shrink-0">
                        <Icon className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#625D55] bg-white px-2.5 py-1 rounded-full border border-[#E4DDD2]">
                        {cat.tag}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold text-[#24211D] font-sans mb-1">
                      {cat.title}
                    </h3>
                    <p className="text-xs font-medium text-[#003087] mb-3">
                      {cat.subtitle}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#625D55] leading-relaxed mb-6 font-sans">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E4DDD2] flex items-center justify-between">
                    <span className="text-xs font-bold text-[#24211D]">
                      {cat.metric}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (cat.isExternal) {
                          window.location.href = cat.route;
                        } else {
                          onNavigate(cat.route);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#003087] hover:text-[#002266] transition-colors cursor-pointer"
                    >
                      <span>{cat.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
