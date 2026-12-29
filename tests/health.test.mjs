import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../src/js/health.js', import.meta.url), 'utf8');
const ctx = vm.createContext({
  console,
  Math,
  Number,
  JSON,
  localStorage: { getItem: () => null, setItem: () => {} }
});
vm.runInContext(src, ctx);

test('BMI calculation returns accurate score and Normal category', () => {
  const res = ctx.calculateBmiStats({ heightCm: 172, weightKg: 68, weightUnit: 'kg' });
  assert.equal(res.bmi, 23);
  assert.equal(res.category, 'Normal');
  assert.ok(res.idealMinKg > 54 && res.idealMaxKg < 75);
});

test('BMR and TDEE follow Mifflin-St Jeor equation', () => {
  const male = ctx.calculateBmrStats({ gender: 'male', age: 25, heightCm: 175, weightKg: 70, activityIdx: 2 });
  assert.equal(male.bmr, 1674);
  assert.equal(male.tdee, Math.round(1673.75 * 1.55));
  const female = ctx.calculateBmrStats({ gender: 'female', age: 25, heightCm: 162, weightKg: 58, activityIdx: 0 });
  assert.equal(female.bmr, 1307);
});

test('Hydration and body fat produce realistic values', () => {
  const res = ctx.calculateHydrationAndFatStats({
    gender: 'male', age: 25, heightCm: 175, weightKg: 70, activityIdx: 2, waistCm: 82, neckCm: 38, hipCm: 95
  });
  assert.equal(res.waterL, 2.95);
  assert.equal(res.glasses, 12);
  assert.equal(res.method, 'US Navy');
  assert.ok(res.bodyFat > 10 && res.bodyFat < 25);
  assert.equal(Number((res.fatMassKg + res.leanMassKg).toFixed(1)), 70);
});
