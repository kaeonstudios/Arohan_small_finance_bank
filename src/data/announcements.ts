export type AnnouncementCategory =
  | "general"
  | "banking-services"
  | "digital-banking"
  | "interest-rates"
  | "loans-advances"
  | "deposits"
  | "security-alerts"
  | "customer-notices";

export type AnnouncementStatus = "draft" | "published" | "archived";

export interface AnnouncementItem {
  id: string;
  slug: string;
  category: AnnouncementCategory;
  title_en: string;
  title_hi: string;
  excerpt_en: string;
  excerpt_hi: string;
  content_en: string[];
  content_hi: string[];
  action_note_en?: string;
  action_note_hi?: string;
  related_links: { label_en: string; label_hi: string; href: string }[];
  published_at: string;
  published_label_en: string;
  published_label_hi: string;
  updated_at?: string;
  updated_label_en?: string;
  updated_label_hi?: string;
  featured: boolean;
  priority: number;
  attachment?: string;
  attachment_label_en?: string;
  attachment_label_hi?: string;
  status: AnnouncementStatus;
}

export const ANNOUNCEMENT_CATEGORIES: {
  id: "all" | AnnouncementCategory;
  label_en: string;
  label_hi: string;
}[] = [
  { id: "all", label_en: "All Updates", label_hi: "सभी अपडेट" },
  { id: "general", label_en: "General Announcements", label_hi: "सामान्य घोषणाएँ" },
  { id: "banking-services", label_en: "Banking Services", label_hi: "बैंकिंग सेवाएँ" },
  { id: "digital-banking", label_en: "Digital Banking", label_hi: "डिजिटल बैंकिंग" },
  { id: "interest-rates", label_en: "Interest Rates", label_hi: "ब्याज दरें" },
  { id: "loans-advances", label_en: "Loans & Advances", label_hi: "ऋण एवं अग्रिम" },
  { id: "deposits", label_en: "Deposits", label_hi: "जमा योजनाएँ" },
  { id: "security-alerts", label_en: "Security Alerts", label_hi: "सुरक्षा अलर्ट" },
  { id: "customer-notices", label_en: "Customer Notices", label_hi: "ग्राहक सूचनाएँ" },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "ann-01",
    slug: "digital-banking-services",
    category: "digital-banking",
    title_en: "Enhanced Digital Banking Services",
    title_hi: "उन्नत डिजिटल बैंकिंग सेवाएँ",
    excerpt_en:
      "Explore an improved digital banking experience with convenient access to essential banking services.",
    excerpt_hi:
      "आवश्यक बैंकिंग सेवाओं तक सहज पहुँच के साथ एक बेहतर डिजिटल बैंकिंग अनुभव प्राप्त करें।",
    content_en: [
      "Aarohan Small Finance Bank has streamlined its digital banking overview to make everyday account management, fund transfers, and Re-KYC guidance easier to navigate.",
      "Customers can explore mobile banking, internet banking, NEFT/RTGS/IMPS transfers, and utility bill payment workflows from a single unified hub.",
      "For your safety, always verify that you are accessing official channels and never share authentication credentials with anyone.",
    ],
    content_hi: [
      "आरोहण स्मॉल फाइनेंस बैंक ने दैनिक खाता प्रबंधन, धन हस्तांतरण और Re-KYC मार्गदर्शन को और अधिक सरल बनाने के लिए अपने डिजिटल बैंकिंग अनुभव को सुव्यवस्थित किया है।",
      "ग्राहक एक ही स्थान पर मोबाइल बैंकिंग, इंटरनेट बैंकिंग, NEFT/RTGS/IMPS ट्रांसफर और बिल भुगतान सेवाओं की जानकारी देख सकते हैं।",
      "अपनी सुरक्षा के लिए हमेशा आधिकारिक माध्यमों की पुष्टि करें और किसी के साथ भी प्रमाणीकरण विवरण साझा न करें।",
    ],
    action_note_en:
      "Review our Digital Banking hub to explore available channels and card control features.",
    action_note_hi:
      "उपलब्ध चैनलों और कार्ड नियंत्रण सुविधाओं को जानने के लिए हमारा डिजिटल बैंकिंग हब देखें।",
    related_links: [
      { label_en: "Explore Digital Banking", label_hi: "डिजिटल बैंकिंग देखें", href: "/digital-banking" },
      { label_en: "Visit Security Centre", label_hi: "सुरक्षा केंद्र देखें", href: "/security" },
    ],
    published_at: "2027-01-01",
    published_label_en: "January 1, 2027",
    published_label_hi: "1 जनवरी 2027",
    updated_at: "2027-01-01",
    updated_label_en: "January 1, 2027",
    updated_label_hi: "1 जनवरी 2027",
    featured: true,
    priority: 1,
    attachment: "aarohan-digital-guide-overview.txt",
    attachment_label_en: "Digital Banking Guide (Overview)",
    attachment_label_hi: "डिजिटल बैंकिंग मार्गदर्शिका (सारांश)",
    status: "published",
  },
  {
    id: "ann-02",
    slug: "customer-support-information",
    category: "customer-notices",
    title_en: "Updated Customer Support Information",
    title_hi: "अद्यतन ग्राहक सहायता जानकारी",
    excerpt_en:
      "Find updated information about customer assistance channels and available support services.",
    excerpt_hi:
      "ग्राहक सहायता चैनलों और उपलब्ध सहायता सेवाओं के बारे में अद्यतन जानकारी प्राप्त करें।",
    content_en: [
      "Customers seeking assistance with savings accounts, deposits, or loan enquiries can reach our support desk during working hours (Monday–Saturday, 9:30 AM–5:30 PM).",
      "Dedicated email support is available via care@aarohanbank.example and support@aarohanbank.example, alongside regional branch desks.",
      "Please review our Customer Support Quick Access section on the Contact page for direct links to FAQs, Branch Locator, and Grievance Information.",
    ],
    content_hi: [
      "बचत खाते, जमा या ऋण संबंधी पूछताछ के लिए ग्राहक कार्य समय (सोमवार–शनिवार, सुबह 9:30–शाम 5:30) के दौरान हमारे सहायता डेस्क से संपर्क कर सकते हैं।",
      "क्षेत्रीय शाखा डेस्क के साथ-साथ care@aarohanbank.example और support@aarohanbank.example पर ईमेल सहायता भी उपलब्ध है।",
      "FAQs, शाखा खोजक और शिकायत जानकारी के सीधे लिंक के लिए कृपया संपर्क पृष्ठ देखें।",
    ],
    action_note_en:
      "Independently verify contact details on our official Contact page before sharing any request.",
    action_note_hi:
      "कोई भी अनुरोध साझा करने से पहले हमारे संपर्क पृष्ठ पर संपर्क विवरण की पुष्टि अवश्य करें।",
    related_links: [
      { label_en: "Customer Support & Contact", label_hi: "ग्राहक सहायता एवं संपर्क", href: "/contact" },
      { label_en: "Branch Locator", label_hi: "शाखा खोजें", href: "/branches" },
    ],
    published_at: "2026-12-28",
    published_label_en: "December 28, 2026",
    published_label_hi: "28 दिसंबर 2026",
    featured: false,
    priority: 2,
    status: "published",
  },
  {
    id: "ann-03",
    slug: "financial-solutions-for-growing-businesses",
    category: "loans-advances",
    title_en: "Financial Solutions for Growing Businesses",
    title_hi: "बढ़ते व्यवसायों के लिए वित्तीय समाधान",
    excerpt_en:
      "Explore banking and financing solutions designed for small businesses, retailers and local entrepreneurs.",
    excerpt_hi:
      "लघु व्यवसायों, खुदरा विक्रेताओं और स्थानीय उद्यमियों के लिए तैयार बैंकिंग एवं वित्त समाधान देखें।",
    content_en: [
      "Local kirana stores, restaurants, tailoring units, workshops, and small manufacturers form the backbone of North India's economy.",
      "Aarohan offers tailored Current Accounts, MSME Working Capital, Term Loans, and merchant payment solutions structured around real business cash flows.",
      "All credit facilities are subject to eligibility assessment and bank underwriting norms.",
    ],
    content_hi: [
      "स्थानीय किराना दुकानें, रेस्तरां, सिलाई इकाइयाँ, वर्कशॉप और लघु विनिर्माता उत्तर भारत की अर्थव्यवस्था की रीढ़ हैं।",
      "आरोहण वास्तविक व्यावसायिक नकदी प्रवाह के अनुरूप चालू खाते, MSME कार्यशील पूँजी, टर्म लोन और मर्चेंट भुगतान समाधान प्रदान करता है।",
      "सभी ऋण सुविधाएँ पात्रता मूल्यांकन और बैंक मानदंडों के अधीन हैं।",
    ],
    related_links: [
      { label_en: "Business & MSME Loans", label_hi: "व्यावसायिक एवं MSME ऋण", href: "/loans/business-loans" },
      { label_en: "Business Banking", label_hi: "व्यावसायिक बैंकिंग", href: "/business-banking" },
    ],
    published_at: "2026-12-22",
    published_label_en: "December 22, 2026",
    published_label_hi: "22 दिसंबर 2026",
    featured: false,
    priority: 3,
    status: "published",
  },
  {
    id: "ann-04",
    slug: "banking-services-for-agricultural-customers",
    category: "banking-services",
    title_en: "Banking Services for Agricultural Customers",
    title_hi: "कृषि ग्राहकों के लिए बैंकिंग सेवाएँ",
    excerpt_en:
      "Discover financial services designed to support eligible agricultural and rural business requirements.",
    excerpt_hi:
      "पात्र कृषि और ग्रामीण व्यावसायिक आवश्यकताओं को सहयोग देने वाली वित्तीय सेवाएँ जानें।",
    content_en: [
      "From seasonal crop finance and Kisan Credit Card limits to tractor, dairy, and farm development loans, our rural and semi-urban branches serve farming households across Punjab, Haryana, and neighbouring regions.",
      "Visit your nearest branch with land records and KYC documents to discuss eligible financing options.",
    ],
    content_hi: [
      "मौसमी फसल वित्त और किसान क्रेडिट कार्ड से लेकर ट्रैक्टर, डेयरी और कृषि विकास ऋण तक, हमारी ग्रामीण और अर्ध-शहरी शाखाएँ पंजाब, हरियाणा और आसपास के क्षेत्रों के किसान परिवारों की सेवा करती हैं।",
      "पात्र वित्त विकल्पों पर चर्चा के लिए भूमि अभिलेखों और KYC दस्तावेज़ों के साथ अपनी निकटतम शाखा में जाएँ।",
    ],
    related_links: [
      { label_en: "Agriculture & KCC Loans", label_hi: "कृषि एवं KCC ऋण", href: "/loans/agriculture-loans" },
    ],
    published_at: "2026-12-18",
    published_label_en: "December 18, 2026",
    published_label_hi: "18 दिसंबर 2026",
    featured: false,
    priority: 4,
    status: "published",
  },
  {
    id: "ann-05",
    slug: "stay-alert-against-fraudulent-calls",
    category: "security-alerts",
    title_en: "Stay Alert Against Fraudulent Banking Calls",
    title_hi: "धोखाधड़ी वाले बैंकिंग कॉल से सतर्क रहें",
    excerpt_en:
      "A reminder to protect your personal banking information and avoid sharing OTPs, PINs or passwords.",
    excerpt_hi:
      "अपनी व्यक्तिगत बैंकिंग जानकारी सुरक्षित रखने और OTP, पिन या पासवर्ड साझा न करने की महत्वपूर्ण सूचना।",
    content_en: [
      "A bank employee will never ask for your OTP, ATM PIN, UPI PIN, CVV, or Internet Banking password over phone calls, SMS, or messaging apps.",
      "Do not install screen-sharing applications or click unverified links claiming urgent account suspension or KYC expiry.",
      "Visit our Security Centre to learn how to spot impersonation scams and report suspicious activity.",
    ],
    content_hi: [
      "कोई भी बैंक कर्मचारी कभी भी फ़ोन कॉल, SMS या मैसेजिंग ऐप पर आपका OTP, एटीएम पिन, UPI पिन, CVV या इंटरनेट बैंकिंग पासवर्ड नहीं माँगेगा।",
      "खाता बंद होने या KYC समाप्त होने का दावा करने वाले अनजान लिंक पर क्लिक न करें और स्क्रीन-शेयरिंग ऐप इंस्टॉल न करें।",
      "प्रतिरूपण धोखाधड़ी की पहचान करने और सुरक्षा दिशानिर्देश जानने के लिए हमारा सुरक्षा केंद्र देखें।",
    ],
    action_note_en:
      "Never share OTP, ATM PIN, UPI PIN, CVV, or Internet Banking passwords with anyone.",
    action_note_hi:
      "किसी के भी साथ OTP, एटीएम पिन, UPI पिन, CVV या इंटरनेट बैंकिंग पासवर्ड साझा न करें।",
    related_links: [
      { label_en: "Visit Security Centre", label_hi: "सुरक्षा केंद्र देखें", href: "/security" },
    ],
    published_at: "2026-12-12",
    published_label_en: "December 12, 2026",
    published_label_hi: "12 दिसंबर 2026",
    featured: false,
    priority: 5,
    status: "published",
  },
  {
    id: "ann-06",
    slug: "understanding-fixed-deposit-options",
    category: "deposits",
    title_en: "Understanding Fixed Deposit Options",
    title_hi: "सावधि जमा विकल्पों की जानकारी",
    excerpt_en:
      "Explore available deposit categories, tenure options and interest calculation information.",
    excerpt_hi:
      "उपलब्ध जमा श्रेणियों, अवधि विकल्पों और ब्याज गणना की जानकारी प्राप्त करें।",
    content_en: [
      "Whether you prefer cumulative growth at maturity or regular monthly and quarterly interest payouts, Aarohan's deposit options are structured around varied household goals.",
      "Use our interactive Fixed Deposit and Recurring Deposit calculators alongside the Interest Rates Hub to plan your savings.",
    ],
    content_hi: [
      "चाहे आप परिपक्वता पर संचयी वृद्धि चाहते हों या नियमित मासिक एवं तिमाही ब्याज भुगतान, आरोहण के जमा विकल्प विभिन्न पारिवारिक लक्ष्यों के अनुरूप बनाए गए हैं।",
      "अपनी बचत की योजना बनाने के लिए ब्याज दर केंद्र के साथ हमारे सावधि जमा और आवर्ती जमा कैलकुलेटर का उपयोग करें।",
    ],
    related_links: [
      { label_en: "Explore Deposits", label_hi: "जमा योजनाएँ देखें", href: "/deposits" },
      { label_en: "Interest Rates Hub", label_hi: "ब्याज दर केंद्र", href: "/interest-rates" },
    ],
    published_at: "2026-12-05",
    published_label_en: "December 5, 2026",
    published_label_hi: "5 दिसंबर 2026",
    featured: false,
    priority: 6,
    status: "published",
  },
  {
    id: "ann-07",
    slug: "digital-banking-safety-guidelines",
    category: "security-alerts",
    title_en: "Important Digital Banking Safety Guidelines",
    title_hi: "महत्वपूर्ण डिजिटल बैंकिंग सुरक्षा दिशानिर्देश",
    excerpt_en:
      "Learn how to identify suspicious links, fraudulent calls and impersonation attempts.",
    excerpt_hi:
      "संदिग्ध लिंक, धोखाधड़ी वाले कॉल और प्रतिरूपण प्रयासों की पहचान करना सीखें।",
    content_en: [
      "Digital payments offer speed and convenience when paired with mindful security habits.",
      "Keep daily UPI and debit card transaction limits aligned with your needs, enable SMS/email alerts, and verify customer care numbers independently.",
    ],
    content_hi: [
      "सजग सुरक्षा आदतों के साथ डिजिटल भुगतान गति और सुविधा दोनों प्रदान करते हैं।",
      "अपनी आवश्यकता के अनुसार दैनिक UPI और डेबिट कार्ड सीमा तय करें, SMS/ईमेल अलर्ट सक्रिय रखें और ग्राहक सेवा नंबरों की स्वतंत्र पुष्टि करें।",
    ],
    related_links: [
      { label_en: "Security Centre", label_hi: "सुरक्षा केंद्र", href: "/security" },
    ],
    published_at: "2026-11-28",
    published_label_en: "November 28, 2026",
    published_label_hi: "28 नवंबर 2026",
    featured: false,
    priority: 7,
    status: "published",
  },
  {
    id: "ann-08",
    slug: "important-information-about-banking-services",
    category: "general",
    title_en: "Important Information About Banking Services",
    title_hi: "बैंकिंग सेवाओं के बारे में महत्वपूर्ण जानकारी",
    excerpt_en:
      "Find useful information about banking services, customer support and available service channels.",
    excerpt_hi:
      "बैंकिंग सेवाओं, ग्राहक सहायता और उपलब्ध सेवा चैनलों के बारे में उपयोगी जानकारी प्राप्त करें।",
    content_en: [
      "Aarohan's branch network across Chandigarh, Punjab, Haryana, Delhi, and Rajasthan operates Monday through Saturday from 9:30 AM to 5:30 PM.",
      "Explore our Interest Rates Hub for a consolidated overview of deposit and loan schedules, and use our Branch Locator to find your nearest branch.",
    ],
    content_hi: [
      "चंडीगढ़, पंजाब, हरियाणा, दिल्ली और राजस्थान में आरोहण का शाखा नेटवर्क सोमवार से शनिवार सुबह 9:30 से शाम 5:30 बजे तक कार्य करता है।",
      "जमा और ऋण दरों के समेकित विवरण के लिए ब्याज दर केंद्र देखें और अपनी निकटतम शाखा खोजने के लिए शाखा खोजक का उपयोग करें।",
    ],
    related_links: [
      { label_en: "Interest Rates Hub", label_hi: "ब्याज दर केंद्र", href: "/interest-rates" },
      { label_en: "Branch Locator", label_hi: "शाखा खोजें", href: "/branches" },
    ],
    published_at: "2026-11-20",
    published_label_en: "November 20, 2026",
    published_label_hi: "20 नवंबर 2026",
    featured: false,
    priority: 8,
    status: "published",
  },
];

export function getPublishedAnnouncements(): AnnouncementItem[] {
  return ANNOUNCEMENTS.filter((a) => a.status === "published").sort((a, b) =>
    b.published_at.localeCompare(a.published_at)
  );
}
