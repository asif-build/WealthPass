import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, CheckCircle2, Download } from "lucide-react";
import type { DiscoveredAssetItem } from "../../services/AssetDiscoveryEngine";
import type { VerificationResult } from "../../services/IdentityVerificationProvider";
import { WealthPassProcessingPanel } from "../processing/WealthPassProcessingPanel";
import { apiFetch } from "../../services/apiClient";
import { ClaimCompletionModal } from "./ClaimCompletionModal";

interface ClaimPreparationViewProps {
  selectedAsset: DiscoveredAssetItem | null;
  verificationResult: VerificationResult;
  relationshipData: {
    relationship: string;
    claimantName: string;
    deceasedName: string;
    consentGranted: boolean;
  };
  onNavigateDiscovery: () => void;
  onNavigateHome: () => void;
}

interface ChecklistItem {
  id: string;
  name: string;
  description: string;
  status: "COMPLETED" | "IN_PROGRESS" | "PENDING";
}

export function ClaimPreparationView({
  selectedAsset,
  verificationResult,
  relationshipData,
  onNavigateDiscovery,
  onNavigateHome
}: ClaimPreparationViewProps) {
  // Fallback asset if navigated directly to /claim
  const asset: DiscoveredAssetItem = selectedAsset || {
    id: "AST-INS-9821",
    assetType: "Life Insurance",
    institution: "Life Insurance Corporation of India (LIC)",
    sourceId: "IRDAI_BIMA_BHAROSA",
    sourceName: "IRDAI / Insurer discovery pathway",
    potentialValue: "₹1,82,450",
    numericValue: 182450,
    matchSignals: ["Policyholder name", "Date of birth", "Permitted identifier"],
    confidence: "HIGH",
    status: "POTENTIAL MATCH",
    isDemo: true,
    demoLabel: "PROTOTYPE RESULT",
    disclaimer: "This result does not establish ownership. The relevant insurer must verify the claimant before any payment or transfer.",
    whatHappensNext: "Submit death certificate, claim Form 3783, and bank mandate to the servicing branch for transmission review.",
    howFound: {
      source: "IRDAI Bima Bharosa & Insurer discovery pathway",
      steps: [],
      dataUsed: ["Deceased name: Arun Mehta", "Permitted identifier check", "Claimant relationship: Son"],
      dataNotStored: ["Full Aadhaar", "Biometrics", "Private policy documents"]
    }
  };

  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    {
      id: "doc-id",
      name: "Claimant Identity Verification Token",
      description: `Verified reference: ${verificationResult.reference} (Zero-Knowledge token)`,
      status: "COMPLETED"
    },
    {
      id: "doc-death",
      name: "Original Death Certificate",
      description: "Certified death certificate issued by local municipal registrar",
      status: "COMPLETED"
    },
    {
      id: "doc-nominee",
      name: "Nominee Proof / Legal Heir Certificate / NOC",
      description: "Statutory proof of kinship or succession rights",
      status: "IN_PROGRESS"
    },
    {
      id: "doc-form",
      name: "Institution-Specific Claim Form (Form 3783 / Form 14)",
      description: "Pre-filled claim declaration for the custodian institution",
      status: "PENDING"
    },
    {
      id: "doc-bank",
      name: "Claimant Bank Mandate & Cancelled Cheque",
      description: "Direct credit mandate under the claimant's legal name",
      status: "PENDING"
    }
  ]);

  const [dossierGenerated, setDossierGenerated] = useState(false);
  const [isCompletionModalOpen, setIsCompletionModalOpen] = useState(false);
  const [isPreparingDossier, setIsPreparingDossier] = useState(false);
  const [prepStatus, setPrepStatus] = useState<"working" | "done" | "error">("working");
  const [prepError, setPrepError] = useState<string | null>(null);

  const handleGenerateDossier = async () => {
    setIsPreparingDossier(true);
    setPrepStatus("working");
    setPrepError(null);

    try {
      const res = await apiFetch<{
        success: boolean;
        checklist: Array<{ id: string; name: string; status: string }>;
        milestones: Array<{ step: string; name: string; status: string }>;
        legal_notice: string;
      }>(`/api/claim-preparation/${asset.id}/`);

      if (res.ok && res.data?.success) {
        if (res.data.checklist && res.data.checklist.length > 0) {
          setChecklist(prev =>
            res.data!.checklist.map(item => {
              const match = prev.find(p => p.id === item.id);
              return {
                id: item.id,
                name: item.name,
                description: match?.description || "Institutional recovery compliance requirement.",
                status: (item.status as "COMPLETED" | "IN_PROGRESS" | "PENDING") || "PENDING"
              };
            })
          );
        }
        setPrepStatus("done");
        setDossierGenerated(true);
        setIsCompletionModalOpen(true);
      } else {
        setPrepStatus("error");
        setPrepError(res.error || "Unable to retrieve claim guidelines from institutional gateway.");
      }
    } catch {
      setPrepStatus("error");
      setPrepError("Network error while assembling recovery dossier.");
    }
  };

  const toggleCheck = (id: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === "COMPLETED" ? "PENDING" : "COMPLETED";
        return { ...item, status: nextStatus };
      }
      return item;
    }));
  };

  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#24211D] font-sans selection:bg-[#E4DDD2]">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#1C1A17] text-[#EDE7DF] border-b border-[#2E2A24] px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateDiscovery}
              className="text-xs text-[#D5CEC4] hover:text-white transition-colors flex items-center gap-1.5 group cursor-pointer font-medium"
            >
              <span className="group-hover:text-white">← Discovery</span>
            </button>
            <span className="text-[#38332B]">/</span>
            <span className="text-xs font-mono uppercase tracking-wider text-white">Claim Preparation Dossier</span>
          </div>

          <div className="text-xs font-mono text-[#108043] bg-[#EAF5EC] px-2.5 py-1 rounded-full border border-[#D1EBD6] flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            TOKEN: {verificationResult.reference}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 lg:py-16 space-y-10">
        {/* Editorial Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DDD2] text-xs font-mono tracking-widest uppercase text-[#625D55] font-medium mb-3">
            <FileText className="w-3.5 h-3.5 text-[#1C1A17]" /> Statutory Claim Preparation
          </div>
          <h1 className="font-headline text-3xl sm:text-5xl font-normal tracking-tight text-[#1C1A17] mb-3">
            Claim Preparation Dossier
          </h1>
          <p className="text-[#625D55] text-sm sm:text-base leading-relaxed font-sans">
            Organizing required documents and decision paths before institutional submission. WealthPass does not hold your funds—we prepare you for official recovery.
          </p>
        </motion.div>

        {/* Selected Asset Header Card */}
        <div className="bg-white border border-[#E4DDD2] rounded-2xl p-6 sm:p-8 shadow-sm text-[#1C1A17]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4DDD2]">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C8275] font-semibold">
                Selected Potential Asset
              </span>
              <h2 className="text-xl font-semibold text-[#1C1A17] mt-0.5">{asset.institution}</h2>
              <p className="text-xs text-[#625D55] mt-0.5">{asset.assetType} — Source: {asset.sourceName}</p>
            </div>

            <div className="sm:text-right">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C8275] font-semibold block">
                Estimated Pool
              </span>
              <span className="text-2xl font-semibold text-[#1C1A17] tabular-nums">
                {asset.potentialValue}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-xs">
            <div>
              <span className="text-[#404854] font-mono uppercase block mb-1 font-bold">Claimant Name</span>
              <span className="text-[#050505] font-semibold">{relationshipData.claimantName}</span>
            </div>
            <div>
              <span className="text-[#404854] font-mono uppercase block mb-1 font-bold">Declared Relationship</span>
              <span className="text-[#0070E0] font-bold">{relationshipData.relationship} of {relationshipData.deceasedName}</span>
            </div>
            <div>
              <span className="text-[#404854] font-mono uppercase block mb-1 font-bold">Evidence Status</span>
              <span className="text-amber-800 font-mono font-bold bg-amber-100 px-2 py-0.5 rounded w-fit inline-block">Evidence Submitted</span>
            </div>
          </div>
        </div>

        {/* Claim Status Pipeline (Part 23) */}
        <div className="bg-white border border-[#D9E2EC] rounded-2xl p-6 sm:p-8 shadow-sm text-[#050505]">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#404854] font-bold mb-6">
            Institutional Recovery Pipeline
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
            {[
              { step: "01", label: "Potential Match", status: "completed" },
              { step: "02", label: "Evidence Collection", status: "current" },
              { step: "03", label: "Institution Review", status: "upcoming" },
              { step: "04", label: "Claim Submission", status: "upcoming" },
              { step: "05", label: "Settlement", status: "upcoming" }
            ].map((p, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border flex flex-col justify-between h-24 ${
                  p.status === "completed"
                    ? "bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold"
                    : p.status === "current"
                    ? "bg-[#EAF5FF] border-[#0070E0] text-[#0070E0] font-bold shadow-sm"
                    : "bg-[#F5F7FA] border-[#D9E2EC] text-[#404854]/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-base italic text-[#0070E0] font-bold">{p.step}</span>
                  {p.status === "completed" && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  {p.status === "current" && <span className="w-2 h-2 rounded-full bg-[#0070E0] animate-pulse" />}
                </div>
                <div className="font-bold text-[11px] leading-tight">{p.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Document Checklist (Part 23) */}
        <div className="bg-white border border-[#D9E2EC] rounded-2xl p-6 sm:p-8 shadow-sm text-[#050505]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#404854] font-bold">
              Document Checklist &amp; Requirements
            </h3>
            <span className="text-xs text-[#0070E0] font-mono font-semibold">
              Click item to toggle status
            </span>
          </div>

          <div className="space-y-3">
            {checklist.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className="p-4 rounded-xl bg-[#F5F7FA] border border-[#D9E2EC] hover:border-[#0070E0] transition-all flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                      item.status === "COMPLETED"
                        ? "bg-emerald-100 border-emerald-400 text-emerald-700"
                        : "border-[#D9E2EC] bg-white text-transparent"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <div>
                    <div className="text-sm font-bold text-[#050505]">{item.name}</div>
                    <div className="text-xs text-[#404854] mt-0.5">{item.description}</div>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono border shrink-0 font-bold ${
                  item.status === "COMPLETED"
                    ? "bg-emerald-100 border-emerald-300 text-emerald-800"
                    : item.status === "IN_PROGRESS"
                    ? "bg-amber-100 border-amber-300 text-amber-800"
                    : "bg-gray-100 border-gray-300 text-[#404854]"
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-[#D9E2EC] mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#404854]">
              {dossierGenerated
                ? "✓ Recovery dossier compiled with pre-filled forms."
                : "Assemble pre-filled submission pack for the custodian institution."}
            </div>

            <button
              type="button"
              disabled={isPreparingDossier && prepStatus === "working"}
              onClick={() => {
                if (dossierGenerated) {
                  setIsCompletionModalOpen(true);
                } else {
                  handleGenerateDossier();
                }
              }}
              className="w-full sm:w-auto py-2.5 px-6 rounded-full bg-[#0070E0] hover:bg-[#003087] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-sm"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              {dossierGenerated ? "View Completed Claim Dossier" : "Generate Pre-Filled Dossier Pack"}
            </button>
          </div>
        </div>

        {/* Processing Panel Container */}
        {isPreparingDossier && (
          <div className="my-8">
            <WealthPassProcessingPanel
              operation="CLAIM_PREPARATION"
              status={prepStatus}
              label={
                prepStatus === "working"
                  ? "Assembling statutory dossier"
                  : prepStatus === "done"
                  ? "Claim dossier compiled"
                  : "Assembly interrupted"
              }
              description={
                prepStatus === "working"
                  ? `Querying institutional guidelines and document requirements for ${asset.institution}...`
                  : prepStatus === "done"
                  ? `Statutory checklist and claim schedule ready for submission to ${asset.institution}.`
                  : (prepError || "Could not retrieve institutional requirements.")
              }
              subNotice="WealthPass prepares documentation based on custodian regulations. Institutional verification is required for release of assets."
              checklist={checklist.map(c => ({ id: c.id, name: c.name, status: c.status, required: true }))}
              errorMessage={prepError}
              onRetry={handleGenerateDossier}
              onCancel={() => setIsPreparingDossier(false)}
              onContinue={() => {
                setIsPreparingDossier(false);
                setIsCompletionModalOpen(true);
              }}
              continueLabel="Review Assembled Dossier"
            />
          </div>
        )}

        {/* Legal Disclaimer */}
        <div className="p-5 rounded-2xl bg-white border border-[#D9E2EC] text-xs text-[#404854] leading-relaxed text-center shadow-sm">
          <strong className="text-[#050505]">Statutory Notice: </strong>
          WealthPass provides recovery preparation and document automation. Final adjudication of entitlement is exclusively performed by the custodian institution ({asset.institution}) in compliance with applicable law.
        </div>

        {/* Navigation Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <button
            type="button"
            onClick={onNavigateDiscovery}
            className="text-xs text-[#0070E0] hover:text-[#003087] font-semibold transition-colors cursor-pointer"
          >
            ← Back to Discovered Assets
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="w-full sm:w-auto py-3 px-8 rounded-full bg-[#0070E0] hover:bg-[#003087] text-white font-bold text-xs transition-all shadow-md cursor-pointer"
          >
            Return to WealthPass Home
          </button>
        </div>
      </main>

      {/* Claim Success / Completion Modal with Glossy Blue Verification Badge */}
      <ClaimCompletionModal
        isOpen={isCompletionModalOpen}
        onClose={() => setIsCompletionModalOpen(false)}
        type="FORM_COMPLETE"
        caseReference={`WP-AST-${asset.id}`}
        institutionName={asset.institution}
        claimUrl="/print-forms/default/"
        onBackToDashboard={onNavigateHome}
      />
    </div>
  );
}
