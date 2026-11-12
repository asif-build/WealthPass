import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Check, AlertCircle, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { apiFetch } from "../../services/apiClient";

interface ResetPasswordPageProps {
  onNavigate: (path: string) => void;
}

export const ResetPasswordPage: React.FC<ResetPasswordPageProps> = ({ onNavigate }) => {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    if (urlToken) {
      setToken(urlToken);
    }
  }, []);

  const hasMinLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!token.trim()) {
      setErrorMessage("Reset token is missing. Please use the link sent to your email.");
      return;
    }
    if (!hasMinLength || !hasUpper || !hasLower || !hasNumber || !hasSpecial) {
      setErrorMessage("Password does not meet complexity requirements.");
      return;
    }
    if (!passwordsMatch) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiFetch("/api/auth/reset-password/", {
        method: "POST",
        body: {
          token: token.trim(),
          password,
          confirm_password: confirmPassword,
        },
      });

      if (response.ok && response.data?.success) {
        setIsSuccess(true);
      } else {
        setErrorMessage(
          response.error ||
          response.data?.error ||
          "Password reset failed. The link may have expired."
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
            Create new password
          </h1>
          <p className="text-[#404854] text-xs sm:text-sm mt-1 max-w-xs">
            Enter your new password below.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-3 font-medium">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {isSuccess ? (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#EAF5FF] border border-[#BCE0FD] flex items-center justify-center mx-auto mb-6 text-[#0070E0]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-[#050505] mb-2">Password updated!</h2>
            <p className="text-[#404854] text-xs sm:text-sm leading-relaxed mb-8">
              Your password has been reset. You can now sign in to your account.
            </p>
            <button
              onClick={() => onNavigate("/login")}
              className="w-full py-3 px-6 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
            >
              <span>Sign In with New Password</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {!token && (
              <div>
                <label className="text-xs text-[#050505] font-semibold block mb-1.5">
                  Reset Token
                </label>
                <input
                  type="text"
                  required
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="Paste your reset token here"
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-[#050505] placeholder:text-[#888888] text-sm focus:outline-none focus:ring-2 focus:ring-[#0070E0] focus:border-[#0070E0] transition-colors"
                />
              </div>
            )}

            {/* New Password */}
            <div>
              <label className="text-xs text-[#050505] font-semibold block mb-1.5">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 pr-11 text-[#050505] placeholder:text-[#888888] text-sm focus:outline-none focus:ring-2 focus:ring-[#0070E0] focus:border-[#0070E0] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#404854] hover:text-[#050505]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password checklist */}
              <div className="grid grid-cols-2 gap-1.5 mt-2.5 p-2.5 rounded-lg bg-[#F5F7FA] border border-[#D9E2EC] text-[11px]">
                <span className={`flex items-center gap-1.5 ${hasMinLength ? "text-emerald-700 font-semibold" : "text-[#888888]"}`}>
                  <Check className={`w-3.5 h-3.5 ${hasMinLength ? "opacity-100" : "opacity-40"}`} />
                  8+ characters
                </span>
                <span className={`flex items-center gap-1.5 ${hasUpper ? "text-emerald-700 font-semibold" : "text-[#888888]"}`}>
                  <Check className={`w-3.5 h-3.5 ${hasUpper ? "opacity-100" : "opacity-40"}`} />
                  Uppercase letter
                </span>
                <span className={`flex items-center gap-1.5 ${hasLower ? "text-emerald-700 font-semibold" : "text-[#888888]"}`}>
                  <Check className={`w-3.5 h-3.5 ${hasLower ? "opacity-100" : "opacity-40"}`} />
                  Lowercase letter
                </span>
                <span className={`flex items-center gap-1.5 ${hasNumber && hasSpecial ? "text-emerald-700 font-semibold" : "text-[#888888]"}`}>
                  <Check className={`w-3.5 h-3.5 ${hasNumber && hasSpecial ? "opacity-100" : "opacity-40"}`} />
                  Number & symbol
                </span>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-xs text-[#050505] font-semibold block mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 pr-11 text-[#050505] placeholder:text-[#888888] text-sm focus:outline-none focus:ring-2 focus:ring-[#0070E0] focus:border-[#0070E0] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#404854] hover:text-[#050505]"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {confirmPassword.length > 0 && !passwordsMatch && (
                <span className="text-[10px] text-red-600 font-medium mt-1 block">Passwords do not match.</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-5 rounded-full bg-[#0070E0] hover:bg-[#005BB5] text-white font-semibold text-sm transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{isLoading ? "Updating Password..." : "Update Password"}</span>
              <Lock className="w-4 h-4" />
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};
