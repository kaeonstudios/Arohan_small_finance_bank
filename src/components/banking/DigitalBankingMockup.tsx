"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  ArrowUpRight,
  Smartphone,
  QrCode,
  FileCheck2,
  SlidersHorizontal,
} from "lucide-react";
import type { Locale } from "@/types/banking";
import { cn } from "@/lib/utils";

interface DigitalBankingMockupProps {
  locale: Locale;
  notice: string;
}

type MockTab = "overview" | "transfer" | "manage";

export function DigitalBankingMockup({
  locale,
  notice,
}: DigitalBankingMockupProps) {
  const [tab, setTab] = useState<MockTab>("overview");
  const [cardFrozen, setCardFrozen] = useState(false);
  const prefersReduced = useReducedMotion();
  const isHi = locale === "hi";

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-[320px] rounded-[2.2rem] bg-[#252525] p-3 shadow-xl border border-[#3A3A3A]">
        <div className="rounded-[1.7rem] bg-[#FAF8F5] overflow-hidden">
          {/* App Header */}
          <div className="bg-white px-5 pt-4 pb-3 border-b border-[#EAE8E6]">
            <div className="w-14 h-1 bg-[#EAE8E6] rounded-full mx-auto mb-3" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#DC3741]">
                  {isHi ? "आरोहण मोबाइल पूर्वावलोकन" : "Aarohan Mobile Preview"}
                </div>
                <div className="text-sm font-bold text-[#252525]">
                  {isHi ? "आरोहण मोबाइल" : "Aarohan Mobile"}
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#FCEDEF] flex items-center justify-center">
                <Smartphone className="w-4 h-4 text-[#DC3741]" />
              </div>
            </div>

            {/* Interactive Demo Tabs */}
            <div className="grid grid-cols-3 gap-1 mt-3 bg-[#FAF8F5] p-1 rounded-lg border border-[#EAE8E6]">
              {(
                [
                  { id: "overview", label: isHi ? "सारांश" : "Overview" },
                  { id: "transfer", label: isHi ? "ट्रांसफर" : "Transfer" },
                  { id: "manage", label: isHi ? "नियंत्रण" : "Manage" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "py-1 text-[10px] font-semibold rounded transition-colors cursor-pointer",
                    tab === t.id
                      ? "bg-[#DC3741] text-white"
                      : "text-[#626060] hover:text-[#252525]"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Tab Body */}
          <div className="p-4 min-h-[285px]">
            <AnimatePresence mode="wait">
              {tab === "overview" && (
                <motion.div
                  key="overview"
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="rounded-xl bg-[#252525] text-white p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-white/70">
                      <span>{isHi ? "बचत खाता •••• 4821" : "Savings •••• 4821"}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#F8BB86]" />
                    </div>
                    <div className="text-xl font-bold tracking-tight">₹ 1,48,520.00</div>
                    <div className="text-[10px] text-[#F8BB86]">
                      {isHi ? "उदाहरणात्मक शेष राशि" : "Illustrative Balance"}
                    </div>
                  </div>

                  <div className="bg-white border border-[#EAE8E6] rounded-xl p-3 space-y-2">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#626060]">
                      {isHi ? "हालिया लेन-देन" : "Recent Transactions"}
                    </div>
                    <div className="flex justify-between text-xs py-1 border-b border-[#EAE8E6]">
                      <span className="text-[#252525]">{isHi ? "UPI भुगतान" : "UPI Payment"}</span>
                      <span className="font-semibold text-[#252525]">- ₹1,250</span>
                    </div>
                    <div className="flex justify-between text-xs py-1">
                      <span className="text-[#252525]">{isHi ? "FD ब्याज" : "FD Interest"}</span>
                      <span className="font-semibold text-[#DC3741]">+ ₹2,180</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {tab === "transfer" && (
                <motion.div
                  key="transfer"
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white border border-[#EAE8E6] rounded-lg p-2.5 text-center">
                      <ArrowUpRight className="w-4 h-4 text-[#DC3741] mx-auto mb-1" />
                      <div className="text-[10px] font-semibold text-[#252525]">IMPS</div>
                    </div>
                    <div className="bg-white border border-[#EAE8E6] rounded-lg p-2.5 text-center">
                      <QrCode className="w-4 h-4 text-[#DC3741] mx-auto mb-1" />
                      <div className="text-[10px] font-semibold text-[#252525]">UPI</div>
                    </div>
                    <div className="bg-white border border-[#EAE8E6] rounded-lg p-2.5 text-center">
                      <FileCheck2 className="w-4 h-4 text-[#DC3741] mx-auto mb-1" />
                      <div className="text-[10px] font-semibold text-[#252525]">NEFT</div>
                    </div>
                  </div>

                  <div className="bg-white border border-[#EAE8E6] rounded-xl p-3.5 space-y-2 text-xs">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#626060]">
                      {isHi ? "त्वरित लाभार्थी" : "Quick Beneficiary"}
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-[#EAE8E6]">
                      <span className="font-medium text-[#252525]">
                        {isHi ? "गुरप्रीत सिंह" : "Gurpreet Singh"}
                      </span>
                      <span className="text-[10px] text-[#DC3741] font-semibold">IMPS</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="font-medium text-[#252525]">
                        {isHi ? "शर्मा एंटरप्राइजेज" : "Sharma Enterprises"}
                      </span>
                      <span className="text-[10px] text-[#DC3741] font-semibold">NEFT</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {tab === "manage" && (
                <motion.div
                  key="manage"
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="bg-white border border-[#EAE8E6] rounded-xl p-3.5 space-y-3 text-xs">
                    <div className="flex items-center gap-2 font-bold text-[#252525]">
                      <SlidersHorizontal className="w-4 h-4 text-[#DC3741]" />
                      <span>{isHi ? "खाता एवं कार्ड नियंत्रण" : "Account & Card Controls"}</span>
                    </div>

                    <div className="flex items-center justify-between py-1 border-b border-[#EAE8E6]">
                      <span className="text-[#626060]">
                        {isHi ? "अस्थायी कार्ड लॉक" : "Temporary Card Lock"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCardFrozen(!cardFrozen)}
                        className={cn(
                          "px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors",
                          cardFrozen
                            ? "bg-[#DC3741] text-white"
                            : "bg-[#FAF8F5] border border-[#EAE8E6] text-[#252525]"
                        )}
                      >
                        {cardFrozen ? (isHi ? "लॉक" : "Locked") : isHi ? "सक्रिय" : "Active"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-1">
                      <span className="text-[#626060]">
                        {isHi ? "ऑनलाइन Re-KYC स्थिति" : "Online Re-KYC Status"}
                      </span>
                      <span className="text-[10px] font-semibold text-[#DC3741]">
                        {isHi ? "अद्यतन" : "Up to date"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-[#626060] text-center mt-3 max-w-[280px]">
        {notice}
      </p>
    </div>
  );
}
