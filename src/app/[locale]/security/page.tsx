import type { Metadata } from "next";
import {
  ShieldCheck,
  MailWarning,
  Ban,
  TrendingDown,
  Smartphone,
  AlertCircle,
  PhoneOff,
  PhoneCall,
  UserX,
  CreditCard,
  Lock,
} from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale } from "@/lib/localization";
import { PageBanner } from "@/components/banking/PageBanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  return {
    title:
      loc === "hi"
        ? "सुरक्षा केंद्र | आरोहण स्मॉल फाइनेंस बैंक"
        : "Security Centre | Aarohan Small Finance Bank",
    alternates: {
      canonical: `/${loc}/security`,
      languages: { en: "/en/security", hi: "/hi/security" },
    },
  };
}

export default async function SecurityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const categories = [
    {
      icon: Lock,
      title: hi ? "1. ऑनलाइन बैंकिंग सुरक्षा" : "1. Online Banking Safety",
      desc: hi
        ? "हमेशा मजबूत पासवर्ड उपयोग करें, सार्वजनिक वाई-फ़ाई पर लेन-देन से बचें और सत्र के बाद लॉग आउट करें।"
        : "Use strong unique passwords, avoid public Wi-Fi for banking, and always log out after completing sessions.",
    },
    {
      icon: MailWarning,
      title: hi ? "2. फ़िशिंग एवं नकली ईमेल" : "2. Phishing and Fake Emails",
      desc: hi
        ? "संदिग्ध प्रेषकों द्वारा भेजे गए KYC अपडेट या खाता निलंबन लिंक पर क्लिक न करें।"
        : "Do not click urgent KYC or account-suspension links in unsolicited emails or SMS messages.",
    },
    {
      icon: Ban,
      title: hi ? "3. नकली ऋण प्रस्ताव" : "3. Fake Loan Offers",
      desc: hi
        ? "तुरंत ऋण स्वीकृति के नाम पर अग्रिम प्रोसेसिंग शुल्क माँगने वाले अनजान ऐप्स या कॉलर से सावधान रहें।"
        : "Beware of callers or unverified apps demanding upfront processing fees for guaranteed loan approvals.",
    },
    {
      icon: TrendingDown,
      title: hi ? "4. निवेश घोटाले" : "4. Investment Scams",
      desc: hi
        ? "शेयर बाजार या डिजिटल योजनाओं में निश्चित या असामान्य रूप से उच्च रिटर्न के दावों पर विश्वास न करें।"
        : "Avoid schemes promising guaranteed or unusually high stock-market or digital asset returns.",
    },
    {
      icon: Smartphone,
      title: hi ? "5. OTP एवं UPI धोखाधड़ी" : "5. OTP and UPI Fraud",
      desc: hi
        ? "पैसे प्राप्त करने के लिए कभी भी UPI पिन या QR कोड स्कैन करने की आवश्यकता नहीं होती।"
        : "You never need to enter your UPI PIN or scan a QR code to receive money into your account.",
    },
    {
      icon: AlertCircle,
      title: hi ? "6. अनधिकृत लेन-देन" : "6. Unauthorised Transactions",
      desc: hi
        ? "किसी भी अज्ञात डेबिट की स्थिति में तुरंत अपने कार्ड ब्लॉक करें और ग्राहक सहायता को सूचित करें।"
        : "If you spot an unfamiliar debit, freeze your card immediately and notify customer support.",
    },
    {
      icon: PhoneOff,
      title: hi ? "7. संदिग्ध फ़ोन कॉल" : "7. Suspicious Phone Calls",
      desc: hi
        ? "स्क्रीन-शेयरिंग ऐप डाउनलोड करने या रिमोट एक्सेस देने के लिए कहने वाले कॉल तुरंत काट दें।"
        : "Disconnect immediately if a caller asks you to install screen-sharing or remote-access apps.",
    },
    {
      icon: PhoneCall,
      title: hi ? "8. नकली कस्टमर केयर नंबर" : "8. Fake Customer Care Numbers",
      desc: hi
        ? "सर्च इंजन में दिखने वाले अज्ञात नंबरों के बजाय केवल आधिकारिक वेबसाइट पर दिए नंबर की पुष्टि करें।"
        : "Always verify customer care numbers independently rather than trusting unverified search results.",
    },
    {
      icon: UserX,
      title: hi ? "9. पहचान की चोरी (Identity Theft)" : "9. Identity Theft",
      desc: hi
        ? "आधार, पैन और बैंक विवरण की प्रतियाँ केवल सत्यापित उद्देश्यों के लिए साझा करें।"
        : "Share copies of Aadhaar, PAN, and banking documents only through verified channels.",
    },
    {
      icon: CreditCard,
      title: hi ? "10. सुरक्षित डिजिटल भुगतान" : "10. Safe Digital Payments",
      desc: hi
        ? "कार्ड लेन-देन सीमा निर्धारित करें और प्रत्येक लेन-देन के लिए SMS/ईमेल अलर्ट सक्रिय रखें।"
        : "Set daily card and UPI limits and keep transaction SMS/email alerts enabled.",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        variant="charcoal"
        eyebrow={hi ? "सुरक्षा केंद्र" : "SECURITY CENTRE"}
        title={
          hi
            ? "आपका धन सुविधा से बढ़कर है। यह पूर्ण सुरक्षा का हकदार है।"
            : "Your money deserves more than convenience. It deserves protection."
        }
        description={
          hi
            ? "डिजिटल धोखाधड़ी से बचाव, सुरक्षित भुगतान आदतों और स्वतंत्र सत्यापन के लिए व्यापक मार्गदर्शन।"
            : "Comprehensive guidance on fraud prevention, safe digital payments, and independent verification."
        }
      />

      {/* Prominent Employee Non-Disclosure Warning */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        <div className="rounded-2xl bg-[#252525] text-white p-6 sm:p-8 border border-[#3A3A3A] space-y-4">
          <div className="flex items-center gap-2.5 text-[#F8BB86] font-bold text-sm uppercase tracking-wider">
            <ShieldCheck className="w-5 h-5" />
            <span>
              {hi
                ? "महत्वपूर्ण सुरक्षा चेतावनी"
                : "Important Security Warning"}
            </span>
          </div>
          <p className="text-base sm:text-lg font-semibold leading-relaxed">
            {hi
              ? "कोई भी बैंक कर्मचारी कभी भी आपसे आपका OTP, एटीएम पिन, UPI पिन, CVV या इंटरनेट बैंकिंग पासवर्ड नहीं माँगेगा।"
              : "A bank employee will never ask for your OTP, ATM PIN, UPI PIN, CVV, or Internet Banking password."}
          </p>
          <p className="text-xs sm:text-sm text-white/75">
            {hi
              ? "किसी भी जानकारी को साझा करने से पहले हमेशा संपर्क नंबर और वेबसाइट लिंक की स्वतंत्र रूप से पुष्टि करें।"
              : "Always independently verify contact numbers and website links before sharing any personal or financial information."}
          </p>
        </div>
      </section>

      {/* 10 Security Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.title}
              className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-2.5"
            >
              <Icon className="w-5 h-5 text-[#DC3741]" />
              <h2 className="text-base font-bold text-[#252525]">{cat.title}</h2>
              <p className="text-xs sm:text-sm text-[#626060] leading-relaxed">{cat.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Placeholder Reporting Guidance */}
      <section id="report" className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE8E6] p-6 sm:p-8 space-y-2">
          <h2 className="text-lg font-bold text-[#252525]">
            {hi
              ? "संदिग्ध गतिविधि की रिपोर्टिंग"
              : "Reporting Suspicious Activity"}
          </h2>
          <p className="text-sm text-[#626060] leading-relaxed">
            {hi
              ? "सहायता संपर्क: 1800-XXX-XXXX | ईमेल: support@aarohanbank.example। भारत में साइबर धोखाधड़ी की रिपोर्ट राष्ट्रीय साइबर हेल्पलाइन 1930 या cybercrime.gov.in पर करें।"
              : "Support contacts: 1800-XXX-XXXX | support@aarohanbank.example. In India, report cyber fraud immediately to the National Cyber Helpline 1930 or cybercrime.gov.in."}
          </p>
        </div>
      </section>
    </div>
  );
}
