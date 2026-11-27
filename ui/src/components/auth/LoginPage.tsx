"use client";
import React, { useState } from "react";
import { Eye, EyeOff, AlertCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { apiFetch } from "../../services/apiClient";
import { PipRobotCompanion } from "./PipRobotCompanion";

interface LoginPageProps {
  onNavigate: (path: string) => void;
  onLoginSuccess: (user: any) => void;
  nextUrl?: string;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onNavigate,
  onLoginSuccess,
  nextUrl = "/dashboard",
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Focus & Robot tracking states
  const [focusedField, setFocusedField] = useState<"email" | "password" | null>(null);
  const [isHoveringSubmit, setIsHoveringSubmit] = useState(false);

  // Validation & Error states
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Unverified email handling
  const [requiresVerification, setRequiresVerification] = useState(false);
  const [resendStatus, setResendStatus] = useState<string | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isResending, setIsResending] = useState(false);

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

  const validatePassword = (val: string): boolean => {
    if (!val) {
      setPasswordError("Please enter your password.");
      return false;
    }
    setPasswordError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setRequiresVerification(false);
    setResendStatus(null);

    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    if (!isEmailValid || !isPasswordValid) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiFetch("/api/auth/login/", {
        method: "POST",
        body: {
          email: email.trim().toLowerCase(),
          password,
          remember_me: rememberMe,
        },
      });

      if (!response.ok || !response.data?.success) {
        if (response.data?.requires_verification) {
          setRequiresVerification(true);
        }
        setErrorMessage(
          response.error ||
          response.data?.error ||
          "Incorrect email or password. Please try again."
        );
        setIsLoading(false);
        return;
      }

      setIsSuccess(true);
      setTimeout(() => {
        onLoginSuccess(response.data.user);
        onNavigate(nextUrl);
      }, 700);
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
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

  const handleResendVerification = async () => {
    if (resendCooldown > 0 || isResending) return;
    setIsResending(true);
    setResendStatus(null);
    try {
      const response = await apiFetch("/api/auth/resend-verification/", {
        method: "POST",
        body: { email: email.trim().toLowerCase() },
      });
      if (response.ok && response.data?.success) {
        setResendStatus("A fresh verification link has been sent to your email.");
        startResendTimer();
      } else {
        setResendStatus(
          response.error ||
          response.data?.error ||
          "Unable to resend verification link at this time."
        );
      }
    } catch {
      setResendStatus("Failed to send verification link. Check your connection.");
    } finally {
      setIsResending(false);
    }
  };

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
      <main className="w-full max-w-md mx-auto my-auto pt-24 sm:pt-28 pb-6 relative">
        <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#E5DED4] shadow-[0_16px_40px_rgba(37,35,31,0.06)] p-7 sm:p-9 relative z-10">
          
          {/* Pip Robot Companion peeking over top edge */}
          <PipRobotCompanion
            focusedField={focusedField}
            emailLength={email.length}
            hasError={Boolean(errorMessage || emailError || passwordError)}
            isLoading={isLoading}
            isSuccess={isSuccess}
            isHoveringSubmit={isHoveringSubmit}
          />

          {/* Card Header */}
          <div className="mb-7 text-left">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6D685F] mb-2 block font-sans select-none">
              MEMBER ACCESS
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-[#25231F] font-normal tracking-[-0.025em] leading-tight">
              Welcome back
            </h1>
            <p className="text-[#6D685F] text-sm mt-2 font-sans font-normal leading-relaxed">
              Sign in to manage and continue exploring your family&apos;s financial asset records.
            </p>
          </div>

          {/* Form-Level Error Message */}
          {errorMessage && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex flex-col gap-2 font-medium" role="alert">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{errorMessage}</span>
              </div>
              {requiresVerification && (
                <div className="mt-2 pt-2 border-t border-red-200/80">
                  <button
                    type="button"
                    onClick={handleResendVerification}
                    disabled={isResending || resendCooldown > 0}
                    className="text-[#1C1A17] font-semibold underline hover:text-black cursor-pointer disabled:opacity-50"
                  >
                    {isResending
                      ? "Sending link..."
                      : resendCooldown > 0
                      ? `Resend available in ${resendCooldown}s`
                      : "Resend verification email &rarr;"}
                  </button>
                  {resendStatus && (
                    <p className="text-[11px] text-[#6D685F] mt-1">{resendStatus}</p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {/* Email Address */}
            <div>
              <label htmlFor="login-email" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] block mb-1.5 font-sans">
                Email Address
              </label>
              <input
                id="login-email"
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
                placeholder="you@example.com"
                className={`w-full bg-[#FAF7F2] hover:bg-[#F5F0E8] focus:bg-white border ${
                  emailError ? "border-red-400 focus:border-red-600 focus:ring-red-500" : "border-[#DED7CD] focus:border-[#24211D] focus:ring-[#24211D]"
                } rounded-xl px-4 py-3 text-sm text-[#25231F] placeholder:text-[#9E988E] focus:outline-none focus:ring-1 transition-all font-sans`}
              />
              {emailError && (
                <p className="text-xs text-red-600 mt-1 font-sans">{emailError}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="login-password" className="text-xs font-semibold tracking-wider uppercase text-[#25231F] font-sans">
                  Password
                </label>
                <a
                  href="/forgot-password"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/forgot-password");
                  }}
                  className="text-xs text-[#6D685F] hover:text-[#24211D] underline font-medium cursor-pointer transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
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
                  placeholder="••••••••••••"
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
              {passwordError && (
                <p className="text-xs text-red-600 mt-1 font-sans">{passwordError}</p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center my-1">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#DED7CD] bg-[#FAF7F2] text-[#24211D] focus:ring-[#24211D] cursor-pointer accent-[#24211D]"
                />
                <span className="text-xs text-[#6D685F] font-sans font-medium select-none">
                  Keep me signed in
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              onMouseEnter={() => setIsHoveringSubmit(true)}
              onMouseLeave={() => setIsHoveringSubmit(false)}
              className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#24211D] hover:bg-[#38342F] text-[#F7F4EE] font-sans font-medium text-xs sm:text-sm tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 select-none"
            >
              <span>{isLoading ? "Signing in..." : "Sign In"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Link to Registration */}
          <div className="mt-6 pt-5 border-t border-[#E8E2D8] text-center text-xs text-[#6D685F] font-sans">
            Don&apos;t have an account?{" "}
            <a
              href="/register"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/register");
              }}
              className="text-[#24211D] font-semibold underline hover:text-black ml-1 cursor-pointer transition-colors"
            >
              Create one &rarr;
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
