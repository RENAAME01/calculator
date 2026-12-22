// Live currency conversion module with free keyless API fetch, localStorage cache, and offline fallback.
const CURRENCIES = [
  { code: 'USD', symbol: '$',  name: 'US Dollar' },
  { code: 'INR', symbol: '₹',  name: 'Indian Rupee' },
  { code: 'EUR', symbol: '€',  name: 'Euro' },
  { code: 'GBP', symbol: '£',  name: 'British Pound' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
  { code: 'JPY', symbol: '¥',  name: 'Japanese Yen' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc' },
  { code: 'CNY', symbol: '¥',  name: 'Chinese Yuan' },
  { code: 'SAR', symbol: '﷼',  name: 'Saudi Riyal' }
];

// Built-in fallback rates (base USD) used only when offline and no cache exists.
const FALLBACK_RATES = {
  USD: 1,
  INR: 85.20,
  EUR: 0.92,
  GBP: 0.79,
  AED: 3.6725,
  JPY: 154.0,
  CAD: 1.40,
  AUD: 1.54,
  SGD: 1.34,
  CHF: 0.88,
  CNY: 7.24,
  SAR: 3.75
};

const FX_CACHE_KEY = 'desk_calc_fx_rates_v1';
const FX_PAIR_KEY = 'desk_calc_fx_pair_v1';
const FX_TTL_MS = 6 * 60 * 60 * 1000;

const fxState = {
  from: 'USD',
  to: 'INR',
  rates: { ...FALLBACK_RATES },
  status: 'Offline',
  updatedAt: 0
};

(function loadSavedFx() {
  try {
    const pair = JSON.parse(localStorage.getItem(FX_PAIR_KEY) || 'null');
    if (pair && FALLBACK_RATES[pair.from] && FALLBACK_RATES[pair.to]) {
      fxState.from = pair.from;
      fxState.to = pair.to;
    }
    const cached = JSON.parse(localStorage.getItem(FX_CACHE_KEY) || 'null');
    if (cached && cached.rates && cached.rates.INR) {
      fxState.rates = { ...FALLBACK_RATES, ...cached.rates };
      fxState.updatedAt = cached.updatedAt || 0;
      fxState.status = 'Cached';
    }
  } catch (e) {}
})();

function getCurrencyMeta(code) {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];
}

function getRate(fromCode, toCode) {
  const rFrom = fxState.rates[fromCode] || 1;
  const rTo = fxState.rates[toCode] || 1;
  return rTo / rFrom;
}

function convertAmount(rawValue) {
  const num = parseFloat(rawValue);
  if (!Number.isFinite(num)) return 0;
  return num * getRate(fxState.from, fxState.to);
}

function formatConvertedNumber(num, code) {
  if (!Number.isFinite(num)) return 'Error';
  const abs = Math.abs(num);
  if (abs >= 1e10) return num.toExponential(4);
  const decimals = code === 'JPY' ? 0 : (abs >= 1000 ? 2 : (abs >= 1 ? 2 : 4));
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  });
}

function formatCurrencyDisplay(rawValue) {
  const converted = convertAmount(rawValue);
  const meta = getCurrencyMeta(fxState.to);
  return `${meta.symbol}${formatConvertedNumber(converted, fxState.to)}`;
}

function getUnitRateText() {
  const rate = getRate(fxState.from, fxState.to);
  const toMeta = getCurrencyMeta(fxState.to);
  const formatted = rate >= 100 ? rate.toFixed(2) : (rate >= 1 ? rate.toFixed(3) : rate.toFixed(4));
  return `1 ${fxState.from} = ${toMeta.symbol}${formatted} ${fxState.to}`;
}

function saveCurrencyPair() {
  try {
    localStorage.setItem(FX_PAIR_KEY, JSON.stringify({ from: fxState.from, to: fxState.to }));
  } catch (e) {}
}

function setCurrencyPair(fromCode, toCode) {
  if (FALLBACK_RATES[fromCode]) fxState.from = fromCode;
  if (FALLBACK_RATES[toCode]) fxState.to = toCode;
  saveCurrencyPair();
}

function swapCurrencies() {
  const tmp = fxState.from;
  fxState.from = fxState.to;
  fxState.to = tmp;
  saveCurrencyPair();
}

// Fetches JSON with an AbortController timeout so slow networks fall back cleanly.
async function fetchJsonWithTimeout(url, timeoutMs) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      signal: controller ? controller.signal : undefined
    });
    if (!res.ok) return null;
    return await res.json();
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function hasValidRates(parsed) {
  if (!parsed || typeof parsed !== 'object') return false;
  let validCount = 0;
  for (const code of Object.keys(FALLBACK_RATES)) {
    const val = parsed[code];
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) validCount++;
  }
  return validCount >= 3;
}

// Fetches fresh mid-market rates from free keyless endpoints with automatic fallback.
async function refreshLiveRates(force, onUpdate) {
  const fresh = Date.now() - fxState.updatedAt < FX_TTL_MS;
  if (!force && fresh && fxState.status === 'Live') {
    if (onUpdate) onUpdate();
    return;
  }

  const endpoints = [
    {
      url: 'https://open.er-api.com/v6/latest/USD',
      parse: (d) => (d && d.result === 'success' && d.rates ? d.rates : null)
    },
    {
      url: 'https://api.frankfurter.app/latest?from=USD',
      parse: (d) => (d && d.rates ? { USD: 1, ...d.rates } : null)
    }
  ];

  for (const ep of endpoints) {
    try {
      const data = await fetchJsonWithTimeout(ep.url, 6000);
      const parsed = ep.parse(data);
      if (hasValidRates(parsed)) {
        fxState.rates = { ...FALLBACK_RATES, ...parsed, USD: 1 };
        fxState.updatedAt = Date.now();
        fxState.status = 'Live';
        try {
          localStorage.setItem(FX_CACHE_KEY, JSON.stringify({ rates: fxState.rates, updatedAt: fxState.updatedAt }));
        } catch (e) {}
        if (onUpdate) onUpdate();
        return;
      }
    } catch (e) {}
  }

  if (onUpdate) onUpdate();
}
