const FINANCE_MODES = ['emi', 'gst', 'discount', 'sip', 'fd', 'split', 'margin'];
const FINANCE_STORAGE_KEY = 'god_calc_finance_v1';

const GST_SLABS = [5, 12, 18, 28];

const financeState = {
  emi:      { principal: 500000, rate: 9.5, tenure: 60, tenureUnit: 'mo' },
  gst:      { amount: 1000, rate: 18, mode: 'exclusive' },
  discount: { price: 2499, offPct: 25, extraPct: 0 },
  sip:      { amount: 10000, rate: 12, years: 10, mode: 'sip' },
  fd:       { principal: 100000, rate: 7.2, years: 5, mode: 'fd' },
  split:    { bill: 2400, tipPct: 10, people: 4 },
  margin:   { cost: 600, sell: 950 }
};

function clampFin(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

(function loadFinanceState() {
  try {
    if (typeof localStorage === 'undefined') return;
    const saved = JSON.parse(localStorage.getItem(FINANCE_STORAGE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return;
    if (saved.emi) {
      if (Number.isFinite(saved.emi.principal)) financeState.emi.principal = clampFin(saved.emi.principal, 1000, 1000000000);
      if (Number.isFinite(saved.emi.rate)) financeState.emi.rate = clampFin(saved.emi.rate, 0, 50);
      if (Number.isFinite(saved.emi.tenure)) financeState.emi.tenure = clampFin(Math.round(saved.emi.tenure), 1, 600);
      if (saved.emi.tenureUnit === 'mo' || saved.emi.tenureUnit === 'yr') financeState.emi.tenureUnit = saved.emi.tenureUnit;
    }
    if (saved.gst) {
      if (Number.isFinite(saved.gst.amount)) financeState.gst.amount = clampFin(saved.gst.amount, 0, 1000000000);
      if (Number.isFinite(saved.gst.rate)) financeState.gst.rate = clampFin(saved.gst.rate, 0, 100);
      if (saved.gst.mode === 'exclusive' || saved.gst.mode === 'inclusive') financeState.gst.mode = saved.gst.mode;
    }
    if (saved.discount) {
      if (Number.isFinite(saved.discount.price)) financeState.discount.price = clampFin(saved.discount.price, 0, 1000000000);
      if (Number.isFinite(saved.discount.offPct)) financeState.discount.offPct = clampFin(saved.discount.offPct, 0, 99);
      if (Number.isFinite(saved.discount.extraPct)) financeState.discount.extraPct = clampFin(saved.discount.extraPct, 0, 99);
    }
    if (saved.sip) {
      if (Number.isFinite(saved.sip.amount)) financeState.sip.amount = clampFin(saved.sip.amount, 100, 100000000);
      if (Number.isFinite(saved.sip.rate)) financeState.sip.rate = clampFin(saved.sip.rate, 0, 50);
      if (Number.isFinite(saved.sip.years)) financeState.sip.years = clampFin(Math.round(saved.sip.years), 1, 50);
      if (saved.sip.mode === 'sip' || saved.sip.mode === 'lumpsum') financeState.sip.mode = saved.sip.mode;
    }
    if (saved.fd) {
      if (Number.isFinite(saved.fd.principal)) financeState.fd.principal = clampFin(saved.fd.principal, 100, 1000000000);
      if (Number.isFinite(saved.fd.rate)) financeState.fd.rate = clampFin(saved.fd.rate, 0, 50);
      if (Number.isFinite(saved.fd.years)) financeState.fd.years = clampFin(saved.fd.years, 0.25, 50);
      if (saved.fd.mode === 'fd' || saved.fd.mode === 'si') financeState.fd.mode = saved.fd.mode;
    }
    if (saved.split) {
      if (Number.isFinite(saved.split.bill)) financeState.split.bill = clampFin(saved.split.bill, 0, 100000000);
      if (Number.isFinite(saved.split.tipPct)) financeState.split.tipPct = clampFin(saved.split.tipPct, 0, 100);
      if (Number.isFinite(saved.split.people)) financeState.split.people = clampFin(Math.round(saved.split.people), 1, 100);
    }
    if (saved.margin) {
      if (Number.isFinite(saved.margin.cost)) financeState.margin.cost = clampFin(saved.margin.cost, 0, 1000000000);
      if (Number.isFinite(saved.margin.sell)) financeState.margin.sell = clampFin(saved.margin.sell, 0, 1000000000);
    }
  } catch (e) {}
})();

function saveFinanceState() {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(FINANCE_STORAGE_KEY, JSON.stringify(financeState));
  } catch (e) {}
}

function formatMoney(val, compact = false) {
  if (!Number.isFinite(val)) return '₹0';
  const sign = val < 0 ? '-' : '';
  const abs = Math.abs(val);
  if (compact && abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
  if (compact && abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)} L`;
  const hasDecimals = abs < 10000 && Math.abs(abs - Math.round(abs)) >= 0.005;
  const formatted = abs.toLocaleString('en-IN', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0
  });
  return `${sign}₹${formatted}`;
}

function calculateEmiStats(st = financeState.emi) {
  const P = clampFin(Number(st.principal) || 0, 0, 1000000000);
  const annualRate = clampFin(Number(st.rate) || 0, 0, 50);
  const rawTenure = clampFin(Number(st.tenure) || 1, 1, 600);
  const months = st.tenureUnit === 'yr' ? Math.round(rawTenure * 12) : Math.round(rawTenure);
  const r = annualRate / 12 / 100;
  let emi = 0;
  if (months > 0) {
    if (r === 0) {
      emi = P / months;
    } else {
      const f = Math.pow(1 + r, months);
      emi = (P * r * f) / (f - 1);
    }
  }
  const totalPayable = emi * months;
  const totalInterest = Math.max(0, totalPayable - P);
  const principalRatio = totalPayable > 0 ? clampFin(P / totalPayable, 0, 1) : 1;
  return {
    principal: P,
    rate: annualRate,
    months,
    tenureUnit: st.tenureUnit,
    emi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
    principalRatio
  };
}

function calculateGstStats(st = financeState.gst) {
  const amount = clampFin(Number(st.amount) || 0, 0, 1000000000);
  const rate = clampFin(Number(st.rate) || 0, 0, 100);
  let baseAmount, gstAmount, totalAmount;
  if (st.mode === 'inclusive') {
    totalAmount = amount;
    baseAmount = amount / (1 + rate / 100);
    gstAmount = totalAmount - baseAmount;
  } else {
    baseAmount = amount;
    gstAmount = amount * (rate / 100);
    totalAmount = baseAmount + gstAmount;
  }
  return {
    mode: st.mode,
    rate,
    baseAmount: Number(baseAmount.toFixed(2)),
    gstAmount: Number(gstAmount.toFixed(2)),
    cgst: Number((gstAmount / 2).toFixed(2)),
    sgst: Number((gstAmount / 2).toFixed(2)),
    totalAmount: Number(totalAmount.toFixed(2))
  };
}

function calculateDiscountStats(st = financeState.discount) {
  const price = clampFin(Number(st.price) || 0, 0, 1000000000);
  const offPct = clampFin(Number(st.offPct) || 0, 0, 99);
  const extraPct = clampFin(Number(st.extraPct) || 0, 0, 99);
  const afterFirst = price * (1 - offPct / 100);
  const finalPrice = afterFirst * (1 - extraPct / 100);
  const savings = Math.max(0, price - finalPrice);
  const effectivePct = price > 0 ? (savings / price) * 100 : 0;
  return {
    originalPrice: Number(price.toFixed(2)),
    offPct,
    extraPct,
    finalPrice: Number(finalPrice.toFixed(2)),
    savings: Number(savings.toFixed(2)),
    effectivePct: Number(effectivePct.toFixed(1))
  };
}

function calculateSipStats(st = financeState.sip) {
  const amount = clampFin(Number(st.amount) || 0, 0, 100000000);
  const annualRate = clampFin(Number(st.rate) || 0, 0, 50);
  const years = clampFin(Number(st.years) || 1, 1, 50);
  const months = Math.round(years * 12);
  let invested, totalValue;
  if (st.mode === 'lumpsum') {
    invested = amount;
    totalValue = amount * Math.pow(1 + annualRate / 100, years);
  } else {
    invested = amount * months;
    const i = annualRate / 12 / 100;
    if (i === 0) {
      totalValue = invested;
    } else {
      totalValue = amount * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
    }
  }
  const returns = Math.max(0, totalValue - invested);
  const investedRatio = totalValue > 0 ? clampFin(invested / totalValue, 0, 1) : 1;
  return {
    mode: st.mode,
    amount,
    rate: annualRate,
    years,
    invested: Math.round(invested),
    returns: Math.round(returns),
    totalValue: Math.round(totalValue),
    investedRatio
  };
}

function calculateFdStats(st = financeState.fd) {
  const P = clampFin(Number(st.principal) || 0, 0, 1000000000);
  const r = clampFin(Number(st.rate) || 0, 0, 50);
  const t = clampFin(Number(st.years) || 1, 0.25, 50);
  let maturity;
  if (st.mode === 'si') {
    maturity = P + (P * r * t) / 100;
  } else {
    // Standard Indian bank FD: quarterly compounding (n = 4).
    maturity = P * Math.pow(1 + (r / 100) / 4, 4 * t);
  }
  const interest = Math.max(0, maturity - P);
  const effectiveYieldPct = P > 0 ? (interest / P) * 100 : 0;
  return {
    mode: st.mode,
    principal: P,
    rate: r,
    years: t,
    interest: Math.round(interest),
    maturity: Math.round(maturity),
    effectiveYieldPct: Number(effectiveYieldPct.toFixed(1))
  };
}

function calculateSplitStats(st = financeState.split) {
  const bill = clampFin(Number(st.bill) || 0, 0, 100000000);
  const tipPct = clampFin(Number(st.tipPct) || 0, 0, 100);
  const people = clampFin(Math.round(Number(st.people) || 1), 1, 100);
  const tipAmount = bill * (tipPct / 100);
  const grandTotal = bill + tipAmount;
  return {
    bill: Number(bill.toFixed(2)),
    tipPct,
    people,
    tipAmount: Number(tipAmount.toFixed(2)),
    grandTotal: Number(grandTotal.toFixed(2)),
    perPerson: Number((grandTotal / people).toFixed(2)),
    tipPerPerson: Number((tipAmount / people).toFixed(2))
  };
}

function calculateMarginStats(st = financeState.margin) {
  const cost = clampFin(Number(st.cost) || 0, 0, 1000000000);
  const sell = clampFin(Number(st.sell) || 0, 0, 1000000000);
  const profit = sell - cost;
  const marginPct = sell > 0 ? (profit / sell) * 100 : 0;
  const markupPct = cost > 0 ? (profit / cost) * 100 : 0;
  return {
    cost: Number(cost.toFixed(2)),
    sell: Number(sell.toFixed(2)),
    profit: Number(profit.toFixed(2)),
    marginPct: Number(marginPct.toFixed(1)),
    markupPct: Number(markupPct.toFixed(1)),
    isLoss: profit < 0
  };
}
