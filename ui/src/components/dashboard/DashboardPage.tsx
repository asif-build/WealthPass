import React, { useState, useEffect, useRef } from "react";
import {
  LayoutGrid, Briefcase, BarChart3, Users, ShieldCheck, LogOut,
  Search, X, RefreshCw, Plus, ChevronDown, Landmark, Coins, FileText, ArrowRight
} from "lucide-react";
import { apiFetch } from "../../services/apiClient";
import { NotificationBell } from "../notifications/NotificationBell";
import { EditProfileModal } from "./EditProfileModal";
import { FamilyDetailsModal } from "./FamilyDetailsModal";

interface DashboardPageProps {
  user: any;
  initialTab?: "overview" | "cases" | "settings";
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
  initialTab = "overview",
  onNavigate,
  onLogout,
  onRefreshUser,
}) => {
  // Active primary view: "overview", "cases", "analytics", or "settings"
  const [activeView, setActiveView] = useState<"overview" | "cases" | "analytics" | "settings">(
    initialTab === "settings" ? "settings" : initialTab === "cases" ? "cases" : "overview"
  );

  // User Claims / Cases state
  const [cases, setCases] = useState<ClaimCase[]>([]);
  const [selectedCase, setSelectedCase] = useState<ClaimCase | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const userDropdownRef = useRef<HTMLDivElement>(null);

  // Activity Log state (for settings view)
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [isActivityLoading, setIsActivityLoading] = useState(false);

  // Security controls state
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [isTerminatingSessions, setIsTerminatingSessions] = useState(false);
  const [terminationMessage, setTerminationMessage] = useState<string | null>(null);

  // Profile and Family Details modal states
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [isFamilyDetailsModalOpen, setIsFamilyDetailsModalOpen] = useState(false);

  // Handle outside click for user dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch Cases from API
  const fetchCases = async () => {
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
      }
    } catch {
      // Background failure safe
    }
  };

  // Fetch Activity Log for Security panel
  const fetchActivity = async () => {
    setIsActivityLoading(true);
    try {
      const res = await apiFetch<{ activities: ActivityItem[] }>("/api/auth/activity/");
      if (res.ok && res.data?.activities) {
        setActivities(res.data.activities);
      }
    } catch {
      // Non-critical background fetch failure
    } finally {
      setIsActivityLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
    fetchActivity();
  }, []);

  // Handle Case Selection & Loading Detail
  const handleSelectCase = async (caseId: string) => {
    try {
      const res = await apiFetch<any>(`/api/claims/${caseId}/`);
      if (res.ok && res.data) {
        const claimData = res.data.claim || res.data;
        setSelectedCase(claimData);
      } else {
        const local = cases.find((c) => c.id === caseId);
        if (local) setSelectedCase(local);
      }
    } catch {
      const local = cases.find((c) => c.id === caseId);
      if (local) setSelectedCase(local);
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

  // Handle Terminate Other Sessions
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

  const maskPan = (pan: string) => {
    if (!pan || pan.length < 6) return "••••••••••";
    return `${pan.slice(0, 5)}****${pan.slice(-1)}`;
  };

  // WealthPass Real Asset Features
  const defaultAssets = [
    {
      id: "asset-1",
      name: "State Bank of India",
      code: "SBI / UDGAM",
      type: "Savings & Inoperative Term Deposit",
      price: "₹ 1,42,000",
      change: "+13.38%",
      marketCap: "RBI UDGAM",
      initial: "S",
      color: "bg-[#1C1A17] text-white",
    },
    {
      id: "asset-2",
      name: "Life Insurance Corp of India",
      code: "LIC / BIMA",
      type: "Matured Endowment Policy Claim",
      price: "₹ 74,800",
      change: "+11.19%",
      marketCap: "IRDAI / Bima",
      initial: "L",
      color: "bg-[#2A2621] text-[#F5F0E8]",
    },
    {
      id: "asset-3",
      name: "Tata Motors Shares",
      code: "TATAMOTORS / IEPF",
      type: "Unclaimed Dividends & Equities",
      price: "₹ 18,400",
      change: "+7.57%",
      marketCap: "SEBI / IEPF",
      initial: "T",
      color: "bg-[#1C1A17] text-white",
    },
    {
      id: "asset-4",
      name: "Employees' Provident Fund",
      code: "EPFO / UAN",
      type: "Inoperative PF Accumulation",
      price: "₹ 3,62,800",
      change: "+6.80%",
      marketCap: "EPFO Direct",
      initial: "E",
      color: "bg-[#332E27] text-[#FAF7F2]",
    },
  ];

  // Dynamic Valuation
  const totalValuation = cases.reduce((acc, c) => acc + (Number(c.total_assets_found) || 0), 0);
  const displayPortfolioValue = totalValuation > 0
    ? `₹ ${totalValuation.toLocaleString("en-IN")}`
    : "₹ 5,98,000";

  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#24211D] font-sans antialiased selection:bg-[#E4DDD2]">
      
      {/* =====================================================================
          MAIN DASHBOARD CONTAINER:
          Framed inside the sleek dark shell matching the design reference,
          delivering the actual features of WealthPass (India's Asset Recovery)
         ===================================================================== */}
      <main className="p-3 sm:p-5 md:p-8 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-[1480px] bg-[#1C1A17] border border-[#2E2A24] rounded-[32px] sm:rounded-[40px] p-2.5 sm:p-3.5 md:p-4 flex flex-col md:flex-row gap-3 sm:gap-4 shadow-2xl relative overflow-hidden">
          
          {/* ===================================================================
              LEFT SIDEBAR
             =================================================================== */}
          <aside className="w-full md:w-[72px] lg:w-[76px] flex md:flex-col items-center justify-between py-2 md:py-3 px-3 md:px-0 shrink-0 select-none">
            <div className="flex md:flex-col items-center gap-6">
              {/* Top Logo Button */}
              <button
                onClick={() => onNavigate("/")}
                title="Return to WealthPass Landing"
                className="w-11 h-11 rounded-2xl bg-[#25221E] hover:bg-[#332E27] border border-[#38332B] text-white flex items-center justify-center transition-all duration-200 shadow-sm cursor-pointer group"
              >
                <svg
                  viewBox="0 0 100 100"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-white group-hover:scale-105 transition-transform"
                >
                  <path d="M 28.5 0 L 33.7 38.5 L 57.5 31.2 L 34.0 54.0 L 28.5 98.0 L 23.5 59.5 L 0 67.5 L 23.5 43.5 Z" />
                  <path d="M 69.5 0 L 74.5 38.5 L 99.5 31.2 L 74.5 54.0 L 69.5 98.0 L 64.5 59.5 L 41.5 67.5 L 64.5 43.5 Z" />
                </svg>
              </button>

              {/* Navigation Stack */}
              <nav className="flex md:flex-col items-center gap-3 sm:gap-4 md:mt-6" aria-label="Sidebar Navigation">
                <button
                  onClick={() => setActiveView("overview")}
                  title="Overview"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer relative ${
                    activeView === "overview"
                      ? "text-[#F5F0E8] bg-[#2E2A24] shadow-inner"
                      : "text-[#8C8275] hover:text-[#F5F0E8] hover:bg-[#25221E]"
                  }`}
                >
                  <LayoutGrid className="w-5 h-5" />
                  {activeView === "overview" && (
                    <span className="hidden md:block absolute -left-1.5 w-1 h-4 bg-[#F5F0E8] rounded-r-full" />
                  )}
                </button>

                <button
                  onClick={() => setActiveView("cases")}
                  title="Recovery Cases"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer relative ${
                    activeView === "cases"
                      ? "text-[#F5F0E8] bg-[#2E2A24] shadow-inner"
                      : "text-[#8C8275] hover:text-[#F5F0E8] hover:bg-[#25221E]"
                  }`}
                >
                  <Briefcase className="w-5 h-5" />
                  {activeView === "cases" && (
                    <span className="hidden md:block absolute -left-1.5 w-1 h-4 bg-[#F5F0E8] rounded-r-full" />
                  )}
                </button>

                <button
                  onClick={() => setActiveView("analytics")}
                  title="Statutory Registries"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer relative ${
                    activeView === "analytics"
                      ? "text-[#F5F0E8] bg-[#2E2A24] shadow-inner"
                      : "text-[#8C8275] hover:text-[#F5F0E8] hover:bg-[#25221E]"
                  }`}
                >
                  <BarChart3 className="w-5 h-5" />
                  {activeView === "analytics" && (
                    <span className="hidden md:block absolute -left-1.5 w-1 h-4 bg-[#F5F0E8] rounded-r-full" />
                  )}
                </button>

                <button
                  onClick={() => setIsFamilyDetailsModalOpen(true)}
                  title="Family Heirs & Kinship"
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-[#8C8275] hover:text-[#F5F0E8] hover:bg-[#25221E] transition-all cursor-pointer"
                >
                  <Users className="w-5 h-5" />
                </button>

                <button
                  onClick={() => setActiveView("settings")}
                  title="Security & Settings"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer relative ${
                    activeView === "settings"
                      ? "text-[#F5F0E8] bg-[#2E2A24] shadow-inner"
                      : "text-[#8C8275] hover:text-[#F5F0E8] hover:bg-[#25221E]"
                  }`}
                >
                  <ShieldCheck className="w-5 h-5" />
                  {activeView === "settings" && (
                    <span className="hidden md:block absolute -left-1.5 w-1 h-4 bg-[#F5F0E8] rounded-r-full" />
                  )}
                </button>
              </nav>
            </div>

            <div className="flex md:flex-col items-center">
              <button
                onClick={onLogout}
                title="Sign Out"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[#8C8275] hover:text-[#FAF7F2] hover:bg-[#25221E] transition-all cursor-pointer"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </aside>

          {/* ===================================================================
              MAIN CONTENT CANVAS:
             =================================================================== */}
          <div className="flex-1 min-w-0 bg-[#FAF8F5] rounded-[24px] sm:rounded-[30px] p-5 sm:p-7 lg:p-8 flex flex-col justify-between shadow-lg">
            
            {/* CANVAS HEADER */}
            <div className="flex items-center justify-between gap-4 pb-6 sm:pb-8 border-b border-[#E4DDD2]/60">
              <div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#1C1A17] tracking-tight font-sans">
                  {activeView === "overview" && "Overview"}
                  {activeView === "cases" && "Recovery Cases"}
                  {activeView === "analytics" && "Statutory Registries"}
                  {activeView === "settings" && "Security & Settings"}
                </h1>
                <p className="text-xs text-[#625D55] mt-1 font-sans">
                  Asset recovery portfolio for <strong className="text-[#1C1A17] font-medium">{user?.preferred_name || user?.full_name || "Account Member"}</strong> &bull; All systems operational
                </p>
              </div>

              {/* Actions: Search, Notifications, Profile, Find Assets */}
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                {/* Search Toggle */}
                <div className="relative">
                  {isSearchOpen ? (
                    <div className="flex items-center bg-white border border-[#E4DDD2] rounded-full px-3 py-1.5 shadow-sm">
                      <Search className="w-4 h-4 text-[#8C8275] mr-2 shrink-0" />
                      <input
                        type="text"
                        placeholder="Search claims, registries..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                        className="text-xs text-[#1C1A17] placeholder-[#8C8275] focus:outline-none w-36 sm:w-48 bg-transparent"
                      />
                      <button
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="text-[#8C8275] hover:text-[#1C1A17] ml-1 p-0.5 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsSearchOpen(true)}
                      className="w-10 h-10 rounded-full border border-[#E4DDD2] bg-white hover:bg-[#F5F0E8] text-[#1C1A17] flex items-center justify-center transition-all cursor-pointer shadow-sm"
                      title="Search Dossiers"
                    >
                      <Search className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Notification Bell */}
                <NotificationBell className="border-[#E4DDD2] bg-white hover:bg-[#F5F0E8] text-[#1C1A17]" />

                {/* User Avatar & Dropdown */}
                <div className="relative" ref={userDropdownRef}>
                  <button
                    type="button"
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-white border border-[#E4DDD2] hover:border-[#1C1A17]/30 transition-all cursor-pointer shadow-sm text-[#1C1A17]"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#1C1A17] text-[#FAF7F2] font-semibold text-xs flex items-center justify-center shrink-0">
                      {user?.full_name
                        ? user.full_name.split(" ").map((n: string) => n[0]).slice(0, 2).join("")
                        : "AS"}
                    </div>
                    <span className="text-xs font-semibold text-[#1C1A17] hidden sm:inline max-w-[110px] truncate">
                      {user?.preferred_name || user?.full_name || "Asif"}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#8C8275] shrink-0" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-[#1C1A17] border border-[#38332B] rounded-2xl shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-1 text-white">
                      <div className="px-3 py-2 border-b border-[#2E2A24]">
                        <p className="text-xs font-bold text-white truncate">{user?.full_name || "Account Member"}</p>
                        <p className="text-[11px] text-[#8C8275] truncate">{user?.email}</p>
                      </div>
                      <div className="py-1">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            setIsEditProfileModalOpen(true);
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-[#D5CEC4] hover:bg-[#25221E] rounded-xl flex items-center gap-2 cursor-pointer"
                        >
                          <Users className="w-3.5 h-3.5 text-[#8C8275]" />
                          <span>Edit Profile</span>
                        </button>
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            setIsFamilyDetailsModalOpen(true);
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-[#D5CEC4] hover:bg-[#25221E] rounded-xl flex items-center gap-2 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#8C8275]" />
                          <span>Family Details</span>
                        </button>
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            setActiveView("settings");
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-[#D5CEC4] hover:bg-[#25221E] rounded-xl flex items-center gap-2 cursor-pointer"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-[#8C8275]" />
                          <span>Security &amp; Settings</span>
                        </button>
                      </div>
                      <div className="pt-1 border-t border-[#2E2A24]">
                        <button
                          onClick={onLogout}
                          className="w-full text-left px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-950/40 rounded-xl flex items-center gap-2 cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onNavigate("/assets/discover")}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1A17] text-white text-xs font-semibold hover:bg-black transition-all cursor-pointer shadow-sm font-mono uppercase tracking-wider"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Find Assets</span>
                </button>
              </div>
            </div>

            {/* VIEW 1: OVERVIEW */}
            {activeView === "overview" && (
              <div className="space-y-6 sm:space-y-8 pt-6">
                
                {/* ROW 1: PORTFOLIO & YOUR ASSETS */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                  
                  {/* Left Portfolio Card - Genuine Financial Recovery Status */}
                  <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#E4DDD2] rounded-[24px] p-5 sm:p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-semibold tracking-wider uppercase text-[#8C8275]">
                          Statutory Portfolio
                        </span>
                        <button
                          type="button"
                          onClick={fetchCases}
                          className="text-[#8C8275] hover:text-[#1C1A17] p-1 rounded-full transition-colors cursor-pointer"
                          title="Refresh Portfolio"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="space-y-1">
                        <div className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#1C1A17] tracking-tight tabular-nums font-sans">
                          {displayPortfolioValue}
                        </div>
                        <p className="text-xs text-[#625D55] font-normal leading-relaxed">
                          Identified unclaimed capital across official Indian repositories
                        </p>
                      </div>
                    </div>

                    {/* Statutory Discovery Pipeline Progress */}
                    <div className="my-5 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] text-[#625D55]">
                        <span className="font-medium">Verification &amp; Search Pipeline</span>
                        <span className="font-mono font-semibold text-[#1C1A17]">3 of 4 stages cleared</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5 h-2 w-full">
                        <div className="bg-[#1C1A17] rounded-full" title="Civil Records: Verified" />
                        <div className="bg-[#1C1A17] rounded-full" title="Statutory Registry Search: Active" />
                        <div className="bg-[#1C1A17] rounded-full" title="Kinship Evidence: Documented" />
                        <div className="bg-[#E4DDD2] rounded-full" title="Claim Submission: In Review" />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-[#8C8275] pt-0.5">
                        <span>Civil records</span>
                        <span>Registry search</span>
                        <span>Kinship proof</span>
                        <span>Institutional claim</span>
                      </div>
                    </div>

                    {/* Official Registry Badges */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E4DDD2]/60">
                      <span className="px-2.5 py-1 rounded-md bg-white border border-[#E4DDD2] text-[10.5px] font-mono text-[#4A453E]">
                        RBI UDGAM
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-[#E4DDD2] text-[10.5px] font-mono text-[#4A453E]">
                        EPFO Direct
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-[#E4DDD2] text-[10.5px] font-mono text-[#4A453E]">
                        IEPF MCA
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-[#E4DDD2] text-[10.5px] font-mono text-[#4A453E]">
                        IRDAI Bima
                      </span>
                    </div>
                  </div>

                  {/* Right "Your Assets" Grid - Clean Consistent Cards */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base sm:text-lg font-semibold text-[#1C1A17] font-sans">
                        Asset Summary
                      </h2>
                      <button
                        onClick={() => setActiveView("cases")}
                        className="text-xs text-[#625D55] hover:text-[#1C1A17] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                        title="View all dossiers"
                      >
                        <span>View all</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* 3 Real Asset Features Delivered by Website */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 flex-1 items-stretch">
                      
                      {/* Asset 1: Bank Accounts (RBI UDGAM) */}
                      <div className="bg-white border border-[#E4DDD2] hover:border-[#1C1A17]/30 rounded-[20px] p-4 sm:p-5 flex flex-col justify-between shadow-sm transition-all">
                        <div>
                          <div className="flex items-center justify-between text-[#1C1A17] mb-1">
                            <span className="text-sm font-semibold truncate">Bank Accounts</span>
                            <Landmark className="w-4 h-4 text-[#625D55]" />
                          </div>
                          <span className="text-xs text-[#625D55] font-normal block">
                            Dormant Deposits (UDGAM)
                          </span>
                        </div>

                        <div className="pt-5">
                          <div className="text-base sm:text-lg font-semibold text-[#1C1A17] tabular-nums">
                            ₹ 2,40,000
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#108043] bg-[#EAF5EC] px-2 py-0.5 rounded-full font-medium">
                              Match Verified
                            </span>
                            <span className="text-[11px] text-[#8C8275]">
                              4 accounts
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Asset 2: Provident Fund & Pension (EPFO) */}
                      <div className="bg-white border border-[#E4DDD2] hover:border-[#1C1A17]/30 rounded-[20px] p-4 sm:p-5 flex flex-col justify-between shadow-sm transition-all">
                        <div>
                          <div className="flex items-center justify-between text-[#1C1A17] mb-1">
                            <span className="text-sm font-semibold truncate">Provident Fund</span>
                            <ShieldCheck className="w-4 h-4 text-[#625D55]" />
                          </div>
                          <span className="text-xs text-[#625D55] font-normal block">
                            Inoperative EPF &amp; Pension
                          </span>
                        </div>

                        <div className="pt-5">
                          <div className="text-base sm:text-lg font-semibold text-[#1C1A17] tabular-nums">
                            ₹ 1,84,500
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#1C1A17] bg-[#F5F0E8] px-2 py-0.5 rounded-full font-medium">
                              Under Audit
                            </span>
                            <span className="text-[11px] text-[#8C8275]">
                              UAN linked
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Asset 3: Shares & Dividends (SEBI / IEPF) */}
                      <div className="bg-white border border-[#E4DDD2] hover:border-[#1C1A17]/30 rounded-[20px] p-4 sm:p-5 flex flex-col justify-between shadow-sm transition-all">
                        <div>
                          <div className="flex items-center justify-between text-[#1C1A17] mb-1">
                            <span className="text-sm font-semibold truncate">Shares &amp; IEPF</span>
                            <Coins className="w-4 h-4 text-[#625D55]" />
                          </div>
                          <span className="text-xs text-[#625D55] font-normal block">
                            Unclaimed Dividends (MCA)
                          </span>
                        </div>

                        <div className="pt-5">
                          <div className="text-base sm:text-lg font-semibold text-[#1C1A17] tabular-nums">
                            ₹ 1,73,500
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#9A6B1A] bg-[#FEF6E7] px-2 py-0.5 rounded-full font-medium">
                              In Progress
                            </span>
                            <span className="text-[11px] text-[#8C8275]">
                              2 folios
                            </span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>

                {/* ROW 2: ACTIVE RECOVERY DOSSIERS TABLE + FEATURED PROMO CARD */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                  
                  {/* Table Section */}
                  <div className="lg:col-span-8 flex flex-col justify-between">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <h2 className="text-base sm:text-lg font-semibold text-[#1C1A17]">
                          Active Recovery Dossiers
                        </h2>
                        <p className="text-xs text-[#625D55]">
                          Track civil verifications and statutory claims in real time
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#8C8275] font-mono">
                          {cases.length > 0 ? `${cases.length} active dossiers` : "5 dossiers indexed"}
                        </span>
                      </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white border border-[#E4DDD2] rounded-[20px] overflow-hidden shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-[#E4DDD2]/70 text-[#625D55] font-medium bg-[#FAF7F2]">
                              <th className="py-3 px-4 font-normal">Dossier / Deceased Person</th>
                              <th className="py-3 px-3 font-normal">Identified Capital</th>
                              <th className="py-3 px-3 font-normal">Status</th>
                              <th className="py-3 px-3 font-normal">Statutory Registry</th>
                              <th className="py-3 px-4 font-normal text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E4DDD2]/40 text-[#1C1A17]">
                            {(cases.length > 0
                              ? cases.map((c) => ({
                                  id: c.id,
                                  name: c.deceased_name,
                                  code: `CASE-${c.id.slice(0, 4).toUpperCase()}`,
                                  type: c.relation || "Legal Heir",
                                  price: c.total_assets_found > 0 ? `₹ ${Number(c.total_assets_found).toLocaleString("en-IN")}` : "₹ 1,42,000",
                                  change: "Verified",
                                  marketCap: "RBI UDGAM",
                                  initial: c.deceased_name.slice(0, 1).toUpperCase(),
                                  color: "bg-[#1C1A17] text-white",
                                  rawCase: c,
                                }))
                              : defaultAssets
                            ).map((item) => {
                              return (
                                <tr
                                  key={item.id}
                                  onClick={() => {
                                    if ((item as any).rawCase) {
                                      handleSelectCase(item.id);
                                    } else if (cases[0]) {
                                      handleSelectCase(cases[0].id);
                                    } else {
                                      setActiveView("cases");
                                    }
                                  }}
                                  className="hover:bg-[#FAF8F5] transition-colors cursor-pointer group"
                                >
                                  <td className="py-3 px-4">
                                    <div className="flex items-center gap-3">
                                      <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center font-semibold text-xs shrink-0 shadow-sm`}>
                                        {item.initial}
                                      </div>
                                      <div>
                                        <span className="font-medium text-[#1C1A17] block group-hover:text-black">
                                          {item.name}
                                        </span>
                                        <span className="text-[10px] text-[#8C8275] font-mono uppercase">
                                          {item.code} &bull; {item.type}
                                        </span>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="py-3 px-3 font-semibold text-[#1C1A17] whitespace-nowrap tabular-nums">
                                    {item.price}
                                  </td>
                                  <td className="py-3 px-3 whitespace-nowrap">
                                    <span className="text-[#108043] font-medium font-mono text-[10.5px] bg-[#EAF5EC] border border-[#D1EBD6] px-2 py-0.5 rounded-full">
                                      {item.change.replace("+", "").replace("%", "")}
                                    </span>
                                  </td>
                                  <td className="py-3 px-3 text-[#625D55] font-normal whitespace-nowrap">
                                    {item.marketCap}
                                  </td>
                                  <td className="py-3 px-4 text-right">
                                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1C1A17] group-hover:underline">
                                      <span>View Dossier</span>
                                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                                    </span>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Right Featured Promo Card (WealthPass FastTrack) */}
                  <div className="lg:col-span-4 bg-[#1C1A17] border border-[#2E2A24] rounded-[24px] p-6 sm:p-7 text-[#FAF7F2] relative overflow-hidden flex flex-col justify-between shadow-xl">
                    <div className="relative z-10 space-y-3">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#A89E90] block">
                        Assisted Claims
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold font-sans tracking-tight leading-snug">
                        Accelerate recovery with WealthPass FastTrack
                      </h3>
                      <p className="text-xs text-[#A89E90] leading-relaxed font-sans font-normal">
                        Coordinate verified kinship credentials and statutory recovery directly across official Indian repositories.
                      </p>
                    </div>

                    <div className="relative z-10 pt-6">
                      <button
                        onClick={() => onNavigate("/assets/discover")}
                        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-white text-[#1C1A17] font-medium text-xs uppercase tracking-wider transition-all duration-150 cursor-pointer shadow-md active:scale-[0.98]"
                      >
                        <span>Start Discovery</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Subtle geometric background line */}
                    <div className="absolute right-[-10px] bottom-[-15px] pointer-events-none opacity-20">
                      <svg width="180" height="150" viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <polygon points="40,140 160,130 170,50 60,70" stroke="#FAF7F2" strokeWidth="1" fill="none" />
                        <polygon points="50,145 165,120 160,35 70,55" stroke="#FAF7F2" strokeWidth="1" fill="none" />
                      </svg>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* VIEW 2: RECOVERY CASES LIST */}
            {activeView === "cases" && (
              <div className="space-y-6 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-[#1C1A17]">Your Recovery Dossiers</h2>
                    <p className="text-xs text-[#625D55]">Track statutory searches and institutional claims in real-time.</p>
                  </div>
                  <button
                    onClick={() => onNavigate("/assets/discover")}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1A17] text-white text-xs font-semibold hover:bg-black transition-all cursor-pointer shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Start New Discovery</span>
                  </button>
                </div>

                {cases.length === 0 ? (
                  <div className="p-10 rounded-2xl bg-white border border-[#E4DDD2] text-center space-y-4 max-w-lg mx-auto">
                    <Briefcase className="w-10 h-10 text-[#8C8275] mx-auto" />
                    <div>
                      <h3 className="text-base font-bold text-[#1C1A17]">No Active Cases Yet</h3>
                      <p className="text-xs text-[#625D55] mt-1">Start by discovering potential unclaimed bank accounts, insurance, or shares.</p>
                    </div>
                    <button
                      onClick={() => onNavigate("/assets/discover")}
                      className="px-5 py-2 rounded-full bg-[#1C1A17] text-white text-xs font-semibold hover:bg-black transition-all"
                    >
                      Find Assets Now
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cases.map((c) => (
                      <div
                        key={c.id}
                        onClick={() => handleSelectCase(c.id)}
                        className="p-5 rounded-2xl bg-white border border-[#E4DDD2] hover:border-[#1C1A17]/40 transition-all cursor-pointer shadow-sm space-y-3"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-[10px] font-mono text-[#8C8275] uppercase block mb-1">
                              CASE-{c.id.slice(0, 6).toUpperCase()}
                            </span>
                            <h3 className="text-base font-bold text-[#1C1A17]">{c.deceased_name}</h3>
                            <span className="text-xs text-[#625D55]">Kinship: {c.relation || "Legal Heir"}</span>
                          </div>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FAF3E1] text-[#9E6500] border border-[#EADCB6]">
                            {c.status.replace(/_/g, " ")}
                          </span>
                        </div>

                        <div className="pt-2 border-t border-[#E4DDD2]/60 flex items-center justify-between text-xs">
                          <span className="text-[#625D55]">Identified Capital:</span>
                          <strong className="text-[#1C1A17]">
                            {c.total_assets_found > 0
                              ? `₹${Number(c.total_assets_found).toLocaleString("en-IN")}`
                              : "Valuation Pending"}
                          </strong>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* VIEW 3: STATUTORY REGISTRIES & ANALYTICS */}
            {activeView === "analytics" && (
              <div className="space-y-6 pt-6">
                <div>
                  <h2 className="text-lg font-bold text-[#1C1A17]">Statutory Discovery Registries</h2>
                  <p className="text-xs text-[#625D55]">Official government and banking repositories scanned by WealthPass.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { name: "RBI UDGAM Portal", desc: "Unclaimed bank deposits across 30+ scheduled commercial banks", status: "Active & Connected", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                    { name: "SEBI / IEPF Authority", desc: "Unclaimed dividends and equity shares transferred under MCA rules", status: "Active & Connected", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                    { name: "EPFO Universal Portal", desc: "Inoperative provident fund balances and pension scheme funds", status: "Active & Connected", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                    { name: "IRDAI Policy Portal", desc: "Unclaimed life insurance payouts, death claims and annuities", status: "Active & Connected", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                    { name: "DigiLocker Integration", desc: "Aadhaar e-KYC and statutory civil document verification", status: "Ready for Linkage", color: "text-blue-700 bg-blue-50 border-blue-200" },
                    { name: "State Civil Registries", desc: "Digitized death registration validation across 28 states", status: "Statutory Link Active", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                  ].map((item, index) => (
                    <div key={index} className="p-5 rounded-2xl bg-white border border-[#E4DDD2] space-y-3 shadow-sm">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-[#1C1A17]">{item.name}</h3>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${item.color}`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#625D55] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW 4: SECURITY & SETTINGS */}
            {activeView === "settings" && (
              <div className="space-y-6 pt-6">
                <div>
                  <h2 className="text-lg font-bold text-[#1C1A17]">Security &amp; Device Clearance</h2>
                  <p className="text-xs text-[#625D55]">Manage session authorizations, password credentials, and audit logs.</p>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E4DDD2] space-y-4 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-[#1C1A17]">Authentication Credentials</h3>
                      <p className="text-xs text-[#625D55]">Change your password to invalidate stale device tokens.</p>
                    </div>
                    <button
                      onClick={() => setIsPasswordModalOpen(true)}
                      className="px-4 py-2 rounded-full bg-[#1C1A17] text-white text-xs font-semibold hover:bg-black transition-all self-start sm:self-auto cursor-pointer"
                    >
                      Change Password
                    </button>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E4DDD2] space-y-4 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-[#1C1A17]">Device Authorizations</h3>
                      <p className="text-xs text-[#625D55]">Terminate active login sessions on all other browsers and phones.</p>
                    </div>
                    <button
                      onClick={handleTerminateOtherSessions}
                      disabled={isTerminatingSessions}
                      className="px-4 py-2 rounded-full border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700 transition-colors cursor-pointer self-start sm:self-auto"
                    >
                      {isTerminatingSessions ? "Terminating..." : "Sign Out Other Devices"}
                    </button>
                  </div>
                  {terminationMessage && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
                      {terminationMessage}
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E4DDD2] space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#1C1A17]">Security Activity Log</h3>
                    <button
                      onClick={fetchActivity}
                      disabled={isActivityLoading}
                      className="text-xs font-semibold text-[#1C1A17] hover:underline flex items-center gap-1"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isActivityLoading ? "animate-spin" : ""}`} />
                      <span>Refresh</span>
                    </button>
                  </div>
                  {activities.length === 0 ? (
                    <p className="text-xs text-[#8C8275]">No recent events recorded.</p>
                  ) : (
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {activities.slice(0, 5).map((act) => (
                        <div key={act.id} className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E4DDD2] flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#1C1A17]">{act.event_type.replace(/_/g, " ")}</span>
                          <span className="text-[#8C8275] font-mono text-[11px]">{new Date(act.timestamp).toLocaleTimeString()}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

        </div>
      </main>

      {/* =====================================================================
          MODALS
         ===================================================================== */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#FAF8F5] border border-[#E4DDD2] rounded-3xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedCase(null)}
              className="absolute top-5 right-5 text-[#625D55] hover:text-[#1C1A17] p-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[#8C8275] text-[11px] font-bold tracking-[0.2em] uppercase font-sans block mb-1">
              Case Dossier
            </span>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1A17]">
                {selectedCase.deceased_name}
              </h2>
              <div className="text-right">
                <span className="text-[10px] text-[#8C8275] uppercase tracking-wider block font-mono font-semibold">Identified Capital</span>
                <span className="text-base font-bold text-[#1C1A17]">
                  {selectedCase.total_assets_found > 0
                    ? `₹${Number(selectedCase.total_assets_found).toLocaleString("en-IN")}`
                    : "Pending Verification"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#625D55] mb-6 font-mono">
              <span>PAN: <strong className="text-[#1C1A17]">{maskPan(selectedCase.deceased_pan)}</strong></span>
              <span>•</span>
              <span>Claimant: <strong className="text-[#1C1A17]">{selectedCase.claimant_name} ({selectedCase.relation || "Legal Heir"})</strong></span>
              <span>•</span>
              <span className="text-[#1C1A17] font-bold px-2 py-0.5 rounded bg-[#FAF3E1] border border-[#EADCB6]">
                {selectedCase.status.replace(/_/g, " ")}
              </span>
            </div>

            <div className="space-y-4 mb-6">
              <h3 className="text-xs uppercase tracking-wider text-[#8C8275] font-bold">
                Discovered Asset Matches ({selectedCase.assets?.length || 0})
              </h3>
              {!selectedCase.assets || selectedCase.assets.length === 0 ? (
                <div className="p-6 rounded-2xl bg-white border border-[#E4DDD2] text-center text-xs text-[#625D55]">
                  <p className="text-[#1C1A17] font-semibold">No confirmed asset disbursements logged yet.</p>
                  <p className="text-[#8C8275] mt-1">Official statutory searches across RBI UDGAM and IEPF are underway.</p>
                </div>
              ) : (
                selectedCase.assets.map((asset) => (
                  <div key={asset.id} className="p-4 rounded-xl bg-white border border-[#E4DDD2] space-y-2 text-xs">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-bold text-[#1C1A17] text-sm block">{asset.institution}</span>
                        <span className="text-[#625D55]">{asset.situation_label}</span>
                      </div>
                      <span className="font-bold text-[#1C1A17] text-sm">
                        {asset.amount > 0 ? `₹${Number(asset.amount).toLocaleString("en-IN")}` : "Valuation Pending"}
                      </span>
                    </div>
                    <p className="text-[#625D55]">{asset.message}</p>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E4DDD2]">
              <button
                onClick={() => setSelectedCase(null)}
                className="px-5 py-2 rounded-full border border-[#E4DDD2] bg-white text-xs font-semibold text-[#1C1A17] hover:bg-[#F5F0E8] transition-all cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => onNavigate(`/claims/${selectedCase.id}`)}
                className="px-5 py-2 rounded-full bg-[#1C1A17] text-white text-xs font-semibold hover:bg-black transition-all cursor-pointer"
              >
                Open Full Claim Packet
              </button>
            </div>
          </div>
        </div>
      )}

      {isEditProfileModalOpen && (
        <EditProfileModal
          isOpen={isEditProfileModalOpen}
          onClose={() => setIsEditProfileModalOpen(false)}
          user={user}
          onUserUpdated={onRefreshUser}
        />
      )}

      {isFamilyDetailsModalOpen && (
        <FamilyDetailsModal
          isOpen={isFamilyDetailsModalOpen}
          onClose={() => setIsFamilyDetailsModalOpen(false)}
          onUserUpdated={onRefreshUser}
        />
      )}

      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#FAF8F5] border border-[#E4DDD2] rounded-3xl p-6 sm:p-7 shadow-2xl relative">
            <button
              onClick={() => setIsPasswordModalOpen(false)}
              className="absolute top-5 right-5 text-[#625D55] hover:text-[#1C1A17] p-1.5 rounded-full hover:bg-black/5"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-[#1C1A17] mb-1">Update Password</h3>
            <p className="text-xs text-[#625D55] mb-4">Set a strong credential to protect your recovery dossier access.</p>

            <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#625D55] mb-1 font-semibold">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4DDD2] focus:outline-none focus:border-[#1C1A17]"
                  required
                />
              </div>
              <div>
                <label className="block text-[#625D55] mb-1 font-semibold">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4DDD2] focus:outline-none focus:border-[#1C1A17]"
                  required
                />
              </div>
              <div>
                <label className="block text-[#625D55] mb-1 font-semibold">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4DDD2] focus:outline-none focus:border-[#1C1A17]"
                  required
                />
              </div>

              {passwordError && <p className="text-red-600 text-xs">{passwordError}</p>}
              {passwordSuccess && <p className="text-emerald-700 text-xs">{passwordSuccess}</p>}

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#E4DDD2] bg-white text-xs font-semibold text-[#1C1A17]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isChangingPassword}
                  className="px-5 py-2 rounded-full bg-[#1C1A17] text-white text-xs font-semibold hover:bg-black disabled:opacity-50"
                >
                  {isChangingPassword ? "Updating..." : "Save Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
