import type { ProductItem } from "@/types/banking";

export const PRODUCTS: ProductItem[] = [
  {
    id: "savings-accounts",
    category: "accounts",
    slug: "savings-accounts",
    href: "/savings-accounts",
    title: { en: "Savings Accounts", hi: "बचत खाता" },
    subtitle: {
      en: "Everyday banking with flexibility & care",
      hi: "रोज़मर्रा की बैंकिंग, सहजता और भरोसे के साथ",
    },
    description: {
      en: "Choose from Regular Savings, Capital E-Saving, Saver, and Super Saver accounts designed for families, professionals, and senior citizens.",
      hi: "परिवारों, पेशेवरों और वरिष्ठ नागरिकों के लिए नियमित बचत, कैपिटल ई-सेविंग, सेवर और सुपर सेवर खातों में से चुनें।",
    },
    features: {
      en: [
        "Digital onboarding via Capital E-Saving",
        "Free RuPay / Debit Card options",
        "24×7 NEFT, RTGS & IMPS access",
        "Passbook & Capital Mobile+ access",
      ],
      hi: [
        "कैपिटल ई-सेविंग द्वारा डिजिटल खाता खोलना",
        "निःशुल्क RuPay / डेबिट कार्ड विकल्प",
        "24×7 NEFT, RTGS और IMPS सुविधा",
        "पासबुक और कैपिटल मोबाइल+ ऐप एक्सेस",
      ],
    },
    eligibility: {
      en: [
        "Resident individuals (single or joint)",
        "Minors above 10 years (with guardian)",
        "HUFs, trusts, and eligible societies",
      ],
      hi: [
        "निवासी व्यक्ति (एकल या संयुक्त)",
        "10 वर्ष से अधिक आयु के नाबालिग (अभिभावक सहित)",
        "HUF, ट्रस्ट एवं पात्र संस्थाएँ",
      ],
    },
    documents: {
      en: ["Aadhaar Card / Passport / Voter ID", "PAN Card (or Form 60)", "Recent passport-size photograph"],
      hi: ["आधार कार्ड / पासपोर्ट / मतदाता पहचान पत्र", "पैन कार्ड (या फॉर्म 60)", "नवीनतम पासपोर्ट आकार का फोटो"],
    },
    highlight: true,
  },
  {
    id: "current-accounts",
    category: "accounts",
    slug: "current-accounts",
    href: "/business-banking",
    title: { en: "Current Accounts", hi: "चालू खाता" },
    subtitle: {
      en: "Built for traders, MSMEs & enterprises",
      hi: "व्यापारियों, MSME और उद्यमों के लिए उपयुक्त",
    },
    description: {
      en: "Seamless business transactions with higher cash handling limits, RTGS/NEFT facilities, and dedicated branch relationship support.",
      hi: "उच्च नकद लेन-देन सीमा, RTGS/NEFT सुविधा और समर्पित शाखा सहायता के साथ सुगम व्यावसायिक बैंकिंग।",
    },
    features: {
      en: [
        "Tailored variants for traders & corporates",
        "POS & QR payment integration",
        "RERA-compliant account options",
        "Multi-city cheque & fund collection",
      ],
      hi: [
        "व्यापारियों और कॉर्पोरेट्स के लिए विशेष विकल्प",
        "POS और QR भुगतान एकीकरण",
        "RERA-अनुपालित खाता विकल्प",
        "मल्टी-सिटी चेक और फंड संग्रहण",
      ],
    },
  },
  {
    id: "fixed-deposits",
    category: "deposits",
    slug: "fixed-deposits",
    href: "/deposits",
    title: { en: "Fixed Deposits", hi: "सावधि जमा" },
    subtitle: {
      en: "Steady returns with flexible tenures",
      hi: "लचीली अवधि के साथ स्थिर प्रतिफल",
    },
    description: {
      en: "Grow your savings securely with Cumulative, Short-Term, Monthly/Quarterly payout, and Tax Saver Fixed Deposits—with additional benefits for senior citizens.",
      hi: "संचयी, अल्पकालिक, मासिक/तिमाही भुगतान और टैक्स सेवर सावधि जमा के साथ अपनी बचत सुरक्षित बढ़ाएँ—वरिष्ठ नागरिकों के लिए अतिरिक्त लाभ सहित।",
    },
    features: {
      en: [
        "Flexible tenures from 7 days to 10 years",
        "Monthly, quarterly, or cumulative payout",
        "Preferential rates for senior citizens",
        "Overdraft / loan facility against FD",
      ],
      hi: [
        "7 दिन से 10 वर्ष तक की लचीली अवधि",
        "मासिक, तिमाही या संचयी ब्याज भुगतान",
        "वरिष्ठ नागरिकों के लिए विशेष ब्याज दरें",
        "FD के विरुद्ध ओवरड्राफ्ट / ऋण सुविधा",
      ],
    },
    highlight: true,
  },
  {
    id: "recurring-deposits",
    category: "deposits",
    slug: "recurring-deposits",
    href: "/deposits#rd",
    title: { en: "Recurring Deposits", hi: "आवर्ती जमा" },
    subtitle: {
      en: "Disciplined monthly wealth creation",
      hi: "नियमित मासिक बचत से लक्ष्य प्राप्ति",
    },
    description: {
      en: "Build a corpus systematically with fixed monthly instalments tailored for family goals, education, and planned milestones.",
      hi: "परिवार के लक्ष्यों, शिक्षा और महत्वपूर्ण पड़ावों के लिए निश्चित मासिक किस्तों द्वारा व्यवस्थित कोष बनाएँ।",
    },
    features: {
      en: [
        "Start with modest monthly instalments",
        "Standing instruction auto-debit from Savings",
        "Predictable maturity value",
        "Nomination & premature withdrawal options",
      ],
      hi: [
        "सुलभ मासिक किस्त से शुरुआत",
        "बचत खाते से ऑटो-डेबिट सुविधा",
        "निश्चित परिपक्वता राशि",
        "नामांकन और समयपूर्व निकासी विकल्प",
      ],
    },
  },
  {
    id: "housing-loans",
    category: "loans",
    slug: "housing-loans",
    href: "/loans#housing",
    title: { en: "Housing Loans", hi: "गृह ऋण" },
    subtitle: {
      en: "Financing your family's home",
      hi: "आपके परिवार के अपने घर का सपना",
    },
    description: {
      en: "Transparent home purchase, construction, and renovation financing with doorstep guidance across Punjab, Haryana, Delhi, Rajasthan, and Himachal Pradesh.",
      hi: "पंजाब, हरियाणा, दिल्ली, राजस्थान और हिमाचल प्रदेश में घर खरीदने, निर्माण या नवीनीकरण के लिए पारदर्शी गृह ऋण।",
    },
    features: {
      en: [
        "Home purchase, construction & extension",
        "Flexible repayment tenures",
        "Transparent processing & documentation",
        "Dedicated regional credit officers",
      ],
      hi: [
        "घर खरीद, निर्माण और विस्तार हेतु ऋण",
        "लचीली पुनर्भुगतान अवधि",
        "पारदर्शी प्रक्रिया और दस्तावेज़ीकरण",
        "समर्पित क्षेत्रीय ऋण अधिकारी",
      ],
    },
    highlight: true,
  },
  {
    id: "gold-loans",
    category: "loans",
    slug: "gold-loans",
    href: "/loans#gold",
    title: { en: "Gold Loans", hi: "स्वर्ण ऋण" },
    subtitle: {
      en: "Quick liquidity against gold ornaments",
      hi: "स्वर्ण आभूषणों पर त्वरित वित्तीय सहायता",
    },
    description: {
      en: "Unlock immediate funds for personal, agricultural, or business needs with safe vault custody and minimal paperwork.",
      hi: "सुरक्षित वॉल्ट संरक्षण और न्यूनतम कागजी कार्रवाई के साथ व्यक्तिगत, कृषि या व्यावसायिक आवश्यकताओं के लिए तुरंत धन प्राप्त करें।",
    },
    features: {
      en: [
        "Fast valuation & quick disbursal",
        "Insured bank vault security",
        "Flexible repayment options",
        "No hidden charges",
      ],
      hi: [
        "त्वरित मूल्यांकन और शीघ्र वितरण",
        "बीमित बैंक वॉल्ट सुरक्षा",
        "लचीले पुनर्भुगतान विकल्प",
        "कोई छिपे हुए शुल्क नहीं",
      ],
    },
  },
  {
    id: "personal-loans",
    category: "loans",
    slug: "personal-loans",
    href: "/loans#personal",
    title: { en: "Personal Loans", hi: "व्यक्तिगत ऋण" },
    subtitle: {
      en: "Support for life's important moments",
      hi: "जीवन की महत्वपूर्ण आवश्यकताओं के लिए सहायता",
    },
    description: {
      en: "Multi-purpose financing for family celebrations, education, medical needs, or travel with clear EMI schedules.",
      hi: "पारिवारिक आयोजनों, शिक्षा, चिकित्सा या यात्रा के लिए स्पष्ट ईएमआई योजना के साथ बहुउद्देशीय व्यक्तिगत ऋण।",
    },
    features: {
      en: [
        "Multi-purpose usage flexibility",
        "Fixed monthly EMI clarity",
        "Quick branch & digital assistance",
        "Tailored for salaried & self-employed",
      ],
      hi: [
        "बहुउद्देशीय उपयोग की सुविधा",
        "निश्चित मासिक ईएमआई स्पष्टता",
        "शीघ्र शाखा एवं डिजिटल सहायता",
        "वेतनभोगी और स्व-नियोजित के लिए उपयुक्त",
      ],
    },
  },
  {
    id: "msme-loans",
    category: "business",
    slug: "msme-loans",
    href: "/business-banking#msme",
    title: { en: "MSME Loans", hi: "MSME ऋण" },
    subtitle: {
      en: "Fueling North India's enterprises",
      hi: "उत्तर भारत के उद्यमों को गति",
    },
    description: {
      en: "Working capital, machinery finance, and secured business term loans designed for manufacturers, traders, and service enterprises.",
      hi: "विनिर्माताओं, व्यापारियों और सेवा उद्यमों के लिए कार्यशील पूँजी, मशीनरी वित्त और सुरक्षित व्यावसायिक ऋण।",
    },
    features: {
      en: [
        "Cash credit & overdraft facilities",
        "Machinery & equipment term loans",
        "Bank guarantees & trade support",
        "Local relationship managers",
      ],
      hi: [
        "कैश क्रेडिट और ओवरड्राफ्ट सुविधा",
        "मशीनरी एवं उपकरण टर्म लोन",
        "बैंक गारंटी और व्यापार सहायता",
        "स्थानीय रिलेशनशिप मैनेजर",
      ],
    },
    highlight: true,
  },
];
