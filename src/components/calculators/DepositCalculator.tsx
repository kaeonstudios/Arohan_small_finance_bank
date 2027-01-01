"use client";

import { useState } from "react";
import type { Locale } from "@/types/banking";
import type { Dictionary } from "@/lib/localization/dictionary";
import {
  calculateFD,
  calculateRD,
  type CompoundingFrequency,
  type FDPayoutType,
} from "@/lib/calculations/banking";
import { cn, formatINR } from "@/lib/utils";

interface DepositCalculatorProps {
  locale: Locale;
  dict: Dictionary["calculators"];
  defaultTab?: "fd" | "rd";
}

export function DepositCalculator({
  locale,
  dict,
  defaultTab = "fd",
}: DepositCalculatorProps) {
  const [tab, setTab] = useState<"fd" | "rd">(defaultTab);

  // FD state
  const [fdAmount, setFdAmount] = useState(200000);
  const [fdRate, setFdRate] = useState(7.5);
  const [fdTenure, setFdTenure] = useState(24);
  const [payoutType, setPayoutType] = useState<FDPayoutType>("cumulative");
  const [compounding, setCompounding] = useState<CompoundingFrequency>(4);

  // RD state
  const [rdMonthly, setRdMonthly] = useState(5000);
  const [rdRate, setRdRate] = useState(7.0);
  const [rdTenure, setRdTenure] = useState(36);

  const fdResult = calculateFD(fdAmount, fdRate, fdTenure, payoutType, compounding);
  const rdResult = calculateRD(rdMonthly, rdRate, rdTenure);

  return (
    <div className="bg-white rounded-2xl border border-[#EAE8E6] p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-[#252525]">
            {tab === "fd" ? dict.fd.title : dict.rd.title}
          </h3>
          <p className="text-sm text-[#626060] mt-1">
            {tab === "fd" ? dict.fd.subtitle : dict.rd.subtitle}
          </p>
        </div>

        <div
          className="inline-flex rounded-lg bg-[#FAF8F5] p-1 border border-[#EAE8E6] self-start"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "fd"}
            onClick={() => setTab("fd")}
            className={cn(
              "px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer",
              tab === "fd"
                ? "bg-[#DC3741] text-white"
                : "text-[#626060] hover:text-[#252525]"
            )}
          >
            {locale === "hi" ? "सावधि जमा (FD)" : "Fixed Deposit"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "rd"}
            onClick={() => setTab("rd")}
            className={cn(
              "px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer",
              tab === "rd"
                ? "bg-[#DC3741] text-white"
                : "text-[#626060] hover:text-[#252525]"
            )}
          >
            {locale === "hi" ? "आवर्ती जमा (RD)" : "Recurring Deposit"}
          </button>
        </div>
      </div>

      {tab === "fd" ? (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="fd-amount" className="text-sm font-medium text-[#252525]">
                  {dict.fd.amount}
                </label>
                <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                  {formatINR(fdAmount, locale)}
                </span>
              </div>
              <input
                id="fd-amount"
                type="range"
                min={10000}
                max={5000000}
                step={10000}
                value={fdAmount}
                onChange={(e) => setFdAmount(Number(e.target.value))}
                className="w-full csfb-slider"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="fd-rate" className="text-sm font-medium text-[#252525]">
                  {dict.fd.rate}
                </label>
                <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                  {fdRate.toFixed(2)}%
                </span>
              </div>
              <input
                id="fd-rate"
                type="range"
                min={4}
                max={10}
                step={0.25}
                value={fdRate}
                onChange={(e) => setFdRate(Number(e.target.value))}
                className="w-full csfb-slider"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="fd-tenure" className="text-sm font-medium text-[#252525]">
                  {dict.fd.tenure}
                </label>
                <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                  {fdTenure} {locale === "hi" ? "माह" : "mo"}
                </span>
              </div>
              <input
                id="fd-tenure"
                type="range"
                min={3}
                max={120}
                step={3}
                value={fdTenure}
                onChange={(e) => setFdTenure(Number(e.target.value))}
                className="w-full csfb-slider"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-medium text-[#252525] mb-2">
                  {dict.fd.payoutType}
                </div>
                <div className="space-y-1.5">
                  {(
                    [
                      { id: "cumulative", label: dict.fd.cumulative },
                      { id: "quarterly", label: dict.fd.quarterly },
                      { id: "monthly", label: dict.fd.monthly },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPayoutType(opt.id)}
                      className={cn(
                        "w-full px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer",
                        payoutType === opt.id
                          ? "border-[#DC3741] bg-[#FCEDEF] text-[#701E32]"
                          : "border-[#EAE8E6] bg-white text-[#626060] hover:border-[#252525]"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {payoutType === "cumulative" && (
                <div>
                  <div className="text-sm font-medium text-[#252525] mb-2">
                    {dict.fd.compounding}
                  </div>
                  <div className="space-y-1.5">
                    {(
                      [
                        { id: 4, label: dict.fd.quarterlyComp },
                        { id: 2, label: dict.fd.halfYearlyComp },
                        { id: 1, label: dict.fd.yearlyComp },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCompounding(opt.id)}
                        className={cn(
                          "w-full px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer",
                          compounding === opt.id
                            ? "border-[#DC3741] bg-[#FCEDEF] text-[#701E32]"
                            : "border-[#EAE8E6] bg-white text-[#626060] hover:border-[#252525]"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF8F5] rounded-xl border border-[#EAE8E6] p-6 space-y-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#626060]">
                {dict.fd.maturityValue}
              </div>
              <div className="text-3xl font-bold text-[#DC3741] mt-1 tabular-nums">
                {formatINR(fdResult.maturityValue, locale)}
              </div>
            </div>
            <div className="space-y-2.5 pt-3 border-t border-[#EAE8E6] text-sm">
              <div className="flex justify-between">
                <span className="text-[#626060]">{dict.fd.amount}</span>
                <span className="font-semibold text-[#252525] tabular-nums">
                  {formatINR(fdResult.principal, locale)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#626060]">{dict.fd.interestEarned}</span>
                <span className="font-semibold text-[#252525] tabular-nums">
                  {formatINR(fdResult.interestEarned, locale)}
                </span>
              </div>
              {fdResult.periodicPayout > 0 && (
                <div className="flex justify-between pt-2 border-t border-[#EAE8E6]">
                  <span className="text-[#626060]">{dict.fd.periodicPayout}</span>
                  <span className="font-bold text-[#701E32] tabular-nums">
                    {formatINR(fdResult.periodicPayout, locale)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="rd-amount" className="text-sm font-medium text-[#252525]">
                  {dict.rd.monthlyDeposit}
                </label>
                <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                  {formatINR(rdMonthly, locale)}
                </span>
              </div>
              <input
                id="rd-amount"
                type="range"
                min={500}
                max={100000}
                step={500}
                value={rdMonthly}
                onChange={(e) => setRdMonthly(Number(e.target.value))}
                className="w-full csfb-slider"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="rd-rate" className="text-sm font-medium text-[#252525]">
                  {dict.rd.rate}
                </label>
                <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                  {rdRate.toFixed(2)}%
                </span>
              </div>
              <input
                id="rd-rate"
                type="range"
                min={4}
                max={10}
                step={0.25}
                value={rdRate}
                onChange={(e) => setRdRate(Number(e.target.value))}
                className="w-full csfb-slider"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="rd-tenure" className="text-sm font-medium text-[#252525]">
                  {dict.rd.tenure}
                </label>
                <span className="text-sm font-bold text-[#DC3741] tabular-nums">
                  {rdTenure} {locale === "hi" ? "माह" : "mo"}
                </span>
              </div>
              <input
                id="rd-tenure"
                type="range"
                min={6}
                max={120}
                step={6}
                value={rdTenure}
                onChange={(e) => setRdTenure(Number(e.target.value))}
                className="w-full csfb-slider"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF8F5] rounded-xl border border-[#EAE8E6] p-6 space-y-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#626060]">
                {dict.rd.maturityValue}
              </div>
              <div className="text-3xl font-bold text-[#DC3741] mt-1 tabular-nums">
                {formatINR(rdResult.maturityValue, locale)}
              </div>
            </div>
            <div className="space-y-2.5 pt-3 border-t border-[#EAE8E6] text-sm">
              <div className="flex justify-between">
                <span className="text-[#626060]">{dict.rd.totalInvestment}</span>
                <span className="font-semibold text-[#252525] tabular-nums">
                  {formatINR(rdResult.totalInvestment, locale)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#626060]">{dict.rd.estimatedInterest}</span>
                <span className="font-semibold text-[#252525] tabular-nums">
                  {formatINR(rdResult.estimatedInterest, locale)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <p className="text-[11px] text-[#626060] mt-6 pt-4 border-t border-[#EAE8E6]">
        {dict.disclaimer}
      </p>
    </div>
  );
}
