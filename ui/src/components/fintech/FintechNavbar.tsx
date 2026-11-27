import React, { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

interface FintechNavbarProps {
  currentPath?: string;
  onNavigate: (route: string) => void;
  currentUser?: any;
}

const CATEGORIES = [
  "Bank Accounts",
  "Life Insurance",
  "Credit Cards & Debts",
  "Retirement Accounts",
  "Investment Accounts",
  "Real Estate",
  "Unclaimed Property",
  "Vehicles",
  "Business Ownership",
];

const CATEGORY_SLUG_MAP: Record<string, string> = {
  "Bank Accounts": "/what-we-find/bank-accounts",
  "Life Insurance": "/what-we-find/life-insurance",
  "Credit Cards & Debts": "/what-we-find/credit-cards-debts",
  "Retirement Accounts": "/what-we-find/retirement-accounts",
  "Investment Accounts": "/what-we-find/investment-accounts",
  "Real Estate": "/what-we-find/real-estate",
  "Unclaimed Property": "/what-we-find/unclaimed-property",
  "Vehicles": "/what-we-find/vehicles",
  "Business Ownership": "/what-we-find/business-ownership",
};

/**
 * WealthPass Header Navbar
 *
 * Exact specifications:
 * - Left: Official Twin-Star Emblem Logo + "WealthPass"
 * - Menu: WHAT WE FIND, HOW IT WORKS, PRICING
 * - Buttons: LOGIN + BEGIN YOUR SEARCH
 * - Color Theme: Matches the dark footer aesthetic (#1C1A17 / #2E2A24 / #EDE7DF)
 */
export const FintechNavbar: React.FC<FintechNavbarProps> = ({
  onNavigate,
  currentUser,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [mobileAccordionOpen, setMobileAccordionOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 180);
  };

  const toggleDropdown = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsDropdownOpen((prev) => !prev);
  };

  const handleWhatWeFindClick = () => {
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    if (window.location.pathname !== "/" && window.location.pathname !== "") {
      onNavigate("/");
      setTimeout(() => {
        const el = document.getElementById("what-we-explore") || document.getElementById("how-it-works");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById("what-we-explore") || document.getElementById("how-it-works");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleHowItWorksClick = () => {
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    if (window.location.pathname !== "/" && window.location.pathname !== "") {
      onNavigate("/");
      setTimeout(() => {
        const el = document.getElementById("how-it-works") || document.getElementById("comparison");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById("how-it-works") || document.getElementById("comparison");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePricingClick = () => {
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    if (window.location.pathname !== "/" && window.location.pathname !== "") {
      onNavigate("/");
      setTimeout(() => {
        const el = document.getElementById("comparison") || document.getElementById("faq");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById("comparison") || document.getElementById("faq");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLoginClick = () => {
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(currentUser ? "/dashboard" : "/login");
  };

  const handleBeginSearchClick = () => {
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(currentUser ? "/assets/discover" : "/assets/discover");
  };

  const handleCategoryClick = (cat: string) => {
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    const target = CATEGORY_SLUG_MAP[cat];
    if (target) {
      onNavigate(target);
    } else {
      onNavigate("/");
    }
  };

  return (
    <header
      className="sticky top-0 left-0 right-0 z-50 bg-[#1C1A17] border-b border-[#2E2A24] text-[#EDE7DF] py-4 transition-all shadow-md"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        
        {/* ==================================================
            LEFT SECTION: Official Twin Starburst Logo + WealthPass
           ================================================== */}
        <div className="flex items-center">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="group flex items-center gap-3 focus:outline-none select-none transition-opacity hover:opacity-85"
            aria-label="WealthPass Home"
          >
            {/* Official Twin Four-Point Starburst Vector Logo */}
            <div className="w-8 h-8 flex items-center justify-center shrink-0 text-white group-hover:scale-105 transition-transform">
              <svg
                viewBox="0 0 100 100"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full block text-white"
                aria-hidden="true"
              >
                {/* Left Star */}
                <path
                  d="M 28.5 0 L 33.7 38.5 L 57.5 31.2 L 34.0 54.0 L 28.5 98.0 L 23.5 59.5 L 0 67.5 L 23.5 43.5 Z"
                />
                {/* Right Star */}
                <path
                  d="M 69.5 0 L 74.5 38.5 L 99.5 31.2 L 74.5 54.0 L 69.5 98.0 L 64.5 59.5 L 41.5 67.5 L 64.5 43.5 Z"
                />
              </svg>
            </div>

            {/* Wordmark */}
            <span className="text-[19px] sm:text-[20px] font-sans font-medium text-white tracking-tight">
              WealthPass
            </span>
          </a>
        </div>

        {/* ==================================================
            RIGHT SECTION: Floating Pill Capsule Navbar (Footer Aesthetic)
            - WHAT WE FIND (with category dropdown)
            - HOW IT WORKS
            - PRICING
            - [ LOGIN ] button
            - [ BEGIN YOUR SEARCH ] solid button
           ================================================== */}
        <div className="hidden md:flex items-center">
          <nav
            className="flex items-center bg-[#25221E] hover:bg-[#2A2621] border border-[#38332B] rounded-2xl p-1.5 pl-6 lg:pl-7 gap-5 lg:gap-7 shadow-[0_4px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all"
            aria-label="Main Navigation"
          >
            {/* 1. WHAT WE FIND (with dropdown) */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                id="what-we-find-trigger"
                aria-haspopup="true"
                aria-expanded={isDropdownOpen}
                onClick={() => {
                  toggleDropdown();
                  handleWhatWeFindClick();
                }}
                className="text-[11px] lg:text-[12px] font-mono font-medium tracking-[0.16em] uppercase text-[#D5CEC4] hover:text-white transition-colors cursor-pointer py-1 focus:outline-none flex items-center gap-1.5"
              >
                <span>WHAT WE FIND</span>
                <span className="text-[9px] opacity-60">▼</span>
              </button>

              {/* Dropdown Menu for Categories */}
              <div
                id="what-we-find-dropdown-menu"
                role="menu"
                aria-labelledby="what-we-find-trigger"
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 transition-all duration-200 ease-out ${
                  isDropdownOpen
                    ? "opacity-100 translate-y-0 visible pointer-events-auto"
                    : "opacity-0 translate-y-2 invisible pointer-events-none"
                }`}
              >
                <div className="w-[360px] bg-[#1C1A17] rounded-2xl border border-[#38332B] shadow-[0_16px_40px_rgba(0,0,0,0.4)] p-4">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8275] font-bold block mb-2 px-3">
                    Supported Asset Categories
                  </span>
                  <div className="grid grid-cols-2 gap-1">
                    {CATEGORIES.map((cat) => (
                      <a
                        key={cat}
                        href={CATEGORY_SLUG_MAP[cat] || "/"}
                        role="menuitem"
                        onClick={(e) => {
                          e.preventDefault();
                          handleCategoryClick(cat);
                        }}
                        className="text-left px-3 py-2 rounded-xl text-[13px] font-medium text-[#D5CEC4] hover:text-white hover:bg-[#25221E] transition-colors block select-none focus:outline-none"
                      >
                        {cat}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 2. HOW IT WORKS */}
            <button
              type="button"
              onClick={handleHowItWorksClick}
              className="text-[11px] lg:text-[12px] font-mono font-medium tracking-[0.16em] uppercase text-[#D5CEC4] hover:text-white transition-colors cursor-pointer py-1 focus:outline-none"
            >
              HOW IT WORKS
            </button>

            {/* 3. PRICING */}
            <button
              type="button"
              onClick={handlePricingClick}
              className="text-[11px] lg:text-[12px] font-mono font-medium tracking-[0.16em] uppercase text-[#D5CEC4] hover:text-white transition-colors cursor-pointer py-1 focus:outline-none"
            >
              PRICING
            </button>

            {/* 4. LOGIN Button */}
            <button
              type="button"
              onClick={handleLoginClick}
              className="text-[11px] lg:text-[12px] font-mono font-medium tracking-[0.14em] uppercase text-[#D5CEC4] hover:text-white hover:bg-[#38332B]/60 border border-[#38332B] hover:border-[#D5CEC4]/40 px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer active:scale-[0.98] focus:outline-none"
            >
              {currentUser ? "DASHBOARD" : "LOGIN"}
            </button>

            {/* 5. BEGIN YOUR SEARCH Solid Button */}
            <button
              type="button"
              onClick={handleBeginSearchClick}
              className="bg-[#FAF7F2] hover:bg-white text-[#1C1A17] text-[11px] lg:text-[12px] font-mono font-bold tracking-[0.14em] uppercase px-5 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#FAF7F2]/30"
            >
              BEGIN YOUR SEARCH
            </button>
          </nav>
        </div>

        {/* ==================================================
            MOBILE VIEW: Compact CTA & Menu Button
           ================================================== */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={handleLoginClick}
            className="text-white text-[10px] font-mono font-medium tracking-[0.14em] uppercase px-3 py-1.5 rounded-lg border border-[#38332B]"
          >
            {currentUser ? "DASHBOARD" : "LOGIN"}
          </button>

          <button
            type="button"
            onClick={handleBeginSearchClick}
            className="bg-[#FAF7F2] text-[#1C1A17] text-[10px] font-mono font-bold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-lg"
          >
            SEARCH
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="p-2 text-white bg-[#25221E] rounded-lg border border-[#38332B] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ==================================================
          MOBILE NAVIGATION PANEL
         ================================================== */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1C1A17] border-t border-[#2E2A24] px-6 pt-5 pb-8 shadow-2xl animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-2.5">
            {/* Mobile What We Find Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileAccordionOpen(!mobileAccordionOpen)}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-xs font-mono font-medium tracking-[0.16em] uppercase text-[#D5CEC4] hover:bg-[#25221E] transition-colors"
              >
                <span>WHAT WE FIND</span>
                <span className="text-xs">{mobileAccordionOpen ? "▲" : "▼"}</span>
              </button>

              {mobileAccordionOpen && (
                <div className="pl-4 pr-2 py-2 space-y-1 bg-[#25221E]/60 rounded-xl mt-1 border border-[#38332B]">
                  {CATEGORIES.map((cat) => (
                    <a
                      key={cat}
                      href={CATEGORY_SLUG_MAP[cat] || "/"}
                      onClick={(e) => {
                        e.preventDefault();
                        handleCategoryClick(cat);
                      }}
                      className="text-left py-2 px-3 rounded-lg text-[13px] font-medium text-[#D5CEC4] hover:text-white hover:bg-[#25221E] transition-colors block"
                    >
                      {cat}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* HOW IT WORKS */}
            <button
              type="button"
              onClick={handleHowItWorksClick}
              className="text-left py-2.5 px-3 rounded-xl text-xs font-mono font-medium tracking-[0.16em] uppercase text-[#D5CEC4] hover:bg-[#25221E] transition-colors"
            >
              HOW IT WORKS
            </button>

            {/* PRICING */}
            <button
              type="button"
              onClick={handlePricingClick}
              className="text-left py-2.5 px-3 rounded-xl text-xs font-mono font-medium tracking-[0.16em] uppercase text-[#D5CEC4] hover:bg-[#25221E] transition-colors"
            >
              PRICING
            </button>

            {/* LOGIN */}
            <button
              type="button"
              onClick={handleLoginClick}
              className="text-left py-2.5 px-3 rounded-xl text-xs font-mono font-medium tracking-[0.16em] uppercase text-[#D5CEC4] hover:bg-[#25221E] transition-colors"
            >
              {currentUser ? "DASHBOARD" : "LOGIN"}
            </button>

            {/* BEGIN YOUR SEARCH */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleBeginSearchClick}
                className="w-full text-center py-3 rounded-xl bg-[#FAF7F2] text-[#1C1A17] text-xs font-mono font-bold tracking-[0.14em] uppercase transition-all shadow-sm"
              >
                BEGIN YOUR SEARCH
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
