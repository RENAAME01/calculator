const HEALTH_MODES = ['bmi', 'bmr', 'hydration'];
const HEALTH_STORAGE_KEY = 'god_calc_health_v1';

const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Sedentary', factor: 1.2,   waterBonus: 0.0 },
  { id: 'light',     label: 'Light',     factor: 1.375, waterBonus: 0.3 },
  { id: 'moderate',  label: 'Moderate',  factor: 1.55,  waterBonus: 0.5 },
  { id: 'active',    label: 'Active',    factor: 1.725, waterBonus: 0.8 },
  { id: 'extra',     label: 'Very High', factor: 1.9,   waterBonus: 1.1 }
];

const healthState = {
  gender: 'male',       // 'male' | 'female'
  age: 25,
  heightCm: 172,
  weightKg: 68,
  heightUnit: 'cm',     // 'cm' | 'ft'
  weightUnit: 'kg',     // 'kg' | 'lb'
  activityIdx: 2,       // default Moderate (1.55)
  waistCm: 82,
  neckCm: 38,
  hipCm: 96
};

(function loadHealthState() {
  try {
    if (typeof localStorage === 'undefined') return;
    const saved = JSON.parse(localStorage.getItem(HEALTH_STORAGE_KEY) || 'null');
    if (!saved) return;
    if (saved.gender === 'male' || saved.gender === 'female') healthState.gender = saved.gender;
    if (Number.isFinite(saved.age)) healthState.age = clamp(Math.round(saved.age), 10, 110);
    if (Number.isFinite(saved.heightCm)) healthState.heightCm = clamp(saved.heightCm, 100, 240);
    if (Number.isFinite(saved.weightKg)) healthState.weightKg = clamp(saved.weightKg, 25, 250);
    if (saved.heightUnit === 'cm' || saved.heightUnit === 'ft') healthState.heightUnit = saved.heightUnit;
    if (saved.weightUnit === 'kg' || saved.weightUnit === 'lb') healthState.weightUnit = saved.weightUnit;
    if (Number.isInteger(saved.activityIdx)) healthState.activityIdx = clamp(saved.activityIdx, 0, ACTIVITY_LEVELS.length - 1);
    if (Number.isFinite(saved.waistCm)) healthState.waistCm = clamp(saved.waistCm, 45, 180);
    if (Number.isFinite(saved.neckCm)) healthState.neckCm = clamp(saved.neckCm, 25, 70);
    if (Number.isFinite(saved.hipCm)) healthState.hipCm = clamp(saved.hipCm, 60, 180);
  } catch (e) {}
})();

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function saveHealthState() {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(HEALTH_STORAGE_KEY, JSON.stringify(healthState));
  } catch (e) {}
}

function cmToFtIn(cm) {
  const totalIn = cm / 2.54;
  let ft = Math.floor(totalIn / 12);
  let inch = Math.round(totalIn - ft * 12);
  if (inch === 12) { ft += 1; inch = 0; }
  return { ft, inch };
}

function ftInToCm(ft, inch) {
  return (ft * 12 + inch) * 2.54;
}

function kgToLb(kg) {
  return kg * 2.2046226218;
}

function lbToKg(lb) {
  return lb / 2.2046226218;
}

function formatHeightDisplay(st = healthState) {
  if (st.heightUnit === 'ft') {
    const { ft, inch } = cmToFtIn(st.heightCm);
    return `${ft}'${inch}"`;
  }
  return `${Math.round(st.heightCm)} cm`;
}

function formatWeightDisplay(st = healthState) {
  if (st.weightUnit === 'lb') {
    return `${kgToLb(st.weightKg).toFixed(1)} lb`;
  }
  return `${Number(st.weightKg.toFixed(1))} kg`;
}

function getBmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#38bdf8' };
  if (bmi < 25)   return { label: 'Normal',      color: '#4ade80' };
  if (bmi < 30)   return { label: 'Overweight',  color: '#fbbf24' };
  return           { label: 'Obese',       color: '#fb7185' };
}

function calculateBmiStats(st = healthState) {
  const hM = clamp(st.heightCm, 100, 240) / 100;
  const wKg = clamp(st.weightKg, 25, 250);
  const bmi = wKg / (hM * hM);
  const cat = getBmiCategory(bmi);
  const minKg = 18.5 * hM * hM;
  const maxKg = 24.9 * hM * hM;
  const rangeText = st.weightUnit === 'lb'
    ? `${kgToLb(minKg).toFixed(0)}–${kgToLb(maxKg).toFixed(0)} lb`
    : `${minKg.toFixed(1)}–${maxKg.toFixed(1)} kg`;
  return {
    bmi: Number(bmi.toFixed(1)),
    category: cat.label,
    color: cat.color,
    idealMinKg: Number(minKg.toFixed(1)),
    idealMaxKg: Number(maxKg.toFixed(1)),
    idealRangeText: rangeText,
    gaugeRatio: clamp((bmi - 15) / 25, 0, 1)
  };
}

function calculateBmrStats(st = healthState) {
  const wKg = clamp(st.weightKg, 25, 250);
  const hCm = clamp(st.heightCm, 100, 240);
  const age = clamp(st.age, 10, 110);
  // Mifflin-St Jeor equation.
  const bmr = 10 * wKg + 6.25 * hCm - 5 * age + (st.gender === 'male' ? 5 : -161);
  const act = ACTIVITY_LEVELS[clamp(st.activityIdx, 0, ACTIVITY_LEVELS.length - 1)];
  const tdee = bmr * act.factor;
  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    cut: Math.round(Math.max(1200, tdee - 500)),
    bulk: Math.round(tdee + 300),
    activity: act
  };
}

function getBodyFatCategory(pct, gender) {
  if (gender === 'female') {
    if (pct < 21) return { label: 'Athlete', color: '#38bdf8' };
    if (pct < 25) return { label: 'Fitness', color: '#4ade80' };
    if (pct < 32) return { label: 'Average', color: '#fbbf24' };
    return         { label: 'High',    color: '#fb7185' };
  }
  if (pct < 14) return { label: 'Athlete', color: '#38bdf8' };
  if (pct < 18) return { label: 'Fitness', color: '#4ade80' };
  if (pct < 25) return { label: 'Average', color: '#fbbf24' };
  return         { label: 'High',    color: '#fb7185' };
}

function calculateHydrationAndFatStats(st = healthState) {
  const wKg = clamp(st.weightKg, 25, 250);
  const hCm = clamp(st.heightCm, 100, 240);
  const age = clamp(st.age, 10, 110);
  const act = ACTIVITY_LEVELS[clamp(st.activityIdx, 0, ACTIVITY_LEVELS.length - 1)];

  const waterL = Number((wKg * 0.035 + act.waterBonus).toFixed(2));
  const glasses = Math.round(waterL / 0.25);

  let bodyFat = null;
  let method = 'US Navy';
  try {
    if (st.gender === 'male' && st.waistCm > st.neckCm + 2) {
      bodyFat = 495 / (1.0324 - 0.19077 * Math.log10(st.waistCm - st.neckCm) + 0.15456 * Math.log10(hCm)) - 450;
    } else if (st.gender === 'female' && st.waistCm + st.hipCm > st.neckCm + 2) {
      bodyFat = 495 / (1.29579 - 0.35004 * Math.log10(st.waistCm + st.hipCm - st.neckCm) + 0.22100 * Math.log10(hCm)) - 450;
    }
  } catch (e) {}

  if (!Number.isFinite(bodyFat) || bodyFat < 3 || bodyFat > 60) {
    const bmi = calculateBmiStats(st).bmi;
    const sexFlag = st.gender === 'male' ? 1 : 0;
    bodyFat = 1.20 * bmi + 0.23 * age - 10.8 * sexFlag - 5.4;
    method = 'BMI Est.';
  }

  bodyFat = Number(clamp(bodyFat, 3, 60).toFixed(1));
  const cat = getBodyFatCategory(bodyFat, st.gender);
  const fatMassKg = Number(((wKg * bodyFat) / 100).toFixed(1));
  const leanMassKg = Number((wKg - fatMassKg).toFixed(1));

  return {
    waterL,
    glasses,
    bodyFat,
    method,
    fatCategory: cat.label,
    fatColor: cat.color,
    fatMassKg,
    leanMassKg
  };
}
