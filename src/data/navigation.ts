import type { NavMenuCategory } from "@/types/banking";

export const UTILITY_LINKS = {
  segments: [
    { label: { en: "Personal", hi: "व्यक्तिगत" }, href: "/personal-banking" },
    { label: { en: "Business", hi: "व्यावसायिक" }, href: "/business-banking" },
    { label: { en: "NRI", hi: "एनआरआई (NRI)" }, href: "/nri-banking" },
  ],
  support: [
    { label: { en: "Interest Rates", hi: "ब्याज दरें" }, href: "/interest-rates" },
    { label: { en: "Branch Locator", hi: "शाखा खोजें" }, href: "/branches" },
    { label: { en: "Contact", hi: "संपर्क करें" }, href: "/contact" },
  ],
};

export const MAIN_NAV_CATEGORIES: NavMenuCategory[] = [
  {
    id: "accounts",
    label: { en: "Accounts & Deposits", hi: "खाते एवं जमा" },
    href: "/savings-accounts",
    featuredTitle: {
      en: "Savings, Current & Term Deposits",
      hi: "बचत, चालू और सावधि जमा",
    },
    featuredDescription: {
      en: "Make every rupee work towards tomorrow with flexible savings and term deposit options.",
      hi: "लचीले बचत और सावधि जमा विकल्पों के साथ हर रुपये को कल के लिए उपयोगी बनाएँ।",
    },
    featuredHref: "/deposits",
    columns: [
      {
        heading: { en: "Accounts", hi: "खाते" },
        items: [
          {
            title: { en: "Savings Accounts", hi: "बचत खाता" },
            description: { en: "Regular, Digital E-Saving & Premier", hi: "नियमित, डिजिटल ई-सेविंग एवं प्रीमियर" },
            href: "/savings-accounts",
          },
          {
            title: { en: "NRE & NRO Accounts", hi: "NRE और NRO खाते" },
            description: { en: "Dedicated NRI banking solutions", hi: "समर्पित NRI बैंकिंग समाधान" },
            href: "/nri-banking",
          },
          {
            title: { en: "Debit Cards", hi: "डेबिट कार्ड" },
            description: { en: "RuPay Classic, Platinum & Business", hi: "RuPay क्लासिक, प्लैटिनम और बिज़नेस" },
            href: "/cards",
          },
        ],
      },
      {
        heading: { en: "Deposits & Rates", hi: "जमा एवं ब्याज दरें" },
        items: [
          {
            title: { en: "Fixed & Recurring Deposits", hi: "सावधि एवं आवर्ती जमा" },
            description: { en: "Cumulative, Monthly & Quarterly payouts", hi: "संचयी, मासिक एवं तिमाही भुगतान" },
            href: "/deposits",
          },
          {
            title: { en: "Interest Rates Hub", hi: "ब्याज दर केंद्र" },
            description: { en: "Compare sample deposit & loan rates", hi: "नमूना जमा और ऋण दरों की तुलना करें" },
            href: "/interest-rates",
          },
        ],
      },
    ],
  },
  {
    id: "loans",
    label: { en: "Loans", hi: "ऋण सेवाएँ" },
    href: "/loans",
    featuredTitle: {
      en: "The Next Chapter Starts Here",
      hi: "सही सहयोग से नई शुरुआत",
    },
    featuredDescription: {
      en: "Explore Home, Gold, Personal, Vehicle, MSME, Agriculture, and Property loans.",
      hi: "गृह, स्वर्ण, व्यक्तिगत, वाहन, MSME, कृषि और संपत्ति ऋण विकल्प देखें।",
    },
    featuredHref: "/loans",
    columns: [
      {
        heading: { en: "Personal & Home", hi: "व्यक्तिगत एवं गृह" },
        items: [
          {
            title: { en: "Home Loans", hi: "गृह ऋण" },
            description: { en: "Purchase, construction & extension", hi: "खरीद, निर्माण और विस्तार" },
            href: "/loans/home-loans",
          },
          {
            title: { en: "Gold Loans", hi: "स्वर्ण ऋण" },
            description: { en: "Quick funds against gold ornaments", hi: "स्वर्ण आभूषणों पर त्वरित ऋण" },
            href: "/loans/gold-loans",
          },
          {
            title: { en: "Personal & Vehicle Loans", hi: "व्यक्तिगत एवं वाहन ऋण" },
            description: { en: "Flexible multi-purpose & auto finance", hi: "लचीला व्यक्तिगत एवं वाहन वित्त" },
            href: "/loans/personal-loans",
          },
        ],
      },
      {
        heading: { en: "Business, Agri & Property", hi: "व्यवसाय, कृषि एवं संपत्ति" },
        items: [
          {
            title: { en: "Business & MSME Loans", hi: "व्यावसायिक एवं MSME ऋण" },
            description: { en: "Working capital & machinery loans", hi: "कार्यशील पूँजी और मशीनरी ऋण" },
            href: "/loans/business-loans",
          },
          {
            title: { en: "Agriculture & KCC", hi: "कृषि एवं किसान क्रेडिट कार्ड" },
            description: { en: "Seasonal crop & farm finance", hi: "मौसमी फसल और कृषि वित्त" },
            href: "/loans/agriculture-loans",
          },
          {
            title: { en: "Loan Against Property & Rent", hi: "संपत्ति व किराये पर ऋण" },
            description: { en: "LAP & Lease Rental Discounting", hi: "LAP और लीज़ रेंटल डिस्काउंटिंग" },
            href: "/loans/loan-against-property",
          },
        ],
      },
    ],
  },
  {
    id: "wealth",
    label: { en: "Investments & Insurance", hi: "निवेश एवं बीमा" },
    href: "/investments",
    featuredTitle: {
      en: "Build an Informed Financial Future",
      hi: "सजग वित्तीय भविष्य का निर्माण",
    },
    featuredDescription: {
      en: "3-in-1 Demat & Trading, ASBA IPO, Atal Pension Yojana, and partner insurance.",
      hi: "3-इन-1 डीमैट एवं ट्रेडिंग, ASBA IPO, अटल पेंशन योजना और साझेदार बीमा।",
    },
    featuredHref: "/investments",
    columns: [
      {
        heading: { en: "Investment Services", hi: "निवेश सेवाएँ" },
        items: [
          {
            title: { en: "Investment Overview & 3-in-1", hi: "निवेश परिचय एवं 3-इन-1" },
            description: { en: "Demat, Trading, ASBA & APY", hi: "डीमैट, ट्रेडिंग, ASBA और APY" },
            href: "/investments",
          },
        ],
      },
      {
        heading: { en: "Protection & Insurance", hi: "सुरक्षा एवं बीमा" },
        items: [
          {
            title: { en: "Insurance Solutions", hi: "बीमा समाधान" },
            description: { en: "Life, Health, Motor, Travel & Commercial", hi: "जीवन, स्वास्थ्य, मोटर, यात्रा व वाणिज्यिक" },
            href: "/insurance",
          },
        ],
      },
    ],
  },
  {
    id: "digital",
    label: { en: "Digital & Security", hi: "डिजिटल एवं सुरक्षा" },
    href: "/digital-banking",
    featuredTitle: {
      en: "Convenient & Protected Banking",
      hi: "सुगम और सुरक्षित बैंकिंग",
    },
    featuredDescription: {
      en: "Aarohan Mobile Banking, Internet Banking, Re-KYC, and our dedicated Security Centre.",
      hi: "आरोहण मोबाइल बैंकिंग, इंटरनेट बैंकिंग, Re-KYC और हमारा सुरक्षा केंद्र।",
    },
    featuredHref: "/digital-banking",
    columns: [
      {
        heading: { en: "Digital Channels", hi: "डिजिटल माध्यम" },
        items: [
          {
            title: { en: "Digital Banking Hub", hi: "डिजिटल बैंकिंग हब" },
            description: { en: "Mobile, Net Banking, UPI & Bill Pay", hi: "मोबाइल, नेट बैंकिंग, UPI और बिल भुगतान" },
            href: "/digital-banking",
          },
          {
            title: { en: "Security Centre", hi: "सुरक्षा केंद्र" },
            description: { en: "Fraud prevention & reporting", hi: "धोखाधड़ी से बचाव एवं रिपोर्टिंग" },
            href: "/security",
          },
        ],
      },
    ],
  },
  {
    id: "about",
    label: { en: "About Aarohan", hi: "आरोहण के बारे में" },
    href: "/about",
    featuredTitle: {
      en: "Banking for a Better Tomorrow",
      hi: "बेहतर कल के लिए बैंकिंग",
    },
    featuredDescription: {
      en: "Headquartered in Sector 17, Chandigarh, built around relationship banking.",
      hi: "सेक्टर 17, चंडीगढ़ में मुख्यालय, रिलेशनशिप बैंकिंग पर आधारित।",
    },
    featuredHref: "/about",
    columns: [
      {
        heading: { en: "Institution", hi: "संस्थान" },
        items: [
          {
            title: { en: "About Us & Leadership", hi: "परिचय एवं नेतृत्व" },
            description: { en: "Vision, mission & governance", hi: "दृष्टि, मिशन और प्रशासन" },
            href: "/about",
          },
          {
            title: { en: "Announcements", hi: "घोषणाएँ" },
            description: { en: "Service updates & customer notices", hi: "सेवा अपडेट एवं ग्राहक सूचनाएँ" },
            href: "/announcements",
          },
          {
            title: { en: "News & Financial Literacy", hi: "समाचार एवं वित्तीय साक्षरता" },
            description: { en: "Insights & community initiatives", hi: "लेख एवं सामुदायिक पहल" },
            href: "/insights",
          },
          {
            title: { en: "Careers", hi: "करियर" },
            description: { en: "Grow with Aarohan", hi: "आरोहण के साथ आगे बढ़ें" },
            href: "/careers",
          },
        ],
      },
    ],
  },
];
