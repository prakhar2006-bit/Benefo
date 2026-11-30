import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import {
  ShieldCheck,
  Building2,
  Calendar,
  FileText,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  Check,
  AlertCircle,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';

export default function SchemeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [scheme, setScheme] = useState(null);
  const [checklist, setChecklist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadScheme = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [detailRes, checklistRes] = await Promise.all([
        api.schemes.getById(id),
        api.schemes.getDocumentChecklist(id).catch(() => null),
      ]);
      if (!detailRes?.scheme) {
        setScheme(null);
        setError('Requested scheme could not be found.');
      } else {
        setScheme(detailRes.scheme);
        setChecklist(
          Array.isArray(checklistRes?.requirements) ? checklistRes.requirements : []
        );
      }
    } catch (err) {
      setError(err?.message || 'Unable to load scheme details.');
      setScheme(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadScheme();
  }, [loadScheme]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-3">
        <div className="w-10 h-10 rounded-full border-4 border-[#2B1A12] border-t-[#E8742A] animate-spin mx-auto" />
        <p className="text-xs text-[#2B1A12]/70">Loading verified scheme dossier...</p>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="max-w-3xl mx-auto py-12 space-y-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B1A12]/70 hover:text-[#B84E10]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Schemes Catalog</span>
        </button>
        <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{error || 'Scheme not found.'}</span>
          </div>
          <button
            type="button"
            onClick={loadScheme}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F4EBE1] border border-rose-200 text-rose-700 font-semibold hover:bg-rose-100 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  const benefits = Array.isArray(scheme.benefits) ? scheme.benefits : [];
  const docChecklist =
    checklist.length > 0
      ? checklist
      : (scheme.requiredDocuments || []).map((label, idx) => ({
          id: `req-${idx}`,
          label,
          status: 'missing',
        }));
  const steps = Array.isArray(scheme.applicationSteps) ? scheme.applicationSteps : [];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B1A12]/70 hover:text-[#B84E10] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Schemes Catalog</span>
      </button>

      {/* Main Dossier Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] shadow-[4px_4px_0_#2B1A12] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FAD0A8]/55 text-[#B84E10]">
              {scheme.sector || scheme.category}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#E6D8CC] text-[#2B1A12]/80">
              {scheme.level} Scheme ({scheme.state})
            </span>
          </div>

          {scheme.sourcePortal && (
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Source: {scheme.sourcePortal}</span>
            </div>
          )}
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B1A12]">
            {scheme.name}
          </h1>
          {scheme.nativeName && (
            <p className="text-base text-[#B84E10] font-semibold mt-1">
              {scheme.nativeName}
            </p>
          )}
          <p className="text-xs text-[#2B1A12]/70 flex items-center gap-2 mt-2">
            <Building2 className="w-4 h-4 text-[#2B1A12]/55" />
            <span>{scheme.ministry}</span>
            {scheme.lastUpdated && (
              <>
                <span>•</span>
                <Calendar className="w-4 h-4 text-[#2B1A12]/55" />
                <span>Last Updated: {scheme.lastUpdated}</span>
              </>
            )}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-r bg-[#F5B82E] bg-[#F5B82E] bg-[#F5B82E] border border-[#2B1A12] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-[#2B1A12] block">
              Primary Entitlement
            </span>
            <span className="text-xl font-black text-[#B84E10]">
              {scheme.financialBenefit || 'See scheme benefits below'}
            </span>
          </div>

          <Link
            to={`/eligibility/${scheme.id}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#F5B82E] text-[#2B1A12] hover:bg-[#E8742A] shadow-md  transition-all"
          >
            <span>Check My Eligibility</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Scheme Overview */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] shadow-[4px_4px_0_#2B1A12] space-y-4">
        <h2 className="text-lg font-bold text-[#2B1A12]">Scheme Overview</h2>
        <p className="text-xs sm:text-sm text-[#2B1A12]/80 leading-relaxed">
          {scheme.fullDescription || scheme.shortDescription}
        </p>

        {benefits.length > 0 && (
          <>
            <h3 className="text-sm font-bold text-[#2B1A12] pt-3">
              Key Benefits Breakdown
            </h3>
            <ul className="space-y-2">
              {benefits.map((b, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2B1A12]"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {/* Eligibility Criteria */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] shadow-[4px_4px_0_#2B1A12] space-y-4">
        <h2 className="text-lg font-bold text-[#2B1A12]">Eligibility Criteria</h2>
        {scheme.eligibilityCriteria ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#FAF5EF] border border-[#2B1A12]/15">
              <span className="text-[#2B1A12]/55 block font-medium">Eligible Age Range</span>
              <span className="font-bold text-[#2B1A12] text-sm">
                {scheme.eligibilityCriteria.minAge} -{' '}
                {scheme.eligibilityCriteria.maxAge || 'No Upper Limit'} Years
              </span>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF5EF] border border-[#2B1A12]/15">
              <span className="text-[#2B1A12]/55 block font-medium">
                Annual Family Income Ceiling
              </span>
              <span className="font-bold text-[#2B1A12] text-sm">
                {scheme.eligibilityCriteria.maxAnnualIncome
                  ? `Up to ₹${scheme.eligibilityCriteria.maxAnnualIncome.toLocaleString('en-IN')}`
                  : 'No specific income cap'}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-xs text-[#2B1A12]/80 space-y-2">
            {Array.isArray(scheme.criteriaSummary) ? (
              scheme.criteriaSummary.map((line, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-[#FAF5EF] border border-[#2B1A12]/15 font-medium text-[#2B1A12]"
                >
                  {line}
                </div>
              ))
            ) : (
              <p>{scheme.criteriaSummary || scheme.eligibleAudience}</p>
            )}
          </div>
        )}

        {scheme.eligibilityCriteria?.exclusions && (
          <div className="mt-4 pt-4 border-t border-[#2B1A12]/15">
            <h4 className="text-xs font-bold text-rose-800 mb-2">
              Exclusion Categories:
            </h4>
            <ul className="list-disc list-inside text-xs text-[#2B1A12]/80 space-y-1">
              {scheme.eligibilityCriteria.exclusions.map((ex, i) => (
                <li key={i}>{ex}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Required Documents Checklist */}
      {docChecklist.length > 0 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] shadow-[4px_4px_0_#2B1A12] space-y-4">
          <h2 className="text-lg font-bold text-[#2B1A12]">
            Required Documents Checklist
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {docChecklist.map((doc, idx) => (
              <div
                key={doc.id || idx}
                className="p-3.5 rounded-xl bg-[#F5B82E]/25/50 border border-[#2B1A12]/25 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-[#E8742A] shrink-0" />
                  <span className="text-xs font-semibold text-[#2B1A12]">{doc.label}</span>
                </div>
                {doc.status === 'uploaded' && (
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1 shrink-0">
                    <CheckCircle2 className="w-3 h-3" /> In Vault
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Application Procedure & Official Portal Link */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] shadow-[4px_4px_0_#2B1A12] space-y-4">
        {steps.length > 0 && (
          <>
            <h2 className="text-lg font-bold text-[#2B1A12]">How to Apply</h2>
            <ol className="space-y-3">
              {steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-xs sm:text-sm text-[#2B1A12]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#FAD0A8]/55 text-[#B84E10] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </>
        )}

        <div className="pt-4 border-t border-[#2B1A12]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          {scheme.officialUrl && (
            <a
              href={scheme.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#B84E10] hover:text-[#2B1A12] underline"
            >
              <span>Visit Official Government Portal ({scheme.officialUrl})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          <Link
            to={`/eligibility/${scheme.id}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-[#F5B82E] text-[#2B1A12] hover:bg-[#E8742A] shadow-md  transition-all"
          >
            <span>Run Complete Eligibility Evaluation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
