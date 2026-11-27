import { CategoryDetailPage } from "./components/categories/CategoryDetailPage";
import { CATEGORIES_DATA } from "./components/categories/categoryData";
import { useState, useEffect } from "react";
import { FintechNavbar } from "./components/fintech/FintechNavbar";
import { FintechHero } from "./components/fintech/FintechHero";
import { EditorialStepsSection } from "./components/fintech/EditorialStepsSection";
import { FintechComparisonSection } from "./components/fintech/FintechComparisonSection";
import { FintechExploreGrid } from "./components/fintech/FintechExploreGrid";
import { FintechTimelineJourney } from "./components/fintech/FintechTimelineJourney";
import { FintechFAQSection } from "./components/fintech/FintechFAQSection";
import { FintechFinalCTA } from "./components/fintech/FintechFinalCTA";
import { FintechFooter } from "./components/fintech/FintechFooter";
import { HowItWorksNavbar } from "./components/how-it-works/HowItWorksNavbar";
import { VerifyMatchPage } from "./components/how-it-works/VerifyMatchPage";
import { ClaimPreparationPage } from "./components/how-it-works/ClaimPreparationPage";
import { InstantLiquidityPage } from "./components/how-it-works/InstantLiquidityPage";
import { VerifyPage } from "./components/verification/VerifyPage";
import { RelationshipVerification } from "./components/verification/RelationshipVerification";
import { SourcesPage } from "./components/sources/SourcesPage";
import { ClaimPreparationView } from "./components/claim/ClaimPreparationView";
import { LoginPage } from "./components/auth/LoginPage";
import { RegisterPage } from "./components/auth/RegisterPage";
import { VerifyEmailPage } from "./components/auth/VerifyEmailPage";
import { ForgotPasswordPage } from "./components/auth/ForgotPasswordPage";
import { ResetPasswordPage } from "./components/auth/ResetPasswordPage";
import { TermsPage } from "./components/legal/TermsPage";
import { PrivacyPolicyPage } from "./components/legal/PrivacyPolicyPage";
import { DashboardPage } from "./components/dashboard/DashboardPage";
import { AssetDiscoveryWorkflowPage } from "./components/discovery/AssetDiscoveryWorkflowPage";
import { NotFoundPage } from "./components/NotFoundPage";
import { apiFetch } from "./services/apiClient";
import type { VerificationResult } from "./services/IdentityVerificationProvider";
import type { DiscoveredAssetItem } from "./services/AssetDiscoveryEngine";
import { NotificationProvider, useNotifications } from "./components/notifications/NotificationContext";
import { DynamicIslandNotification } from "./components/notifications/DynamicIslandNotification";
import { NotificationCenter } from "./components/notifications/NotificationCenter";
import { EnergyDashboardPage } from "./components/energy/EnergyDashboardPage";
import { SmoothScroll, smoothScrollTo } from "./components/motion/SmoothScroll";

const VALID_PATHS = [
  "/how-it-works/verify-match",
  "/how-it-works/claim-preparation",
  "/how-it-works/instant-liquidity",
  "/how-it-works",
  "/verify",
  "/relationship",
  "/discover-assets",
  "/sources",
  "/energy",
  "/document-intelligence",
  "/claim",
  "/register",
  "/login",
  "/verify-email",
  "/forgot-password",
  "/reset-password",
  "/terms",
  "/privacy-policy",
  "/bank-account-search",
  "/what-we-find/bank-accounts",
  "/what-we-find/life-insurance",
  "/what-we-find/credit-cards-debts",
  "/what-we-find/retirement-accounts",
  "/what-we-find/investment-accounts",
  "/what-we-find/real-estate",
  "/what-we-find/unclaimed-property",
  "/what-we-find/vehicles",
  "/what-we-find/business-ownership",
  "/dashboard",
  "/settings",
  "/assets/discover",
  "/404"
];

function NotificationOverlay({ onNavigate }: { onNavigate: (route: string) => void }) {
  const { activeToast, dismissToast } = useNotifications();
  return (
    <>
      <DynamicIslandNotification
        notification={activeToast}
        onDismiss={dismissToast}
        onNavigate={onNavigate}
      />
      <NotificationCenter onNavigate={onNavigate} />
    </>
  );
}

function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const p = window.location.pathname.replace(/\/$/, "");
      if (VALID_PATHS.includes(p) || p.startsWith("/what-we-find/")) {
        return p === "/how-it-works" ? "/how-it-works/verify-match" : p;
      }
      if (p !== "" && p !== "/") {
        return "/404";
      }
    }
    return "/";
  });

  const [verificationResult, setVerificationResult] = useState<VerificationResult>({
    success: true,
    reference: "WP-VRF-82A91",
    maskedIdentifier: "XXXX XXXX 4821",
    status: "VERIFIED",
    provider: "DEMO_PROVIDER (Sandbox Mode)",
    isDemo: true,
    verifiedAt: new Date().toISOString(),
    dataProtectionGuarantees: [
      "Full Aadhaar not retained",
      "Aadhaar document not retained",
      "OTP not retained",
      "Biometric data not retained",
      "Verification event recorded"
    ]
  });

  const [relationshipData, setRelationshipData] = useState({
    relationship: "Parent",
    claimantName: "Rohan Mehta",
    deceasedName: "Arun Mehta",
    consentGranted: true
  });

  const [selectedAsset, setSelectedAsset] = useState<DiscoveredAssetItem | null>(null);

  // Authentication & session management state
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const fetchCurrentUser = async () => {
    try {
      const res = await fetch("/api/auth/me/", {
        headers: { Accept: "application/json" },
        cache: "no-store",
        credentials: "same-origin"
      });
      const data = await res.json();
      if (data.isAuthenticated && data.user) {
        setCurrentUser(data.user);
      } else {
        setCurrentUser(null);
      }
    } catch {
      setCurrentUser(null);
    } finally {
      setIsAuthLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();

    // Listen to cross-tab logout events
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "wealthpass_logout_event") {
        setCurrentUser(null);
        if (window.location.pathname.startsWith("/dashboard")) {
          window.location.href = "/login";
        }
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = async () => {
    try {
      await apiFetch("/api/auth/logout/", {
        method: "POST"
      });
    } catch (err) {
      console.error("Logout network error:", err);
    } finally {
      // 1. Clear in-memory user state
      setCurrentUser(null);

      // 2. Clear client-side storage & notify other tabs
      try {
        localStorage.removeItem("wealthpass_user");
        sessionStorage.clear();
        localStorage.setItem("wealthpass_logout_event", Date.now().toString());
      } catch {
        // Storage might be restricted
      }

      // 3. Clear sensitive state caches
      setSelectedAsset(null);

      // 4. Force full page redirection to /login to purge any residual React memory
      window.location.href = "/login";
    }
  };

  // Sync with browser Back and Forward history navigation
  useEffect(() => {
    const handlePopState = () => {
      const p = window.location.pathname.replace(/\/$/, "");
      if (VALID_PATHS.includes(p) || p.startsWith("/what-we-find/")) {
        setCurrentPath(p === "/how-it-works" ? "/how-it-works/verify-match" : p);
      } else {
        setCurrentPath("/");
      }
      // Re-verify session on navigation
      fetchCurrentUser();
      smoothScrollTo(0, { immediate: true });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleNavigate = (path: string) => {
    const normalized = path.replace(/\/$/, "");
    if (normalized === "" || normalized === "/") {
      window.history.pushState({}, "", "/");
      setCurrentPath("/");
      smoothScrollTo(0, { immediate: true });
      setTimeout(() => {
        const el = document.getElementById("features");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      window.history.pushState({}, "", normalized);
      setCurrentPath(normalized);
      smoothScrollTo(0, { immediate: true });
    }
  };

  // Reusable footer shared between homepage and How-It-Works views
  const renderFooter = () => (
    <FintechFooter onNavigate={handleNavigate} />
  );

  const renderScreen = () => {
    // ROUTE 1: CARD 01 - VERIFY & MATCH
    if (currentPath === "/how-it-works/verify-match") {
    return (
      <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen selection:bg-[#E4DDD2] selection:text-[#24211D]">
        <HowItWorksNavbar currentPath={currentPath} onNavigate={handleNavigate} />
        <main>
          <VerifyMatchPage onNavigate={handleNavigate} />
        </main>
        {renderFooter()}
      </div>
    );
  }

  // ROUTE 2: CARD 02 - CLAIM PREPARATION
  if (currentPath === "/how-it-works/claim-preparation") {
    return (
      <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen selection:bg-[#E4DDD2] selection:text-[#24211D]">
        <HowItWorksNavbar currentPath={currentPath} onNavigate={handleNavigate} />
        <main>
          <ClaimPreparationPage onNavigate={handleNavigate} />
        </main>
        {renderFooter()}
      </div>
    );
  }

  // ROUTE 3: CARD 03 - INSTANT LIQUIDITY
  if (currentPath === "/how-it-works/instant-liquidity") {
    return (
      <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen selection:bg-[#E4DDD2] selection:text-[#24211D]">
        <HowItWorksNavbar currentPath={currentPath} onNavigate={handleNavigate} />
        <main>
          <InstantLiquidityPage onNavigate={handleNavigate} />
        </main>
        {renderFooter()}
      </div>
    );
  }

  // ROUTE 4: PRIVACY-PRESERVING IDENTITY VERIFICATION (/verify)
  if (currentPath === "/verify") {
    return (
      <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen selection:bg-[#E4DDD2] selection:text-[#24211D]">
        <VerifyPage
          onVerificationComplete={(res) => {
            setVerificationResult(res);
            handleNavigate("/relationship");
          }}
          onNavigateHome={() => handleNavigate("/")}
        />
        {renderFooter()}
      </div>
    );
  }

  // ROUTE 5: CLAIMANT RELATIONSHIP & EVIDENCE (/relationship)
  if (currentPath === "/relationship") {
    return (
      <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen selection:bg-[#E4DDD2] selection:text-[#24211D]">
        <RelationshipVerification
          verificationResult={verificationResult}
          onProceedToDiscovery={(relData) => {
            setRelationshipData(relData);
            handleNavigate("/claim");
          }}
          onBack={() => handleNavigate("/verify")}
        />
        {renderFooter()}
      </div>
    );
  }

  // ROUTE 6: SOURCE TRANSPARENCY REGISTRY (/sources)
  if (currentPath === "/sources") {
    return (
      <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen selection:bg-[#E4DDD2] selection:text-[#24211D]">
        <SourcesPage
          onNavigateHome={() => handleNavigate("/")}
          onNavigateVerify={() => handleNavigate("/verify")}
        />
        {renderFooter()}
      </div>
    );
  }

  // ROUTE: GREEN AI DOCUMENT INTELLIGENCE & ENERGY TELEMETRY (/energy)
  if (currentPath === "/energy" || currentPath === "/document-intelligence") {
    return (
      <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen selection:bg-[#E4DDD2] selection:text-[#24211D]">
        <EnergyDashboardPage onNavigateHome={() => handleNavigate("/")} />
        {renderFooter()}
      </div>
    );
  }

  // ROUTE 7: CLAIM PREPARATION DOSSIER (/claim, /discover-assets)
  if (currentPath === "/claim" || currentPath === "/discover-assets") {
    return (
      <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen selection:bg-[#E4DDD2] selection:text-[#24211D]">
        <ClaimPreparationView
          selectedAsset={selectedAsset}
          verificationResult={verificationResult}
          relationshipData={relationshipData}
          onNavigateDiscovery={() => handleNavigate("/verify")}
          onNavigateHome={() => handleNavigate("/")}
        />
        {renderFooter()}
      </div>
    );
  }

  // ROUTE: REGISTER (/register)
  if (currentPath === "/register") {
    if (currentUser) {
      handleNavigate("/dashboard");
      return null;
    }
    return (
      <RegisterPage
        onNavigate={handleNavigate}
      />
    );
  }

  // ROUTE: LOGIN (/login)
  if (currentPath === "/login") {
    if (currentUser) {
      handleNavigate("/dashboard");
      return null;
    }
    return (
      <LoginPage
        onNavigate={handleNavigate}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
        }}
      />
    );
  }

  // ROUTE: EMAIL VERIFICATION (/verify-email)
  if (currentPath === "/verify-email") {
    return <VerifyEmailPage onNavigate={handleNavigate} />;
  }

  // ROUTE: FORGOT PASSWORD (/forgot-password)
  if (currentPath === "/forgot-password") {
    return <ForgotPasswordPage onNavigate={handleNavigate} />;
  }

  // ROUTE: RESET PASSWORD (/reset-password)
  if (currentPath === "/reset-password") {
    return <ResetPasswordPage onNavigate={handleNavigate} />;
  }

  // ROUTE: TERMS & CONDITIONS (/terms)
  if (currentPath === "/terms") {
    return <TermsPage onNavigate={handleNavigate} />;
  }

  // ROUTE: PRIVACY POLICY (/privacy-policy)
  if (currentPath === "/privacy-policy") {
    return <PrivacyPolicyPage onNavigate={handleNavigate} />;
  }

  // ROUTE: BANK ACCOUNT SEARCH (INDIA) (/bank-account-search)
  if (currentPath === "/bank-account-search") {
    return (
      <div className="bg-[#FAF7F2] text-[#24211D] min-h-screen font-sans selection:bg-[#E4DDD2] selection:text-[#24211D]">
        <FintechNavbar
          currentPath={currentPath}
          onNavigate={handleNavigate}
          currentUser={currentUser}
        />
        <main>
          <FintechFAQSection />
          <FintechFinalCTA onNavigate={handleNavigate} />
        </main>
        <FintechFooter onNavigate={handleNavigate} />
      </div>
    );
  }

    // ROUTE: WHAT WE FIND - DEDICATED CATEGORY PAGES (/what-we-find/:slug)
  if (currentPath.startsWith("/what-we-find/")) {
    const slug = currentPath.replace("/what-we-find/", "").replace(/\/$/, "");
    const categoryInfo = CATEGORIES_DATA[slug];
    if (categoryInfo) {
      return (
        <CategoryDetailPage
          category={categoryInfo}
          onNavigate={handleNavigate}
          currentUser={currentUser}
        />
      );
    }
    return <NotFoundPage onNavigate={handleNavigate} />;
  }

  // ROUTE: AUTHENTICATED DASHBOARD & SETTINGS (/dashboard, /settings)
  if (currentPath === "/dashboard" || currentPath === "/settings") {
    if (isAuthLoading) {
      return (
        <div className="min-h-screen bg-[#F5F0E8] text-[#24211D] flex items-center justify-center selection:bg-[#E4DDD2]">
          <div className="flex flex-col items-center gap-3">
            <div className="w-6 h-6 border-2 border-[#1C1A17] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-mono text-[#6D685F] uppercase tracking-wider">Verifying session...</span>
          </div>
        </div>
      );
    }

    if (!currentUser) {
      return (
        <LoginPage
          onNavigate={handleNavigate}
          onLoginSuccess={(user) => {
            setCurrentUser(user);
          }}
          nextUrl="/dashboard"
        />
      );
    }

    return (
      <DashboardPage
        user={currentUser}
        initialTab={currentPath === "/settings" ? "settings" : "cases"}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        onRefreshUser={fetchCurrentUser}
      />
    );
  }

  // ROUTE: DEDICATED ASSET DISCOVERY WORKFLOW (/assets/discover)
  if (currentPath === "/assets/discover") {
    if (isAuthLoading) {
      return (
        <div className="min-h-screen bg-[#F5F0E8] text-[#24211D] flex items-center justify-center selection:bg-[#E4DDD2]">
          <div className="flex flex-col items-center gap-3">
            <div className="w-6 h-6 border-2 border-[#1C1A17] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-mono text-[#6D685F] uppercase tracking-wider">Verifying session...</span>
          </div>
        </div>
      );
    }

    if (!currentUser) {
      return (
        <LoginPage
          onNavigate={handleNavigate}
          onLoginSuccess={(user) => {
            setCurrentUser(user);
          }}
          nextUrl="/assets/discover"
        />
      );
    }

    return (
      <AssetDiscoveryWorkflowPage
        user={currentUser}
        onNavigate={handleNavigate}
      />
    );
  }

  // ROUTE: 404 NOT FOUND (/404 or unmapped path)
  if (currentPath === "/404") {
    return <NotFoundPage onNavigate={handleNavigate} />;
  }

  // DEFAULT ROUTE: HOMEPAGE (Premium Emotional Editorial Fintech Experience)
  return (
    <div className="bg-[#F5F0E8] text-[#24211D] min-h-screen font-sans selection:bg-[#E4DDD2] selection:text-[#24211D]">
      {/* 1. Clean Understated Navbar */}
      <FintechNavbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        currentUser={currentUser}
      />

      <main>
        {/* 2. Emotional Editorial Hero Section */}
        <FintechHero
          onNavigate={handleNavigate}
        />

        {/* 2b. Minimal Feature Section: Every step, a little clearer */}
        <EditorialStepsSection onNavigate={handleNavigate} />

        {/* 2c. Premium Editorial Comparison: There's a clearer way */}
        <FintechComparisonSection onNavigate={handleNavigate} />

        {/* 2d. Asset Exploration Grid: What We Help You Explore */}
        <FintechExploreGrid onNavigate={handleNavigate} />


        {/* 2e. 5-Step Timeline Journey: A Clearer Path Forward */}
        <FintechTimelineJourney onNavigate={handleNavigate} />

        {/* 2f. Thoughtful Editorial FAQ Section (5 Main Questions) */}
        <FintechFAQSection />

        {/* 3. Editorial Pre-Footer Call to Action Card: Take care of what they left behind */}
        <FintechFinalCTA onNavigate={handleNavigate} />
      </main>

      {/* 10. Comprehensive Footer */}
      <FintechFooter onNavigate={handleNavigate} />
    </div>
  );
  };

  return (
    <NotificationProvider user={currentUser}>
      <SmoothScroll currentPath={currentPath}>
      <NotificationOverlay onNavigate={handleNavigate} />
      {renderScreen()}
      </SmoothScroll>
    </NotificationProvider>
  );
}

export default App;
