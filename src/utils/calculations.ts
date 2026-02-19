export type CompoundingFrequency = 'Monthly' | 'Quarterly' | 'Annually';
export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export interface InvestmentInput {
  startDate: string;
  monthlyInvestment: number;
  annualInterestRate: number;
  durationYears: number;
  compoundingFrequency: CompoundingFrequency;
}

export interface PeriodicData {
  period: number;
  date: string;
  contribution: number;
  interest: number;
  totalContribution: number;
  totalInterest: number;
  balance: number;
}

export interface InvestmentResult {
  summary: {
    totalValue: number;
    totalContributions: number;
    totalInterest: number;
  };
  breakdown: PeriodicData[];
}

export const CURRENCIES: Record<CurrencyCode, { symbol: string; locale: string }> = {
  USD: { symbol: '$', locale: 'en-US' },
  EUR: { symbol: '€', locale: 'fi-FI' },
  GBP: { symbol: '£', locale: 'en-GB' },
};

export const formatCurrency = (value: number, currency: CurrencyCode) => {
  const { locale } = CURRENCIES[currency];
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(value);
};

export const calculateInvestment = (input: InvestmentInput, locale: string = 'en-US'): InvestmentResult => {
  const { monthlyInvestment, annualInterestRate, durationYears, compoundingFrequency } = input;
  const totalMonths = durationYears * 12;
  
  let compoundingMonths = 1;
  if (compoundingFrequency === 'Quarterly') compoundingMonths = 3;
  if (compoundingFrequency === 'Annually') compoundingMonths = 12;

  const breakdown: PeriodicData[] = [];
  let balance = 0;
  let totalContributions = 0;
  let totalInterest = 0;
  let accruedInterest = 0;
  
  const startDate = new Date(input.startDate);

  for (let month = 1; month <= totalMonths; month++) {
    const contribution = monthlyInvestment;
    balance += contribution;
    totalContributions += contribution;

    // Interest earned this month on current principal (but not yet compounded)
    const monthlyRate = (annualInterestRate / 100) / 12;
    const monthlyInterest = balance * monthlyRate;
    accruedInterest += monthlyInterest;

    let compoundedInterest = 0;
    if (month % compoundingMonths === 0) {
      compoundedInterest = accruedInterest;
      balance += compoundedInterest;
      totalInterest += compoundedInterest;
      accruedInterest = 0;
    }

    const currentDate = new Date(startDate);
    currentDate.setMonth(startDate.getMonth() + month);

    breakdown.push({
      period: month,
      date: currentDate.toLocaleDateString(locale, { year: 'numeric', month: 'short' }),
      contribution,
      interest: compoundedInterest,
      totalContribution: totalContributions,
      totalInterest: totalInterest,
      balance: balance
    });
  }

  return {
    summary: {
      totalValue: balance + accruedInterest,
      totalContributions: totalContributions,
      totalInterest: totalInterest + accruedInterest,
    },
    breakdown
  };
};
