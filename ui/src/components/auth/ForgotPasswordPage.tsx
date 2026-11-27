"use client";
import React, { useState } from "react";
import { ArrowRight, ArrowLeft, AlertCircle, CheckCircle2 } from "lucide-react";
import { apiFetch } from "../../services/apiClient";

interface ForgotPasswordPageProps {
  onNavigate: (path: string) => void;
}

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const validateEmail = (val: string): boolean => {
    const trimmed = val.trim();
    if (!trimmed) {
      setEmailError("Please enter your registered email address.");
      return false;
    }
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    if (!emailRegex.test(trimmed)) {
      setEmailError("Please enter a valid email address.");
      return false;
    }
    setEmailError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!validateEmail(email)) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiFetch("/api/auth/forgot-password/", {
        method: "POST",
        body: { email: email.trim().toLowerCase() },
      });

      // WealthPass backend always returns generic anti-enumeration response
      if (response.ok && response.data?.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(
          response.error ||
          response.data?.error ||
          "Unable to process request at this time."
        );
      }
    } catch {
      setErrorMessage("Network error connecting to WealthPass security services.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#25231F] flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8 selection:bg-[#25231F] selection:text-[#F5F0E8]">
      {/* Top Header */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between pb-4">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] rounded-xl select-none group cursor-pointer"
          aria-label="WealthPass Home"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black border border-black flex items-center justify-center p-2 shadow-sm text-white shrink-0 group-hover:scale-105 transition-transform">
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
          <span className="font-headline text-2xl sm:text-3xl text-[#24211D] tracking-tight font-normal">
            WealthPass
          </span>
        </a>

        <button
          onClick={() => onNavigate("/login")}
          className="group flex items-center gap-2 text-xs uppercase tracking-wider text-[#6D685F] hover:text-[#24211D] font-medium transition-colors cursor-pointer py-1.5 px-3 rounded-full border border-[#DED7CD] hover:border-[#24211D]"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Sign In</span>
        </button>
      </header>

      {/* Main Centered Card */}
      <main className="w-full max-w-md mx-auto my-auto py-8">
        <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#E5DED4] shadow-[0_16px_40px_rgba(37,35,31,0.06)] p-7 sm:p-9">
          
          <div className="mb-7 text-left">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D685F] mb-2 block font-sans select-none">
              SECURITY RECOVERY
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-[#25231F] font-normal tracking-[-0.025em] leading-tight">
              Reset your password
            </h1>
            <p className="text-[#6D685F] text-sm mt-2 font-sans font-normal leading-relaxed">
              Enter your registered email address and we&apos;ll send you instructions to securely reset your credentials.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5 font-medium" role="alert">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{errorMessage}</span>
            </div>
          )}

          {isSubmitted ? (
            <div className="text-center py-2">
              <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border border-[#E5DED4] flex items-center justify-center mx-auto mb-4 text-[#24211D] shadow-sm">
                <CheckCircle2 className="w-7 h-7 text-emerald-700" />
              </div>
              <h2 className="font-headline text-2xl text-[#25231F] mb-2 font-normal">Check your inbox</h2>
              <p className="text-[#6D685F] text-sm leading-relaxed mb-4 font-sans">
                If an account exists with <strong className="text-[#25231F]">{email}</strong>, you will receive password reset instructions shortly.
              </p>
              <p className="text-xs text-[#8C8275] mb-6 font-sans">
                The secure link remains valid for 1 hour. Please check your spam folder if it doesn&apos;t appear.
              </p>
              <button
                type="button"
                onClick={() => onNavigate("/login")}
                className="w-full py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 select-none"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Sign In</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div>
                <label htmlFor="reset-email" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                  Registered Email Address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) validateEmail(e.target.value);
                  }}
                  onBlur={(e) => validateEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border ${
                    emailError ? "border-red-400 focus:border-red-600 focus:ring-red-500" : "border-[#DED7CD] focus:border-[#24211D] focus:ring-[#24211D]"
                  } rounded-xl px-4 py-3 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 transition-all font-sans`}
                />
                {emailError && (
                  <p className="text-xs text-red-600 mt-1 font-sans">{emailError}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 select-none"
              >
                <span>{isLoading ? "Sending Instructions..." : "Send Reset Link"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-[#E8E2D8] text-center text-xs text-[#6D685F] font-sans">
            Remember your credentials?{" "}
            <a
              href="/login"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/login");
              }}
              className="text-[#24211D] font-semibold underline hover:text-black ml-1 cursor-pointer transition-colors"
            >
              Sign in &rarr;
            </a>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="w-full max-w-md mx-auto pt-4 text-center text-xs text-[#8E887E] flex justify-center items-center gap-4">
        <a
          href="/terms"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/terms");
          }}
          className="hover:text-[#25231F] transition-colors cursor-pointer"
        >
          Terms of Use
        </a>
        <span className="text-[#DED7CD]">•</span>
        <a
          href="/privacy-policy"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/privacy-policy");
          }}
          className="hover:text-[#25231F] transition-colors cursor-pointer"
        >
          Privacy Policy
        </a>
      </footer>
    </div>
  );
};
