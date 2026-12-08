/**
 * Pure, deterministic financial calculation functions shared across
 * Currivo Exchange calculators and automated tests.
 */

export function parseNonNegative(raw: string): { valid: boolean; value: number } {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: false, value: 0 };
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0) return { valid: false, value: 0 };
  return { valid: true, value: num };
}

export function calculateExchangeWithSpread(params: {
  amount: number;
  midRate: number;
  spreadPct: number;
}) {
  const amount = Math.max(0, params.amount);
  const midRate = Math.max(0, params.midRate);
  const spreadPct = Math.min(Math.max(0, params.spreadPct), 99.9);
  const effectiveRate = midRate * (1 - spreadPct / 100);
  const midMarketResult = amount * midRate;
  const effectiveResult = amount * effectiveRate;
  const spreadCost = midMarketResult - effectiveResult;
  return {
    effectiveRate,
    inverseMidRate: midRate > 0 ? 1 / midRate : 0,
    midMarketResult,
    effectiveResult,
    spreadCost,
  };
}

export function calculateFreelancerNet(params: {
  gross: number;
  platformFeePct: number;
  fixedFee: number;
  fxSpreadPct: number;
  rate: number;
}) {
  const gross = Math.max(0, params.gross);
  const platformFeePct = Math.min(Math.max(0, params.platformFeePct), 100);
  const fixedFee = Math.max(0, params.fixedFee);
  const fxSpreadPct = Math.min(Math.max(0, params.fxSpreadPct), 99.9);
  const rate = Math.max(0, params.rate);

  const platformFeeAmount = gross * (platformFeePct / 100);
  const netSource = Math.max(gross - platformFeeAmount - fixedFee, 0);
  const effectiveRate = rate * (1 - fxSpreadPct / 100);
  const midMarketPayout = netSource * rate;
  const estimatedPayout = netSource * effectiveRate;
  const fxCost = midMarketPayout - estimatedPayout;

  return {
    platformFeeAmount,
    netSource,
    effectiveRate,
    midMarketPayout,
    estimatedPayout,
    fxCost,
  };
}

export type PayPeriod = "hourly" | "weekly" | "monthly" | "yearly";

export function convertSalaryAcrossPeriods(params: {
  amount: number;
  period: PayPeriod;
  hoursPerWeek: number;
  weeksPerYear: number;
  rate: number;
}) {
  const amount = Math.max(0, params.amount);
  const hoursPerWeek = Math.max(1, params.hoursPerWeek);
  const weeksPerYear = Math.max(1, Math.min(52, params.weeksPerYear));
  const rate = Math.max(0, params.rate);

  let annualSource = 0;
  switch (params.period) {
    case "hourly":
      annualSource = amount * hoursPerWeek * weeksPerYear;
      break;
    case "weekly":
      annualSource = amount * weeksPerYear;
      break;
    case "monthly":
      annualSource = amount * 12;
      break;
    case "yearly":
      annualSource = amount;
      break;
  }

  const annualTarget = annualSource * rate;
  return {
    annualSource,
    hourlyTarget: annualTarget / (hoursPerWeek * weeksPerYear),
    weeklyTarget: annualTarget / weeksPerYear,
    monthlyTarget: annualTarget / 12,
    annualTarget,
  };
}

export function calculateTravelBudget(params: {
  days: number;
  dailyBudget: number;
  contingencyPct: number;
  rate: number;
}) {
  const days = Math.max(0, params.days);
  const dailyBudget = Math.max(0, params.dailyBudget);
  const contingencyPct = Math.max(0, params.contingencyPct);
  const rate = Math.max(0, params.rate);

  const baseSource = days * dailyBudget;
  const bufferSource = baseSource * (contingencyPct / 100);
  const totalSource = baseSource + bufferSource;
  const totalTarget = totalSource * rate;
  const dailyTarget = dailyBudget * rate;

  return {
    baseSource,
    bufferSource,
    totalSource,
    totalTarget,
    dailyTarget,
  };
}

export function calculateTransferCost(params: {
  sendAmount: number;
  upfrontFee: number;
  midRate: number;
  quotedRate: number;
}) {
  const sendAmount = Math.max(0, params.sendAmount);
  const upfrontFee = Math.max(0, params.upfrontFee);
  const midRate = Math.max(0, params.midRate);
  const quotedRate = Math.max(0, params.quotedRate);

  const netSent = Math.max(sendAmount - upfrontFee, 0);
  const midMarketRecipient = sendAmount * midRate;
  const deliveredRecipient = netSent * quotedRate;
  const hiddenSpreadPct =
    midRate > 0 ? Math.max(((midRate - quotedRate) / midRate) * 100, 0) : 0;
  const totalLossRecipient = Math.max(midMarketRecipient - deliveredRecipient, 0);
  const totalCostPct =
    midMarketRecipient > 0 ? (totalLossRecipient / midMarketRecipient) * 100 : 0;

  return {
    netSent,
    midMarketRecipient,
    deliveredRecipient,
    hiddenSpreadPct,
    totalLossRecipient,
    totalCostPct,
  };
}

export function calculatePercentage(params: {
  mode: "of" | "change" | "adjust";
  a: number;
  b: number;
}) {
  const { mode, a, b } = params;
  if (mode === "of") {
    return { primary: (a / 100) * b, valid: true };
  }
  if (mode === "change") {
    if (a === 0) return { primary: 0, valid: false, error: "Baseline value cannot be zero." };
    return { primary: ((b - a) / Math.abs(a)) * 100, valid: true };
  }
  // mode === "adjust": apply +b% or -b% to a
  return { primary: a * (1 + b / 100), valid: true };
}

export function calculateShoppingCost(params: {
  price: number;
  cardFeePct: number;
  dutyPct: number;
  rate: number;
}) {
  const price = Math.max(0, params.price);
  const cardFeePct = Math.max(0, params.cardFeePct);
  const dutyPct = Math.max(0, params.dutyPct);
  const rate = Math.max(0, params.rate);

  const cardFeeSource = price * (cardFeePct / 100);
  const dutySource = price * (dutyPct / 100);
  const totalSource = price + cardFeeSource + dutySource;
  const totalHome = totalSource * rate;

  return {
    cardFeeSource,
    dutySource,
    totalSource,
    totalHome,
  };
}

export function calculateHourlyRate(params: {
  targetNetAnnual: number;
  annualExpenses: number;
  taxReservePct: number;
  billableHoursPerWeek: number;
  workingWeeksPerYear: number;
  rate: number;
}) {
  const targetNetAnnual = Math.max(0, params.targetNetAnnual);
  const annualExpenses = Math.max(0, params.annualExpenses);
  const taxReservePct = Math.min(Math.max(0, params.taxReservePct), 85);
  const billableHoursPerWeek = Math.max(1, params.billableHoursPerWeek);
  const workingWeeksPerYear = Math.max(1, Math.min(52, params.workingWeeksPerYear));
  const rate = Math.max(0, params.rate);

  const grossNeeded = (targetNetAnnual + annualExpenses) / (1 - taxReservePct / 100);
  const annualBillableHours = billableHoursPerWeek * workingWeeksPerYear;
  const hourlySource = grossNeeded / annualBillableHours;
  const dayRateSource = hourlySource * 8;

  return {
    grossNeeded,
    annualBillableHours,
    hourlySource,
    dayRateSource,
    hourlyTarget: hourlySource * rate,
    grossTarget: grossNeeded * rate,
  };
}

export function calculateMonthlyIncome(params: {
  amount: number;
  basis: "hourly" | "daily" | "weekly" | "annual";
  hoursPerWeek: number;
  daysPerWeek: number;
  deductionPct: number;
  rate: number;
}) {
  const amount = Math.max(0, params.amount);
  const hoursPerWeek = Math.max(1, params.hoursPerWeek);
  const daysPerWeek = Math.max(1, Math.min(7, params.daysPerWeek));
  const deductionPct = Math.min(Math.max(0, params.deductionPct), 95);
  const rate = Math.max(0, params.rate);

  let annualGrossSource = 0;
  switch (params.basis) {
    case "hourly":
      annualGrossSource = amount * hoursPerWeek * 52;
      break;
    case "daily":
      annualGrossSource = amount * daysPerWeek * 52;
      break;
    case "weekly":
      annualGrossSource = amount * 52;
      break;
    case "annual":
      annualGrossSource = amount;
      break;
  }

  const monthlyGrossSource = annualGrossSource / 12;
  const monthlyNetSource = monthlyGrossSource * (1 - deductionPct / 100);
  const annualNetSource = annualGrossSource * (1 - deductionPct / 100);

  return {
    monthlyGrossSource,
    monthlyNetSource,
    annualGrossSource,
    annualNetSource,
    monthlyNetTarget: monthlyNetSource * rate,
    annualNetTarget: annualNetSource * rate,
  };
}

export function calculateInflation(params: {
  amount: number;
  annualRatePct: number;
  years: number;
}) {
  const amount = Math.max(0, params.amount);
  const annualRatePct = Math.max(0, Math.min(params.annualRatePct, 200));
  const years = Math.max(1, Math.min(Math.round(params.years), 50));
  const r = annualRatePct / 100;

  const factor = Math.pow(1 + r, years);
  const futureCost = amount * factor;
  const purchasingPowerToday = factor > 0 ? amount / factor : amount;
  const cumulativeLossPct = amount > 0 ? ((amount - purchasingPowerToday) / amount) * 100 : 0;

  const schedule: { year: number; futureCost: number; purchasingPower: number }[] = [];
  for (let y = 1; y <= years; y++) {
    const f = Math.pow(1 + r, y);
    schedule.push({
      year: y,
      futureCost: amount * f,
      purchasingPower: amount / f,
    });
  }

  return {
    futureCost,
    purchasingPowerToday,
    cumulativeLossPct,
    schedule,
  };
}

export type CryptoTaxJurisdictionId = "US" | "UK" | "CA" | "AU" | "DE";

export interface CryptoTaxJurisdictionInfo {
  id: CryptoTaxJurisdictionId;
  name: string;
  authority: string;
  taxYear: string;
  currency: string;
  symbol: string;
  summary: string;
  defaultShortRatePct: number;
  defaultLongRatePct: number;
}

export const CRYPTO_JURISDICTIONS: Record<CryptoTaxJurisdictionId, CryptoTaxJurisdictionInfo> = {
  US: {
    id: "US",
    name: "United States",
    authority: "IRS (Federal)",
    taxYear: "2025 / 2026",
    currency: "USD",
    symbol: "$",
    summary:
      "Held > 365 days: Long-term federal CGT bracket (0%, 15%, or 20%). Held ≤ 365 days: Short-term ordinary federal bracket (10%–37%). Excludes state taxes and NIIT.",
    defaultShortRatePct: 22,
    defaultLongRatePct: 15,
  },
  UK: {
    id: "UK",
    name: "United Kingdom",
    authority: "HMRC",
    taxYear: "2025 / 26",
    currency: "GBP",
    symbol: "£",
    summary:
      "£3,000 Annual Exempt Amount for individuals (assuming no other gains used). Gains above £3,000 are taxed at 18% (Basic) or 24% (Higher/Additional).",
    defaultShortRatePct: 18,
    defaultLongRatePct: 18,
  },
  CA: {
    id: "CA",
    name: "Canada",
    authority: "CRA",
    taxYear: "2025 / 2026",
    currency: "CAD",
    symbol: "CA$",
    summary:
      "50% capital gains inclusion rate for individuals (up to CA$250,000 annual gains). Half of the net gain is taxed at your combined federal + provincial marginal rate.",
    defaultShortRatePct: 30,
    defaultLongRatePct: 30,
  },
  AU: {
    id: "AU",
    name: "Australia",
    authority: "ATO",
    taxYear: "2025–26",
    currency: "AUD",
    symbol: "A$",
    summary:
      "Held ≥ 365 days: 50% CGT discount for resident individuals. Held < 365 days: 100% of net capital gain taxed at your marginal income tax rate.",
    defaultShortRatePct: 32,
    defaultLongRatePct: 32,
  },
  DE: {
    id: "DE",
    name: "Germany",
    authority: "§ 23 EStG",
    taxYear: "2025 / 2026",
    currency: "EUR",
    symbol: "€",
    summary:
      "Held > 365 days: 0% tax-exempt for private individuals. Held ≤ 365 days: Taxed at personal income rate if total private sale gains exceed the €1,000 Freigrenze.",
    defaultShortRatePct: 28,
    defaultLongRatePct: 0,
  },
};

export interface CryptoTaxResult {
  jurisdiction: CryptoTaxJurisdictionInfo;
  holdingDays: number;
  isLongTerm: boolean;
  totalCostBasis: number;
  grossProceeds: number;
  netProceeds: number;
  capitalGainOrLoss: number;
  exemptionOrDiscountApplied: number;
  taxableGain: number;
  effectiveTaxRatePct: number;
  estimatedTax: number;
  netAfterTaxProceeds: number;
  ruleApplied: string;
}

export function calculateCryptoTax(params: {
  jurisdiction: CryptoTaxJurisdictionId;
  purchasePricePerUnit: number;
  salePricePerUnit: number;
  quantity: number;
  purchaseFee: number;
  saleFee: number;
  acquisitionDate: string;
  disposalDate: string;
  marginalRatePct: number;
  longTermRatePct?: number;
}): CryptoTaxResult {
  const info = CRYPTO_JURISDICTIONS[params.jurisdiction];
  const qty = Math.max(0, params.quantity);
  const buyPrice = Math.max(0, params.purchasePricePerUnit);
  const sellPrice = Math.max(0, params.salePricePerUnit);
  const buyFee = Math.max(0, params.purchaseFee);
  const sellFee = Math.max(0, params.saleFee);

  const acqMs = Date.parse(params.acquisitionDate);
  const dispMs = Date.parse(params.disposalDate);
  const holdingDays =
    Number.isFinite(acqMs) && Number.isFinite(dispMs) && dispMs >= acqMs
      ? Math.floor((dispMs - acqMs) / (1000 * 60 * 60 * 24))
      : 0;

  const isLongTerm = params.jurisdiction === "AU" ? holdingDays >= 365 : holdingDays > 365;

  const totalCostBasis = buyPrice * qty + buyFee;
  const grossProceeds = sellPrice * qty;
  const netProceeds = Math.max(0, grossProceeds - sellFee);
  const capitalGainOrLoss = netProceeds - totalCostBasis;

  let exemptionOrDiscountApplied = 0;
  let taxableGain = 0;
  let effectiveTaxRatePct = Math.max(0, Math.min(params.marginalRatePct, 60));
  let ruleApplied = "";

  if (capitalGainOrLoss <= 0) {
    taxableGain = 0;
    effectiveTaxRatePct = 0;
    ruleApplied = "Capital loss or break-even — no capital gains tax triggered on this disposal.";
  } else {
    switch (params.jurisdiction) {
      case "US": {
        taxableGain = capitalGainOrLoss;
        effectiveTaxRatePct = isLongTerm
          ? Math.max(0, Math.min(params.longTermRatePct ?? info.defaultLongRatePct, 20))
          : Math.max(0, Math.min(params.marginalRatePct, 37));
        ruleApplied = isLongTerm
          ? `Long-term federal rate (${effectiveTaxRatePct}%) — held ${holdingDays} days (> 365 days).`
          : `Short-term ordinary federal rate (${effectiveTaxRatePct}%) — held ${holdingDays} days (≤ 365 days).`;
        break;
      }
      case "UK": {
        const allowance = 3000;
        exemptionOrDiscountApplied = Math.min(capitalGainOrLoss, allowance);
        taxableGain = Math.max(0, capitalGainOrLoss - allowance);
        effectiveTaxRatePct = Math.max(0, Math.min(params.marginalRatePct, 24));
        ruleApplied = `HMRC £3,000 annual exempt amount applied; remaining gain taxed at ${effectiveTaxRatePct}%.`;
        break;
      }
      case "CA": {
        exemptionOrDiscountApplied = capitalGainOrLoss * 0.5;
        taxableGain = capitalGainOrLoss * 0.5;
        ruleApplied = `CRA 50% capital gains inclusion rate applied; taxable half taxed at ${effectiveTaxRatePct}%.`;
        break;
      }
      case "AU": {
        if (isLongTerm) {
          exemptionOrDiscountApplied = capitalGainOrLoss * 0.5;
          taxableGain = capitalGainOrLoss * 0.5;
          ruleApplied = `ATO 50% CGT discount applied (held ${holdingDays} days ≥ 365 days); discounted gain taxed at ${effectiveTaxRatePct}%.`;
        } else {
          taxableGain = capitalGainOrLoss;
          ruleApplied = `No CGT discount (held ${holdingDays} days < 365 days); 100% of gain taxed at ${effectiveTaxRatePct}%.`;
        }
        break;
      }
      case "DE": {
        if (isLongTerm) {
          exemptionOrDiscountApplied = capitalGainOrLoss;
          taxableGain = 0;
          effectiveTaxRatePct = 0;
          ruleApplied = `§ 23 EStG exemption — held ${holdingDays} days (> 365 days): 0% tax for private individuals.`;
        } else if (capitalGainOrLoss <= 1000) {
          exemptionOrDiscountApplied = capitalGainOrLoss;
          taxableGain = 0;
          effectiveTaxRatePct = 0;
          ruleApplied = `Gain ≤ €1,000 Freigrenze (held ${holdingDays} days): 0% tax assuming no other private sale gains.`;
        } else {
          taxableGain = capitalGainOrLoss;
          ruleApplied = `Short-term gain > €1,000 Freigrenze (held ${holdingDays} days): full gain taxed at ${effectiveTaxRatePct}%.`;
        }
        break;
      }
    }
  }

  const estimatedTax = taxableGain * (effectiveTaxRatePct / 100);
  const netAfterTaxProceeds = netProceeds - estimatedTax;

  return {
    jurisdiction: info,
    holdingDays,
    isLongTerm,
    totalCostBasis,
    grossProceeds,
    netProceeds,
    capitalGainOrLoss,
    exemptionOrDiscountApplied,
    taxableGain,
    effectiveTaxRatePct,
    estimatedTax,
    netAfterTaxProceeds,
    ruleApplied,
  };
}
