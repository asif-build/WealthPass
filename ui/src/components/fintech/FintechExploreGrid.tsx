import React from "react";
import {
  Landmark,
  Wallet,
  TrendingUp,
  Briefcase,
  ShieldCheck,
  BadgePercent,
  CreditCard,
  Building,
  PieChart,
  Search,
  Mail,
  Coins,
} from "lucide-react";
import { ScrollReveal } from "../motion/ScrollReveal";

interface FintechExploreGridProps {
  onNavigate?: (route: string) => void;
}

interface CategoryItem {
  icon: React.ElementType;
  name: string;
}

/**
 * FintechExploreGrid
 *
 * Minimal, elegant exploration grid showcasing the financial asset categories
 * WealthPass helps people explore.
 *
 * Design Direction:
 * - Warm ivory page background (#F5F0E8)
 * - Large rounded white panel with mathematically perfect 1px hairline grid dividers
 * - Centered editorial serif headline & supporting text
 * - Clean 4-column layout on desktop, 2 on tablet, 1 on mobile
 * - Minimal cells: refined icon + category title only
 */
export const FintechExploreGrid: React.FC<FintechExploreGridProps> = () => {
  const categories: CategoryItem[] = [
    { icon: Landmark, name: "Bank Accounts" },
    { icon: Wallet, name: "Savings & Fixed Deposits" },
    { icon: TrendingUp, name: "Stocks & Investments" },
    { icon: Briefcase, name: "Retirement Accounts" },
    { icon: ShieldCheck, name: "Life Insurance" },
    { icon: BadgePercent, name: "Bonds & Deposits" },
    { icon: CreditCard, name: "Credit Cards & Debts" },
    { icon: Building, name: "Real Estate" },
    { icon: PieChart, name: "Mutual Funds" },
    { icon: Search, name: "Unclaimed Financial Assets" },
    { icon: Mail, name: "Post Office & Small Savings" },
    { icon: Coins, name: "Corporate Dividends & IEPF" },
  ];

  return (
    <section
      id="what-we-explore"
      className="bg-[#F5F0E8] text-[#25231F] py-20 sm:py-24 lg:py-32 border-t border-[#E5DED4]/80 relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* ==================================================
            SECTION HEADING: Centered Editorial Style
           ================================================== */}
        <ScrollReveal delay={0} distance={18} duration={520}>
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 lg:mb-20">
            {/* Small Eyebrow */}
            <span className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#6D685F] mb-4 block font-sans select-none">
              WHAT WE HELP YOU EXPLORE
            </span>

            {/* Main Heading */}
            <h2 className="font-headline text-[36px] sm:text-[46px] md:text-[54px] leading-[1.06] tracking-[-0.025em] text-[#25231F] mb-5 font-normal">
              Some things are easier to find when you know where to look.
            </h2>

            {/* Supporting Text */}
            <p className="text-[#6D685F] text-base sm:text-[17px] leading-[1.65] max-w-2xl mx-auto font-sans font-normal">
              Explore the financial assets and records that may be connected to you or your family, and understand where to begin your search.
            </p>
          </div>
        </ScrollReveal>

        {/* ==================================================
            MAIN CONTAINER: Perfectly Divided Grid Container
            - Uses gap-[1px] on #E5DED4 background for razor-sharp continuous grid lines
           ================================================== */}
        <ScrollReveal delay={120} distance={22} duration={580}>
          <div className="bg-[#E5DED4] rounded-[28px] sm:rounded-[32px] border border-[#E5DED4] shadow-[0_12px_36px_rgba(37,35,31,0.05)] overflow-hidden">
            
            {/* 4-Column Grid on Desktop, 2 on Tablet, 1 on Mobile with 1px border gaps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[#E5DED4]">
              {categories.map((cat, idx) => {
                const Icon = cat.icon;

                return (
                  <div
                    key={idx}
                    className="group p-6 sm:p-7 lg:p-8 flex flex-col justify-center min-h-[130px] sm:min-h-[145px] bg-[#FFFFFF] hover:bg-[#FBF9F5] transition-colors duration-150 select-none"
                  >
                    {/* Minimal Icon */}
                    <div className="w-10 h-10 rounded-xl bg-[#F5F0E8] text-[#25231F] group-hover:bg-[#EFE9DF] flex items-center justify-center transition-all duration-200 mb-4 shrink-0">
                      <Icon className="w-5 h-5 stroke-[1.8]" />
                    </div>

                    {/* Category Name Only */}
                    <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#25231F] font-sans tracking-[-0.01em]">
                      {cat.name}
                    </h3>
                  </div>
                );
              })}
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
