"use client";

import React, { useRef, useState } from "react";
import { Camera, Loader2, X, Plus } from "lucide-react";

export interface UserProfileData {
  id: number;
  username?: string;
  full_name: string;
  preferred_name?: string;
  email: string;
  phone?: string;
  bio?: string;
  preferred_language?: string;
  avatar_url?: string | null;
  is_email_verified?: boolean;
  is_phone_verified?: boolean;
  is_identity_verified?: boolean;
  identity_status?: string;
  relationship_status?: string;
  account_status?: string;
  created_at?: string;
  profile_completion?: {
    percentage: number;
    steps: Array<{
      key: string;
      label: string;
      completed: boolean;
      weight: number;
    }>;
    missing: string[];
    is_complete: boolean;
  };
}

interface PersonalizedProfileCardProps {
  user: UserProfileData;
  onEditProfile: () => void;
  onOpenFamilyDetails: () => void;
  onUserUpdated: () => void;
  className?: string;
}

export const PersonalizedProfileCard: React.FC<PersonalizedProfileCardProps> = ({
  user,
  onEditProfile,
  onOpenFamilyDetails,
  onUserUpdated,
  className = "",
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showCompletionDetails, setShowCompletionDetails] = useState(false);

  // Compute display initials from full name or username
  const getInitials = (name?: string) => {
    if (!name) return "WP";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const displayName = user?.preferred_name || user?.full_name || "Account Holder";
  const userHandle = user?.username ? `@${user.username}` : `@${(user?.full_name || "member").toLowerCase().replace(/\s+/g, "")}`;
  const completionPercent = user?.profile_completion?.percentage ?? 60;
  const isComplete = completionPercent === 100;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Client-side pre-validation
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setUploadError("Please choose a JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image must be smaller than 5 MB.");
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    const formData = new FormData();
    formData.append("avatar", file);

    try {
      // CSRF token retrieval helper
      const getCookie = (name: string): string | null => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
        return null;
      };

      const res = await fetch("/api/profile/avatar/", {
        method: "POST",
        body: formData,
        headers: {
          "X-CSRFToken": getCookie("csrftoken") || "",
        },
        credentials: "same-origin",
      });

      const data = await res.json();
      if (res.ok && data.success) {
        onUserUpdated();
      } else {
        setUploadError(data.error || "Failed to upload profile photo.");
      }
    } catch {
      setUploadError("Network error while uploading photo.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div
      className={`relative w-full max-w-[380px] mx-auto bg-[#F9F6F0] rounded-[32px] p-6 sm:p-7 border border-[#E4DDD2] shadow-[0_12px_40px_-15px_rgba(36,33,29,0.06)] transition-all hover:shadow-[0_20px_50px_-15px_rgba(36,33,29,0.10)] flex flex-col justify-between ${className}`}
    >
      {/* Hidden file input for avatar upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        aria-label="Upload profile photo"
      />

      {/* TOP HEADER: Name & Live Status indicator */}
      <div className="text-center space-y-1 mb-5">
        <h2 className="text-2xl sm:text-[28px] font-bold text-[#24211D] tracking-tight font-headline truncate">
          {displayName}
        </h2>
        
        {/* Status Line */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-[#625D55] font-medium">
          {isUploading ? (
            <span className="flex items-center gap-1.5 text-[#24211D]">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Updating photo...</span>
            </span>
          ) : (
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <button
                type="button"
                onClick={() => setShowCompletionDetails(!showCompletionDetails)}
                className="hover:text-[#24211D] transition-colors cursor-pointer flex items-center gap-1"
                title="View profile completion breakdown"
              >
                <span>{isComplete ? "Profile Complete" : `${completionPercent}% Complete`}</span>
                <span className="text-[#A39D93]">•</span>
                <span className="text-emerald-700 font-semibold">Active</span>
              </button>
            </div>
          )}
        </div>

        {/* Completion Breakdown Tooltip / Drawer */}
        {showCompletionDetails && user?.profile_completion && (
          <div className="mt-3 p-3.5 rounded-2xl bg-white border border-[#E4DDD2] text-left text-xs space-y-2 animate-in fade-in zoom-in-95 duration-200 shadow-sm">
            <div className="flex items-center justify-between font-bold text-[#24211D]">
              <span>Profile Health</span>
              <span className="font-mono text-[#24211D]">{completionPercent}%</span>
            </div>
            
            {/* Progress bar */}
            <div className="w-full h-1.5 rounded-full bg-[#E4DDD2] overflow-hidden">
              <div
                className="h-full bg-[#24211D] rounded-full transition-all duration-500"
                style={{ width: `${completionPercent}%` }}
              />
            </div>

            <div className="space-y-1 pt-1">
              {user.profile_completion.steps.map((s) => (
                <div key={s.key} className="flex items-center justify-between text-[11px]">
                  <span className={s.completed ? "text-[#625D55]" : "text-[#24211D] font-semibold"}>
                    {s.label}
                  </span>
                  {s.completed ? (
                    <span className="text-emerald-600 font-bold">✓</span>
                  ) : (
                    <span className="text-amber-700 font-semibold">Pending</span>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setShowCompletionDetails(false);
                onEditProfile();
              }}
              className="w-full mt-2 py-1.5 text-center text-[11px] font-bold text-[#24211D] hover:text-black bg-[#F5F0E8] rounded-lg border border-[#E4DDD2] cursor-pointer"
            >
              Complete Missing Items
            </button>
          </div>
        )}

        {uploadError && (
          <div className="p-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between">
            <span className="truncate">{uploadError}</span>
            <button onClick={() => setUploadError(null)} className="p-0.5 hover:text-red-900 cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* CENTER PORTRAIT / AVATAR FRAME (Inspired by Reference Screenshot) */}
      <div className="relative group rounded-3xl overflow-hidden aspect-[4/4.2] bg-gradient-to-b from-[#EDE7DF] to-[#E2DAD0] border border-[#E4DDD2] shadow-inner flex items-center justify-center">
        {user?.avatar_url ? (
          <img
            src={user.avatar_url}
            alt={`${displayName}'s avatar`}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          /* High-quality monogram fallback in luxurious editorial styling */
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none bg-gradient-to-tr from-[#1E1C18] via-[#2A2621] to-[#1E1C18] border border-[#38332B] text-[#F9F6F0]">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/10 border-2 border-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg mb-3">
              <span className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-[#F9F6F0]">
                {getInitials(displayName)}
              </span>
            </div>
            <span className="text-xs font-semibold text-[#D8CFC2] tracking-wide font-sans">
              WealthPass Account Member
            </span>
          </div>
        )}

        {/* Hover / Action overlay for changing avatar */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F0E8] text-[#24211D] font-semibold text-xs shadow-lg hover:bg-white transition-all cursor-pointer transform hover:scale-105"
          >
            <Camera className="w-3.5 h-3.5 text-[#24211D]" />
            <span>{user?.avatar_url ? "Change Photo" : "Upload Photo"}</span>
          </button>
        </div>

        {/* Small floating camera icon on mobile for touch accessibility */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Upload or update profile photo"
          className="absolute bottom-3 right-3 sm:hidden p-2 rounded-full bg-white text-[#24211D] shadow-md border border-[#E4DDD2]"
        >
          <Camera className="w-4 h-4 text-[#24211D]" />
        </button>
      </div>

      {/* BOTTOM FOOTER BAR (Faithful adaptation of screenshot layout) */}
      <div className="mt-5 pt-4 border-t border-[#E4DDD2] flex items-center justify-between gap-3">
        {/* Left: Small user chip with active dot and handle */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative shrink-0">
            {user?.avatar_url ? (
              <img
                src={user.avatar_url}
                alt=""
                className="w-8 h-8 rounded-full object-cover border border-[#E4DDD2]"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#1E1C18] text-[#F9F6F0] flex items-center justify-center text-[11px] font-bold">
                {getInitials(displayName).slice(0, 1)}
              </div>
            )}
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white"></span>
          </div>

          <div className="truncate text-left">
            <span className="text-xs font-bold text-[#24211D] block truncate">
              {userHandle}
            </span>
            <span className="text-[10px] text-[#625D55] block">
              Active now
            </span>
          </div>
        </div>

        {/* Right: Pill Button (Add Member or Edit Profile) */}
        <div className="shrink-0 flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenFamilyDetails}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#24211D] hover:bg-[#111111] text-white text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer shadow-sm hover:scale-102"
          >
            <Plus className="w-3.5 h-3.5 text-white" />
            <span>Add member</span>
          </button>
        </div>
      </div>
    </div>
  );
};
