"use client";
import React, { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, Mail, RefreshCw } from "lucide-react";
import { apiFetch } from "../../services/apiClient";

interface VerifyEmailPageProps {
  onNavigate: (path: string) => void;
}

export const VerifyEmailPage: React.FC<VerifyEmailPageProps> = ({ onNavigate }) => {
  const [status, setStatus] = useState<"loading" | "success" | "error" | "input">("loading");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [resendEmail, setResendEmail] = useState<string>("");
  const [resendStatus, setResendStatus] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");

    if (urlToken) {
      verifyToken(urlToken);
    } else {
      setStatus("input");
    }
  }, []);

  const verifyToken = async (tok: string) => {
    setStatus("loading");
    try {
      const response = await apiFetch(`/api/auth/verify-email/?token=${encodeURIComponent(tok)}`);

      if (response.ok && response.data?.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(
          response.error ||
          response.data?.error ||
          "Verification link is invalid or has expired."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error connecting to verification service.");
    }
  };

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resendEmail.trim()) return;

    setIsResending(true);
    setResendStatus(null);

    try {
      const response = await apiFetch("/api/auth/resend-verification/", {
        method: "POST",
        body: { email: resendEmail.trim().toLowerCase() },
      });

      if (response.ok && response.data?.success) {
        setResendStatus("A new verification link has been sent to your email.");
      } else {
        setResendStatus(
          response.error ||
          response.data?.error ||
          "Unable to resend verification link at this time."
        );
      }
    } catch {
      setResendStatus("Network error occurred. Check your connection.");
    } finally {
      setIsResending(false);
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
        <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#E5DED4] shadow-[0_16px_40px_rgba(37,35,31,0.06)] p-7 sm:p-9 text-center">
          
          {status === "loading" && (
            <div className="py-8 flex flex-col items-center">
              <RefreshCw className="w-10 h-10 text-[#24211D] animate-spin mb-4" />
              <h2 className="font-headline text-2xl text-[#25231F] mb-2 font-normal">Verifying your email...</h2>
              <p className="text-[#6D685F] text-xs font-sans">
                Please wait a moment while we verify your cryptographic token.
              </p>
            </div>
          )}

          {status === "success" && (
            <div className="py-4 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border border-[#E5DED4] flex items-center justify-center mb-5 text-[#24211D] shadow-sm">
                <CheckCircle2 className="w-7 h-7 text-emerald-700" />
              </div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D685F] mb-2 block font-sans select-none">
                VERIFICATION COMPLETE
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl text-[#25231F] mb-3 font-normal">Email verified!</h2>
              <p className="text-[#6D685F] text-sm leading-relaxed mb-6 font-sans">
                Your email address has been successfully verified. Your WealthPass account is now fully active.
              </p>
              <button
                onClick={() => onNavigate("/login")}
                className="w-full py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 select-none"
              >
                <span>Continue to Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {status === "error" && (
            <div className="py-4 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mb-5 text-red-600 shadow-sm">
                <AlertCircle className="w-7 h-7" />
              </div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-red-700 mb-2 block font-sans select-none">
                VERIFICATION FAILED
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl text-[#25231F] mb-3 font-normal">Link Expired or Invalid</h2>
              <p className="text-[#6D685F] text-sm leading-relaxed mb-6 font-sans">
                {errorMessage || "The verification link may have expired or already been used. Please request a new verification email below."}
              </p>

              <form onSubmit={handleResend} className="w-full space-y-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your registered email"
                  value={resendEmail}
                  onChange={(e) => setResendEmail(e.target.value)}
                  className="w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border border-[#DED7CD] focus:border-[#24211D] rounded-xl px-4 py-3 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 focus:ring-[#24211D] transition-all font-sans text-left"
                />
                <button
                  type="submit"
                  disabled={isResending}
                  className="w-full py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 disabled:opacity-50 select-none"
                >
                  <span>{isResending ? "Sending..." : "Resend Verification Link"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {resendStatus && (
                <p className="text-xs text-[#6D685F] font-sans mt-3">{resendStatus}</p>
              )}
            </div>
          )}

          {status === "input" && (
            <div className="py-2 text-center">
              <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border border-[#E5DED4] flex items-center justify-center mx-auto mb-5 text-[#24211D] shadow-sm">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D685F] mb-2 block font-sans select-none">
                EMAIL VERIFICATION
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl text-[#25231F] mb-3 font-normal">Resend Verification Link</h2>
              <p className="text-[#6D685F] text-sm leading-relaxed mb-6 font-sans">
                Enter your email address to receive a fresh verification link.
              </p>

              <form onSubmit={handleResend} className="w-full space-y-3">
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={resendEmail}
                  onChange={(e) => setResendEmail(e.target.value)}
                  className="w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border border-[#DED7CD] focus:border-[#24211D] rounded-xl px-4 py-3 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 focus:ring-[#24211D] transition-all font-sans text-left"
                />
                <button
                  type="submit"
                  disabled={isResending}
                  className="w-full py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 disabled:opacity-50 select-none"
                >
                  <span>{isResending ? "Sending..." : "Send Verification Link"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {resendStatus && (
                <p className="text-xs text-[#6D685F] font-sans mt-3">{resendStatus}</p>
              )}
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-[#E8E2D8] text-center text-xs text-[#6D685F] font-sans">
            Already verified?{" "}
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
