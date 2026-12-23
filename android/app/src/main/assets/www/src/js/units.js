const UNIT_CATEGORIES = {
  length: {
    label: 'LENGTH',
    units: [
      { code: 'mm',  name: 'Millimeter',    toBase: 0.001 },
      { code: 'cm',  name: 'Centimeter',    toBase: 0.01 },
      { code: 'm',   name: 'Meter',         toBase: 1 },
      { code: 'km',  name: 'Kilometer',     toBase: 1000 },
      { code: 'in',  name: 'Inch',          toBase: 0.0254 },
      { code: 'ft',  name: 'Foot',          toBase: 0.3048 },
      { code: 'yd',  name: 'Yard',          toBase: 0.9144 },
      { code: 'mi',  name: 'Mile',          toBase: 1609.344 },
      { code: 'nmi', name: 'Nautical Mile', toBase: 1852 }
    ]
  },
  weight: {
    label: 'WEIGHT',
    units: [
      { code: 'mg', name: 'Milligram',    toBase: 0.000001 },
      { code: 'g',  name: 'Gram',         toBase: 0.001 },
      { code: 'kg', name: 'Kilogram',     toBase: 1 },
      { code: 't',  name: 'Metric Tonne', toBase: 1000 },
      { code: 'oz', name: 'Ounce',        toBase: 0.028349523125 },
      { code: 'lb', name: 'Pound',        toBase: 0.45359237 },
      { code: 'st', name: 'Stone',        toBase: 6.35029318 }
    ]
  }
};

const UNIT_STORAGE_KEY = 'god_calc_units_v1';

const unitState = {
  category: 'length',
  pairs: {
    length: { from: 'km', to: 'mi' },
    weight: { from: 'kg', to: 'lb' }
  }
};

(function loadSavedUnits() {
  try {
    const saved = JSON.parse(localStorage.getItem(UNIT_STORAGE_KEY) || 'null');
    if (!saved) return;
    if (UNIT_CATEGORIES[saved.category]) unitState.category = saved.category;
    if (saved.pairs) {
      ['length', 'weight'].forEach((cat) => {
        const p = saved.pairs[cat];
        const list = UNIT_CATEGORIES[cat].units;
        if (p && list.some((u) => u.code === p.from) && list.some((u) => u.code === p.to)) {
          unitState.pairs[cat] = { from: p.from, to: p.to };
        }
      });
    }
  } catch (e) {}
})();

function saveUnitState() {
  try {
    localStorage.setItem(UNIT_STORAGE_KEY, JSON.stringify({
      category: unitState.category,
      pairs: unitState.pairs
    }));
  } catch (e) {}
}

function getActiveUnitList() {
  return UNIT_CATEGORIES[unitState.category].units;
}

function getActiveUnitPair() {
  return unitState.pairs[unitState.category];
}

function getUnitMeta(code, cat = unitState.category) {
  const list = UNIT_CATEGORIES[cat].units;
  return list.find((u) => u.code === code) || list[0];
}

function setUnitCategory(cat) {
  if (!UNIT_CATEGORIES[cat]) return;
  unitState.category = cat;
  saveUnitState();
}

function setUnitPair(fromCode, toCode) {
  const list = getActiveUnitList();
  const pair = getActiveUnitPair();
  if (list.some((u) => u.code === fromCode)) pair.from = fromCode;
  if (list.some((u) => u.code === toCode)) pair.to = toCode;
  saveUnitState();
}

function swapUnits() {
  const pair = getActiveUnitPair();
  const tmp = pair.from;
  pair.from = pair.to;
  pair.to = tmp;
  saveUnitState();
}

function convertUnitValue(rawValue) {
  const num = parseFloat(rawValue);
  if (!Number.isFinite(num)) return 0;
  const pair = getActiveUnitPair();
  const fromU = getUnitMeta(pair.from);
  const toU = getUnitMeta(pair.to);
  return (num * fromU.toBase) / toU.toBase;
}

function formatUnitNumber(num) {
  if (!Number.isFinite(num)) return 'Error';
  const abs = Math.abs(num);
  if (abs === 0) return '0';
  if (abs >= 1e10 || abs < 1e-5) {
    return num.toExponential(4).replace(/\.?0+e/, 'e');
  }
  const decimals = abs >= 1000 ? 2 : (abs >= 1 ? 4 : 5);
  return Number(num.toFixed(decimals)).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  });
}

function formatUnitDisplay(rawValue) {
  const pair = getActiveUnitPair();
  return `${formatUnitNumber(convertUnitValue(rawValue))} ${pair.to}`;
}

function getUnitRatioText() {
  const pair = getActiveUnitPair();
  const ratio = getUnitMeta(pair.from).toBase / getUnitMeta(pair.to).toBase;
  return `1 ${pair.from} = ${formatUnitNumber(ratio)} ${pair.to}`;
}
