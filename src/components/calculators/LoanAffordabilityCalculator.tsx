"use client";

import { useState } from "react";
import type { Locale } from "@/types/banking";
import type { Dictionary } from "@/lib/localization/dictionary";
import { calculateLoanAffordability } from "@/lib/calculations/banking";
import { formatINR } from "@/lib/utils";

interface LoanAffordabilityCalculatorProps {
  locale: Locale;
  dict: Dictionary["calculators"];
}

export function LoanAffordabilityCalculator({
  locale,
  dict,
}: LoanAffordabilityCalculatorProps) {
  const [income, setIncome] = useState(85000);
  const [obligations, setObligations] = useState(10000);
  const [rate, setRate] = useState(9.25);
  const [tenureYears, setTenureYears] = useState(15);

  const result = calculateLoanAffordability(income, obligations, rate, tenureYears);

  return (
    <div className="bg-white rounded-2xl border border-[#EAE8E6] p-6 sm:p-8 shadow-xs">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-[#252525]">{dict.affordability.title}</h3>
        <p className="text-sm text-[#626060] mt-1">{dict.affordability.subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex justify-between mb-2">
              <label htmlFor="aff-income" className="text-sm font-medium text-[#252525]">
                {dict.affordability.monthlyIncome}
              </label>
              <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                {formatINR(income, locale)}
              </span>
            </div>
            <input
              id="aff-income"
              type="range"
              min={20000}
              max={500000}
              step={5000}
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              className="w-full csfb-slider"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label htmlFor="aff-obligations" className="text-sm font-medium text-[#252525]">
                {dict.affordability.existingObligations}
              </label>
              <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                {formatINR(obligations, locale)}
              </span>
            </div>
            <input
              id="aff-obligations"
              type="range"
              min={0}
              max={200000}
              step={2500}
              value={obligations}
              onChange={(e) => setObligations(Number(e.target.value))}
              className="w-full csfb-slider"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="aff-rate" className="text-sm font-medium text-[#252525]">
                  {dict.affordability.rate}
                </label>
                <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                  {rate.toFixed(2)}%
                </span>
              </div>
              <input
                id="aff-rate"
                type="range"
                min={7.5}
                max={16}
                step={0.25}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full csfb-slider"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="aff-tenure" className="text-sm font-medium text-[#252525]">
                  {dict.affordability.tenure}
                </label>
                <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                  {tenureYears} {locale === "hi" ? "वर्ष" : "yrs"}
                </span>
              </div>
              <input
                id="aff-tenure"
                type="range"
                min={1}
                max={25}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full csfb-slider"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#FAF8F5] rounded-xl border border-[#EAE8E6] p-6 space-y-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#626060]">
              {dict.affordability.indicativeLoan}
            </div>
            <div className="text-3xl font-bold text-[#DC3741] mt-1 tabular-nums">
              {formatINR(result.indicativeLoanAmount, locale)}
            </div>
          </div>

          <div className="pt-3 border-t border-[#EAE8E6] flex justify-between text-sm">
            <span className="text-[#626060]">{dict.affordability.affordableEmi}</span>
            <span className="font-bold text-[#252525] tabular-nums">
              {formatINR(result.affordableEmi, locale)}
            </span>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-[#626060] mt-6 pt-4 border-t border-[#EAE8E6]">
        {dict.disclaimer}
      </p>
    </div>
  );
}
