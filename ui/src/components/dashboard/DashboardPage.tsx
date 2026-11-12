import React, { useState, useEffect } from "react";
import {
  ShieldCheck, CheckCircle2, AlertCircle,
  LogOut, Search, FileText, RefreshCw, X,
  ArrowRight, Lock, ChevronRight,
  ExternalLink, Briefcase, Settings, Plus
} from "lucide-react";
import { apiFetch } from "../../services/apiClient";
import { NotificationBell } from "../notifications/NotificationBell";
import { PersonalizedProfileCard } from "./PersonalizedProfileCard";
import { EditProfileModal } from "./EditProfileModal";
import { FamilyDetailsModal } from "./FamilyDetailsModal";
import { QuickActionsRow } from "./QuickActionsRow";
import { PendingActionsSection } from "./PendingActionsSection";
import { RecoveryOverviewStats } from "./RecoveryOverviewStats";

interface DashboardPageProps {
  user: any;
  initialTab?: "cases" | "settings";
  onNavigate: (path: string) => void;
  onLogout: () => void;
  onRefreshUser: () => void;
}

interface ClaimAsset {
  id: number;
  institution: string;
  amount: number;
  is_amount_undisclosed?: boolean;
  potential_value_display?: string;
  source_id?: string;
  source_reference?: string;
  masked_reference?: string;
  situation_label: string;
  color: string;
  message: string;
  documents_needed: string[];
  next_steps: string[];
  time_estimate: string;
  loan_amount: number;
  match_status?: string;
  verification_status?: string;
  claim_status?: string;
  official_portal_url?: string;
}

interface DiscoverySourceJobItem {
  id: string;
  source_id: string;
  provider_name?: string;
  asset_category: string;
  status: string;
  is_live_api: boolean;
  external_portal_url?: string;
  external_reference_number?: string;
  external_search_completed?: boolean;
  external_search_date?: string;
  consent_id?: string;
  consent_url?: string;
  guide?: Record<string, any>;
  error_message?: string;
  last_checked_at?: string;
}

interface ClaimCase {
  id: string;
  deceased_name: string;
  deceased_pan: string;
  death_certificate_no: string;
  claimant_name: string;
  relation: string;
  verification_status: string;
  fraud_risk_level: string;
  status: string;
  is_draft?: boolean;
  current_step?: number;
  total_assets_found: number;
  bridge_loan_available: number;
  has_document: boolean;
  assets_count?: number;
  created_at: string;
  assets?: ClaimAsset[];
  source_jobs?: DiscoverySourceJobItem[];
}

interface ActivityItem {
  id: string;
  source: string;
  event_type: string;
  ip_address: string;
  timestamp: string;
  details: Record<string, any>;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  user,
  initialTab = "cases",
  onNavigate,
  onLogout,
  onRefreshUser,
}) => {
  // Navigation View: "cases" (default dashboard) or "settings" (dedicated security settings)
  const [activeTab, setActiveTab] = useState<"cases" | "settings">(initialTab);

  // User Claims / Cases state
  const [cases, setCases] = useState<ClaimCase[]>([]);
  const [isCasesLoading, setIsCasesLoading] = useState(true);
  const [casesError, setCasesError] = useState<string | null>(null);
  const [selectedCase, setSelectedCase] = useState<ClaimCase | null>(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);

  // Identity Verification record state
  const [identityRecord, setIdentityRecord] = useState<{
    verified: boolean;
    status: string;
    reference?: string;
  } | null>(null);

  // Activity Log state (loaded on demand in settings)
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [isActivityLoading, setIsActivityLoading] = useState(false);

  // Security controls state (in settings view)
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [isTerminatingSessions, setIsTerminatingSessions] = useState(false);
  const [terminationMessage, setTerminationMessage] = useState<string | null>(null);

  // Record external reference modal state (accessible from dossier)
  const [isRecordRefModalOpen, setIsRecordRefModalOpen] = useState(false);
  const [recordSourceId, setRecordSourceId] = useState("RBI_UDGAM");
  const [recordCategory, setRecordCategory] = useState("BANK_DEPOSITS");
  const [recordInstitution, setRecordInstitution] = useState("");
  const [recordRefNo, setRecordRefNo] = useState("");
  const [recordOutcome, setRecordOutcome] = useState<"MATCH_FOUND" | "NO_MATCH_FOUND">("MATCH_FOUND");
  const [isRecordingRef, setIsRecordingRef] = useState(false);
  const [recordRefError, setRecordRefError] = useState<string | null>(null);
  const [recordRefSuccess, setRecordRefSuccess] = useState<string | null>(null);
  const [isCheckingSetu, setIsCheckingSetu] = useState(false);

  // Profile and Family Details modal states
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [isFamilyDetailsModalOpen, setIsFamilyDetailsModalOpen] = useState(false);

  // Keep activeTab in sync if initialTab prop changes
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Fetch Cases from API (enforces server-side user isolation)
  const fetchCases = async () => {
    setIsCasesLoading(true);
    setCasesError(null);
    try {
      const res = await apiFetch<{
        success: boolean;
        cases?: ClaimCase[];
        claims?: ClaimCase[];
        total_count?: number;
      }>("/api/user/claims/");

      const list = res.data?.cases || res.data?.claims;
      if (res.ok && Array.isArray(list)) {
        setCases(list);
      } else {
        setCasesError(res.error || "Unable to load your recovery cases.");
      }
    } catch {
      setCasesError("Network connection interrupted while loading cases.");
    } finally {
      setIsCasesLoading(false);
    }
  };

  // Fetch Identity Status
  const fetchIdentityStatus = async () => {
    try {
      const res = await apiFetch<{
        verified: boolean;
        status: string;
        reference?: string;
      }>("/api/verify/");
      if (res.ok && res.data) {
        setIdentityRecord({
          verified: !!res.data.verified,
          status: res.data.status || "PENDING",
          reference: res.data.reference,
        });
      }
    } catch {
      // Non-critical background fetch failure
    }
  };

  // Fetch Security Activity (in settings view)
  const fetchActivity = async () => {
    setIsActivityLoading(true);
    try {
      const res = await apiFetch<{ success: boolean; activities: ActivityItem[] }>(
        "/api/auth/activity/"
      );
      if (res.ok && res.data?.activities) {
        setActivities(res.data.activities);
      }
    } catch {
      // Non-critical
    } finally {
      setIsActivityLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
    fetchIdentityStatus();
  }, []);

  useEffect(() => {
    if (activeTab === "settings") {
      fetchActivity();
    }
  }, [activeTab]);

  // Fetch single case details when selected for dossier preview
  const handleSelectCase = async (caseId: string) => {
    setIsDetailLoading(true);
    try {
      const res = await apiFetch<{ success: boolean; claim?: ClaimCase; case?: ClaimCase }>(`/api/user/claims/${caseId}/`);
      const claimData = res.data?.case || res.data?.claim;
      if (res.ok && claimData) {
        setSelectedCase(claimData);
      }
    } catch {
      const local = cases.find((c) => c.id === caseId);
      if (local) setSelectedCase(local);
    } finally {
      setIsDetailLoading(false);
    }
  };

  // Check Setu Account Aggregator status
  const handleCheckSetuStatus = async (caseId: string) => {
    setIsCheckingSetu(true);
    try {
      const res = await apiFetch<{ success: boolean; consent_status: string; accounts_found: number }>(
        "/api/discover/setu/check-status/",
        {
          method: "POST",
          body: { case_id: caseId },
        }
      );
      if (res.ok) {
        await handleSelectCase(caseId);
        fetchCases();
      }
    } catch {
      // Non-critical
    } finally {
      setIsCheckingSetu(false);
    }
  };

  // Submit recorded official reference from dossier
  const handleRecordReferenceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCase) return;
    if (recordOutcome === "MATCH_FOUND" && !recordRefNo.trim()) {
      setRecordRefError("Please enter the official reference number or search token.");
      return;
    }

    setIsRecordingRef(true);
    setRecordRefError(null);
    setRecordRefSuccess(null);

    try {
      const res = await apiFetch<{ success: boolean; message: string }>("/api/discover/record-external-reference/", {
        method: "POST",
        body: {
          case_id: selectedCase.id,
          source_id: recordSourceId,
          external_reference_number: recordRefNo.trim() || undefined,
          institution_name: recordInstitution.trim() || undefined,
          asset_category: recordCategory,
          search_outcome: recordOutcome,
        },
      });

      if (res.ok && res.data?.success) {
        setRecordRefSuccess(res.data.message || "Reference recorded successfully.");
        await handleSelectCase(selectedCase.id);
        fetchCases();
        setTimeout(() => {
          setIsRecordRefModalOpen(false);
          setRecordRefNo("");
          setRecordInstitution("");
          setRecordRefSuccess(null);
        }, 1200);
      } else {
        setRecordRefError(res.error || "Failed to record reference.");
      }
    } catch {
      setRecordRefError("Network error recording reference.");
    } finally {
      setIsRecordingRef(false);
    }
  };

  // Handle Password Change
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(null);

    if (!currentPassword || !newPassword) {
      setPasswordError("Both current and new password are required.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setIsChangingPassword(true);
    try {
      const res = await apiFetch<{ success: boolean; message: string }>("/api/auth/change-password/", {
        method: "POST",
        body: {
          current_password: currentPassword,
          new_password: newPassword,
          confirm_password: confirmPassword,
        },
      });

      if (res.ok && res.data?.success) {
        setPasswordSuccess(res.data.message || "Password updated successfully. Other sessions invalidated.");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        fetchActivity();
        onRefreshUser();
        setTimeout(() => {
          setIsPasswordModalOpen(false);
          setPasswordSuccess(null);
        }, 1500);
      } else {
        setPasswordError(res.error || "Failed to update password.");
      }
    } catch {
      setPasswordError("Network error updating password.");
    } finally {
      setIsChangingPassword(false);
    }
  };

  // Handle Terminate Other Sessions (Invalidates other sessions server-side)
  const handleTerminateOtherSessions = async () => {
    setIsTerminatingSessions(true);
    setTerminationMessage(null);
    try {
      const res = await apiFetch<{ success: boolean; message: string }>("/api/auth/terminate-other-sessions/", {
        method: "POST",
      });
      if (res.ok && res.data?.success) {
        setTerminationMessage("All other active device sessions have been invalidated.");
        fetchActivity();
      } else {
        setTerminationMessage(res.error || "Could not terminate sessions.");
      }
    } catch {
      setTerminationMessage("Network error terminating sessions.");
    } finally {
      setIsTerminatingSessions(false);
    }
  };

  // Format PAN for display with masking
  const maskPan = (pan: string) => {
    if (!pan || pan.length < 6) return "••••••••••";
    return `${pan.slice(0, 5)}****${pan.slice(-1)}`;
  };

  // Helper: Derive next action text for a case
  const getNextActionForCase = (c: ClaimCase): string => {
    if (c.is_draft) {
      return `Resume draft intake (Step ${c.current_step || 1} of 5)`;
    }
    if (c.status === "READY_FOR_CLAIM") {
      return "Review identified asset matches and generate institutional claim packet";
    }
    if (c.status === "loan_accepted") {
      return "Bridge loan active — monitor institutional settlement release";
    }
    if (c.status === "verified") {
      return "Case verified — proceed with claim submission";
    }
    if (!c.has_document) {
      return "Upload death certificate or kinship documentation";
    }
    return "Institutional registry search underway across statutory repositories";
  };

  // Helper: Restrained status badge formatter for cases
  const getCaseStatusBadge = (status: string) => {
    const norm = (status || "").toUpperCase();
    if (norm === "READY_FOR_CLAIM" || norm === "VERIFIED" || norm === "COMPLETED") {
      return {
        label: status.replace(/_/g, " "),
        badgeStyle: "bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold",
      };
    }
    if (norm === "UNDER_REVIEW" || norm === "PENDING") {
      return {
        label: status.replace(/_/g, " "),
        badgeStyle: "bg-blue-50 text-blue-800 border-blue-200 font-semibold",
      };
    }
    if (norm.includes("REQUIRED") || norm.includes("ACTION")) {
      return {
        label: status.replace(/_/g, " "),
        badgeStyle: "bg-amber-50 text-amber-800 border-amber-200 font-semibold",
      };
    }
    if (norm === "REJECTED" || norm === "FAILED") {
      return {
        label: status.replace(/_/g, " "),
        badgeStyle: "bg-red-50 text-red-800 border-red-200 font-semibold",
      };
    }
    return {
      label: status.replace(/_/g, " "),
      badgeStyle: "bg-slate-100 text-slate-800 border-slate-200 font-semibold",
    };
  };

  // Helper: Relationship Status derivation (Restrained palette)
  const getRelationshipStatus = (): {
    label: string;
    badgeStyle: string;
    subtext: string;
    actionable: boolean;
  } => {
    if (cases.length === 0) {
      return {
        label: "Not required yet",
        badgeStyle: "bg-slate-100 text-slate-700 border-slate-200 font-medium",
        subtext: "Begins when you start your first recovery case",
        actionable: false,
      };
    }

    const relStatus = user?.relationship_status;
    if (relStatus === "VERIFIED") {
      return {
        label: "Verified",
        badgeStyle: "bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold",
        subtext: "Kinship established per Indian Succession Act",
        actionable: false,
      };
    }
    if (relStatus === "DOCUMENTS_REQUIRED" || relStatus === "NEEDS_CLARIFICATION") {
      return {
        label: "Additional evidence required",
        badgeStyle: "bg-amber-50 text-amber-800 border-amber-200 font-semibold",
        subtext: "Upload civil documents to substantiate relationship",
        actionable: true,
      };
    }
    if (relStatus === "EVIDENCE_SUBMITTED" || relStatus === "UNDER_REVIEW") {
      return {
        label: "Under review",
        badgeStyle: "bg-blue-50 text-blue-800 border-blue-200 font-semibold",
        subtext: "Submitted civil records currently under review",
        actionable: false,
      };
    }
    return {
      label: "In progress",
      badgeStyle: "bg-slate-100 text-slate-700 border-slate-200 font-medium",
      subtext: "Evaluating kinship evidence for active case",
      actionable: true,
    };
  };

  // Resolved identity verification state
  const isIdentityVerified = user?.is_identity_verified || identityRecord?.verified;

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#050505] selection:bg-[#0070E0] selection:text-white font-sans">
      {/* ============================================================= */}
      {/* STICKY PORTAL HEADER & NAVIGATION TABS */}
      {/* ============================================================= */}
      <header className="sticky top-0 z-40 bg-[#003087] text-white border-b border-[#00205B] px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between gap-4">
          {/* Left: Brand & Navigation Switcher */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={() => {
                setActiveTab("cases");
                onNavigate("/dashboard");
              }}
              className="text-left cursor-pointer"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-white block">
                WealthPass
              </span>
              <span className="text-[10px] text-[#EAF5FF] font-mono hidden sm:inline">
                Asset Recovery Portal
              </span>
            </button>

            {/* Navigation Tabs */}
            <nav className="flex items-center gap-1 bg-white/10 p-1 rounded-full border border-white/20 text-xs">
              <button
                onClick={() => {
                  setActiveTab("cases");
                  onNavigate("/dashboard");
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer font-medium ${
                  activeTab === "cases"
                    ? "bg-white text-[#003087] shadow-sm font-bold"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Recovery Cases</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab("settings");
                  onNavigate("/settings");
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer font-medium ${
                  activeTab === "settings"
                    ? "bg-white text-[#003087] shadow-sm font-bold"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Security &amp; Settings</span>
              </button>
            </nav>
          </div>

          {/* Right: Notifications, User snippet & Sign Out */}
          <div className="flex items-center gap-3 sm:gap-4">
            <NotificationBell />

            <div className="text-right hidden md:block">
              <span className="text-xs text-white font-semibold block truncate max-w-[160px]">
                {user?.full_name || "Account Holder"}
              </span>
              <span className="text-[10px] text-white/70 block font-mono truncate max-w-[160px]">
                {user?.email}
              </span>
            </div>

            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 py-1.5 px-3.5 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-xs text-white transition-all cursor-pointer font-medium"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* ============================================================= */}
      {/* MAIN CONTENT AREA */}
      {/* ============================================================= */}
      <main className="max-w-[1440px] w-[calc(100%-32px)] sm:w-[calc(100%-48px)] lg:w-[calc(100%-64px)] mx-auto py-8 space-y-8">
        {activeTab === "cases" ? (
                    /* =========================================================== */
          /* VIEW 1: RECOVERY DASHBOARD */
          /* =========================================================== */
          <>
            {/* HERO PROFILE & DASHBOARD OVERVIEW (Inspired by Reference Design) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Personalized Profile Card */}
              <div className="lg:col-span-4 xl:col-span-4 flex justify-center w-full">
                <PersonalizedProfileCard
                  user={user}
                  onEditProfile={() => setIsEditProfileModalOpen(true)}
                  onOpenFamilyDetails={() => setIsFamilyDetailsModalOpen(true)}
                  onUserUpdated={onRefreshUser}
                  className="w-full"
                />
              </div>

              {/* Right Column: Greeting Banner + Quick Actions + Recovery Overview */}
              <div className="lg:col-span-8 xl:col-span-8 space-y-6">
                {/* 1. WELCOME GREETING BANNER */}
                <div className="p-6 sm:p-7 rounded-[32px] bg-gradient-to-r from-[#003087] via-[#004BB5] to-[#0070E0] border border-white/15 text-white shadow-lg relative overflow-hidden">
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[#EAF5FF] text-[11px] tracking-[0.2em] uppercase font-mono font-medium">
                          Personal Recovery Dashboard
                        </span>
                        <span className="text-white/40">•</span>
                        <span className="text-[11px] text-emerald-300 font-semibold font-mono flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                          Active
                        </span>
                      </div>

                      <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-sans">
                        Welcome back, {user?.preferred_name || user?.full_name || "Valued User"}
                      </h1>
                      <p className="text-xs sm:text-sm text-[#EAF5FF]/90 max-w-lg leading-relaxed">
                        Your financial legacy, organized in one place. Monitor active institutional claims, family heirs, and kinship credentials.
                      </p>
                    </div>

                    {/* Primary Action CTA "FIND ASSETS" */}
                    <div className="shrink-0">
                      <button
                        onClick={() => onNavigate("/assets/discover")}
                        className="group flex items-center gap-2.5 p-1.5 pl-5 pr-1.5 rounded-full bg-white text-[#003087] font-bold transition-all duration-300 text-xs sm:text-sm hover:bg-[#EAF5FF] cursor-pointer shadow-lg hover:scale-105"
                      >
                        <span>Find Assets</span>
                        <div className="bg-[#0070E0] rounded-full w-8 h-8 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                          <ArrowRight className="w-4 h-4 text-white" />
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
                </div>

                {/* 2. QUICK ACTIONS ROW */}
                <QuickActionsRow
                  onEditProfile={() => setIsEditProfileModalOpen(true)}
                  onOpenFamilyDetails={() => setIsFamilyDetailsModalOpen(true)}
                  onViewCases={() => {
                    const el = document.getElementById("cases-section");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  onOpenSecurity={() => setActiveTab("settings")}
                  casesCount={cases.length}
                />

                {/* 3. RECOVERY OVERVIEW STATS */}
                <RecoveryOverviewStats
                  cases={cases}
                  isIdentityVerified={isIdentityVerified}
                  relationshipStatus={getRelationshipStatus().label}
                />
              </div>
            </div>

            {/* UNVERIFIED EMAIL NOTIFICATION BANNER */}
            {!user?.is_email_verified && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-sm">
                <div className="flex items-center gap-2.5 text-amber-900">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    Action Required: Please verify your email address (<strong>{user?.email}</strong>) to receive official recovery dossier alerts and statutory match updates.
                  </span>
                </div>
                <button
                  onClick={() => onNavigate("/verify-email")}
                  className="px-4 py-1.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs transition-colors cursor-pointer shrink-0 self-start sm:self-auto shadow-sm"
                >
                  Verify Email
                </button>
              </div>
            )}

            {/* 4. PENDING ACTIONS SECTION */}
            <PendingActionsSection
              user={user}
              cases={cases}
              onNavigate={onNavigate}
              onEditProfile={() => setIsEditProfileModalOpen(true)}
            />

            {/* 5. "YOUR ASSET RECOVERY CASES" (MAIN DASHBOARD SECTION) */}
            <section id="cases-section" className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-sm uppercase tracking-widest text-[#050505] font-bold">
                    Your Asset Recovery Cases
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-[#EAF5FF] border border-[#D9E2EC] text-[#003087] font-semibold">
                    {cases.length} {cases.length === 1 ? "Case" : "Cases"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={fetchCases}
                    disabled={isCasesLoading}
                    className="p-2 rounded-xl border border-[#D9E2EC] bg-white text-[#404854] hover:text-[#0070E0] hover:border-[#0070E0] transition-all cursor-pointer shadow-sm"
                    title="Refresh Cases"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isCasesLoading ? "animate-spin" : ""}`} />
                  </button>
                  <button
                    onClick={() => onNavigate("/assets/discover")}
                    className="group flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white text-xs font-semibold transition-all cursor-pointer shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Find Assets</span>
                  </button>
                </div>
              </div>

              {casesError && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs shadow-sm">
                  {casesError}
                </div>
              )}

              {isCasesLoading && cases.length === 0 ? (
                <div className="p-12 rounded-3xl bg-white border border-[#D9E2EC] flex flex-col items-center justify-center text-center shadow-sm">
                  <div className="w-8 h-8 border-2 border-[#0070E0] border-t-transparent rounded-full animate-spin mb-3" />
                  <span className="text-xs text-[#404854] font-mono">
                    Loading your recovery cases...
                  </span>
                </div>
              ) : cases.length === 0 ? (
                /* CLEAN USER-FRIENDLY EMPTY STATE */
                <div className="p-12 sm:p-16 rounded-3xl bg-white border border-[#D9E2EC] flex flex-col items-center text-center max-w-2xl mx-auto space-y-5 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-[#EAF5FF] border border-[#D9E2EC] flex items-center justify-center text-[#0070E0]">
                    <Search className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#050505] mb-2 font-sans">
                      Your family&apos;s assets deserve to be found.
                    </h3>
                    <p className="text-[#404854] text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
                      Start by telling us about the person whose assets you want to discover across official banking, insurance, and statutory registries.
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      onClick={() => onNavigate("/assets/discover")}
                      className="group flex items-center gap-2.5 p-1.5 pl-6 pr-1.5 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer shadow-md"
                    >
                      <span>+ Find Assets</span>
                      <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center group-hover:scale-105 transition-transform text-[#0070E0]">
                        <ArrowRight className="w-4 h-4 text-[#0070E0]" />
                      </div>
                    </button>
                  </div>
                </div>
              ) : (
                /* POPULATED CASES 2-COLUMN BALANCED GRID */
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
                  {cases.map((c) => {
                    const nextAction = getNextActionForCase(c);
                    const formattedDate = new Date(c.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    });
                    const hasGenuineMatches = Number(c.total_assets_found) > 0;
                    const statusBadge = getCaseStatusBadge(c.status);

                    return (
                      <div
                        key={c.id}
                        className="p-6 rounded-2xl bg-white border border-[#D9E2EC] hover:border-[#0070E0]/60 hover:shadow-md transition-all shadow-sm flex flex-col justify-between space-y-4"
                      >
                        <div>
                          {/* Case Header: Ref & Status */}
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-[11px] font-mono uppercase text-[#6B7280] font-semibold">
                                  CASE-{c.id.slice(0, 8).toUpperCase()}
                                </span>
                                <span className="text-[#D9E2EC]">•</span>
                                <span className="text-[11px] text-[#6B7280] font-mono">
                                  {formattedDate}
                                </span>
                              </div>
                              <h3 className="text-xl font-bold text-[#050505]">
                                {c.deceased_name}
                              </h3>
                              <span className="text-xs text-[#404854]">
                                Claimed Relationship:{" "}
                                <strong className="text-[#050505] font-semibold">
                                  {c.relation || "Legal Heir"}
                                </strong>
                              </span>
                            </div>

                            {/* Status Badge */}
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border shrink-0 ${statusBadge.badgeStyle}`}
                            >
                              {statusBadge.label}
                            </span>
                          </div>

                          {/* Next Required Action Box */}
                          <div className="p-3.5 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC] space-y-1 my-3 text-left">
                            <span className="text-[10px] uppercase tracking-wider text-[#0070E0] font-bold block">
                              Next Required Action
                            </span>
                            <p className="text-xs text-[#050505] leading-relaxed font-medium">
                              {nextAction}
                            </p>
                          </div>

                          {/* Genuine Discovery Summary */}
                          <div className="grid grid-cols-2 gap-3 text-xs">
                            <div className="p-3 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC]">
                              <span className="text-[10px] uppercase text-[#6B7280] font-semibold block mb-1">
                                Deceased PAN
                              </span>
                              <span className="font-mono text-[#050505] font-semibold">
                                {maskPan(c.deceased_pan)}
                              </span>
                            </div>
                            <div className="p-3 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC]">
                              <span className="text-[10px] uppercase text-[#6B7280] font-semibold block mb-1">
                                Discovered Matches
                              </span>
                              {hasGenuineMatches ? (
                                <span className="font-bold text-[#003087]">
                                  ₹{Number(c.total_assets_found).toLocaleString("en-IN")} ({c.assets_count || c.assets?.length || 1} match)
                                </span>
                              ) : (
                                <span className="text-xs text-[#6B7280] italic">
                                  Scan in progress
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Card Actions: Continue Case or View Details */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-[#D9E2EC]">
                          <button
                            onClick={() => handleSelectCase(c.id)}
                            className="text-xs text-[#0070E0] hover:text-[#003087] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <span>View Details</span>
                            <ChevronRight className="w-3.5 h-3.5 text-[#0070E0]" />
                          </button>

                          <div className="flex items-center gap-2">
                            {c.is_draft ? (
                              <button
                                onClick={() => onNavigate("/assets/discover")}
                                className="px-4 py-1.5 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white text-xs font-semibold shadow-sm flex items-center gap-1 transition-all cursor-pointer"
                              >
                                <span>Continue Case</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            ) : c.status === "READY_FOR_CLAIM" ? (
                              <a
                                href={`/results/${c.id}/`}
                                className="px-4 py-1.5 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white text-xs font-semibold shadow-sm flex items-center gap-1 transition-all"
                              >
                                <span>Claim Steps</span>
                                <ArrowRight className="w-3 h-3" />
                              </a>
                            ) : (
                              <a
                                href={`/print-forms/${c.id}/`}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3.5 py-1.5 rounded-full border border-[#D9E2EC] bg-white hover:bg-[#F5F7FA] text-xs text-[#050505] hover:text-[#0070E0] transition-colors flex items-center gap-1.5 font-medium shadow-sm"
                              >
                                <FileText className="w-3 h-3" />
                                <span>Dossier</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

          </>
        ) : (
          /* =========================================================== */
          /* VIEW 2: DEDICATED SECURITY & SETTINGS PAGE */
          /* =========================================================== */
          <div className="space-y-8">
            {/* Settings Header & Return shortcut */}
            <div className="flex items-center justify-between border-b border-[#D9E2EC] pb-5">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#050505] tracking-tight mb-1">
                  Account Security &amp; Settings
                </h1>
                <p className="text-xs text-[#404854]">
                  Manage your credentials, active session authorizations, and audited regulatory acceptance records.
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab("cases");
                  onNavigate("/dashboard");
                }}
                className="px-4 py-2 rounded-full border border-[#D9E2EC] bg-white hover:bg-[#F5F7FA] text-xs font-semibold text-[#050505] transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <span>← Back to Cases</span>
              </button>
            </div>

            {/* Profile & Credentials Panel */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#D9E2EC] shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[#0070E0] text-[11px] font-bold tracking-[0.15em] uppercase font-mono block mb-1">
                    Credentials &amp; Authentication
                  </span>
                  <h2 className="text-lg font-bold text-[#050505]">
                    Account Security
                  </h2>
                  <p className="text-xs text-[#404854] mt-1">
                    Your password protects all private recovery documents and claimant records.
                  </p>
                </div>
                <button
                  onClick={() => setIsPasswordModalOpen(true)}
                  className="px-5 py-2.5 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white font-semibold text-xs tracking-wider transition-all cursor-pointer flex items-center gap-2 self-start sm:self-auto shadow-sm"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Change Password</span>
                </button>
              </div>

              {/* User details summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#D9E2EC] text-xs">
                <div className="p-3.5 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC]">
                  <span className="text-[10px] uppercase font-semibold text-[#404854] block mb-1">Legal Name</span>
                  <span className="text-[#050505] font-semibold">{user?.full_name || "Valued User"}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC]">
                  <span className="text-[10px] uppercase font-semibold text-[#404854] block mb-1">Registered Email</span>
                  <span className="text-[#050505] font-semibold truncate block">{user?.email}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC]">
                  <span className="text-[10px] uppercase font-semibold text-[#404854] block mb-1">Mobile Phone</span>
                  <span className="text-[#050505] font-semibold">{user?.phone || "Not configured"}</span>
                </div>
              </div>
            </div>

            {/* Active Device Clearance & Session Management */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#D9E2EC] shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[#0070E0] text-[11px] font-bold tracking-[0.15em] uppercase font-mono block mb-1">
                    Device Authorization
                  </span>
                  <h2 className="text-lg font-bold text-[#050505]">
                    Active Session Management
                  </h2>
                  <p className="text-xs text-[#404854] mt-1 max-w-xl">
                    Terminate sessions across other browsers or devices. This genuinely invalidates other sessions by rotating your cryptographic session hash.
                  </p>
                </div>
                <button
                  onClick={handleTerminateOtherSessions}
                  disabled={isTerminatingSessions}
                  className="px-4 py-2 rounded-full border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700 transition-colors cursor-pointer flex items-center gap-2 self-start sm:self-auto disabled:opacity-50"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
                  <span>{isTerminatingSessions ? "Terminating..." : "Sign Out Other Devices"}</span>
                </button>
              </div>

              {terminationMessage && (
                <div className="p-3.5 rounded-xl bg-[#E8F8F0] border border-[#BDE8CA] text-xs text-[#1E7E34] font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{terminationMessage}</span>
                </div>
              )}
            </div>

            {/* Recent Security Activity Panel */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#D9E2EC] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[#0070E0] text-[11px] font-bold tracking-[0.15em] uppercase font-mono block mb-1">
                    Security Audit Trail
                  </span>
                  <h2 className="text-lg font-bold text-[#050505]">
                    Recent Security Activity
                  </h2>
                </div>
                <button
                  onClick={fetchActivity}
                  disabled={isActivityLoading}
                  className="text-xs text-[#0070E0] hover:text-[#005BB5] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isActivityLoading ? "animate-spin" : ""}`} />
                  <span>Refresh</span>
                </button>
              </div>

              {activities.length === 0 ? (
                <p className="text-xs text-[#404854] py-4">No recent security events logged.</p>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-2">
                  {activities.slice(0, 8).map((act) => (
                    <div
                      key={act.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC] text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0070E0] shrink-0" />
                        <span className="font-mono text-[#050505] font-semibold">
                          {act.event_type.replace(/_/g, " ")}
                        </span>
                        {act.source && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-[#404854] border border-[#D9E2EC] hidden sm:inline font-mono">
                            {act.source}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-[#404854] text-[11px] font-mono">
                        <span>{act.ip_address || "Client IP"}</span>
                        <span>
                          {new Date(act.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Audited Legal Acceptance Records Panel */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#D9E2EC] shadow-sm space-y-4">
              <div>
                <span className="text-[#0070E0] text-[11px] font-bold tracking-[0.15em] uppercase font-mono block mb-1">
                  Compliance &amp; Governance
                </span>
                <h2 className="text-lg font-bold text-[#050505]">
                  Audited Legal Acceptance Records
                </h2>
                <p className="text-xs text-[#404854] mt-1">
                  Timestamps and policy versions formally consented to upon registration.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#050505] font-semibold">Terms &amp; Conditions</span>
                    <span className="text-[10px] font-mono text-[#0070E0] font-bold px-2 py-0.5 rounded bg-[#EAF5FF] border border-[#BCE0FD]">
                      {user?.terms_version || "v1.0"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#404854]">
                    Accepted on {user?.terms_accepted_at ? new Date(user.terms_accepted_at).toLocaleString() : "Registration"}
                  </p>
                  <a
                    href="/terms"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/terms");
                    }}
                    className="text-xs text-[#0070E0] hover:text-[#005BB5] font-semibold flex items-center gap-1 pt-1 hover:underline"
                  >
                    <span>Read Terms of Service</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#050505] font-semibold">Privacy Policy</span>
                    <span className="text-[10px] font-mono text-[#0070E0] font-bold px-2 py-0.5 rounded bg-[#EAF5FF] border border-[#BCE0FD]">
                      {user?.privacy_version || "v1.0"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#404854]">
                    Acknowledged on {user?.privacy_acknowledged_at ? new Date(user.privacy_acknowledged_at).toLocaleString() : "Registration"}
                  </p>
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/privacy-policy");
                    }}
                    className="text-xs text-[#0070E0] hover:text-[#005BB5] font-semibold flex items-center gap-1 pt-1 hover:underline"
                  >
                    <span>Read Privacy Policy</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ============================================================= */}
      {/* FOOTER: STATUTORY COMPLIANCE & LEGAL LINKS */}
      {/* ============================================================= */}
      <footer className="border-t border-[#D9E2EC] mt-16 py-8 px-6 text-xs text-[#404854] bg-[#F5F7FA]">
        <div className="max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#404854]">© {new Date().getFullYear()} WealthPass Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/terms");
              }}
              className="text-[#404854] hover:text-[#0070E0] transition-colors font-medium"
            >
              Terms of Service
            </a>
            <span className="text-[#D9E2EC]">•</span>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/privacy-policy");
              }}
              className="text-[#404854] hover:text-[#0070E0] transition-colors font-medium"
            >
              Privacy Policy
            </a>
            <span className="text-[#D9E2EC]">•</span>
            <button
              onClick={() => {
                setActiveTab("settings");
                onNavigate("/settings");
              }}
              className="text-[#404854] hover:text-[#0070E0] transition-colors cursor-pointer font-medium"
            >
              Security Settings
            </button>
          </div>
        </div>
      </footer>

      {/* ============================================================= */}
      {/* MODAL: CASE BREAKDOWN & DETAILS */}
      {/* ============================================================= */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 bg-[#001C48]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedCase(null)}
              className="absolute top-5 right-5 text-[#404854] hover:text-[#050505] p-2 rounded-full hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[#0070E0] text-[11px] font-bold tracking-[0.15em] uppercase font-mono block mb-1">
              Case Dossier
            </span>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#050505]">
                {selectedCase.deceased_name}
              </h2>
              <div className="text-right">
                <span className="text-[10px] text-[#404854] uppercase tracking-wider block font-mono font-semibold">Confirmed Capital</span>
                <span className="text-base font-bold text-[#0070E0]">
                  {selectedCase.total_assets_found > 0
                    ? `₹${Number(selectedCase.total_assets_found).toLocaleString("en-IN")}`
                    : "Pending Branch Valuation"}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#404854] mb-6 font-mono">
              <span>PAN: <strong className="text-[#050505]">{maskPan(selectedCase.deceased_pan)}</strong></span>
              <span>•</span>
              <span>Claimant: <strong className="text-[#050505]">{selectedCase.claimant_name} ({selectedCase.relation || "Legal Heir"})</strong></span>
              <span>•</span>
              <span className="text-[#0070E0] font-bold px-2 py-0.5 rounded bg-[#EAF5FF] border border-[#BCE0FD]">{selectedCase.status.replace(/_/g, " ")}</span>
            </div>

            {/* Discovered Assets List */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xs uppercase tracking-wider text-[#404854] font-bold">
                  Discovered Asset Matches ({selectedCase.assets?.length || 0})
                </h3>
                <span className="text-[11px] text-[#404854]">
                  {selectedCase.assets?.length || 0} Record(s) Logged
                </span>
              </div>

              {isDetailLoading ? (
                <div className="p-6 rounded-2xl bg-[#F5F7FA] border border-[#D9E2EC] flex items-center justify-center gap-2 text-xs text-[#404854]">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#0070E0]" />
                  <span>Loading case assets...</span>
                </div>
              ) : !selectedCase.assets || selectedCase.assets.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#F5F7FA] border border-[#D9E2EC] text-center text-xs text-[#404854] space-y-1">
                  <p className="text-[#050505] font-semibold">No confirmed asset disbursements logged yet.</p>
                  <p className="text-[#404854]">Statutory registry searches are actively in progress across official channels below.</p>
                </div>
              ) : (
                selectedCase.assets.map((asset) => (
                  <div
                    key={asset.id}
                    className="p-4 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC] space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#050505] block">
                            {asset.institution}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[10px] bg-white border border-[#D9E2EC] font-mono font-semibold text-[#0070E0]">
                            {asset.verification_status || "UNVERIFIED"}
                          </span>
                        </div>
                        <span className="text-xs text-[#404854] font-medium">{asset.situation_label}</span>
                        {asset.masked_reference && (
                          <span className="text-[11px] font-mono text-[#404854] block mt-0.5">
                            Ref: {asset.masked_reference}
                          </span>
                        )}
                      </div>
                      <div className="text-right">
                        {asset.amount > 0 && !asset.is_amount_undisclosed ? (
                          <span className="text-base font-bold text-[#050505]">
                            ₹{Number(asset.amount).toLocaleString("en-IN")}
                          </span>
                        ) : (
                          <span className="text-xs text-[#B45309] font-semibold bg-[#FEF3C7] border border-[#FDE68A] px-2 py-0.5 rounded block">
                            Valuation Pending Branch Verification
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-[#404854] leading-relaxed">
                      {asset.message}
                    </p>

                    {asset.documents_needed && asset.documents_needed.length > 0 && (
                      <div className="text-[11px] text-[#404854] pt-2 border-t border-[#D9E2EC]">
                        <strong className="text-[#050505] block mb-1">Required Documents:</strong>
                        <ul className="list-disc list-inside space-y-0.5 text-[#404854]">
                          {asset.documents_needed.map((doc, idx) => (
                            <li key={idx}>{doc}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Statutory Discovery Channels & Jobs */}
            <div className="space-y-3 mb-6 pt-4 border-t border-[#D9E2EC]">
              <div className="flex items-center justify-between">
                <h3 className="text-xs uppercase tracking-wider text-[#404854] font-bold">
                  Statutory Discovery Registries ({selectedCase.source_jobs?.length || 0})
                </h3>
                <span className="text-[10px] text-[#404854] font-mono font-semibold">
                  Official Channels
                </span>
              </div>

              {selectedCase.source_jobs && selectedCase.source_jobs.length > 0 ? (
                <div className="space-y-2.5">
                  {selectedCase.source_jobs.map((job) => (
                    <div
                      key={job.id}
                      className="p-3.5 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-[#050505]">
                            {job.provider_name || job.source_id}
                          </span>
                          <span className="text-[10px] text-[#404854] font-mono">
                            ({job.asset_category})
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#404854]">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                              job.status === "COMPLETED"
                                ? "bg-[#E8F8F0] text-[#1E7E34] border border-[#BDE8CA]"
                                : job.status === "NO_MATCHES_FOUND"
                                ? "bg-[#F5F7FA] text-[#404854] border border-[#D9E2EC]"
                                : "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]"
                            }`}
                          >
                            {job.status.replace(/_/g, " ")}
                          </span>

                          {job.external_reference_number && (
                            <span className="font-mono text-[#050505] font-semibold">
                              Ref: {job.external_reference_number}
                            </span>
                          )}

                          {job.external_portal_url && (
                            <a
                              href={job.external_portal_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#0070E0] hover:text-[#005BB5] font-semibold underline underline-offset-2"
                            >
                              Official Portal ↗
                            </a>
                          )}

                          {job.consent_url && (
                            <a
                              href={job.consent_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#0070E0] hover:text-[#005BB5] font-semibold underline underline-offset-2"
                            >
                              Approve AA Consent ↗
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {job.source_id === "SETU_AA_DISCOVERY" && (
                          <button
                            type="button"
                            onClick={() => handleCheckSetuStatus(selectedCase.id)}
                            disabled={isCheckingSetu}
                            className="px-3 py-1.5 rounded-full bg-white hover:bg-[#F5F7FA] border border-[#D9E2EC] text-[11px] font-semibold text-[#0070E0] transition-colors cursor-pointer disabled:opacity-50 shadow-sm"
                          >
                            {isCheckingSetu ? "Checking..." : "Check AA Status"}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            setRecordSourceId(job.source_id);
                            setRecordCategory(job.asset_category);
                            setIsRecordRefModalOpen(true);
                          }}
                          className="px-3 py-1.5 rounded-full bg-white hover:bg-[#F5F7FA] border border-[#D9E2EC] text-[11px] font-semibold text-[#050505] hover:text-[#0070E0] transition-colors cursor-pointer shadow-sm"
                        >
                          + Record Reference
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC] text-xs text-[#404854] text-center">
                  Statutory search jobs queued for execution.
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D9E2EC]">
              <div className="flex items-center gap-2">
                <a
                  href={`/print-forms/${selectedCase.id}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full border border-[#D9E2EC] bg-white hover:bg-[#F5F7FA] text-xs font-semibold text-[#050505] hover:text-[#0070E0] transition-colors flex items-center gap-2 shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5 text-[#0070E0]" />
                  <span>Download Pre-filled Claim Dossier</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsRecordRefModalOpen(true)}
                  className="px-4 py-2 rounded-full border border-[#D9E2EC] bg-white hover:bg-[#F5F7FA] text-xs font-semibold text-[#050505] hover:text-[#0070E0] transition-colors cursor-pointer shadow-sm"
                >
                  + Record Reference
                </button>
              </div>

              <button
                onClick={() => setSelectedCase(null)}
                className="px-6 py-2.5 rounded-full bg-[#0070E0] text-white font-semibold text-xs tracking-wider hover:bg-[#005BB5] transition-colors cursor-pointer shadow-sm"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* MODAL: RECORD OFFICIAL SEARCH REFERENCE */}
      {/* ============================================================= */}
      {isRecordRefModalOpen && selectedCase && (
        <div className="fixed inset-0 z-50 bg-[#001C48]/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => {
                setIsRecordRefModalOpen(false);
                setRecordRefError(null);
                setRecordRefSuccess(null);
              }}
              className="absolute top-5 right-5 text-[#404854] hover:text-[#050505] p-2 rounded-full hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[#0070E0] text-[11px] font-bold tracking-[0.15em] uppercase font-mono block mb-1">
              Official Registry Record
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#050505] mb-1">
              Record External Search Reference
            </h2>
            <p className="text-xs text-[#404854] mb-5 leading-relaxed">
              Record reference code from official search (e.g. RBI UDGAM, IRDAI Bima Bharosa, SEBI MITRA, IEPF, or EPFO).
            </p>

            {recordRefError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-4 font-medium">
                {recordRefError}
              </div>
            )}
            {recordRefSuccess && (
              <div className="p-3 rounded-xl bg-[#E8F8F0] border border-[#BDE8CA] text-[#1E7E34] text-xs mb-4 font-medium">
                {recordRefSuccess}
              </div>
            )}

            <form onSubmit={handleRecordReferenceSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#050505] block mb-1">Discovery Source</label>
                <select
                  value={recordSourceId}
                  onChange={(e) => {
                    const src = e.target.value;
                    setRecordSourceId(src);
                    if (src === "RBI_UDGAM") setRecordCategory("BANK_DEPOSITS");
                    else if (src === "SETU_AA_DISCOVERY") setRecordCategory("BANK_DEPOSITS");
                    else if (src === "IRDAI_BIMA_BHAROSA") setRecordCategory("INSURANCE");
                    else if (src === "SEBI_MITRA") setRecordCategory("MUTUAL_FUNDS");
                    else if (src === "IEPF") setRecordCategory("SHARES_DIVIDENDS");
                    else if (src === "EPFO_SERVICES") setRecordCategory("PENSION_EPFO");
                    else setRecordCategory("OTHER_INVESTMENTS");
                  }}
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#D9E2EC] text-xs text-[#050505] focus:outline-none focus:ring-2 focus:ring-[#0070E0]"
                >
                  <option value="RBI_UDGAM">RBI UDGAM (Unclaimed Bank Deposits)</option>
                  <option value="SETU_AA_DISCOVERY">Setu Account Aggregator Gateway</option>
                  <option value="IRDAI_BIMA_BHAROSA">IRDAI Bima Bharosa (Insurance)</option>
                  <option value="SEBI_MITRA">SEBI MITRA &amp; MF Central (Mutual Funds)</option>
                  <option value="IEPF">IEPF Authority (Shares &amp; Dividends)</option>
                  <option value="EPFO_SERVICES">EPFO Services (PF &amp; Pension)</option>
                  <option value="OTHER_INVESTMENTS">Post Office &amp; NPS</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#050505] block mb-1">Official Search Outcome</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRecordOutcome("MATCH_FOUND")}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                      recordOutcome === "MATCH_FOUND"
                        ? "bg-[#E8F8F0] border-[#BDE8CA] text-[#1E7E34]"
                        : "bg-white border-[#D9E2EC] text-[#404854] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    Match Found
                  </button>
                  <button
                    type="button"
                    onClick={() => setRecordOutcome("NO_MATCH_FOUND")}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                      recordOutcome === "NO_MATCH_FOUND"
                        ? "bg-[#F5F7FA] border-[#D9E2EC] text-[#050505]"
                        : "bg-white border-[#D9E2EC] text-[#404854] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    No Matches in Registry
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#050505] block mb-1">Holding Institution Name</label>
                <input
                  type="text"
                  placeholder="e.g. State Bank of India, HDFC Bank, LIC of India"
                  value={recordInstitution}
                  onChange={(e) => setRecordInstitution(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#D9E2EC] text-xs text-[#050505] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#0070E0]"
                />
              </div>

              {recordOutcome === "MATCH_FOUND" && (
                <div>
                  <label className="text-xs font-semibold text-[#050505] block mb-1">
                    Official Reference / Acknowledgement Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. UDGAM-1049281, SRN-294812, etc."
                    value={recordRefNo}
                    onChange={(e) => setRecordRefNo(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#D9E2EC] text-xs text-[#050505] font-mono placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#0070E0]"
                  />
                  <span className="text-[10px] text-[#404854] mt-1 block">
                    UDGAM confirms account existence without publishing private balances. Recorded with undisclosed valuation.
                  </span>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-3 border-t border-[#D9E2EC]">
                <button
                  type="button"
                  onClick={() => setIsRecordRefModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#D9E2EC] bg-white hover:bg-[#F5F7FA] text-xs font-semibold text-[#050505] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isRecordingRef}
                  className="px-5 py-2 rounded-full bg-[#0070E0] text-white font-semibold text-xs hover:bg-[#005BB5] transition-colors cursor-pointer disabled:opacity-50 shadow-sm"
                >
                  {isRecordingRef ? "Recording..." : "Save Reference"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* MODAL: CHANGE PASSWORD */}
      {/* ============================================================= */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#001C48]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setIsPasswordModalOpen(false)}
              className="absolute top-5 right-5 text-[#404854] hover:text-[#050505] p-2 rounded-full hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[#0070E0] text-[11px] font-bold tracking-[0.15em] uppercase font-mono block mb-1">
              Security Clearance
            </span>
            <h2 className="text-xl font-bold text-[#050505] mb-2">
              Update Account Password
            </h2>
            <p className="text-[#404854] text-xs mb-6">
              Changing your password will automatically invalidate all other sessions across devices.
            </p>

            {passwordError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-4 font-medium">
                {passwordError}
              </div>
            )}
            {passwordSuccess && (
              <div className="p-3 rounded-xl bg-[#E8F8F0] border border-[#BDE8CA] text-[#1E7E34] text-xs mb-4 font-medium">
                {passwordSuccess}
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#050505] block mb-1.5">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-sm text-[#050505] focus:outline-none focus:ring-2 focus:ring-[#0070E0]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#050505] block mb-1.5">
                  New Password (min 8 chars, mixed case, number, symbol)
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-sm text-[#050505] focus:outline-none focus:ring-2 focus:ring-[#0070E0]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#050505] block mb-1.5">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-sm text-[#050505] focus:outline-none focus:ring-2 focus:ring-[#0070E0]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#D9E2EC]">
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#D9E2EC] bg-white hover:bg-[#F5F7FA] text-xs font-semibold text-[#050505] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isChangingPassword}
                  className="px-6 py-2.5 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white font-semibold text-xs tracking-wider disabled:opacity-50 transition-all cursor-pointer flex items-center gap-2 shadow-sm"
                >
                  {isChangingPassword ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT PROFILE MODAL */}
      <EditProfileModal
        isOpen={isEditProfileModalOpen}
        onClose={() => setIsEditProfileModalOpen(false)}
        user={user}
        onUserUpdated={onRefreshUser}
        onNavigateToVerifyEmail={() => onNavigate("/verify-email")}
      />

      {/* FAMILY & CLAIMANT DETAILS MODAL */}
      <FamilyDetailsModal
        isOpen={isFamilyDetailsModalOpen}
        onClose={() => setIsFamilyDetailsModalOpen(false)}
        onNavigateToDiscover={() => onNavigate("/assets/discover")}
        onUserUpdated={onRefreshUser}
      />
    </div>
  );
};
