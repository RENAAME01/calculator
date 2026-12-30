import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../src/js/finance.js', import.meta.url), 'utf8');
const ctx = vm.createContext({
  console,
  Math,
  Number,
  JSON,
  localStorage: { getItem: () => null, setItem: () => {} }
});
vm.runInContext(src, ctx);

test('Loan / EMI calculation computes accurate monthly EMI and totals', () => {
  const res = ctx.calculateEmiStats({ principal: 500000, rate: 12, tenure: 12, tenureUnit: 'mo' });
  assert.equal(res.emi, 44424);
  assert.equal(res.totalPayable, 533093);
  assert.equal(res.totalInterest, 33093);
  const zero = ctx.calculateEmiStats({ principal: 120000, rate: 0, tenure: 12, tenureUnit: 'mo' });
  assert.equal(zero.emi, 10000);
  assert.equal(zero.totalInterest, 0);
});

test('GST calculation handles exclusive and inclusive Indian slabs', () => {
  const ex = ctx.calculateGstStats({ amount: 1000, rate: 18, mode: 'exclusive' });
  assert.equal(ex.gstAmount, 180);
  assert.equal(ex.cgst, 90);
  assert.equal(ex.totalAmount, 1180);

  const inc = ctx.calculateGstStats({ amount: 1180, rate: 18, mode: 'inclusive' });
  assert.equal(inc.baseAmount, 1000);
  assert.equal(inc.gstAmount, 180);
});

test('Discount calculation handles single and stacked extra discounts', () => {
  const res = ctx.calculateDiscountStats({ price: 2000, offPct: 25, extraPct: 10 });
  assert.equal(res.finalPrice, 1350);
  assert.equal(res.savings, 650);
  assert.equal(res.effectivePct, 32.5);
});

test('SIP and Lump Sum calculations compute compound growth', () => {
  const sip = ctx.calculateSipStats({ amount: 10000, rate: 12, years: 10, mode: 'sip' });
  assert.equal(sip.invested, 1200000);
  assert.ok(sip.totalValue > 2300000 && sip.totalValue < 2350000);

  const ls = ctx.calculateSipStats({ amount: 100000, rate: 10, years: 2, mode: 'lumpsum' });
  assert.equal(ls.totalValue, 121000);
  assert.equal(ls.returns, 21000);
});

test('Simple Interest and Quarterly FD compute accurate maturity', () => {
  const si = ctx.calculateFdStats({ principal: 100000, rate: 8, years: 5, mode: 'si' });
  assert.equal(si.interest, 40000);
  assert.equal(si.maturity, 140000);

  const fd = ctx.calculateFdStats({ principal: 100000, rate: 8, years: 5, mode: 'fd' });
  assert.equal(fd.maturity, 148595);
});

test('Bill splitter and Profit Margin compute accurate ratios', () => {
  const split = ctx.calculateSplitStats({ bill: 2000, tipPct: 10, people: 4 });
  assert.equal(split.grandTotal, 2200);
  assert.equal(split.perPerson, 550);
  assert.equal(split.tipPerPerson, 50);

  const m = ctx.calculateMarginStats({ cost: 600, sell: 800 });
  assert.equal(m.profit, 200);
  assert.equal(m.marginPct, 25);
  assert.equal(m.markupPct, 33.3);
});
