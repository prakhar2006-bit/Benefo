import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Building2,
  Users
} from 'lucide-react';

export default function SchemeCard({ scheme, userEligibleStatus }) {
  const sectorColors = {
    Agriculture: 'bg-[#7CC4A0]/45 text-[#2B1A12] border-[#2B1A12]',
    Healthcare: 'bg-[#7FC4D6]/45 text-[#2B1A12] border-[#2B1A12]',
    'Women & Child': 'bg-[#E86FA0]/35 text-[#2B1A12] border-[#2B1A12]',
    Housing: 'bg-[#F5B82E]/50 text-[#2B1A12] border-[#2B1A12]',
    Education: 'bg-[#E8742A]/30 text-[#2B1A12] border-[#2B1A12]',
  };

  const badgeClass = sectorColors[scheme.sector] || 'bg-[#E6D8CC] text-[#2B1A12] border-[#2B1A12]';

  return (
    <div className="bg-[#F4EBE1] rounded-3xl border-[2.5px] border-[#2B1A12] p-5 md:p-6 shadow-[5px_5px_0_#2B1A12] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group">
      <div>
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badgeClass}`}>
              {scheme.sector}
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E6D8CC] text-[#2B1A12] border border-[#2B1A12]">
              {scheme.level} Scheme
            </span>
            {scheme.state !== "All India" && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#F5B82E]/45 text-[#2B1A12] border border-[#2B1A12]">
                {scheme.state}
              </span>
            )}
          </div>

          {/* Official Verification Pill */}
          {scheme.isVerified && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#2B1A12] bg-[#7CC4A0]/50 px-2 py-0.5 rounded-full border border-[#2B1A12]">
              <ShieldCheck className="w-3 h-3" />
              Verified Ingestion
            </span>
          )}
        </div>

        {/* Scheme Title & Ministry */}
        <h3 className="text-base sm:text-lg font-extrabold font-display text-[#2B1A12] group-hover:text-[#B84E10] transition-colors line-clamp-2">
          {scheme.name}
        </h3>
        {scheme.nativeName && (
          <p className="text-xs text-[#2B1A12]/75 font-semibold mt-0.5 font-hindi">
            {scheme.nativeName}
          </p>
        )}
        <p className="text-xs text-[#2B1A12]/70 flex items-center gap-1.5 mt-2 font-medium">
          <Building2 className="w-3.5 h-3.5 text-[#E8742A] shrink-0" />
          <span className="truncate">{scheme.ministry}</span>
        </p>

        {/* Short Description */}
        <p className="text-xs text-[#2B1A12]/80 mt-3 line-clamp-2 leading-relaxed font-medium">
          {scheme.shortDescription}
        </p>

        {/* Financial Benefit Callout Box */}
        {scheme.financialBenefit && (
          <div className="mt-4 p-3 rounded-xl bg-[#E6D8CC] border-2 border-[#2B1A12] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#E8742A] shrink-0" />
              <span className="text-xs font-bold text-[#2B1A12]">Key Benefit</span>
            </div>
            <span className="text-xs font-extrabold text-[#B84E10] font-sans">
              {scheme.financialBenefit}
            </span>
          </div>
        )}

        {/* Eligible Audience Summary */}
        <div className="mt-3.5 text-[11px] text-[#2B1A12]/75 flex items-start gap-1.5 font-medium">
          <Users className="w-3.5 h-3.5 text-[#E8742A] shrink-0 mt-0.5" />
          <span className="line-clamp-2">Target: {scheme.eligibleAudience}</span>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="mt-6 pt-4 border-t-2 border-[#2B1A12]/15 flex items-center justify-between gap-3">
        <Link
          to={`/schemes/${scheme.id}`}
          className="text-xs font-bold text-[#2B1A12] hover:text-[#E8742A] underline underline-offset-2 transition-colors py-1.5"
        >
          View Details
        </Link>

        <Link
          to={`/eligibility/${scheme.id}`}
          className="btn-sticker inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold text-[#2B1A12] bg-[#F5B82E] hover:bg-[#E8742A]"
        >
          <span>Check Eligibility</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
