"use client";

import React from "react";
import { CheckCircle2, ChevronRight, Mail, Phone, ShieldCheck, FileText, UserCheck } from "lucide-react";
import type { UserProfileData } from "./PersonalizedProfileCard";

interface PendingActionsSectionProps {
  user: UserProfileData;
  cases: Array<{
    id: string;
    deceased_name: string;
    status: string;
    has_document: boolean;
  }>;
  onNavigate: (path: string) => void;
  onEditProfile: () => void;
  className?: string;
}

export const PendingActionsSection: React.FC<PendingActionsSectionProps> = ({
  user,
  cases,
  onNavigate,
  onEditProfile,
  className = "",
}) => {
  const pendingItems = [];

  // 1. Email Verification
  if (!user?.is_email_verified) {
    pendingItems.push({
      id: "verify-email",
      title: "Verify your email address",
      description: `Confirm ${user?.email} to receive official recovery dossier alerts and statutory match updates.`,
      icon: Mail,
      actionLabel: "Verify Email",
      onClick: () => onNavigate("/verify-email"),
      severity: "high",
    });
  }

  // 2. Mobile Verification
  if (!user?.is_phone_verified) {
    pendingItems.push({
      id: "verify-phone",
      title: user?.phone ? "Verify your mobile number" : "Add your mobile number",
      description: user?.phone
        ? `Complete OTP verification for ${user.phone} to enable instant SMS case alerts.`
        : "Add an Indian mobile number (+91) to secure your account and receive claim SMS alerts.",
      icon: Phone,
      actionLabel: user?.phone ? "Verify Mobile" : "Add Number",
      onClick: onEditProfile,
      severity: "medium",
    });
  }

  // 3. Identity Verification
  if (!user?.is_identity_verified) {
    pendingItems.push({
      id: "verify-identity",
      title: "Complete claimant identity verification",
      description: "Perform privacy-first claimant verification required by financial institutions to process claims.",
      icon: ShieldCheck,
      actionLabel: "Verify Identity",
      onClick: () => onNavigate("/verify"),
      severity: "medium",
    });
  }

  // 4. Missing Profile Details
  if (user?.profile_completion && !user.profile_completion.is_complete) {
    const missingItems = user.profile_completion.missing.join(", ");
    pendingItems.push({
      id: "complete-profile",
      title: "Complete your profile details",
      description: `Remaining: ${missingItems}. A complete profile accelerates institutional claim processing.`,
      icon: UserCheck,
      actionLabel: "Complete Profile",
      onClick: onEditProfile,
      severity: "low",
    });
  }

  // 5. Case Documentation Requirements
  const caseNeedingDocs = cases.find((c) => !c.has_document || c.status === "DOCUMENTS_REQUIRED");
  if (caseNeedingDocs) {
    pendingItems.push({
      id: `case-docs-${caseNeedingDocs.id}`,
      title: `Submit civil evidence for ${caseNeedingDocs.deceased_name}`,
      description: "Upload death certificate or kinship records to substantiate heirship for statutory claims.",
      icon: FileText,
      actionLabel: "Review Case",
      onClick: () => onNavigate("/dashboard"),
      severity: "medium",
    });
  }

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-xs uppercase tracking-[0.22em] text-[#6D685F] font-semibold font-sans">
            Pending Actions
          </h3>
          {pendingItems.length > 0 ? (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF3E1] text-[#9E6500] border border-[#EADCB6]">
              {pendingItems.length} Required
            </span>
          ) : (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E5EFE4] text-[#236335] border border-[#CADDC7] flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#236335]" />
              All Clear
            </span>
          )}
        </div>
        <span className="text-[11px] text-[#625D55] hidden sm:inline">
          Statutory compliance checklist
        </span>
      </div>

      {pendingItems.length === 0 ? (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#F9F6F0] border border-[#E4DDD2] flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#E5EFE4] border border-[#CADDC7] flex items-center justify-center text-[#236335]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#24211D]">
                All compliance actions completed
              </h4>
              <p className="text-xs text-[#625D55]">
                Your account credentials and case requirements are up to date.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {pendingItems.map((item) => {
            const Icon = item.icon;
            const isHigh = item.severity === "high";
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-[#F9F6F0] hover:bg-white border border-[#E4DDD2] hover:border-[#24211D]/40 transition-all shadow-[0_2px_12px_rgba(36,33,29,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${
                      isHigh
                        ? "bg-[#FAF3E1] border-[#EADCB6] text-[#9E6500]"
                        : "bg-[#EDE7DF] border-[#E4DDD2] text-[#24211D]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs sm:text-sm font-bold text-[#24211D]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#625D55] leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={item.onClick}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#24211D] hover:bg-[#111111] text-white text-xs font-semibold tracking-wider uppercase shadow-sm transition-all cursor-pointer hover:scale-102"
                  >
                    <span>{item.actionLabel}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
