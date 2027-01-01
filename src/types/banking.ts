export type Locale = "en" | "hi";

export interface BilingualText {
  en: string;
  hi: string;
}

export interface ProductItem {
  id: string;
  category: "accounts" | "deposits" | "loans" | "cards" | "digital" | "business" | "nri";
  slug: string;
  href: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  features: {
    en: string[];
    hi: string[];
  };
  eligibility?: {
    en: string[];
    hi: string[];
  };
  documents?: {
    en: string[];
    hi: string[];
  };
  badge?: BilingualText;
  highlight?: boolean;
}

export interface BranchItem {
  id: string;
  name: BilingualText;
  city: BilingualText;
  state: BilingualText;
  pincode: string;
  ifsc: string;
  address: BilingualText;
  phone: string;
  hours: BilingualText;
  services: {
    en: string[];
    hi: string[];
  };
  isHeadquarters?: boolean;
}

export interface InsightArticle {
  id: string;
  slug: string;
  category: "banking" | "personal-finance" | "financial-literacy" | "business-growth";
  categoryLabel: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  content: {
    en: string[];
    hi: string[];
  };
  readTime: BilingualText;
  date: BilingualText;
  image: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface NavSubItem {
  title: BilingualText;
  description: BilingualText;
  href: string;
}

export interface NavMenuCategory {
  id: string;
  label: BilingualText;
  href: string;
  featuredTitle: BilingualText;
  featuredDescription: BilingualText;
  featuredHref: string;
  columns: {
    heading: BilingualText;
    items: NavSubItem[];
  }[];
}

export type RateCategory =
  | "savings"
  | "domestic_fd"
  | "senior_citizen_fd"
  | "nri_fd"
  | "personal_loan"
  | "housing_loan"
  | "gold_loan"
  | "vehicle_loan"
  | "business_loan";

export interface RateEntry {
  id: string;
  category: RateCategory;
  group: "deposits" | "loans" | "charges";
  product: BilingualText;
  minTenure: BilingualText;
  maxTenure: BilingualText;
  interestRate: string;
  seniorRate?: string;
  effectiveDate: BilingualText;
  eligibility: BilingualText;
  conditions: BilingualText;
  verificationStatus: BilingualText;
}

export interface LoanDetail {
  slug: string;
  rateCategory: RateCategory;
  title: BilingualText;
  eyebrow: BilingualText;
  shortDesc: BilingualText;
  intro: BilingualText;
  image: string;
  indicativeRate: string;
  maxTenureLabel: BilingualText;
  benefits: { en: string[]; hi: string[] };
  eligibility: { en: string[]; hi: string[] };
  documents: { en: string[]; hi: string[] };
  charges: {
    label: BilingualText;
    value: BilingualText;
  }[];
  processSteps: {
    title: BilingualText;
    desc: BilingualText;
  }[];
  relatedSlugs: string[];
}
