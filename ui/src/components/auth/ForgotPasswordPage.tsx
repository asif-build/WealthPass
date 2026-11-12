import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, AlertCircle, CheckCircle2 } from "lucide-react";
import { apiFetch } from "../../services/apiClient";

interface ForgotPasswordPageProps {
  onNavigate: (path: string) => void;
}

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiFetch("/api/auth/forgot-password/", {
        method: "POST",
        body: { email: email.trim().toLowerCase() },
      });

      if (response.ok && response.data?.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(
          response.error ||
          response.data?.error ||
          "Unable to process request."
        );
      }
    } catch {
      setErrorMessage("Network error connecting to WealthPass security services.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#050505] flex flex-col justify-center items-center px-4 py-16 selection:bg-[#0070E0] selection:text-white">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-[#D9E2EC] rounded-2xl sm:rounded-3xl p-8 sm:p-10 shadow-sm relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-8">
          <h1 className="text-2xl font-bold text-[#050505] tracking-tight">
            Reset your password
          </h1>
          <p className="text-[#404854] text-xs sm:text-sm mt-1 max-w-xs">
            Enter your email and we&apos;ll send you a link to reset your password.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-3 font-medium">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {isSubmitted ? (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#EAF5FF] border border-[#BCE0FD] flex items-center justify-center mx-auto mb-6 text-[#0070E0]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-[#050505] mb-2">Check your email</h2>
            <p className="text-[#404854] text-xs sm:text-sm leading-relaxed mb-6">
              We sent a password reset link to <span className="text-[#050505] font-bold">{email}</span>.
            </p>
            <p className="text-xs text-[#404854] mb-8">
              The link is valid for 1 hour. Be sure to check your spam folder if it doesn&apos;t appear.
            </p>
            <button
              onClick={() => onNavigate("/login")}
              className="w-full py-3 px-6 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Sign In</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs text-[#050505] font-semibold block mb-1.5">
                Registered Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-[#050505] placeholder:text-[#888888] text-sm focus:outline-none focus:ring-2 focus:ring-[#0070E0] focus:border-[#0070E0] transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-5 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white font-semibold text-sm transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{isLoading ? "Sending Instructions..." : "Send Reset Link"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="mt-6 text-center">
              <a
                href="/login"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/login");
                }}
                className="text-xs text-[#404854] hover:text-[#0070E0] font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Sign In</span>
              </a>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
