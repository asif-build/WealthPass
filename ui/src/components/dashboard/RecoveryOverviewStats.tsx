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
      color: "text-[#0070E0] bg-[#EAF5FF]",
    },
    {
      title: "Potential Asset Matches",
      value: totalAssetsIdentified.toString(),
      subtext: "Across statutory registries",
      icon: Landmark,
      color: "text-[#003087] bg-[#EBF0FA]",
    },
    {
      title: "Identified Asset Value",
      value: totalRecoverableAmount > 0 ? formatCurrency(totalRecoverableAmount) : "Pending Search",
      subtext: totalBridgeAvailable > 0 ? `${formatCurrency(totalBridgeAvailable)} bridge eligible` : "Awaiting search results",
      icon: ArrowUpRight,
      color: "text-[#108043] bg-[#E8F8EE]",
    },
    {
      title: "Claimant Clearance",
      value: isIdentityVerified ? "Verified" : "Pending",
      subtext: relationshipStatus === "VERIFIED" ? "Kinship substantiated" : "Awaiting civil records",
      icon: ShieldCheck,
      color: isIdentityVerified ? "text-emerald-700 bg-emerald-50" : "text-amber-700 bg-amber-50",
    },
  ];

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-xs uppercase tracking-widest text-[#404854] font-bold">
          Recovery Overview
        </h3>
        <span className="text-[11px] text-[#545D68] hidden sm:inline">
          Aggregated case metrics
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map((st, i) => {
          const Icon = st.icon;
          return (
            <div
              key={i}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm space-y-2 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#545D68] uppercase tracking-wider">
                  {st.title}
                </span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${st.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div>
                <span className="text-xl sm:text-2xl font-bold text-[#050505] tracking-tight block">
                  {st.value}
                </span>
                <span className="text-[11px] text-[#6B7280] block mt-0.5 font-medium">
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
