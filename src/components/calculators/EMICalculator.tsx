"use client";

import { useState } from "react";
import type { Locale } from "@/types/banking";
import type { Dictionary } from "@/lib/localization/dictionary";
import { calculateEMI } from "@/lib/calculations/banking";
import { cn, formatINR } from "@/lib/utils";

interface EMICalculatorProps {
  locale: Locale;
  dict: Dictionary["calculators"];
}

export function EMICalculator({ locale, dict }: EMICalculatorProps) {
  const [amount, setAmount] = useState(1500000);
  const [rate, setRate] = useState(9.25);
  const [tenureUnit, setTenureUnit] = useState<"months" | "years">("years");
  const [tenureValue, setTenureValue] = useState(10);

  const tenureMonths = tenureUnit === "years" ? tenureValue * 12 : tenureValue;
  const result = calculateEMI(amount, rate, tenureMonths);
  const principalPct =
    result.totalRepayment > 0
      ? Math.round((result.principal / result.totalRepayment) * 100)
      : 100;

  const switchUnit = (unit: "months" | "years") => {
    if (unit === tenureUnit) return;
    if (unit === "months") {
      setTenureValue(Math.min(300, Math.max(6, tenureValue * 12)));
    } else {
      setTenureValue(Math.min(25, Math.max(1, Math.round(tenureValue / 12))));
    }
    setTenureUnit(unit);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#EAE8E6] p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-[#252525]">{dict.emi.title}</h3>
          <p className="text-sm text-[#626060] mt-1">{dict.emi.subtitle}</p>
        </div>

        <div className="inline-flex rounded-lg bg-[#FAF8F5] p-1 border border-[#EAE8E6] self-start">
          <button
            type="button"
            onClick={() => switchUnit("years")}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer",
              tenureUnit === "years"
                ? "bg-[#DC3741] text-white"
                : "text-[#626060] hover:text-[#252525]"
            )}
          >
            {dict.emi.yearsUnit}
          </button>
          <button
            type="button"
            onClick={() => switchUnit("months")}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer",
              tenureUnit === "months"
                ? "bg-[#DC3741] text-white"
                : "text-[#626060] hover:text-[#252525]"
            )}
          >
            {dict.emi.monthsUnit}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="emi-amount" className="text-sm font-medium text-[#252525]">
                {dict.emi.amount}
              </label>
              <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                {formatINR(amount, locale)}
              </span>
            </div>
            <input
              id="emi-amount"
              type="range"
              min={50000}
              max={10000000}
              step={50000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full csfb-slider"
            />
            <div className="flex justify-between text-[11px] text-[#626060] mt-1">
              <span>{formatINR(50000, locale)}</span>
              <span>{formatINR(10000000, locale)}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="emi-rate" className="text-sm font-medium text-[#252525]">
                {dict.emi.rate}
              </label>
              <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                {rate.toFixed(2)}%
              </span>
            </div>
            <input
              id="emi-rate"
              type="range"
              min={7}
              max={18}
              step={0.25}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full csfb-slider"
            />
            <div className="flex justify-between text-[11px] text-[#626060] mt-1">
              <span>7%</span>
              <span>18%</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="emi-tenure" className="text-sm font-medium text-[#252525]">
                {dict.emi.tenure}
              </label>
              <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                {tenureValue} {tenureUnit === "years" ? dict.emi.yearsUnit : dict.emi.monthsUnit}
              </span>
            </div>
            <input
              id="emi-tenure"
              type="range"
              min={tenureUnit === "years" ? 1 : 6}
              max={tenureUnit === "years" ? 25 : 300}
              step={tenureUnit === "years" ? 1 : 6}
              value={tenureValue}
              onChange={(e) => setTenureValue(Number(e.target.value))}
              className="w-full csfb-slider"
            />
            <div className="flex justify-between text-[11px] text-[#626060] mt-1">
              <span>{tenureUnit === "years" ? `1 ${dict.emi.yearsUnit}` : `6 ${dict.emi.monthsUnit}`}</span>
              <span>{tenureUnit === "years" ? `25 ${dict.emi.yearsUnit}` : `300 ${dict.emi.monthsUnit}`}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#FAF8F5] rounded-xl border border-[#EAE8E6] p-6 space-y-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#626060]">
              {dict.emi.monthlyEmi}
            </div>
            <div className="text-3xl font-bold text-[#DC3741] mt-1 tabular-nums">
              {formatINR(result.monthlyEmi, locale)}
            </div>
          </div>

          <div>
            <div className="h-2.5 w-full rounded-full bg-[#EAE8E6] overflow-hidden flex">
              <div
                className="bg-[#252525] h-full transition-all duration-300"
                style={{ width: `${principalPct}%` }}
              />
              <div
                className="bg-[#DC3741] h-full transition-all duration-300"
                style={{ width: `${100 - principalPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-[#626060] mt-1.5">
              <span>● {dict.emi.principal} ({principalPct}%)</span>
              <span className="text-[#DC3741]">● {dict.emi.totalInterest} ({100 - principalPct}%)</span>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[#EAE8E6] text-sm">
            <div className="flex justify-between">
              <span className="text-[#626060]">{dict.emi.principal}</span>
              <span className="font-semibold text-[#252525] tabular-nums">
                {formatINR(result.principal, locale)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#626060]">{dict.emi.totalInterest}</span>
              <span className="font-semibold text-[#252525] tabular-nums">
                {formatINR(result.totalInterest, locale)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#EAE8E6] font-bold">
              <span className="text-[#252525]">{dict.emi.totalRepayment}</span>
              <span className="text-[#252525] tabular-nums">
                {formatINR(result.totalRepayment, locale)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-[#626060] mt-6 pt-4 border-t border-[#EAE8E6]">
        {dict.disclaimer}
      </p>
    </div>
  );
}
