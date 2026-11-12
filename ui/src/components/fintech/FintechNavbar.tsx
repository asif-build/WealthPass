import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { WealthPassLogo } from "../brand/WealthPassLogo";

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

export const FintechNavbar: React.FC<FintechNavbarProps> = ({
  onNavigate,
  currentUser,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [mobileAccordionOpen, setMobileAccordionOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Scroll detection for subtle border styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard and outside-click handlers for dropdown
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

  // Smooth hover with grace period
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

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleDropdown();
    }
  };

  // Navigation handlers
  const handlePricingClick = () => {
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    if (window.location.pathname !== "/" && window.location.pathname !== "") {
      onNavigate("/");
      setTimeout(() => {
        const el = document.getElementById("pricing") || document.getElementById("features");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById("pricing") || document.getElementById("features");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleHowItWorksClick = () => {
    setIsDropdownOpen(false);
    setMobileMenuOpen(false);
    if (window.location.pathname !== "/" && window.location.pathname !== "") {
      onNavigate("/");
      setTimeout(() => {
        const el = document.getElementById("how-it-works");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById("how-it-works");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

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
      className={`sticky top-0 left-0 right-0 z-50 bg-[#F5F0E8] transition-all duration-200 ${
        isScrolled
          ? "border-b border-[#E4DDD2] shadow-[0_2px_14px_rgba(0,0,0,0.03)]"
          : "border-b border-[#E4DDD2]/60"
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 sm:h-[82px] flex items-center justify-between">
        
        {/* ==================================================
            LEFT SECTION: Original WealthPass Logo
           ================================================== */}
        <div className="flex-1 flex items-center justify-start">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] rounded-lg transition-opacity hover:opacity-90"
            aria-label="wealthpass home"
          >
            <WealthPassLogo variant="navbar" size="md" />
          </a>
        </div>

        {/* ==================================================
            CENTER SECTION: 3 Navigation Items
            1. Pricing
            2. How It Works
            3. What We Find (with animated dropdown)
           ================================================== */}
        <nav
          className="hidden md:flex items-center justify-center gap-8 lg:gap-11"
          aria-label="Main Navigation"
        >
          {/* 1. Pricing */}
          <button
            type="button"
            onClick={handlePricingClick}
            className="text-[15px] sm:text-[16px] font-medium text-[#24211D] hover:text-[#003087] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] rounded px-1.5 py-1"
          >
            Pricing
          </button>

          {/* 2. How It Works */}
          <button
            type="button"
            onClick={handleHowItWorksClick}
            className="text-[15px] sm:text-[16px] font-medium text-[#24211D] hover:text-[#003087] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] rounded px-1.5 py-1"
          >
            How It Works
          </button>

          {/* 3. What We Find (with Dropdown) */}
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
              aria-controls="what-we-find-menu"
              onClick={toggleDropdown}
              onKeyDown={handleTriggerKeyDown}
              className="inline-flex items-center gap-1.5 text-[15px] sm:text-[16px] font-medium text-[#24211D] hover:text-[#003087] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] rounded px-1.5 py-1"
            >
              <span>What We Find</span>
              <ChevronDown
                className={`w-4 h-4 text-[#625D55] transition-transform duration-200 ease-out ${
                  isDropdownOpen ? "-rotate-180 text-[#24211D]" : "rotate-0"
                }`}
                aria-hidden="true"
              />
            </button>

            {/* Dropdown Menu with Minimal Smooth Upward Animation (6-8px movement, 180ms ease-out) */}
            <div
              id="what-we-find-menu"
              role="menu"
              aria-labelledby="what-we-find-trigger"
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50 transition-all duration-200 ease-out ${
                isDropdownOpen
                  ? "opacity-100 translate-y-0 visible pointer-events-auto"
                  : "opacity-0 translate-y-2 invisible pointer-events-none"
              }`}
            >
              <div className="w-[390px] bg-[#F9F6F0] rounded-2xl border border-[#E4DDD2] shadow-[0_16px_40px_rgba(0,0,0,0.06)] p-4 sm:p-5">
                <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                  {CATEGORIES.map((cat) => (
                    <a
                      key={cat}
                      href={CATEGORY_SLUG_MAP[cat] || "/"}
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        handleCategoryClick(cat);
                      }}
                      className="text-left px-3.5 py-2.5 rounded-xl text-[14px] sm:text-[15px] font-medium text-[#625D55] hover:text-[#24211D] hover:bg-[#F5F0E8] transition-colors duration-150 cursor-pointer block select-none focus:outline-none focus-visible:bg-[#F5F0E8] focus-visible:text-[#24211D]"
                    >
                      {cat}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>


        </nav>

        {/* ==================================================
            RIGHT SECTION: Actions
            1. Login
            2. Begin Search (Outlined button inspired by reference)
           ================================================== */}
        <div className="flex-1 hidden md:flex items-center justify-end gap-6">
          <button
            type="button"
            onClick={() => onNavigate(currentUser ? "/dashboard" : "/login")}
            className="text-[15px] sm:text-[16px] font-medium text-[#24211D] hover:text-[#003087] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] rounded px-2 py-1"
          >
            {currentUser ? "Dashboard" : "Login"}
          </button>

          <button
            type="button"
            onClick={() => onNavigate(currentUser ? "/dashboard" : "/register")}
            className="border border-[#24211D] text-[#24211D] hover:bg-[#24211D] hover:text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-medium tracking-wider uppercase transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] active:scale-[0.98]"
          >
            Begin Search
          </button>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="md:hidden flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="p-2 text-[#24211D] hover:text-[#003087] rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D]"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* ==================================================
          MOBILE NAVIGATION PANEL
         ================================================== */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F0E8] border-t border-[#E4DDD2] px-6 pt-4 pb-8 shadow-xl animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-2">
            {/* Mobile Pricing */}
            <button
              type="button"
              onClick={handlePricingClick}
              className="text-left py-2.5 px-3 rounded-xl text-[16px] font-medium text-[#24211D] hover:bg-[#F9F6F0] transition-colors"
            >
              Pricing
            </button>

            {/* Mobile How It Works */}
            <button
              type="button"
              onClick={handleHowItWorksClick}
              className="text-left py-2.5 px-3 rounded-xl text-[16px] font-medium text-[#24211D] hover:bg-[#F9F6F0] transition-colors"
            >
              How It Works
            </button>

            {/* Mobile What We Find Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileAccordionOpen(!mobileAccordionOpen)}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-[16px] font-medium text-[#24211D] hover:bg-[#F9F6F0] transition-colors"
              >
                <span>What We Find</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#625D55] transition-transform duration-200 ${
                    mobileAccordionOpen ? "rotate-180 text-[#24211D]" : ""
                  }`}
                />
              </button>

              {mobileAccordionOpen && (
                <div className="pl-4 pr-2 py-2 flex flex-col gap-1 border-l-2 border-[#E4DDD2] ml-3 mt-1">
                  {CATEGORIES.map((cat) => (
                    <a
                      key={cat}
                      href={CATEGORY_SLUG_MAP[cat] || "/"}
                      onClick={(e) => {
                        e.preventDefault();
                        handleCategoryClick(cat);
                      }}
                      className="text-left py-2 px-3 rounded-lg text-[14px] font-medium text-[#625D55] hover:text-[#24211D] hover:bg-[#F9F6F0] transition-colors block"
                    >
                      {cat}
                    </a>
                  ))}
                </div>
              )}
            </div>



            {/* Mobile Actions: Login & Begin Search */}
            <div className="pt-4 mt-2 border-t border-[#E4DDD2] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(currentUser ? "/dashboard" : "/login");
                }}
                className="w-full text-center py-2.5 text-[16px] font-medium text-[#24211D] hover:text-[#003087] transition-colors"
              >
                {currentUser ? "Dashboard" : "Login"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(currentUser ? "/dashboard" : "/register");
                }}
                className="w-full text-center py-3 rounded-full border border-[#24211D] text-[#24211D] hover:bg-[#24211D] hover:text-white font-medium text-xs tracking-wider uppercase transition-all"
              >
                Begin Search
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
