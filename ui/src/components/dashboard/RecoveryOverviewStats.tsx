"use client";

import React from "react";
import { Briefcase, Landmark, ShieldCheck, ArrowUpRight } from "lucide-react";

interface RecoveryOverviewStatsProps {
  cases: Array<{
    id: string;
    total_assets_found: number;
    bridge_loan_available: number;
    assets_count?: number;
    status: string;
  }>;
  isIdentityVerified: boolean;
  relationshipStatus?: string;
  className?: string;
}

export const RecoveryOverviewStats: React.FC<RecoveryOverviewStatsProps> = ({
  cases,
  isIdentityVerified,
  relationshipStatus,
  className = "",
}) => {
  const totalCases = cases.length;
  const totalAssetsIdentified = cases.reduce(
    (sum, c) => sum + (c.assets_count ?? (Number(c.total_assets_found) > 0 ? 1 : 0)),
    0
  );
  const totalRecoverableAmount = cases.reduce(
    (sum, c) => sum + Number(c.total_assets_found || 0),
    0
  );
  const totalBridgeAvailable = cases.reduce(
    (sum, c) => sum + Number(c.bridge_loan_available || 0),
    0
  );

  const formatCurrency = (amount: number) => {
    if (amount <= 0) return "₹0";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const statCards = [
    {
      title: "Active Recovery Cases",
      value: totalCases.toString(),
      subtext: totalCases === 1 ? "1 active dossier" : `${totalCases} active dossiers`,
      icon: Briefcase,
      color: "text-[#24211D] bg-[#EDE7DF] border border-[#E4DDD2]",
    },
    {
      title: "Potential Asset Matches",
      value: totalAssetsIdentified.toString(),
      subtext: "Across statutory registries",
      icon: Landmark,
      color: "text-[#24211D] bg-[#EDE7DF] border border-[#E4DDD2]",
    },
    {
      title: "Identified Asset Value",
      value: totalRecoverableAmount > 0 ? formatCurrency(totalRecoverableAmount) : "Pending Search",
      subtext: totalBridgeAvailable > 0 ? `${formatCurrency(totalBridgeAvailable)} bridge eligible` : "Awaiting search results",
      icon: ArrowUpRight,
      color: "text-[#236335] bg-[#E5EFE4] border border-[#CADDC7]",
    },
    {
      title: "Claimant Clearance",
      value: isIdentityVerified ? "Verified" : "Pending",
      subtext: relationshipStatus === "VERIFIED" ? "Kinship substantiated" : "Awaiting civil records",
      icon: ShieldCheck,
      color: isIdentityVerified ? "text-[#236335] bg-[#E5EFE4] border border-[#CADDC7]" : "text-[#9E6500] bg-[#FAF3E1] border border-[#EADCB6]",
    },
  ];

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-xs uppercase tracking-[0.22em] text-[#6D685F] font-semibold font-sans">
          Recovery Overview
        </h3>
        <span className="text-[11px] text-[#625D55] hidden sm:inline">
          Aggregated case metrics
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map((st, i) => {
          const Icon = st.icon;
          return (
            <div
              key={i}
              className="p-4 sm:p-5 rounded-2xl bg-[#F9F6F0] hover:bg-white border border-[#E4DDD2] shadow-[0_2px_12px_rgba(36,33,29,0.03)] space-y-2 flex flex-col justify-between transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#6D685F] uppercase tracking-wider font-sans">
                  {st.title}
                </span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${st.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div>
                <span className="text-xl sm:text-2xl font-bold text-[#24211D] tracking-tight block font-headline">
                  {st.value}
                </span>
                <span className="text-[11px] text-[#625D55] block mt-0.5 font-medium">
                  {st.subtext}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
