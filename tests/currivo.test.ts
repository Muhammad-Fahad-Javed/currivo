import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  calculateExchangeWithSpread,
  calculateFreelancerNet,
  calculateHourlyRate,
  calculateInflation,
  calculateCryptoTax,
  calculateMonthlyIncome,
  calculatePercentage,
  calculateShoppingCost,
  calculateTransferCost,
  calculateTravelBudget,
  convertSalaryAcrossPeriods,
  parseNonNegative,
} from "../src/lib/tools/calculations";
import { parsePairSlug, pairSlug } from "../src/lib/currency/pairs";
import { isValidCurrencyCode, searchCurrencies } from "../src/lib/currency/currencies";
import { extractToc, sanitizeHref } from "../src/lib/cms/markdown";
import { buildHreflangAlternates } from "../src/lib/i18n/locales";

describe("Input parsing & validation", () => {
  it("parses valid non-negative decimals and rejects invalid/negative strings", () => {
    assert.deepEqual(parseNonNegative("125.50"), { valid: true, value: 125.5 });
    assert.deepEqual(parseNonNegative("0"), { valid: true, value: 0 });
    assert.equal(parseNonNegative("-5").valid, false);
    assert.equal(parseNonNegative("").valid, false);
    assert.equal(parseNonNegative("abc").valid, false);
  });
});

describe("Financial tool calculations", () => {
  it("computes exchange with spread and inverse rate", () => {
    const res = calculateExchangeWithSpread({ amount: 1000, midRate: 5.8, spreadPct: 2.5 });
    assert.equal(res.midMarketResult, 5800);
    assert.ok(Math.abs(res.effectiveRate - 5.655) < 1e-6);
    assert.ok(Math.abs(res.effectiveResult - 5655) < 1e-6);
    assert.ok(Math.abs(res.spreadCost - 145) < 1e-6);
    assert.ok(Math.abs(res.inverseMidRate - 1 / 5.8) < 1e-6);
  });

  it("handles zero rate safely without NaN/Infinity", () => {
    const res = calculateExchangeWithSpread({ amount: 100, midRate: 0, spreadPct: 2 });
    assert.equal(res.inverseMidRate, 0);
    assert.equal(res.effectiveResult, 0);
  });

  it("computes freelancer net payout and clamps fees safely", () => {
    const res = calculateFreelancerNet({
      gross: 1500,
      platformFeePct: 10,
      fixedFee: 10,
      fxSpreadPct: 1.5,
      rate: 280,
    });
    assert.equal(res.platformFeeAmount, 150);
    assert.equal(res.netSource, 1340);
    assert.equal(res.midMarketPayout, 375200);
    assert.ok(Math.abs(res.estimatedPayout - 369572) < 1e-6);

    const overFee = calculateFreelancerNet({
      gross: 50,
      platformFeePct: 120,
      fixedFee: 100,
      fxSpreadPct: 0,
      rate: 280,
    });
    assert.equal(overFee.netSource, 0);
    assert.equal(overFee.estimatedPayout, 0);
  });

  it("converts salary across hourly, weekly, monthly, and yearly periods", () => {
    const res = convertSalaryAcrossPeriods({
      amount: 5000,
      period: "monthly",
      hoursPerWeek: 40,
      weeksPerYear: 52,
      rate: 5.5,
    });
    assert.equal(res.annualSource, 60000);
    assert.equal(res.annualTarget, 330000);
    assert.equal(res.monthlyTarget, 27500);
  });

  it("computes travel money budget with contingency", () => {
    const res = calculateTravelBudget({
      days: 10,
      dailyBudget: 120,
      contingencyPct: 10,
      rate: 0.92,
    });
    assert.equal(res.baseSource, 1200);
    assert.equal(res.bufferSource, 120);
    assert.equal(res.totalSource, 1320);
    assert.ok(Math.abs(res.totalTarget - 1214.4) < 1e-6);
  });

  it("computes international transfer hidden spread & total cost", () => {
    const res = calculateTransferCost({
      sendAmount: 2000,
      upfrontFee: 25,
      midRate: 0.92,
      quotedRate: 0.895,
    });
    assert.equal(res.netSent, 1975);
    assert.equal(res.midMarketRecipient, 1840);
    assert.ok(Math.abs(res.deliveredRecipient - 1767.625) < 1e-6);
    assert.ok(res.hiddenSpreadPct > 2.7 && res.hiddenSpreadPct < 2.8);
  });

  it("computes percentages and rejects zero baseline in % change mode", () => {
    assert.equal(calculatePercentage({ mode: "of", a: 15, b: 200 }).primary, 30);
    assert.equal(calculatePercentage({ mode: "change", a: 100, b: 125 }).primary, 25);
    assert.equal(calculatePercentage({ mode: "change", a: 0, b: 50 }).valid, false);
    assert.equal(calculatePercentage({ mode: "adjust", a: 200, b: -10 }).primary, 180);
  });

  it("computes shopping landed cost", () => {
    const res = calculateShoppingCost({ price: 100, cardFeePct: 3, dutyPct: 10, rate: 280 });
    assert.equal(res.totalSource, 113);
    assert.equal(res.totalHome, 31640);
  });

  it("computes hourly rate and monthly income", () => {
    const hr = calculateHourlyRate({
      targetNetAnnual: 60000,
      annualExpenses: 6000,
      taxReservePct: 20,
      billableHoursPerWeek: 25,
      workingWeeksPerYear: 48,
      rate: 5,
    });
    assert.equal(hr.annualBillableHours, 1200);
    assert.equal(hr.grossNeeded, 82500);
    assert.equal(hr.hourlySource, 68.75);

    const mi = calculateMonthlyIncome({
      amount: 60000,
      basis: "annual",
      hoursPerWeek: 40,
      daysPerWeek: 5,
      deductionPct: 10,
      rate: 280,
    });
    assert.equal(mi.monthlyGrossSource, 5000);
    assert.equal(mi.monthlyNetSource, 4500);
    assert.equal(mi.monthlyNetTarget, 1260000);
  });

  it("computes compound inflation schedule", () => {
    const inf = calculateInflation({ amount: 10000, annualRatePct: 5, years: 10 });
    assert.ok(Math.abs(inf.futureCost - 16288.94626777442) < 1e-4);
    assert.equal(inf.schedule.length, 10);
    assert.ok(inf.cumulativeLossPct > 38 && inf.cumulativeLossPct < 39);
  });

  it("computes jurisdiction-specific crypto capital gains and losses", () => {
    // US long-term (> 365 days)
    const usLong = calculateCryptoTax({
      jurisdiction: "US",
      purchasePricePerUnit: 60000,
      salePricePerUnit: 75000,
      quantity: 1,
      purchaseFee: 50,
      saleFee: 50,
      acquisitionDate: "2024-01-15",
      disposalDate: "2025-06-20",
      marginalRatePct: 22,
      longTermRatePct: 15,
    });
    assert.equal(usLong.isLongTerm, true);
    assert.equal(usLong.totalCostBasis, 60050);
    assert.equal(usLong.netProceeds, 74950);
    assert.equal(usLong.capitalGainOrLoss, 14900);
    assert.equal(usLong.effectiveTaxRatePct, 15);
    assert.equal(usLong.estimatedTax, 2235);

    // UK £3,000 Annual Exempt Amount
    const uk = calculateCryptoTax({
      jurisdiction: "UK",
      purchasePricePerUnit: 10000,
      salePricePerUnit: 18000,
      quantity: 1,
      purchaseFee: 0,
      saleFee: 0,
      acquisitionDate: "2024-06-01",
      disposalDate: "2025-07-01",
      marginalRatePct: 18,
    });
    assert.equal(uk.exemptionOrDiscountApplied, 3000);
    assert.equal(uk.taxableGain, 5000);
    assert.equal(uk.estimatedTax, 900);

    // Germany > 365 days tax-free
    const deLong = calculateCryptoTax({
      jurisdiction: "DE",
      purchasePricePerUnit: 20000,
      salePricePerUnit: 40000,
      quantity: 1,
      purchaseFee: 0,
      saleFee: 0,
      acquisitionDate: "2023-01-01",
      disposalDate: "2024-06-01",
      marginalRatePct: 28,
    });
    assert.equal(deLong.taxableGain, 0);
    assert.equal(deLong.estimatedTax, 0);

    // Capital loss yields zero tax
    const loss = calculateCryptoTax({
      jurisdiction: "US",
      purchasePricePerUnit: 50000,
      salePricePerUnit: 40000,
      quantity: 1,
      purchaseFee: 50,
      saleFee: 50,
      acquisitionDate: "2025-01-01",
      disposalDate: "2025-03-01",
      marginalRatePct: 22,
    });
    assert.equal(loss.capitalGainOrLoss, -10100);
    assert.equal(loss.estimatedTax, 0);
  });
});

describe("Currency, markdown XSS safety, and SEO helpers", () => {
  it("supports BRL, PKR, USD and parses pair slugs safely", () => {
    assert.equal(isValidCurrencyCode("BRL"), true);
    assert.equal(isValidCurrencyCode("PKR"), true);
    assert.equal(pairSlug("USD", "BRL"), "usd-to-brl");
    assert.equal(parsePairSlug("usd-to-brl")?.quote, "BRL");
    assert.equal(parsePairSlug("usd-to-usd"), null);
    assert.equal(parsePairSlug("invalid"), null);
    assert.ok(searchCurrencies("Brazil").some((c) => c.code === "BRL"));
  });

  it("blocks javascript: URLs and extracts TOC headings", () => {
    assert.equal(sanitizeHref("javascript:alert(1)"), null);
    assert.equal(sanitizeHref("//evil.example"), null);
    assert.equal(sanitizeHref("/tools/currency-converter"), "/tools/currency-converter");
    assert.equal(sanitizeHref("https://currivo-tau.vercel.app"), "https://currivo-tau.vercel.app/");
    const toc = extractToc("## First Section\nText\n### Sub Item");
    assert.equal(toc.length, 2);
    assert.equal(toc[0].id, "first-section");
  });

  it("generates hreflang alternates only for enabled locales", () => {
    const langs = buildHreflangAlternates("/convert/usd-to-brl", "https://currivo-tau.vercel.app");
    assert.equal(langs["en"], "https://currivo-tau.vercel.app/convert/usd-to-brl");
    assert.equal(langs["x-default"], "https://currivo-tau.vercel.app/convert/usd-to-brl");
    assert.equal(langs["pt-BR"], undefined);
  });
});
