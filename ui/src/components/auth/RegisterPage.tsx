"use client";
import React, { useState, useMemo } from "react";
import { Eye, EyeOff, Check, AlertCircle, ArrowRight, ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import { apiFetch } from "../../services/apiClient";
import { PipRobotCompanion } from "./PipRobotCompanion";

interface RegisterPageProps {
  onNavigate: (path: string) => void;
}

export function validateAndNormalizeIndianPhone(phone: string): {
  isValid: boolean;
  normalized: string;
  error: string | null;
} {
  const errorMsg = "Please enter a valid 10-digit Indian mobile number.";
  if (!phone || typeof phone !== "string") {
    return { isValid: false, normalized: "", error: errorMsg };
  }

  const trimmed = phone.trim();
  if (!trimmed) {
    return { isValid: false, normalized: "", error: errorMsg };
  }

  // Reject if contains non-allowed characters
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
  // Field values
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Show/Hide password toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Focus tracking for Pip Robot companion
  const [focusedField, setFocusedField] = useState<"name" | "email" | "phone" | "password" | "confirm_password" | null>(null);
  const [isHoveringSubmit, setIsHoveringSubmit] = useState(false);

  // Field inline errors
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null);

  // Form submission state
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Success & Verification State
  const [isSuccess, setIsSuccess] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resendStatus, setResendStatus] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);

  // Password criteria check
  const hasMinLength = password.length >= 12;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);
  const passwordsMatch = password.length > 0 && confirmPassword.length > 0 && password === confirmPassword;

  // Password Strength Meter calculation
  const passwordStrength = useMemo(() => {
    if (!password) return { label: "", score: 0, color: "bg-transparent", textClass: "" };

    let score = 0;
    if (password.length >= 12) score += 1;
    if (password.length >= 15) score += 1;
    if (hasUpper && hasLower) score += 1;
    if (hasNumber) score += 1;
    if (hasSpecial) score += 1;

    // Detect easily guessable repetitive strings or sequences
    if (/(.)\1{2,}/.test(password) || /12345|qwerty|password|admin/i.test(password)) {
      score = Math.max(1, score - 2);
    }

    if (score <= 2) {
      return { label: "Weak", score: 1, color: "bg-red-500", textClass: "text-red-600" };
    }
    if (score === 3) {
      return { label: "Fair", score: 2, color: "bg-amber-500", textClass: "text-amber-600" };
    }
    if (score === 4) {
      return { label: "Strong", score: 3, color: "bg-blue-600", textClass: "text-blue-600" };
    }
    return { label: "Very Strong", score: 4, color: "bg-emerald-600", textClass: "text-emerald-700 font-semibold" };
  }, [password, hasUpper, hasLower, hasNumber, hasSpecial]);

  // Validations
  const validateName = (val: string): boolean => {
    const trimmed = val.trim();
    if (!trimmed) {
      setNameError("Please enter your full name.");
      return false;
    }
    if (trimmed.length < 2) {
      setNameError("Full name must be at least 2 characters.");
      return false;
    }
    if (trimmed.length > 100) {
      setNameError("Full name must be 100 characters or fewer.");
      return false;
    }
    setNameError(null);
    return true;
  };

  const validateEmail = (val: string): boolean => {
    const trimmed = val.trim();
    if (!trimmed) {
      setEmailError("Please enter your email address.");
      return false;
    }
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    if (!emailRegex.test(trimmed)) {
      setEmailError("Please enter a valid email address (e.g. name@domain.com).");
      return false;
    }
    setEmailError(null);
    return true;
  };

  const validatePhone = (val: string): boolean => {
    const phoneCheck = validateAndNormalizeIndianPhone(val);
    if (!phoneCheck.isValid) {
      setPhoneError(phoneCheck.error || "Please enter a valid 10-digit Indian mobile number.");
      return false;
    }
    setPhoneError(null);
    return true;
  };

  const validatePassword = (val: string): boolean => {
    if (!val) {
      setPasswordError("Please create a password.");
      return false;
    }
    if (val.length < 12) {
      setPasswordError("Password must be at least 12 characters.");
      return false;
    }
    if (!hasUpper || !hasLower || !hasNumber || !hasSpecial) {
      setPasswordError("Password must meet all complexity requirements.");
      return false;
    }
    setPasswordError(null);
    return true;
  };

  const validateConfirmPassword = (val: string): boolean => {
    if (!val) {
      setConfirmPasswordError("Please confirm your password.");
      return false;
    }
    if (val !== password) {
      setConfirmPasswordError("Passwords do not match.");
      return false;
    }
    setConfirmPasswordError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const isNameValid = validateName(fullName);
    const isEmailValid = validateEmail(email);
    const isPhoneValid = validatePhone(phone);
    const isPasswordValid = validatePassword(password);
    const isConfirmValid = validateConfirmPassword(confirmPassword);

    if (!isNameValid || !isEmailValid || !isPhoneValid || !isPasswordValid || !isConfirmValid) {
      return;
    }

    const phoneCheck = validateAndNormalizeIndianPhone(phone);
    if (!phoneCheck.isValid) {
      setPhoneError(phoneCheck.error);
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
          password: password,
          confirm_password: confirmPassword,
          terms_accepted: true,
          privacy_acknowledged: true,
        },
      });

      if (!response.ok || !response.data?.success) {
        setErrorMessage(
          response.error ||
          response.data?.error ||
          "Registration could not be completed. Please review your details and try again."
        );
        setIsLoading(false);
        return;
      }

      setRegisteredEmail(email.trim().toLowerCase());
      setIsSuccess(true);
      startResendTimer();
    } catch {
      setErrorMessage("Network error occurred. Please check your internet connection.");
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
    if (resendCooldown > 0 || isResending) return;
    setIsResending(true);
    setResendStatus(null);
    try {
      const res = await apiFetch("/api/auth/resend-verification/", {
        method: "POST",
        body: { email: registeredEmail },
      });
      if (res.ok && res.data?.success) {
        setResendStatus("A new verification link has been sent to your email.");
        startResendTimer();
      } else {
        setResendStatus(res.error || res.data?.error || "Unable to resend at this moment.");
      }
    } catch {
      setResendStatus("Failed to resend. Check your connection.");
    } finally {
      setIsResending(false);
    }
  };

  // SUCCESS / VERIFICATION SCREEN
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] text-[#25231F] flex flex-col justify-between py-6 sm:py-8 px-4 sm:px-6 lg:px-8 selection:bg-[#25231F] selection:text-[#F5F0E8]">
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
            <span>Go to Sign In</span>
          </button>
        </header>

        {/* Verification Card */}
        <main className="w-full max-w-md mx-auto my-auto py-8">
          <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#E5DED4] shadow-[0_16px_40px_rgba(37,35,31,0.06)] p-7 sm:p-9 text-center">
            <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border border-[#E5DED4] flex items-center justify-center mx-auto mb-5 text-[#24211D] shadow-sm">
              <Mail className="w-6 h-6" />
            </div>

            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D685F] mb-2 block font-sans select-none">
              VERIFICATION REQUIRED
            </span>

            <h1 className="font-headline text-2xl sm:text-3xl text-[#25231F] font-normal tracking-[-0.025em] leading-tight mb-3">
              Verify your email
            </h1>

            <p className="text-[#6D685F] text-sm leading-relaxed mb-6 font-sans">
              Your account has been created. We&apos;ve sent a verification link to <strong className="text-[#25231F] font-semibold">{registeredEmail}</strong>. Please check your inbox and verify your email to continue.
            </p>

            <div className="bg-[#FAF7F2] border border-[#E8E2D8] rounded-2xl p-4 mb-6 text-left">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#24211D] shrink-0 mt-0.5" />
                <div className="text-xs text-[#6D685F] leading-relaxed">
                  <span className="font-semibold text-[#25231F] block mb-0.5">Fintech Security Notice</span>
                  To protect your family&apos;s financial asset records and statutory recovery claims, accounts require verified email authorization before accessing confidential registry search results.
                </div>
              </div>
            </div>

            {/* Resend actions */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending || resendCooldown > 0}
                className="w-full py-3.5 px-6 rounded-full border border-[#DED7CD] hover:border-[#24211D] bg-white text-[#24211D] font-sans font-semibold text-xs tracking-wider uppercase transition-all cursor-pointer disabled:opacity-50"
              >
                {isResending
                  ? "Sending link..."
                  : resendCooldown > 0
                  ? `Resend available in ${resendCooldown}s`
                  : "Resend verification email"}
              </button>

              {resendStatus && (
                <p className="text-xs text-[#6D685F] font-sans mt-2">{resendStatus}</p>
              )}

              <button
                type="button"
                onClick={() => onNavigate("/login")}
                className="w-full py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 select-none"
              >
                <span>Return to Sign In</span>
                <ArrowRight className="w-4 h-4" />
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

  // REGISTRATION FORM
  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#25231F] flex flex-col justify-between py-6 sm:py-8 px-4 sm:px-6 lg:px-8 selection:bg-[#25231F] selection:text-[#F5F0E8]">
      {/* Top Header */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between pb-4">
        {/* WealthPass Logo with Solid Black Background Box */}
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
          onClick={() => onNavigate("/")}
          className="group flex items-center gap-2 text-xs uppercase tracking-wider text-[#6D685F] hover:text-[#24211D] font-medium transition-colors cursor-pointer py-1.5 px-3 rounded-full border border-[#DED7CD] hover:border-[#24211D]"
          aria-label="Back to home"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to home</span>
        </button>
      </header>

      {/* Main Centered Card with Pip Companion */}
      <main className="w-full max-w-lg mx-auto my-auto pt-24 sm:pt-28 pb-6 relative">
        <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#E5DED4] shadow-[0_16px_40px_rgba(37,35,31,0.06)] p-7 sm:p-9 relative z-10">
          
          {/* Pip Robot Companion peeking over top edge */}
          <PipRobotCompanion
            focusedField={focusedField}
            emailLength={email.length}
            hasError={Boolean(errorMessage || nameError || emailError || phoneError || passwordError || confirmPasswordError)}
            isLoading={isLoading}
            isSuccess={isSuccess}
            isHoveringSubmit={isHoveringSubmit}
          />

          {/* Card Header */}
          <div className="mb-6 text-left">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D685F] mb-2 block font-sans select-none">
              NEW ACCOUNT REGISTRATION
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-[#25231F] font-normal tracking-[-0.025em] leading-tight">
              Create your account
            </h1>
            <p className="text-[#6D685F] text-sm mt-2 font-sans font-normal leading-relaxed">
              Begin discovering and securing your family&apos;s unclaimed financial assets across India&apos;s statutory registries.
            </p>
          </div>

          {/* Form-level error */}
          {errorMessage && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5 font-medium" role="alert">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{errorMessage}</span>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            
            {/* 1. Full Name */}
            <div>
              <label htmlFor="reg-name" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onFocus={() => setFocusedField("name")}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (nameError) validateName(e.target.value);
                }}
                onBlur={(e) => {
                  setFocusedField(null);
                  validateName(e.target.value);
                }}
                placeholder="Enter your full name"
                className={`w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border ${
                  nameError ? "border-red-400 focus:border-red-600 focus:ring-red-500" : "border-[#DED7CD] focus:border-[#24211D] focus:ring-[#24211D]"
                } rounded-xl px-4 py-3 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 transition-all font-sans`}
              />
              {nameError && (
                <p className="text-xs text-red-600 mt-1 font-sans">{nameError}</p>
              )}
            </div>

            {/* 2. Email Address */}
            <div>
              <label htmlFor="reg-email" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onFocus={() => setFocusedField("email")}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) validateEmail(e.target.value);
                }}
                onBlur={(e) => {
                  setFocusedField(null);
                  validateEmail(e.target.value);
                }}
                placeholder="Enter your email address"
                className={`w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border ${
                  emailError ? "border-red-400 focus:border-red-600 focus:ring-red-500" : "border-[#DED7CD] focus:border-[#24211D] focus:ring-[#24211D]"
                } rounded-xl px-4 py-3 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 transition-all font-sans`}
              />
              {emailError && (
                <p className="text-xs text-red-600 mt-1 font-sans">{emailError}</p>
              )}
            </div>

            {/* 3. Mobile Number (India-first with +91) */}
            <div>
              <label htmlFor="reg-phone" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Mobile Number
              </label>
              <div className="relative flex rounded-xl border border-[#DED7CD] focus-within:border-[#24211D] focus-within:ring-1 focus-within:ring-[#24211D] bg-[#FAF7F2] hover:bg-[#F5F0E8] focus-within:bg-white transition-all overflow-hidden">
                <div className="flex items-center gap-1.5 px-3 py-3 bg-[#EFE9DF] border-r border-[#DED7CD] text-[#25231F] text-xs font-semibold font-mono select-none">
                  <span>🇮🇳</span>
                  <span>+91</span>
                </div>
                <input
                  id="reg-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onFocus={() => setFocusedField("phone")}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (phoneError) validatePhone(e.target.value);
                  }}
                  onBlur={(e) => {
                    setFocusedField(null);
                    validatePhone(e.target.value);
                  }}
                  placeholder="Enter your mobile number"
                  className="w-full px-4 py-3 text-sm text-[#25231F] placeholder:text-[#9E988E] bg-transparent focus:outline-none font-sans"
                />
              </div>
              {phoneError ? (
                <p className="text-xs text-red-600 mt-1 font-sans">{phoneError}</p>
              ) : (
                <p className="text-[11px] text-[#8C8275] mt-1 font-sans">
                  Enter 10-digit Indian mobile number. Stored securely and kept unverified until OTP confirmation.
                </p>
              )}
            </div>

            {/* 4. Create Password */}
            <div>
              <label htmlFor="reg-password" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Create Password
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={password}
                  onFocus={() => setFocusedField("password")}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) validatePassword(e.target.value);
                  }}
                  onBlur={(e) => {
                    setFocusedField(null);
                    validatePassword(e.target.value);
                  }}
                  placeholder="Create a strong password"
                  className={`w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border ${
                    passwordError ? "border-red-400 focus:border-red-600 focus:ring-red-500" : "border-[#DED7CD] focus:border-[#24211D] focus:ring-[#24211D]"
                  } rounded-xl px-4 py-3 pr-11 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 transition-all font-sans`}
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

              {/* Real-time Password Strength Meter */}
              {password.length > 0 && (
                <div className="mt-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="text-[#6D685F]">Password Strength:</span>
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

              {/* Real-time Requirements Checklist */}
              <div className="mt-3 p-3 bg-[#FAF7F2] border border-[#E8E2D8] rounded-xl space-y-1.5 text-xs text-[#6D685F] font-sans">
                <span className="font-semibold text-[#25231F] block text-[11px] uppercase tracking-wider mb-1">
                  Password Requirements:
                </span>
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
                    <span>One special character (!@#$%^&*...)</span>
                  </div>
                </div>
              </div>

              {passwordError && (
                <p className="text-xs text-red-600 mt-1 font-sans">{passwordError}</p>
              )}
            </div>

            {/* 5. Confirm Password */}
            <div>
              <label htmlFor="reg-confirm" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="reg-confirm"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onFocus={() => setFocusedField("confirm_password")}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (confirmPasswordError) validateConfirmPassword(e.target.value);
                  }}
                  onBlur={(e) => {
                    setFocusedField(null);
                    validateConfirmPassword(e.target.value);
                  }}
                  placeholder="Re-enter your password"
                  className={`w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border ${
                    confirmPasswordError ? "border-red-400 focus:border-red-600 focus:ring-red-500" : "border-[#DED7CD] focus:border-[#24211D] focus:ring-[#24211D]"
                  } rounded-xl px-4 py-3 pr-11 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 transition-all font-sans`}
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

            {/* Terms & Privacy Policy Acknowledgment */}
            <p className="text-xs text-[#6D685F] leading-relaxed mt-1 font-sans">
              By creating an account, you agree to our{" "}
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/terms");
                }}
                className="text-[#24211D] font-medium underline hover:text-black cursor-pointer"
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/privacy-policy");
                }}
                className="text-[#24211D] font-medium underline hover:text-black cursor-pointer"
              >
                Privacy Policy
              </a>.
            </p>

            {/* Primary CTA Button */}
            <button
              type="submit"
              disabled={isLoading}
              onMouseEnter={() => setIsHoveringSubmit(true)}
              onMouseLeave={() => setIsHoveringSubmit(false)}
              className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 select-none"
            >
              <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Link to Login */}
          <div className="mt-6 pt-5 border-t border-[#E8E2D8] text-center text-xs text-[#6D685F] font-sans">
            Already have an account?{" "}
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
