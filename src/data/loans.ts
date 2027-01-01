import type { LoanDetail } from "@/types/banking";

export const LOAN_DETAILS: LoanDetail[] = [
  {
    slug: "home-loans",
    rateCategory: "housing_loan",
    title: { en: "Home Loans", hi: "गृह ऋण" },
    eyebrow: { en: "HOUSING FINANCE", hi: "आवास वित्त" },
    shortDesc: {
      en: "Purchase, construct, or renovate your family home with transparent terms.",
      hi: "पारदर्शी शर्तों के साथ अपना घर खरीदें, निर्माण करें या नवीनीकरण कराएँ।",
    },
    intro: {
      en: "Aarohan Home Loans are structured for families across North India seeking clear documentation, local branch guidance, and flexible repayment up to 25 years.",
      hi: "आरोहण गृह ऋण उत्तर भारत के परिवारों के लिए स्पष्ट दस्तावेज़ीकरण, स्थानीय शाखा मार्गदर्शन और 25 वर्षों तक के लचीले पुनर्भुगतान के साथ तैयार किए गए हैं।",
    },
    image: "/images/hero-family.jpg",
    indicativeRate: "8.85% – 10.25% p.a.",
    maxTenureLabel: { en: "Up to 25 Years", hi: "25 वर्ष तक" },
    benefits: {
      en: [
        "Financing for ready homes, plots + construction, and home extension",
        "Doorstep document guidance from regional credit officers",
        "Transparent fee structure with no hidden surprises",
        "Balance transfer option for existing housing loans",
      ],
      hi: [
        "तैयार घर, प्लॉट + निर्माण और घर के विस्तार के लिए वित्तपोषण",
        "क्षेत्रीय ऋण अधिकारियों द्वारा सुगम दस्तावेज़ मार्गदर्शन",
        "बिना किसी छिपे शुल्क के पारदर्शी संरचना",
        "मौजूदा गृह ऋण के लिए बैलेंस ट्रांसफर विकल्प",
      ],
    },
    eligibility: {
      en: [
        "Resident Indians & NRIs aged 21 to 65 years at loan maturity",
        "Salaried employees, self-employed professionals, and business owners",
        "Stable verifiable income and satisfactory credit history",
      ],
      hi: [
        "निवासी भारतीय और NRI (परिपक्वता पर आयु 21 से 65 वर्ष)",
        "वेतनभोगी कर्मचारी, स्व-नियोजित पेशेवर और व्यवसायी",
        "स्थिर सत्यापित आय और संतोषजनक क्रेडिट इतिहास",
      ],
    },
    documents: {
      en: [
        "KYC: Aadhaar, PAN, Passport / Voter ID",
        "Income Proof: Salary slips (3 months) / ITR (2 years) & bank statements",
        "Property Papers: Sale agreement, title chain & approved building plan",
      ],
      hi: [
        "KYC: आधार, पैन, पासपोर्ट / मतदाता पहचान पत्र",
        "आय प्रमाण: वेतन पर्ची (3 माह) / ITR (2 वर्ष) एवं बैंक विवरण",
        "संपत्ति दस्तावेज़: विक्रय अनुबंध, स्वामित्व श्रृंखला और स्वीकृत नक्शा",
      ],
    },
    charges: [
      { label: { en: "Indicative Processing Fee", hi: "संकेतक प्रोसेसिंग शुल्क" }, value: { en: "Up to 0.75% + GST (Sample)", hi: "0.75% + GST तक (नमूना)" } },
      { label: { en: "Legal & Technical Valuation", hi: "कानूनी एवं तकनीकी मूल्यांकन" }, value: { en: "At actuals (Sample)", hi: "वास्तविक व्यय अनुसार (नमूना)" } },
    ],
    processSteps: [
      { title: { en: "1. Submit Enquiry", hi: "1. पूछताछ दर्ज करें" }, desc: { en: "Share basic details online or at your nearest Aarohan branch.", hi: "ऑनलाइन या अपनी निकटतम आरोहण शाखा में विवरण साझा करें।" } },
      { title: { en: "2. Verification & Valuation", hi: "2. सत्यापन एवं मूल्यांकन" }, desc: { en: "Income assessment and property legal/technical review.", hi: "आय मूल्यांकन और संपत्ति की कानूनी/तकनीकी समीक्षा।" } },
      { title: { en: "3. Sanction & Disbursal", hi: "3. स्वीकृति एवं वितरण" }, desc: { en: "Clear sanction letter followed by scheduled disbursement.", hi: "स्पष्ट स्वीकृति पत्र के बाद निर्धारित वितरण।" } },
    ],
    relatedSlugs: ["loan-against-property", "personal-loans", "gold-loans"],
  },
  {
    slug: "gold-loans",
    rateCategory: "gold_loan",
    title: { en: "Gold Loans", hi: "स्वर्ण ऋण" },
    eyebrow: { en: "INSTANT LIQUIDITY", hi: "त्वरित नकद सहायता" },
    shortDesc: {
      en: "Quick funds against gold ornaments with insured bank vault custody.",
      hi: "बीमित बैंक वॉल्ट सुरक्षा के साथ स्वर्ण आभूषणों पर त्वरित धन।",
    },
    intro: {
      en: "Unlock the value of your family gold ornaments for personal, agricultural, or business contingencies without selling them.",
      hi: "अपनी पारिवारिक स्वर्ण संपत्ति को बेचे बिना व्यक्तिगत, कृषि या व्यावसायिक आवश्यकताओं के लिए उसका मूल्य प्राप्त करें।",
    },
    image: "/images/hero-savings.jpg",
    indicativeRate: "9.50% – 12.00% p.a.",
    maxTenureLabel: { en: "3 – 24 Months", hi: "3 – 24 माह" },
    benefits: {
      en: [
        "Fast in-branch gold valuation and quick turnaround",
        "Insured dual-custody bank vault storage",
        "Interest-only monthly or bullet repayment options",
      ],
      hi: [
        "शाखा में त्वरित स्वर्ण मूल्यांकन और शीघ्र प्रक्रिया",
        "बीमित दोहरे संरक्षण वाले बैंक वॉल्ट में सुरक्षा",
        "मासिक ब्याज या बुलेट पुनर्भुगतान के लचीले विकल्प",
      ],
    },
    eligibility: {
      en: ["Any resident Indian aged 18+ owning gold jewellery (18K–22K)"],
      hi: ["18+ आयु के कोई भी निवासी भारतीय जिनके पास 18K–22K स्वर्ण आभूषण हों"],
    },
    documents: {
      en: ["Aadhaar Card / Voter ID / Passport", "PAN Card (where applicable)", "1 passport photograph"],
      hi: ["आधार कार्ड / मतदाता पहचान पत्र / पासपोर्ट", "पैन कार्ड (जहाँ लागू हो)", "1 पासपोर्ट फोटो"],
    },
    charges: [
      { label: { en: "Valuation Charge", hi: "मूल्यांकन शुल्क" }, value: { en: "₹250 – ₹500 (Sample)", hi: "₹250 – ₹500 (नमूना)" } },
      { label: { en: "Foreclosure Fee", hi: "समयपूर्व बंद शुल्क" }, value: { en: "Nil after 3 months (Sample)", hi: "3 माह के बाद निःशुल्क (नमूना)" } },
    ],
    processSteps: [
      { title: { en: "1. Visit Branch with Jewellery", hi: "1. आभूषणों सहित शाखा जाएँ" }, desc: { en: "Bring gold ornaments and basic KYC.", hi: "स्वर्ण आभूषण और मूल KYC दस्तावेज़ साथ लाएँ।" } },
      { title: { en: "2. Purity Check", hi: "2. शुद्धता जाँच" }, desc: { en: "Transparent weight and purity assessment in your presence.", hi: "आपकी उपस्थिति में पारदर्शी वजन और शुद्धता परीक्षण।" } },
      { title: { en: "3. Same-Day Credit", hi: "3. उसी दिन ऋण राशि" }, desc: { en: "Funds credited directly to your savings account.", hi: "राशि सीधे आपके बचत खाते में जमा।" } },
    ],
    relatedSlugs: ["personal-loans", "agriculture-loans", "home-loans"],
  },
  {
    slug: "personal-loans",
    rateCategory: "personal_loan",
    title: { en: "Personal Loans", hi: "व्यक्तिगत ऋण" },
    eyebrow: { en: "PERSONAL CREDIT", hi: "व्यक्तिगत वित्त" },
    shortDesc: {
      en: "Flexible financing for education, medical care, or family celebrations.",
      hi: "शिक्षा, चिकित्सा या पारिवारिक आयोजनों के लिए लचीला वित्तपोषण।",
    },
    intro: {
      en: "Designed for salaried employees and self-employed professionals needing predictable EMIs for planned or urgent personal expenses.",
      hi: "वेतनभोगी कर्मचारियों और स्व-नियोजित पेशेवरों के लिए निश्चित ईएमआई के साथ व्यक्तिगत खर्चों हेतु उपयुक्त ऋण।",
    },
    image: "/images/nri-banking.jpg",
    indicativeRate: "11.50% – 15.25% p.a.",
    maxTenureLabel: { en: "Up to 60 Months", hi: "60 माह तक" },
    benefits: {
      en: ["Multi-purpose usage with fixed monthly EMIs", "Minimal documentation for existing account holders", "Flexible 12 to 60 month tenure"],
      hi: ["निश्चित मासिक ईएमआई के साथ बहुउद्देशीय उपयोग", "मौजूदा खाताधारकों के लिए न्यूनतम दस्तावेज़", "12 से 60 माह की लचीली अवधि"],
    },
    eligibility: {
      en: ["Salaried or self-employed individuals aged 21–60", "Minimum 1 year of continuous employment/business"],
      hi: ["21–60 वर्ष के वेतनभोगी या स्व-नियोजित व्यक्ति", "न्यूनतम 1 वर्ष का निरंतर रोजगार/व्यवसाय"],
    },
    documents: {
      en: ["KYC (Aadhaar & PAN)", "Last 3 months salary slips / 6 months bank statement"],
      hi: ["KYC (आधार और पैन)", "पिछले 3 माह की वेतन पर्ची / 6 माह का बैंक विवरण"],
    },
    charges: [
      { label: { en: "Processing Fee", hi: "प्रोसेसिंग शुल्क" }, value: { en: "Up to 1.50% + GST (Sample)", hi: "1.50% + GST तक (नमूना)" } },
    ],
    processSteps: [
      { title: { en: "1. Eligibility Check", hi: "1. पात्रता जाँच" }, desc: { en: "Estimate affordable EMI using our calculator.", hi: "हमारे कैलकुलेटर से अनुमानित ईएमआई जाँचें।" } },
      { title: { en: "2. Document Review", hi: "2. दस्तावेज़ समीक्षा" }, desc: { en: "Quick verification of income and KYC.", hi: "आय और KYC का त्वरित सत्यापन।" } },
      { title: { en: "3. Account Disbursal", hi: "3. खाते में वितरण" }, desc: { en: "Direct transfer upon final approval.", hi: "अंतिम स्वीकृति पर सीधा हस्तांतरण।" } },
    ],
    relatedSlugs: ["gold-loans", "vehicle-loans", "home-loans"],
  },
  {
    slug: "vehicle-loans",
    rateCategory: "vehicle_loan",
    title: { en: "Vehicle Loans", hi: "वाहन ऋण" },
    eyebrow: { en: "MOBILITY FINANCE", hi: "वाहन वित्त" },
    shortDesc: {
      en: "Financing for new cars, two-wheelers, and commercial vehicles.",
      hi: "नई कार, दोपहिया और वाणिज्यिक वाहनों के लिए सरल वित्तपोषण।",
    },
    intro: {
      en: "Whether upgrading your family car or adding a commercial vehicle for business deliveries, Aarohan offers structured repayment schedules.",
      hi: "चाहे पारिवारिक कार खरीदनी हो या व्यवसाय के लिए वाणिज्यिक वाहन, आरोहण सुव्यवस्थित पुनर्भुगतान प्रदान करता है।",
    },
    image: "/images/hero-business.jpg",
    indicativeRate: "9.25% – 12.75% p.a.",
    maxTenureLabel: { en: "Up to 84 Months", hi: "84 माह तक" },
    benefits: {
      en: ["Up to 85–90% on-road financing (illustrative)", "Covers new & pre-owned vehicles", "Simple EMI deduction from Aarohan Savings Account"],
      hi: ["ऑन-रोड मूल्य का 85–90% तक वित्तपोषण (संकेतक)", "नए और प्री-ओन्ड दोनों वाहन शामिल", "बचत खाते से सरल ईएमआई भुगतान"],
    },
    eligibility: {
      en: ["Resident individuals, farmers & business entities aged 21–65"],
      hi: ["21–65 वर्ष के निवासी व्यक्ति, किसान और व्यावसायिक संस्थाएँ"],
    },
    documents: {
      en: ["KYC documents", "Proforma invoice from dealer", "Income & bank statements"],
      hi: ["KYC दस्तावेज़", "डीलर से प्रोफॉर्मा चालान", "आय एवं बैंक विवरण"],
    },
    charges: [
      { label: { en: "Processing Fee", hi: "प्रोसेसिंग शुल्क" }, value: { en: "0.50% – 1.00% + GST (Sample)", hi: "0.50% – 1.00% + GST (नमूना)" } },
    ],
    processSteps: [
      { title: { en: "1. Dealer Quote", hi: "1. डीलर कोटेशन" }, desc: { en: "Select your vehicle and obtain a proforma invoice.", hi: "अपना वाहन चुनें और प्रोफॉर्मा चालान प्राप्त करें।" } },
      { title: { en: "2. Credit Approval", hi: "2. ऋण स्वीकृति" }, desc: { en: "Fast appraisal by branch credit team.", hi: "शाखा ऋण टीम द्वारा त्वरित मूल्यांकन।" } },
      { title: { en: "3. Delivery Order", hi: "3. डिलीवरी ऑर्डर" }, desc: { en: "Direct payment to dealer for vehicle delivery.", hi: "वाहन डिलीवरी के लिए डीलर को सीधा भुगतान।" } },
    ],
    relatedSlugs: ["personal-loans", "business-loans", "home-loans"],
  },
  {
    slug: "business-loans",
    rateCategory: "business_loan",
    title: { en: "Business & MSME Loans", hi: "व्यावसायिक एवं MSME ऋण" },
    eyebrow: { en: "ENTERPRISE CREDIT", hi: "उद्यम वित्त" },
    shortDesc: {
      en: "Working capital, machinery finance, and term loans for SMEs.",
      hi: "लघु एवं मध्यम उद्यमों के लिए कार्यशील पूँजी, मशीनरी और टर्म लोन।",
    },
    intro: {
      en: "Supporting traders, manufacturers, and service enterprises across North India with cash credit limits, overdrafts, and equipment term loans.",
      hi: "उत्तर भारत के व्यापारियों, विनिर्माताओं और सेवा उद्यमों को कैश क्रेडिट सीमा, ओवरड्राफ्ट और उपकरण टर्म लोन से सशक्त बनाना।",
    },
    image: "/images/hero-business.jpg",
    indicativeRate: "9.75% – 13.50% p.a.",
    maxTenureLabel: { en: "Up to 15 Years", hi: "15 वर्ष तक" },
    benefits: {
      en: ["Tailored cash credit & working capital limits", "Machinery & factory expansion term loans", "Dedicated local relationship manager"],
      hi: ["अनुकूलित कैश क्रेडिट और कार्यशील पूँजी सीमा", "मशीनरी एवं कारखाना विस्तार टर्म लोन", "समर्पित स्थानीय रिलेशनशिप मैनेजर"],
    },
    eligibility: {
      en: ["Proprietorships, partnerships, LLPs, and Pvt. Ltd. MSMEs with 2+ years vintage"],
      hi: ["2+ वर्ष के अनुभव वाले प्रोप्राइटरशिप, पार्टनरशिप, LLP और प्राइवेट लिमिटेड MSME"],
    },
    documents: {
      en: ["Business registration & GST returns", "2–3 years audited financials & ITR", "Collateral / property documents"],
      hi: ["व्यवसाय पंजीकरण एवं GST रिटर्न", "2–3 वर्ष के लेखापरीक्षित वित्तीय विवरण और ITR", "संपत्ति / जमानत दस्तावेज़"],
    },
    charges: [
      { label: { en: "Processing Fee", hi: "प्रोसेसिंग शुल्क" }, value: { en: "Up to 1.00% + GST (Sample)", hi: "1.00% + GST तक (नमूना)" } },
    ],
    processSteps: [
      { title: { en: "1. Business Assessment", hi: "1. व्यवसाय मूल्यांकन" }, desc: { en: "Review cash flows and seasonal credit needs.", hi: "नकदी प्रवाह और मौसमी ऋण आवश्यकताओं की समीक्षा।" } },
      { title: { en: "2. Appraisal & Sanction", hi: "2. मूल्यांकन एवं स्वीकृति" }, desc: { en: "Structured limit sanction aligned with turnover.", hi: "टर्नओवर के अनुरूप ऋण सीमा की स्वीकृति।" } },
      { title: { en: "3. Limit Activation", hi: "3. सीमा सक्रियण" }, desc: { en: "Operate smoothly via Current Account & Net Banking.", hi: "चालू खाते और नेट बैंकिंग से सुगम संचालन।" } },
    ],
    relatedSlugs: ["loan-against-property", "loan-against-rental-income", "vehicle-loans"],
  },
  {
    slug: "agriculture-loans",
    rateCategory: "business_loan",
    title: { en: "Agriculture & KCC Loans", hi: "कृषि एवं किसान क्रेडिट कार्ड" },
    eyebrow: { en: "AGRI & RURAL BANKING", hi: "कृषि एवं ग्रामीण बैंकिंग" },
    shortDesc: {
      en: "Kisan Credit Cards, crop finance, dairy, and farm equipment loans.",
      hi: "किसान क्रेडिट कार्ड, फसल वित्त, डेयरी और कृषि उपकरण ऋण।",
    },
    intro: {
      en: "Serving farming families across Punjab, Haryana, and neighbouring states with timely seasonal crop credit and allied agricultural finance.",
      hi: "पंजाब, हरियाणा और आसपास के राज्यों के किसान परिवारों को समय पर मौसमी फसल ऋण और संबद्ध कृषि वित्त सेवाएँ।",
    },
    image: "/images/impact-agri.jpg",
    indicativeRate: "9.00% – 11.50% p.a.",
    maxTenureLabel: { en: "12 – 84 Months", hi: "12 – 84 माह" },
    benefits: {
      en: ["Kisan Credit Card (KCC) revolving limit", "Tractor & farm mechanization financing", "Dairy, poultry & cold-storage support"],
      hi: ["किसान क्रेडिट कार्ड (KCC) रिवॉल्विंग सीमा", "ट्रैक्टर और कृषि मशीनीकरण वित्तपोषण", "डेयरी, पशुपालन एवं कोल्ड-स्टोरेज सहायता"],
    },
    eligibility: {
      en: ["Owner-cultivators, tenant farmers, and agri-allied entrepreneurs"],
      hi: ["भूमि मालिक किसान, काश्तकार और कृषि-संबद्ध उद्यमी"],
    },
    documents: {
      en: ["KYC documents", "Land ownership / Jamabandi / Fard records", "Cropping pattern details"],
      hi: ["KYC दस्तावेज़", "भूमि स्वामित्व / जमाबंदी / फर्द अभिलेख", "फसल पैटर्न विवरण"],
    },
    charges: [
      { label: { en: "Inspection / Processing", hi: "निरीक्षण / प्रोसेसिंग" }, value: { en: "As per priority sector norms (Sample)", hi: "प्राथमिकता क्षेत्र मानदंडों के अनुसार (नमूना)" } },
    ],
    processSteps: [
      { title: { en: "1. Branch Consultation", hi: "1. शाखा परामर्श" }, desc: { en: "Meet our rural/agri officer with land records.", hi: "भूमि अभिलेखों के साथ हमारे कृषि अधिकारी से मिलें।" } },
      { title: { en: "2. Field Verification", hi: "2. क्षेत्रीय सत्यापन" }, desc: { en: "Quick crop & land assessment.", hi: "फसल और भूमि का त्वरित मूल्यांकन।" } },
      { title: { en: "3. KCC / Loan Release", hi: "3. KCC / ऋण वितरण" }, desc: { en: "Timely credit before sowing season.", hi: "बुवाई के मौसम से पहले समय पर ऋण।" } },
    ],
    relatedSlugs: ["gold-loans", "vehicle-loans", "business-loans"],
  },
  {
    slug: "loan-against-property",
    rateCategory: "business_loan",
    title: { en: "Loan Against Property", hi: "संपत्ति के विरुद्ध ऋण (LAP)" },
    eyebrow: { en: "MORTGAGE FINANCE", hi: "बंधक वित्त" },
    shortDesc: {
      en: "Unlock the equity in residential or commercial property for major goals.",
      hi: "बड़े लक्ष्यों के लिए आवासीय या व्यावसायिक संपत्ति के मूल्य का उपयोग करें।",
    },
    intro: {
      en: "High-value secured financing against self-occupied or rented residential and commercial properties with long repayment tenures.",
      hi: "स्व-अधिकृत या किराए की आवासीय और व्यावसायिक संपत्तियों के विरुद्ध दीर्घकालिक पुनर्भुगतान के साथ उच्च-मूल्य वाला सुरक्षित ऋण।",
    },
    image: "/images/hero-family.jpg",
    indicativeRate: "9.75% – 12.50% p.a.",
    maxTenureLabel: { en: "Up to 15 Years", hi: "15 वर्ष तक" },
    benefits: {
      en: ["Higher loan amounts against property value", "Lower rates compared to unsecured credit", "Flexible end-use for business or personal milestones"],
      hi: ["संपत्ति मूल्य के विरुद्ध उच्च ऋण राशि", "असुरक्षित ऋण की तुलना में कम ब्याज दर", "व्यावसायिक या व्यक्तिगत लक्ष्यों के लिए लचीला उपयोग"],
    },
    eligibility: {
      en: ["Property owners (salaried, self-employed, or businesses)"],
      hi: ["संपत्ति मालिक (वेतनभोगी, स्व-नियोजित या व्यवसायी)"],
    },
    documents: {
      en: ["KYC & Income Proof (ITR / Bank statements)", "Complete title deed & property tax receipts"],
      hi: ["KYC और आय प्रमाण (ITR / बैंक विवरण)", "पूर्ण स्वामित्व विलेख एवं संपत्ति कर रसीदें"],
    },
    charges: [
      { label: { en: "Processing Fee", hi: "प्रोसेसिंग शुल्क" }, value: { en: "Up to 1.00% + GST (Sample)", hi: "1.00% + GST तक (नमूना)" } },
    ],
    processSteps: [
      { title: { en: "1. Property & Income Review", hi: "1. संपत्ति एवं आय समीक्षा" }, desc: { en: "Submit property title and income papers.", hi: "संपत्ति के कागज़ात और आय विवरण जमा करें।" } },
      { title: { en: "2. Technical & Legal Check", hi: "2. तकनीकी एवं कानूनी जाँच" }, desc: { en: "Independent valuation and title search.", hi: "स्वतंत्र मूल्यांकन और स्वामित्व जाँच।" } },
      { title: { en: "3. Mortgage & Disbursal", hi: "3. बंधक एवं वितरण" }, desc: { en: "Execution of mortgage and fund release.", hi: "बंधक निष्पादन और राशि वितरण।" } },
    ],
    relatedSlugs: ["loan-against-rental-income", "home-loans", "business-loans"],
  },
  {
    slug: "loan-against-rental-income",
    rateCategory: "business_loan",
    title: { en: "Loan Against Rental Income", hi: "किराये की आय पर ऋण" },
    eyebrow: { en: "LEASE RENTAL DISCOUNTING", hi: "लीज़ रेंटल डिस्काउंटिंग" },
    shortDesc: {
      en: "Monetize assured future lease rentals from commercial or residential properties.",
      hi: "व्यावसायिक या आवासीय संपत्तियों से प्राप्त होने वाले निश्चित किराये पर ऋण प्राप्त करें।",
    },
    intro: {
      en: "Ideal for landlords with leased commercial spaces, bank/corporate tenants, or retail properties seeking liquidity backed by steady rental cash flows.",
      hi: "कॉर्पोरेट या खुदरा किरायेदारों को दी गई संपत्तियों के मालिकों के लिए नियमित किराया प्रवाह पर आधारित तरलता समाधान।",
    },
    image: "/images/hero-business.jpg",
    indicativeRate: "10.00% – 12.75% p.a.",
    maxTenureLabel: { en: "Up to 12 Years", hi: "12 वर्ष तक" },
    benefits: {
      en: ["Loan sizing linked to verified lease rentals", "EMIs aligned with monthly rent inflows", "Retain full property ownership"],
      hi: ["सत्यापित लीज़ किराये से जुड़ी ऋण राशि", "मासिक किराया प्राप्ति के अनुरूप ईएमआई", "संपत्ति का पूर्ण स्वामित्व बना रहता है"],
    },
    eligibility: {
      en: ["Property owners with registered lease agreements & regular rent credits"],
      hi: ["पंजीकृत लीज़ समझौते और नियमित किराया प्राप्ति वाले संपत्ति मालिक"],
    },
    documents: {
      en: ["Registered lease deed", "12 months bank statement showing rent credits", "Property title & KYC documents"],
      hi: ["पंजीकृत लीज़ डीड", "किराया जमा दर्शाने वाला 12 माह का बैंक विवरण", "संपत्ति स्वामित्व एवं KYC दस्तावेज़"],
    },
    charges: [
      { label: { en: "Processing Fee", hi: "प्रोसेसिंग शुल्क" }, value: { en: "Up to 1.00% + GST (Sample)", hi: "1.00% + GST तक (नमूना)" } },
    ],
    processSteps: [
      { title: { en: "1. Lease Verification", hi: "1. लीज़ सत्यापन" }, desc: { en: "Review lease tenure, lock-in, and tenant profile.", hi: "लीज़ अवधि, लॉक-इन और किरायेदार प्रोफ़ाइल की समीक्षा।" } },
      { title: { en: "2. Escrow Setup", hi: "2. एस्क्रो सेटअप" }, desc: { en: "Route monthly rentals through an Aarohan account.", hi: "आरोहण खाते के माध्यम से मासिक किराया प्रवाह।" } },
      { title: { en: "3. Disbursal", hi: "3. वितरण" }, desc: { en: "Release sanctioned term loan amount.", hi: "स्वीकृत टर्म लोन राशि का वितरण।" } },
    ],
    relatedSlugs: ["loan-against-property", "business-loans", "home-loans"],
  },
];
