"use client";

import React from "react";
import { User, Users, Briefcase, Shield, ChevronRight } from "lucide-react";

interface QuickActionsRowProps {
  onEditProfile: () => void;
  onOpenFamilyDetails: () => void;
  onViewCases: () => void;
  onOpenSecurity: () => void;
  casesCount?: number;
  className?: string;
}

export const QuickActionsRow: React.FC<QuickActionsRowProps> = ({
  onEditProfile,
  onOpenFamilyDetails,
  onViewCases,
  onOpenSecurity,
  casesCount = 0,
  className = "",
}) => {
  const actions = [
    {
      id: "edit-profile",
      title: "Edit Profile",
      subtitle: "Personal info & preferences",
      icon: User,
      onClick: onEditProfile,
      badge: null,
      color: "text-[#0070E0] bg-[#EAF5FF] border-[#D9E2EC]",
    },
    {
      id: "family-details",
      title: "Family Details",
      subtitle: "Relatives & statutory heirs",
      icon: Users,
      onClick: onOpenFamilyDetails,
      badge: null,
      color: "text-[#003087] bg-[#EBF0FA] border-[#D9E2EC]",
    },
    {
      id: "my-cases",
      title: "My Cases",
      subtitle: "Active recovery dossiers",
      icon: Briefcase,
      onClick: onViewCases,
      badge: casesCount > 0 ? `${casesCount} Active` : null,
      color: "text-[#108043] bg-[#E8F8EE] border-[#C8EAD4]",
    },
    {
      id: "security",
      title: "Security",
      subtitle: "Password & session clearance",
      icon: Shield,
      onClick: onOpenSecurity,
      badge: null,
      color: "text-[#404854] bg-[#F5F7FA] border-[#D9E2EC]",
    },
  ];

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-xs uppercase tracking-widest text-[#404854] font-bold">
          Quick Actions
        </h3>
        <span className="text-[11px] text-[#545D68] hidden sm:inline">
          Manage profile &amp; recovery tools
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.id}
              type="button"
              onClick={act.onClick}
              className="group p-4 sm:p-5 rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#0070E0]/60 hover:shadow-md transition-all shadow-sm text-left flex flex-col justify-between cursor-pointer space-y-3 focus:outline-none focus:ring-2 focus:ring-[#0070E0]/30"
              aria-label={act.title}
            >
              <div className="flex items-start justify-between">
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-105 ${act.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                {act.badge ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF5FF] text-[#003087] border border-[#D9E2EC]">
                    {act.badge}
                  </span>
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#0070E0] group-hover:translate-x-0.5 transition-all" />
                )}
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#050505] group-hover:text-[#0070E0] transition-colors">
                  {act.title}
                </h4>
                <p className="text-[11px] text-[#545D68] line-clamp-1 mt-0.5">
                  {act.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
