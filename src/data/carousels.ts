export interface BaseCarouselItem {
  id: string;
  category: string;
  title_en: string;
  title_hi: string;
  description_en: string;
  description_hi: string;
  image: string;
  alt_en: string;
  alt_hi: string;
  cta_label_en: string;
  cta_label_hi: string;
  destination: string;
  display_order: number;
}

export interface HeroSlideItem extends BaseCarouselItem {
  eyebrow_en: string;
  eyebrow_hi: string;
  secondary_cta_en: string;
  secondary_cta_hi: string;
  secondary_destination: string;
}

export interface FraudCardItem extends BaseCarouselItem {
  iconName: "ban" | "smartphone" | "phone-call" | "trending-down" | "mail-warning" | "user-x";
  category_label_en: string;
  category_label_hi: string;
  watch_out_en: string;
  watch_out_hi: string;
  stay_safe_en: string;
  stay_safe_hi: string;
}

export interface FarmerCardItem extends BaseCarouselItem {
  benefits_en: string[];
  benefits_hi: string[];
  eligibility_en: string;
  eligibility_hi: string;
  documents_en: string;
  documents_hi: string;
}

export interface SmallBusinessCardItem extends BaseCarouselItem {
  category_label_en: string;
  category_label_hi: string;
  requirement_en: string;
  requirement_hi: string;
  suggested_product_en: string;
  suggested_product_hi: string;
  use_of_funds_en: string;
  use_of_funds_hi: string;
}

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "hero-small-business",
    category: "small-businesses",
    eyebrow_en: "BANKING FOR LOCAL ENTREPRENEURS",
    eyebrow_hi: "स्थानीय उद्यमियों के लिए बैंकिंग",
    title_en: "Your business has dreams. We have ways to support them.",
    title_hi: "आपके व्यवसाय के बड़े सपने हैं। हमारे पास उन्हें सहयोग देने के माध्यम हैं।",
    description_en:
      "From your neighbourhood shop to your growing enterprise, discover financial solutions designed to support your next step.",
    description_hi:
      "आपकी पड़ोस की दुकान से लेकर बढ़ते उद्यम तक, अपने अगले कदम को मजबूत करने वाले वित्तीय समाधान खोजें।",
    image: "/images/hero-business.jpg",
    alt_en: "A North Indian small-business owner working inside a modern workshop and retail space",
    alt_hi: "अपने कार्यस्थल में काम करते हुए एक उत्तर भारतीय लघु उद्यमी",
    cta_label_en: "Explore Business Loans",
    cta_label_hi: "व्यावसायिक ऋण देखें",
    destination: "/loans/business-loans",
    secondary_cta_en: "Business Banking",
    secondary_cta_hi: "व्यावसायिक बैंकिंग",
    secondary_destination: "/business-banking",
    display_order: 1,
  },
  {
    id: "hero-farmers",
    category: "farmers",
    eyebrow_en: "SUPPORTING AGRICULTURE AND RURAL GROWTH",
    eyebrow_hi: "हर फसल के साथ, विकास की नई उम्मीद",
    title_en: "For those who make every harvest count.",
    title_hi: "उनके लिए जो हर फसल को मेहनत से सींचते हैं।",
    description_en:
      "Explore financial solutions for agricultural equipment, eligible farming requirements and rural enterprises.",
    description_hi:
      "कृषि उपकरणों, पात्र खेती आवश्यकताओं और ग्रामीण उद्यमों के लिए उपयुक्त वित्तीय समाधान देखें।",
    image: "/images/impact-agri.jpg",
    alt_en: "A realistic Punjabi farmer standing beside green wheat fields",
    alt_hi: "हरे गेहूँ के खेत के पास खड़े एक पंजाबी किसान",
    cta_label_en: "Agriculture Finance",
    cta_label_hi: "कृषि वित्त देखें",
    destination: "/loans/agriculture-loans",
    secondary_cta_en: "Explore Services",
    secondary_cta_hi: "सेवाएँ देखें",
    secondary_destination: "/personal-banking",
    display_order: 2,
  },
  {
    id: "hero-retailers",
    category: "retailers",
    eyebrow_en: "GROW WITH CONFIDENCE",
    eyebrow_hi: "अपने कारोबार को दें आगे बढ़ने का अवसर",
    title_en: "More stock. More opportunities. More growth.",
    title_hi: "अधिक स्टॉक। अधिक अवसर। अधिक प्रगति।",
    description_en:
      "Financial solutions for local retailers, traders and entrepreneurs looking to expand their businesses.",
    description_hi:
      "स्थानीय खुदरा विक्रेताओं, व्यापारियों और अपना कारोबार बढ़ाने वाले उद्यमियों के लिए वित्तीय समाधान।",
    image: "/images/hero-kirana.jpg",
    alt_en: "An Indian shopkeeper managing a busy neighbourhood store",
    alt_hi: "अपनी किराना और खुदरा दुकान का संचालन करते हुए एक भारतीय दुकानदार",
    cta_label_en: "Explore Business Loans",
    cta_label_hi: "व्यावसायिक ऋण देखें",
    destination: "/loans/business-loans",
    secondary_cta_en: "Calculate EMI",
    secondary_cta_hi: "EMI की गणना करें",
    secondary_destination: "/loans#calculator",
    display_order: 3,
  },
  {
    id: "hero-personal",
    category: "personal",
    eyebrow_en: "BANKING THAT MOVES WITH YOU",
    eyebrow_hi: "आपकी प्रगति के साथ, आपकी बैंकिंग",
    title_en: "Your ambitions deserve a stronger financial foundation.",
    title_hi: "आपके सपनों को चाहिए एक मजबूत वित्तीय आधार।",
    description_en:
      "From everyday banking to your biggest milestones, discover financial solutions designed around your life and future.",
    description_hi:
      "रोज़मर्रा की बैंकिंग से लेकर जीवन के बड़े लक्ष्यों तक, अपने परिवार और भविष्य के अनुरूप समाधान खोजें।",
    image: "/images/hero-family.jpg",
    alt_en: "An Indian family in a natural, contemporary living room",
    alt_hi: "आधुनिक घर में एक साथ बैठकर योजना बनाता हुआ एक उत्तर भारतीय परिवार",
    cta_label_en: "Explore Personal Banking",
    cta_label_hi: "व्यक्तिगत बैंकिंग देखें",
    destination: "/personal-banking",
    secondary_cta_en: "Find a Branch",
    secondary_cta_hi: "शाखा खोजें",
    secondary_destination: "/branches",
    display_order: 4,
  },
  {
    id: "hero-digital-security",
    category: "digital-security",
    eyebrow_en: "BANK SMART. STAY SAFE.",
    eyebrow_hi: "स्मार्ट बैंकिंग। सुरक्षित रहें।",
    title_en: "Your money deserves protection.",
    title_hi: "आपका धन पूर्ण सुरक्षा का हकदार है।",
    description_en:
      "Enjoy convenient digital banking while staying informed about common financial scams and online threats.",
    description_hi:
      "सामान्य वित्तीय धोखाधड़ी और ऑनलाइन खतरों से सतर्क रहते हुए सुगम डिजिटल बैंकिंग का आनंद लें।",
    image: "/images/hero-digital.jpg",
    alt_en: "An Indian professional securely using a smartphone for mobile banking",
    alt_hi: "स्मार्टफोन पर सुरक्षित रूप से मोबाइल बैंकिंग का उपयोग करते हुए एक भारतीय पेशेवर",
    cta_label_en: "Explore Digital Banking",
    cta_label_hi: "डिजिटल बैंकिंग देखें",
    destination: "/digital-banking",
    secondary_cta_en: "Stay Safe Online",
    secondary_cta_hi: "ऑनलाइन सुरक्षा जानें",
    secondary_destination: "/security",
    display_order: 5,
  },
];

export const FRAUD_AWARENESS_CARDS: FraudCardItem[] = [
  {
    id: "fraud-fake-loans",
    category: "fraud",
    iconName: "ban",
    category_label_en: "Loan Scams",
    category_label_hi: "ऋण धोखाधड़ी",
    title_en: "Fake Loan Offers",
    title_hi: "नकली ऋण प्रस्ताव",
    description_en:
      "Fraudsters promise instant loan approvals via unverified apps or calls and demand upfront processing fees.",
    description_hi:
      "धोखेबाज़ अनजान ऐप्स या कॉल के ज़रिए तुरंत ऋण स्वीकृति का झांसा देकर अग्रिम शुल्क माँगते हैं।",
    watch_out_en: "Requests for advance GST, insurance, or registration fees before disbursal.",
    watch_out_hi: "ऋण वितरण से पहले अग्रिम GST, बीमा या पंजीकरण शुल्क की माँग।",
    stay_safe_en: "Apply only through verified bank branches or official digital portals.",
    stay_safe_hi: "केवल सत्यापित बैंक शाखाओं या आधिकारिक पोर्टल से ही आवेदन करें।",
    image: "/images/hero-digital.jpg",
    alt_en: "Awareness against fake loan offers",
    alt_hi: "नकली ऋण प्रस्तावों के प्रति जागरूकता",
    cta_label_en: "Learn More",
    cta_label_hi: "और जानें",
    destination: "/security",
    display_order: 1,
  },
  {
    id: "fraud-otp-upi",
    category: "fraud",
    iconName: "smartphone",
    category_label_en: "Payment Safety",
    category_label_hi: "भुगतान सुरक्षा",
    title_en: "OTP and UPI Scams",
    title_hi: "OTP और UPI धोखाधड़ी",
    description_en:
      "Scammers send collect requests or QR codes claiming you will receive money when you scan or enter your PIN.",
    description_hi:
      "ठग QR कोड या कलेक्ट रिक्वेस्ट भेजकर दावा करते हैं कि पिन डालने पर आपको पैसे मिलेंगे।",
    watch_out_en: "Anyone asking you to enter your UPI PIN or share an OTP to receive funds.",
    watch_out_hi: "पैसे प्राप्त करने के लिए UPI पिन डालने या OTP साझा करने को कहना।",
    stay_safe_en: "Remember: UPI PIN and OTP are only required to send money, never to receive it.",
    stay_safe_hi: "याद रखें: UPI पिन और OTP केवल पैसे भेजने के लिए होते हैं, प्राप्त करने के लिए नहीं।",
    image: "/images/hero-digital.jpg",
    alt_en: "OTP and UPI scam prevention",
    alt_hi: "OTP और UPI धोखाधड़ी से बचाव",
    cta_label_en: "Learn More",
    cta_label_hi: "और जानें",
    destination: "/security",
    display_order: 2,
  },
  {
    id: "fraud-fake-helpline",
    category: "fraud",
    iconName: "phone-call",
    category_label_en: "Helpline Verification",
    category_label_hi: "हेल्पलाइन सत्यापन",
    title_en: "Fake Customer Care Numbers",
    title_hi: "नकली कस्टमर केयर नंबर",
    description_en:
      "Unverified helpline numbers posted on search engines or social media can lead to screen-sharing fraud.",
    description_hi:
      "सर्च इंजन या सोशल मीडिया पर मौजूद नकली नंबर स्क्रीन-शेयरिंग धोखाधड़ी का कारण बन सकते हैं।",
    watch_out_en: "Callers asking you to install remote-access or screen-sharing apps.",
    watch_out_hi: "रिमोट-एक्सेस या स्क्रीन-शेयरिंग ऐप इंस्टॉल करने के लिए कहने वाले कॉल।",
    stay_safe_en: "Always verify customer support numbers independently before calling.",
    stay_safe_hi: "कॉल करने से पहले हमेशा आधिकारिक वेबसाइट से नंबर की पुष्टि करें।",
    image: "/images/hero-digital.jpg",
    alt_en: "Verifying customer care numbers",
    alt_hi: "ग्राहक सेवा नंबरों की पुष्टि",
    cta_label_en: "Learn More",
    cta_label_hi: "और जानें",
    destination: "/security",
    display_order: 3,
  },
  {
    id: "fraud-investments",
    category: "fraud",
    iconName: "trending-down",
    category_label_en: "Investment Safety",
    category_label_hi: "निवेश सुरक्षा",
    title_en: "Investment Scams",
    title_hi: "निवेश घोटाले",
    description_en:
      "Fraudulent messaging groups promise guaranteed daily or monthly stock-market profits with zero risk.",
    description_hi:
      "फर्जी समूह बिना किसी जोखिम के शेयर बाजार में निश्चित मासिक मुनाफ़े का वादा करते हैं।",
    watch_out_en: "Unrealistic guaranteed returns or pressure to transfer money to personal accounts.",
    watch_out_hi: "अवास्तविक गारंटीशुदा रिटर्न या निजी खातों में पैसे भेजने का दबाव।",
    stay_safe_en: "Verify SEBI/RBI registration and never transfer funds to unverified individuals.",
    stay_safe_hi: "नियामक पंजीकरण की जाँच करें और अनजान व्यक्तियों को धन न भेजें।",
    image: "/images/hero-digital.jpg",
    alt_en: "Investment scam awareness",
    alt_hi: "निवेश घोटालों से बचाव",
    cta_label_en: "Learn More",
    cta_label_hi: "और जानें",
    destination: "/security",
    display_order: 4,
  },
  {
    id: "fraud-phishing",
    category: "fraud",
    iconName: "mail-warning",
    category_label_en: "Link & Email Safety",
    category_label_hi: "लिंक एवं ईमेल सुरक्षा",
    title_en: "Phishing Messages",
    title_hi: "फ़िशिंग संदेश",
    description_en:
      "Urgent SMS or email alerts claiming your account or KYC will be blocked today unless you click a link.",
    description_hi:
      "खाता या KYC बंद होने का डर दिखाकर संदिग्ध लिंक पर क्लिक करने के लिए कहने वाले संदेश।",
    watch_out_en: "Shortened URLs, misspelled bank names, or APK file attachments.",
    watch_out_hi: "संक्षिप्त URL, गलत वर्तनी वाले नाम या APK फ़ाइल अटैचमेंट।",
    stay_safe_en: "Do not click unknown links; check your account directly via official channels.",
    stay_safe_hi: "अनजान लिंक पर क्लिक न करें; आधिकारिक माध्यम से ही खाता जाँचें।",
    image: "/images/hero-digital.jpg",
    alt_en: "Phishing message awareness",
    alt_hi: "फ़िशिंग संदेशों से सावधानी",
    cta_label_en: "Learn More",
    cta_label_hi: "और जानें",
    destination: "/security",
    display_order: 5,
  },
  {
    id: "fraud-impersonation",
    category: "fraud",
    iconName: "user-x",
    category_label_en: "Identity Protection",
    category_label_hi: "पहचान सुरक्षा",
    title_en: "Impersonation Scams",
    title_hi: "प्रतिरूपण (Impersonation) धोखाधड़ी",
    description_en:
      "Callers pretend to be bank officials, police, or government officers demanding immediate verification or transfers.",
    description_hi:
      "कॉलर बैंक अधिकारी या सरकारी प्रतिनिधि बनकर तुरंत सत्यापन या पैसे भेजने का दबाव डालते हैं।",
    watch_out_en: "Threats of account freeze or legal action unless you share PINs or pay immediately.",
    watch_out_hi: "पिन साझा न करने या तुरंत भुगतान न करने पर कानूनी कार्रवाई की धमकी।",
    stay_safe_en: "A bank employee will never ask for your OTP, ATM PIN, UPI PIN, CVV, or password.",
    stay_safe_hi: "बैंक कर्मचारी कभी भी OTP, एटीएम पिन, UPI पिन, CVV या पासवर्ड नहीं माँगते।",
    image: "/images/hero-digital.jpg",
    alt_en: "Impersonation scam prevention",
    alt_hi: "प्रतिरूपण धोखाधड़ी से बचाव",
    cta_label_en: "Learn More",
    cta_label_hi: "और जानें",
    destination: "/security",
    display_order: 6,
  },
];

export const FARMER_FINANCE_CARDS: FarmerCardItem[] = [
  {
    id: "agri-crop",
    category: "agriculture",
    title_en: "Crop Finance",
    title_hi: "फसल वित्त (Crop Finance)",
    description_en:
      "Seasonal working capital for seeds, fertilizers, irrigation, and harvesting across Rabi and Kharif cycles.",
    description_hi:
      "रबी और खरीफ मौसम में बीज, उर्वरक, सिंचाई और कटाई के लिए मौसमी कार्यशील पूँजी।",
    benefits_en: ["Aligned with harvest repayment cycles", "Covers inputs & labour costs"],
    benefits_hi: ["फसल कटाई के अनुरूप पुनर्भुगतान", "खेती के इनपुट और श्रम खर्च शामिल"],
    eligibility_en: "Owner-cultivators & eligible tenant farmers",
    eligibility_hi: "भूमि मालिक किसान एवं पात्र काश्तकार",
    documents_en: "KYC, Land Jamabandi / Fard & cropping details",
    documents_hi: "KYC, भूमि जमाबंदी / फर्द एवं फसल विवरण",
    image: "/images/impact-agri.jpg",
    alt_en: "Wheat crop farming in Punjab",
    alt_hi: "पंजाब में गेहूँ की खेती",
    cta_label_en: "Explore Product",
    cta_label_hi: "उत्पाद देखें",
    destination: "/loans/agriculture-loans",
    display_order: 1,
  },
  {
    id: "agri-tractor",
    category: "agriculture",
    title_en: "Tractor and Equipment Loans",
    title_hi: "ट्रैक्टर एवं कृषि उपकरण ऋण",
    description_en:
      "Term financing for new or pre-owned tractors, harvesters, rotavators, and modern farm implements.",
    description_hi:
      "नए या पुराने ट्रैक्टर, हार्वेस्टर, रोटावेटर और आधुनिक कृषि यंत्रों के लिए ऋण।",
    benefits_en: ["Structured seasonal or monthly EMIs", "Covers implements & trailers"],
    benefits_hi: ["मौसमी या मासिक ईएमआई विकल्प", "उपकरण और ट्रॉली भी शामिल"],
    eligibility_en: "Farmers with verifiable landholding & farming experience",
    eligibility_hi: "सत्यापित कृषि भूमि और अनुभव वाले किसान",
    documents_en: "KYC, land records & dealer quotation",
    documents_hi: "KYC, भूमि अभिलेख और डीलर कोटेशन",
    image: "/images/agri-tractor.jpg",
    alt_en: "Punjabi farmer with tractor in green agricultural field",
    alt_hi: "पंजाब के खेत में ट्रैक्टर के साथ किसान",
    cta_label_en: "Explore Product",
    cta_label_hi: "उत्पाद देखें",
    destination: "/loans/agriculture-loans",
    display_order: 2,
  },
  {
    id: "agri-dairy",
    category: "agriculture",
    title_en: "Dairy Finance",
    title_hi: "डेयरी वित्तपोषण",
    description_en:
      "Support for milch cattle purchase, dairy shed construction, chilling units, and fodder storage.",
    description_hi:
      "दुधारू पशु खरीद, डेयरी शेड निर्माण, चिलिंग यूनिट और चारा भंडारण के लिए सहायता।",
    benefits_en: ["Supports daily milk-cooperative income", "Covers shed & equipment"],
    benefits_hi: ["दैनिक दूध सहकारी आय को सहयोग", "शेड और उपकरण शामिल"],
    eligibility_en: "Dairy farmers & allied agri-entrepreneurs",
    eligibility_hi: "डेयरी किसान एवं संबद्ध कृषि उद्यमी",
    documents_en: "KYC, shed/land proof & veterinary/milk pourer records",
    documents_hi: "KYC, शेड/भूमि प्रमाण एवं दूध बिक्री अभिलेख",
    image: "/images/impact-agri.jpg",
    alt_en: "Rural dairy and agriculture support in Punjab and Haryana",
    alt_hi: "पंजाब और हरियाणा में ग्रामीण डेयरी और कृषि सहयोग",
    cta_label_en: "Explore Product",
    cta_label_hi: "उत्पाद देखें",
    destination: "/loans/agriculture-loans",
    display_order: 3,
  },
  {
    id: "agri-development",
    category: "agriculture",
    title_en: "Farm Development Finance",
    title_hi: "कृषि भूमि एवं संरचना विकास ऋण",
    description_en:
      "Long-term credit for tubewells, micro-irrigation, fencing, polyhouses, and farm storage.",
    description_hi:
      "ट्यूबवेल, सूक्ष्म सिंचाई, बाड़ लगाने, पॉलीहाउस और कृषि भंडारण के लिए दीर्घकालिक ऋण।",
    benefits_en: ["Improves farm productivity", "Multi-year repayment flexibility"],
    benefits_hi: ["खेत की उत्पादकता में वृद्धि", "बहु-वर्षीय पुनर्भुगतान सुविधा"],
    eligibility_en: "Landowning farmers planning infrastructure upgrades",
    eligibility_hi: "कृषि सुधार की योजना बनाने वाले भूमि मालिक किसान",
    documents_en: "KYC, land title records & project cost estimate",
    documents_hi: "KYC, भूमि स्वामित्व अभिलेख एवं लागत अनुमान",
    image: "/images/agri-tractor.jpg",
    alt_en: "Farm infrastructure development in North India",
    alt_hi: "उत्तर भारत में कृषि संरचना विकास",
    cta_label_en: "Explore Product",
    cta_label_hi: "उत्पाद देखें",
    destination: "/loans/agriculture-loans",
    display_order: 4,
  },
  {
    id: "agri-kcc",
    category: "agriculture",
    title_en: "Kisan Credit Card",
    title_hi: "किसान क्रेडिट कार्ड (KCC)",
    description_en:
      "Revolving credit limit for timely cultivation expenses, post-harvest needs, and farm maintenance.",
    description_hi:
      "बुवाई खर्च, कटाई के बाद की ज़रूरतों और खेत के रखरखाव के लिए रिवॉल्विंग ऋण सीमा।",
    benefits_en: ["Withdraw as needed, pay on usage", "Annual renewal convenience"],
    benefits_hi: ["आवश्यकतानुसार निकासी", "वार्षिक नवीनीकरण सुविधा"],
    eligibility_en: "Eligible farmers & joint farming households",
    eligibility_hi: "पात्र किसान एवं संयुक्त कृषक परिवार",
    documents_en: "KYC, Jamabandi / Fard & crop area details",
    documents_hi: "KYC, जमाबंदी / फर्द और फसल क्षेत्र विवरण",
    image: "/images/impact-agri.jpg",
    alt_en: "Kisan Credit Card for North Indian farmers",
    alt_hi: "उत्तर भारतीय किसानों के लिए किसान क्रेडिट कार्ड",
    cta_label_en: "Explore Product",
    cta_label_hi: "उत्पाद देखें",
    destination: "/loans/agriculture-loans",
    display_order: 5,
  },
  {
    id: "agri-rural-enterprise",
    category: "agriculture",
    title_en: "Rural Enterprise Loans",
    title_hi: "ग्रामीण उद्यम ऋण",
    description_en:
      "Financing for grain trading, cold storage, flour mills, poultry, and agro-processing units.",
    description_hi:
      "अनाज व्यापार, कोल्ड स्टोरेज, आटा चक्की, पोल्ट्री और कृषि-प्रसंस्करण इकाइयों के लिए वित्त।",
    benefits_en: ["Supports value-addition near farms", "Working capital & term options"],
    benefits_hi: ["गांव के पास कृषि-प्रसंस्करण को बढ़ावा", "कार्यशील पूँजी व टर्म विकल्प"],
    eligibility_en: "Rural entrepreneurs & agri-allied businesses",
    eligibility_hi: "ग्रामीण उद्यमी एवं कृषि-संबद्ध व्यवसाय",
    documents_en: "KYC, business/shop proof & bank statements",
    documents_hi: "KYC, व्यवसाय/दुकान प्रमाण एवं बैंक विवरण",
    image: "/images/hero-business.jpg",
    alt_en: "Rural agro-processing and enterprise in North India",
    alt_hi: "उत्तर भारत में ग्रामीण कृषि-उद्यम",
    cta_label_en: "Explore Product",
    cta_label_hi: "उत्पाद देखें",
    destination: "/loans/business-loans",
    display_order: 6,
  },
];

export const SMALL_BUSINESS_CARDS: SmallBusinessCardItem[] = [
  {
    id: "biz-kirana",
    category: "small-business",
    category_label_en: "Retail Trade",
    category_label_hi: "खुदरा व्यापार",
    title_en: "Kirana and Retail Shops",
    title_hi: "किराना एवं खुदरा दुकानें",
    description_en:
      "Illustrative support for neighbourhood grocery stores managing festive stock and daily inventory.",
    description_hi:
      "त्योहारी स्टॉक और दैनिक इन्वेंट्री संभालने वाली पड़ोस की किराना दुकानों के लिए संकेतक सहायता।",
    requirement_en: "Inventory financing and shop expansion",
    requirement_hi: "इन्वेंट्री वित्तपोषण और दुकान विस्तार",
    suggested_product_en: "MSME Working Capital / Cash Credit",
    suggested_product_hi: "MSME कार्यशील पूँजी / कैश क्रेडिट",
    use_of_funds_en: "Bulk stock purchase, shelving & billing counters",
    use_of_funds_hi: "थोक स्टॉक खरीद, रैक और बिलिंग काउंटर",
    image: "/images/hero-kirana.jpg",
    alt_en: "Kirana and retail shop owner in North India",
    alt_hi: "उत्तर भारत में किराना दुकान मालिक",
    cta_label_en: "Explore Loan",
    cta_label_hi: "ऋण देखें",
    destination: "/loans/business-loans",
    display_order: 1,
  },
  {
    id: "biz-restaurants",
    category: "small-business",
    category_label_en: "Hospitality & Food",
    category_label_hi: "रेस्तरां एवं खाद्य व्यवसाय",
    title_en: "Restaurants and Food Businesses",
    title_hi: "रेस्तरां, ढाबा एवं खाद्य व्यवसाय",
    description_en:
      "For dhabas, sweet shops, bakeries, and street-food outlets upgrading kitchens or seating.",
    description_hi:
      "ढाबों, मिठाई की दुकानों, बेकरी और फ़ूड आउटलेट्स के रसोई व बैठने की व्यवस्था के सुधार हेतु।",
    requirement_en: "Kitchen equipment, renovation and working capital",
    requirement_hi: "रसोई उपकरण, नवीनीकरण और कार्यशील पूँजी",
    suggested_product_en: "Business Term Loan / Overdraft",
    suggested_product_hi: "व्यावसायिक टर्म लोन / ओवरड्राफ्ट",
    use_of_funds_en: "Commercial ovens, refrigeration & dining upgrades",
    use_of_funds_hi: "वाणिज्यिक ओवन, रेफ्रिजरेशन और डाइनिंग सुधार",
    image: "/images/hero-business.jpg",
    alt_en: "Local restaurant and food enterprise",
    alt_hi: "स्थानीय रेस्तरां एवं खाद्य उद्यम",
    cta_label_en: "Explore Loan",
    cta_label_hi: "ऋण देखें",
    destination: "/loans/business-loans",
    display_order: 2,
  },
  {
    id: "biz-tailoring",
    category: "small-business",
    category_label_en: "Apparel & Craft",
    category_label_hi: "सिलाई एवं वस्त्र",
    title_en: "Tailoring and Garment Businesses",
    title_hi: "सिलाई एवं गारमेंट व्यवसाय",
    description_en:
      "Supporting boutiques, tailors, and textile workshops scaling seasonal garment orders.",
    description_hi:
      "बुटीक, दर्जी और वस्त्र कार्यशालाओं को मौसमी ऑर्डर बढ़ाने में सहायता।",
    requirement_en: "Sewing machines, equipment and inventory",
    requirement_hi: "सिलाई मशीनें, उपकरण और कपड़ा स्टॉक",
    suggested_product_en: "MSME Machinery & Term Finance",
    suggested_product_hi: "MSME मशीनरी एवं टर्म वित्त",
    use_of_funds_en: "Industrial stitching units, fabric stock & showroom setup",
    use_of_funds_hi: "औद्योगिक सिलाई मशीन, कपड़ा स्टॉक और शोरूम",
    image: "/images/hero-kirana.jpg",
    alt_en: "Tailoring and garment retail workshop",
    alt_hi: "सिलाई एवं गारमेंट व्यवसाय",
    cta_label_en: "Explore Loan",
    cta_label_hi: "ऋण देखें",
    destination: "/loans/business-loans",
    display_order: 3,
  },
  {
    id: "biz-auto-repair",
    category: "small-business",
    category_label_en: "Auto Services",
    category_label_hi: "ऑटो सेवाएँ",
    title_en: "Auto Repair Workshops",
    title_hi: "ऑटो रिपेयर एवं स्पेयर-पार्ट्स वर्कशॉप",
    description_en:
      "Helping mechanics, service garages, and spare-parts traders modernize diagnostic bays.",
    description_hi:
      "मैकेनिक, सर्विस गैरेज और स्पेयर-पार्ट्स व्यापारियों के वर्कशॉप आधुनिकीकरण के लिए।",
    requirement_en: "Tools, machinery and workshop expansion",
    requirement_hi: "उपकरण, मशीनरी और वर्कशॉप विस्तार",
    suggested_product_en: "MSME Equipment / LAP Finance",
    suggested_product_hi: "MSME उपकरण / संपत्ति ऋण",
    use_of_funds_en: "Hydraulic lifts, diagnostic tools & spare-parts stock",
    use_of_funds_hi: "हाइड्रोलिक लिफ्ट, डायग्नोस्टिक टूल और स्पेयर पार्ट्स",
    image: "/images/hero-business.jpg",
    alt_en: "Auto repair and spare parts workshop",
    alt_hi: "ऑटो रिपेयर वर्कशॉप",
    cta_label_en: "Explore Loan",
    cta_label_hi: "ऋण देखें",
    destination: "/loans/business-loans",
    display_order: 4,
  },
  {
    id: "biz-mobile-electronics",
    category: "small-business",
    category_label_en: "Electronics Retail",
    category_label_hi: "मोबाइल एवं इलेक्ट्रॉनिक्स",
    title_en: "Mobile and Electronics Shops",
    title_hi: "मोबाइल एवं इलेक्ट्रॉनिक्स दुकानें",
    description_en:
      "For local smartphone dealers, appliance showrooms, and repair counters managing stock.",
    description_hi:
      "स्थानीय स्मार्टफोन डीलर, इलेक्ट्रॉनिक्स शोरूम और रिपेयर केंद्रों के स्टॉक प्रबंधन हेतु।",
    requirement_en: "High-value stock & showroom working capital",
    requirement_hi: "उच्च-मूल्य स्टॉक और शोरूम कार्यशील पूँजी",
    suggested_product_en: "Working Capital Cash Credit",
    suggested_product_hi: "कार्यशील पूँजी कैश क्रेडिट",
    use_of_funds_en: "Handset & appliance inventory, display fixtures",
    use_of_funds_hi: "हैंडसेट एवं उपकरण स्टॉक, डिस्प्ले सेटअप",
    image: "/images/hero-kirana.jpg",
    alt_en: "Mobile and electronics retail shop",
    alt_hi: "मोबाइल और इलेक्ट्रॉनिक्स की दुकान",
    cta_label_en: "Explore Loan",
    cta_label_hi: "ऋण देखें",
    destination: "/loans/business-loans",
    display_order: 5,
  },
  {
    id: "biz-manufacturing",
    category: "small-business",
    category_label_en: "Manufacturing",
    category_label_hi: "लघु विनिर्माण",
    title_en: "Small Manufacturing Units",
    title_hi: "लघु विनिर्माण इकाइयाँ",
    description_en:
      "Supporting light engineering, sports goods, packaging, and fabrication units across North India.",
    description_hi:
      "उत्तर भारत की लाइट इंजीनियरिंग, स्पोर्ट्स गुड्स, पैकेजिंग और फैब्रिकेशन इकाइयों के लिए।",
    requirement_en: "Machinery, raw materials and production expansion",
    requirement_hi: "मशीनरी, कच्चा माल और उत्पादन विस्तार",
    suggested_product_en: "MSME Term Loan & Working Capital",
    suggested_product_hi: "MSME टर्म लोन और कार्यशील पूँजी",
    use_of_funds_en: "CNC/lathe machinery, raw material procurement",
    use_of_funds_hi: "मशीनरी खरीद और कच्चे माल की आपूर्ति",
    image: "/images/hero-business.jpg",
    alt_en: "Small manufacturing workshop in North India",
    alt_hi: "उत्तर भारत में लघु विनिर्माण इकाई",
    cta_label_en: "Explore Loan",
    cta_label_hi: "ऋण देखें",
    destination: "/loans/business-loans",
    display_order: 6,
  },
  {
    id: "biz-transport",
    category: "small-business",
    category_label_en: "Logistics & Fleet",
    category_label_hi: "परिवहन एवं लॉजिस्टिक्स",
    title_en: "Transport Operators",
    title_hi: "परिवहन ऑपरेटर",
    description_en:
      "Illustrative financing for goods carriers, school vans, and regional delivery fleets.",
    description_hi:
      "मालवाहक वाहनों, स्कूल वैन और क्षेत्रीय डिलीवरी बेड़े के लिए संकेतक वित्तपोषण।",
    requirement_en: "Commercial vehicles and business expansion",
    requirement_hi: "वाणिज्यिक वाहन और व्यवसाय विस्तार",
    suggested_product_en: "Commercial Vehicle Loan",
    suggested_product_hi: "वाणिज्यिक वाहन ऋण",
    use_of_funds_en: "Light & medium commercial vehicles, fleet additions",
    use_of_funds_hi: "नए और प्री-ओन्ड वाणिज्यिक वाहनों की खरीद",
    image: "/images/agri-tractor.jpg",
    alt_en: "Regional transport and commercial vehicle operator",
    alt_hi: "क्षेत्रीय परिवहन और वाणिज्यिक वाहन संचालन",
    cta_label_en: "Explore Loan",
    cta_label_hi: "ऋण देखें",
    destination: "/loans/vehicle-loans",
    display_order: 7,
  },
  {
    id: "biz-agri-related",
    category: "small-business",
    category_label_en: "Agri-Commerce",
    category_label_hi: "कृषि-संबद्ध व्यवसाय",
    title_en: "Agriculture-related Businesses",
    title_hi: "कृषि-संबद्ध व्यवसाय",
    description_en:
      "For seed & fertilizer dealers, mandi commission agents, and cold-chain operators.",
    description_hi:
      "बीज व उर्वरक विक्रेताओं, मंडी व्यापारियों और कोल्ड-चेन संचालकों के लिए।",
    requirement_en: "Seasonal stock & storage facility finance",
    requirement_hi: "मौसमी स्टॉक और भंडारण सुविधा वित्त",
    suggested_product_en: "MSME / Loan Against Property",
    suggested_product_hi: "MSME / संपत्ति के विरुद्ध ऋण",
    use_of_funds_en: "Warehouse upgrades, agri-input inventory",
    use_of_funds_hi: "गोदाम सुधार और कृषि-इनपुट स्टॉक",
    image: "/images/impact-agri.jpg",
    alt_en: "Agriculture-related trading business in Punjab",
    alt_hi: "पंजाब में कृषि-संबद्ध व्यापार",
    cta_label_en: "Explore Loan",
    cta_label_hi: "ऋण देखें",
    destination: "/loans/agriculture-loans",
    display_order: 8,
  },
];
