import type { RateEntry } from "@/types/banking";

export const RATES_EFFECTIVE_DATE = {
  en: "Indicative Rate Schedule — Effective January 1, 2027",
  hi: "संकेतक दर तालिका — प्रभावी 1 जनवरी 2027",
};

export const FEATURED_FD_SUMMARY = {
  regularRate: "7.50% p.a.",
  seniorRate: "8.00% p.a.",
  tenure: { en: "18 – 24 Months", hi: "18 – 24 माह" },
  minDeposit: "₹10,000",
};

export const CENTRAL_RATES: RateEntry[] = [
  {
    id: "savings-regular",
    category: "savings",
    group: "deposits",
    product: {
      en: "Savings Account (Up to ₹10 Lakh)",
      hi: "बचत खाता (₹10 लाख तक)",
    },
    minTenure: { en: "On-demand", hi: "माँग पर" },
    maxTenure: { en: "No limit", hi: "कोई सीमा नहीं" },
    interestRate: "3.50% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Resident individuals & HUFs", hi: "निवासी व्यक्ति एवं HUF" },
    conditions: {
      en: "Calculated on daily balance; credited quarterly (sample demo rate).",
      hi: "दैनिक शेष पर गणना; तिमाही जमा (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "savings-premier",
    category: "savings",
    group: "deposits",
    product: {
      en: "Savings Account (Above ₹10 Lakh)",
      hi: "बचत खाता (₹10 लाख से अधिक)",
    },
    minTenure: { en: "On-demand", hi: "माँग पर" },
    maxTenure: { en: "No limit", hi: "कोई सीमा नहीं" },
    interestRate: "5.25% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Resident & Super Saver accounts", hi: "निवासी एवं सुपर सेवर खाते" },
    conditions: {
      en: "Applicable on incremental slab above ₹10 Lakh (sample demo rate).",
      hi: "₹10 लाख से अधिक की क्रमिक राशि पर लागू (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "fd-short",
    category: "domestic_fd",
    group: "deposits",
    product: {
      en: "Domestic Fixed Deposit (7 Days – 179 Days)",
      hi: "घरेलू सावधि जमा (7 दिन – 179 दिन)",
    },
    minTenure: { en: "7 Days", hi: "7 दिन" },
    maxTenure: { en: "179 Days", hi: "179 दिन" },
    interestRate: "5.00% p.a.",
    seniorRate: "5.50% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Min. ₹10,000 | Under ₹3 Cr", hi: "न्यूनतम ₹10,000 | ₹3 करोड़ से कम" },
    conditions: {
      en: "Simple interest for tenures under 6 months (sample demo rate).",
      hi: "6 माह से कम अवधि पर साधारण ब्याज (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "fd-medium",
    category: "domestic_fd",
    group: "deposits",
    product: {
      en: "Domestic Fixed Deposit (18 Months – 24 Months)",
      hi: "घरेलू सावधि जमा (18 माह – 24 माह)",
    },
    minTenure: { en: "18 Months", hi: "18 माह" },
    maxTenure: { en: "24 Months", hi: "24 माह" },
    interestRate: "7.50% p.a.",
    seniorRate: "8.00% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Resident individuals & HUFs", hi: "निवासी व्यक्ति एवं HUF" },
    conditions: {
      en: "Quarterly compounding for cumulative; monthly/quarterly payout available.",
      hi: "संचयी हेतु तिमाही चक्रवृद्धि; मासिक/तिमाही भुगतान उपलब्ध।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "fd-senior",
    category: "senior_citizen_fd",
    group: "deposits",
    product: {
      en: "Senior Citizen Special FD (2 Years – 5 Years)",
      hi: "वरिष्ठ नागरिक विशेष FD (2 वर्ष – 5 वर्ष)",
    },
    minTenure: { en: "24 Months", hi: "24 माह" },
    maxTenure: { en: "60 Months", hi: "60 माह" },
    interestRate: "7.75% p.a.",
    seniorRate: "7.75% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Resident individuals aged 60+", hi: "60+ आयु के निवासी वरिष्ठ नागरिक" },
    conditions: {
      en: "Includes +0.50% p.a. senior citizen benefit (sample demo rate).",
      hi: "+0.50% वार्षिक वरिष्ठ नागरिक लाभ शामिल (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "fd-nri",
    category: "nri_fd",
    group: "deposits",
    product: {
      en: "NRE / NRO Term Deposit (1 Year – 5 Years)",
      hi: "NRE / NRO सावधि जमा (1 वर्ष – 5 वर्ष)",
    },
    minTenure: { en: "12 Months", hi: "12 माह" },
    maxTenure: { en: "60 Months", hi: "60 माह" },
    interestRate: "7.10% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Non-Resident Indians (NRIs)", hi: "अनिवासी भारतीय (NRI)" },
    conditions: {
      en: "Minimum 1-year tenure required for NRE deposits (sample demo rate).",
      hi: "NRE जमा के लिए न्यूनतम 1 वर्ष की अवधि आवश्यक (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "fd-bulk",
    category: "domestic_fd",
    group: "deposits",
    product: {
      en: "Bulk Term Deposit (₹3 Cr and above)",
      hi: "बल्क सावधि जमा (₹3 करोड़ और अधिक)",
    },
    minTenure: { en: "90 Days", hi: "90 दिन" },
    maxTenure: { en: "36 Months", hi: "36 माह" },
    interestRate: "7.15% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Corporates, Institutions & HNIs", hi: "कॉर्पोरेट, संस्थान एवं HNI" },
    conditions: {
      en: "Premature withdrawal terms differ for bulk deposits (sample demo rate).",
      hi: "बल्क जमा के लिए समयपूर्व निकासी शर्तें भिन्न हैं (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "loan-housing",
    category: "housing_loan",
    group: "loans",
    product: {
      en: "Home Loan (Purchase / Construction)",
      hi: "गृह ऋण (खरीद / निर्माण)",
    },
    minTenure: { en: "3 Years", hi: "3 वर्ष" },
    maxTenure: { en: "25 Years", hi: "25 वर्ष" },
    interestRate: "8.85% – 10.25% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Salaried & Self-employed", hi: "वेतनभोगी एवं स्व-नियोजित" },
    conditions: {
      en: "Subject to credit profile, property valuation & LTV norms (sample demo rate).",
      hi: "क्रेडिट प्रोफ़ाइल, संपत्ति मूल्यांकन और LTV मानदंडों के अधीन (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "loan-gold",
    category: "gold_loan",
    group: "loans",
    product: {
      en: "Gold Loan (Against Gold Ornaments)",
      hi: "स्वर्ण ऋण (स्वर्ण आभूषणों पर)",
    },
    minTenure: { en: "3 Months", hi: "3 माह" },
    maxTenure: { en: "24 Months", hi: "24 माह" },
    interestRate: "9.50% – 12.00% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Resident individuals aged 18+", hi: "18+ आयु के निवासी व्यक्ति" },
    conditions: {
      en: "Up to 75% LTV of gold ornament value (sample demo rate).",
      hi: "स्वर्ण आभूषण मूल्य के 75% तक LTV (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "loan-personal",
    category: "personal_loan",
    group: "loans",
    product: {
      en: "Personal Loan (Multi-Purpose)",
      hi: "व्यक्तिगत ऋण (बहुउद्देशीय)",
    },
    minTenure: { en: "12 Months", hi: "12 माह" },
    maxTenure: { en: "60 Months", hi: "60 माह" },
    interestRate: "11.50% – 15.25% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Salaried & Professionals", hi: "वेतनभोगी एवं पेशेवर" },
    conditions: {
      en: "Based on income stability and credit bureau score (sample demo rate).",
      hi: "आय स्थिरता और क्रेडिट स्कोर के आधार पर (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "loan-vehicle",
    category: "vehicle_loan",
    group: "loans",
    product: {
      en: "Vehicle Loan (New & Pre-Owned)",
      hi: "वाहन ऋण (नया एवं प्री-ओन्ड)",
    },
    minTenure: { en: "12 Months", hi: "12 माह" },
    maxTenure: { en: "84 Months", hi: "84 माह" },
    interestRate: "9.25% – 12.75% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "Individuals & Fleet Owners", hi: "व्यक्ति एवं वाहन मालिक" },
    conditions: {
      en: "Hypothecation of vehicle; comprehensive insurance required (sample demo rate).",
      hi: "वाहन का हाइपोथिकेशन एवं बीमा अनिवार्य (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
  {
    id: "loan-business",
    category: "business_loan",
    group: "loans",
    product: {
      en: "Business / MSME / LAP Financing",
      hi: "व्यावसायिक / MSME / संपत्ति ऋण",
    },
    minTenure: { en: "12 Months", hi: "12 माह" },
    maxTenure: { en: "180 Months", hi: "180 माह" },
    interestRate: "9.75% – 13.50% p.a.",
    effectiveDate: { en: "01 Jan 2027", hi: "01 जन 2027" },
    eligibility: { en: "MSMEs, Traders & Manufacturers", hi: "MSME, व्यापारी एवं विनिर्माता" },
    conditions: {
      en: "Secured against property, machinery, or receivables (sample demo rate).",
      hi: "संपत्ति, मशीनरी या प्राप्य के विरुद्ध सुरक्षित (नमूना डेमो दर)।",
    },
    verificationStatus: { en: "Indicative Rate", hi: "संकेतक दर" },
  },
];

export const SERVICE_CHARGES = [
  {
    item: { en: "NEFT / RTGS (Digital Channels)", hi: "NEFT / RTGS (डिजिटल माध्यम)" },
    charge: { en: "Nil", hi: "निःशुल्क" },
  },
  {
    item: { en: "IMPS Fund Transfer (Up to ₹1 Lakh)", hi: "IMPS धन अंतरण (₹1 लाख तक)" },
    charge: { en: "₹2 + GST (Sample)", hi: "₹2 + GST (नमूना)" },
  },
  {
    item: { en: "RuPay Classic Debit Card Annual Fee", hi: "RuPay क्लासिक डेबिट कार्ड वार्षिक शुल्क" },
    charge: { en: "₹150 + GST (Sample)", hi: "₹150 + GST (नमूना)" },
  },
  {
    item: { en: "Duplicate Passbook / Statement (Branch)", hi: "डुप्लीकेट पासबुक / विवरण (शाखा)" },
    charge: { en: "₹100 + GST (Sample)", hi: "₹100 + GST (नमूना)" },
  },
  {
    item: { en: "Loan Processing Fee (Indicative)", hi: "ऋण प्रोसेसिंग शुल्क (संकेतक)" },
    charge: { en: "Up to 1.00% + GST (Sample)", hi: "अधिकतम 1.00% + GST (नमूना)" },
  },
];
