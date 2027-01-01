import type { InsightArticle } from "@/types/banking";

export const INSIGHTS: InsightArticle[] = [
  {
    id: "digital-rekyc-guide",
    slug: "digital-rekyc-and-safe-banking",
    category: "banking",
    categoryLabel: { en: "Banking", hi: "बैंकिंग" },
    title: {
      en: "How Online Re-KYC Simplifies Account Maintenance",
      hi: "ऑनलाइन Re-KYC से खाता अद्यतन कैसे आसान होता है",
    },
    excerpt: {
      en: "Periodic KYC updates keep your account compliant and uninterrupted. Learn how digital channels make the process straightforward.",
      hi: "समय-समय पर KYC अपडेट आपके खाते को सुचारु और सुरक्षित रखता है। जानें कि डिजिटल माध्यम इसे कैसे सरल बनाते हैं।",
    },
    content: {
      en: [
        "Periodic Know Your Customer (KYC) updates are a standard banking practice designed to protect account holders and keep records accurate.",
        "Through verified digital channels and branch assistance, customers can update their address or identity records without unnecessary disruption.",
        "Always verify official contact channels independently and never share OTPs, PINs, or passwords with anyone claiming to assist with KYC.",
      ],
      hi: [
        "समय-समय पर अपने ग्राहक को जानें (KYC) का अद्यतन खाताधारकों की सुरक्षा और अभिलेखों की सटीकता बनाए रखने के लिए आवश्यक है।",
        "सत्यापित डिजिटल माध्यमों और शाखा सहायता के ज़रिए ग्राहक बिना किसी असुविधा के अपने पते या पहचान विवरण को अपडेट कर सकते हैं।",
        "हमेशा आधिकारिक संपर्क माध्यमों की स्वतंत्र रूप से पुष्टि करें और किसी के भी साथ OTP, पिन या पासवर्ड साझा न करें।",
      ],
    },
    readTime: { en: "4 min read", hi: "4 मिनट का पठन" },
    date: { en: "December 2026", hi: "दिसंबर 2026" },
    image: "/images/hero-family.jpg",
  },
  {
    id: "laddering-fixed-deposits",
    slug: "planning-family-goals-with-fixed-deposits",
    category: "personal-finance",
    categoryLabel: { en: "Personal Finance", hi: "व्यक्तिगत वित्त" },
    title: {
      en: "Structuring Fixed Deposits Around Family Milestones",
      hi: "पारिवारिक लक्ष्यों के अनुरूप सावधि जमा की योजना",
    },
    excerpt: {
      en: "Aligning deposit tenures with education, home planning, and retirement cash flows helps balance liquidity and stability.",
      hi: "शिक्षा, घर और सेवानिवृत्ति की ज़रूरतों के अनुसार जमा अवधि तय करने से तरलता और स्थिरता दोनों का संतुलन बना रहता है।",
    },
    content: {
      en: [
        "Rather than placing all savings into a single maturity date, many households divide their term deposits across short, medium, and long tenures.",
        "This approach—often called deposit laddering—provides periodic access to funds while keeping longer-term savings invested.",
        "Senior citizens can also evaluate monthly or quarterly interest payout options to supplement regular household income.",
      ],
      hi: [
        "सारी बचत को एक ही परिपक्वता तिथि में रखने के बजाय, कई परिवार अपनी सावधि जमा को अल्प, मध्यम और दीर्घकालिक अवधियों में बाँटते हैं।",
        "इस पद्धति से समय-समय पर धन की उपलब्धता बनी रहती है और दीर्घकालिक बचत भी सुरक्षित रूप से बढ़ती है।",
        "वरिष्ठ नागरिक नियमित आय के लिए मासिक या तिमाही ब्याज भुगतान विकल्पों का भी चयन कर सकते हैं।",
      ],
    },
    readTime: { en: "5 min read", hi: "5 मिनट का पठन" },
    date: { en: "November 2026", hi: "नवंबर 2026" },
    image: "/images/hero-savings.jpg",
  },
  {
    id: "phishing-awareness",
    slug: "recognizing-digital-banking-fraud",
    category: "financial-literacy",
    categoryLabel: { en: "Financial Literacy", hi: "वित्तीय साक्षरता" },
    title: {
      en: "Five Habits to Protect Yourself from Digital Banking Fraud",
      hi: "डिजिटल बैंकिंग धोखाधड़ी से बचने की पाँच ज़रूरी आदतें",
    },
    excerpt: {
      en: "From verifying caller identities to avoiding unknown APK links, simple precautions safeguard your hard-earned money.",
      hi: "कॉलर की पहचान सत्यापित करने से लेकर अनजान लिंक से बचने तक, कुछ सरल सावधानियाँ आपकी मेहनत की कमाई की रक्षा करती हैं।",
    },
    content: {
      en: [
        "Bank employees never ask for your Internet Banking password, ATM PIN, UPI PIN, CVV, or OTP over phone calls, SMS, or WhatsApp.",
        "Avoid clicking shortened links in unsolicited messages claiming urgent account suspension, fake loan approvals, or guaranteed stock returns.",
        "Always independently verify customer care numbers and report suspicious activity promptly.",
      ],
      hi: [
        "बैंक कर्मचारी कभी भी फ़ोन कॉल, SMS या व्हाट्सएप के माध्यम से आपका इंटरनेट बैंकिंग पासवर्ड, एटीएम पिन, UPI पिन, CVV या OTP नहीं माँगते।",
        "खाता बंद होने, नकली ऋण स्वीकृति या निश्चित शेयर रिटर्न का दावा करने वाले अनचाहे संदेशों के लिंक पर क्लिक न करें।",
        "हमेशा ग्राहक सेवा नंबर की स्वतंत्र रूप से पुष्टि करें और संदिग्ध गतिविधि की तुरंत रिपोर्ट करें।",
      ],
    },
    readTime: { en: "3 min read", hi: "3 मिनट का पठन" },
    date: { en: "November 2026", hi: "नवंबर 2026" },
    image: "/images/nri-banking.jpg",
  },
  {
    id: "msme-working-capital",
    slug: "managing-working-capital-for-msmes",
    category: "business-growth",
    categoryLabel: { en: "Business Growth", hi: "व्यवसाय विकास" },
    title: {
      en: "Managing Seasonal Working Capital for North Indian MSMEs",
      hi: "उत्तर भारतीय MSMEs के लिए मौसमी कार्यशील पूँजी प्रबंधन",
    },
    excerpt: {
      en: "How structured cash credit limits and timely receivables planning help regional manufacturers and traders scale sustainably.",
      hi: "व्यवस्थित कैश क्रेडिट सीमा और समय पर प्राप्य प्रबंधन क्षेत्रीय निर्माताओं और व्यापारियों को स्थायी विकास में कैसे मदद करते हैं।",
    },
    content: {
      en: [
        "Small and medium enterprises across Punjab, Haryana, and NCR often experience seasonal inventory cycles.",
        "Separating long-term machinery investments from day-to-day working capital facilities helps preserve healthy cash flow.",
        "Working closely with a local branch relationship team ensures credit limits align with actual business turnover.",
      ],
      hi: [
        "पंजाब, हरियाणा और एनसीआर के लघु एवं मध्यम उद्यमों को अक्सर मौसमी इन्वेंट्री चक्रों का सामना करना पड़ता है।",
        "दीर्घकालिक मशीनरी निवेश को दैनिक कार्यशील पूँजी सुविधाओं से अलग रखने से नकदी प्रवाह संतुलित रहता है।",
        "स्थानीय शाखा रिलेशनशिप टीम के साथ समन्वय से ऋण सीमा को वास्तविक व्यावसायिक टर्नओवर के अनुरूप रखा जा सकता है।",
      ],
    },
    readTime: { en: "5 min read", hi: "5 मिनट का पठन" },
    date: { en: "October 2026", hi: "अक्टूबर 2026" },
    image: "/images/hero-business.jpg",
  },
];
