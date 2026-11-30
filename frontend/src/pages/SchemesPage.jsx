import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import SchemeCard from '../components/schemes/SchemeCard';
import schemesBannerImg from '../../assests/city.jpeg';
import {
  Compass,
  Search,
  Building2,
  MapPin,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';

export default function SchemesPage() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'All';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedState, setSelectedState] = useState('All India');
  const [levelFilter, setLevelFilter] = useState('All');
  const [onlyEligible, setOnlyEligible] = useState(false);

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = [
    'All',
    'Agriculture',
    'Healthcare',
    'Housing',
    'Women & Child',
    'Education',
  ];

  const states = [
    'All India',
    'Uttar Pradesh',
    'Bihar',
    'Maharashtra',
    'Rajasthan',
    'Madhya Pradesh',
  ];

  const fetchSchemes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.schemes.list({
        search: searchTerm.trim(),
        category: selectedCategory,
        state: selectedState,
        eligibleOnly: onlyEligible,
      });
      setSchemes(Array.isArray(res?.schemes) ? res.schemes : []);
    } catch (err) {
      setError(err?.message || 'Unable to load government schemes.');
      setSchemes([]);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedCategory, selectedState, onlyEligible]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSchemes();
    }, 180);
    return () => clearTimeout(timer);
  }, [fetchSchemes]);

  const filteredSchemes = schemes.filter((scheme) => {
    if (levelFilter !== 'All' && scheme.level !== levelFilter) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header with Indian editorial city illustration background */}
      <div className="relative overflow-hidden isolate p-6 rounded-3xl bg-[#F4EBE1] border-[2.5px] border-[#2B1A12] shadow-[6px_6px_0_#2B1A12]">
        <img
          src={schemesBannerImg}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="illustration-bg opacity-20 object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-[1] bg-gradient-to-r from-[#F4EBE1]/95 via-[#F4EBE1]/85 to-[#F4EBE1]/70"
        />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B82E] text-[#2B1A12] text-xs font-bold border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#2B1A12]" />
            <span>Central & State Welfare Catalog</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-[#2B1A12]">
            Explore Government Schemes
          </h1>
          <p className="text-xs sm:text-sm text-[#2B1A12]/80 font-medium mt-1 max-w-2xl leading-relaxed">
            Search across public welfare programs verified through official ministry notifications and gazettes.
          </p>

          {/* Search Input Bar */}
          <div className="mt-6 relative max-w-2xl">
            <Search className="w-5 h-5 text-[#2B1A12]/60 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by scheme name, benefits, or keywords (e.g. farmer, health, daughter)..."
              className="sticker-input w-full pl-12 pr-4 py-3 text-xs sm:text-sm placeholder-[#2B1A12]/45 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="p-4 rounded-2xl bg-[#F4EBE1] border-[2.5px] border-[#2B1A12] shadow-[4px_4px_0_#2B1A12] space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border-2 border-[#2B1A12] ${
                selectedCategory === cat
                  ? 'bg-[#F5B82E] text-[#2B1A12] shadow-[2px_2px_0_#2B1A12]'
                  : 'bg-[#E6D8CC] text-[#2B1A12] hover:bg-[#FAD0A8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#2B1A12]/15 text-xs">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E8742A]" />
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="bg-[#FAF5EF] border-2 border-[#2B1A12] rounded-lg px-2.5 py-1 text-[#2B1A12] font-bold"
              >
                {states.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#E8742A]" />
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="bg-[#FAF5EF] border-2 border-[#2B1A12] rounded-lg px-2.5 py-1 text-[#2B1A12] font-bold"
              >
                <option value="All">All Jurisdictions</option>
                <option value="Central">Central Schemes Only</option>
                <option value="State">State Schemes Only</option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer font-bold text-[#2B1A12] bg-[#7CC4A0]/40 px-3 py-1.5 rounded-xl border-2 border-[#2B1A12]">
            <input
              type="checkbox"
              checked={onlyEligible}
              onChange={(e) => setOnlyEligible(e.target.checked)}
              className="rounded text-[#E8742A] focus:ring-[#E8742A]"
            />
            <span>Show Only Schemes I May Qualify For</span>
          </label>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-[#E8524A]/15 border-2 border-[#2B1A12] text-[#2B1A12] text-xs font-semibold flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#E8524A] shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={fetchSchemes}
            className="btn-sticker inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#F4EBE1] text-[#2B1A12] font-bold shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      )}

      {/* Schemes Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-64 rounded-3xl bg-[#F4EBE1] border-[2.5px] border-[#2B1A12] animate-pulse"
            />
          ))}
        </div>
      ) : filteredSchemes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-[#F4EBE1] rounded-3xl border-[2.5px] border-[#2B1A12] shadow-[6px_6px_0_#2B1A12] p-8 space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#F5B82E] border-2 border-[#2B1A12] text-[#2B1A12] flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-extrabold font-display text-[#2B1A12]">No matching schemes found</h3>
          <p className="text-xs text-[#2B1A12]/75 max-w-sm mx-auto font-medium">
            Try adjusting your search terms or clearing your filters to see more public initiatives.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedState('All India');
              setLevelFilter('All');
              setOnlyEligible(false);
            }}
            className="btn-sticker px-4 py-2 rounded-xl text-xs font-extrabold text-[#2B1A12] bg-[#F5B82E]"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
