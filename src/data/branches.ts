import type { BranchItem } from "@/types/banking";

export const BRANCHES: BranchItem[] = [
  {
    id: "chandigarh-hq",
    name: {
      en: "Chandigarh Corporate Office — Aarohan Towers",
      hi: "चंडीगढ़ कॉर्पोरेट कार्यालय — आरोहण टावर्स",
    },
    city: { en: "Chandigarh", hi: "चंडीगढ़" },
    state: { en: "Chandigarh", hi: "चंडीगढ़" },
    pincode: "160017",
    ifsc: "AARH0000001",
    address: {
      en: "Aarohan Towers, Sector 17, Chandigarh, UT Chandigarh, India – 160017",
      hi: "आरोहण टावर्स, सेक्टर 17, चंडीगढ़, केंद्र शासित प्रदेश चंडीगढ़, भारत – 160017",
    },
    phone: "+91 172 XXX XXXX",
    hours: {
      en: "Mon–Sat: 9:30 AM – 5:30 PM",
      hi: "सोम–शनि: सुबह 9:30 – शाम 5:30",
    },
    services: {
      en: ["Personal Banking", "Business & MSME Desk", "NRI Services", "Safe Deposit Lockers"],
      hi: ["व्यक्तिगत बैंकिंग", "व्यावसायिक एवं MSME डेस्क", "NRI सेवाएँ", "सेफ डिपॉज़िट लॉकर"],
    },
    isHeadquarters: true,
  },
  {
    id: "jalandhar-model-town",
    name: {
      en: "Jalandhar — Model Town Branch",
      hi: "जालंधर — मॉडल टाउन शाखा",
    },
    city: { en: "Jalandhar", hi: "जालंधर" },
    state: { en: "Punjab", hi: "पंजाब" },
    pincode: "144003",
    ifsc: "AARH0000014",
    address: {
      en: "Plot 42, GTB Nagar / Model Town Road, Jalandhar - 144003, Punjab",
      hi: "प्लॉट 42, जीटीबी नगर / मॉडल टाउन रोड, जालंधर - 144003, पंजाब",
    },
    phone: "1800-XXX-XXXX",
    hours: {
      en: "Mon–Sat: 9:30 AM – 5:30 PM",
      hi: "सोम–शनि: सुबह 9:30 – शाम 5:30",
    },
    services: {
      en: ["Personal Banking", "NRI Banking", "Gold Loans", "ATM"],
      hi: ["व्यक्तिगत बैंकिंग", "NRI बैंकिंग", "स्वर्ण ऋण", "एटीएम"],
    },
  },
  {
    id: "amritsar-mall-road",
    name: {
      en: "Amritsar — Mall Road Branch",
      hi: "अमृतसर — मॉल रोड शाखा",
    },
    city: { en: "Amritsar", hi: "अमृतसर" },
    state: { en: "Punjab", hi: "पंजाब" },
    pincode: "143001",
    ifsc: "AARH0000031",
    address: {
      en: "28, Mall Road, Near Kennedy Avenue, Amritsar - 143001, Punjab",
      hi: "28, मॉल रोड, कैनेडी एवेन्यू के पास, अमृतसर - 143001, पंजाब",
    },
    phone: "1800-XXX-XXXX",
    hours: {
      en: "Mon–Sat: 9:30 AM – 5:30 PM",
      hi: "सोम–शनि: सुबह 9:30 – शाम 5:30",
    },
    services: {
      en: ["Savings & Term Deposits", "Trade & MSME", "Lockers"],
      hi: ["बचत एवं सावधि जमा", "व्यापार एवं MSME", "लॉकर"],
    },
  },
  {
    id: "ludhiana-ferozepur",
    name: {
      en: "Ludhiana — Ferozepur Road Branch",
      hi: "लुधियाना — फ़िरोज़पुर रोड शाखा",
    },
    city: { en: "Ludhiana", hi: "लुधियाना" },
    state: { en: "Punjab", hi: "पंजाब" },
    pincode: "141001",
    ifsc: "AARH0000055",
    address: {
      en: "Ferozepur Road, Near Bharat Nagar Chowk, Ludhiana - 141001, Punjab",
      hi: "फ़िरोज़पुर रोड, भारत नगर चौक के पास, लुधियाना - 141001, पंजाब",
    },
    phone: "1800-XXX-XXXX",
    hours: {
      en: "Mon–Sat: 9:30 AM – 5:30 PM",
      hi: "सोम–शनि: सुबह 9:30 – शाम 5:30",
    },
    services: {
      en: ["MSME & Industrial Finance", "Working Capital", "Business Current Accounts"],
      hi: ["MSME एवं औद्योगिक वित्त", "कार्यशील पूँजी", "व्यावसायिक चालू खाते"],
    },
  },
  {
    id: "delhi-karol-bagh",
    name: {
      en: "New Delhi — Karol Bagh Branch",
      hi: "नई दिल्ली — करोल बाग़ शाखा",
    },
    city: { en: "New Delhi", hi: "नई दिल्ली" },
    state: { en: "Delhi", hi: "दिल्ली" },
    pincode: "110005",
    ifsc: "AARH0000090",
    address: {
      en: "Block-J, Ajmal Khan Road, Karol Bagh, New Delhi - 110005",
      hi: "ब्लॉक-J, अजमल खान रोड, करोल बाग़, नई दिल्ली - 110005",
    },
    phone: "1800-XXX-XXXX",
    hours: {
      en: "Mon–Sat: 9:30 AM – 5:30 PM",
      hi: "सोम–शनि: सुबह 9:30 – शाम 5:30",
    },
    services: {
      en: ["Business Banking", "Personal Banking", "Term Deposits", "Remittances"],
      hi: ["व्यावसायिक बैंकिंग", "व्यक्तिगत बैंकिंग", "सावधि जमा", "प्रेषण सेवाएँ"],
    },
  },
  {
    id: "gurugram-sec14",
    name: {
      en: "Gurugram — Sector 14 Branch",
      hi: "गुरुग्राम — सेक्टर 14 शाखा",
    },
    city: { en: "Gurugram", hi: "गुरुग्राम" },
    state: { en: "Haryana", hi: "हरियाणा" },
    pincode: "122001",
    ifsc: "AARH0000112",
    address: {
      en: "SCO 28, Old Delhi Road, Sector 14, Gurugram - 122001, Haryana",
      hi: "एससीओ 28, ओल्ड दिल्ली रोड, सेक्टर 14, गुरुग्राम - 122001, हरियाणा",
    },
    phone: "1800-XXX-XXXX",
    hours: {
      en: "Mon–Sat: 9:30 AM – 5:30 PM",
      hi: "सोम–शनि: सुबह 9:30 – शाम 5:30",
    },
    services: {
      en: ["Personal Banking", "Housing Loans", "Corporate Current Accounts"],
      hi: ["व्यक्तिगत बैंकिंग", "गृह ऋण", "कॉर्पोरेट चालू खाते"],
    },
  },
  {
    id: "jaipur-mi-road",
    name: {
      en: "Jaipur — MI Road Branch",
      hi: "जयपुर — एम.आई. रोड शाखा",
    },
    city: { en: "Jaipur", hi: "जयपुर" },
    state: { en: "Rajasthan", hi: "राजस्थान" },
    pincode: "302001",
    ifsc: "AARH0000134",
    address: {
      en: "Mirza Ismail Road, Panch Batti, Jaipur - 302001, Rajasthan",
      hi: "मिर्ज़ा इस्माइल रोड, पाँच बत्ती, जयपुर - 302001, राजस्थान",
    },
    phone: "1800-XXX-XXXX",
    hours: {
      en: "Mon–Sat: 9:30 AM – 5:30 PM",
      hi: "सोम–शनि: सुबह 9:30 – शाम 5:30",
    },
    services: {
      en: ["Savings Accounts", "MSME Financing", "Gold Loans", "Fixed Deposits"],
      hi: ["बचत खाते", "MSME वित्तपोषण", "स्वर्ण ऋण", "सावधि जमा"],
    },
  },
];
