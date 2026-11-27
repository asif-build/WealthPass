import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Check, Lock, AlertCircle, ArrowRight, FileText, ChevronRight, Landmark, KeyRound } from "lucide-react";
import { defaultVerificationProvider } from "../../services/IdentityVerificationProvider";
import type { VerificationResult } from "../../services/IdentityVerificationProvider";

interface VerifyPageProps {
  onVerificationComplete: (result: VerificationResult) => void;
  onNavigateHome: () => void;
}

export function VerifyPage({ onVerificationComplete, onNavigateHome }: VerifyPageProps) {
  const [selectedProvider, setSelectedProvider] = useState<string>("OFFICIAL_MANUAL_PROCESS");
  const [last4Input, setLast4Input] = useState("4821");
  const [consentGiven, setConsentGiven] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);

  const handleExecuteVerify = async () => {
    if (!consentGiven) {
      setError("Informed user consent is mandatory prior to identity verification.");
      return;
    }
    setError(null);
    setIsVerifying(true);

    try {
      const res = await defaultVerificationProvider.verifyIdentity({
        identifierInput: last4Input,
        consentGiven: true,
        provider: selectedProvider
      });
      if (!res.success && res.error) {
        setError(res.error);
      }
      setVerificationResult(res);
    } catch (err: any) {
      setError(err?.message || "Verification request could not be processed. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#24211D] font-sans selection:bg-[#E4DDD2]">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#1C1A17] text-[#EDE7DF] border-b border-[#2E2A24] px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateHome}
              className="text-xs text-[#D5CEC4] hover:text-white transition-colors flex items-center gap-1.5 group cursor-pointer font-medium"
            >
              <span className="group-hover:text-white">← Home</span>
            </button>
            <span className="text-[#38332B]">/</span>
            <span className="text-xs font-mono uppercase tracking-wider text-white">Identity Verification</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#38332B] bg-[#25221E] text-white text-xs font-mono font-medium">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            Statutory Data Minimization
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 lg:py-16">
        {/* Editorial Subtitle & Hero */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DDD2] text-xs font-mono tracking-widest uppercase text-[#625D55] font-medium mb-4">
            <Shield className="w-3.5 h-3.5 text-[#1C1A17]" /> Safe &amp; Private
          </div>
          <h1 className="font-headline text-3xl sm:text-5xl font-normal tracking-tight text-[#1C1A17] mb-4">
            Claimant Identity Verification
          </h1>
          <p className="text-[#625D55] text-sm sm:text-base leading-relaxed font-sans">
            Verify claimant identity safely without storing full Aadhaar numbers, biometric payloads, or private OTPs.
          </p>
        </motion.div>

        {/* Essential Statutory Separation Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          <div className="p-4 rounded-xl border border-[#E4DDD2] bg-white text-xs shadow-sm">
            <span className="text-[#1C1A17] font-mono font-semibold block mb-1">RULE 01</span>
            <div className="font-semibold text-[#1C1A17] mb-1">Phone ≠ Identity</div>
            <p className="text-[#625D55] leading-relaxed">Phone OTP confirms possession of SIM, never legal identity or entitlement.</p>
          </div>
          <div className="p-4 rounded-xl border border-[#E4DDD2] bg-white text-xs shadow-sm">
            <span className="text-[#1C1A17] font-mono font-semibold block mb-1">RULE 02</span>
            <div className="font-semibold text-[#1C1A17] mb-1">Identity ≠ Kinship</div>
            <p className="text-[#625D55] leading-relaxed">Government ID proves who you are, but does not prove family relationship to the deceased.</p>
          </div>
          <div className="p-4 rounded-xl border border-[#E4DDD2] bg-white text-xs shadow-sm">
            <span className="text-[#1C1A17] font-mono font-semibold block mb-1">RULE 03</span>
            <div className="font-semibold text-[#1C1A17] mb-1">Kinship ≠ Entitlement</div>
            <p className="text-[#625D55] leading-relaxed">Legal entitlement is established only by official nomination, succession decree, or statutory class.</p>
          </div>
        </div>

        {!verificationResult ? (
          /* Step 1: Verification Gateway Card */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-[#E4DDD2] rounded-2xl p-6 sm:p-10 shadow-sm relative overflow-hidden text-[#1C1A17]"
          >
            <div className="space-y-8">
              {/* Provider Selection */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-[#404854] font-bold mb-3">
                  Select Authorized Verification Channel
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProvider("OFFICIAL_MANUAL_PROCESS")}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedProvider === "OFFICIAL_MANUAL_PROCESS"
                        ? "border-[#0070E0] bg-[#EAF5FF] shadow-sm"
                        : "border-[#D9E2EC] bg-[#F5F7FA] hover:border-[#0070E0]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-[#050505] flex items-center gap-2">
                        <Landmark className="w-4 h-4 text-[#0070E0]" />
                        In-Person Institutional KYC
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 font-semibold">
                        STANDARD
                      </span>
                    </div>
                    <p className="text-xs text-[#404854] mt-1">
                      Standard RBI &amp; IRDAI statutory verification conducted at bank or insurer branch with physical OVD.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProvider("SETU_AA_IDENTITY")}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedProvider === "SETU_AA_IDENTITY"
                        ? "border-[#0070E0] bg-[#EAF5FF] shadow-sm"
                        : "border-[#D9E2EC] bg-[#F5F7FA] hover:border-[#0070E0]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-[#050505] flex items-center gap-2">
                        <KeyRound className="w-4 h-4 text-[#0070E0]" />
                        Setu Account Aggregator
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-300 font-semibold">
                        AA GATEWAY
                      </span>
                    </div>
                    <p className="text-xs text-[#404854] mt-1">
                      Cryptographic consent verification via RBI-regulated Account Aggregator framework.
                    </p>
                  </button>
                </div>
              </div>

              {/* Masked Identifier Entry */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-[#404854] font-bold mb-2">
                  Last 4 Digits of Officially Valid ID
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex-1 flex items-center bg-[#F5F7FA] border border-[#D9E2EC] rounded-xl px-4 py-3.5 text-lg font-mono tracking-wider focus-within:border-[#0070E0] focus-within:bg-white transition-colors">
                    <span className="text-[#404854]/50 select-none mr-2 font-medium">XXXX  XXXX</span>
                    <input
                      type="text"
                      maxLength={4}
                      value={last4Input}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        setLast4Input(val);
                      }}
                      className="bg-transparent border-none outline-none text-[#050505] font-bold w-16 tracking-widest placeholder-[#404854]/40"
                      placeholder="4821"
                    />
                  </div>
                </div>
                <p className="text-xs text-[#404854] mt-2 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#0070E0]" />
                  Data Minimization Guarantee: Only last 4 digits are accepted. Full 12-digit numbers are rejected.
                </p>
              </div>

              {/* Informed Consent Checkbox */}
              <div className="pt-2 border-t border-[#D9E2EC]">
                <label className="flex items-start gap-3.5 cursor-pointer select-none group">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-[#D9E2EC] text-[#0070E0] focus:ring-[#0070E0] cursor-pointer accent-[#0070E0]"
                  />
                  <span className="text-sm text-[#050505] leading-relaxed">
                    I grant informed consent for claimant identity verification solely for tracing eligible unclaimed family assets across statutory discovery registries.
                  </span>
                </label>
              </div>

              {error && (
                <div className="p-3.5 rounded-lg bg-red-50 border border-red-300 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="button"
                  onClick={handleExecuteVerify}
                  disabled={isVerifying}
                  className="w-full sm:w-auto flex-1 py-3.5 px-8 rounded-full bg-[#0070E0] hover:bg-[#003087] text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isVerifying ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Connecting to Authorized Gateway...
                    </>
                  ) : (
                    <>
                      Verify Claimant Identity
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Step 2: Verification Receipt */
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-[#D9E2EC] rounded-2xl p-6 sm:p-10 shadow-sm relative overflow-hidden text-[#050505]"
          >
            {/* Header Badge */}
            <div className="flex items-center justify-between pb-6 border-b border-[#D9E2EC] mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700">
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#050505] tracking-tight">IDENTITY VERIFICATION RECORDED</h2>
                  <p className="text-xs text-[#404854]">{verificationResult.provider}</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-100 border border-emerald-300 text-emerald-800 font-bold">
                STATUS: {verificationResult.status}
              </span>
            </div>

            {/* Receipt Summary Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC]">
                <div className="text-xs font-mono text-[#404854] uppercase tracking-widest mb-1 font-bold">Reference Code</div>
                <div className="text-base font-mono text-[#0070E0] font-bold">{verificationResult.reference}</div>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC]">
                <div className="text-xs font-mono text-[#404854] uppercase tracking-widest mb-1 font-bold">Masked Identifier</div>
                <div className="text-base font-mono text-[#050505] font-bold">{verificationResult.maskedIdentifier}</div>
              </div>
            </div>

            {verificationResult.guidance && (
              <div className="mb-8 p-4 rounded-xl border border-[#D9E2EC] bg-[#F5F7FA] text-xs text-[#404854] leading-relaxed">
                <strong className="text-[#050505] block mb-1">Statutory Guidance:</strong>
                {verificationResult.guidance}
              </div>
            )}

            {/* Data Minimization Guarantees */}
            <div className="mb-8 p-5 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC]">
              <div className="text-xs font-mono text-[#404854] uppercase tracking-widest mb-3 flex items-center justify-between font-bold">
                <span>Data Protection Guarantees</span>
                <span className="text-emerald-700 text-[11px] font-bold">Active Minimization</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#050505]">
                {verificationResult.dataProtectionGuarantees.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Purpose */}
            <div className="mb-8 text-xs text-[#404854] leading-relaxed border-t border-[#D9E2EC] pt-4 flex items-start gap-2">
              <FileText className="w-4 h-4 text-[#0070E0] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#050505]">Authorized Purpose: </strong>
                Identity credentialing for statutory asset discovery. Next step: Statutory Relationship Verification.
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6 border-t border-[#E4DDD2] flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setVerificationResult(null)}
                className="text-xs text-[#625D55] hover:text-[#1C1A17] font-medium transition-colors cursor-pointer"
              >
                ← Change Verification Channel
              </button>

              <button
                type="button"
                onClick={() => onVerificationComplete(verificationResult)}
                className="w-full sm:w-auto py-3 px-7 rounded-xl bg-[#1C1A17] hover:bg-black text-white font-medium text-xs sm:text-sm tracking-wide uppercase transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer active:scale-[0.98]"
              >
                <span>Proceed to Relationship Verification</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
