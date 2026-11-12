"use client";
import React, { useState } from "react";
import { Eye, EyeOff, Check, AlertCircle, Mail, ArrowRight, ArrowLeft, Lock } from "lucide-react";
import { apiFetch } from "../../services/apiClient";

interface RegisterPageProps {
  onNavigate: (path: string) => void;
}

export function validateAndNormalizeIndianPhone(phone: string): {
  isValid: boolean;
  normalized: string;
  error: string | null;
} {
  const errorMsg = "Enter a valid 10-digit Indian mobile number.";
  if (!phone || typeof phone !== "string") {
    return { isValid: false, normalized: "", error: errorMsg };
  }

  const trimmed = phone.trim();
  if (!trimmed) {
    return { isValid: false, normalized: "", error: errorMsg };
  }

  // Reject if contains characters other than digits, +, -, spaces, (), .
  if (/[^\d+\-\s().]/.test(trimmed)) {
    return { isValid: false, normalized: "", error: errorMsg };
  }

  const cleaned = trimmed.replace(/[\s\-.()]/g, "");

  let nationalNumber = "";
  if (cleaned.startsWith("+91")) {
    nationalNumber = cleaned.slice(3);
  } else if (cleaned.startsWith("+")) {
    return { isValid: false, normalized: "", error: errorMsg };
  } else if (cleaned.startsWith("91") && cleaned.length === 12) {
    nationalNumber = cleaned.slice(2);
  } else if (cleaned.startsWith("0") && cleaned.length === 11) {
    nationalNumber = cleaned.slice(1);
  } else if (cleaned.length === 10) {
    nationalNumber = cleaned;
  } else {
    return { isValid: false, normalized: "", error: errorMsg };
  }

  // Must be exactly 10 digits and start with 6, 7, 8, or 9
  if (!/^[6-9]\d{9}$/.test(nationalNumber)) {
    return { isValid: false, normalized: "", error: errorMsg };
  }

  return { isValid: true, normalized: `+91${nationalNumber}`, error: null };
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resendStatus, setResendStatus] = useState<string | null>(null);

  // Client-side password strength criteria
  const hasMinLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setPhoneError(null);

    if (!fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    const phoneCheck = validateAndNormalizeIndianPhone(phone);
    if (!phoneCheck.isValid) {
      const err = phoneCheck.error || "Enter a valid 10-digit Indian mobile number.";
      setPhoneError(err);
      setErrorMessage(err);
      return;
    }
    if (!hasMinLength || !hasUpper || !hasLower || !hasNumber || !hasSpecial) {
      setErrorMessage("Please ensure your password meets all requirements below.");
      return;
    }
    if (!passwordsMatch) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    if (!termsAccepted) {
      setErrorMessage("Please accept the Terms & Conditions.");
      return;
    }
    if (!privacyAcknowledged) {
      setErrorMessage("Please accept the Privacy Policy.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiFetch("/api/auth/register/", {
        method: "POST",
        body: {
          full_name: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phoneCheck.normalized,
          password,
          confirm_password: confirmPassword,
          terms_accepted: termsAccepted,
          privacy_acknowledged: privacyAcknowledged,
        },
      });

      if (!response.ok || !response.data?.success) {
        setErrorMessage(
          response.error ||
          response.data?.error ||
          "Registration could not be completed. Please try again."
        );
        setIsLoading(false);
        return;
      }

      setIsSuccess(true);
      startResendTimer();
    } catch {
      setErrorMessage("Network error occurred. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const startResendTimer = () => {
    setResendCooldown(60);
    const interval = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setResendStatus("Resending verification link...");
    try {
      const res = await apiFetch("/api/auth/resend-verification/", {
        method: "POST",
        body: { email: email.trim().toLowerCase() },
      });
      if (res.ok && res.data?.success) {
        setResendStatus("Verification email sent! Check your inbox.");
        startResendTimer();
      } else {
        setResendStatus(res.error || res.data?.error || "Unable to resend right now.");
      }
    } catch {
      setResendStatus("Failed to resend. Please check your connection.");
    }
  };

  if (isSuccess) {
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
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] rounded select-none"
            aria-label="WealthPass Home"
          >
            <span className="font-headline text-2xl sm:text-3xl text-[#24211D] tracking-tight font-normal">
              wealthpass.
            </span>
          </a>

          <button
            onClick={() => onNavigate("/")}
            className="group flex items-center gap-2 text-xs uppercase tracking-wider text-[#6D685F] hover:text-[#24211D] font-medium transition-colors cursor-pointer py-1.5 px-3 rounded-full border border-[#DED7CD] hover:border-[#24211D]"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to home</span>
          </button>
        </header>

        {/* Success Card */}
        <main className="w-full max-w-md mx-auto my-auto py-8">
          <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#E5DED4] shadow-[0_16px_40px_rgba(37,35,31,0.06)] p-7 sm:p-9 text-center">
            <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border border-[#E5DED4] flex items-center justify-center mx-auto mb-5 text-[#24211D]">
              <Mail className="w-6 h-6" />
            </div>

            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D685F] mb-2 block font-sans select-none">
              VERIFICATION SENT
            </span>

            <h1 className="font-headline text-2xl sm:text-3xl font-normal text-[#25231F] mb-3">
              Check your inbox
            </h1>

            <p className="text-[#6D685F] text-sm leading-relaxed mb-6 font-sans">
              We sent a verification link to <strong className="text-[#25231F] font-semibold">{email}</strong>. Open the link to activate your account.
            </p>

            <p className="text-xs text-[#8E887E] mb-6 font-sans">
              The link is valid for 24 hours. Don&apos;t see it? Please check your spam folder.
            </p>

            {resendStatus && (
              <p className="text-xs text-[#0070E0] font-semibold mb-4 font-sans">{resendStatus}</p>
            )}

            <div className="flex flex-col gap-3">
              <button
                onClick={() => onNavigate("/login")}
                className="w-full py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 select-none"
              >
                <span>Go to Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleResend}
                disabled={resendCooldown > 0}
                className="w-full text-xs text-[#6D685F] hover:text-[#24211D] font-medium py-2 transition-colors disabled:opacity-40 cursor-pointer font-sans"
              >
                {resendCooldown > 0 ? `Resend email in ${resendCooldown}s` : "Resend verification email"}
              </button>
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
  }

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
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24211D] rounded select-none"
          aria-label="WealthPass Home"
        >
          <span className="font-headline text-2xl sm:text-3xl text-[#24211D] tracking-tight font-normal">
            wealthpass.
          </span>
        </a>

        <button
          onClick={() => onNavigate("/")}
          className="group flex items-center gap-2 text-xs uppercase tracking-wider text-[#6D685F] hover:text-[#24211D] font-medium transition-colors cursor-pointer py-1.5 px-3 rounded-full border border-[#DED7CD] hover:border-[#24211D]"
          aria-label="Back to home"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to home</span>
        </button>
      </header>

      {/* Main Centered Registration Card */}
      <main className="w-full max-w-md mx-auto my-auto py-6">
        <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#E5DED4] shadow-[0_16px_40px_rgba(37,35,31,0.06)] p-7 sm:p-9">
          {/* Card Header */}
          <div className="mb-6 text-left">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D685F] mb-2 block font-sans select-none">
              BEGIN YOUR SEARCH
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-[#25231F] font-normal tracking-[-0.025em] leading-tight">
              Create account
            </h1>
            <p className="text-[#6D685F] text-sm mt-2 font-sans font-normal leading-relaxed">
              Sign up to organize, explore, and reclaim your family&apos;s forgotten financial records.
            </p>
          </div>

          {/* Error Alert */}
          {errorMessage && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5 font-medium leading-relaxed">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            {/* Full Name */}
            <div>
              <label className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Arun Sharma"
                className="w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border border-[#DED7CD] focus:border-[#24211D] rounded-xl px-4 py-2.5 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 focus:ring-[#24211D] transition-all font-sans"
              />
            </div>

            {/* Email Address */}
            <div>
              <label className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border border-[#DED7CD] focus:border-[#24211D] rounded-xl px-4 py-2.5 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 focus:ring-[#24211D] transition-all font-sans"
              />
              <span className="text-[11px] text-[#8E887E] mt-1 block font-sans">
                We&apos;ll send an activation link to this address.
              </span>
            </div>

            {/* Mobile Number */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-[#25231F] font-sans">
                  Mobile Number
                </label>
                {phoneError && (
                  <span className="text-[11px] text-red-600 font-medium flex items-center gap-1 font-sans">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {phoneError}
                  </span>
                )}
              </div>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError(null);
                }}
                onBlur={() => {
                  if (phone.trim()) {
                    const check = validateAndNormalizeIndianPhone(phone);
                    if (!check.isValid) {
                      setPhoneError(check.error || "Enter a valid 10-digit Indian mobile number.");
                    } else {
                      setPhoneError(null);
                    }
                  }
                }}
                placeholder="+91 98765 43210"
                className={`w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border ${
                  phoneError
                    ? "border-red-400 focus:border-red-500 ring-1 ring-red-400"
                    : "border-[#DED7CD] focus:border-[#24211D]"
                } rounded-xl px-4 py-2.5 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 focus:ring-[#24211D] transition-all font-sans`}
              />
              {!phoneError && (
                <span className="text-[11px] text-[#8E887E] mt-1 block font-sans">
                  10-digit Indian mobile number (e.g. 98765 43210 or +91 98765 43210).
                </span>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border border-[#DED7CD] focus:border-[#24211D] rounded-xl px-4 py-2.5 pr-11 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 focus:ring-[#24211D] transition-all font-sans"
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

              {/* Password checklist */}
              <div className="grid grid-cols-2 gap-1.5 mt-2 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8E2D8] text-[11px] font-sans">
                <span className={`flex items-center gap-1.5 ${hasMinLength ? "text-[#2E7D32] font-semibold" : "text-[#8E887E]"}`}>
                  <Check className={`w-3.5 h-3.5 ${hasMinLength ? "opacity-100" : "opacity-30"}`} />
                  8+ characters
                </span>
                <span className={`flex items-center gap-1.5 ${hasUpper ? "text-[#2E7D32] font-semibold" : "text-[#8E887E]"}`}>
                  <Check className={`w-3.5 h-3.5 ${hasUpper ? "opacity-100" : "opacity-30"}`} />
                  Uppercase letter
                </span>
                <span className={`flex items-center gap-1.5 ${hasLower ? "text-[#2E7D32] font-semibold" : "text-[#8E887E]"}`}>
                  <Check className={`w-3.5 h-3.5 ${hasLower ? "opacity-100" : "opacity-30"}`} />
                  Lowercase letter
                </span>
                <span className={`flex items-center gap-1.5 ${hasNumber && hasSpecial ? "text-[#2E7D32] font-semibold" : "text-[#8E887E]"}`}>
                  <Check className={`w-3.5 h-3.5 ${hasNumber && hasSpecial ? "opacity-100" : "opacity-30"}`} />
                  Number &amp; symbol
                </span>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border border-[#DED7CD] focus:border-[#24211D] rounded-xl px-4 py-2.5 pr-11 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 focus:ring-[#24211D] transition-all font-sans"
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
              {confirmPassword.length > 0 && !passwordsMatch && (
                <span className="text-[11px] text-red-600 font-medium mt-1 block font-sans">
                  Passwords do not match.
                </span>
              )}
            </div>

            {/* Checkboxes */}
            <div className="flex flex-col gap-2.5 my-1 pt-2 border-t border-[#E8E2D8]">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-[#DED7CD] bg-[#FAF7F2] text-[#24211D] focus:ring-[#24211D] cursor-pointer accent-[#24211D]"
                />
                <span className="text-xs text-[#6D685F] leading-snug select-none font-sans">
                  I agree to the{" "}
                  <a
                    href="/terms"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/terms");
                    }}
                    className="text-[#24211D] font-semibold underline hover:text-[#0070E0] cursor-pointer transition-colors"
                  >
                    Terms &amp; Conditions
                  </a>
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={privacyAcknowledged}
                  onChange={(e) => setPrivacyAcknowledged(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-[#DED7CD] bg-[#FAF7F2] text-[#24211D] focus:ring-[#24211D] cursor-pointer accent-[#24211D]"
                />
                <span className="text-xs text-[#6D685F] leading-snug select-none font-sans">
                  I have read and agree to the{" "}
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/privacy-policy");
                    }}
                    className="text-[#24211D] font-semibold underline hover:text-[#0070E0] cursor-pointer transition-colors"
                  >
                    Privacy Policy
                  </a>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 select-none"
            >
              <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
              <Lock className="w-4 h-4" />
            </button>
          </form>

          {/* Existing account link */}
          <div className="mt-6 pt-5 border-t border-[#E8E2D8] text-center text-xs text-[#6D685F] font-sans">
            Already have an account?{" "}
            <a
              href="/login"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/login");
              }}
              className="text-[#24211D] font-semibold underline hover:text-[#0070E0] ml-1 cursor-pointer transition-colors"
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
