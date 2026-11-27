"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Eye, EyeOff, Check, AlertCircle, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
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

  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null);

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

  const hasMinLength = password.length >= 12;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);
  const passwordsMatch = password.length > 0 && confirmPassword.length > 0 && password === confirmPassword;

  const passwordStrength = useMemo(() => {
    if (!password) return { label: "", score: 0, color: "bg-transparent", textClass: "" };

    let score = 0;
    if (password.length >= 12) score += 1;
    if (password.length >= 15) score += 1;
    if (hasUpper && hasLower) score += 1;
    if (hasNumber) score += 1;
    if (hasSpecial) score += 1;

    if (score <= 2) return { label: "Weak", score: 1, color: "bg-red-500", textClass: "text-red-600" };
    if (score === 3) return { label: "Fair", score: 2, color: "bg-amber-500", textClass: "text-amber-600" };
    if (score === 4) return { label: "Strong", score: 3, color: "bg-blue-600", textClass: "text-blue-600" };
    return { label: "Very Strong", score: 4, color: "bg-emerald-600", textClass: "text-emerald-700 font-semibold" };
  }, [password, hasUpper, hasLower, hasNumber, hasSpecial]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!token.trim()) {
      setErrorMessage("Reset token is missing or invalid. Please request a new link.");
      return;
    }
    if (!hasMinLength || !hasUpper || !hasLower || !hasNumber || !hasSpecial) {
      setPasswordError("Password must satisfy all security requirements.");
      return;
    }
    if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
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
          "Password reset failed. The link may have expired or already been used."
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
              Create new password
            </h1>
            <p className="text-[#6D685F] text-sm mt-2 font-sans font-normal leading-relaxed">
              Choose a strong password to protect your family&apos;s asset dossiers and identity records.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5 font-medium" role="alert">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{errorMessage}</span>
            </div>
          )}

          {isSuccess ? (
            <div className="text-center py-2">
              <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border border-[#E5DED4] flex items-center justify-center mx-auto mb-4 text-[#24211D] shadow-sm">
                <CheckCircle2 className="w-7 h-7 text-emerald-700" />
              </div>
              <h2 className="font-headline text-2xl text-[#25231F] mb-2 font-normal">Password Updated</h2>
              <p className="text-[#6D685F] text-sm leading-relaxed mb-6 font-sans">
                Your password has been successfully reset. You can now sign in with your new credentials.
              </p>
              <button
                type="button"
                onClick={() => onNavigate("/login")}
                className="w-full py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 select-none"
              >
                <span>Continue to Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {/* New Password */}
              <div>
                <label htmlFor="new-password" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setPasswordError(null);
                    }}
                    placeholder="Create a strong password"
                    className="w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border border-[#DED7CD] focus:border-[#24211D] rounded-xl px-4 py-3 pr-11 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 focus:ring-[#24211D] transition-all font-sans"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8E887E] hover:text-[#25231F] cursor-pointer p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {password.length > 0 && (
                  <div className="mt-2.5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-sans">
                      <span className="text-[#6D685F]">Strength:</span>
                      <span className={passwordStrength.textClass}>{passwordStrength.label}</span>
                    </div>
                    <div className="w-full bg-[#E8E2D8] h-1.5 rounded-full overflow-hidden flex gap-1">
                      <div className={`h-full rounded-full transition-all duration-300 ${passwordStrength.score >= 1 ? passwordStrength.color : "bg-transparent"} w-1/4`} />
                      <div className={`h-full rounded-full transition-all duration-300 ${passwordStrength.score >= 2 ? passwordStrength.color : "bg-transparent"} w-1/4`} />
                      <div className={`h-full rounded-full transition-all duration-300 ${passwordStrength.score >= 3 ? passwordStrength.color : "bg-transparent"} w-1/4`} />
                      <div className={`h-full rounded-full transition-all duration-300 ${passwordStrength.score >= 4 ? passwordStrength.color : "bg-transparent"} w-1/4`} />
                    </div>
                  </div>
                )}

                {/* Requirements */}
                <div className="mt-3 p-3 bg-[#FAF7F2] border border-[#E8E2D8] rounded-xl space-y-1.5 text-xs text-[#6D685F] font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                    <div className={`flex items-center gap-1.5 ${hasMinLength ? "text-emerald-700 font-medium" : "text-[#8C8275]"}`}>
                      <Check className={`w-3.5 h-3.5 ${hasMinLength ? "text-emerald-600 stroke-[3]" : "text-[#C2BAAD]"}`} />
                      <span>At least 12 characters</span>
                    </div>
                    <div className={`flex items-center gap-1.5 ${hasUpper ? "text-emerald-700 font-medium" : "text-[#8C8275]"}`}>
                      <Check className={`w-3.5 h-3.5 ${hasUpper ? "text-emerald-600 stroke-[3]" : "text-[#C2BAAD]"}`} />
                      <span>One uppercase letter</span>
                    </div>
                    <div className={`flex items-center gap-1.5 ${hasLower ? "text-emerald-700 font-medium" : "text-[#8C8275]"}`}>
                      <Check className={`w-3.5 h-3.5 ${hasLower ? "text-emerald-600 stroke-[3]" : "text-[#C2BAAD]"}`} />
                      <span>One lowercase letter</span>
                    </div>
                    <div className={`flex items-center gap-1.5 ${hasNumber ? "text-emerald-700 font-medium" : "text-[#8C8275]"}`}>
                      <Check className={`w-3.5 h-3.5 ${hasNumber ? "text-emerald-600 stroke-[3]" : "text-[#C2BAAD]"}`} />
                      <span>One number</span>
                    </div>
                    <div className={`flex items-center gap-1.5 sm:col-span-2 ${hasSpecial ? "text-emerald-700 font-medium" : "text-[#8C8275]"}`}>
                      <Check className={`w-3.5 h-3.5 ${hasSpecial ? "text-emerald-600 stroke-[3]" : "text-[#C2BAAD]"}`} />
                      <span>One special character</span>
                    </div>
                  </div>
                </div>

                {passwordError && (
                  <p className="text-xs text-red-600 mt-1 font-sans">{passwordError}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirm-new-password" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    id="confirm-new-password"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setConfirmPasswordError(null);
                    }}
                    placeholder="Re-enter your password"
                    className="w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border border-[#DED7CD] focus:border-[#24211D] rounded-xl px-4 py-3 pr-11 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 focus:ring-[#24211D] transition-all font-sans"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8E887E] hover:text-[#25231F] cursor-pointer p-1"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {confirmPasswordError ? (
                  <p className="text-xs text-red-600 mt-1 font-sans">{confirmPasswordError}</p>
                ) : passwordsMatch && (
                  <p className="text-xs text-emerald-700 mt-1 font-sans flex items-center gap-1 font-medium">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Passwords match
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 select-none"
              >
                <span>{isLoading ? "Updating Password..." : "Update Password"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-[#E8E2D8] text-center text-xs text-[#6D685F] font-sans">
            Back to{" "}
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
