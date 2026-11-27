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
      color: "text-[#24211D] bg-[#EDE7DF] border-[#E4DDD2]",
    },
    {
      id: "family-details",
      title: "Family Details",
      subtitle: "Relatives & statutory heirs",
      icon: Users,
      onClick: onOpenFamilyDetails,
      badge: null,
      color: "text-[#24211D] bg-[#EDE7DF] border-[#E4DDD2]",
    },
    {
      id: "my-cases",
      title: "My Cases",
      subtitle: "Active recovery dossiers",
      icon: Briefcase,
      onClick: onViewCases,
      badge: casesCount > 0 ? `${casesCount} Active` : null,
      color: casesCount > 0 ? "text-[#236335] bg-[#E5EFE4] border-[#CADDC7]" : "text-[#24211D] bg-[#EDE7DF] border-[#E4DDD2]",
    },
    {
      id: "security",
      title: "Security",
      subtitle: "Password & session clearance",
      icon: Shield,
      onClick: onOpenSecurity,
      badge: null,
      color: "text-[#625D55] bg-[#EDE7DF] border-[#E4DDD2]",
    },
  ];

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-xs uppercase tracking-[0.22em] text-[#6D685F] font-semibold font-sans">
          Quick Actions
        </h3>
        <span className="text-[11px] text-[#625D55] hidden sm:inline">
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
              className="group p-4 sm:p-5 rounded-2xl bg-[#F9F6F0] hover:bg-white border border-[#E4DDD2] hover:border-[#24211D]/40 hover:shadow-md transition-all shadow-[0_2px_12px_rgba(36,33,29,0.03)] text-left flex flex-col justify-between cursor-pointer space-y-3 focus:outline-none focus:ring-2 focus:ring-[#24211D]/20"
              aria-label={act.title}
            >
              <div className="flex items-start justify-between">
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-105 ${act.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                {act.badge ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EBE5DA] text-[#24211D] border border-[#E4DDD2]">
                    {act.badge}
                  </span>
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#A39D93] group-hover:text-[#24211D] group-hover:translate-x-0.5 transition-all" />
                )}
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#24211D] group-hover:text-[#003087] transition-colors">
                  {act.title}
                </h4>
                <p className="text-[11px] text-[#625D55] line-clamp-1 mt-0.5">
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
