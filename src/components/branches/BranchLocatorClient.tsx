"use client";

import { useMemo, useState } from "react";
import { MapPin, Phone, Clock, Navigation, Search } from "lucide-react";
import type { Locale } from "@/types/banking";
import type { Dictionary } from "@/lib/localization/dictionary";
import { BRANCHES } from "@/data/branches";

interface BranchLocatorClientProps {
  locale: Locale;
  dict: Dictionary["branchSection"];
  limit?: number;
}

export function BranchLocatorClient({
  locale,
  dict,
  limit,
}: BranchLocatorClientProps) {
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedCity, setSelectedCity] = useState("all");

  const states = useMemo(() => {
    const map = new Map<string, string>();
    BRANCHES.forEach((b) => map.set(b.state.en, b.state[locale]));
    return Array.from(map.entries());
  }, [locale]);

  const cities = useMemo(() => {
    const map = new Map<string, string>();
    BRANCHES.filter(
      (b) => selectedState === "all" || b.state.en === selectedState
    ).forEach((b) => map.set(b.city.en, b.city[locale]));
    return Array.from(map.entries());
  }, [locale, selectedState]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BRANCHES.filter((b) => {
      if (selectedState !== "all" && b.state.en !== selectedState) return false;
      if (selectedCity !== "all" && b.city.en !== selectedCity) return false;
      if (!q) return true;
      return (
        b.name[locale].toLowerCase().includes(q) ||
        b.name.en.toLowerCase().includes(q) ||
        b.city[locale].toLowerCase().includes(q) ||
        b.city.en.toLowerCase().includes(q) ||
        b.state[locale].toLowerCase().includes(q) ||
        b.pincode.includes(q) ||
        b.ifsc.toLowerCase().includes(q)
      );
    });
    return limit ? list.slice(0, limit) : list;
  }, [query, selectedState, selectedCity, locale, limit]);

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls */}
      <div className="grid md:grid-cols-12 gap-3 bg-white p-4 rounded-xl border border-[#EAE8E6]">
        <div className="md:col-span-6 relative">
          <Search className="w-4 h-4 text-[#626060] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            aria-label={dict.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] text-[#252525] placeholder:text-[#626060] focus:outline-none focus:border-[#DC3741]"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setSelectedCity("all");
            }}
            aria-label={dict.allStates}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] text-[#252525] focus:outline-none focus:border-[#DC3741]"
          >
            <option value="all">{dict.allStates}</option>
            {states.map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            aria-label={dict.allCities}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] text-[#252525] focus:outline-none focus:border-[#DC3741]"
          >
            <option value="all">{dict.allCities}</option>
            {cities.map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#EAE8E6] p-8 text-center text-sm text-[#626060]">
          {dict.noResults}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((branch) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${branch.name.en} ${branch.address.en}`
            )}`;
            return (
              <article
                key={branch.id}
                className="bg-white rounded-xl border border-[#EAE8E6] p-5 flex flex-col justify-between hover:border-[#DC3741]/60 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-[#252525]">
                      {branch.name[locale]}
                    </h3>
                    {branch.isHeadquarters && (
                      <span className="shrink-0 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[#FCEDEF] text-[#701E32] rounded">
                        {dict.hqBadge}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 text-xs text-[#626060]">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#DC3741] shrink-0 mt-0.5" />
                      <span>{branch.address[locale]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#DC3741] shrink-0" />
                      <span>{branch.phone}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-[#DC3741] shrink-0 mt-0.5" />
                      <span>{branch.hours[locale]}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {branch.services[locale].slice(0, 3).map((srv) => (
                      <span
                        key={srv}
                        className="px-2 py-0.5 text-[11px] bg-[#FAF8F5] border border-[#EAE8E6] rounded text-[#626060]"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#EAE8E6] flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-[#252525]">
                    {dict.ifscLabel}: {branch.ifsc}
                  </span>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#DC3741] hover:text-[#A92032]"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{dict.directions}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
