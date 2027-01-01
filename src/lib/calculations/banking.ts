export interface EMICalculationResult {
  monthlyEmi: number;
  totalInterest: number;
  totalRepayment: number;
  principal: number;
}

export function calculateEMI(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number
): EMICalculationResult {
  if (principal <= 0 || tenureMonths <= 0) {
    return { monthlyEmi: 0, totalInterest: 0, totalRepayment: 0, principal: 0 };
  }
  if (annualRatePercent <= 0) {
    const monthlyEmi = principal / tenureMonths;
    return {
      monthlyEmi,
      totalInterest: 0,
      totalRepayment: principal,
      principal,
    };
  }
  const monthlyRate = annualRatePercent / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  const monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  const totalRepayment = monthlyEmi * tenureMonths;
  const totalInterest = totalRepayment - principal;

  return {
    monthlyEmi,
    totalInterest,
    totalRepayment,
    principal,
  };
}

export type FDPayoutType = "cumulative" | "quarterly" | "monthly";
export type CompoundingFrequency = 4 | 2 | 1; // quarterly, half-yearly, yearly

export interface FDCalculationResult {
  maturityValue: number;
  interestEarned: number;
  principal: number;
  periodicPayout: number;
}

export function calculateFD(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number,
  payoutType: FDPayoutType,
  compoundingFrequency: CompoundingFrequency = 4
): FDCalculationResult {
  if (principal <= 0 || tenureMonths <= 0) {
    return { maturityValue: 0, interestEarned: 0, principal: 0, periodicPayout: 0 };
  }

  const years = tenureMonths / 12;
  const rate = annualRatePercent / 100;

  if (payoutType === "cumulative") {
    const n = compoundingFrequency;
    const maturityValue = principal * Math.pow(1 + rate / n, n * years);
    const interestEarned = maturityValue - principal;
    return {
      maturityValue,
      interestEarned,
      principal,
      periodicPayout: 0,
    };
  }

  const totalSimpleInterest = principal * rate * years;
  const periodicPayout =
    payoutType === "quarterly"
      ? (principal * rate) / 4
      : (principal * rate) / 12;

  return {
    maturityValue: principal + totalSimpleInterest,
    interestEarned: totalSimpleInterest,
    principal,
    periodicPayout,
  };
}

export interface RDCalculationResult {
  maturityValue: number;
  totalInvestment: number;
  estimatedInterest: number;
}

export function calculateRD(
  monthlyDeposit: number,
  annualRatePercent: number,
  tenureMonths: number
): RDCalculationResult {
  if (monthlyDeposit <= 0 || tenureMonths <= 0) {
    return { maturityValue: 0, totalInvestment: 0, estimatedInterest: 0 };
  }

  const r = annualRatePercent / 100;
  const n = 4;
  let maturityValue = 0;

  for (let m = 1; m <= tenureMonths; m++) {
    const remainingYears = (tenureMonths - m + 1) / 12;
    maturityValue += monthlyDeposit * Math.pow(1 + r / n, n * remainingYears);
  }

  const totalInvestment = monthlyDeposit * tenureMonths;
  const estimatedInterest = Math.max(0, maturityValue - totalInvestment);

  return {
    maturityValue,
    totalInvestment,
    estimatedInterest,
  };
}

export interface AffordabilityResult {
  affordableEmi: number;
  indicativeLoanAmount: number;
}

export function calculateLoanAffordability(
  monthlyIncome: number,
  existingObligations: number,
  annualRatePercent: number,
  tenureYears: number
): AffordabilityResult {
  if (monthlyIncome <= 0 || tenureYears <= 0) {
    return { affordableEmi: 0, indicativeLoanAmount: 0 };
  }

  // Standard 50% FOIR (Fixed Obligation to Income Ratio) minus existing obligations
  const maxTotalObligation = monthlyIncome * 0.5;
  const affordableEmi = Math.max(0, maxTotalObligation - existingObligations);

  if (affordableEmi <= 0) {
    return { affordableEmi: 0, indicativeLoanAmount: 0 };
  }

  const months = tenureYears * 12;
  if (annualRatePercent <= 0) {
    return { affordableEmi, indicativeLoanAmount: affordableEmi * months };
  }

  const r = annualRatePercent / 12 / 100;
  const factor = Math.pow(1 + r, months);
  const indicativeLoanAmount = (affordableEmi * (factor - 1)) / (r * factor);

  return {
    affordableEmi,
    indicativeLoanAmount,
  };
}
