import React from "react";
import { cn } from "../../lib/utils";

interface FintechFooterProps {
  onNavigate: (route: string) => void;
}

interface FooterLinkProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}

/**
 * Skiper 40 Inspired Animated Footer Link
 * Featuring smooth directional underline reveal + micro diagonal arrow slide-in
 */
const FooterLink: React.FC<FooterLinkProps> = ({
  children,
  onClick,
  href,
  className,
}) => {
  const commonClasses = cn(
    "group relative inline-flex items-center text-[13.5px] sm:text-sm text-[#D5CEC4] hover:text-white transition-colors duration-200 cursor-pointer select-none py-0.5",
    "before:pointer-events-none before:absolute before:left-0 before:bottom-0 before:h-[1px] before:w-full before:bg-white before:content-['']",
    "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-in-out",
    "hover:before:origin-left hover:before:scale-x-100",
    className
  );

  const arrowIcon = (
    <svg
      className="ml-[0.35em] size-[0.6em] translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none text-white/90 shrink-0"
      fill="none"
      viewBox="0 0 10 10"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onClick={onClick}
        className={commonClasses}
      >
        <span>{children}</span>
        {arrowIcon}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={commonClasses}
    >
      <span>{children}</span>
      {arrowIcon}
    </button>
  );
};

export const FintechFooter: React.FC<FintechFooterProps> = ({ onNavigate }) => {
  const handleScrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#1C1A17] text-[#EDE7DF] pt-20 pb-16 px-6 sm:px-8 lg:px-12 border-t border-[#2E2A24]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16">
          
          {/* ==================================================
              COLUMN 1: Wordmark Logo, ThreeUI Shader Animation, Social Icons & Copyright (~38%)
             ================================================== */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Large Editorial Logo */}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/");
                }}
                className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl select-none"
                aria-label="WealthPass Home"
              >
                <div className="w-9 h-9 rounded-xl bg-black border border-[#38332B] flex items-center justify-center p-2 text-white shrink-0 group-hover:scale-105 transition-transform">
                  <svg
                    viewBox="0 0 100 100"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full block text-white"
                    aria-hidden="true"
                  >
                    <path d="M 28.5 0 L 33.7 38.5 L 57.5 31.2 L 34.0 54.0 L 28.5 98.0 L 23.5 59.5 L 0 67.5 L 23.5 43.5 Z" />
                    <path d="M 69.5 0 L 74.5 38.5 L 99.5 31.2 L 74.5 54.0 L 69.5 98.0 L 64.5 59.5 L 41.5 67.5 L 64.5 43.5 Z" />
                  </svg>
                </div>
                <span className="font-headline text-3xl sm:text-4xl text-white tracking-[-0.02em] font-normal group-hover:text-white/85 transition-colors">
                  WealthPass
                </span>
              </a>

              {/* Social Icons (Facebook, X, Instagram) */}
              <div className="flex items-center gap-4 mt-8 text-white/70">
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:text-white hover:scale-110 transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  aria-label="WealthPass on Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95C18.05 21.45 22 17.19 22 12z" />
                  </svg>
                </a>

                {/* X / Twitter */}
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:text-white hover:scale-110 transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  aria-label="WealthPass on X"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:text-white hover:scale-110 transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  aria-label="WealthPass on Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Copyright */}
            <div className="mt-12 lg:mt-24">
              <p className="text-xs text-white/50 font-sans tracking-wide">
                Copyright &copy; 2026 WealthPass, Inc.
              </p>
            </div>
          </div>

          {/* ==================================================
              COLUMN 2: GET STARTED (~20%)
             ================================================== */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.18em] text-white/60 font-semibold mb-6 font-sans select-none">
              GET STARTED
            </h3>
            <ul className="space-y-3 font-sans">
              <li>
                <FooterLink onClick={() => handleScrollTo("path-forward")}>
                  How it works
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/register")}>
                  Begin search
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => handleScrollTo("faq")}>
                  Pricing
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => handleScrollTo("explore-grid")}>
                  Estate &amp; Trust Banking
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/bank-account-search")}>
                  Deceased Bank Search (India)
                </FooterLink>
              </li>
              <li>
                <FooterLink href="mailto:wealthpass.official@gmail.com">
                  Contact Us
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/login")}>
                  Login
                </FooterLink>
              </li>
            </ul>
          </div>

          {/* ==================================================
              COLUMN 3: COMPANY INFO (~24%)
             ================================================== */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.18em] text-white/60 font-semibold mb-6 font-sans select-none">
              COMPANY INFO
            </h3>
            <ul className="space-y-3 font-sans">
              <li>
                <FooterLink onClick={() => onNavigate("/terms")}>
                  Terms of Use
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/privacy-policy")}>
                  Privacy Policy
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/privacy-policy")}>
                  Electronic Communications Policy
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/privacy-policy")}>
                  SOC 2 Security Center
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/how-it-works/verify-match")}>
                  API Documentation
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/privacy-policy")}>
                  Verified User Emails
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/terms")}>
                  Regulatory Guidelines
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => handleScrollTo("path-forward")}>
                  Company Announcements
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => handleScrollTo("path-forward")}>
                  Company Blog
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => handleScrollTo("faq")}>
                  Help Center
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/register")}>
                  For Attorneys &amp; Advisors
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/register")}>
                  Probate Resource Center
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/register")}>
                  Credit Bureau Notification
                </FooterLink>
              </li>
            </ul>
          </div>

          {/* ==================================================
              COLUMN 4: FINANCIAL SEARCH (~24%)
             ================================================== */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-white/60 font-semibold mb-6 font-sans select-none">
              FINANCIAL SEARCH
            </h3>
            <ul className="space-y-3 font-sans">
              <li>
                <FooterLink onClick={() => onNavigate("/what-we-find/bank-accounts")}>
                  Bank Accounts
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/what-we-find/business-ownership")}>
                  Business Ownership
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/what-we-find/credit-cards-debts")}>
                  Credit Cards &amp; Debts
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/what-we-find/investment-accounts")}>
                  Investment Accounts
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/what-we-find/life-insurance")}>
                  Life Insurance
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/what-we-find/real-estate")}>
                  Real Estate
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/what-we-find/retirement-accounts")}>
                  Retirement Accounts
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/what-we-find/unclaimed-property")}>
                  Unclaimed Property
                </FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => onNavigate("/what-we-find/vehicles")}>
                  Vehicles
                </FooterLink>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
};
