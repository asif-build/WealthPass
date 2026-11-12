import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, ArrowRight, Mail, RefreshCw } from "lucide-react";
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
          "Unable to resend verification link."
        );
      }
    } catch {
      setResendStatus("Network error occurred.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#050505] flex flex-col justify-center items-center px-4 py-16 selection:bg-[#0070E0] selection:text-white">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-[#D9E2EC] rounded-2xl sm:rounded-3xl p-8 sm:p-10 shadow-sm text-center relative z-10"
      >

        {status === "loading" && (
          <div className="py-8 flex flex-col items-center">
            <RefreshCw className="w-10 h-10 text-[#0070E0] animate-spin mb-4" />
            <h2 className="text-xl font-bold text-[#050505] mb-2">Verifying your email...</h2>
            <p className="text-[#404854] text-xs">
              Please wait a moment while we verify your link.
            </p>
          </div>
        )}

        {status === "success" && (
          <div className="py-4 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#E8F8F0] border border-[#BDE8CA] flex items-center justify-center mb-6 text-[#1E7E34]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-[#050505] mb-2">
              Email verified!
            </h2>
            <p className="text-[#404854] text-xs sm:text-sm leading-relaxed mb-8">
              Your email address has been verified. You can now sign in to your account.
            </p>
            <button
              onClick={() => onNavigate("/login")}
              className="w-full py-3 px-6 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
            >
              <span>Sign In to Your Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {status === "error" && (
          <div className="py-4 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mb-6 text-red-600">
              <AlertCircle className="w-8 h-8" />
            </div>
            <span className="text-red-700 text-[10px] tracking-[0.2em] uppercase font-bold block mb-1">
              Verification Issue
            </span>
            <h2 className="text-xl font-bold text-[#050505] mb-3">
              Link Expired or Invalid
            </h2>
            <p className="text-[#404854] text-xs leading-relaxed mb-6">
              {errorMessage}
            </p>

            <form onSubmit={handleResend} className="w-full flex flex-col gap-3 pt-4 border-t border-[#D9E2EC]">
              <span className="text-xs text-[#404854] text-left font-medium">
                Enter your email address to receive a fresh verification link:
              </span>
              <input
                type="email"
                required
                value={resendEmail}
                onChange={(e) => setResendEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-xs text-[#050505] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#0070E0] transition-colors"
              />
              <button
                type="submit"
                disabled={isResending}
                className="w-full py-2.5 px-4 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-xs text-white font-semibold transition-colors cursor-pointer shadow-sm"
              >
                {isResending ? "Sending..." : "Request New Verification Link"}
              </button>
              {resendStatus && (
                <p className="text-xs text-[#0070E0] font-semibold mt-1">{resendStatus}</p>
              )}
            </form>

            <div className="mt-6">
              <a
                href="/login"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/login");
                }}
                className="text-xs text-[#0070E0] hover:underline font-semibold"
              >
                Return to Sign In
              </a>
            </div>
          </div>
        )}

        {status === "input" && (
          <div className="py-4 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#EAF5FF] border border-[#BCE0FD] flex items-center justify-center mb-6 text-[#0070E0]">
              <Mail className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-[#050505] mb-3">
              Email Verification
            </h2>
            <p className="text-[#404854] text-xs leading-relaxed mb-6">
              If you received a verification link by email, please click the link directly from your email inbox.
            </p>
            <form onSubmit={handleResend} className="w-full flex flex-col gap-3">
              <input
                type="email"
                required
                value={resendEmail}
                onChange={(e) => setResendEmail(e.target.value)}
                placeholder="Enter your registered email address"
                className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-xs text-[#050505] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#0070E0] transition-colors"
              />
              <button
                type="submit"
                disabled={isResending}
                className="w-full py-2.5 px-4 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm"
              >
                {isResending ? "Sending..." : "Resend Verification Email"}
              </button>
              {resendStatus && (
                <p className="text-xs text-[#0070E0] font-semibold mt-1">{resendStatus}</p>
              )}
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};
