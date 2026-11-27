"use client";

import React, { useState, useEffect } from "react";
import { X, Users, Plus, CheckCircle2, AlertCircle, Shield, Loader2, ArrowRight } from "lucide-react";
import { apiFetch } from "../../services/apiClient";

interface FamilyMember {
  id: string;
  claimant_name: string;
  deceased_name: string;
  relationship: string;
  status: string;
  evidence_status: string;
  supporting_documents: string[];
  created_at: string;
}

interface FamilyDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToDiscover?: () => void;
  onUserUpdated?: () => void;
}

export const FamilyDetailsModal: React.FC<FamilyDetailsModalProps> = ({
  isOpen,
  onClose,
  onNavigateToDiscover,
  onUserUpdated,
}) => {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // New family member form state
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [relativeName, setRelativeName] = useState("");
  const [relationship, setRelationship] = useState("Son");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const fetchFamilyMembers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await apiFetch<{
        success: boolean;
        family_members?: FamilyMember[];
      }>("/api/relationship/");

      if (res.ok && Array.isArray(res.data?.family_members)) {
        setFamilyMembers(res.data.family_members);
      } else {
        setError(res.error || "Unable to load family records.");
      }
    } catch {
      setError("Network error loading family details.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchFamilyMembers();
      setIsAddingNew(false);
      setRelativeName("");
      setFormError(null);
      setFormSuccess(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!relativeName.trim()) {
      setFormError("Please enter the family member's full name.");
      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    setFormSuccess(null);

    try {
      const res = await apiFetch<{
        success: boolean;
        relationship_id: string;
        message?: string;
      }>("/api/relationship/", {
        method: "POST",
        body: {
          deceased_name: relativeName.trim(),
          relationship: relationship,
        },
      });

      if (res.ok && res.data?.success) {
        setFormSuccess(`Family record for ${relativeName.trim()} created successfully.`);
        setRelativeName("");
        setIsAddingNew(false);
        fetchFamilyMembers();
        onUserUpdated?.();
      } else {
        setFormError(res.error || "Failed to record family member.");
      }
    } catch {
      setFormError("Network error while recording family member.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const s = (status || "").toUpperCase();
    if (s === "VERIFIED") {
      return {
        label: "Kinship Verified",
        style: "bg-emerald-50 text-emerald-800 border-emerald-200",
      };
    }
    if (s === "UNDER_REVIEW" || s === "EVIDENCE_SUBMITTED") {
      return {
        label: "Under Review",
        style: "bg-blue-50 text-blue-800 border-blue-200",
      };
    }
    return {
      label: "Documents Required",
      style: "bg-amber-50 text-amber-800 border-amber-200",
    };
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="family-details-title"
    >
      <div className="relative w-full max-w-2xl bg-[#F9F6F0] rounded-3xl border border-[#E4DDD2] shadow-2xl p-6 sm:p-8 space-y-6 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4DDD2] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EDE7DF] border border-[#E4DDD2] flex items-center justify-center text-[#24211D]">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 id="family-details-title" className="text-xl font-bold text-[#24211D] font-headline">
                Family &amp; Claimant Details
              </h2>
              <p className="text-xs text-[#625D55] mt-0.5">
                Maintain family members and declared relatives for asset recovery cases.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-black/5 text-[#625D55] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Legal Disclaimer Notice */}
        <div className="p-3.5 rounded-2xl bg-white border border-[#E4DDD2] flex items-start gap-3 text-xs text-[#625D55]">
          <Shield className="w-4 h-4 text-[#24211D] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Declared relationships structure statutory recovery filings. Formal legal entitlement requires institutional submission of civil succession documentation (Death Certificate, Kinship Proof, Legal Heir Certificate).
          </p>
        </div>

        {/* Feedback alerts */}
        {error && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {formSuccess && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{formSuccess}</span>
          </div>
        )}
        {formError && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        {/* Add new family member toggle form */}
        {isAddingNew ? (
          <form onSubmit={handleAddSubmit} className="p-5 rounded-2xl bg-[#F5F7FA] border border-[#D9E2EC] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-[#003087] font-bold">
                Add Family Member
              </span>
              <button
                type="button"
                onClick={() => setIsAddingNew(false)}
                className="text-xs text-[#545D68] hover:text-[#050505] font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#050505]">
                  Relative&apos;s Full Legal Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={relativeName}
                  onChange={(e) => setRelativeName(e.target.value)}
                  placeholder="e.g. Arun Mehta"
                  required
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D9E2EC] bg-white text-xs sm:text-sm outline-none focus:border-[#0070E0]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#050505]">
                  Your Relationship to Relative
                </label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D9E2EC] bg-white text-xs sm:text-sm outline-none focus:border-[#0070E0] cursor-pointer"
                >
                  <option value="Son">Son</option>
                  <option value="Daughter">Daughter</option>
                  <option value="Spouse">Spouse (Husband / Wife)</option>
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Brother">Brother</option>
                  <option value="Sister">Sister</option>
                  <option value="Grandson">Grandson</option>
                  <option value="Granddaughter">Granddaughter</option>
                  <option value="Legal Heir">Legal Heir / Representative</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingNew(false)}
                className="px-4 py-2 rounded-full border border-[#D9E2EC] text-xs font-semibold text-[#545D68] hover:bg-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#24211D] hover:bg-[#111111] text-white text-xs font-medium uppercase tracking-wider shadow-sm cursor-pointer disabled:opacity-50"
              >
                {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{isSubmitting ? "Recording..." : "Save Family Member"}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-[#6D685F] font-bold font-sans">
              Recorded Family Members ({familyMembers.length})
            </span>
            <button
              type="button"
              onClick={() => setIsAddingNew(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#24211D] hover:bg-[#111111] text-white text-xs font-medium uppercase tracking-wider transition-all cursor-pointer shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Family Member</span>
            </button>
          </div>
        )}

        {/* Family Member List */}
        {isLoading ? (
          <div className="p-10 flex flex-col items-center justify-center text-center space-y-2">
            <Loader2 className="w-6 h-6 text-[#24211D] animate-spin" />
            <span className="text-xs text-[#625D55]">Loading family details...</span>
          </div>
        ) : familyMembers.length === 0 ? (
          <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E4DDD2] text-center space-y-3">
            <Users className="w-8 h-8 text-[#A39D93] mx-auto" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#24211D]">
                No family members recorded yet
              </h4>
              <p className="text-xs text-[#625D55] max-w-sm mx-auto">
                Add family members or deceased relatives you want to investigate for unclaimed bank deposits, insurance, or shares.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsAddingNew(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#24211D] hover:bg-[#111111] text-white text-xs font-medium uppercase tracking-wider shadow-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add First Relative</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {familyMembers.map((member) => {
              const badge = getStatusBadge(member.status);
              return (
                <div
                  key={member.id}
                  className="p-4 rounded-2xl bg-white border border-[#E4DDD2] hover:border-[#24211D]/40 transition-all shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-[#24211D]">
                        {member.deceased_name}
                      </h4>
                      <span className="text-[11px] text-[#625D55] font-mono">
                        ({member.relationship})
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#625D55]">
                      <span>Claimant: <strong>{member.claimant_name}</strong></span>
                      <span>•</span>
                      <span>{new Date(member.created_at).toLocaleDateString()}</span>
                    </div>

                    {member.supporting_documents && member.supporting_documents.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {member.supporting_documents.slice(0, 3).map((doc, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-[#F5F0E8] text-[#24211D] border border-[#E4DDD2] text-[10px] font-medium"
                          >
                            {doc}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="shrink-0 flex sm:flex-col items-end gap-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badge.style}`}
                    >
                      {badge.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E4DDD2]">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full border border-[#E4DDD2] text-xs font-semibold text-[#625D55] hover:bg-white cursor-pointer"
          >
            Close
          </button>

          {onNavigateToDiscover && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateToDiscover();
              }}
              className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#24211D] hover:bg-[#111111] text-white text-xs font-medium uppercase tracking-wider transition-all cursor-pointer shadow-sm"
            >
              <span>Discover Assets for Family</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
