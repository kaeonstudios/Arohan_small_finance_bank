"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import type { Locale } from "@/types/banking";
import type { Dictionary } from "@/lib/localization/dictionary";

interface EnquiryFormProps {
  locale: Locale;
  dict: Dictionary["forms"];
  defaultTopic?: string;
}

export function EnquiryForm({ locale, dict, defaultTopic }: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const schema = z.object({
    fullName: z.string().trim().min(2, dict.errors.name),
    email: z.string().trim().email(dict.errors.email),
    phone: z
      .string()
      .trim()
      .regex(/^[6-9]\d{9}$/, dict.errors.phone),
    city: z.string().trim().optional(),
    topic: z.string().min(1),
    message: z.string().trim().min(10, dict.errors.message),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      topic:
        defaultTopic ||
        (locale === "hi" ? "सामान्य बैंकिंग पूछताछ" : "General Banking Enquiry"),
    },
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 350));
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-[#EAE8E6] p-8 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-[#DC3741] mx-auto" />
        <h3 className="text-xl font-bold text-[#252525]">{dict.successTitle}</h3>
        <p className="text-sm text-[#626060] max-w-md mx-auto leading-relaxed">
          {dict.successBody}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-5 py-2.5 text-xs font-semibold bg-[#FAF8F5] border border-[#EAE8E6] rounded-md text-[#252525] hover:border-[#252525] cursor-pointer"
        >
          {locale === "hi" ? "नई पूछताछ भेजें" : "Send Another Enquiry"}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white rounded-2xl border border-[#EAE8E6] p-6 sm:p-8 space-y-5"
    >
      <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FCEDEF] border border-[#DC3741]/20 text-xs text-[#701E32]">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#DC3741]" />
        <span>{dict.demoNotice}</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold text-[#252525] mb-1.5"
          >
            {dict.fullName} *
          </label>
          <input
            id="enquiry-name"
            type="text"
            {...register("fullName")}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] text-[#252525] focus:outline-none focus:border-[#DC3741]"
          />
          {errors.fullName && (
            <p className="text-xs text-[#DC3741] mt-1">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-semibold text-[#252525] mb-1.5"
          >
            {dict.phone} *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            placeholder="98XXXXXXXX"
            {...register("phone")}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] text-[#252525] focus:outline-none focus:border-[#DC3741]"
          />
          {errors.phone && (
            <p className="text-xs text-[#DC3741] mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-semibold text-[#252525] mb-1.5"
          >
            {dict.email} *
          </label>
          <input
            id="enquiry-email"
            type="email"
            {...register("email")}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] text-[#252525] focus:outline-none focus:border-[#DC3741]"
          />
          {errors.email && (
            <p className="text-xs text-[#DC3741] mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-city"
            className="block text-xs font-semibold text-[#252525] mb-1.5"
          >
            {dict.city}
          </label>
          <input
            id="enquiry-city"
            type="text"
            {...register("city")}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] text-[#252525] focus:outline-none focus:border-[#DC3741]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-topic"
          className="block text-xs font-semibold text-[#252525] mb-1.5"
        >
          {dict.topic}
        </label>
        <select
          id="enquiry-topic"
          {...register("topic")}
          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] text-[#252525] focus:outline-none focus:border-[#DC3741]"
        >
          <option
            value={
              locale === "hi"
                ? "सामान्य बैंकिंग पूछताछ"
                : "General Banking Enquiry"
            }
          >
            {locale === "hi"
              ? "सामान्य बैंकिंग पूछताछ"
              : "General Banking Enquiry"}
          </option>
          <option
            value={
              locale === "hi"
                ? "बचत एवं सावधि जमा"
                : "Savings & Fixed Deposits"
            }
          >
            {locale === "hi"
              ? "बचत एवं सावधि जमा"
              : "Savings & Fixed Deposits"}
          </option>
          <option
            value={
              locale === "hi" ? "गृह / स्वर्ण / व्यक्तिगत ऋण" : "Housing / Gold / Personal Loans"
            }
          >
            {locale === "hi"
              ? "गृह / स्वर्ण / व्यक्तिगत ऋण"
              : "Housing / Gold / Personal Loans"}
          </option>
          <option
            value={
              locale === "hi"
                ? "व्यावसायिक बैंकिंग एवं MSME"
                : "Business Banking & MSME"
            }
          >
            {locale === "hi"
              ? "व्यावसायिक बैंकिंग एवं MSME"
              : "Business Banking & MSME"}
          </option>
          <option value={locale === "hi" ? "NRI बैंकिंग" : "NRI Banking"}>
            {locale === "hi" ? "NRI बैंकिंग" : "NRI Banking"}
          </option>
        </select>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-semibold text-[#252525] mb-1.5"
        >
          {dict.message} *
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          {...register("message")}
          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EAE8E6] bg-[#FAF8F5] text-[#252525] focus:outline-none focus:border-[#DC3741]"
        />
        {errors.message && (
          <p className="text-xs text-[#DC3741] mt-1">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors cursor-pointer disabled:opacity-60"
      >
        {isSubmitting ? dict.submitting : dict.submit}
      </button>
    </form>
  );
}
