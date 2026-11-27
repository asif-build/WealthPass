"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, Check, AlertCircle, Camera, Trash2, Loader2, Mail } from "lucide-react";
import { apiFetch } from "../../services/apiClient";
import type { UserProfileData } from "./PersonalizedProfileCard";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfileData;
  onUserUpdated: () => void;
  onNavigateToVerifyEmail?: () => void;
}

const SUPPORTED_LANGUAGES = [
  "English",
  "Hindi (हिंदी)",
  "Marathi (मराठी)",
  "Gujarati (ગુજરાતી)",
  "Bengali (বাংলা)",
  "Tamil (தமிழ்)",
  "Telugu (తెలుగు)",
  "Kannada (ಕನ್ನಡ)",
];

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onUserUpdated,
  onNavigateToVerifyEmail,
}) => {
  const [fullName, setFullName] = useState(user?.full_name || "");
  const [preferredName, setPreferredName] = useState(user?.preferred_name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [preferredLanguage, setPreferredLanguage] = useState(user?.preferred_language || "English");

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [isAvatarLoading, setIsAvatarLoading] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setFullName(user?.full_name || "");
      setPreferredName(user?.preferred_name || "");
      setPhone(user?.phone || "");
      setBio(user?.bio || "");
      setPreferredLanguage(user?.preferred_language || "English");
      setSaveSuccess(null);
      setSaveError(null);
      setAvatarError(null);
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  // Handle avatar upload inside edit modal
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setAvatarError("Please select a JPEG, PNG, or WebP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setAvatarError("Image size must be 5 MB or less.");
      return;
    }

    setIsAvatarLoading(true);
    setAvatarError(null);

    const formData = new FormData();
    formData.append("avatar", file);

    const getCookie = (name: string): string | null => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
      return null;
    };

    try {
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
        setAvatarError(data.error || "Failed to update profile photo.");
      }
    } catch {
      setAvatarError("Network error uploading photo.");
    } finally {
      setIsAvatarLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // Handle avatar deletion
  const handleRemoveAvatar = async () => {
    setIsAvatarLoading(true);
    setAvatarError(null);

    const getCookie = (name: string): string | null => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
      return null;
    };

    try {
      const res = await fetch("/api/profile/avatar/", {
        method: "DELETE",
        headers: {
          "X-CSRFToken": getCookie("csrftoken") || "",
        },
        credentials: "same-origin",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        onUserUpdated();
      } else {
        setAvatarError(data.error || "Failed to remove photo.");
      }
    } catch {
      setAvatarError("Network error removing photo.");
    } finally {
      setIsAvatarLoading(false);
    }
  };

  // Form submission with validation
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setSaveError("Full name is required.");
      return;
    }

    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(null);

    try {
      const res = await apiFetch<{ success: boolean; message: string; user?: any }>(
        "/api/profile/update/",
        {
          method: "POST",
          body: {
            full_name: fullName.trim(),
            preferred_name: preferredName.trim(),
            phone: phone.trim(),
            bio: bio.trim(),
            preferred_language: preferredLanguage,
          },
        }
      );

      if (res.ok && res.data?.success) {
        setSaveSuccess("Profile changes saved successfully.");
        onUserUpdated();
        setTimeout(() => {
          onClose();
        }, 900);
      } else {
        setSaveError(res.error || "Failed to save profile changes.");
      }
    } catch {
      setSaveError("Network error while saving profile.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
    >
      <div className="relative w-full max-w-xl bg-[#F9F6F0] rounded-3xl border border-[#E4DDD2] shadow-2xl p-6 sm:p-8 space-y-6 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4DDD2] pb-4">
          <div>
            <h2 id="edit-profile-title" className="text-xl font-bold text-[#24211D] font-headline">
              Edit Profile
            </h2>
            <p className="text-xs text-[#625D55] mt-0.5">
              Update your personal details, display name, and preferences.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-black/5 text-[#625D55] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback alerts */}
        {saveSuccess && (
          <div className="p-3.5 rounded-2xl bg-[#E5EFE4] border border-[#CADDC7] text-[#236335] text-xs flex items-center gap-2 font-medium">
            <Check className="w-4 h-4 text-[#236335] shrink-0" />
            <span>{saveSuccess}</span>
          </div>
        )}
        {saveError && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{saveError}</span>
          </div>
        )}
        {avatarError && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{avatarError}</span>
          </div>
        )}

        {/* Avatar editing section */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#E4DDD2]">
          <div className="relative w-16 h-16 rounded-full overflow-hidden bg-[#1E1C18] text-[#F9F6F0] flex items-center justify-center font-bold text-xl shrink-0 border-2 border-[#E4DDD2] shadow-sm">
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <span>{user?.full_name?.slice(0, 2).toUpperCase() || "WP"}</span>
            )}
            {isAvatarLoading && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-white animate-spin" />
              </div>
            )}
          </div>

          <div className="space-y-1.5 flex-1 min-w-0">
            <span className="text-xs font-bold text-[#050505] block">
              Profile Photo
            </span>
            <span className="text-[11px] text-[#545D68] block">
              Accepted formats: JPEG, PNG, WebP (max 5 MB).
            </span>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleAvatarUpload}
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                id="edit-modal-avatar-input"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isAvatarLoading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#D9E2EC] hover:bg-[#F5F7FA] text-xs font-semibold text-[#0070E0] transition-colors cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Upload</span>
              </button>

              {user?.avatar_url && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  disabled={isAvatarLoading}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#D9E2EC] hover:bg-red-50 text-xs font-semibold text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="full-name-input" className="text-xs font-bold text-[#050505] block">
                Full Legal Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="full-name-input"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  maxLength={150}
                  required
                  placeholder="e.g. Rohan Mehta"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] focus:border-[#0070E0] focus:ring-1 focus:ring-[#0070E0] outline-none text-xs sm:text-sm text-[#050505] transition-all bg-white"
                />
              </div>
            </div>

            {/* Preferred Name */}
            <div className="space-y-1.5">
              <label htmlFor="pref-name-input" className="text-xs font-bold text-[#050505] block">
                Preferred Name (Greeting)
              </label>
              <input
                id="pref-name-input"
                type="text"
                value={preferredName}
                onChange={(e) => setPreferredName(e.target.value)}
                maxLength={150}
                placeholder="e.g. Rohan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] focus:border-[#0070E0] focus:ring-1 focus:ring-[#0070E0] outline-none text-xs sm:text-sm text-[#050505] transition-all bg-white"
              />
            </div>
          </div>

          {/* Email Address (Read-only for security, with verify link) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#050505]">
                Email Address
              </label>
              {user?.is_email_verified ? (
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-0.5">
                  <Check className="w-3 h-3" />
                  Verified
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateToVerifyEmail?.();
                  }}
                  className="text-[11px] text-[#0070E0] hover:underline font-semibold cursor-pointer"
                >
                  Verify Email
                </button>
              )}
            </div>
            <div className="relative">
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F5F7FA] text-[#545D68] text-xs sm:text-sm cursor-not-allowed"
              />
              <Mail className="absolute right-3.5 top-3 w-4 h-4 text-[#9CA3AF]" />
            </div>
            <span className="text-[11px] text-[#545D68] block">
              To change your registered email, contact compliance support.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone Number */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="phone-input" className="text-xs font-bold text-[#050505]">
                  Mobile Number (India)
                </label>
                {user?.is_phone_verified && (
                  <span className="text-[11px] text-emerald-700 font-semibold">
                    ✓ Verified
                  </span>
                )}
              </div>
              <input
                id="phone-input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] focus:border-[#0070E0] focus:ring-1 focus:ring-[#0070E0] outline-none text-xs sm:text-sm text-[#050505] transition-all bg-white"
              />
              <span className="text-[10px] text-[#545D68]">
                Updating phone will require OTP verification.
              </span>
            </div>

            {/* Preferred Language */}
            <div className="space-y-1.5">
              <label htmlFor="lang-select" className="text-xs font-bold text-[#050505] block">
                Preferred Language
              </label>
              <select
                id="lang-select"
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] focus:border-[#0070E0] focus:ring-1 focus:ring-[#0070E0] outline-none text-xs sm:text-sm text-[#050505] transition-all bg-white cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Bio / Profile Notes */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="bio-input" className="text-xs font-bold text-[#050505]">
                Personal Bio / Claimant Notes
              </label>
              <span className="text-[10px] text-[#9CA3AF] font-mono">
                {bio.length}/500
              </span>
            </div>
            <textarea
              id="bio-input"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder="e.g. Legal heir managing estate matters for family assets."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E2EC] focus:border-[#0070E0] focus:ring-1 focus:ring-[#0070E0] outline-none text-xs sm:text-sm text-[#050505] transition-all bg-white resize-none"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E4DDD2]">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="px-5 py-2.5 rounded-full border border-[#E4DDD2] hover:bg-white text-xs font-semibold text-[#625D55] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#24211D] hover:bg-[#111111] text-white text-xs font-medium uppercase tracking-wider shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{isSaving ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
