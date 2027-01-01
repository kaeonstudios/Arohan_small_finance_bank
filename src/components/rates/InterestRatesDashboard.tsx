"use client";

import { useMemo, useState } from "react";
import { Download, Search, Info } from "lucide-react";
import type { Locale } from "@/types/banking";
import {
  CENTRAL_RATES,
  RATES_EFFECTIVE_DATE,
  SERVICE_CHARGES,
} from "@/data/rates";
import { cn } from "@/lib/utils";

interface InterestRatesDashboardProps {
  locale: Locale;
}

type TabFilter =
  | "all"
  | "savings"
  | "domestic_fd"
  | "senior_citizen_fd"
  | "nri_fd"
  | "loans"
  | "charges";

export function InterestRatesDashboard({ locale }: InterestRatesDashboardProps) {
  const [tab, setTab] = useState<TabFilter>("all");
  const [query, setQuery] = useState("");
  const hi = locale === "hi";

  const tabs: { id: TabFilter; label: string }[] = [
    { id: "all", label: hi ? "सभी दरें" : "All Rates" },
    { id: "savings", label: hi ? "बचत खाता" : "Savings" },
    { id: "domestic_fd", label: hi ? "घरेलू FD एवं बल्क" : "Domestic & Bulk FD" },
    { id: "senior_citizen_fd", label: hi ? "वरिष्ठ नागरिक FD" : "Senior Citizen FD" },
    { id: "nri_fd", label: hi ? "NRE / NRO जमा" : "NRE / NRO" },
    { id: "loans", label: hi ? "ऋण दरें" : "Loan Rates" },
    { id: "charges", label: hi ? "सेवा शुल्क" : "Service Charges" },
  ];

  const filteredRates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CENTRAL_RATES.filter((r) => {
      if (tab === "loans" && r.group !== "loans") return false;
      if (
        tab !== "all" &&
        tab !== "loans" &&
        tab !== "charges" &&
        r.category !== tab
      ) {
        return false;
      }
      if (!q) return true;
      return (
        r.product[locale].toLowerCase().includes(q) ||
        r.product.en.toLowerCase().includes(q) ||
        r.eligibility[locale].toLowerCase().includes(q)
      );
    });
  }, [tab, query, locale]);

  const handleDownloadCsv = () => {
    const headers = [
      "Product",
      "Min Tenure",
      "Max Tenure",
      "Interest Rate",
      "Senior Citizen Rate",
      "Effective Date",
      "Status",
    ];
    const rows = CENTRAL_RATES.map((r) => [
      `"${r.product[locale]}"`,
      `"${r.minTenure[locale]}"`,
      `"${r.maxTenure[locale]}"`,
      `"${r.interestRate}"`,
      `"${r.seniorRate || "-"}"`,
      `"${r.effectiveDate[locale]}"`,
      `"${r.verificationStatus[locale]}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aarohan-sample-rates-${locale}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-[#EAE8E6]">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors cursor-pointer",
                tab === t.id
                  ? "bg-[#DC3741] text-white border-[#DC3741]"
                  : "bg-[#FAF8F5] text-[#626060] border-[#EAE8E6] hover:border-[#252525]"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {tab !== "charges" && (
            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-[#626060] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={hi ? "उत्पाद खोजें..." : "Filter products..."}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] focus:outline-none focus:border-[#DC3741]"
              />
            </div>
          )}

          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#EAE8E6] bg-white text-[#252525] hover:border-[#DC3741] hover:text-[#DC3741] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{hi ? "दर तालिका डाउनलोड (CSV)" : "Download Rate Sheet (CSV)"}</span>
          </button>
        </div>
      </div>

      {/* Effective Date Banner */}
      <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-[#FCEDEF] border border-[#DC3741]/20 text-xs text-[#701E32]">
        <Info className="w-4 h-4 text-[#DC3741] shrink-0 mt-0.5" />
        <span>{RATES_EFFECTIVE_DATE[locale]}</span>
      </div>

      {/* Table View */}
      {tab === "charges" ? (
        <div className="overflow-x-auto bg-white rounded-2xl border border-[#EAE8E6]">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#EAE8E6] text-xs font-bold uppercase tracking-wider text-[#626060]">
                <th className="p-4">{hi ? "सेवा विवरण" : "Service / Fee Particulars"}</th>
                <th className="p-4">{hi ? "संकेतक शुल्क" : "Indicative Schedule of Charges"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8E6] text-sm">
              {SERVICE_CHARGES.map((c) => (
                <tr key={c.item.en} className="hover:bg-[#FAF8F5]/60">
                  <td className="p-4 font-semibold text-[#252525]">{c.item[locale]}</td>
                  <td className="p-4 text-[#DC3741] font-semibold">{c.charge[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl border border-[#EAE8E6]">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#EAE8E6] text-xs font-bold uppercase tracking-wider text-[#626060]">
                <th className="p-4">{hi ? "उत्पाद" : "Product"}</th>
                <th className="p-4">{hi ? "न्यूनतम – अधिकतम अवधि" : "Tenure Range"}</th>
                <th className="p-4">{hi ? "ब्याज दर (संकेतक)" : "Interest Rate (Indicative)"}</th>
                <th className="p-4">{hi ? "वरिष्ठ नागरिक" : "Senior Citizen"}</th>
                <th className="p-4">{hi ? "पात्रता एवं शर्तें" : "Eligibility & Conditions"}</th>
                <th className="p-4">{hi ? "स्थिति" : "Status"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8E6] text-sm">
              {filteredRates.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#626060]">
                    {hi ? "कोई मेल खाती दर नहीं मिली।" : "No matching rate entries found."}
                  </td>
                </tr>
              ) : (
                filteredRates.map((r) => (
                  <tr key={r.id} className="hover:bg-[#FAF8F5]/60 align-top">
                    <td className="p-4 font-bold text-[#252525]">{r.product[locale]}</td>
                    <td className="p-4 text-xs text-[#626060]">
                      {r.minTenure[locale]} – {r.maxTenure[locale]}
                    </td>
                    <td className="p-4 font-bold text-[#DC3741] tabular-nums">
                      {r.interestRate}
                    </td>
                    <td className="p-4 font-semibold text-[#252525] tabular-nums">
                      {r.seniorRate || "—"}
                    </td>
                    <td className="p-4 text-xs text-[#626060] max-w-xs">
                      <div className="font-medium text-[#252525]">{r.eligibility[locale]}</div>
                      <div className="mt-0.5">{r.conditions[locale]}</div>
                    </td>
                    <td className="p-4">
                      <span className="inline-block px-2 py-0.5 text-[10px] font-semibold rounded bg-[#FAF8F5] border border-[#EAE8E6] text-[#626060]">
                        {r.verificationStatus[locale]}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs text-[#626060]">
        {hi
          ? "टिप्पणी: ऊपर दर्शाई गई सभी ब्याज दरें और सेवा शुल्क केवल सूचना के उद्देश्य से संकेतक मान हैं।"
          : "Footnote: All interest rates and charges displayed above are indicative figures for informational purposes."}
      </p>
    </div>
  );
}
