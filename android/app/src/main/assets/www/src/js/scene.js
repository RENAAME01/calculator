// Station layout: 7 calculator worlds on X; vertical Y-axis worlds on Z.
const STATION_SPACING = 24;
const CURRENCY_Z_OFFSET = -22;
const BIRTHDAY_Z_OFFSET = 22;
const LENGTH_Z_OFFSET = 44;
const WEIGHT_Z_OFFSET = 66;
const TEMP_Z_OFFSET = 88;
const AREA_Z_OFFSET = 110;
const VOLUME_Z_OFFSET = 132;
const TIME_Z_OFFSET = 154;
const SPEED_Z_OFFSET = 176;
const DATA_Z_OFFSET = 198;
const PRESSURE_Z_OFFSET = 220;
const POWER_Z_OFFSET = 242;
const FUEL_Z_OFFSET = 264;
const ANGLE_Z_OFFSET = 286;
const BMI_Z_OFFSET = 308;
const BMR_Z_OFFSET = 330;
const HYDRATION_Z_OFFSET = 352;
const EMI_Z_OFFSET = 374;
const GST_Z_OFFSET = 396;
const DISCOUNT_Z_OFFSET = 418;
const SIP_Z_OFFSET = 440;
const FD_Z_OFFSET = 462;
const SPLIT_Z_OFFSET = 484;
const MARGIN_Z_OFFSET = 506;
const UNIT_Z_OFFSETS = {
  length: LENGTH_Z_OFFSET,
  weight: WEIGHT_Z_OFFSET,
  temperature: TEMP_Z_OFFSET,
  area: AREA_Z_OFFSET,
  volume: VOLUME_Z_OFFSET,
  time: TIME_Z_OFFSET,
  speed: SPEED_Z_OFFSET,
  data: DATA_Z_OFFSET,
  pressure: PRESSURE_Z_OFFSET,
  power: POWER_Z_OFFSET,
  fuel: FUEL_Z_OFFSET,
  angle: ANGLE_Z_OFFSET
};
const HEALTH_Z_OFFSETS = {
  bmi: BMI_Z_OFFSET,
  bmr: BMR_Z_OFFSET,
  hydration: HYDRATION_Z_OFFSET
};
const FINANCE_Z_OFFSETS = {
  emi: EMI_Z_OFFSET,
  gst: GST_Z_OFFSET,
  discount: DISCOUNT_Z_OFFSET,
  sip: SIP_Z_OFFSET,
  fd: FD_Z_OFFSET,
  split: SPLIT_Z_OFFSET,
  margin: MARGIN_Z_OFFSET
};

const THEMES = [
  {
    id: 'classic',
    name: 'Classic Studio',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #d8d5ce, #b8b3a8)',
    groundColor: 0x9e978b,
    matColor: 0x7f796e,
    ambientColor: 0xffffff,
    ambientInt: 0.54,
    sunColor: 0xfff6e8,
    sunInt: 0.92,
    fillColor: 0xd0e2ff,
    fillInt: 0.29,
    chassis: { color: 0x26282b, rough: 0.58, metal: 0.12 },
    bezel: { color: 0x16181a, rough: 0.35, metal: 0.25 },
    solar: { bg: 0x2a1f1d, bar: 0x6b5650 },
    lcd: { bg: '#8fa382', border: '#5f7054', sheen: 'rgba(255,255,255,0.08)', expr: '#35452e', val: '#1c2618' },
    keys: {
      num: { bg: 0x2e3136, fg: '#f4f4f0', rough: 0.52, metal: 0.08 },
      op:  { bg: 0x43474e, fg: '#f5f5f2', rough: 0.50, metal: 0.10 },
      fn:  { bg: 0x8e6f3e, fg: '#fff8eb', rough: 0.48, metal: 0.12 },
      clr: { bg: 0x5c3a2e, fg: '#ffd8cc', rough: 0.50, metal: 0.10 },
      eq:  { bg: 0xeb5e28, fg: '#ffffff', rough: 0.42, metal: 0.08 }
    }
  },
  {
    id: 'lunar',
    name: 'Lunar Mission',
    keyShape: 'round',
    bgCss: 'radial-gradient(circle at 30% 20%, #1d2230, #0b0d14)',
    groundColor: 0x5d616b,
    matColor: 0x3b3f4a,
    ambientColor: 0xcbd5e1,
    ambientInt: 0.42,
    sunColor: 0xfffdf5,
    sunInt: 1.05,
    fillColor: 0x60a5fa,
    fillInt: 0.30,
    chassis: { color: 0xd9dde6, rough: 0.38, metal: 0.42 },
    bezel: { color: 0x1e2430, rough: 0.30, metal: 0.50 },
    solar: { bg: 0x122645, bar: 0x60a5fa },
    lcd: { bg: '#0c131d', border: '#f59e0b', sheen: 'rgba(251,191,36,0.08)', expr: '#93c5fd', val: '#fbbf24' },
    keys: {
      num: { bg: 0x2c3444, fg: '#f8fafc', rough: 0.40, metal: 0.30 },
      op:  { bg: 0x1e3a5f, fg: '#93c5fd', rough: 0.38, metal: 0.32 },
      fn:  { bg: 0x475569, fg: '#e2e8f0', rough: 0.42, metal: 0.30 },
      clr: { bg: 0x991b1b, fg: '#fee2e2', rough: 0.40, metal: 0.20 },
      eq:  { bg: 0xf59e0b, fg: '#111827', rough: 0.32, metal: 0.25 }
    }
  },
  {
    id: 'koi',
    name: 'Zen Koi Pond',
    keyShape: 'pebble',
    bgCss: 'radial-gradient(circle at 30% 20%, #99c2c2, #5a8f94)',
    groundColor: 0x2c7880,
    matColor: 0x8b6b4a,
    ambientColor: 0xf5fffd,
    ambientInt: 0.56,
    sunColor: 0xfff9e8,
    sunInt: 0.90,
    fillColor: 0xa7f3d0,
    fillInt: 0.32,
    chassis: { color: 0xcfb284, rough: 0.68, metal: 0.03 },
    bezel: { color: 0x3f4f44, rough: 0.55, metal: 0.08 },
    solar: { bg: 0x2c3b34, bar: 0x86efac },
    lcd: { bg: '#d9e3d0', border: '#4d6b57', sheen: 'rgba(255,255,255,0.12)', expr: '#3d5746', val: '#182b20' },
    keys: {
      num: { bg: 0xf4efe4, fg: '#263329', rough: 0.52, metal: 0.02 },
      op:  { bg: 0x4f7a65, fg: '#ffffff', rough: 0.50, metal: 0.04 },
      fn:  { bg: 0xa3b899, fg: '#1d2b20', rough: 0.55, metal: 0.03 },
      clr: { bg: 0xb94a3e, fg: '#fff1ef', rough: 0.50, metal: 0.04 },
      eq:  { bg: 0xe05a47, fg: '#ffffff', rough: 0.44, metal: 0.05 }
    }
  },
  {
    id: 'arcade',
    name: 'Arcade Neon',
    keyShape: 'arcade',
    bgCss: 'radial-gradient(circle at 30% 20%, #1c1133, #090612)',
    groundColor: 0x140d26,
    matColor: 0x0b0717,
    ambientColor: 0xc084fc,
    ambientInt: 0.46,
    sunColor: 0xe0f2fe,
    sunInt: 0.84,
    fillColor: 0xf43f5e,
    fillInt: 0.44,
    chassis: { color: 0x161224, rough: 0.32, metal: 0.38 },
    bezel: { color: 0x090612, rough: 0.22, metal: 0.48 },
    solar: { bg: 0x1c1038, bar: 0x22d3ee },
    lcd: { bg: '#07121f', border: '#e879f9', sheen: 'rgba(56,246,255,0.10)', expr: '#f0abfc', val: '#38f6ff' },
    keys: {
      num: { bg: 0x261d40, fg: '#f8fafc', rough: 0.32, metal: 0.18 },
      op:  { bg: 0x0e7490, fg: '#ecfeff', rough: 0.28, metal: 0.20 },
      fn:  { bg: 0x6d28d9, fg: '#f5f3ff', rough: 0.30, metal: 0.18 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.30, metal: 0.16 },
      eq:  { bg: 0xec4899, fg: '#ffffff', rough: 0.26, metal: 0.18 }
    }
  },
  {
    id: 'bricks',
    name: 'Toy Brick World',
    keyShape: 'brick',
    bgCss: 'radial-gradient(circle at 30% 20%, #8ecae6, #4ea8de)',
    groundColor: 0x4ca64c,
    matColor: 0x3b8c3b,
    ambientColor: 0xffffff,
    ambientInt: 0.60,
    sunColor: 0xfffce8,
    sunInt: 0.94,
    fillColor: 0xbae6fd,
    fillInt: 0.28,
    chassis: { color: 0xfacc15, rough: 0.24, metal: 0.04 },
    bezel: { color: 0x1d4ed8, rough: 0.24, metal: 0.04 },
    solar: { bg: 0x1e293b, bar: 0xfacc15 },
    lcd: { bg: '#eef7ff', border: '#2563eb', sheen: 'rgba(255,255,255,0.18)', expr: '#3b82f6', val: '#0f172a' },
    keys: {
      num: { bg: 0xffffff, fg: '#1e293b', rough: 0.22, metal: 0.03 },
      op:  { bg: 0x2563eb, fg: '#ffffff', rough: 0.22, metal: 0.03 },
      fn:  { bg: 0x16a34a, fg: '#ffffff', rough: 0.22, metal: 0.03 },
      clr: { bg: 0xdc2626, fg: '#ffffff', rough: 0.22, metal: 0.03 },
      eq:  { bg: 0xf97316, fg: '#ffffff', rough: 0.22, metal: 0.03 }
    }
  },
  {
    id: 'steampunk',
    name: 'Clockwork Brass',
    keyShape: 'typewriter',
    bgCss: 'radial-gradient(circle at 30% 20%, #3b281c, #1a100a)',
    groundColor: 0x4a2f1d,
    matColor: 0x301d12,
    ambientColor: 0xffddb3,
    ambientInt: 0.48,
    sunColor: 0xffd28a,
    sunInt: 0.98,
    fillColor: 0xf59e0b,
    fillInt: 0.34,
    chassis: { color: 0x5c3621, rough: 0.46, metal: 0.22 },
    bezel: { color: 0xb88635, rough: 0.28, metal: 0.72 },
    solar: { bg: 0x2b1b12, bar: 0xd4a348 },
    lcd: { bg: '#21140b', border: '#d4a348', sheen: 'rgba(255,180,70,0.10)', expr: '#d97706', val: '#ffb74d' },
    keys: {
      num: { bg: 0x261d17, fg: '#fef3c7', rough: 0.44, metal: 0.25 },
      op:  { bg: 0x8c6228, fg: '#fffbeb', rough: 0.32, metal: 0.60 },
      fn:  { bg: 0x59412a, fg: '#fde68a', rough: 0.42, metal: 0.38 },
      clr: { bg: 0x7c2d12, fg: '#ffedd5', rough: 0.40, metal: 0.32 },
      eq:  { bg: 0xc27824, fg: '#ffffff', rough: 0.26, metal: 0.68 }
    }
  },
  {
    id: 'alpine',
    name: 'Alpine Cabin',
    keyShape: 'pillow',
    bgCss: 'radial-gradient(circle at 30% 20%, #dbeafe, #93c5fd)',
    groundColor: 0xeaf2f8,
    matColor: 0x8f5f3c,
    ambientColor: 0xf0f9ff,
    ambientInt: 0.62,
    sunColor: 0xfff5e4,
    sunInt: 0.92,
    fillColor: 0x93c5fd,
    fillInt: 0.34,
    chassis: { color: 0xa47148, rough: 0.64, metal: 0.04 },
    bezel: { color: 0x3b5266, rough: 0.35, metal: 0.16 },
    solar: { bg: 0x263849, bar: 0xbae6fd },
    lcd: { bg: '#d8eefc', border: '#60a5fa', sheen: 'rgba(255,255,255,0.22)', expr: '#2563eb', val: '#0f2942' },
    keys: {
      num: { bg: 0xf8fafc, fg: '#1e3a5f', rough: 0.48, metal: 0.04 },
      op:  { bg: 0x3b82f6, fg: '#ffffff', rough: 0.42, metal: 0.06 },
      fn:  { bg: 0x64748b, fg: '#f8fafc', rough: 0.46, metal: 0.06 },
      clr: { bg: 0xb91c1c, fg: '#fef2f2', rough: 0.44, metal: 0.05 },
      eq:  { bg: 0xd9463e, fg: '#ffffff', rough: 0.38, metal: 0.06 }
    }
  }
];

const CURRENCY_THEME = {
  id: 'currency_vault',
  name: 'Global Mint Vault',
  keyShape: 'square',
  bgCss: 'radial-gradient(circle at 30% 20%, #123c2d, #061712)',
  groundColor: 0x114232,
  matColor: 0x0a291f,
  ambientColor: 0xffeec9,
  ambientInt: 0.50,
  sunColor: 0xffe4a8,
  sunInt: 1.02,
  fillColor: 0x34d399,
  fillInt: 0.32,
  chassis: { color: 0x0f3b2c, rough: 0.42, metal: 0.32 },
  bezel: { color: 0xd4a348, rough: 0.25, metal: 0.78 },
  solar: { bg: 0x082219, bar: 0xfacc15 },
  lcd: { bg: '#071d16', border: '#d4a348', sheen: 'rgba(250,204,21,0.10)', expr: '#fcd34d', val: '#6ee7b7' },
  keys: {
    num: { bg: 0x154d3a, fg: '#ecfdf5', rough: 0.44, metal: 0.16 },
    op:  { bg: 0x1f634c, fg: '#fde68a', rough: 0.40, metal: 0.24 },
    fn:  { bg: 0x6e5421, fg: '#fef3c7', rough: 0.34, metal: 0.55 },
    clr: { bg: 0x7f1d1d, fg: '#fee2e2', rough: 0.42, metal: 0.18 },
    eq:  { bg: 0xd99b26, fg: '#1a1205', rough: 0.24, metal: 0.74 }
  }
};

const BIRTHDAY_THEME = {
  id: 'birthday_lounge',
  name: 'Starlight Birthday Lounge',
  keyShape: 'pebble',
  bgCss: 'radial-gradient(circle at 30% 20%, #3b1d5e, #160a29)',
  groundColor: 0x261742,
  matColor: 0x1a0f30,
  ambientColor: 0xfce7f3,
  ambientInt: 0.52,
  sunColor: 0xffedd5,
  sunInt: 0.98,
  fillColor: 0xf472b6,
  fillInt: 0.36,
  chassis: { color: 0x251442, rough: 0.38, metal: 0.28 },
  bezel: { color: 0xe879a8, rough: 0.26, metal: 0.68 },
  solar: { bg: 0x1a0f30, bar: 0xf9a8d4 },
  lcd: { bg: '#120824', border: '#f472b6', sheen: 'rgba(244,114,182,0.12)', expr: '#fbcfe8', val: '#fde047' },
  keys: {
    num: { bg: 0x36205c, fg: '#fdf4ff', rough: 0.40, metal: 0.14 },
    op:  { bg: 0x9d174d, fg: '#fce7f3', rough: 0.34, metal: 0.24 },
    fn:  { bg: 0x5b21b6, fg: '#ede9fe', rough: 0.38, metal: 0.22 },
    clr: { bg: 0x881337, fg: '#ffe4e6', rough: 0.40, metal: 0.16 },
    eq:  { bg: 0xf59e0b, fg: '#1c1003', rough: 0.26, metal: 0.65 }
  }
};

const UNIT_THEMES = {
  length: {
    id: 'length_lab',
    name: 'Drafting Studio',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #1e3a5f, #0c1929)',
    groundColor: 0x16293d,
    matColor: 0x0f1d2c,
    ambientColor: 0xe0f2fe,
    ambientInt: 0.52,
    sunColor: 0xfff7ed,
    sunInt: 0.98,
    fillColor: 0x38bdf8,
    fillInt: 0.34,
    rails: [0x38bdf8, 0x38bdf8],
    topBarColor: 0xf97316,
    chassis: { color: 0x1e344d, rough: 0.42, metal: 0.34 },
    bezel: { color: 0x38bdf8, rough: 0.28, metal: 0.54 },
    lcd: { bg: '#091524', border: '#38bdf8', sheen: 'rgba(56,189,248,0.10)', label: '#7dd3fc', accent: '#fb923c', stripBg: 'rgba(56,189,248,0.18)', stripFg: '#bae6fd', toBg: 'rgba(249,115,22,0.14)', toLabel: '#fdba74', val: '#fdba74' },
    keys: {
      num: { bg: 0x26415e, fg: '#f0f9ff', rough: 0.42, metal: 0.18 },
      op:  { bg: 0x0369a1, fg: '#e0f2fe', rough: 0.36, metal: 0.28 },
      fn:  { bg: 0x1e40af, fg: '#dbeafe', rough: 0.38, metal: 0.24 },
      clr: { bg: 0x991b1b, fg: '#fee2e2', rough: 0.42, metal: 0.18 },
      eq:  { bg: 0xf97316, fg: '#1c0f04', rough: 0.28, metal: 0.52 }
    }
  },
  weight: {
    id: 'weight_lab',
    name: 'Brass Scale Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #2d3124, #141711)',
    groundColor: 0x1f241c,
    matColor: 0x141812,
    ambientColor: 0xfef3c7,
    ambientInt: 0.52,
    sunColor: 0xfffbeb,
    sunInt: 0.98,
    fillColor: 0xd4a348,
    fillInt: 0.32,
    rails: [0xd4a348, 0xd4a348],
    topBarColor: 0xf59e0b,
    chassis: { color: 0x2a2f26, rough: 0.46, metal: 0.36 },
    bezel: { color: 0xd4a348, rough: 0.26, metal: 0.68 },
    lcd: { bg: '#11160f', border: '#d4a348', sheen: 'rgba(212,163,72,0.10)', label: '#fde68a', accent: '#f59e0b', stripBg: 'rgba(212,163,72,0.18)', stripFg: '#fef3c7', toBg: 'rgba(245,158,11,0.14)', toLabel: '#fcd34d', val: '#fde047' },
    keys: {
      num: { bg: 0x394034, fg: '#fafaf9', rough: 0.44, metal: 0.18 },
      op:  { bg: 0x6b5b2a, fg: '#fef3c7', rough: 0.34, metal: 0.36 },
      fn:  { bg: 0x4d5742, fg: '#ecfccb', rough: 0.40, metal: 0.22 },
      clr: { bg: 0x991b1b, fg: '#fee2e2', rough: 0.42, metal: 0.18 },
      eq:  { bg: 0xd97706, fg: '#1c1003', rough: 0.28, metal: 0.55 }
    }
  },
  temperature: {
    id: 'temp_lab',
    name: 'Thermal Climate Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #2c1c3b, #111122)',
    groundColor: 0x1b172c,
    matColor: 0x120f1e,
    ambientColor: 0xf5d0fe,
    ambientInt: 0.50,
    sunColor: 0xffedd5,
    sunInt: 0.96,
    fillColor: 0xf43f5e,
    fillInt: 0.32,
    rails: [0x38bdf8, 0xf43f5e],
    topBarColor: 0xf97316,
    chassis: { color: 0x261f3b, rough: 0.40, metal: 0.32 },
    bezel: { color: 0xf97316, rough: 0.26, metal: 0.52 },
    lcd: { bg: '#0f0c1d', border: '#f97316', sheen: 'rgba(244,63,94,0.10)', label: '#7dd3fc', accent: '#fb7185', stripBg: 'rgba(249,115,22,0.18)', stripFg: '#fed7aa', toBg: 'rgba(244,63,94,0.15)', toLabel: '#fda4af', val: '#fb923c' },
    keys: {
      num: { bg: 0x332b4f, fg: '#f8fafc', rough: 0.42, metal: 0.16 },
      op:  { bg: 0x0284c7, fg: '#e0f2fe', rough: 0.34, metal: 0.26 },
      fn:  { bg: 0x4f46e5, fg: '#e0e7ff', rough: 0.36, metal: 0.24 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0xf97316, fg: '#1c0f04', rough: 0.28, metal: 0.50 }
    }
  },
  area: {
    id: 'area_lab',
    name: 'Land Survey Desk',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #143a2e, #091d17)',
    groundColor: 0x132b23,
    matColor: 0x0b1c17,
    ambientColor: 0xd1fae5,
    ambientInt: 0.52,
    sunColor: 0xfefce8,
    sunInt: 0.98,
    fillColor: 0x34d399,
    fillInt: 0.32,
    rails: [0x34d399, 0x34d399],
    topBarColor: 0xfbbf24,
    chassis: { color: 0x1b3b30, rough: 0.44, metal: 0.28 },
    bezel: { color: 0x34d399, rough: 0.28, metal: 0.48 },
    lcd: { bg: '#081813', border: '#34d399', sheen: 'rgba(52,211,153,0.10)', label: '#6ee7b7', accent: '#fbbf24', stripBg: 'rgba(52,211,153,0.18)', stripFg: '#a7f3d0', toBg: 'rgba(251,191,36,0.14)', toLabel: '#fde68a', val: '#fde047' },
    keys: {
      num: { bg: 0x244d3f, fg: '#ecfdf5', rough: 0.42, metal: 0.16 },
      op:  { bg: 0x047857, fg: '#d1fae5', rough: 0.36, metal: 0.26 },
      fn:  { bg: 0x0f766e, fg: '#ccfbf1', rough: 0.38, metal: 0.24 },
      clr: { bg: 0x991b1b, fg: '#fee2e2', rough: 0.42, metal: 0.18 },
      eq:  { bg: 0xf59e0b, fg: '#1c1003', rough: 0.28, metal: 0.50 }
    }
  },
  volume: {
    id: 'volume_lab',
    name: 'Liquid Chemistry Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #103247, #081826)',
    groundColor: 0x0e2536,
    matColor: 0x081824,
    ambientColor: 0xccfbf1,
    ambientInt: 0.52,
    sunColor: 0xf0fdfa,
    sunInt: 0.96,
    fillColor: 0x2dd4bf,
    fillInt: 0.36,
    rails: [0x2dd4bf, 0xa78bfa],
    topBarColor: 0x2dd4bf,
    chassis: { color: 0x15354a, rough: 0.38, metal: 0.32 },
    bezel: { color: 0x2dd4bf, rough: 0.24, metal: 0.54 },
    lcd: { bg: '#07141f', border: '#2dd4bf', sheen: 'rgba(45,212,191,0.10)', label: '#5eead4', accent: '#c4b5fd', stripBg: 'rgba(45,212,191,0.18)', stripFg: '#99f6e4', toBg: 'rgba(167,139,250,0.15)', toLabel: '#ddd6fe', val: '#5eead4' },
    keys: {
      num: { bg: 0x1d4660, fg: '#f0fdfa', rough: 0.40, metal: 0.18 },
      op:  { bg: 0x0d9488, fg: '#ccfbf1', rough: 0.34, metal: 0.28 },
      fn:  { bg: 0x6d28d9, fg: '#ede9fe', rough: 0.36, metal: 0.26 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.42, metal: 0.18 },
      eq:  { bg: 0x2dd4bf, fg: '#042f2e', rough: 0.26, metal: 0.48 }
    }
  },
  time: {
    id: 'time_lab',
    name: 'Chronometer Studio',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #1d1e3d, #0c0d1f)',
    groundColor: 0x171832,
    matColor: 0x0d0e22,
    ambientColor: 0xe0e7ff,
    ambientInt: 0.52,
    sunColor: 0xfef3c7,
    sunInt: 0.96,
    fillColor: 0x818cf8,
    fillInt: 0.36,
    rails: [0xfbbf24, 0x818cf8],
    topBarColor: 0xfbbf24,
    chassis: { color: 0x21234a, rough: 0.40, metal: 0.30 },
    bezel: { color: 0xfbbf24, rough: 0.26, metal: 0.56 },
    lcd: { bg: '#090a19', border: '#fbbf24', sheen: 'rgba(251,191,36,0.10)', label: '#a5b4fc', accent: '#fde68a', stripBg: 'rgba(129,140,248,0.18)', stripFg: '#c7d2fe', toBg: 'rgba(251,191,36,0.14)', toLabel: '#fef08a', val: '#fde047' },
    keys: {
      num: { bg: 0x2c2f5e, fg: '#eef2ff', rough: 0.40, metal: 0.18 },
      op:  { bg: 0x4f46e5, fg: '#e0e7ff', rough: 0.34, metal: 0.28 },
      fn:  { bg: 0x6366f1, fg: '#eef2ff', rough: 0.36, metal: 0.24 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.42, metal: 0.18 },
      eq:  { bg: 0xf59e0b, fg: '#1c1003', rough: 0.26, metal: 0.54 }
    }
  },
  speed: {
    id: 'speed_lab',
    name: 'Aero Velocity Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #2a141c, #11090e)',
    groundColor: 0x1f1116,
    matColor: 0x12090d,
    ambientColor: 0xffe4e6,
    ambientInt: 0.50,
    sunColor: 0xfff1f2,
    sunInt: 0.98,
    fillColor: 0xef4444,
    fillInt: 0.34,
    rails: [0xef4444, 0x38bdf8],
    topBarColor: 0xef4444,
    chassis: { color: 0x261a20, rough: 0.36, metal: 0.38 },
    bezel: { color: 0xef4444, rough: 0.24, metal: 0.54 },
    lcd: { bg: '#11080c', border: '#ef4444', sheen: 'rgba(239,68,68,0.11)', label: '#fca5a5', accent: '#38bdf8', stripBg: 'rgba(239,68,68,0.18)', stripFg: '#fecaca', toBg: 'rgba(56,189,248,0.14)', toLabel: '#bae6fd', val: '#fb923c' },
    keys: {
      num: { bg: 0x36242c, fg: '#fff1f2', rough: 0.38, metal: 0.22 },
      op:  { bg: 0xdc2626, fg: '#fee2e2', rough: 0.32, metal: 0.30 },
      fn:  { bg: 0x0284c7, fg: '#e0f2fe', rough: 0.34, metal: 0.28 },
      clr: { bg: 0x7f1d1d, fg: '#fecaca', rough: 0.40, metal: 0.20 },
      eq:  { bg: 0xf97316, fg: '#1c0f04', rough: 0.26, metal: 0.50 }
    }
  },
  data: {
    id: 'data_lab',
    name: 'Cyber Server Vault',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #0d261e, #05120d)',
    groundColor: 0x0b1f18,
    matColor: 0x06120e,
    ambientColor: 0xd9f99d,
    ambientInt: 0.50,
    sunColor: 0xecfccb,
    sunInt: 0.94,
    fillColor: 0x84cc16,
    fillInt: 0.36,
    rails: [0x84cc16, 0x22d3ee],
    topBarColor: 0x84cc16,
    chassis: { color: 0x112b22, rough: 0.38, metal: 0.34 },
    bezel: { color: 0x84cc16, rough: 0.24, metal: 0.52 },
    lcd: { bg: '#04100b', border: '#84cc16', sheen: 'rgba(132,204,22,0.10)', label: '#bef264', accent: '#22d3ee', stripBg: 'rgba(132,204,22,0.18)', stripFg: '#d9f99d', toBg: 'rgba(34,211,238,0.14)', toLabel: '#a5f3fc', val: '#a3e635' },
    keys: {
      num: { bg: 0x183a2e, fg: '#ecfccb', rough: 0.40, metal: 0.20 },
      op:  { bg: 0x4d7c0f, fg: '#ecfccb', rough: 0.34, metal: 0.28 },
      fn:  { bg: 0x0891b2, fg: '#cffafe', rough: 0.34, metal: 0.28 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.42, metal: 0.18 },
      eq:  { bg: 0x84cc16, fg: '#0c1c03', rough: 0.26, metal: 0.48 }
    }
  },
  pressure: {
    id: 'pressure_lab',
    name: 'Gauge Chamber Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #16303d, #0a171f)',
    groundColor: 0x112530,
    matColor: 0x09161d,
    ambientColor: 0xcffafe,
    ambientInt: 0.52,
    sunColor: 0xf8fafc,
    sunInt: 0.96,
    fillColor: 0x22d3ee,
    fillInt: 0.36,
    rails: [0x22d3ee, 0xf59e0b],
    topBarColor: 0x22d3ee,
    chassis: { color: 0x1c3645, rough: 0.36, metal: 0.42 },
    bezel: { color: 0x22d3ee, rough: 0.24, metal: 0.58 },
    lcd: { bg: '#07151c', border: '#22d3ee', sheen: 'rgba(34,211,238,0.10)', label: '#67e8f9', accent: '#fbbf24', stripBg: 'rgba(34,211,238,0.18)', stripFg: '#a5f3fc', toBg: 'rgba(245,158,11,0.14)', toLabel: '#fde68a', val: '#22d3ee' },
    keys: {
      num: { bg: 0x244659, fg: '#ecfeff', rough: 0.38, metal: 0.22 },
      op:  { bg: 0x0891b2, fg: '#cffafe', rough: 0.32, metal: 0.32 },
      fn:  { bg: 0x0e7490, fg: '#cffafe', rough: 0.34, metal: 0.30 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0xf59e0b, fg: '#1c1003', rough: 0.26, metal: 0.52 }
    }
  },
  power: {
    id: 'power_lab',
    name: 'Dynamo Core Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #2d1f0d, #120c05)',
    groundColor: 0x21170a,
    matColor: 0x120d06,
    ambientColor: 0xfef3c7,
    ambientInt: 0.50,
    sunColor: 0xfffbeb,
    sunInt: 0.98,
    fillColor: 0xfbbf24,
    fillInt: 0.38,
    rails: [0xfbbf24, 0xa855f7],
    topBarColor: 0xfbbf24,
    chassis: { color: 0x2b2217, rough: 0.38, metal: 0.40 },
    bezel: { color: 0xfbbf24, rough: 0.22, metal: 0.62 },
    lcd: { bg: '#100c05', border: '#fbbf24', sheen: 'rgba(251,191,36,0.11)', label: '#fde68a', accent: '#c084fc', stripBg: 'rgba(251,191,36,0.18)', stripFg: '#fef08a', toBg: 'rgba(168,85,247,0.14)', toLabel: '#e9d5ff', val: '#fbbf24' },
    keys: {
      num: { bg: 0x3b2f20, fg: '#fffbeb', rough: 0.38, metal: 0.22 },
      op:  { bg: 0xd97706, fg: '#fffbeb', rough: 0.32, metal: 0.34 },
      fn:  { bg: 0x7e22ce, fg: '#f3e8ff', rough: 0.34, metal: 0.30 },
      clr: { bg: 0x991b1b, fg: '#fee2e2', rough: 0.40, metal: 0.20 },
      eq:  { bg: 0xfbbf24, fg: '#1c1202', rough: 0.24, metal: 0.58 }
    }
  },
  fuel: {
    id: 'fuel_lab',
    name: 'Fuel Telemetry Bay',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #122d1f, #08150e)',
    groundColor: 0x0e2117,
    matColor: 0x08130d,
    ambientColor: 0xdcfce7,
    ambientInt: 0.52,
    sunColor: 0xf0fdf4,
    sunInt: 0.96,
    fillColor: 0x4ade80,
    fillInt: 0.34,
    rails: [0x4ade80, 0xf97316],
    topBarColor: 0x4ade80,
    chassis: { color: 0x183326, rough: 0.40, metal: 0.32 },
    bezel: { color: 0x4ade80, rough: 0.26, metal: 0.50 },
    lcd: { bg: '#07140d', border: '#4ade80', sheen: 'rgba(74,222,128,0.10)', label: '#86efac', accent: '#fb923c', stripBg: 'rgba(74,222,128,0.18)', stripFg: '#bbf7d0', toBg: 'rgba(249,115,22,0.14)', toLabel: '#fed7aa', val: '#4ade80' },
    keys: {
      num: { bg: 0x224535, fg: '#f0fdf4', rough: 0.40, metal: 0.18 },
      op:  { bg: 0x16a34a, fg: '#dcfce7', rough: 0.34, metal: 0.28 },
      fn:  { bg: 0xea580c, fg: '#ffedd5', rough: 0.36, metal: 0.26 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0x4ade80, fg: '#052e16', rough: 0.26, metal: 0.48 }
    }
  },
  angle: {
    id: 'angle_lab',
    name: 'Geometry Studio',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #2b1436, #120817)',
    groundColor: 0x1f0f27,
    matColor: 0x120817,
    ambientColor: 0xfae8ff,
    ambientInt: 0.52,
    sunColor: 0xfdf4ff,
    sunInt: 0.96,
    fillColor: 0xe879f9,
    fillInt: 0.36,
    rails: [0xe879f9, 0x38bdf8],
    topBarColor: 0xe879f9,
    chassis: { color: 0x2a1836, rough: 0.38, metal: 0.34 },
    bezel: { color: 0xe879f9, rough: 0.24, metal: 0.54 },
    lcd: { bg: '#100717', border: '#e879f9', sheen: 'rgba(232,121,249,0.10)', label: '#f0abfc', accent: '#38bdf8', stripBg: 'rgba(232,121,249,0.18)', stripFg: '#f5d0fe', toBg: 'rgba(56,189,248,0.14)', toLabel: '#bae6fd', val: '#f0abfc' },
    keys: {
      num: { bg: 0x3c234d, fg: '#fdf4ff', rough: 0.40, metal: 0.20 },
      op:  { bg: 0xa21caf, fg: '#fae8ff', rough: 0.34, metal: 0.28 },
      fn:  { bg: 0x0284c7, fg: '#e0f2fe', rough: 0.34, metal: 0.28 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0xe879f9, fg: '#2e0436', rough: 0.24, metal: 0.50 }
    }
  }
};

const HEALTH_THEMES = {
  bmi: {
    id: 'bmi_lab',
    name: 'Body Metrics Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #103234, #07191a)',
    groundColor: 0x0c2628,
    matColor: 0x071718,
    ambientColor: 0xccfbf1,
    ambientInt: 0.52,
    sunColor: 0xf0fdfa,
    sunInt: 0.96,
    fillColor: 0x2dd4bf,
    fillInt: 0.36,
    rails: [0x2dd4bf, 0xfb7185],
    topBarColor: 0x2dd4bf,
    chassis: { color: 0x163c3e, rough: 0.38, metal: 0.30 },
    bezel: { color: 0x2dd4bf, rough: 0.24, metal: 0.52 },
    lcd: { bg: '#051516', border: '#2dd4bf', sheen: 'rgba(45,212,191,0.10)', label: '#5eead4', accent: '#fda4af', stripBg: 'rgba(45,212,191,0.18)', stripFg: '#99f6e4', toBg: 'rgba(251,113,133,0.14)', toLabel: '#fecdd3', val: '#5eead4' },
    keys: {
      num: { bg: 0x1f4f52, fg: '#f0fdfa', rough: 0.38, metal: 0.20 },
      op:  { bg: 0x0d9488, fg: '#ccfbf1', rough: 0.32, metal: 0.28 },
      fn:  { bg: 0xe11d48, fg: '#ffe4e6', rough: 0.34, metal: 0.26 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0x2dd4bf, fg: '#042f2e', rough: 0.24, metal: 0.48 }
    }
  },
  bmr: {
    id: 'bmr_lab',
    name: 'Metabolism Studio',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #2d200f, #140d06)',
    groundColor: 0x22180b,
    matColor: 0x130d06,
    ambientColor: 0xfef3c7,
    ambientInt: 0.52,
    sunColor: 0xfffbeb,
    sunInt: 0.98,
    fillColor: 0xfb923c,
    fillInt: 0.36,
    rails: [0xfb923c, 0x34d399],
    topBarColor: 0xfb923c,
    chassis: { color: 0x332414, rough: 0.38, metal: 0.30 },
    bezel: { color: 0xfb923c, rough: 0.24, metal: 0.52 },
    lcd: { bg: '#130c05', border: '#fb923c', sheen: 'rgba(251,146,60,0.10)', label: '#fdba74', accent: '#6ee7b7', stripBg: 'rgba(251,146,60,0.18)', stripFg: '#fed7aa', toBg: 'rgba(52,211,153,0.14)', toLabel: '#a7f3d0', val: '#fb923c' },
    keys: {
      num: { bg: 0x45311c, fg: '#fffbeb', rough: 0.38, metal: 0.20 },
      op:  { bg: 0xea580c, fg: '#ffedd5', rough: 0.32, metal: 0.28 },
      fn:  { bg: 0x059669, fg: '#d1fae5', rough: 0.34, metal: 0.26 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0x34d399, fg: '#022c22', rough: 0.24, metal: 0.48 }
    }
  },
  hydration: {
    id: 'hydration_lab',
    name: 'Hydration & Fat Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #0f2540, #071222)',
    groundColor: 0x0c1e34,
    matColor: 0x06101d,
    ambientColor: 0xe0f2fe,
    ambientInt: 0.52,
    sunColor: 0xf0f9ff,
    sunInt: 0.96,
    fillColor: 0x38bdf8,
    fillInt: 0.38,
    rails: [0x38bdf8, 0x818cf8],
    topBarColor: 0x38bdf8,
    chassis: { color: 0x153152, rough: 0.36, metal: 0.34 },
    bezel: { color: 0x38bdf8, rough: 0.24, metal: 0.54 },
    lcd: { bg: '#051120', border: '#38bdf8', sheen: 'rgba(56,189,248,0.11)', label: '#7dd3fc', accent: '#a5b4fc', stripBg: 'rgba(56,189,248,0.18)', stripFg: '#bae6fd', toBg: 'rgba(129,140,248,0.14)', toLabel: '#c7d2fe', val: '#38bdf8' },
    keys: {
      num: { bg: 0x1e426e, fg: '#f0f9ff', rough: 0.38, metal: 0.20 },
      op:  { bg: 0x0284c7, fg: '#e0f2fe', rough: 0.32, metal: 0.28 },
      fn:  { bg: 0x4f46e5, fg: '#e0e7ff', rough: 0.34, metal: 0.28 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0x38bdf8, fg: '#082f49', rough: 0.24, metal: 0.50 }
    }
  }
};

const FINANCE_THEMES = {
  emi: {
    id: 'emi_vault',
    name: 'Loan & EMI Vault',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #1c2434, #0b0f17)',
    groundColor: 0x151c29,
    matColor: 0x0c111b,
    ambientColor: 0xfef3c7,
    ambientInt: 0.52,
    sunColor: 0xfffbeb,
    sunInt: 0.96,
    fillColor: 0xf59e0b,
    fillInt: 0.36,
    rails: [0xf59e0b, 0x34d399],
    topBarColor: 0xf59e0b,
    chassis: { color: 0x222c40, rough: 0.36, metal: 0.38 },
    bezel: { color: 0xf59e0b, rough: 0.22, metal: 0.62 },
    lcd: { bg: '#090e17', border: '#f59e0b', sheen: 'rgba(245,158,11,0.11)', label: '#fcd34d', accent: '#6ee7b7', stripBg: 'rgba(245,158,11,0.18)', stripFg: '#fde68a', toBg: 'rgba(52,211,153,0.12)', toLabel: '#a7f3d0', val: '#fbbf24' },
    keys: {
      num: { bg: 0x2e3b54, fg: '#f8fafc', rough: 0.38, metal: 0.22 },
      op:  { bg: 0xd97706, fg: '#fef3c7', rough: 0.30, metal: 0.36 },
      fn:  { bg: 0x059669, fg: '#d1fae5', rough: 0.32, metal: 0.30 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0xfbbf24, fg: '#291502', rough: 0.22, metal: 0.55 }
    }
  },
  gst: {
    id: 'gst_studio',
    name: 'GST Tax Studio',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #1d1a38, #0c0a1a)',
    groundColor: 0x16142d,
    matColor: 0x0d0b1c,
    ambientColor: 0xe0e7ff,
    ambientInt: 0.52,
    sunColor: 0xf5f3ff,
    sunInt: 0.96,
    fillColor: 0x818cf8,
    fillInt: 0.38,
    rails: [0x818cf8, 0xfbbf24],
    topBarColor: 0x818cf8,
    chassis: { color: 0x25214a, rough: 0.36, metal: 0.34 },
    bezel: { color: 0x818cf8, rough: 0.24, metal: 0.54 },
    lcd: { bg: '#0a0818', border: '#818cf8', sheen: 'rgba(129,140,248,0.12)', label: '#a5b4fc', accent: '#fcd34d', stripBg: 'rgba(129,140,248,0.20)', stripFg: '#c7d2fe', toBg: 'rgba(251,191,36,0.13)', toLabel: '#fde68a', val: '#a5b4fc' },
    keys: {
      num: { bg: 0x332d63, fg: '#eef2ff', rough: 0.38, metal: 0.22 },
      op:  { bg: 0x4f46e5, fg: '#e0e7ff', rough: 0.32, metal: 0.30 },
      fn:  { bg: 0xd97706, fg: '#fef3c7', rough: 0.32, metal: 0.32 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0x818cf8, fg: '#1e1b4b', rough: 0.24, metal: 0.50 }
    }
  },
  discount: {
    id: 'discount_lab',
    name: 'Discount Price Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #331426, #160811)',
    groundColor: 0x29101f,
    matColor: 0x170811,
    ambientColor: 0xffe4e6,
    ambientInt: 0.52,
    sunColor: 0xfff1f2,
    sunInt: 0.96,
    fillColor: 0xf43f5e,
    fillInt: 0.38,
    rails: [0xf43f5e, 0x4ade80],
    topBarColor: 0xf43f5e,
    chassis: { color: 0x3d192e, rough: 0.38, metal: 0.30 },
    bezel: { color: 0xf43f5e, rough: 0.24, metal: 0.52 },
    lcd: { bg: '#14060f', border: '#f43f5e', sheen: 'rgba(244,63,94,0.12)', label: '#fda4af', accent: '#86efac', stripBg: 'rgba(244,63,94,0.20)', stripFg: '#fecdd3', toBg: 'rgba(74,222,128,0.14)', toLabel: '#bbf7d0', val: '#fb7185' },
    keys: {
      num: { bg: 0x52213d, fg: '#fff1f2', rough: 0.38, metal: 0.20 },
      op:  { bg: 0xe11d48, fg: '#ffe4e6', rough: 0.32, metal: 0.28 },
      fn:  { bg: 0x16a34a, fg: '#dcfce7', rough: 0.34, metal: 0.28 },
      clr: { bg: 0x9f1239, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0x4ade80, fg: '#052e16', rough: 0.24, metal: 0.48 }
    }
  },
  sip: {
    id: 'sip_lab',
    name: 'Wealth Growth Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #0e2e20, #06150f)',
    groundColor: 0x0b2419,
    matColor: 0x06140e,
    ambientColor: 0xd1fae5,
    ambientInt: 0.52,
    sunColor: 0xecfdf5,
    sunInt: 0.96,
    fillColor: 0x10b981,
    fillInt: 0.38,
    rails: [0x10b981, 0x38bdf8],
    topBarColor: 0x10b981,
    chassis: { color: 0x143b2a, rough: 0.36, metal: 0.34 },
    bezel: { color: 0x10b981, rough: 0.24, metal: 0.54 },
    lcd: { bg: '#04120c', border: '#10b981', sheen: 'rgba(16,185,129,0.12)', label: '#6ee7b7', accent: '#7dd3fc', stripBg: 'rgba(16,185,129,0.18)', stripFg: '#a7f3d0', toBg: 'rgba(56,189,248,0.13)', toLabel: '#bae6fd', val: '#34d399' },
    keys: {
      num: { bg: 0x1c4f39, fg: '#ecfdf5', rough: 0.38, metal: 0.20 },
      op:  { bg: 0x059669, fg: '#d1fae5', rough: 0.32, metal: 0.28 },
      fn:  { bg: 0x0284c7, fg: '#e0f2fe', rough: 0.34, metal: 0.28 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0x34d399, fg: '#022c22', rough: 0.24, metal: 0.50 }
    }
  },
  fd: {
    id: 'fd_desk',
    name: 'Fixed Deposit Desk',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #2b2416, #141009)',
    groundColor: 0x221c11,
    matColor: 0x130f09,
    ambientColor: 0xfef3c7,
    ambientInt: 0.52,
    sunColor: 0xfffbeb,
    sunInt: 0.96,
    fillColor: 0xeab308,
    fillInt: 0.36,
    rails: [0xeab308, 0x34d399],
    topBarColor: 0xeab308,
    chassis: { color: 0x362d1b, rough: 0.38, metal: 0.36 },
    bezel: { color: 0xeab308, rough: 0.22, metal: 0.60 },
    lcd: { bg: '#120e07', border: '#eab308', sheen: 'rgba(234,179,8,0.12)', label: '#fde047', accent: '#6ee7b7', stripBg: 'rgba(234,179,8,0.18)', stripFg: '#fef08a', toBg: 'rgba(52,211,153,0.13)', toLabel: '#a7f3d0', val: '#facc15' },
    keys: {
      num: { bg: 0x473b24, fg: '#fefce8', rough: 0.38, metal: 0.22 },
      op:  { bg: 0xca8a04, fg: '#fef9c3', rough: 0.30, metal: 0.36 },
      fn:  { bg: 0x059669, fg: '#d1fae5', rough: 0.32, metal: 0.30 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0xfacc15, fg: '#261b02', rough: 0.22, metal: 0.54 }
    }
  },
  split: {
    id: 'split_cafe',
    name: 'Split & Tip Cafe',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #2e1d16, #150c09)',
    groundColor: 0x241611,
    matColor: 0x140c09,
    ambientColor: 0xffedd5,
    ambientInt: 0.54,
    sunColor: 0xfff7ed,
    sunInt: 0.96,
    fillColor: 0xfb923c,
    fillInt: 0.36,
    rails: [0xfb923c, 0x38bdf8],
    topBarColor: 0xfb923c,
    chassis: { color: 0x3b241b, rough: 0.40, metal: 0.28 },
    bezel: { color: 0xfb923c, rough: 0.24, metal: 0.50 },
    lcd: { bg: '#140b08', border: '#fb923c', sheen: 'rgba(251,146,60,0.12)', label: '#fdba74', accent: '#7dd3fc', stripBg: 'rgba(251,146,60,0.18)', stripFg: '#fed7aa', toBg: 'rgba(56,189,248,0.13)', toLabel: '#bae6fd', val: '#fb923c' },
    keys: {
      num: { bg: 0x4f3125, fg: '#fff7ed', rough: 0.40, metal: 0.18 },
      op:  { bg: 0xea580c, fg: '#ffedd5', rough: 0.32, metal: 0.28 },
      fn:  { bg: 0x0284c7, fg: '#e0f2fe', rough: 0.34, metal: 0.28 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0xfb923c, fg: '#2b0f03', rough: 0.24, metal: 0.48 }
    }
  },
  margin: {
    id: 'margin_lab',
    name: 'Commerce Margin Lab',
    keyShape: 'square',
    bgCss: 'radial-gradient(circle at 30% 20%, #162436, #09101a)',
    groundColor: 0x111c2b,
    matColor: 0x09101a,
    ambientColor: 0xe0f2fe,
    ambientInt: 0.52,
    sunColor: 0xf0f9ff,
    sunInt: 0.96,
    fillColor: 0x22d3ee,
    fillInt: 0.38,
    rails: [0x22d3ee, 0x4ade80],
    topBarColor: 0x22d3ee,
    chassis: { color: 0x1b2e45, rough: 0.36, metal: 0.36 },
    bezel: { color: 0x22d3ee, rough: 0.22, metal: 0.56 },
    lcd: { bg: '#060e18', border: '#22d3ee', sheen: 'rgba(34,211,238,0.12)', label: '#67e8f9', accent: '#86efac', stripBg: 'rgba(34,211,238,0.18)', stripFg: '#a5f3fc', toBg: 'rgba(74,222,128,0.13)', toLabel: '#bbf7d0', val: '#22d3ee' },
    keys: {
      num: { bg: 0x253e5c, fg: '#f0f9ff', rough: 0.38, metal: 0.22 },
      op:  { bg: 0x0891b2, fg: '#cffafe', rough: 0.32, metal: 0.32 },
      fn:  { bg: 0x16a34a, fg: '#dcfce7', rough: 0.32, metal: 0.30 },
      clr: { bg: 0xbe123c, fg: '#ffe4e6', rough: 0.40, metal: 0.18 },
      eq:  { bg: 0x22d3ee, fg: '#04252e', rough: 0.22, metal: 0.52 }
    }
  }
};

const KEY_SIZE = 0.82;
const KEY_GAP = 0.16;
const GRID_W = 4 * KEY_SIZE + 3 * KEY_GAP;
const GRID_H = 5 * KEY_SIZE + 4 * KEY_GAP;
const PAD_X = 0.42;
const PAD_BOTTOM = 0.42;
const DISP_H = 1.48;
const TOP_H = 0.56;
const GAP_DISP = 0.34;
const BODY_W = GRID_W + PAD_X * 2;
const BODY_H = TOP_H + DISP_H + GAP_DISP + GRID_H + PAD_BOTTOM;
const BODY_D = 0.48;

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function stdMat(color, roughness = 0.75, metalness = 0.04, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function keyLabelTex(text, bgInt, fg, circular = false) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.clearRect(0, 0, 256, 256);
  ctx.fillStyle = '#' + bgInt.toString(16).padStart(6, '0');
  if (circular) {
    ctx.beginPath();
    ctx.arc(128, 128, 122, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillRect(0, 0, 256, 256);
  }

  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(255,255,255,0.18)');
  g.addColorStop(0.45, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.14)');
  ctx.fillStyle = g;
  if (circular) {
    ctx.beginPath();
    ctx.arc(128, 128, 122, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillRect(0, 0, 256, 256);
  }

  ctx.fillStyle = fg;
  const size = text.length > 1 ? 78 : 104;
  ctx.font = `700 ${size}px Inter, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 132);

  const tex = new THREE.CanvasTexture(c);
  tex.encoding = THREE.sRGBEncoding;
  tex.anisotropy = 4;
  return tex;
}

function rectKeyLabelTex(text, bgInt, fg, aspect) {
  const h = 256;
  const w = Math.max(256, Math.round(h * aspect));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#' + bgInt.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, w, h);

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(255,255,255,0.18)');
  g.addColorStop(0.45, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.16)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = fg;
  const base = text.length >= 4 ? 76 : (text.length >= 2 ? 92 : 114);
  const size = aspect > 1.7 && text.length >= 2 ? Math.min(base, 104) : base;
  ctx.font = `700 ${size}px Inter, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 4);

  const tex = new THREE.CanvasTexture(c);
  tex.encoding = THREE.sRGBEncoding;
  tex.anisotropy = 4;
  return tex;
}

// Desk prop builders

function makeBook(w, h, d, color) {
  const g = new THREE.Group();
  const pages = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, h * 0.82, d * 0.94), stdMat(0xf7f1e1, 0.85, 0));
  pages.position.x = 0.02;
  pages.castShadow = true;
  pages.receiveShadow = true;
  g.add(pages);
  const coverMat = stdMat(color, 0.65, 0.05);
  const coverGeo = new THREE.BoxGeometry(w, h * 0.14, d);
  const top = new THREE.Mesh(coverGeo, coverMat);
  top.position.y = h * 0.44;
  top.castShadow = true;
  g.add(top);
  const bot = new THREE.Mesh(coverGeo, coverMat);
  bot.position.y = -h * 0.44;
  g.add(bot);
  const spine = new THREE.Mesh(new THREE.BoxGeometry(w * 0.12, h, d), coverMat);
  spine.position.x = -w * 0.46;
  g.add(spine);
  return g;
}

function makeFigure(cfg) {
  const root = new THREE.Group();
  const skin = stdMat(cfg.skin, 0.72, 0);
  const shirt = stdMat(cfg.shirt, 0.75, 0.02);
  const pants = stdMat(cfg.pants, 0.78, 0.02);
  const hair = stdMat(cfg.hair, 0.80, 0.02);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1817 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.36, 12), shirt);
  torso.position.y = cfg.sit ? 0.22 : 0.50;
  torso.castShadow = true;
  root.add(torso);

  const head = new THREE.Group();
  head.position.y = cfg.sit ? 0.54 : 0.82;
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), skin);
  skull.castShadow = true;
  head.add(skull);

  if (cfg.helmet) {
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.175, 14, 12, 0, Math.PI, 0, Math.PI), stdMat(0xf59e0b, 0.12, 0.85));
    visor.rotation.y = -Math.PI / 2;
    head.add(visor);
  } else {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.168, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), hair);
    cap.position.y = 0.02;
    cap.rotation.x = -0.18;
    head.add(cap);
    const eyeGeo = new THREE.SphereGeometry(0.02, 8, 8);
    const eL = new THREE.Mesh(eyeGeo, eyeMat);
    eL.position.set(-0.055, 0.01, 0.145);
    const eR = new THREE.Mesh(eyeGeo, eyeMat);
    eR.position.set(0.055, 0.01, 0.145);
    head.add(eL, eR);
  }
  root.add(head);

  if (cfg.pack) {
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.14), stdMat(cfg.packColor || 0xf4a261, 0.65, 0.08));
    pack.position.set(0, cfg.sit ? 0.24 : 0.52, -0.17);
    pack.castShadow = true;
    root.add(pack);
  }

  const armGeo = new THREE.CylinderGeometry(0.042, 0.038, 0.28, 8);
  const lArm = new THREE.Group();
  lArm.position.set(-0.18, cfg.sit ? 0.34 : 0.62, 0);
  const lArmM = new THREE.Mesh(armGeo, shirt);
  lArmM.position.y = -0.11;
  lArm.add(lArmM);

  const rArm = new THREE.Group();
  rArm.position.set(0.18, cfg.sit ? 0.34 : 0.62, 0);
  const rArmM = new THREE.Mesh(armGeo, shirt);
  rArmM.position.y = -0.11;
  rArm.add(rArmM);
  root.add(lArm, rArm);

  if (cfg.wave) rArm.rotation.z = 2.45;
  else if (cfg.book) {
    lArm.rotation.x = -0.9;
    rArm.rotation.x = -0.9;
    const mini = makeBook(0.26, 0.05, 0.20, 0x3b82f6);
    mini.position.set(0, cfg.sit ? 0.24 : 0.52, 0.24);
    mini.rotation.x = 0.45;
    root.add(mini);
  } else {
    lArm.rotation.z = 0.22;
    rArm.rotation.z = -0.22;
  }

  const legGeo = new THREE.CylinderGeometry(0.052, 0.046, 0.32, 8);
  const lLeg = new THREE.Group();
  const rLeg = new THREE.Group();
  if (cfg.sit) {
    lLeg.position.set(-0.08, 0.06, 0.06);
    rLeg.position.set(0.08, 0.06, 0.06);
    const lm = new THREE.Mesh(legGeo, pants);
    lm.rotation.x = -Math.PI / 2.2;
    lm.position.set(0, -0.04, 0.14);
    lLeg.add(lm);
    const rm = new THREE.Mesh(legGeo, pants);
    rm.rotation.x = -Math.PI / 2.2;
    rm.position.set(0, -0.04, 0.14);
    rLeg.add(rm);
  } else {
    lLeg.position.set(-0.08, 0.32, 0);
    rLeg.position.set(0.08, 0.32, 0);
    const lm = new THREE.Mesh(legGeo, pants);
    lm.position.y = -0.16;
    lLeg.add(lm);
    const rm = new THREE.Mesh(legGeo, pants);
    rm.position.y = -0.16;
    rLeg.add(rm);
  }
  root.add(lLeg, rLeg);
  root.scale.setScalar(cfg.scale);

  return { root, head, lArm, rArm, lLeg, rLeg };
}

function makePlant() {
  const g = new THREE.Group();
  const potMat = stdMat(0xc96f4b, 0.82, 0.02);
  const leafA = stdMat(0x4d9078, 0.72, 0.02);
  const leafB = stdMat(0x6ab08c, 0.72, 0.02);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.17, 0.32, 12), potMat);
  pot.position.y = 0.16;
  pot.castShadow = true;
  g.add(pot);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.06, 12), potMat);
  rim.position.y = 0.32;
  g.add(rim);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), i % 2 === 0 ? leafA : leafB);
    leaf.scale.set(0.7, 1.5, 0.7);
    leaf.position.set(Math.cos(a) * 0.10, 0.45, Math.sin(a) * 0.10);
    leaf.rotation.z = -Math.cos(a) * 0.35;
    leaf.rotation.x = Math.sin(a) * 0.35;
    g.add(leaf);
  }
  return g;
}

function makeMug(cupColor = 0xf4f1ea, brewColor = 0x4a2c1d) {
  const g = new THREE.Group();
  const cupMat = stdMat(cupColor, 0.35, 0.08);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.28, 14), cupMat);
  cup.position.y = 0.14;
  cup.castShadow = true;
  g.add(cup);
  const brew = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.02, 12), stdMat(brewColor, 0.25, 0.05));
  brew.position.y = 0.265;
  g.add(brew);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 12, Math.PI), cupMat);
  handle.position.set(0.16, 0.14, 0);
  handle.rotation.z = -Math.PI / 2;
  g.add(handle);
  return g;
}

function makePencil() {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.15, 6), stdMat(0xf5b700, 0.65, 0.05));
  shaft.castShadow = true;
  g.add(shaft);
  const wood = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 6), stdMat(0xe8c79d, 0.78, 0));
  wood.position.y = 0.665;
  g.add(wood);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.06, 6), stdMat(0x222222, 0.5, 0.1));
  tip.position.y = 0.74;
  g.add(tip);
  const eraser = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.11, 8), stdMat(0xf28482, 0.85, 0));
  eraser.position.y = -0.63;
  g.add(eraser);
  return g;
}

function makeStickyPad(color = 0xfef08a) {
  const g = new THREE.Group();
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, 0.76), stdMat(color, 0.82, 0));
  block.position.y = 0.07;
  block.castShadow = true;
  g.add(block);
  const topLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.02, 0.76), stdMat(color, 0.82, 0));
  topLeaf.position.set(0.02, 0.16, -0.02);
  topLeaf.rotation.x = -0.08;
  g.add(topLeaf);
  return g;
}

function makeRuler() {
  const g = new THREE.Group();
  const wood = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.06, 0.34), stdMat(0xdcb98a, 0.7, 0.02));
  wood.position.y = 0.03;
  wood.castShadow = true;
  g.add(wood);
  for (let i = -4; i <= 4; i++) {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.066, 0.12), stdMat(0x3b2c1a, 0.8, 0));
    tick.position.set(i * 0.22, 0.032, 0.10);
    g.add(tick);
  }
  return g;
}

function makePaperPlane(color = 0xffffff) {
  const geom = new THREE.BufferGeometry();
  const verts = new Float32Array([
    0, 0, 0.35,   -0.28, 0.06, -0.22,   0, -0.02, -0.18,
    0, 0, 0.35,    0, -0.02, -0.18,     0.28, 0.06, -0.22,
    0, 0, 0.35,    0, -0.02, -0.18,     0, -0.10, -0.20
  ]);
  geom.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geom.computeVertexNormals();
  const mesh = new THREE.Mesh(geom, stdMat(color, 0.7, 0.02, { side: THREE.DoubleSide }));
  mesh.castShadow = true;
  return mesh;
}

// Theme prop builders
function makeLunarLander() {
  const g = new THREE.Group();
  const gold = stdMat(0xd4a024, 0.32, 0.78);
  const silver = stdMat(0xcbd5e1, 0.35, 0.62);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.34, 8), gold);
  base.position.y = 0.44;
  base.castShadow = true;
  g.add(base);
  const cabin = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 1), silver);
  cabin.position.y = 0.82;
  cabin.castShadow = true;
  g.add(cabin);
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.06), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  win.position.set(0, 0.84, 0.34);
  g.add(win);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.56, 6), silver);
    leg.position.set(Math.cos(a) * 0.48, 0.22, Math.sin(a) * 0.48);
    leg.rotation.z = -Math.cos(a) * 0.45;
    leg.rotation.x = Math.sin(a) * 0.45;
    g.add(leg);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.04, 8), gold);
    pad.position.set(Math.cos(a) * 0.62, 0.02, Math.sin(a) * 0.62);
    g.add(pad);
  }
  return g;
}

function makeLunarRover() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.24, 0.68), stdMat(0xd9dde6, 0.35, 0.55));
  body.position.y = 0.28;
  body.castShadow = true;
  g.add(body);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 6), stdMat(0x94a3b8, 0.35, 0.7));
  mast.position.set(0.32, 0.58, 0);
  g.add(mast);
  const camHead = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.26), stdMat(0xf59e0b, 0.3, 0.6));
  camHead.position.set(0.32, 0.80, 0);
  g.add(camHead);
  const wMat = stdMat(0x1f2937, 0.6, 0.3);
  [[-0.38, 0.15, 0.38], [0.38, 0.15, 0.38], [-0.38, 0.15, -0.38], [0.38, 0.15, -0.38]].forEach(([x, y, z]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 10), wMat);
    w.rotation.x = Math.PI / 2;
    w.position.set(x, y, z);
    g.add(w);
  });
  return g;
}

function makeMoonFlag() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.05, 6), stdMat(0xe2e8f0, 0.3, 0.7));
  pole.position.y = 0.525;
  pole.castShadow = true;
  g.add(pole);
  const flag = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.02), stdMat(0xf59e0b, 0.5, 0.1));
  flag.position.set(0.28, 0.85, 0);
  flag.castShadow = true;
  g.add(flag);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.57, 0.10, 0.025), stdMat(0x1d4ed8, 0.5, 0.1));
  stripe.position.set(0.28, 0.85, 0);
  g.add(stripe);
  return g;
}

function makeRadarDish() {
  const g = new THREE.Group();
  const metal = stdMat(0x94a3b8, 0.35, 0.65);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.72, 8), metal);
  pole.position.y = 0.36;
  pole.castShadow = true;
  g.add(pole);
  const head = new THREE.Group();
  head.position.y = 0.76;
  const dish = new THREE.Mesh(new THREE.ConeGeometry(0.44, 0.22, 16, 1, true), stdMat(0xe2e8f0, 0.3, 0.5, { side: THREE.DoubleSide }));
  dish.rotation.x = Math.PI * 0.72;
  head.add(dish);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
  beacon.position.set(0, 0.12, 0.14);
  head.add(beacon);
  g.add(head);
  return { root: g, head };
}

function makeCrater(r) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.18, 6, 16), stdMat(0x6e737f, 0.95, 0.02));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.02;
  ring.receiveShadow = true;
  return ring;
}

function makeKoiFish(bodyCol = 0xf97316, spotCol = 0xffffff) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), stdMat(bodyCol, 0.35, 0.08));
  body.scale.set(0.65, 0.55, 1.85);
  g.add(body);
  const spot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), stdMat(spotCol, 0.35, 0.05));
  spot.scale.set(0.65, 0.58, 0.95);
  spot.position.set(0, 0.02, 0.05);
  g.add(spot);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.28, 4), stdMat(bodyCol, 0.4, 0.05));
  tail.rotation.x = Math.PI / 2;
  tail.scale.set(0.3, 1, 1);
  tail.position.z = -0.36;
  g.add(tail);
  return g;
}

function makeToriiGate() {
  const g = new THREE.Group();
  const red = stdMat(0xc93b2b, 0.52, 0.06);
  const dark = stdMat(0x262220, 0.58, 0.08);
  [-0.55, 0.55].forEach((px) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 1.38, 10), red);
    col.position.set(px, 0.69, 0);
    col.castShadow = true;
    g.add(col);
  });
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.14, 0.22), dark);
  topBar.position.y = 1.40;
  topBar.castShadow = true;
  g.add(topBar);
  const subBar = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.10, 0.14), red);
  subBar.position.y = 1.16;
  g.add(subBar);
  return g;
}

function makeStoneLantern() {
  const g = new THREE.Group();
  const stone = stdMat(0x9ca3af, 0.88, 0.02);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.18, 6), stone);
  base.position.y = 0.09;
  g.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.42, 6), stone);
  post.position.y = 0.36;
  g.add(post);
  const glow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
  glow.position.y = 0.68;
  g.add(glow);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.24, 6), stone);
  roof.position.y = 0.90;
  roof.castShadow = true;
  g.add(roof);
  return g;
}

function makeZenStones() {
  const g = new THREE.Group();
  [[0.34, 0.14, 0.07, 0x6b7280], [0.24, 0.11, 0.19, 0x9ca3af], [0.15, 0.09, 0.29, 0x4b5563]].forEach(([r, h, y, col]) => {
    const st = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), stdMat(col, 0.72, 0.04));
    st.scale.set(1, h / r, 0.9);
    st.position.y = y;
    st.castShadow = true;
    g.add(st);
  });
  return g;
}

function makeLilyPad(withLotus = false) {
  const g = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.03, 14, 1, false, 0.2, Math.PI * 1.85), stdMat(0x4b8f5e, 0.65, 0.02));
  pad.position.y = 0.03;
  g.add(pad);
  if (withLotus) {
    const petalMat = stdMat(0xf9a8d4, 0.55, 0.02);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), petalMat);
      p.scale.set(0.65, 1.25, 0.45);
      p.position.set(Math.cos(a) * 0.10, 0.10, Math.sin(a) * 0.10);
      p.rotation.z = -Math.cos(a) * 0.45;
      p.rotation.x = Math.sin(a) * 0.45;
      g.add(p);
    }
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), stdMat(0xfacc15, 0.5, 0));
    core.position.y = 0.11;
    g.add(core);
  }
  return g;
}

function makeBonsai() {
  const g = new THREE.Group();
  const tray = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.22, 0.80), stdMat(0x52634c, 0.62, 0.05));
  tray.position.y = 0.11;
  tray.castShadow = true;
  g.add(tray);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.62, 8), stdMat(0x6b4c35, 0.85, 0.02));
  trunk.position.set(-0.05, 0.50, 0);
  trunk.rotation.z = -0.22;
  g.add(trunk);
  const leafA = stdMat(0x4b7d4c, 0.78, 0.02);
  const leafB = stdMat(0x6b9e5e, 0.78, 0.02);
  [[-0.18, 0.86, 0, 0.34], [0.22, 0.94, 0.06, 0.30], [0.02, 1.08, 0, 0.38]].forEach(([x, y, z, r], i) => {
    const pad = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), i % 2 === 0 ? leafA : leafB);
    pad.scale.set(1, 0.52, 0.85);
    pad.position.set(x, y, z);
    pad.castShadow = true;
    g.add(pad);
  });
  return g;
}

function makeArcadeCabinet() {
  const g = new THREE.Group();
  const bodyMat = stdMat(0x1e1636, 0.35, 0.45);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.45, 0.82), bodyMat);
  base.position.y = 0.725;
  base.castShadow = true;
  g.add(base);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.54), new THREE.MeshBasicMaterial({ color: 0x38f6ff }));
  screen.position.set(0, 0.98, 0.42);
  g.add(screen);
  const marquee = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.18, 0.06), new THREE.MeshBasicMaterial({ color: 0xec4899 }));
  marquee.position.set(0, 1.38, 0.42);
  g.add(marquee);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.12, 0.36), stdMat(0x2d2252, 0.3, 0.4));
  deck.position.set(0, 0.62, 0.52);
  g.add(deck);
  const stick = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
  stick.position.set(-0.22, 0.74, 0.56);
  g.add(stick);
  return g;
}

function makeGamepad() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.16, 0.62), stdMat(0x1f1938, 0.35, 0.4));
  body.position.y = 0.08;
  body.castShadow = true;
  g.add(body);
  const d1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.10), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
  d1.position.set(-0.38, 0.18, 0);
  const d2 = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.05, 0.28), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
  d2.position.set(-0.38, 0.18, 0);
  g.add(d1, d2);
  const bA = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 10), new THREE.MeshBasicMaterial({ color: 0xec4899 }));
  bA.position.set(0.32, 0.18, 0.08);
  const bB = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 10), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
  bB.position.set(0.48, 0.18, -0.06);
  g.add(bA, bB);
  return g;
}

function makeSynthSpeaker() {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.96, 0.62), stdMat(0x1e1636, 0.38, 0.42));
  box.position.y = 0.48;
  box.castShadow = true;
  g.add(box);
  const woofer = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.04, 8, 16), new THREE.MeshBasicMaterial({ color: 0xec4899 }));
  woofer.position.set(0, 0.34, 0.32);
  const tweeter = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 8, 14), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
  tweeter.position.set(0, 0.72, 0.32);
  g.add(woofer, tweeter);
  return g;
}

function makeNeonPalm() {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 1.35, 8), stdMat(0x3b1d5e, 0.4, 0.3));
  trunk.position.y = 0.675;
  trunk.rotation.z = 0.12;
  trunk.castShadow = true;
  g.add(trunk);
  const frondMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0891b2, emissiveIntensity: 0.45, roughness: 0.3 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.75, 4), frondMat);
    f.position.set(-0.08 + Math.cos(a) * 0.32, 1.32, Math.sin(a) * 0.32);
    f.rotation.z = -Math.cos(a) * 1.15;
    f.rotation.x = Math.sin(a) * 1.15;
    g.add(f);
  }
  return g;
}

function makeCyberBot(accentColor = 0x22d3ee) {
  const root = new THREE.Group();
  const bodyMat = stdMat(0x22283a, 0.35, 0.55);
  const glowMat = new THREE.MeshBasicMaterial({ color: accentColor });
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.32), bodyMat);
  torso.position.y = 0.48;
  torso.castShadow = true;
  root.add(torso);
  const head = new THREE.Group();
  head.position.y = 0.86;
  head.add(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.34), bodyMat));
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.04), glowMat);
  visor.position.set(0, 0.01, 0.165);
  head.add(visor);
  root.add(head);
  const lArm = new THREE.Group();
  lArm.position.set(-0.27, 0.58, 0);
  const lM = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.32, 0.10), bodyMat);
  lM.position.y = -0.12;
  lArm.add(lM);
  const rArm = new THREE.Group();
  rArm.position.set(0.27, 0.58, 0);
  const rM = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.32, 0.10), bodyMat);
  rM.position.y = -0.12;
  rArm.add(rM);
  root.add(lArm, rArm);
  const lLeg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.14), bodyMat);
  lLeg.position.set(-0.11, 0.13, 0);
  const rLeg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.14), bodyMat);
  rLeg.position.set(0.11, 0.13, 0);
  root.add(lLeg, rLeg);
  return { root, head, lArm, rArm, lLeg, rLeg };
}

function makeToyBrick(w, h, d, color, studsX = 2, studsZ = 2) {
  const g = new THREE.Group();
  const mat = stdMat(color, 0.22, 0.04);
  const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  box.position.y = h / 2;
  box.castShadow = true;
  box.receiveShadow = true;
  g.add(box);
  const studGeo = new THREE.CylinderGeometry(0.10, 0.10, 0.07, 10);
  for (let ix = 0; ix < studsX; ix++) {
    for (let iz = 0; iz < studsZ; iz++) {
      const s = new THREE.Mesh(studGeo, mat);
      const sx = studsX === 1 ? 0 : -w / 2 + (w / studsX) * (ix + 0.5);
      const sz = studsZ === 1 ? 0 : -d / 2 + (d / studsZ) * (iz + 0.5);
      s.position.set(sx, h + 0.035, sz);
      g.add(s);
    }
  }
  return g;
}

function makeBrickCar() {
  const g = new THREE.Group();
  g.add(makeToyBrick(1.35, 0.26, 0.72, 0xdc2626, 4, 2));
  const cab = makeToyBrick(0.68, 0.28, 0.64, 0xfacc15, 2, 2);
  cab.position.set(-0.08, 0.26, 0);
  g.add(cab);
  const wheelMat = stdMat(0x1f2937, 0.65, 0.05);
  [[-0.42, 0.14, 0.39], [0.42, 0.14, 0.39], [-0.42, 0.14, -0.39], [0.42, 0.14, -0.39]].forEach(([x, y, z]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 12), wheelMat);
    w.rotation.x = Math.PI / 2;
    w.position.set(x, y, z);
    g.add(w);
  });
  return g;
}

function makeBrickTrain() {
  const g = new THREE.Group();
  g.add(makeToyBrick(1.6, 0.32, 0.78, 0x2563eb, 4, 2));
  const cab = makeToyBrick(0.65, 0.52, 0.72, 0xdc2626, 2, 2);
  cab.position.set(-0.42, 0.32, 0);
  g.add(cab);
  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.10, 0.36, 10), stdMat(0xfacc15, 0.24, 0.04));
  stack.position.set(0.45, 0.50, 0);
  g.add(stack);
  return g;
}

function makeToyBalloon() {
  const g = new THREE.Group();
  const env = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), stdMat(0xf97316, 0.3, 0.04));
  env.position.y = 0.65;
  env.castShadow = true;
  g.add(env);
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 8, 16), stdMat(0x2563eb, 0.3, 0.04));
  stripe.rotation.x = Math.PI / 2;
  stripe.position.y = 0.65;
  g.add(stripe);
  const basket = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.26), stdMat(0x92400e, 0.7, 0));
  basket.position.y = 0.05;
  g.add(basket);
  return g;
}

function makeGear(radius, teeth, thick, color = 0xc9963b) {
  const g = new THREE.Group();
  const mat = stdMat(color, 0.28, 0.76);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, thick, 18), mat);
  disc.castShadow = true;
  g.add(disc);
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.32, radius * 0.32, thick + 0.02, 12), stdMat(0x2b1b12, 0.5, 0.3));
  g.add(hole);
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const t = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.26, thick, radius * 0.22), mat);
    t.position.set(Math.cos(a) * (radius + radius * 0.08), 0, Math.sin(a) * (radius + radius * 0.08));
    t.rotation.y = -a;
    g.add(t);
  }
  return g;
}

function makeBrassCompass() {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.50, 0.14, 18), stdMat(0xc9963b, 0.25, 0.8));
  ring.position.y = 0.07;
  ring.castShadow = true;
  g.add(ring);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 0.15, 16), stdMat(0xfef3c7, 0.6, 0.05));
  dial.position.y = 0.075;
  g.add(dial);
  const needle = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.07), stdMat(0xb91c1c, 0.35, 0.4));
  needle.position.y = 0.16;
  needle.rotation.y = 0.6;
  g.add(needle);
  return g;
}

function makeMiniAirship() {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), stdMat(0xb88635, 0.38, 0.55));
  hull.scale.set(1.85, 0.85, 0.85);
  hull.position.y = 0.42;
  hull.castShadow = true;
  g.add(hull);
  const gondola = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.22), stdMat(0x5c3621, 0.6, 0.2));
  gondola.position.y = 0.04;
  g.add(gondola);
  return g;
}

function makeBrassTelescope() {
  const g = new THREE.Group();
  const brass = stdMat(0xc9963b, 0.26, 0.78);
  const wood = stdMat(0x4a2c18, 0.68, 0.08);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 6), wood);
    leg.position.set(Math.cos(a) * 0.22, 0.38, Math.sin(a) * 0.22);
    leg.rotation.z = -Math.cos(a) * 0.32;
    leg.rotation.x = Math.sin(a) * 0.32;
    g.add(leg);
  }
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.07, 1.18, 12), brass);
  tube.position.set(0, 0.86, 0);
  tube.rotation.z = Math.PI * 0.38;
  tube.castShadow = true;
  g.add(tube);
  return g;
}

function makeEdisonTube() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.26, 12), stdMat(0xb88635, 0.28, 0.75));
  base.position.y = 0.13;
  base.castShadow = true;
  g.add(base);
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.19, 0.62, 14),
    new THREE.MeshStandardMaterial({ color: 0xffedd5, transparent: true, opacity: 0.38, roughness: 0.1, metalness: 0.1 })
  );
  glass.position.y = 0.56;
  g.add(glass);
  const filament = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), new THREE.MeshBasicMaterial({ color: 0xff9f1c }));
  filament.position.y = 0.54;
  g.add(filament);
  return g;
}

function makeSnowPine(scale = 1) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.35, 8), stdMat(0x5c3a21, 0.85, 0));
  trunk.position.y = 0.175;
  g.add(trunk);
  const pineMat = stdMat(0x2d6a4f, 0.8, 0);
  const snowMat = stdMat(0xffffff, 0.7, 0);
  [[0.46, 0.58, 0.52], [0.36, 0.52, 0.86], [0.24, 0.42, 1.16]].forEach(([r, h, y]) => {
    const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), pineMat);
    c.position.y = y;
    c.castShadow = true;
    g.add(c);
    const s = new THREE.Mesh(new THREE.ConeGeometry(r * 0.62, h * 0.42, 8), snowMat);
    s.position.y = y + h * 0.29;
    g.add(s);
  });
  g.scale.setScalar(scale);
  return g;
}

function makeCampfire() {
  const g = new THREE.Group();
  const logMat = stdMat(0x5c3a21, 0.85, 0);
  for (let i = 0; i < 3; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.68, 6), logMat);
    log.rotation.z = Math.PI / 2;
    log.rotation.y = (i / 3) * Math.PI;
    log.position.y = 0.06;
    g.add(log);
  }
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.46, 6), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
  flame.position.y = 0.28;
  g.add(flame);
  const core = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.28, 6), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
  core.position.y = 0.22;
  g.add(core);
  return { root: g, flame };
}

function makeGiftBox(boxColor = 0xdc2626, ribbonColor = 0xfacc15) {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.56), stdMat(boxColor, 0.55, 0.05));
  box.position.y = 0.22;
  box.castShadow = true;
  g.add(box);
  const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.46, 0.10), stdMat(ribbonColor, 0.4, 0.1));
  r1.position.y = 0.22;
  const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.46, 0.58), stdMat(ribbonColor, 0.4, 0.1));
  r2.position.y = 0.22;
  g.add(r1, r2);
  return g;
}

function makeSnowman() {
  const root = new THREE.Group();
  const snow = stdMat(0xffffff, 0.72, 0);
  const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), snow);
  b1.position.y = 0.26;
  b1.castShadow = true;
  root.add(b1);
  const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), snow);
  b2.position.y = 0.62;
  b2.castShadow = true;
  root.add(b2);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 14), stdMat(0xdc2626, 0.7, 0));
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.78;
  root.add(scarf);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), snow);
  head.position.y = 0.92;
  root.add(head);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 6), stdMat(0xf97316, 0.6, 0));
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0.92, 0.17);
  root.add(nose);
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.20, 10), stdMat(0x1f2937, 0.65, 0.05));
  hat.position.y = 1.12;
  root.add(hat);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 10), stdMat(0x1f2937, 0.65, 0.05));
  brim.position.y = 1.03;
  root.add(brim);
  return root;
}

function makeMiniCabin() {
  const g = new THREE.Group();
  const walls = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.76, 0.96), stdMat(0x7f4f24, 0.78, 0.02));
  walls.position.y = 0.38;
  walls.castShadow = true;
  g.add(walls);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.56, 4), stdMat(0xf8fafc, 0.65, 0));
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 1.02;
  roof.castShadow = true;
  g.add(roof);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.26), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
  win.position.set(0.26, 0.42, 0.49);
  g.add(win);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.46, 0.04), stdMat(0x4a2c18, 0.8, 0));
  door.position.set(-0.22, 0.23, 0.48);
  g.add(door);
  return g;
}

// Currency station props
function makeGoldBar() {
  const g = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.24, 4), stdMat(0xf5b700, 0.22, 0.86));
  g.rotation.y = Math.PI / 4;
  g.scale.set(1.85, 1, 0.85);
  g.position.y = 0.12;
  g.castShadow = true;
  return g;
}

function makeCoinStack(count, color = 0xfacc15) {
  const g = new THREE.Group();
  const mat = stdMat(color, 0.24, 0.82);
  for (let i = 0; i < count; i++) {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.075, 16), mat);
    coin.position.set((Math.sin(i * 1.9) * 0.025), 0.04 + i * 0.082, (Math.cos(i * 1.4) * 0.025));
    coin.castShadow = true;
    g.add(coin);
  }
  return g;
}

function makeCashBundle() {
  const g = new THREE.Group();
  const bills = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.28, 0.56), stdMat(0x2e8b57, 0.72, 0.04));
  bills.position.y = 0.14;
  bills.castShadow = true;
  g.add(bills);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.295, 0.58), stdMat(0xf5b700, 0.35, 0.4));
  band.position.y = 0.14;
  g.add(band);
  return g;
}

function makeForexGlobe() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.14, 14), stdMat(0xd4a348, 0.26, 0.8));
  base.position.y = 0.07;
  g.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.035, 8, 22), stdMat(0xd4a348, 0.26, 0.8));
  ring.position.y = 0.64;
  g.add(ring);
  const orb = new THREE.Group();
  orb.position.y = 0.64;
  const ocean = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 14), stdMat(0x1d4ed8, 0.35, 0.15));
  ocean.castShadow = true;
  orb.add(ocean);
  const landMat = stdMat(0x22c55e, 0.65, 0.05);
  [[0.36, 0.12, 0.14], [-0.34, 0.18, -0.12], [0.05, -0.20, 0.35]].forEach(([x, y, z]) => {
    const patch = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), landMat);
    patch.position.set(x, y, z);
    orb.add(patch);
  });
  g.add(orb);
  return { root: g, orb };
}

function makeVaultDoor() {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.05, 0.32), stdMat(0x334155, 0.32, 0.72));
  frame.position.y = 0.525;
  frame.castShadow = true;
  g.add(frame);
  const wheel = new THREE.Group();
  wheel.position.set(0, 0.54, 0.20);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 8, 16), stdMat(0xf5b700, 0.22, 0.85));
  wheel.add(rim);
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.54, 6), stdMat(0xf5b700, 0.22, 0.85));
    spoke.rotation.z = (i / 4) * Math.PI;
    wheel.add(spoke);
  }
  g.add(wheel);
  return { root: g, wheel };
}

// Birthday station props
function makeBirthdayCake() {
  const g = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.70, 0.06, 20), stdMat(0xfef3c7, 0.25, 0.4));
  plate.position.y = 0.03;
  g.add(plate);

  const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.56, 0.42, 20), stdMat(0xf472b6, 0.52, 0.04));
  tier1.position.y = 0.27;
  tier1.castShadow = true;
  g.add(tier1);

  const icing1 = new THREE.Mesh(new THREE.CylinderGeometry(0.555, 0.555, 0.10, 20), stdMat(0xfff1f2, 0.45, 0.02));
  icing1.position.y = 0.46;
  g.add(icing1);

  const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.34, 18), stdMat(0xc084fc, 0.50, 0.04));
  tier2.position.y = 0.67;
  tier2.castShadow = true;
  g.add(tier2);

  const icing2 = new THREE.Mesh(new THREE.CylinderGeometry(0.375, 0.375, 0.08, 18), stdMat(0xfef08a, 0.42, 0.04));
  icing2.position.y = 0.83;
  g.add(icing2);

  const flames = [];
  [[-0.14, 0.06], [0, -0.10], [0.14, 0.06]].forEach(([cx, cz], idx) => {
    const candleCol = idx === 0 ? 0x38bdf8 : (idx === 1 ? 0xfacc15 : 0xfb7185);
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.24, 8), stdMat(candleCol, 0.4, 0.05));
    candle.position.set(cx, 0.99, cz);
    g.add(candle);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.13, 6), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
    flame.position.set(cx, 1.17, cz);
    g.add(flame);
    flames.push(flame);
  });
  return { root: g, flames };
}

function makePartyBalloon(color = 0xf472b6) {
  const g = new THREE.Group();
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), stdMat(color, 0.22, 0.15));
  bulb.scale.set(0.92, 1.12, 0.92);
  bulb.position.y = 0.62;
  bulb.castShadow = true;
  g.add(bulb);
  const knot = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.09, 6), stdMat(color, 0.3, 0.1));
  knot.position.y = 0.20;
  g.add(knot);
  const str = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.55, 4), stdMat(0xfef3c7, 0.7, 0));
  str.position.y = -0.10;
  g.add(str);
  return g;
}

function makePartyHat(baseColor = 0xec4899, pomColor = 0xfacc15) {
  const g = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.30, 0.68, 14), stdMat(baseColor, 0.45, 0.08));
  cone.position.y = 0.34;
  cone.castShadow = true;
  g.add(cone);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.04, 8, 16), stdMat(pomColor, 0.5, 0.05));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.04;
  g.add(rim);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), stdMat(pomColor, 0.6, 0.02));
  pom.position.y = 0.71;
  g.add(pom);
  return g;
}

// Units lab props
function makeBalanceScale() {
  const g = new THREE.Group();
  const brass = stdMat(0xd4a348, 0.26, 0.78);
  const dark = stdMat(0x1e293b, 0.45, 0.5);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.12, 16), dark);
  base.position.y = 0.06;
  base.castShadow = true;
  g.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.88, 10), brass);
  post.position.y = 0.50;
  post.castShadow = true;
  g.add(post);
  const beam = new THREE.Group();
  beam.position.y = 0.90;
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.055, 0.055), brass);
  bar.castShadow = true;
  beam.add(bar);
  [-0.52, 0.52].forEach((px) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 6), brass);
    rod.position.set(px, -0.18, 0);
    beam.add(rod);
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.16, 0.06, 14), brass);
    pan.position.set(px, -0.37, 0);
    pan.castShadow = true;
    beam.add(pan);
  });
  g.add(beam);
  return { root: g, beam };
}

function makeWeightCylinder(scale = 1, color = 0xd4a348) {
  const g = new THREE.Group();
  const mat = stdMat(color, 0.28, 0.76);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.42, 16), mat);
  body.position.y = 0.21;
  body.castShadow = true;
  g.add(body);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.10, 12), mat);
  neck.position.y = 0.46;
  g.add(neck);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), mat);
  knob.position.y = 0.54;
  g.add(knob);
  g.scale.setScalar(scale);
  return g;
}

function makeTapeMeasure() {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.24, 18), stdMat(0xf97316, 0.32, 0.14));
  shell.rotation.x = Math.PI / 2;
  shell.position.y = 0.42;
  shell.castShadow = true;
  g.add(shell);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.26, 14), stdMat(0x1e293b, 0.45, 0.35));
  hub.rotation.x = Math.PI / 2;
  hub.position.y = 0.42;
  g.add(hub);
  const tape = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.02, 0.14), stdMat(0xfacc15, 0.35, 0.2));
  tape.position.set(0.62, 0.02, 0);
  g.add(tape);
  return g;
}

function makeThermometer() {
  const g = new THREE.Group();
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.13, 1.35, 14),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42, roughness: 0.12, metalness: 0.1 })
  );
  glass.position.y = 0.88;
  glass.castShadow = true;
  g.add(glass);
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 0.35, roughness: 0.22, metalness: 0.2 })
  );
  bulb.position.y = 0.24;
  bulb.castShadow = true;
  g.add(bulb);
  const mercury = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.92, 10),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e })
  );
  mercury.position.y = 0.72;
  g.add(mercury);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 12), stdMat(0x94a3b8, 0.28, 0.75));
  cap.position.y = 1.56;
  g.add(cap);
  return g;
}

function makePlotGrid() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.10, 1.18), stdMat(0x1e563f, 0.75, 0.05));
  base.position.y = 0.05;
  base.castShadow = true;
  g.add(base);
  const lineMat = stdMat(0xfbbf24, 0.4, 0.2);
  [-0.36, 0, 0.36].forEach((offset) => {
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.02, 0.03), lineMat);
    hBar.position.set(0, 0.11, offset);
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 1.12), lineMat);
    vBar.position.set(offset, 0.11, 0);
    g.add(hBar, vBar);
  });
  [[-0.54, -0.54], [0.54, -0.54], [-0.54, 0.54], [0.54, 0.54]].forEach(([px, pz]) => {
    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.32, 8), stdMat(0xf97316, 0.4, 0.15));
    stake.position.set(px, 0.22, pz);
    g.add(stake);
  });
  return g;
}

function makeBeaker(liquidColor = 0x2dd4bf, fillRatio = 0.62) {
  const g = new THREE.Group();
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.34, 0.96, 16),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.32, roughness: 0.1, metalness: 0.1 })
  );
  glass.position.y = 0.48;
  glass.castShadow = true;
  g.add(glass);
  const liqH = 0.84 * fillRatio;
  const liquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.30, liqH, 16),
    new THREE.MeshStandardMaterial({ color: liquidColor, emissive: liquidColor, emissiveIntensity: 0.28, roughness: 0.22, metalness: 0.1 })
  );
  liquid.position.y = 0.06 + liqH / 2;
  g.add(liquid);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 8, 20), stdMat(0xbae6fd, 0.2, 0.4));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.96;
  g.add(rim);
  return g;
}

function makeHourglass(sandColor = 0xfbbf24) {
  const g = new THREE.Group();
  const capMat = stdMat(0xd97706, 0.28, 0.72);
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xe0e7ff, transparent: true, opacity: 0.34, roughness: 0.12, metalness: 0.12 });
  const sandMat = new THREE.MeshStandardMaterial({ color: sandColor, emissive: sandColor, emissiveIntensity: 0.28, roughness: 0.5 });
  const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.10, 16), capMat);
  botCap.position.y = 0.05;
  botCap.castShadow = true;
  g.add(botCap);
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.36, 0.10, 16), capMat);
  topCap.position.y = 1.15;
  topCap.castShadow = true;
  g.add(topCap);
  const lowerGlass = new THREE.Mesh(new THREE.ConeGeometry(0.30, 0.52, 16), glassMat);
  lowerGlass.position.y = 0.36;
  g.add(lowerGlass);
  const upperGlass = new THREE.Mesh(new THREE.ConeGeometry(0.30, 0.52, 16), glassMat);
  upperGlass.rotation.z = Math.PI;
  upperGlass.position.y = 0.84;
  g.add(upperGlass);
  const lowerSand = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.28, 14), sandMat);
  lowerSand.position.y = 0.24;
  g.add(lowerSand);
  const upperSand = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.20, 14), sandMat);
  upperSand.rotation.z = Math.PI;
  upperSand.position.y = 0.72;
  g.add(upperSand);
  [-0.28, 0.28].forEach((px) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.06, 8), capMat);
    rod.position.set(px, 0.60, 0);
    g.add(rod);
  });
  return g;
}

function makeSpeedDial(accent = 0xef4444) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.50, 0.14, 20), stdMat(0x1e1b22, 0.38, 0.45));
  base.position.y = 0.07;
  base.castShadow = true;
  g.add(base);
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 0.04, 20), stdMat(0x0b0a0e, 0.5, 0.1));
  face.position.y = 0.15;
  g.add(face);
  const arc = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.032, 8, 20, Math.PI * 1.35),
    new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.45, roughness: 0.25 })
  );
  arc.rotation.x = Math.PI / 2;
  arc.rotation.z = 0.85;
  arc.position.y = 0.18;
  g.add(arc);
  const needle = new THREE.Mesh(
    new THREE.BoxGeometry(0.30, 0.025, 0.045),
    new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xf97316, emissiveIntensity: 0.5 })
  );
  needle.position.set(0.08, 0.20, -0.04);
  needle.rotation.y = 0.45;
  g.add(needle);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 12), stdMat(0xe2e8f0, 0.25, 0.7));
  hub.position.y = 0.19;
  g.add(hub);
  return g;
}

function makeServerTower(ledColor = 0x84cc16) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.12, 0.58), stdMat(0x11221b, 0.36, 0.48));
  body.position.y = 0.56;
  body.castShadow = true;
  g.add(body);
  const ledMat = new THREE.MeshStandardMaterial({ color: ledColor, emissive: ledColor, emissiveIntensity: 0.65, roughness: 0.2 });
  [0.24, 0.46, 0.68, 0.90].forEach((ly) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.045, 0.03), ledMat);
    bar.position.set(0, ly, 0.295);
    g.add(bar);
  });
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.62), stdMat(0x1f3a30, 0.3, 0.55));
  topCap.position.y = 1.14;
  g.add(topCap);
  return g;
}

function makePressureTank(color = 0x22d3ee) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.88, 16), stdMat(0x1e3a4c, 0.32, 0.58));
  body.position.y = 0.52;
  body.castShadow = true;
  g.add(body);
  const topDome = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), stdMat(0x1e3a4c, 0.32, 0.58));
  topDome.position.y = 0.96;
  g.add(topDome);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.035, 8, 20), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.45, roughness: 0.25 }));
  band.rotation.x = Math.PI / 2;
  band.position.y = 0.62;
  g.add(band);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 16), stdMat(0xf8fafc, 0.3, 0.2));
  dial.rotation.x = Math.PI / 2;
  dial.position.set(0, 0.82, 0.33);
  g.add(dial);
  return g;
}

function makeDynamoCoil(color = 0xfbbf24) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.14, 18), stdMat(0x2a2117, 0.4, 0.5));
  base.position.y = 0.07;
  base.castShadow = true;
  g.add(base);
  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.96, 16),
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.52, roughness: 0.2, metalness: 0.4 })
  );
  core.position.y = 0.58;
  g.add(core);
  [0.32, 0.54, 0.76].forEach((ry) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.045, 8, 22), stdMat(0xb45309, 0.28, 0.72));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    g.add(ring);
  });
  return g;
}

function makeFuelCan(color = 0x4ade80) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.82, 0.32), stdMat(0x166534, 0.36, 0.32));
  body.position.y = 0.41;
  body.castShadow = true;
  g.add(body);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.12, 0.34), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.3, roughness: 0.3 }));
  stripe.position.y = 0.46;
  g.add(stripe);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 12), stdMat(0xf97316, 0.35, 0.4));
  cap.position.set(0.14, 0.88, 0);
  g.add(cap);
  return g;
}

function makeProtractorArc(color = 0xe879f9) {
  const g = new THREE.Group();
  const arc = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.055, 10, 24, Math.PI),
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.38, roughness: 0.22, metalness: 0.48 })
  );
  arc.position.y = 0.10;
  arc.castShadow = true;
  g.add(arc);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.09, 0.12), stdMat(0x38bdf8, 0.3, 0.45));
  base.position.y = 0.08;
  g.add(base);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.08), stdMat(0xfdf4ff, 0.25, 0.5));
  arm.position.set(0.16, 0.28, 0.02);
  arm.rotation.z = 0.68;
  g.add(arm);
  return g;
}

function makeDumbbell(accent = 0x2dd4bf) {
  const g = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.05, 12), stdMat(0xcbd5e1, 0.28, 0.72));
  bar.rotation.z = Math.PI / 2;
  bar.position.y = 0.32;
  bar.castShadow = true;
  g.add(bar);
  [-0.42, 0.42].forEach((px) => {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 16), stdMat(0x1f2937, 0.45, 0.35));
    plate.rotation.z = Math.PI / 2;
    plate.position.set(px, 0.32, 0);
    plate.castShadow = true;
    g.add(plate);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.025, 8, 18),
      new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.35, roughness: 0.25 })
    );
    ring.rotation.y = Math.PI / 2;
    ring.position.set(px, 0.32, 0);
    g.add(ring);
  });
  return g;
}

function makeKettlebell(accent = 0xfb923c) {
  const g = new THREE.Group();
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 14), stdMat(0x27201a, 0.45, 0.42));
  ball.position.y = 0.34;
  ball.castShadow = true;
  g.add(ball);
  const handle = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.055, 8, 18, Math.PI),
    new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.32, roughness: 0.28, metalness: 0.45 })
  );
  handle.position.y = 0.62;
  g.add(handle);
  return g;
}

function makeWaterBottle(liquidColor = 0x38bdf8) {
  const g = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.38, roughness: 0.12, metalness: 0.1 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.96, 18), shellMat);
  body.position.y = 0.48;
  body.castShadow = true;
  g.add(body);
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(0.23, 0.23, 0.68, 16),
    new THREE.MeshStandardMaterial({ color: liquidColor, emissive: liquidColor, emissiveIntensity: 0.35, transparent: true, opacity: 0.85, roughness: 0.18 })
  );
  water.position.y = 0.36;
  g.add(water);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.18, 14), stdMat(0x4f46e5, 0.32, 0.42));
  cap.position.y = 1.04;
  g.add(cap);
  return g;
}

function createSceneContext(stageEl) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(THEMES[0].groundColor);
  const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 220);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  stageEl.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(THEMES[0].ambientColor, THEMES[0].ambientInt);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(THEMES[0].sunColor, THEMES[0].sunInt);
  sun.position.set(6.5, 13, 5.5);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 36;
  sun.shadow.camera.left = -11;
  sun.shadow.camera.right = 11;
  sun.shadow.camera.top = 11;
  sun.shadow.camera.bottom = -11;
  sun.shadow.bias = -0.0004;
  scene.add(sun);
  scene.add(sun.target);

  const fill = new THREE.DirectionalLight(THEMES[0].fillColor, THEMES[0].fillInt);
  fill.position.set(-7, 6, -5);
  scene.add(fill);

  const chassisGeo = new THREE.ExtrudeGeometry(roundedRect(BODY_W, BODY_H, 0.32), {
    depth: BODY_D, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 4
  });
  chassisGeo.translate(0, 0, -BODY_D);

  const bezelGeo = new THREE.ExtrudeGeometry(roundedRect(GRID_W + 0.16, DISP_H + 0.14, 0.14), {
    depth: 0.07, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2
  });

  const keyDepth = 0.22;
  const squareKeyGeo = new THREE.ExtrudeGeometry(roundedRect(KEY_SIZE - 0.04, KEY_SIZE - 0.04, 0.13), {
    depth: keyDepth, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.04, bevelSegments: 3
  });
  const pebbleKeyGeo = new THREE.ExtrudeGeometry(roundedRect(KEY_SIZE - 0.06, KEY_SIZE - 0.06, 0.32), {
    depth: keyDepth * 0.9, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: 4
  });
  const roundKeyGeo = new THREE.CylinderGeometry(KEY_SIZE * 0.44, KEY_SIZE * 0.47, keyDepth + 0.05, 20);
  roundKeyGeo.rotateX(Math.PI / 2);
  roundKeyGeo.translate(0, 0, (keyDepth + 0.05) / 2);

  const squareFaceGeo = new THREE.PlaneGeometry(KEY_SIZE - 0.12, KEY_SIZE - 0.12);
  const pebbleFaceGeo = new THREE.CircleGeometry(KEY_SIZE * 0.35, 20);
  const circleFaceGeo = new THREE.CircleGeometry(KEY_SIZE * 0.39, 20);
  const deskMatGeo = new THREE.ShapeGeometry(roundedRect(BODY_W + 1.2, BODY_H + 1.1, 0.45));

  // One shared floor plane avoids seams between stations during camera glides.
  const sharedGroundMat = stdMat(THEMES[0].groundColor, 0.94, 0.02);
  const sharedGround = new THREE.Mesh(new THREE.PlaneGeometry(1300, 1300), sharedGroundMat);
  sharedGround.rotation.x = -Math.PI / 2;
  sharedGround.position.set((THEMES.length - 1) * STATION_SPACING * 0.5, 0, 250);
  sharedGround.receiveShadow = true;
  scene.add(sharedGround);

  const stations = [];
  const allActors = [];

  function buildCurrencyTerminal(theme, stationRoot, stationKey) {
    const calcRoot = new THREE.Group();
    stationRoot.add(calcRoot);

    const calcFlat = new THREE.Group();
    calcFlat.rotation.x = -Math.PI / 2;
    calcFlat.position.y = BODY_D + 0.08;
    calcRoot.add(calcFlat);

    const fxW = BODY_W + 0.26;
    const fxH = BODY_H;
    const fxGridW = fxW - PAD_X * 2;
    const fxChassisGeo = new THREE.ExtrudeGeometry(roundedRect(fxW, fxH, 0.34), {
      depth: BODY_D, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 4
    });
    fxChassisGeo.translate(0, 0, -BODY_D);

    const chassis = new THREE.Mesh(fxChassisGeo, stdMat(theme.chassis.color, theme.chassis.rough, theme.chassis.metal));
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    calcFlat.add(chassis);

    // Brushed gold banking rails & top accent bar
    const goldMat = stdMat(0xd4a348, 0.22, 0.84);
    [-1, 1].forEach((dir) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.10, fxH - 0.55, 0.20), goldMat);
      rail.position.set(dir * (fxW / 2 + 0.05), 0, -0.08);
      rail.castShadow = true;
      calcFlat.add(rail);
    });
    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(fxGridW * 0.52, 0.07, 0.06), goldMat);
    topTrim.position.set(0, fxH / 2 - 0.20, 0.06);
    calcFlat.add(topTrim);

    // Dual-Card Forex 3D Display
    const fxDispH = 2.16;
    const dispY = fxH / 2 - 0.36 - fxDispH / 2;
    const fxBezelGeo = new THREE.ExtrudeGeometry(roundedRect(fxGridW + 0.16, fxDispH + 0.14, 0.16), {
      depth: 0.07, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2
    });
    const bezel = new THREE.Mesh(fxBezelGeo, stdMat(theme.bezel.color, theme.bezel.rough, theme.bezel.metal));
    bezel.position.set(0, dispY, 0.03);
    calcFlat.add(bezel);

    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 768;
    lcdCanvas.height = 416;
    const lcdCtx = lcdCanvas.getContext('2d');
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    lcdTex.encoding = THREE.sRGBEncoding;
    lcdTex.anisotropy = 4;

    const lcd = new THREE.Mesh(new THREE.PlaneGeometry(fxGridW, fxDispH - 0.04), new THREE.MeshBasicMaterial({ map: lcdTex }));
    lcd.position.set(0, dispY, 0.128);
    calcFlat.add(lcd);

    const keyGroups = [];
    const gap = 0.15;
    const colW = (fxGridW - 3 * gap) / 4;
    const colX = (c, span = 1) => -fxGridW / 2 + c * (colW + gap) + (span * colW + (span - 1) * gap) / 2;

    function addFxKey(def, x, y, w, h, palKey) {
      const g = new THREE.Group();
      g.position.set(x, y, 0.06);
      const pal = theme.keys[palKey];
      const geo = new THREE.ExtrudeGeometry(roundedRect(w - 0.04, h - 0.04, Math.min(0.13, h * 0.26)), {
        depth: keyDepth * (h < 0.6 ? 0.72 : 1),
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.035,
        bevelSegments: 3
      });
      const body = new THREE.Mesh(geo, stdMat(pal.bg, pal.rough, pal.metal));
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const faceW = w - 0.10;
      const faceH = h - 0.10;
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(faceW, faceH),
        new THREE.MeshBasicMaterial({
          map: rectKeyLabelTex(def.label, pal.bg, pal.fg, faceW / faceH),
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1
        })
      );
      face.position.z = (h < 0.6 ? keyDepth * 0.72 : keyDepth) + 0.046;
      g.add(face);

      g.userData = { def, baseZ: 0.06 };
      body.userData.keyGroup = g;
      face.userData.keyGroup = g;
      calcFlat.add(g);
      keyGroups.push(g);
    }

    // Row 0: Slim 3D Quick-Amount Preset Bar (100, 500, 1K, 5K)
    const presetH = 0.46;
    const presetY = dispY - fxDispH / 2 - 0.26 - presetH / 2;
    [
      { id: 'P100', label: '100', kind: 'fn', preset: '100' },
      { id: 'P500', label: '500', kind: 'fn', preset: '500' },
      { id: 'P1K',  label: '1K',  kind: 'fn', preset: '1000' },
      { id: 'P5K',  label: '5K',  kind: 'fn', preset: '5000' }
    ].forEach((def, c) => addFxKey(def, colX(c), presetY, colW, presetH, 'fn'));

    // Rows 1..4: Clean 3D Currency Converter Keypad (no math operators!)
    const rowH = 0.78;
    const gridTopY = presetY - presetH / 2 - 0.22;
    const rowY = (r) => gridTopY - rowH / 2 - r * (rowH + gap);

    const fxKeys = [
      { id: '7', label: '7', kind: 'num', r: 0, c: 0, span: 1, pal: 'num' },
      { id: '8', label: '8', kind: 'num', r: 0, c: 1, span: 1, pal: 'num' },
      { id: '9', label: '9', kind: 'num', r: 0, c: 2, span: 1, pal: 'num' },
      { id: 'SWAP', label: '⇄', kind: 'op', r: 0, c: 3, span: 1, pal: 'eq' },

      { id: '4', label: '4', kind: 'num', r: 1, c: 0, span: 1, pal: 'num' },
      { id: '5', label: '5', kind: 'num', r: 1, c: 1, span: 1, pal: 'num' },
      { id: '6', label: '6', kind: 'num', r: 1, c: 2, span: 1, pal: 'num' },
      { id: 'DEL', label: '⌫', kind: 'fn', r: 1, c: 3, span: 1, pal: 'op' },

      { id: '1', label: '1', kind: 'num', r: 2, c: 0, span: 1, pal: 'num' },
      { id: '2', label: '2', kind: 'num', r: 2, c: 1, span: 1, pal: 'num' },
      { id: '3', label: '3', kind: 'num', r: 2, c: 2, span: 1, pal: 'num' },
      { id: 'AC', label: 'C', kind: 'clr', r: 2, c: 3, span: 1, pal: 'clr' },

      { id: '0', label: '0', kind: 'num', r: 3, c: 0, span: 2, pal: 'num' },
      { id: '.', label: '.', kind: 'num', r: 3, c: 2, span: 1, pal: 'num' },
      { id: 'COPY', label: 'COPY', kind: 'eq', r: 3, c: 3, span: 1, pal: 'eq' }
    ];

    fxKeys.forEach((k) => {
      const kw = k.span * colW + (k.span - 1) * gap;
      addFxKey(k, colX(k.c, k.span), rowY(k.r), kw, rowH, k.pal);
    });

    return { calcRoot, keyGroups, lcdCanvas, lcdCtx, lcdTex };
  }

  function buildBirthdayTerminal(theme, stationRoot, stationKey) {
    const calcRoot = new THREE.Group();
    stationRoot.add(calcRoot);

    const calcFlat = new THREE.Group();
    calcFlat.rotation.x = -Math.PI / 2;
    calcFlat.position.y = BODY_D + 0.08;
    calcRoot.add(calcFlat);

    const bdayW = BODY_W + 0.34;
    const bdayH = BODY_H + 0.10;
    const bdayGridW = bdayW - PAD_X * 2;
    const bdayChassisGeo = new THREE.ExtrudeGeometry(roundedRect(bdayW, bdayH, 0.42), {
      depth: BODY_D, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.08, bevelSegments: 5
    });
    bdayChassisGeo.translate(0, 0, -BODY_D);

    const chassis = new THREE.Mesh(bdayChassisGeo, stdMat(theme.chassis.color, theme.chassis.rough, theme.chassis.metal));
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    calcFlat.add(chassis);

    // Rose-gold & champagne celebration trim pillars + top crown bar
    const roseGoldMat = stdMat(0xf472b6, 0.24, 0.72);
    const champagneMat = stdMat(0xfde047, 0.22, 0.78);
    [-1, 1].forEach((dir) => {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, bdayH - 0.80, 12), roseGoldMat);
      rail.position.set(dir * (bdayW / 2 + 0.05), 0, -0.06);
      rail.castShadow = true;
      calcFlat.add(rail);
    });
    const crown = new THREE.Mesh(new THREE.BoxGeometry(bdayGridW * 0.46, 0.075, 0.06), champagneMat);
    crown.position.set(0, bdayH / 2 - 0.19, 0.06);
    calcFlat.add(crown);
    [-1, 1].forEach((dir) => {
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), champagneMat);
      gem.position.set(dir * (bdayGridW * 0.28), bdayH / 2 - 0.19, 0.09);
      calcFlat.add(gem);
    });

    const bdayDispH = 5.42;
    const dispY = bdayH / 2 - 0.36 - bdayDispH / 2;
    const bdayBezelGeo = new THREE.ExtrudeGeometry(roundedRect(bdayGridW + 0.16, bdayDispH + 0.14, 0.20), {
      depth: 0.07, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 3
    });
    const bezel = new THREE.Mesh(bdayBezelGeo, stdMat(theme.bezel.color, theme.bezel.rough, theme.bezel.metal));
    bezel.position.set(0, dispY, 0.03);
    calcFlat.add(bezel);

    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 768;
    lcdCanvas.height = 1016;
    const lcdCtx = lcdCanvas.getContext('2d');
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    lcdTex.encoding = THREE.sRGBEncoding;
    lcdTex.anisotropy = 4;

    const lcd = new THREE.Mesh(new THREE.PlaneGeometry(bdayGridW, bdayDispH - 0.04), new THREE.MeshBasicMaterial({ map: lcdTex }));
    lcd.position.set(0, dispY, 0.128);
    calcFlat.add(lcd);

    const keyGroups = [];
    const copyW = bdayGridW;
    const copyH = 0.88;
    const copyY = dispY - bdayDispH / 2 - 0.34 - copyH / 2;
    const copyDef = { id: 'COPY', label: 'COPY AGE', kind: 'eq' };
    const pal = theme.keys.eq;

    const g = new THREE.Group();
    g.position.set(0, copyY, 0.06);
    const copyGeo = new THREE.ExtrudeGeometry(roundedRect(copyW - 0.04, copyH - 0.04, 0.24), {
      depth: keyDepth,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 4
    });
    const copyBody = new THREE.Mesh(copyGeo, stdMat(pal.bg, pal.rough, pal.metal));
    copyBody.castShadow = true;
    copyBody.receiveShadow = true;
    g.add(copyBody);

    const faceW = copyW - 0.14;
    const faceH = copyH - 0.14;
    const copyFace = new THREE.Mesh(
      new THREE.PlaneGeometry(faceW, faceH),
      new THREE.MeshBasicMaterial({
        map: rectKeyLabelTex(copyDef.label, pal.bg, pal.fg, faceW / faceH),
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
      })
    );
    copyFace.position.z = keyDepth + 0.056;
    g.add(copyFace);

    g.userData = { def: copyDef, baseZ: 0.06 };
    copyBody.userData.keyGroup = g;
    copyFace.userData.keyGroup = g;
    calcFlat.add(g);
    keyGroups.push(g);

    return { calcRoot, keyGroups, lcdCanvas, lcdCtx, lcdTex };
  }

  function buildUnitConsole(theme, stationRoot, stationKey, options = {}) {
    const calcRoot = new THREE.Group();
    stationRoot.add(calcRoot);

    const calcFlat = new THREE.Group();
    calcFlat.rotation.x = -Math.PI / 2;
    calcFlat.position.y = BODY_D + 0.08;
    calcRoot.add(calcFlat);

    const uW = BODY_W + 0.30;
    const uH = BODY_H + 0.04;
    const uGridW = uW - PAD_X * 2;
    const uChassisGeo = new THREE.ExtrudeGeometry(roundedRect(uW, uH, 0.30), {
      depth: BODY_D, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 4
    });
    uChassisGeo.translate(0, 0, -BODY_D);

    const chassis = new THREE.Mesh(uChassisGeo, stdMat(theme.chassis.color, theme.chassis.rough, theme.chassis.metal));
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    calcFlat.add(chassis);

    const railColors = theme.rails || [0x38bdf8, 0x38bdf8];
    [-1, 1].forEach((dir, i) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, uH - 0.60, 0.18), stdMat(railColors[i], 0.25, 0.68));
      rail.position.set(dir * (uW / 2 + 0.05), 0, -0.07);
      rail.castShadow = true;
      calcFlat.add(rail);
    });
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(uGridW * 0.56, 0.07, 0.06), stdMat(theme.topBarColor || 0xf97316, 0.28, 0.48));
    topBar.position.set(0, uH / 2 - 0.20, 0.06);
    calcFlat.add(topBar);

    const uDispH = 2.68;
    const dispY = uH / 2 - 0.36 - uDispH / 2;
    const uBezelGeo = new THREE.ExtrudeGeometry(roundedRect(uGridW + 0.16, uDispH + 0.14, 0.15), {
      depth: 0.07, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2
    });
    const bezel = new THREE.Mesh(uBezelGeo, stdMat(theme.bezel.color, theme.bezel.rough, theme.bezel.metal));
    bezel.position.set(0, dispY, 0.03);
    calcFlat.add(bezel);

    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 768;
    lcdCanvas.height = 500;
    const lcdCtx = lcdCanvas.getContext('2d');
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    lcdTex.encoding = THREE.sRGBEncoding;
    lcdTex.anisotropy = 4;

    const lcd = new THREE.Mesh(new THREE.PlaneGeometry(uGridW, uDispH - 0.04), new THREE.MeshBasicMaterial({ map: lcdTex }));
    lcd.position.set(0, dispY, 0.128);
    calcFlat.add(lcd);

    const keyGroups = [];
    const gap = 0.15;

    function addUnitKey(def, x, y, w, h, palKey) {
      const g = new THREE.Group();
      g.position.set(x, y, 0.06);
      const pal = theme.keys[palKey];
      const geo = new THREE.ExtrudeGeometry(roundedRect(w - 0.04, h - 0.04, 0.14), {
        depth: keyDepth,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.035,
        bevelSegments: 3
      });
      const body = new THREE.Mesh(geo, stdMat(pal.bg, pal.rough, pal.metal));
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const faceW = w - 0.10;
      const faceH = h - 0.10;
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(faceW, faceH),
        new THREE.MeshBasicMaterial({
          map: rectKeyLabelTex(def.label, pal.bg, pal.fg, faceW / faceH),
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1
        })
      );
      face.position.z = keyDepth + 0.046;
      g.add(face);

      g.userData = { def, baseZ: 0.06 };
      body.userData.keyGroup = g;
      face.userData.keyGroup = g;
      calcFlat.add(g);
      keyGroups.push(g);
    }

    const colW = (uGridW - 3 * gap) / 4;
    const colX = (c, span = 1) => -uGridW / 2 + c * (colW + gap) + (span * colW + (span - 1) * gap) / 2;
    const rowH = 0.82;
    const gridTopY = dispY - uDispH / 2 - 0.30;
    const rowY = (r) => gridTopY - rowH / 2 - r * (rowH + gap);

    const bottomRow = options.hasSign
      ? [
          { id: 'SIGN', label: '±', kind: 'fn', r: 3, c: 0, span: 1, pal: 'fn' },
          { id: '0', label: '0', kind: 'num', r: 3, c: 1, span: 1, pal: 'num' },
          { id: '.', label: '.', kind: 'num', r: 3, c: 2, span: 1, pal: 'num' },
          { id: 'COPY', label: 'COPY', kind: 'eq', r: 3, c: 3, span: 1, pal: 'eq' }
        ]
      : [
          { id: '0', label: '0', kind: 'num', r: 3, c: 0, span: 2, pal: 'num' },
          { id: '.', label: '.', kind: 'num', r: 3, c: 2, span: 1, pal: 'num' },
          { id: 'COPY', label: 'COPY', kind: 'eq', r: 3, c: 3, span: 1, pal: 'eq' }
        ];

    const uKeys = [
      { id: '7', label: '7', kind: 'num', r: 0, c: 0, span: 1, pal: 'num' },
      { id: '8', label: '8', kind: 'num', r: 0, c: 1, span: 1, pal: 'num' },
      { id: '9', label: '9', kind: 'num', r: 0, c: 2, span: 1, pal: 'num' },
      { id: 'SWAP', label: '⇄', kind: 'op', r: 0, c: 3, span: 1, pal: 'eq' },

      { id: '4', label: '4', kind: 'num', r: 1, c: 0, span: 1, pal: 'num' },
      { id: '5', label: '5', kind: 'num', r: 1, c: 1, span: 1, pal: 'num' },
      { id: '6', label: '6', kind: 'num', r: 1, c: 2, span: 1, pal: 'num' },
      { id: 'DEL', label: '⌫', kind: 'fn', r: 1, c: 3, span: 1, pal: 'op' },

      { id: '1', label: '1', kind: 'num', r: 2, c: 0, span: 1, pal: 'num' },
      { id: '2', label: '2', kind: 'num', r: 2, c: 1, span: 1, pal: 'num' },
      { id: '3', label: '3', kind: 'num', r: 2, c: 2, span: 1, pal: 'num' },
      { id: 'AC', label: 'C', kind: 'clr', r: 2, c: 3, span: 1, pal: 'clr' },

      ...bottomRow
    ];

    uKeys.forEach((k) => {
      const kw = k.span * colW + (k.span - 1) * gap;
      addUnitKey(k, colX(k.c, k.span), rowY(k.r), kw, rowH, k.pal);
    });

    return { calcRoot, keyGroups, lcdCanvas, lcdCtx, lcdTex };
  }

  function buildThemedCalculator(theme, stationRoot, stationKey) {
    const calcRoot = new THREE.Group();
    stationRoot.add(calcRoot);

    const calcFlat = new THREE.Group();
    calcFlat.rotation.x = -Math.PI / 2;
    calcFlat.position.y = BODY_D + 0.08;
    calcRoot.add(calcFlat);

    const chassis = new THREE.Mesh(chassisGeo, stdMat(theme.chassis.color, theme.chassis.rough, theme.chassis.metal));
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    calcFlat.add(chassis);

    if (theme.id === 'lunar') {
      const wingMat = stdMat(0x163366, 0.25, 0.65);
      [-1, 1].forEach((dir) => {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.72, 0.06), wingMat);
        wing.position.set(dir * (BODY_W / 2 + 0.56), BODY_H / 2 - 1.05, -0.10);
        wing.castShadow = true;
        calcFlat.add(wing);
      });
    } else if (theme.id === 'arcade') {
      [-1, 1].forEach((dir) => {
        const rail = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, BODY_H - 0.6, 0.14),
          new THREE.MeshBasicMaterial({ color: dir < 0 ? 0x22d3ee : 0xec4899 })
        );
        rail.position.set(dir * (BODY_W / 2 + 0.06), 0, -0.10);
        calcFlat.add(rail);
      });
    } else if (theme.id === 'bricks') {
      const studMat = stdMat(theme.chassis.color, 0.22, 0.04);
      for (let i = -3; i <= 0; i++) {
        const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.11, 12), studMat);
        stud.rotation.x = Math.PI / 2;
        stud.position.set(i * 0.52 - 0.15, BODY_H / 2 - 0.28, 0.09);
        calcFlat.add(stud);
      }
    } else if (theme.id === 'steampunk') {
      const brass = stdMat(0xd4a348, 0.25, 0.8);
      [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sy]) => {
        const r = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), brass);
        r.position.set(sx * (BODY_W / 2 - 0.22), sy * (BODY_H / 2 - 0.22), 0.06);
        calcFlat.add(r);
      });
      const sideGear = makeGear(0.62, 10, 0.10, 0xd4a348);
      sideGear.rotation.x = Math.PI / 2;
      sideGear.position.set(BODY_W / 2 + 0.18, BODY_H / 2 - 1.35, -0.16);
      calcFlat.add(sideGear);
      allActors.push({ stationKey, kind: 'gearZ', m: sideGear, speed: 0.7 });
    } else if (theme.id === 'currency_vault') {
      const goldMat = stdMat(0xd4a348, 0.22, 0.84);
      [-1, 1].forEach((dir) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, BODY_H - 0.5, 0.18), goldMat);
        rail.position.set(dir * (BODY_W / 2 + 0.05), 0, -0.08);
        calcFlat.add(rail);
      });
    }

    const solarW = 1.25;
    const solarH = 0.24;
    const solar = new THREE.Mesh(new THREE.BoxGeometry(solarW, solarH, 0.04), stdMat(theme.solar.bg, 0.25, 0.65));
    solar.position.set(BODY_W / 2 - PAD_X - solarW / 2, BODY_H / 2 - 0.32, 0.07);
    calcFlat.add(solar);
    for (let i = -1; i <= 1; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.015, solarH - 0.04, 0.045), new THREE.MeshBasicMaterial({ color: theme.solar.bar }));
      bar.position.set(solar.position.x + i * 0.31, solar.position.y, 0.073);
      calcFlat.add(bar);
    }

    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 768;
    lcdCanvas.height = 256;
    const lcdCtx = lcdCanvas.getContext('2d');
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    lcdTex.encoding = THREE.sRGBEncoding;
    lcdTex.anisotropy = 4;

    const dispY = BODY_H / 2 - TOP_H - DISP_H / 2;
    const bezel = new THREE.Mesh(bezelGeo, stdMat(theme.bezel.color, theme.bezel.rough, theme.bezel.metal));
    bezel.position.set(0, dispY, 0.03);
    calcFlat.add(bezel);

    const lcd = new THREE.Mesh(new THREE.PlaneGeometry(GRID_W, DISP_H - 0.04), new THREE.MeshBasicMaterial({ map: lcdTex }));
    lcd.position.set(0, dispY, 0.128);
    calcFlat.add(lcd);

    const gridTopY = dispY - DISP_H / 2 - GAP_DISP;
    const keyGroups = [];
    const isRound = theme.keyShape === 'round' || theme.keyShape === 'typewriter' || theme.keyShape === 'arcade';
    const isPebble = theme.keyShape === 'pebble' || theme.keyShape === 'pillow';
    const useCircularFace = isRound || isPebble;
    const activeKeyGeo = isRound ? roundKeyGeo : (isPebble ? pebbleKeyGeo : squareKeyGeo);
    const activeFaceGeo = isRound ? circleFaceGeo : (isPebble ? pebbleFaceGeo : squareFaceGeo);
    const faceZ = isRound ? (keyDepth + 0.058) : (isPebble ? (keyDepth * 0.9 + 0.078) : (keyDepth + 0.053));

    KEYS.forEach((k) => {
      const g = new THREE.Group();
      const x = -GRID_W / 2 + KEY_SIZE / 2 + k.c * (KEY_SIZE + KEY_GAP);
      const y = gridTopY - KEY_SIZE / 2 - k.r * (KEY_SIZE + KEY_GAP);
      g.position.set(x, y, 0.06);

      const pal = theme.keys[k.kind];
      const body = new THREE.Mesh(activeKeyGeo, stdMat(pal.bg, pal.rough, pal.metal));
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      if (theme.keyShape === 'typewriter') {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(KEY_SIZE * 0.43, 0.03, 6, 18), stdMat(0xd4a348, 0.25, 0.8));
        ring.position.z = keyDepth + 0.045;
        g.add(ring);
      }

      const face = new THREE.Mesh(
        activeFaceGeo,
        new THREE.MeshBasicMaterial({
          map: keyLabelTex(k.label, pal.bg, pal.fg, useCircularFace),
          transparent: useCircularFace,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1
        })
      );
      face.position.z = faceZ;
      g.add(face);

      g.userData = { def: k, baseZ: 0.06 };
      body.userData.keyGroup = g;
      face.userData.keyGroup = g;
      calcFlat.add(g);
      keyGroups.push(g);
    });

    return { calcRoot, keyGroups, lcdCanvas, lcdCtx, lcdTex };
  }

  function buildStationEnvironment(theme, stationRoot, stationKey) {
    const propsGroup = new THREE.Group();
    stationRoot.add(propsGroup);


    const mat = new THREE.Mesh(deskMatGeo, stdMat(theme.matColor, 0.88, 0.04));
    mat.rotation.x = -Math.PI / 2;
    mat.position.y = 0.008;
    mat.receiveShadow = true;
    propsGroup.add(mat);

    const sideX = BODY_W / 2 + 1.65;
    const topZ = -(BODY_H / 2 + 1.25);
    const botZ = BODY_H / 2 + 1.15;

    if (theme.id === 'classic') {
      const colors = [0xd95d39, 0x3d5a80, 0xe9c46a, 0x4d9078, 0x7f5539];
      let y = 0;
      [
        { w: 1.55, h: 0.28, d: 1.10, col: colors[0], rot: 0.18 },
        { w: 1.42, h: 0.25, d: 1.00, col: colors[1], rot: -0.10 },
        { w: 1.30, h: 0.23, d: 0.94, col: colors[2], rot: 0.22 }
      ].forEach((b) => {
        const bk = makeBook(b.w, b.h, b.d, b.col);
        bk.position.set(-sideX - 0.15, y + b.h / 2, 1.05);
        bk.rotation.y = b.rot;
        propsGroup.add(bk);
        y += b.h;
      });
      const reader = makeFigure({ scale: 1.18, shirt: colors[0], pants: colors[1], skin: 0xf4c29f, hair: 0x2c1d16, sit: true, book: true });
      reader.root.position.set(-sideX - 0.09, y, 1.17);
      reader.root.rotation.y = 0.45;
      propsGroup.add(reader.root);
      allActors.push({ stationKey, kind: 'sit', f: reader, y, phase: 0.4 });

      const pencil = makePencil();
      pencil.scale.setScalar(1.35);
      pencil.position.set(-sideX - 0.25, 0.06, -0.95);
      pencil.rotation.set(0, 0.42, Math.PI / 2);
      propsGroup.add(pencil);

      const plant = makePlant();
      plant.scale.setScalar(1.3);
      plant.position.set(sideX + 0.15, 0, -1.25);
      propsGroup.add(plant);

      const mug = makeMug();
      mug.scale.setScalar(1.35);
      mug.position.set(sideX + 0.35, 0, 2.25);
      propsGroup.add(mug);

      const waver = makeFigure({ scale: 1.25, shirt: colors[3], pants: colors[1], skin: 0xd99b72, hair: 0x241914, wave: true });
      waver.root.position.set(BODY_W / 2 + 0.92, 0, 1.95);
      waver.root.rotation.y = -0.55;
      propsGroup.add(waver.root);
      allActors.push({ stationKey, kind: 'wave', f: waver, y: 0, phase: 0.9 });

      const ruler = makeRuler();
      ruler.position.set(-0.35, 0, topZ - 0.15);
      ruler.rotation.y = 0.06;
      propsGroup.add(ruler);

      const topBook = makeBook(1.5, 0.24, 1.05, colors[1]);
      topBook.position.set(1.65, 0.12, topZ - 0.10);
      topBook.rotation.y = -0.18;
      propsGroup.add(topBook);

      const topPlant = makePlant();
      topPlant.scale.setScalar(1.05);
      topPlant.position.set(-1.95, 0, topZ - 0.05);
      propsGroup.add(topPlant);

      const planeTop = makePaperPlane(0xffffff);
      planeTop.scale.setScalar(1.15);
      planeTop.position.set(0.55, 0.72, topZ - 0.35);
      planeTop.rotation.set(0.08, 0.65, -0.1);
      propsGroup.add(planeTop);
      allActors.push({ stationKey, kind: 'plane', m: planeTop, x: 0.55, y: 0.72, phase: 0.4 });

      const sticky = makeStickyPad(0xfef08a);
      sticky.position.set(-1.55, 0, botZ + 0.15);
      sticky.rotation.y = 0.22;
      propsGroup.add(sticky);

      const botPencil = makePencil();
      botPencil.scale.setScalar(1.2);
      botPencil.position.set(0.25, 0.05, botZ + 0.05);
      botPencil.rotation.set(0, -0.12, Math.PI / 2);
      propsGroup.add(botPencil);

      const botKid = makeFigure({ scale: 1.15, shirt: colors[2], pants: colors[3], skin: 0xf4c29f, hair: 0x2c1d16, pack: true, wave: true });
      botKid.root.position.set(1.75, 0, botZ + 0.15);
      botKid.root.rotation.y = -2.6;
      propsGroup.add(botKid.root);
      allActors.push({ stationKey, kind: 'wave', f: botKid, y: 0, phase: 1.5 });

    } else if (theme.id === 'lunar') {
      const lander = makeLunarLander();
      lander.scale.setScalar(1.18);
      lander.position.set(-sideX - 0.35, 0, -1.25);
      lander.rotation.y = 0.4;
      propsGroup.add(lander);

      const astro = makeFigure({ scale: 1.25, shirt: 0xf8fafc, pants: 0xe2e8f0, skin: 0xf8fafc, hair: 0xf8fafc, helmet: true, pack: true, packColor: 0xcbd5e1, wave: true });
      astro.root.position.set(-sideX - 0.10, 0, 1.75);
      astro.root.rotation.y = 0.85;
      propsGroup.add(astro.root);
      allActors.push({ stationKey, kind: 'lowGrav', f: astro, y: 0, phase: 0.5 });

      const radar = makeRadarDish();
      radar.root.scale.setScalar(1.22);
      radar.root.position.set(sideX + 0.30, 0, -1.35);
      propsGroup.add(radar.root);
      allActors.push({ stationKey, kind: 'spinY', m: radar.head, speed: 0.9 });

      const earth = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), stdMat(0x2563eb, 0.45, 0.1));
      earth.position.set(sideX + 0.45, 1.15, 1.65);
      propsGroup.add(earth);
      allActors.push({ stationKey, kind: 'spinFloat', m: earth, x: sideX + 0.45, y: 1.15, phase: 1.1 });

      const rover = makeLunarRover();
      rover.scale.setScalar(1.18);
      rover.position.set(-0.65, 0, topZ - 0.15);
      rover.rotation.y = 0.18;
      propsGroup.add(rover);

      const topCrater = makeCrater(0.68);
      topCrater.position.set(1.55, 0.02, topZ - 0.10);
      propsGroup.add(topCrater);

      const flag = makeMoonFlag();
      flag.scale.setScalar(1.15);
      flag.position.set(-1.65, 0, botZ + 0.15);
      flag.rotation.y = 0.35;
      propsGroup.add(flag);

      const botCrater = makeCrater(0.52);
      botCrater.position.set(0.15, 0.02, botZ + 0.10);
      propsGroup.add(botCrater);

      const botAstro = makeFigure({ scale: 1.05, shirt: 0xf8fafc, pants: 0xe2e8f0, skin: 0xf8fafc, hair: 0xf8fafc, helmet: true, pack: true, packColor: 0xf59e0b, wave: true });
      botAstro.root.position.set(1.75, 0, botZ + 0.20);
      botAstro.root.rotation.y = -2.5;
      propsGroup.add(botAstro.root);
      allActors.push({ stationKey, kind: 'lowGrav', f: botAstro, y: 0, phase: 2.0 });

    } else if (theme.id === 'koi') {
      const torii = makeToriiGate();
      torii.scale.setScalar(1.12);
      torii.position.set(-sideX - 0.35, 0, -1.55);
      torii.rotation.y = 0.35;
      propsGroup.add(torii);

      const bonsai = makeBonsai();
      bonsai.scale.setScalar(1.18);
      bonsai.position.set(sideX + 0.35, 0, -1.45);
      propsGroup.add(bonsai);

      [[-sideX - 0.45, 1.65, true], [sideX + 0.65, 1.85, true], [1.65, topZ - 0.15, true], [-1.75, botZ + 0.15, true]].forEach(([lx, lz, fl]) => {
        const lp = makeLilyPad(fl);
        lp.position.set(lx, 0.01, lz);
        lp.rotation.y = lx;
        propsGroup.add(lp);
      });

      const lantern = makeStoneLantern();
      lantern.scale.setScalar(1.18);
      lantern.position.set(-1.55, 0, topZ - 0.15);
      propsGroup.add(lantern);

      const koiTop = makeKoiFish(0xfacc15, 0xffffff);
      propsGroup.add(koiTop);
      allActors.push({ stationKey, kind: 'koi', m: koiTop, cx: 0.15, cz: topZ - 0.15, rx: 1.05, rz: 0.42, speed: 0.78, phase: 1.0 });

      const stones = makeZenStones();
      stones.scale.setScalar(1.3);
      stones.position.set(1.65, 0, botZ + 0.18);
      propsGroup.add(stones);

      const koiBot = makeKoiFish(0xf97316, 0x1f2937);
      propsGroup.add(koiBot);
      allActors.push({ stationKey, kind: 'koi', m: koiBot, cx: 0.0, cz: botZ + 0.18, rx: 1.0, rz: 0.35, speed: -0.72, phase: 0.5 });

      const koiL = makeKoiFish(0xf97316, 0xffffff);
      propsGroup.add(koiL);
      allActors.push({ stationKey, kind: 'koi', m: koiL, cx: -sideX - 0.25, cz: 0.45, rx: 0.65, rz: 1.05, speed: 0.85, phase: 0 });

      const koiR = makeKoiFish(0xef4444, 0xfef3c7);
      propsGroup.add(koiR);
      allActors.push({ stationKey, kind: 'koi', m: koiR, cx: sideX + 0.35, cz: 0.95, rx: 0.70, rz: 1.0, speed: -0.75, phase: 2.1 });

    } else if (theme.id === 'arcade') {
      const cab = makeArcadeCabinet();
      cab.scale.setScalar(1.15);
      cab.position.set(-sideX - 0.35, 0, -1.35);
      cab.rotation.y = 0.42;
      propsGroup.add(cab);

      const palmL = makeNeonPalm();
      palmL.scale.setScalar(1.15);
      palmL.position.set(-sideX - 0.45, 0, 1.85);
      propsGroup.add(palmL);

      const palmR = makeNeonPalm();
      palmR.scale.setScalar(1.08);
      palmR.position.set(sideX + 0.45, 0, -1.45);
      propsGroup.add(palmR);

      const bot = makeCyberBot(0x38f6ff);
      bot.root.scale.setScalar(1.22);
      bot.root.position.set(sideX + 0.25, 0, 1.55);
      bot.root.rotation.y = -0.6;
      propsGroup.add(bot.root);
      allActors.push({ stationKey, kind: 'wave', f: bot, y: 0, phase: 0.6 });

      const spkL = makeSynthSpeaker();
      spkL.position.set(-1.55, 0, topZ - 0.15);
      spkL.rotation.y = 0.25;
      propsGroup.add(spkL);

      const spkR = makeSynthSpeaker();
      spkR.position.set(1.55, 0, topZ - 0.15);
      spkR.rotation.y = -0.25;
      propsGroup.add(spkR);

      const pad = makeGamepad();
      pad.scale.setScalar(1.12);
      pad.position.set(-1.25, 0, botZ + 0.18);
      pad.rotation.y = 0.15;
      propsGroup.add(pad);

      const bot2 = makeCyberBot(0xec4899);
      bot2.root.scale.setScalar(1.05);
      bot2.root.position.set(1.75, 0, botZ + 0.18);
      bot2.root.rotation.y = -2.4;
      propsGroup.add(bot2.root);
      allActors.push({ stationKey, kind: 'wave', f: bot2, y: 0, phase: 1.9 });

      [[-sideX - 0.45, 0.95, 0.25, 0x22d3ee, 0.2], [0, 0.95, topZ - 0.15, 0xec4899, 1.1], [sideX + 0.55, 0.88, 0.05, 0xec4899, 1.8]].forEach(([cx, cy, cz, col, ph]) => {
        const crys = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.26, 0),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.55, roughness: 0.2, metalness: 0.6 })
        );
        crys.position.set(cx, cy, cz);
        propsGroup.add(crys);
        allActors.push({ stationKey, kind: 'spinFloat', m: crys, x: cx, y: cy, phase: ph });
      });

    } else if (theme.id === 'bricks') {
      const b1 = makeToyBrick(1.3, 0.42, 1.3, 0x2563eb, 3, 3);
      b1.position.set(-sideX - 0.30, 0, -1.45);
      propsGroup.add(b1);
      const b2 = makeToyBrick(1.0, 0.42, 1.0, 0xfacc15, 2, 2);
      b2.position.set(-sideX - 0.30, 0.42, -1.45);
      propsGroup.add(b2);
      const b3 = makeToyBrick(0.7, 0.42, 0.7, 0xdc2626, 2, 2);
      b3.position.set(-sideX - 0.30, 0.84, -1.45);
      propsGroup.add(b3);

      const car = makeBrickCar();
      car.scale.setScalar(1.1);
      car.position.set(-sideX - 0.20, 0.04, 1.75);
      car.rotation.y = 0.52;
      propsGroup.add(car);

      const stackR = makeToyBrick(1.35, 0.36, 0.90, 0xf97316, 3, 2);
      stackR.position.set(sideX + 0.35, 0, 1.45);
      stackR.rotation.y = -0.25;
      propsGroup.add(stackR);
      const stackR2 = makeToyBrick(0.90, 0.36, 0.90, 0x22c55e, 2, 2);
      stackR2.position.set(sideX + 0.35, 0.36, 1.45);
      stackR2.rotation.y = 0.15;
      propsGroup.add(stackR2);

      const balloon = makeToyBalloon();
      balloon.scale.setScalar(1.15);
      balloon.position.set(sideX + 0.40, 0.95, -1.15);
      propsGroup.add(balloon);
      allActors.push({ stationKey, kind: 'spinFloat', m: balloon, x: sideX + 0.40, y: 0.95, phase: 0.4 });

      const train = makeBrickTrain();
      train.scale.setScalar(1.12);
      train.position.set(-0.35, 0, topZ - 0.15);
      train.rotation.y = 0.08;
      propsGroup.add(train);

      const topBlock = makeToyBrick(0.88, 0.42, 0.88, 0x22c55e, 2, 2);
      topBlock.position.set(1.65, 0, topZ - 0.12);
      topBlock.rotation.y = -0.25;
      propsGroup.add(topBlock);

      const bb1 = makeToyBrick(1.1, 0.30, 0.56, 0xdc2626, 3, 2);
      bb1.position.set(-1.55, 0, botZ + 0.18);
      bb1.rotation.y = 0.25;
      propsGroup.add(bb1);

      const bb2 = makeToyBrick(0.85, 0.30, 0.56, 0xfacc15, 2, 2);
      bb2.position.set(1.55, 0, botZ + 0.15);
      bb2.rotation.y = -0.32;
      propsGroup.add(bb2);

    } else if (theme.id === 'steampunk') {
      const g1 = makeGear(0.75, 12, 0.14, 0xc9963b);
      g1.position.set(-sideX - 0.25, 0.08, 1.35);
      propsGroup.add(g1);
      allActors.push({ stationKey, kind: 'spinY', m: g1, speed: 0.75 });

      const g2 = makeGear(0.48, 8, 0.14, 0x9c6b27);
      g2.position.set(-sideX - 0.95, 0.08, 0.35);
      propsGroup.add(g2);
      allActors.push({ stationKey, kind: 'spinY', m: g2, speed: -1.15 });

      const scope = makeBrassTelescope();
      scope.scale.setScalar(1.18);
      scope.position.set(-sideX - 0.35, 0, -1.55);
      scope.rotation.y = 0.45;
      propsGroup.add(scope);

      const tube = makeEdisonTube();
      tube.scale.setScalar(1.25);
      tube.position.set(sideX + 0.35, 0, -1.35);
      propsGroup.add(tube);

      const g3 = makeGear(0.68, 10, 0.14, 0xd4a348);
      g3.position.set(sideX + 0.35, 0.08, 1.45);
      propsGroup.add(g3);
      allActors.push({ stationKey, kind: 'spinY', m: g3, speed: -0.65 });

      const ledger = makeBook(1.45, 0.32, 1.05, 0x7c2d12);
      ledger.position.set(sideX + 0.35, 0.16, 0.10);
      ledger.rotation.y = -0.22;
      propsGroup.add(ledger);

      const airship = makeMiniAirship();
      airship.scale.setScalar(1.22);
      airship.position.set(0.35, 0.75, topZ - 0.15);
      propsGroup.add(airship);
      allActors.push({ stationKey, kind: 'plane', m: airship, x: 0.35, y: 0.75, phase: 0.5 });

      const topGear = makeGear(0.62, 10, 0.14, 0xc9963b);
      topGear.position.set(-1.55, 0.08, topZ - 0.12);
      propsGroup.add(topGear);
      allActors.push({ stationKey, kind: 'spinY', m: topGear, speed: 0.85 });

      const compass = makeBrassCompass();
      compass.scale.setScalar(1.15);
      compass.position.set(-1.45, 0, botZ + 0.18);
      propsGroup.add(compass);

      const botGear = makeGear(0.55, 9, 0.14, 0xb88635);
      botGear.position.set(1.55, 0.08, botZ + 0.16);
      propsGroup.add(botGear);
      allActors.push({ stationKey, kind: 'spinY', m: botGear, speed: -0.9 });

    } else if (theme.id === 'alpine') {
      const cabin = makeMiniCabin();
      cabin.scale.setScalar(1.18);
      cabin.position.set(-sideX - 0.35, 0, -1.35);
      cabin.rotation.y = 0.45;
      propsGroup.add(cabin);

      const snowman = makeSnowman();
      snowman.scale.setScalar(1.25);
      snowman.position.set(-sideX - 0.15, 0, 1.75);
      snowman.rotation.y = 0.65;
      propsGroup.add(snowman);
      allActors.push({ stationKey, kind: 'hop', m: snowman, y: 0, phase: 0.5 });

      const pine1 = makeSnowPine(1.22);
      pine1.position.set(sideX + 0.40, 0, -1.45);
      propsGroup.add(pine1);

      const pine2 = makeSnowPine(0.95);
      pine2.position.set(sideX + 0.78, 0, -0.45);
      propsGroup.add(pine2);

      const pine3 = makeSnowPine(1.08);
      pine3.position.set(sideX + 0.35, 0, 1.85);
      propsGroup.add(pine3);

      const cocoa = makeMug(0xdc2626, 0x4a2c1d);
      cocoa.scale.setScalar(1.3);
      cocoa.position.set(sideX + 0.25, 0, 0.65);
      propsGroup.add(cocoa);

      const fire = makeCampfire();
      fire.root.scale.setScalar(1.25);
      fire.root.position.set(0.0, 0, topZ - 0.15);
      propsGroup.add(fire.root);
      allActors.push({ stationKey, kind: 'flicker', m: fire.flame, phase: 0.2 });

      const topPineL = makeSnowPine(1.05);
      topPineL.position.set(-1.65, 0, topZ - 0.20);
      propsGroup.add(topPineL);

      const topPineR = makeSnowPine(1.15);
      topPineR.position.set(1.65, 0, topZ - 0.20);
      propsGroup.add(topPineR);

      const gift1 = makeGiftBox(0xdc2626, 0xfacc15);
      gift1.position.set(-1.55, 0, botZ + 0.18);
      gift1.rotation.y = 0.28;
      propsGroup.add(gift1);

      const gift2 = makeGiftBox(0x2563eb, 0xffffff);
      gift2.scale.setScalar(0.85);
      gift2.position.set(1.55, 0, botZ + 0.18);
      gift2.rotation.y = -0.35;
      propsGroup.add(gift2);

      [[-sideX - 0.4, 1.1, 0.2, 0.3], [sideX + 0.5, 1.2, 0.4, 1.4], [-0.9, 1.1, topZ - 0.1, 2.2], [0.9, 1.0, botZ + 0.1, 3.5]].forEach(([fx, fy, fz, ph]) => {
        const flake = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), stdMat(0xffffff, 0.4, 0.1));
        flake.position.set(fx, fy, fz);
        propsGroup.add(flake);
        allActors.push({ stationKey, kind: 'spinFloat', m: flake, x: fx, y: fy, phase: ph });
      });

    } else if (theme.id === 'currency_vault') {
      const bar1 = makeGoldBar();
      bar1.position.set(-sideX - 0.35, 0.12, -1.25);
      bar1.rotation.y = 0.45;
      propsGroup.add(bar1);

      const bar2 = makeGoldBar();
      bar2.position.set(-sideX - 0.15, 0.12, -0.55);
      bar2.rotation.y = 0.35;
      propsGroup.add(bar2);

      const barTop = makeGoldBar();
      barTop.position.set(-sideX - 0.25, 0.36, -0.90);
      barTop.rotation.y = 0.40;
      propsGroup.add(barTop);

      const coinsL = makeCoinStack(8, 0xfacc15);
      coinsL.position.set(-sideX - 0.20, 0, 1.55);
      propsGroup.add(coinsL);

      const coinsL2 = makeCoinStack(5, 0xe2e8f0);
      coinsL2.position.set(-sideX + 0.35, 0, 2.05);
      propsGroup.add(coinsL2);

      const globe = makeForexGlobe();
      globe.root.scale.setScalar(1.22);
      globe.root.position.set(sideX + 0.35, 0, -1.35);
      propsGroup.add(globe.root);
      allActors.push({ stationKey, kind: 'spinY', m: globe.orb, speed: 0.65 });

      const cash1 = makeCashBundle();
      cash1.position.set(sideX + 0.35, 0, 1.35);
      cash1.rotation.y = -0.25;
      propsGroup.add(cash1);

      const cash2 = makeCashBundle();
      cash2.position.set(sideX + 0.30, 0.28, 1.30);
      cash2.rotation.y = 0.15;
      propsGroup.add(cash2);

      // Top (-z): Steel Bank Vault Door + Gold Bars
      const vault = makeVaultDoor();
      vault.root.scale.setScalar(1.12);
      vault.root.position.set(-0.20, 0, topZ - 0.25);
      propsGroup.add(vault.root);
      allActors.push({ stationKey, kind: 'spinZ', m: vault.wheel, speed: 0.7 });

      const topCoins = makeCoinStack(6, 0xfacc15);
      topCoins.position.set(1.65, 0, topZ - 0.12);
      propsGroup.add(topCoins);

      // Bottom (+z): Cash bundle + coin stack + floating spinning gold coins
      const botCash = makeCashBundle();
      botCash.position.set(-1.45, 0, botZ + 0.18);
      botCash.rotation.y = 0.22;
      propsGroup.add(botCash);

      const botCoins = makeCoinStack(7, 0xf5b700);
      botCoins.position.set(1.55, 0, botZ + 0.18);
      propsGroup.add(botCoins);

      [[-sideX - 0.35, 1.05, 0.35, 0.3], [sideX + 0.45, 1.0, 0.15, 1.8]].forEach(([cx, cy, cz, ph]) => {
        const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 16), stdMat(0xfacc15, 0.2, 0.88));
        coin.rotation.x = Math.PI / 2;
        coin.position.set(cx, cy, cz);
        propsGroup.add(coin);
        allActors.push({ stationKey, kind: 'spinFloat', m: coin, x: cx, y: cy, phase: ph });
      });
    } else if (theme.id === 'birthday_lounge') {
      const cake = makeBirthdayCake();
      cake.root.scale.setScalar(1.22);
      cake.root.position.set(-sideX - 0.35, 0, -1.15);
      propsGroup.add(cake.root);
      cake.flames.forEach((fl, idx) => {
        allActors.push({ stationKey, kind: 'flicker', m: fl, phase: idx * 1.1 });
      });

      const giftL = makeGiftBox(0xec4899, 0xfde047);
      giftL.scale.setScalar(1.18);
      giftL.position.set(-sideX - 0.25, 0, 1.55);
      giftL.rotation.y = 0.32;
      propsGroup.add(giftL);

      const giftR = makeGiftBox(0x38bdf8, 0xf472b6);
      giftR.scale.setScalar(1.12);
      giftR.position.set(sideX + 0.35, 0, 1.45);
      giftR.rotation.y = -0.28;
      propsGroup.add(giftR);

      const hatR = makePartyHat(0xa855f7, 0xfde047);
      hatR.scale.setScalar(1.18);
      hatR.position.set(sideX + 0.35, 0, -1.25);
      hatR.rotation.z = -0.08;
      propsGroup.add(hatR);

      const hatTop = makePartyHat(0xec4899, 0x38bdf8);
      hatTop.scale.setScalar(1.05);
      hatTop.position.set(-1.45, 0, topZ - 0.15);
      propsGroup.add(hatTop);

      const topGift = makeGiftBox(0xf59e0b, 0xffffff);
      topGift.scale.setScalar(1.0);
      topGift.position.set(1.55, 0, topZ - 0.15);
      topGift.rotation.y = -0.22;
      propsGroup.add(topGift);

      const botGift = makeGiftBox(0x8b5cf6, 0xfde047);
      botGift.scale.setScalar(0.95);
      botGift.position.set(-1.55, 0, botZ + 0.20);
      botGift.rotation.y = 0.25;
      propsGroup.add(botGift);

      const botCake = makeBirthdayCake();
      botCake.root.scale.setScalar(0.88);
      botCake.root.position.set(1.55, 0, botZ + 0.22);
      propsGroup.add(botCake.root);
      botCake.flames.forEach((fl, idx) => {
        allActors.push({ stationKey, kind: 'flicker', m: fl, phase: idx * 1.7 + 0.5 });
      });

      // Floating Party Balloons
      [
        [-sideX - 0.55, 0.95, 0.35, 0xf472b6, 0.2],
        [sideX + 0.55, 1.05, 0.15, 0x38bdf8, 1.3],
        [0.05, 0.98, topZ - 0.22, 0xfacc15, 2.4]
      ].forEach(([bx, by, bz, col, ph]) => {
        const bal = makePartyBalloon(col);
        bal.position.set(bx, by, bz);
        propsGroup.add(bal);
        allActors.push({ stationKey, kind: 'plane', m: bal, x: bx, y: by, phase: ph });
      });

      // Floating Confetti Gems
      [
        [-sideX - 0.10, 1.15, -2.25, 0xfde047, 0.5],
        [sideX + 0.25, 1.10, -2.15, 0xf472b6, 1.6],
        [-0.35, 0.95, botZ + 0.25, 0x38bdf8, 2.8]
      ].forEach(([sx, sy, sz, col, ph]) => {
        const star = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.16, 0),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, roughness: 0.2, metalness: 0.5 })
        );
        star.position.set(sx, sy, sz);
        propsGroup.add(star);
        allActors.push({ stationKey, kind: 'spinFloat', m: star, x: sx, y: sy, phase: ph });
      });
    } else if (theme.id === 'length_lab') {
      const tape1 = makeTapeMeasure();
      tape1.scale.setScalar(1.18);
      tape1.position.set(-sideX - 0.35, 0, -1.15);
      tape1.rotation.y = 0.35;
      propsGroup.add(tape1);

      const tape2 = makeTapeMeasure();
      tape2.scale.setScalar(1.10);
      tape2.position.set(sideX + 0.30, 0, 1.40);
      tape2.rotation.y = -2.4;
      propsGroup.add(tape2);

      const topRuler = makeRuler();
      topRuler.scale.setScalar(1.38);
      topRuler.position.set(0, 0, topZ - 0.15);
      topRuler.rotation.y = 0.05;
      propsGroup.add(topRuler);

      const botRuler = makeRuler();
      botRuler.scale.setScalar(1.15);
      botRuler.position.set(-0.35, 0, botZ + 0.20);
      botRuler.rotation.y = -0.10;
      propsGroup.add(botRuler);

      [[-sideX - 0.40, 1.02, 1.35, 0x38bdf8, 0.4], [sideX + 0.40, 1.00, -1.25, 0xf97316, 1.7]].forEach(([cx, cy, cz, col, ph]) => {
        const cube = new THREE.Mesh(
          new THREE.BoxGeometry(0.30, 0.30, 0.30),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.3, roughness: 0.25, metalness: 0.5 })
        );
        cube.position.set(cx, cy, cz);
        propsGroup.add(cube);
        allActors.push({ stationKey, kind: 'spinFloat', m: cube, x: cx, y: cy, phase: ph });
      });
    } else if (theme.id === 'weight_lab') {
      const scale = makeBalanceScale();
      scale.root.scale.setScalar(1.28);
      scale.root.position.set(-sideX - 0.35, 0, -1.20);
      scale.root.rotation.y = 0.25;
      propsGroup.add(scale.root);
      allActors.push({ stationKey, kind: 'spinZ', m: scale.beam, speed: 0.35 });

      const w1 = makeWeightCylinder(1.30, 0xd4a348);
      w1.position.set(-sideX - 0.35, 0, 1.45);
      propsGroup.add(w1);
      const w2 = makeWeightCylinder(0.95, 0x94a3b8);
      w2.position.set(-sideX + 0.25, 0, 1.85);
      propsGroup.add(w2);

      const w3 = makeWeightCylinder(1.25, 0xd4a348);
      w3.position.set(sideX + 0.35, 0, -1.25);
      propsGroup.add(w3);
      const w4 = makeWeightCylinder(1.10, 0xb45309);
      w4.position.set(sideX + 0.35, 0, 1.50);
      propsGroup.add(w4);

      const topWt = makeWeightCylinder(1.05, 0xd4a348);
      topWt.position.set(-1.35, 0, topZ - 0.15);
      propsGroup.add(topWt);
      const topWt2 = makeWeightCylinder(0.85, 0x94a3b8);
      topWt2.position.set(1.45, 0, topZ - 0.15);
      propsGroup.add(topWt2);

      const botWt = makeWeightCylinder(1.15, 0xf59e0b);
      botWt.position.set(0, 0, botZ + 0.22);
      propsGroup.add(botWt);
    } else if (theme.id === 'temp_lab') {
      const therm1 = makeThermometer();
      therm1.scale.setScalar(1.12);
      therm1.position.set(-sideX - 0.35, 0, -1.10);
      propsGroup.add(therm1);

      const therm2 = makeThermometer();
      therm2.scale.setScalar(1.00);
      therm2.position.set(sideX + 0.35, 0, 1.35);
      propsGroup.add(therm2);

      const iceMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.35, roughness: 0.15, metalness: 0.3 });
      const sunMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xf43f5e, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.2 });
      [[-sideX - 0.35, 0.95, 1.45, iceMat, 0.4], [-1.45, 0.90, topZ - 0.15, iceMat, 1.4]].forEach(([x, y, z, mat, ph]) => {
        const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), mat);
        crystal.position.set(x, y, z);
        propsGroup.add(crystal);
        allActors.push({ stationKey, kind: 'spinFloat', m: crystal, x, y, phase: ph });
      });
      [[sideX + 0.35, 0.98, -1.25, sunMat, 0.9], [1.45, 0.90, topZ - 0.15, sunMat, 2.2], [0, 0.85, botZ + 0.22, sunMat, 3.0]].forEach(([x, y, z, mat, ph]) => {
        const orb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), mat);
        orb.position.set(x, y, z);
        propsGroup.add(orb);
        allActors.push({ stationKey, kind: 'spinFloat', m: orb, x, y, phase: ph });
      });
    } else if (theme.id === 'area_lab') {
      const plot1 = makePlotGrid();
      plot1.position.set(-sideX - 0.42, 0, -1.25);
      plot1.rotation.y = 0.18;
      propsGroup.add(plot1);

      const plot2 = makePlotGrid();
      plot2.scale.setScalar(0.92);
      plot2.position.set(sideX + 0.42, 0, 1.35);
      plot2.rotation.y = -0.22;
      propsGroup.add(plot2);

      const cabin = makeMiniCabin();
      cabin.scale.setScalar(0.88);
      cabin.position.set(sideX + 0.40, 0, -1.25);
      cabin.rotation.y = -0.4;
      propsGroup.add(cabin);

      const topRuler = makeRuler();
      topRuler.scale.setScalar(1.25);
      topRuler.position.set(0, 0, topZ - 0.15);
      propsGroup.add(topRuler);

      const botPlot = makePlotGrid();
      botPlot.scale.setScalar(0.78);
      botPlot.position.set(-1.35, 0, botZ + 0.22);
      propsGroup.add(botPlot);

      const botTape = makeTapeMeasure();
      botTape.scale.setScalar(0.95);
      botTape.position.set(1.45, 0, botZ + 0.22);
      botTape.rotation.y = -0.35;
      propsGroup.add(botTape);
    } else if (theme.id === 'volume_lab') {
      const b1 = makeBeaker(0x2dd4bf, 0.72);
      b1.scale.setScalar(1.15);
      b1.position.set(-sideX - 0.35, 0, -1.20);
      propsGroup.add(b1);

      const b2 = makeBeaker(0xa78bfa, 0.55);
      b2.scale.setScalar(1.02);
      b2.position.set(-sideX - 0.30, 0, 1.45);
      propsGroup.add(b2);

      const b3 = makeBeaker(0x38bdf8, 0.80);
      b3.scale.setScalar(1.12);
      b3.position.set(sideX + 0.35, 0, -1.25);
      propsGroup.add(b3);

      const b4 = makeBeaker(0xfbbf24, 0.48);
      b4.scale.setScalar(0.95);
      b4.position.set(sideX + 0.35, 0, 1.50);
      propsGroup.add(b4);

      const topB = makeBeaker(0x2dd4bf, 0.65);
      topB.scale.setScalar(0.88);
      topB.position.set(-1.40, 0, topZ - 0.15);
      propsGroup.add(topB);

      const botB = makeBeaker(0xa78bfa, 0.60);
      botB.scale.setScalar(0.88);
      botB.position.set(1.40, 0, botZ + 0.22);
      propsGroup.add(botB);

      [[1.45, 0.95, topZ - 0.15, 0x2dd4bf, 0.5], [-1.45, 0.92, botZ + 0.22, 0xa78bfa, 1.9]].forEach(([dx, dy, dz, col, ph]) => {
        const drop = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 14, 12),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.15, metalness: 0.2 })
        );
        drop.position.set(dx, dy, dz);
        propsGroup.add(drop);
        allActors.push({ stationKey, kind: 'spinFloat', m: drop, x: dx, y: dy, phase: ph });
      });
    } else if (theme.id === 'time_lab') {
      const hg1 = makeHourglass(0xfbbf24);
      hg1.position.set(-sideX - 0.35, 0, -1.35);
      propsGroup.add(hg1);

      const hg2 = makeHourglass(0x818cf8);
      hg2.scale.setScalar(0.90);
      hg2.position.set(sideX + 0.35, 0, 1.45);
      propsGroup.add(hg2);

      const sw1 = makeSpeedDial(0xfbbf24);
      sw1.position.set(sideX + 0.35, 0, -1.35);
      propsGroup.add(sw1);

      const sw2 = makeSpeedDial(0x818cf8);
      sw2.scale.setScalar(0.92);
      sw2.position.set(-sideX - 0.35, 0, 1.50);
      propsGroup.add(sw2);

      [[-1.40, 0.85, topZ - 0.15, 0xfbbf24, 0.4], [1.45, 0.90, botZ + 0.20, 0x818cf8, 2.0]].forEach(([rx, ry, rz, col, ph]) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.32, 0.06, 10, 24),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.42, roughness: 0.2, metalness: 0.6 })
        );
        ring.position.set(rx, ry, rz);
        propsGroup.add(ring);
        allActors.push({ stationKey, kind: 'spinFloat', m: ring, x: rx, y: ry, phase: ph });
      });
    } else if (theme.id === 'speed_lab') {
      const d1 = makeSpeedDial(0xef4444);
      d1.scale.setScalar(1.12);
      d1.position.set(-sideX - 0.35, 0, -1.30);
      propsGroup.add(d1);

      const d2 = makeSpeedDial(0x38bdf8);
      d2.scale.setScalar(1.05);
      d2.position.set(sideX + 0.35, 0, 1.45);
      propsGroup.add(d2);

      [[sideX + 0.35, 0.45, -1.35, 0xef4444], [-sideX - 0.35, 0.45, 1.50, 0x38bdf8]].forEach(([cx, cy, cz, col]) => {
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(0.34, 0.92, 6),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.25, roughness: 0.25, metalness: 0.5 })
        );
        cone.rotation.z = -Math.PI / 2;
        cone.position.set(cx, cy, cz);
        cone.castShadow = true;
        propsGroup.add(cone);
      });

      [[-1.35, 0.88, topZ - 0.15, 0xef4444, 0.7], [1.40, 0.88, botZ + 0.22, 0x38bdf8, 2.3]].forEach(([bx, by, bz, col, ph]) => {
        const bolt = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.28, 0),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.48, roughness: 0.2, metalness: 0.4 })
        );
        bolt.position.set(bx, by, bz);
        propsGroup.add(bolt);
        allActors.push({ stationKey, kind: 'spinFloat', m: bolt, x: bx, y: by, phase: ph });
      });
    } else if (theme.id === 'data_lab') {
      const s1 = makeServerTower(0x84cc16);
      s1.position.set(-sideX - 0.38, 0, -1.35);
      propsGroup.add(s1);

      const s2 = makeServerTower(0x22d3ee);
      s2.scale.setScalar(0.92);
      s2.position.set(sideX + 0.38, 0, 1.45);
      propsGroup.add(s2);

      [[sideX + 0.35, 0.14, -1.35, 0x84cc16], [-sideX - 0.35, 0.14, 1.45, 0x22d3ee]].forEach(([cx, cy, cz, col]) => {
        const chip = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.68), stdMat(0x0f1f18, 0.35, 0.55));
        chip.position.set(cx, cy, cz);
        chip.castShadow = true;
        propsGroup.add(chip);
        const core = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.04, 0.32),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.55, roughness: 0.2 })
        );
        core.position.set(cx, cy + 0.08, cz);
        propsGroup.add(core);
      });

      [[-1.40, 0.88, topZ - 0.15, 0x84cc16, 0.3], [1.40, 0.88, botZ + 0.22, 0x22d3ee, 1.8]].forEach(([dx, dy, dz, col, ph]) => {
        const cube = new THREE.Mesh(
          new THREE.BoxGeometry(0.34, 0.34, 0.34),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.42, roughness: 0.22, metalness: 0.35 })
        );
        cube.position.set(dx, dy, dz);
        propsGroup.add(cube);
        allActors.push({ stationKey, kind: 'spinFloat', m: cube, x: dx, y: dy, phase: ph });
      });
    } else if (theme.id === 'pressure_lab') {
      const t1 = makePressureTank(0x22d3ee);
      t1.position.set(-sideX - 0.35, 0, -1.35);
      propsGroup.add(t1);

      const t2 = makePressureTank(0xf59e0b);
      t2.scale.setScalar(0.92);
      t2.position.set(sideX + 0.35, 0, 1.45);
      propsGroup.add(t2);

      const g1 = makeSpeedDial(0x22d3ee);
      g1.position.set(sideX + 0.35, 0, -1.35);
      propsGroup.add(g1);

      const g2 = makeSpeedDial(0xf59e0b);
      g2.position.set(-sideX - 0.35, 0, 1.45);
      propsGroup.add(g2);

      [[-1.38, 0.92, topZ - 0.15, 0x22d3ee, 0.4], [1.38, 0.92, botZ + 0.22, 0xf59e0b, 2.0]].forEach(([ox, oy, oz, col, ph]) => {
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 16, 12),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.42, roughness: 0.2, metalness: 0.35 })
        );
        orb.position.set(ox, oy, oz);
        propsGroup.add(orb);
        allActors.push({ stationKey, kind: 'spinFloat', m: orb, x: ox, y: oy, phase: ph });
      });
    } else if (theme.id === 'power_lab') {
      const c1 = makeDynamoCoil(0xfbbf24);
      c1.position.set(-sideX - 0.35, 0, -1.35);
      propsGroup.add(c1);

      const c2 = makeDynamoCoil(0xa855f7);
      c2.scale.setScalar(0.92);
      c2.position.set(sideX + 0.35, 0, 1.45);
      propsGroup.add(c2);

      const c3 = makeDynamoCoil(0xfbbf24);
      c3.scale.setScalar(0.84);
      c3.position.set(sideX + 0.35, 0, -1.35);
      propsGroup.add(c3);

      const c4 = makeDynamoCoil(0xa855f7);
      c4.scale.setScalar(0.84);
      c4.position.set(-sideX - 0.35, 0, 1.45);
      propsGroup.add(c4);

      [[-1.40, 0.92, topZ - 0.15, 0xfbbf24, 0.6], [1.40, 0.92, botZ + 0.22, 0xa855f7, 2.1]].forEach(([dx, dy, dz, col, ph]) => {
        const core = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.28, 0),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.55, roughness: 0.18, metalness: 0.4 })
        );
        core.position.set(dx, dy, dz);
        propsGroup.add(core);
        allActors.push({ stationKey, kind: 'spinFloat', m: core, x: dx, y: dy, phase: ph });
      });
    } else if (theme.id === 'fuel_lab') {
      const f1 = makeFuelCan(0x4ade80);
      f1.position.set(-sideX - 0.35, 0, -1.35);
      propsGroup.add(f1);

      const f2 = makeFuelCan(0xf97316);
      f2.rotation.y = -0.35;
      f2.position.set(sideX + 0.35, 0, 1.45);
      propsGroup.add(f2);

      const fd1 = makeSpeedDial(0x4ade80);
      fd1.position.set(sideX + 0.35, 0, -1.35);
      propsGroup.add(fd1);

      const fd2 = makeSpeedDial(0xf97316);
      fd2.position.set(-sideX - 0.35, 0, 1.45);
      propsGroup.add(fd2);

      [[-1.38, 0.88, topZ - 0.15, 0x4ade80, 0.5], [1.38, 0.88, botZ + 0.22, 0xf97316, 1.9]].forEach(([dx, dy, dz, col, ph]) => {
        const drop = new THREE.Mesh(
          new THREE.ConeGeometry(0.22, 0.48, 12),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.42, roughness: 0.22, metalness: 0.25 })
        );
        drop.position.set(dx, dy, dz);
        propsGroup.add(drop);
        allActors.push({ stationKey, kind: 'spinFloat', m: drop, x: dx, y: dy, phase: ph });
      });
    } else if (theme.id === 'angle_lab') {
      const a1 = makeProtractorArc(0xe879f9);
      a1.position.set(-sideX - 0.35, 0, -1.30);
      a1.rotation.y = 0.35;
      propsGroup.add(a1);

      const a2 = makeProtractorArc(0x38bdf8);
      a2.position.set(sideX + 0.35, 0, 1.45);
      a2.rotation.y = -0.35;
      propsGroup.add(a2);

      const a3 = makeProtractorArc(0xe879f9);
      a3.scale.setScalar(0.86);
      a3.position.set(sideX + 0.35, 0, -1.35);
      propsGroup.add(a3);

      const a4 = makeProtractorArc(0x38bdf8);
      a4.scale.setScalar(0.86);
      a4.position.set(-sideX - 0.35, 0, 1.45);
      propsGroup.add(a4);

      [[-1.40, 0.90, topZ - 0.15, 0xe879f9, 0.8], [1.40, 0.90, botZ + 0.22, 0x38bdf8, 2.2]].forEach(([dx, dy, dz, col, ph]) => {
        const prism = new THREE.Mesh(
          new THREE.TetrahedronGeometry(0.30, 0),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, roughness: 0.22, metalness: 0.42 })
        );
        prism.position.set(dx, dy, dz);
        propsGroup.add(prism);
        allActors.push({ stationKey, kind: 'spinFloat', m: prism, x: dx, y: dy, phase: ph });
      });
    } else if (theme.id === 'bmi_lab') {
      const db1 = makeDumbbell(0x2dd4bf);
      db1.position.set(-sideX - 0.35, 0, -1.35);
      db1.rotation.y = 0.35;
      propsGroup.add(db1);

      const db2 = makeDumbbell(0xfb7185);
      db2.scale.setScalar(0.92);
      db2.position.set(sideX + 0.35, 0, 1.45);
      db2.rotation.y = -0.35;
      propsGroup.add(db2);

      const pillar1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.25, 0.32), stdMat(0x2dd4bf, 0.32, 0.35));
      pillar1.position.set(sideX + 0.35, 0.625, -1.35);
      pillar1.castShadow = true;
      propsGroup.add(pillar1);

      const pillar2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.92, 0.32), stdMat(0xfb7185, 0.32, 0.35));
      pillar2.position.set(-sideX - 0.35, 0.46, 1.45);
      pillar2.castShadow = true;
      propsGroup.add(pillar2);

      [[-1.38, 0.90, topZ - 0.15, 0x2dd4bf, 0.5], [1.38, 0.90, botZ + 0.22, 0xfb7185, 2.0]].forEach(([dx, dy, dz, col, ph]) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.28, 0.055, 8, 22),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, roughness: 0.22, metalness: 0.4 })
        );
        ring.position.set(dx, dy, dz);
        propsGroup.add(ring);
        allActors.push({ stationKey, kind: 'spinFloat', m: ring, x: dx, y: dy, phase: ph });
      });
    } else if (theme.id === 'bmr_lab') {
      const kb1 = makeKettlebell(0xfb923c);
      kb1.position.set(-sideX - 0.35, 0, -1.35);
      propsGroup.add(kb1);

      const kb2 = makeKettlebell(0x34d399);
      kb2.scale.setScalar(0.92);
      kb2.position.set(sideX + 0.35, 0, 1.45);
      propsGroup.add(kb2);

      const kb3 = makeKettlebell(0xfb923c);
      kb3.scale.setScalar(0.84);
      kb3.position.set(sideX + 0.35, 0, -1.35);
      propsGroup.add(kb3);

      const kb4 = makeKettlebell(0x34d399);
      kb4.scale.setScalar(0.84);
      kb4.position.set(-sideX - 0.35, 0, 1.45);
      propsGroup.add(kb4);

      [[-1.38, 0.92, topZ - 0.15, 0xfb923c, 0.4], [1.38, 0.92, botZ + 0.22, 0x34d399, 1.9]].forEach(([dx, dy, dz, col, ph]) => {
        const spark = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.26, 0),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.5, roughness: 0.2, metalness: 0.35 })
        );
        spark.position.set(dx, dy, dz);
        propsGroup.add(spark);
        allActors.push({ stationKey, kind: 'spinFloat', m: spark, x: dx, y: dy, phase: ph });
      });
    } else if (theme.id === 'hydration_lab') {
      const wb1 = makeWaterBottle(0x38bdf8);
      wb1.position.set(-sideX - 0.35, 0, -1.35);
      propsGroup.add(wb1);

      const wb2 = makeWaterBottle(0x818cf8);
      wb2.scale.setScalar(0.92);
      wb2.position.set(sideX + 0.35, 0, 1.45);
      propsGroup.add(wb2);

      const wb3 = makeWaterBottle(0x38bdf8);
      wb3.scale.setScalar(0.84);
      wb3.position.set(sideX + 0.35, 0, -1.35);
      propsGroup.add(wb3);

      const wb4 = makeWaterBottle(0x818cf8);
      wb4.scale.setScalar(0.84);
      wb4.position.set(-sideX - 0.35, 0, 1.45);
      propsGroup.add(wb4);

      [[-1.38, 0.90, topZ - 0.15, 0x38bdf8, 0.3], [1.38, 0.90, botZ + 0.22, 0x818cf8, 2.1]].forEach(([dx, dy, dz, col, ph]) => {
        const drop = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 16, 12),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, transparent: true, opacity: 0.9, roughness: 0.15 })
        );
        drop.scale.set(0.85, 1.25, 0.85);
        drop.position.set(dx, dy, dz);
        propsGroup.add(drop);
        allActors.push({ stationKey, kind: 'spinFloat', m: drop, x: dx, y: dy, phase: ph });
      });
    } else if (theme.id === 'emi_vault' || theme.id === 'gst_studio' || theme.id === 'discount_lab' || theme.id === 'sip_lab' || theme.id === 'fd_desk' || theme.id === 'split_cafe' || theme.id === 'margin_lab') {
      const makeCoinStack = (count, col = 0xfbbf24) => {
        const g = new THREE.Group();
        const coinGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.08, 18);
        const coinMat = stdMat(col, 0.22, 0.82);
        for (let i = 0; i < count; i++) {
          const coin = new THREE.Mesh(coinGeo, coinMat);
          coin.position.y = 0.04 + i * 0.088;
          coin.position.x = (i % 2 === 0 ? 0.01 : -0.01);
          coin.castShadow = true;
          g.add(coin);
        }
        return g;
      };

      const makeGoldBar = (col = 0xf59e0b) => {
        const g = new THREE.Group();
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.26, 0.44), stdMat(col, 0.2, 0.85));
        bar.position.y = 0.13;
        bar.castShadow = true;
        g.add(bar);
        return g;
      };

      const makeGrowthBars = (c1, c2, c3) => {
        const g = new THREE.Group();
        [[0.45, -0.32, c1], [0.78, 0, c2], [1.15, 0.32, c3]].forEach(([h, x, col]) => {
          const b = new THREE.Mesh(new THREE.BoxGeometry(0.24, h, 0.24), stdMat(col, 0.28, 0.45));
          b.position.set(x, h * 0.5, 0);
          b.castShadow = true;
          g.add(b);
        });
        return g;
      };

      const p1 = theme.rails[0];
      const p2 = theme.rails[1];

      if (theme.id === 'emi_vault' || theme.id === 'fd_desk') {
        const s1 = makeCoinStack(8, p1);
        s1.position.set(-sideX - 0.35, 0, -1.3);
        propsGroup.add(s1);
        const s2 = makeCoinStack(5, p2);
        s2.position.set(-sideX - 0.35, 0, 1.45);
        propsGroup.add(s2);
        const gb1 = makeGoldBar(p1);
        gb1.position.set(sideX + 0.38, 0, -1.3);
        gb1.rotation.y = 0.35;
        propsGroup.add(gb1);
        const s3 = makeCoinStack(6, p2);
        s3.position.set(sideX + 0.38, 0, 1.45);
        propsGroup.add(s3);
      } else if (theme.id === 'sip_lab' || theme.id === 'margin_lab') {
        const g1 = makeGrowthBars(p2, p1, 0x4ade80);
        g1.position.set(-sideX - 0.35, 0, -1.35);
        g1.rotation.y = 0.28;
        propsGroup.add(g1);
        const g2 = makeGrowthBars(p1, 0x4ade80, p2);
        g2.scale.setScalar(0.85);
        g2.position.set(sideX + 0.38, 0, 1.4);
        g2.rotation.y = -0.3;
        propsGroup.add(g2);
        const s1 = makeCoinStack(6, p1);
        s1.position.set(sideX + 0.38, 0, -1.35);
        propsGroup.add(s1);
        const s2 = makeCoinStack(4, p2);
        s2.position.set(-sideX - 0.35, 0, 1.4);
        propsGroup.add(s2);
      } else {
        // gst_studio, discount_lab, split_cafe: sleek coin stacks + receipt/card blocks.
        const s1 = makeCoinStack(7, p1);
        s1.position.set(-sideX - 0.35, 0, -1.3);
        propsGroup.add(s1);
        const s2 = makeCoinStack(5, p2);
        s2.position.set(sideX + 0.38, 0, 1.4);
        propsGroup.add(s2);
        const card = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.62), stdMat(p1, 0.25, 0.65));
        card.position.set(sideX + 0.38, 0.06, -1.3);
        card.rotation.y = -0.25;
        card.castShadow = true;
        propsGroup.add(card);
        const tag = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.10, 0.52), stdMat(p2, 0.32, 0.45));
        tag.position.set(-sideX - 0.35, 0.07, 1.4);
        tag.rotation.y = 0.22;
        tag.castShadow = true;
        propsGroup.add(tag);
      }

      [[-1.38, 0.92, topZ - 0.15, p1, 0.4], [1.38, 0.92, botZ + 0.22, p2, 2.0]].forEach(([dx, dy, dz, col, ph]) => {
        const gem = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.22, 0),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.42, roughness: 0.2, metalness: 0.65 })
        );
        gem.position.set(dx, dy, dz);
        propsGroup.add(gem);
        allActors.push({ stationKey, kind: 'spinFloat', m: gem, x: dx, y: dy, phase: ph });
      });
    }
  }

  THEMES.forEach((theme, idx) => {
    const x = idx * STATION_SPACING;
    const stationRoot = new THREE.Group();
    stationRoot.position.set(x, 0, 0);
    scene.add(stationRoot);

    const calcParts = buildThemedCalculator(theme, stationRoot, idx);
    buildStationEnvironment(theme, stationRoot, idx);

    stations.push({ index: idx, x, theme, root: stationRoot, ...calcParts });
  });

  // Build dedicated Currency Mint Vault station on the vertical axis (world -Z).
  const fxRoot = new THREE.Group();
  fxRoot.position.set(0, 0, CURRENCY_Z_OFFSET);
  scene.add(fxRoot);
  const fxParts = buildCurrencyTerminal(CURRENCY_THEME, fxRoot, 'currency');
  buildStationEnvironment(CURRENCY_THEME, fxRoot, 'currency');
  const currencyStation = {
    index: 'currency',
    z: CURRENCY_Z_OFFSET,
    theme: CURRENCY_THEME,
    root: fxRoot,
    ...fxParts
  };

  // Build dedicated Birthday Celebration Lounge station on the lower vertical axis (world +Z).
  const bdayRoot = new THREE.Group();
  bdayRoot.position.set(0, 0, BIRTHDAY_Z_OFFSET);
  scene.add(bdayRoot);
  const bdayParts = buildBirthdayTerminal(BIRTHDAY_THEME, bdayRoot, 'birthday');
  buildStationEnvironment(BIRTHDAY_THEME, bdayRoot, 'birthday');
  const birthdayStation = {
    index: 'birthday',
    z: BIRTHDAY_Z_OFFSET,
    theme: BIRTHDAY_THEME,
    root: bdayRoot,
    ...bdayParts
  };

  const unitStations = {};
  UNIT_MODES.forEach((cat) => {
    const theme = UNIT_THEMES[cat];
    const z = UNIT_Z_OFFSETS[cat];
    const uRoot = new THREE.Group();
    uRoot.position.set(0, 0, z);
    scene.add(uRoot);
    const uParts = buildUnitConsole(theme, uRoot, cat, { hasSign: cat === 'temperature' });
    buildStationEnvironment(theme, uRoot, cat);
    unitStations[cat] = {
      index: cat,
      z,
      theme,
      root: uRoot,
      ...uParts
    };
  });

  function buildHealthConsole(theme, stationRoot, stationKey, mode) {
    const calcRoot = new THREE.Group();
    stationRoot.add(calcRoot);

    const calcFlat = new THREE.Group();
    calcFlat.rotation.x = -Math.PI / 2;
    calcFlat.position.y = BODY_D + 0.08;
    calcRoot.add(calcFlat);

    const deskMat = new THREE.Mesh(deskMatGeo, stdMat(theme.matColor, 0.92, 0.02));
    deskMat.position.z = -BODY_D - 0.06;
    calcFlat.add(deskMat);

    const bodyGeo = new THREE.ExtrudeGeometry(roundedRect(BODY_W, BODY_H, 0.42), {
      depth: BODY_D, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 4
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, stdMat(theme.chassis.color, theme.chassis.rough, theme.chassis.metal));
    bodyMesh.position.z = -BODY_D;
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    calcFlat.add(bodyMesh);

    [-1, 1].forEach((side, idx) => {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, BODY_H - 0.9, 0.24),
        stdMat(theme.rails[idx], 0.28, 0.56)
      );
      rail.position.set(side * (BODY_W * 0.5 + 0.07), 0, -BODY_D * 0.45);
      rail.castShadow = true;
      calcFlat.add(rail);
    });

    const topBar = new THREE.Mesh(
      new THREE.BoxGeometry(BODY_W - 1.2, 0.14, 0.16),
      stdMat(theme.topBarColor, 0.24, 0.62)
    );
    topBar.position.set(0, BODY_H * 0.5 - 0.22, 0.07);
    calcFlat.add(topBar);

    const hDispH = 3.55;
    const hDispY = BODY_H * 0.5 - PAD_TOP - hDispH * 0.5;
    const bezelGeo = new THREE.ExtrudeGeometry(roundedRect(GRID_W + 0.14, hDispH + 0.16, 0.22), {
      depth: 0.14, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3
    });
    const bezelMesh = new THREE.Mesh(bezelGeo, stdMat(theme.bezel.color, theme.bezel.rough, theme.bezel.metal));
    bezelMesh.position.set(0, hDispY, -0.02);
    calcFlat.add(bezelMesh);

    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 768;
    lcdCanvas.height = 540;
    const lcdCtx = lcdCanvas.getContext('2d');
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    lcdTex.anisotropy = 4;

    const lcdPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(GRID_W - 0.08, hDispH - 0.08),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    lcdPlane.position.set(0, hDispY, 0.16);
    calcFlat.add(lcdPlane);

    const keyGroups = [];
    const keypadTop = hDispY - hDispH * 0.5 - 0.34;
    const btnH = 0.86;
    const rowGap = 0.22;
    const colGap = 0.18;
    const btnW = (GRID_W - colGap) * 0.5;

    const layouts = {
      bmi: [
        [{ id: 'H_DOWN', label: 'H −', kind: 'num' }, { id: 'H_UP', label: 'H +', kind: 'op' }],
        [{ id: 'W_DOWN', label: 'W −', kind: 'num' }, { id: 'W_UP', label: 'W +', kind: 'op' }],
        [{ id: 'TOGGLE_UNIT', label: 'UNIT', kind: 'fn' }, { id: 'COPY', label: 'COPY BMI', kind: 'eq' }]
      ],
      bmr: [
        [{ id: 'AGE_DOWN', label: 'AGE −', kind: 'num' }, { id: 'AGE_UP', label: 'AGE +', kind: 'op' }],
        [{ id: 'TOGGLE_SEX', label: 'M / F', kind: 'fn' }, { id: 'NEXT_ACT', label: 'ACTIVITY', kind: 'op' }],
        [{ id: 'W_DOWN', label: 'W −', kind: 'num' }, { id: 'COPY', label: 'COPY BMR', kind: 'eq' }]
      ],
      hydration: [
        [{ id: 'W_DOWN', label: 'W −', kind: 'num' }, { id: 'W_UP', label: 'W +', kind: 'op' }],
        [{ id: 'WAIST_DOWN', label: 'WAIST −', kind: 'num' }, { id: 'WAIST_UP', label: 'WAIST +', kind: 'op' }],
        [{ id: 'TOGGLE_SEX', label: 'M / F', kind: 'fn' }, { id: 'COPY', label: 'COPY STATS', kind: 'eq' }]
      ]
    };

    const rows = layouts[mode] || layouts.bmi;
    rows.forEach((row, rIdx) => {
      const cy = keypadTop - btnH * 0.5 - rIdx * (btnH + rowGap);
      row.forEach((def, cIdx) => {
        const cx = -GRID_W * 0.5 + btnW * 0.5 + cIdx * (btnW + colGap);
        const pal = theme.keys[def.kind];
        const kg = new THREE.Group();
        kg.position.set(cx, cy, 0.08);
        kg.userData = { def, baseZ: 0.08, pressDepth: 0.14 };

        const kGeo = new THREE.ExtrudeGeometry(roundedRect(btnW - 0.04, btnH - 0.04, 0.18), {
          depth: keyDepth, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 3
        });
        const kMesh = new THREE.Mesh(kGeo, stdMat(pal.bg, pal.rough, pal.metal));
        kMesh.castShadow = true;
        kMesh.receiveShadow = true;
        kMesh.userData.keyGroup = kg;
        kg.add(kMesh);

        const lc = document.createElement('canvas');
        lc.width = 320;
        lc.height = 160;
        const lctx = lc.getContext('2d');
        lctx.fillStyle = pal.fg;
        lctx.font = '800 42px ui-sans-serif, system-ui, sans-serif';
        lctx.textAlign = 'center';
        lctx.textBaseline = 'middle';
        lctx.fillText(def.label, 160, 82);
        const ltex = new THREE.CanvasTexture(lc);
        ltex.anisotropy = 4;

        const face = new THREE.Mesh(
          new THREE.PlaneGeometry(btnW - 0.16, btnH - 0.16),
          new THREE.MeshBasicMaterial({ map: ltex, transparent: true })
        );
        face.position.z = keyDepth + 0.05;
        face.userData.keyGroup = kg;
        kg.add(face);

        calcFlat.add(kg);
        keyGroups.push(kg);
      });
    });

    return { calcRoot, lcdCanvas, lcdCtx, lcdTex, keyGroups };
  }

  const healthStations = {};
  HEALTH_MODES.forEach((mode) => {
    const theme = HEALTH_THEMES[mode];
    const z = HEALTH_Z_OFFSETS[mode];
    const hRoot = new THREE.Group();
    hRoot.position.set(0, 0, z);
    scene.add(hRoot);
    const hParts = buildHealthConsole(theme, hRoot, mode, mode);
    buildStationEnvironment(theme, hRoot, mode);
    healthStations[mode] = {
      index: mode,
      z,
      theme,
      root: hRoot,
      ...hParts
    };
  });

  function buildFinanceConsole(theme, stationRoot, stationKey, mode) {
    const calcRoot = new THREE.Group();
    stationRoot.add(calcRoot);
    const calcFlat = new THREE.Group();
    calcFlat.rotation.x = -Math.PI / 2;
    calcFlat.position.y = BODY_D * 0.5;
    calcRoot.add(calcFlat);

    const chassisGeo = new THREE.ExtrudeGeometry(roundedRect(BODY_W, BODY_H, 0.45), {
      depth: BODY_D, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.08, bevelSegments: 4
    });
    chassisGeo.translate(0, 0, -BODY_D);
    const chassisMesh = new THREE.Mesh(chassisGeo, stdMat(theme.chassis.color, theme.chassis.rough, theme.chassis.metal));
    chassisMesh.castShadow = true;
    chassisMesh.receiveShadow = true;
    calcFlat.add(chassisMesh);

    const railGeo = new THREE.BoxGeometry(0.11, BODY_H - 1.0, 0.16);
    [-1, 1].forEach((side, i) => {
      const rail = new THREE.Mesh(railGeo, stdMat(theme.rails[i], 0.25, 0.60));
      rail.position.set(side * (BODY_W * 0.5 + 0.03), 0, -BODY_D * 0.42);
      calcFlat.add(rail);
    });

    const topBar = new THREE.Mesh(
      new THREE.BoxGeometry(BODY_W - 1.2, 0.14, 0.16),
      stdMat(theme.topBarColor, 0.24, 0.62)
    );
    topBar.position.set(0, BODY_H * 0.5 - 0.22, 0.07);
    calcFlat.add(topBar);

    const fDispH = 3.55;
    const fDispY = BODY_H * 0.5 - PAD_TOP - fDispH * 0.5;
    const bezelGeo = new THREE.ExtrudeGeometry(roundedRect(GRID_W + 0.14, fDispH + 0.16, 0.22), {
      depth: 0.14, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3
    });
    const bezelMesh = new THREE.Mesh(bezelGeo, stdMat(theme.bezel.color, theme.bezel.rough, theme.bezel.metal));
    bezelMesh.position.set(0, fDispY, -0.02);
    calcFlat.add(bezelMesh);

    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 768;
    lcdCanvas.height = 540;
    const lcdCtx = lcdCanvas.getContext('2d');
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    lcdTex.anisotropy = 4;

    const lcdPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(GRID_W - 0.08, fDispH - 0.08),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    lcdPlane.position.set(0, fDispY, 0.16);
    calcFlat.add(lcdPlane);

    const keyGroups = [];
    const keypadTop = fDispY - fDispH * 0.5 - 0.34;
    const btnH = 0.86;
    const rowGap = 0.22;
    const colGap = 0.18;
    const btnW = (GRID_W - colGap) * 0.5;

    const layouts = {
      emi: [
        [{ id: 'EMI_P_DOWN', label: 'LOAN −', kind: 'num' }, { id: 'EMI_P_UP', label: 'LOAN +', kind: 'op' }],
        [{ id: 'EMI_R_DOWN', label: 'RATE −', kind: 'num' }, { id: 'EMI_R_UP', label: 'RATE +', kind: 'op' }],
        [{ id: 'EMI_TENURE_UNIT', label: 'MO / YR', kind: 'fn' }, { id: 'COPY', label: 'COPY EMI', kind: 'eq' }]
      ],
      gst: [
        [{ id: 'GST_5', label: '5% GST', kind: 'num' }, { id: 'GST_12', label: '12% GST', kind: 'num' }],
        [{ id: 'GST_18', label: '18% GST', kind: 'op' }, { id: 'GST_28', label: '28% GST', kind: 'op' }],
        [{ id: 'GST_MODE', label: 'EX / INC', kind: 'fn' }, { id: 'COPY', label: 'COPY GST', kind: 'eq' }]
      ],
      discount: [
        [{ id: 'DISC_10', label: '10% OFF', kind: 'num' }, { id: 'DISC_20', label: '20% OFF', kind: 'num' }],
        [{ id: 'DISC_30', label: '30% OFF', kind: 'op' }, { id: 'DISC_50', label: '50% OFF', kind: 'op' }],
        [{ id: 'DISC_EXTRA', label: '+10% EXT', kind: 'fn' }, { id: 'COPY', label: 'COPY DEAL', kind: 'eq' }]
      ],
      sip: [
        [{ id: 'SIP_AMT_DOWN', label: 'AMT −', kind: 'num' }, { id: 'SIP_AMT_UP', label: 'AMT +', kind: 'op' }],
        [{ id: 'SIP_YR_DOWN', label: 'YRS −', kind: 'num' }, { id: 'SIP_YR_UP', label: 'YRS +', kind: 'op' }],
        [{ id: 'SIP_MODE', label: 'SIP / LS', kind: 'fn' }, { id: 'COPY', label: 'COPY SIP', kind: 'eq' }]
      ],
      fd: [
        [{ id: 'FD_P_DOWN', label: 'AMT −', kind: 'num' }, { id: 'FD_P_UP', label: 'AMT +', kind: 'op' }],
        [{ id: 'FD_R_DOWN', label: 'RATE −', kind: 'num' }, { id: 'FD_R_UP', label: 'RATE +', kind: 'op' }],
        [{ id: 'FD_MODE', label: 'FD / SI', kind: 'fn' }, { id: 'COPY', label: 'COPY FD', kind: 'eq' }]
      ],
      split: [
        [{ id: 'SPLIT_TIP_DOWN', label: 'TIP −', kind: 'num' }, { id: 'SPLIT_TIP_UP', label: 'TIP +', kind: 'op' }],
        [{ id: 'SPLIT_PPL_DOWN', label: 'PPL −', kind: 'num' }, { id: 'SPLIT_PPL_UP', label: 'PPL +', kind: 'op' }],
        [{ id: 'SPLIT_TIP_0', label: 'NO TIP', kind: 'fn' }, { id: 'COPY', label: 'COPY SPLIT', kind: 'eq' }]
      ],
      margin: [
        [{ id: 'MGN_COST_DOWN', label: 'COST −', kind: 'num' }, { id: 'MGN_COST_UP', label: 'COST +', kind: 'op' }],
        [{ id: 'MGN_SELL_DOWN', label: 'SELL −', kind: 'num' }, { id: 'MGN_SELL_UP', label: 'SELL +', kind: 'op' }],
        [{ id: 'MGN_PLUS25', label: '+25% MRK', kind: 'fn' }, { id: 'COPY', label: 'COPY MGN', kind: 'eq' }]
      ]
    };

    const rows = layouts[mode] || layouts.emi;
    rows.forEach((row, rIdx) => {
      const cy = keypadTop - btnH * 0.5 - rIdx * (btnH + rowGap);
      row.forEach((def, cIdx) => {
        const cx = -GRID_W * 0.5 + btnW * 0.5 + cIdx * (btnW + colGap);
        const pal = theme.keys[def.kind];
        const kg = new THREE.Group();
        kg.position.set(cx, cy, 0.08);
        kg.userData = { def, baseZ: 0.08, pressDepth: 0.14 };

        const kGeo = new THREE.ExtrudeGeometry(roundedRect(btnW - 0.04, btnH - 0.04, 0.18), {
          depth: keyDepth, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 3
        });
        const kMesh = new THREE.Mesh(kGeo, stdMat(pal.bg, pal.rough, pal.metal));
        kMesh.castShadow = true;
        kMesh.receiveShadow = true;
        kMesh.userData.keyGroup = kg;
        kg.add(kMesh);

        const lc = document.createElement('canvas');
        lc.width = 320;
        lc.height = 160;
        const lctx = lc.getContext('2d');
        lctx.fillStyle = pal.fg;
        lctx.font = '800 40px ui-sans-serif, system-ui, sans-serif';
        lctx.textAlign = 'center';
        lctx.textBaseline = 'middle';
        lctx.fillText(def.label, 160, 82);
        const ltex = new THREE.CanvasTexture(lc);
        ltex.anisotropy = 4;

        const face = new THREE.Mesh(
          new THREE.PlaneGeometry(btnW - 0.16, btnH - 0.16),
          new THREE.MeshBasicMaterial({ map: ltex, transparent: true })
        );
        face.position.z = keyDepth + 0.05;
        face.userData.keyGroup = kg;
        kg.add(face);

        calcFlat.add(kg);
        keyGroups.push(kg);
      });
    });

    return { calcRoot, lcdCanvas, lcdCtx, lcdTex, keyGroups };
  }

  const financeStations = {};
  FINANCE_MODES.forEach((mode) => {
    const theme = FINANCE_THEMES[mode];
    const z = FINANCE_Z_OFFSETS[mode];
    const fRoot = new THREE.Group();
    fRoot.position.set(0, 0, z);
    scene.add(fRoot);
    const fParts = buildFinanceConsole(theme, fRoot, mode, mode);
    buildStationEnvironment(theme, fRoot, mode);
    financeStations[mode] = {
      index: mode,
      z,
      theme,
      root: fRoot,
      ...fParts
    };
  });

  function drawSingleLcd(st, topLine, mainLine) {
    const { lcdCanvas, lcdCtx, lcdTex, theme } = st;
    const w = lcdCanvas.width;
    const h = lcdCanvas.height;
    const c = theme.lcd;

    lcdCtx.fillStyle = c.bg;
    lcdCtx.fillRect(0, 0, w, h);

    lcdCtx.strokeStyle = c.border;
    lcdCtx.lineWidth = 6;
    lcdCtx.strokeRect(4, 4, w - 8, h - 8);

    const sheen = lcdCtx.createLinearGradient(0, 0, w * 0.6, h);
    sheen.addColorStop(0, c.sheen);
    sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
    lcdCtx.fillStyle = sheen;
    lcdCtx.fillRect(0, 0, w, h);

    lcdCtx.fillStyle = c.expr;
    lcdCtx.textAlign = 'right';
    lcdCtx.font = '600 28px "JetBrains Mono", monospace';
    lcdCtx.fillText(topLine.slice(-30), w - 26, 66);

    lcdCtx.fillStyle = c.val;
    const len = mainLine.length;
    const size = len > 13 ? 56 : (len > 10 ? 70 : 92);
    lcdCtx.font = `700 ${size}px "JetBrains Mono", monospace`;
    lcdCtx.fillText(mainLine, w - 26, 188);

    lcdTex.needsUpdate = true;
  }

  function drawCurrencyLcd(rawAmount) {
    const { lcdCanvas, lcdCtx, lcdTex, theme } = currencyStation;
    const w = lcdCanvas.width;
    const h = lcdCanvas.height;
    const c = theme.lcd;

    lcdCtx.fillStyle = c.bg;
    lcdCtx.fillRect(0, 0, w, h);

    lcdCtx.strokeStyle = c.border;
    lcdCtx.lineWidth = 6;
    lcdCtx.strokeRect(4, 4, w - 8, h - 8);

    const sheen = lcdCtx.createLinearGradient(0, 0, w * 0.6, h);
    sheen.addColorStop(0, c.sheen);
    sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
    lcdCtx.fillStyle = sheen;
    lcdCtx.fillRect(0, 0, w, h);

    const fromMeta = getCurrencyMeta(fxState.from);
    const amountStr = rawAmount && rawAmount.length ? rawAmount : '0';
    const [intPart, decPart] = amountStr.split('.');
    const numInt = Number(intPart || '0');
    const grouped = Number.isFinite(numInt) ? numInt.toLocaleString('en-US') : intPart;
    const fromText = `${fromMeta.symbol}${decPart !== undefined ? `${grouped}.${decPart}` : grouped}`;
    const toText = formatCurrencyDisplay(amountStr);

    // Top FROM card
    lcdCtx.fillStyle = 'rgba(255,255,255,0.06)';
    lcdCtx.fillRect(22, 22, w - 44, 152);
    lcdCtx.fillStyle = '#a7f3d0';
    lcdCtx.textAlign = 'left';
    lcdCtx.font = '700 24px Inter, system-ui, sans-serif';
    lcdCtx.fillText(`FROM • ${fxState.from}`, 40, 58);

    lcdCtx.fillStyle = '#ffffff';
    lcdCtx.textAlign = 'right';
    const fromSize = fromText.length > 12 ? 52 : (fromText.length > 9 ? 64 : 76);
    lcdCtx.font = `700 ${fromSize}px "JetBrains Mono", monospace`;
    lcdCtx.fillText(fromText, w - 40, 140);

    // Center live rate divider
    lcdCtx.fillStyle = 'rgba(212,163,72,0.22)';
    lcdCtx.fillRect(22, 186, w - 44, 42);
    lcdCtx.fillStyle = '#fcd34d';
    lcdCtx.textAlign = 'left';
    lcdCtx.font = '600 22px "JetBrains Mono", monospace';
    lcdCtx.fillText(getUnitRateText(), 40, 215);
    lcdCtx.fillStyle = fxState.status === 'Live' ? '#6ee7b7' : '#fde68a';
    lcdCtx.textAlign = 'right';
    lcdCtx.font = '700 20px Inter, system-ui, sans-serif';
    lcdCtx.fillText(fxState.status.toUpperCase(), w - 40, 214);

    // Bottom TO card
    lcdCtx.fillStyle = 'rgba(16,185,129,0.12)';
    lcdCtx.fillRect(22, 240, w - 44, 154);
    lcdCtx.fillStyle = '#fcd34d';
    lcdCtx.textAlign = 'left';
    lcdCtx.font = '700 24px Inter, system-ui, sans-serif';
    lcdCtx.fillText(`TO • ${fxState.to}`, 40, 276);

    lcdCtx.fillStyle = c.val;
    lcdCtx.textAlign = 'right';
    const toSize = toText.length > 13 ? 52 : (toText.length > 10 ? 64 : 78);
    lcdCtx.font = `700 ${toSize}px "JetBrains Mono", monospace`;
    lcdCtx.fillText(toText, w - 40, 360);

    lcdTex.needsUpdate = true;
  }

  function drawBirthdayLcd() {
    const { lcdCanvas, lcdCtx, lcdTex, theme } = birthdayStation;
    const w = lcdCanvas.width;
    const h = lcdCanvas.height;
    const c = theme.lcd;

    lcdCtx.fillStyle = c.bg;
    lcdCtx.fillRect(0, 0, w, h);

    lcdCtx.strokeStyle = c.border;
    lcdCtx.lineWidth = 8;
    lcdCtx.strokeRect(4, 4, w - 8, h - 8);

    const sheen = lcdCtx.createLinearGradient(0, 0, w * 0.7, h * 0.6);
    sheen.addColorStop(0, c.sheen);
    sheen.addColorStop(0.55, 'rgba(255,255,255,0)');
    lcdCtx.fillStyle = sheen;
    lcdCtx.fillRect(0, 0, w, h);

    const stats = calculateBirthdayStats();

    // 1. Top DOB + Zodiac Banner
    lcdCtx.fillStyle = 'rgba(255,255,255,0.06)';
    lcdCtx.fillRect(28, 28, w - 224, 174);
    lcdCtx.strokeStyle = 'rgba(244,114,182,0.40)';
    lcdCtx.lineWidth = 3;
    lcdCtx.strokeRect(28, 28, w - 224, 174);

    lcdCtx.textAlign = 'left';
    lcdCtx.fillStyle = '#f9a8d4';
    lcdCtx.font = '700 24px Inter, system-ui, sans-serif';
    lcdCtx.fillText('DATE OF BIRTH', 50, 68);

    lcdCtx.fillStyle = '#ffffff';
    lcdCtx.font = '700 54px "JetBrains Mono", monospace';
    const dobFormatted = stats.valid
      ? `${String(stats.day).padStart(2, '0')} ${SHORT_MONTHS[stats.month - 1].toUpperCase()} ${stats.year}`
      : 'SELECT DOB';
    lcdCtx.fillText(dobFormatted, 50, 134);

    lcdCtx.fillStyle = '#ddd6fe';
    lcdCtx.font = '600 24px Inter, system-ui, sans-serif';
    lcdCtx.fillText(stats.valid ? `BORN ON ${stats.bornWeekday.toUpperCase()}` : 'USE BUTTON ABOVE', 50, 180);

    // Zodiac Pill
    const zX = w - 180;
    lcdCtx.fillStyle = 'rgba(253,224,71,0.14)';
    lcdCtx.fillRect(zX, 28, 152, 174);
    lcdCtx.strokeStyle = 'rgba(253,224,71,0.45)';
    lcdCtx.lineWidth = 3;
    lcdCtx.strokeRect(zX, 28, 152, 174);
    lcdCtx.fillStyle = '#fde047';
    lcdCtx.textAlign = 'center';
    lcdCtx.font = '700 62px Inter, system-ui, sans-serif';
    lcdCtx.fillText(stats.valid ? stats.zodiac.symbol : '?', zX + 76, 114);
    lcdCtx.fillStyle = '#fbcfe8';
    lcdCtx.font = '700 22px Inter, system-ui, sans-serif';
    lcdCtx.fillText(stats.valid ? stats.zodiac.name.toUpperCase().slice(0, 9) : 'ZODIAC', zX + 76, 172);

    // 2. Hero Age Panel (3 Large Stat Tiles: YEARS | MONTHS | DAYS)
    lcdCtx.fillStyle = stats.valid && stats.isBirthdayToday ? 'rgba(250,204,21,0.18)' : 'rgba(168,85,247,0.16)';
    lcdCtx.fillRect(28, 224, w - 56, 286);

    lcdCtx.textAlign = 'center';
    lcdCtx.fillStyle = stats.valid && stats.isBirthdayToday ? '#fde047' : '#f9a8d4';
    lcdCtx.font = '700 28px Inter, system-ui, sans-serif';
    const heroTitle = !stats.valid
      ? stats.reason
      : (stats.isBirthdayToday ? `HAPPY BIRTHDAY! TURNING ${stats.years}` : 'YOUR EXACT AGE');
    lcdCtx.fillText(heroTitle, w / 2, 272);

    if (stats.valid) {
      const tileW = (w - 116) / 3;
      const ageParts = [
        { num: String(stats.years),  lbl: 'YEARS',  col: '#fde047' },
        { num: String(stats.months), lbl: 'MONTHS', col: '#ffffff' },
        { num: String(stats.days),   lbl: 'DAYS',   col: '#f9a8d4' }
      ];
      ageParts.forEach((p, idx) => {
        const tx = 44 + idx * (tileW + 14);
        lcdCtx.fillStyle = 'rgba(18,8,36,0.58)';
        lcdCtx.fillRect(tx, 296, tileW, 192);
        lcdCtx.strokeStyle = 'rgba(244,114,182,0.32)';
        lcdCtx.lineWidth = 2;
        lcdCtx.strokeRect(tx, 296, tileW, 192);

        lcdCtx.fillStyle = p.col;
        lcdCtx.font = '700 92px "JetBrains Mono", monospace';
        lcdCtx.fillText(p.num, tx + tileW / 2, 412);

        lcdCtx.fillStyle = '#fbcfe8';
        lcdCtx.font = '700 24px Inter, system-ui, sans-serif';
        lcdCtx.fillText(p.lbl, tx + tileW / 2, 466);
      });
    }

    // 3. Next Birthday Countdown Banner
    lcdCtx.fillStyle = 'rgba(244,114,182,0.16)';
    lcdCtx.fillRect(28, 532, w - 56, 174);
    lcdCtx.strokeStyle = 'rgba(244,114,182,0.42)';
    lcdCtx.lineWidth = 3;
    lcdCtx.strokeRect(28, 532, w - 56, 174);

    lcdCtx.textAlign = 'center';
    lcdCtx.fillStyle = '#fbcfe8';
    lcdCtx.font = '700 24px Inter, system-ui, sans-serif';
    lcdCtx.fillText('NEXT BIRTHDAY COUNTDOWN', w / 2, 574);

    lcdCtx.fillStyle = '#fde047';
    lcdCtx.font = '700 62px "JetBrains Mono", monospace';
    const nextMain = !stats.valid
      ? '---'
      : (stats.isBirthdayToday ? 'TODAY!' : `${stats.daysUntil} DAYS LEFT`);
    lcdCtx.fillText(nextMain, w / 2, 646);

    lcdCtx.fillStyle = '#f5f3ff';
    lcdCtx.font = '600 25px Inter, system-ui, sans-serif';
    const nextSub = !stats.valid
      ? ''
      : (stats.isBirthdayToday ? 'Celebrate your special day!' : `Turning ${stats.nextAge} on ${stats.nextWeekday}`);
    lcdCtx.fillText(nextSub, w / 2, 690);

    // 4. Bottom 2x2 Life Stats Grid
    const boxW = (w - 76) / 2;
    const boxH = 122;
    const totalMonths = stats.valid ? (stats.years * 12 + stats.months) : 0;
    const lifeStats = [
      { label: 'TOTAL DAYS',   val: stats.valid ? stats.totalDays.toLocaleString('en-US') : '---',  col: '#ffffff', bg: 'rgba(56,189,248,0.14)',  x: 28,          y: 728 },
      { label: 'TOTAL WEEKS',  val: stats.valid ? stats.totalWeeks.toLocaleString('en-US') : '---', col: '#7dd3fc', bg: 'rgba(56,189,248,0.14)',  x: 48 + boxW,   y: 728 },
      { label: 'TOTAL MONTHS', val: stats.valid ? totalMonths.toLocaleString('en-US') : '---',      col: '#f9a8d4', bg: 'rgba(168,85,247,0.16)', x: 28,          y: 866 },
      { label: 'TOTAL HOURS',  val: stats.valid ? stats.totalHours.toLocaleString('en-US') : '---', col: '#fde047', bg: 'rgba(168,85,247,0.16)', x: 48 + boxW,   y: 866 }
    ];

    lifeStats.forEach((item) => {
      lcdCtx.fillStyle = item.bg;
      lcdCtx.fillRect(item.x, item.y, boxW, boxH);
      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = '#e2e8f0';
      lcdCtx.font = '700 22px Inter, system-ui, sans-serif';
      lcdCtx.fillText(item.label, item.x + 22, item.y + 42);

      lcdCtx.fillStyle = item.col;
      lcdCtx.font = '700 44px "JetBrains Mono", monospace';
      lcdCtx.fillText(item.val, item.x + 22, item.y + 98);
    });

    lcdTex.needsUpdate = true;
  }

  function drawUnitLcd(st, cat, rawAmount) {
    const { lcdCanvas, lcdCtx, lcdTex, theme } = st;
    const w = lcdCanvas.width;
    const h = lcdCanvas.height;
    const c = theme.lcd;

    lcdCtx.fillStyle = c.bg;
    lcdCtx.fillRect(0, 0, w, h);

    lcdCtx.strokeStyle = c.border;
    lcdCtx.lineWidth = 6;
    lcdCtx.strokeRect(4, 4, w - 8, h - 8);

    const sheen = lcdCtx.createLinearGradient(0, 0, w * 0.6, h);
    sheen.addColorStop(0, c.sheen);
    sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
    lcdCtx.fillStyle = sheen;
    lcdCtx.fillRect(0, 0, w, h);

    const pair = getActiveUnitPair(cat);
    const fromMeta = getUnitMeta(pair.from, cat);
    const toMeta = getUnitMeta(pair.to, cat);
    const catLabel = UNIT_CATEGORIES[cat].label;
    const amountStr = rawAmount && rawAmount.length ? rawAmount : '0';
    const isNeg = amountStr.startsWith('-');
    const unsignedStr = isNeg ? amountStr.slice(1) : amountStr;
    const [intPart, decPart] = unsignedStr.split('.');
    const numInt = Number(intPart || '0');
    const grouped = (isNeg ? '-' : '') + (Number.isFinite(numInt) ? numInt.toLocaleString('en-US') : intPart);
    const fromText = `${decPart !== undefined ? `${grouped}.${decPart}` : grouped} ${fromMeta.code}`;
    const toText = formatUnitDisplay(amountStr, cat);

    // FROM card
    lcdCtx.fillStyle = 'rgba(255,255,255,0.06)';
    lcdCtx.fillRect(24, 24, w - 48, 178);
    lcdCtx.fillStyle = c.label;
    lcdCtx.textAlign = 'left';
    lcdCtx.font = '700 24px Inter, system-ui, sans-serif';
    lcdCtx.fillText(`FROM • ${fromMeta.name.toUpperCase()}`, 44, 64);

    lcdCtx.fillStyle = c.accent;
    lcdCtx.textAlign = 'right';
    lcdCtx.font = '700 22px Inter, system-ui, sans-serif';
    lcdCtx.fillText(catLabel, w - 44, 62);

    lcdCtx.fillStyle = '#ffffff';
    const fromSize = fromText.length > 13 ? 52 : (fromText.length > 10 ? 64 : 78);
    lcdCtx.font = `700 ${fromSize}px "JetBrains Mono", monospace`;
    lcdCtx.fillText(fromText, w - 44, 162);

    // Middle ratio / formula strip
    lcdCtx.fillStyle = c.stripBg;
    lcdCtx.fillRect(24, 216, w - 48, 52);
    lcdCtx.fillStyle = c.stripFg;
    lcdCtx.textAlign = 'center';
    lcdCtx.font = '600 24px "JetBrains Mono", monospace';
    lcdCtx.fillText(getUnitRatioText(cat), w / 2, 250);

    // TO card
    lcdCtx.fillStyle = c.toBg;
    lcdCtx.fillRect(24, 282, w - 48, 194);
    lcdCtx.fillStyle = c.toLabel;
    lcdCtx.textAlign = 'left';
    lcdCtx.font = '700 24px Inter, system-ui, sans-serif';
    lcdCtx.fillText(`TO • ${toMeta.name.toUpperCase()}`, 44, 322);

    lcdCtx.fillStyle = c.val;
    lcdCtx.textAlign = 'right';
    const toSize = toText.length > 14 ? 50 : (toText.length > 10 ? 64 : 80);
    lcdCtx.font = `700 ${toSize}px "JetBrains Mono", monospace`;
    lcdCtx.fillText(toText, w - 44, 418);

    // Live thermal bar for Temperature console
    if (cat === 'temperature') {
      const cVal = getTempCelsius(amountStr, pair.from);
      const norm = Math.max(0, Math.min(1, (cVal + 40) / 140));
      const barX = 44;
      const barY = 448;
      const barW = w - 88;
      const grad = lcdCtx.createLinearGradient(barX, 0, barX + barW, 0);
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(0.45, '#34d399');
      grad.addColorStop(0.75, '#f59e0b');
      grad.addColorStop(1, '#f43f5e');
      lcdCtx.fillStyle = 'rgba(255,255,255,0.12)';
      lcdCtx.fillRect(barX, barY, barW, 12);
      lcdCtx.fillStyle = grad;
      lcdCtx.fillRect(barX, barY, Math.max(12, barW * norm), 12);
    }

    lcdTex.needsUpdate = true;
  }

  function drawHealthLcd(st, mode) {
    if (!st) return;
    const { lcdCanvas, lcdCtx, lcdTex, theme } = st;
    const w = lcdCanvas.width;
    const h = lcdCanvas.height;
    const c = theme.lcd;

    lcdCtx.fillStyle = c.bg;
    lcdCtx.fillRect(0, 0, w, h);

    lcdCtx.strokeStyle = c.border;
    lcdCtx.lineWidth = 6;
    lcdCtx.strokeRect(4, 4, w - 8, h - 8);

    const sheen = lcdCtx.createLinearGradient(0, 0, w * 0.6, h);
    sheen.addColorStop(0, c.sheen);
    sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
    lcdCtx.fillStyle = sheen;
    lcdCtx.fillRect(0, 0, w, h);

    if (mode === 'bmi') {
      const s = calculateBmiStats();
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.textAlign = 'left';
      lcdCtx.fillText(`BODY MASS INDEX · ${formatHeightDisplay()} · ${formatWeightDisplay()}`, 34, 52);

      lcdCtx.fillStyle = s.color;
      lcdCtx.font = '800 132px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(s.bmi.toFixed(1), 34, 212);

      lcdCtx.fillStyle = s.color;
      lcdCtx.font = '800 38px ui-sans-serif, system-ui, sans-serif';
      lcdCtx.textAlign = 'right';
      lcdCtx.fillText(s.category.toUpperCase(), w - 36, 178);

      // Color-graded BMI gauge bar (15 to 40).
      const barX = 34;
      const barY = 278;
      const barW = w - 68;
      const grad = lcdCtx.createLinearGradient(barX, 0, barX + barW, 0);
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(0.28, '#4ade80');
      grad.addColorStop(0.58, '#fbbf24');
      grad.addColorStop(1, '#fb7185');
      lcdCtx.fillStyle = grad;
      lcdCtx.fillRect(barX, barY, barW, 22);

      const markerX = barX + barW * s.gaugeRatio;
      lcdCtx.fillStyle = '#ffffff';
      lcdCtx.fillRect(markerX - 5, barY - 10, 10, 42);

      lcdCtx.fillStyle = 'rgba(255,255,255,0.6)';
      lcdCtx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.textAlign = 'left';
      lcdCtx.fillText('15', barX, barY + 50);
      lcdCtx.fillText('18.5', barX + barW * 0.14, barY + 50);
      lcdCtx.fillText('25', barX + barW * 0.40, barY + 50);
      lcdCtx.fillText('30', barX + barW * 0.60, barY + 50);
      lcdCtx.textAlign = 'right';
      lcdCtx.fillText('40', barX + barW, barY + 50);

      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(34, 376, w - 68, 118);
      lcdCtx.strokeStyle = c.border;
      lcdCtx.lineWidth = 2;
      lcdCtx.strokeRect(34, 376, w - 68, 118);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('HEALTHY WEIGHT RANGE', 58, 418);
      lcdCtx.fillStyle = '#ffffff';
      lcdCtx.font = '800 44px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(s.idealRangeText, 58, 470);
    } else if (mode === 'bmr') {
      const s = calculateBmrStats();
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.textAlign = 'left';
      lcdCtx.fillText(`BMR & DAILY CALORIES · ${healthState.gender.toUpperCase()} · ${healthState.age}Y`, 34, 52);

      lcdCtx.fillStyle = 'rgba(255,255,255,0.65)';
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`RESTING BMR (${formatWeightDisplay()}, ${formatHeightDisplay()})`, 34, 112);
      lcdCtx.fillStyle = '#ffffff';
      lcdCtx.font = '800 72px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${s.bmr.toLocaleString('en-US')} kcal`, 34, 186);

      lcdCtx.fillStyle = c.stripBg;
      lcdCtx.fillRect(34, 224, w - 68, 128);
      lcdCtx.strokeStyle = c.border;
      lcdCtx.lineWidth = 2;
      lcdCtx.strokeRect(34, 224, w - 68, 128);

      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`DAILY MAINTAIN (TDEE · ${s.activity.label.toUpperCase()})`, 56, 266);
      lcdCtx.fillStyle = c.val;
      lcdCtx.font = '800 62px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${s.tdee.toLocaleString('en-US')} kcal/day`, 56, 330);

      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(34, 384, (w - 90) * 0.5, 110);
      lcdCtx.fillRect(34 + (w - 90) * 0.5 + 22, 384, (w - 90) * 0.5, 110);

      lcdCtx.fillStyle = '#a7f3d0';
      lcdCtx.font = '700 18px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('CUT (−500 KCAL)', 56, 424);
      lcdCtx.fillStyle = '#ffffff';
      lcdCtx.font = '800 38px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${s.cut.toLocaleString('en-US')}`, 56, 472);

      const bx = 34 + (w - 90) * 0.5 + 44;
      lcdCtx.fillStyle = '#fde68a';
      lcdCtx.font = '700 18px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('BULK (+300 KCAL)', bx, 424);
      lcdCtx.fillStyle = '#ffffff';
      lcdCtx.font = '800 38px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${s.bulk.toLocaleString('en-US')}`, bx, 472);
    } else {
      const s = calculateHydrationAndFatStats();
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.textAlign = 'left';
      lcdCtx.fillText(`HYDRATION & BODY FAT · ${healthState.gender.toUpperCase()} · ${formatWeightDisplay()}`, 34, 52);

      lcdCtx.fillStyle = c.stripBg;
      lcdCtx.fillRect(34, 88, w - 68, 148);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('DAILY WATER INTAKE', 56, 130);
      lcdCtx.fillStyle = '#38bdf8';
      lcdCtx.font = '800 72px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${s.waterL} L`, 56, 206);
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = '#bae6fd';
      lcdCtx.font = '700 28px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`~${s.glasses} glasses`, w - 58, 198);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(34, 266, w - 68, 224);
      lcdCtx.strokeStyle = c.accent;
      lcdCtx.lineWidth = 2;
      lcdCtx.strokeRect(34, 266, w - 68, 224);

      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`EST. BODY FAT (${s.method.toUpperCase()} · WAIST ${Math.round(healthState.waistCm)} CM)`, 56, 308);
      lcdCtx.fillStyle = s.fatColor;
      lcdCtx.font = '800 84px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${s.bodyFat}%`, 56, 398);

      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = s.fatColor;
      lcdCtx.font = '800 34px ui-sans-serif, system-ui, sans-serif';
      lcdCtx.fillText(s.fatCategory.toUpperCase(), w - 58, 378);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = '#e0e7ff';
      lcdCtx.font = '700 26px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`Lean: ${s.leanMassKg} kg   ·   Fat: ${s.fatMassKg} kg`, 56, 458);
    }

    lcdTex.needsUpdate = true;
  }

  function drawFinanceLcd(st, mode) {
    const { lcdCanvas, lcdCtx, lcdTex, theme } = st;
    const w = lcdCanvas.width;
    const h = lcdCanvas.height;
    const c = theme.lcd;

    lcdCtx.fillStyle = c.bg;
    lcdCtx.fillRect(0, 0, w, h);

    lcdCtx.strokeStyle = c.border;
    lcdCtx.lineWidth = 6;
    lcdCtx.strokeRect(4, 4, w - 8, h - 8);

    const sheen = lcdCtx.createLinearGradient(0, 0, 0, h * 0.45);
    sheen.addColorStop(0, c.sheen);
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    lcdCtx.fillStyle = sheen;
    lcdCtx.fillRect(8, 8, w - 16, h * 0.45);

    const titles = {
      emi: 'LOAN / EMI VAULT',
      gst: 'GST TAX STUDIO',
      discount: 'DISCOUNT PRICE LAB',
      sip: 'SIP & COMPOUND LAB',
      fd: 'SIMPLE & FD DESK',
      split: 'BILL / TIP SPLITTER',
      margin: 'PROFIT MARGIN LAB'
    };

    lcdCtx.fillStyle = c.stripBg;
    lcdCtx.fillRect(28, 24, w - 56, 46);
    lcdCtx.fillStyle = c.stripFg;
    lcdCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    lcdCtx.textAlign = 'left';
    lcdCtx.textBaseline = 'middle';
    lcdCtx.fillText(titles[mode] || 'FINANCE', 44, 47);

    if (mode === 'emi') {
      const s = calculateEmiStats();
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = c.accent;
      lcdCtx.fillText(`${s.rate}% · ${s.months}m`, w - 44, 47);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('MONTHLY EMI', 36, 108);

      lcdCtx.fillStyle = c.val;
      lcdCtx.font = '800 72px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.emi, s.emi >= 1e7), 36, 174);

      // Principal vs Interest split bar.
      const barX = 36, barY = 238, barW = w - 72, barH = 22;
      const pW = Math.max(8, Math.round(barW * s.principalRatio));
      lcdCtx.fillStyle = '#34d399';
      lcdCtx.fillRect(barX, barY, pW, barH);
      lcdCtx.fillStyle = '#fb7185';
      lcdCtx.fillRect(barX + pW, barY, barW - pW, barH);

      lcdCtx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillStyle = '#6ee7b7';
      lcdCtx.fillText(`Principal ${Math.round(s.principalRatio * 100)}%`, barX, barY + 42);
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = '#fda4af';
      lcdCtx.fillText(`Interest ${Math.round((1 - s.principalRatio) * 100)}%`, barX + barW, barY + 42);

      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(36, 316, (w - 88) * 0.5, 176);
      lcdCtx.fillRect(52 + (w - 88) * 0.5, 316, (w - 88) * 0.5, 176);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('TOTAL INTEREST', 56, 356);
      lcdCtx.fillStyle = '#fda4af';
      lcdCtx.font = '800 34px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.totalInterest, true), 56, 412);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`Loan: ${formatMoney(s.principal, true)}`, 56, 460);

      const rx = 72 + (w - 88) * 0.5;
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('TOTAL PAYABLE', rx, 356);
      lcdCtx.fillStyle = c.val;
      lcdCtx.font = '800 34px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.totalPayable, true), rx, 412);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${(s.months / 12).toFixed(1)} yrs tenure`, rx, 460);
    } else if (mode === 'gst') {
      const s = calculateGstStats();
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = c.accent;
      lcdCtx.fillText(`${s.mode === 'inclusive' ? 'INCLUSIVE' : 'EXCLUSIVE'} · ${s.rate}%`, w - 44, 47);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(s.mode === 'inclusive' ? 'NET BASE PRICE' : 'FINAL TOTAL (WITH GST)', 36, 108);

      const heroVal = s.mode === 'inclusive' ? s.baseAmount : s.totalAmount;
      lcdCtx.fillStyle = c.val;
      lcdCtx.font = '800 68px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(heroVal, heroVal >= 1e7), 36, 178);

      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(36, 240, w - 72, 112);
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`TOTAL GST (${s.rate}%)`, 56, 276);
      lcdCtx.fillStyle = c.accent;
      lcdCtx.font = '800 40px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.gstAmount, s.gstAmount >= 1e7), 56, 322);

      lcdCtx.fillStyle = c.stripBg;
      lcdCtx.fillRect(36, 372, w - 72, 120);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`CGST (${s.rate / 2}%): ${formatMoney(s.cgst, s.cgst >= 1e6)}`, 56, 412);
      lcdCtx.fillText(`SGST (${s.rate / 2}%): ${formatMoney(s.sgst, s.sgst >= 1e6)}`, 56, 458);
    } else if (mode === 'discount') {
      const s = calculateDiscountStats();
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = c.accent;
      lcdCtx.fillText(`${s.offPct}% OFF${s.extraPct > 0 ? ` + ${s.extraPct}%` : ''}`, w - 44, 47);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('FINAL PRICE TO PAY', 36, 108);

      lcdCtx.fillStyle = c.val;
      lcdCtx.font = '800 72px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.finalPrice, s.finalPrice >= 1e7), 36, 178);

      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(36, 246, w - 72, 122);
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('YOU SAVE', 56, 282);
      lcdCtx.fillStyle = '#4ade80';
      lcdCtx.font = '800 48px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.savings, s.savings >= 1e7), 56, 336);

      lcdCtx.fillStyle = c.stripBg;
      lcdCtx.fillRect(36, 390, w - 72, 102);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`Original: ${formatMoney(s.originalPrice, s.originalPrice >= 1e7)}`, 56, 428);
      lcdCtx.fillStyle = c.accent;
      lcdCtx.fillText(`Effective Discount: ${s.effectivePct}%`, 56, 468);
    } else if (mode === 'sip') {
      const s = calculateSipStats();
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = c.accent;
      lcdCtx.fillText(`${s.mode === 'lumpsum' ? 'LUMP SUM' : 'MONTHLY SIP'} · ${s.rate}%`, w - 44, 47);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`ESTIMATED VALUE (${s.years} YRS)`, 36, 108);

      lcdCtx.fillStyle = c.val;
      lcdCtx.font = '800 68px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.totalValue, true), 36, 174);

      const barX = 36, barY = 238, barW = w - 72, barH = 22;
      const iW = Math.max(8, Math.round(barW * s.investedRatio));
      lcdCtx.fillStyle = '#38bdf8';
      lcdCtx.fillRect(barX, barY, iW, barH);
      lcdCtx.fillStyle = '#4ade80';
      lcdCtx.fillRect(barX + iW, barY, barW - iW, barH);

      lcdCtx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillStyle = '#7dd3fc';
      lcdCtx.fillText(`Invested ${Math.round(s.investedRatio * 100)}%`, barX, barY + 42);
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = '#86efac';
      lcdCtx.fillText(`Wealth Gain ${Math.round((1 - s.investedRatio) * 100)}%`, barX + barW, barY + 42);

      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(36, 316, (w - 88) * 0.5, 176);
      lcdCtx.fillRect(52 + (w - 88) * 0.5, 316, (w - 88) * 0.5, 176);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('INVESTED', 56, 356);
      lcdCtx.fillStyle = '#7dd3fc';
      lcdCtx.font = '800 34px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.invested, true), 56, 412);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${formatMoney(s.amount, true)}${s.mode === 'sip' ? '/mo' : ''}`, 56, 460);

      const rx = 72 + (w - 88) * 0.5;
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('EST. RETURNS', rx, 356);
      lcdCtx.fillStyle = '#4ade80';
      lcdCtx.font = '800 34px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.returns, true), rx, 412);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`@${s.rate}% p.a.`, rx, 460);
    } else if (mode === 'fd') {
      const s = calculateFdStats();
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = c.accent;
      lcdCtx.fillText(`${s.mode === 'si' ? 'SIMPLE INT.' : 'FD (QUARTERLY)'} · ${s.rate}%`, w - 44, 47);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`MATURITY VALUE (${s.years} YRS)`, 36, 108);

      lcdCtx.fillStyle = c.val;
      lcdCtx.font = '800 68px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.maturity, true), 36, 178);

      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(36, 246, w - 72, 120);
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('INTEREST EARNED', 56, 282);
      lcdCtx.fillStyle = '#4ade80';
      lcdCtx.font = '800 46px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.interest, true), 56, 336);

      lcdCtx.fillStyle = c.stripBg;
      lcdCtx.fillRect(36, 388, w - 72, 104);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`Principal: ${formatMoney(s.principal, true)}`, 56, 428);
      lcdCtx.fillStyle = c.accent;
      lcdCtx.fillText(`Total Yield: +${s.effectiveYieldPct}%`, 56, 468);
    } else if (mode === 'split') {
      const s = calculateSplitStats();
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = c.accent;
      lcdCtx.fillText(`${s.people} PEOPLE · ${s.tipPct}% TIP`, w - 44, 47);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('EACH PERSON PAYS', 36, 108);

      lcdCtx.fillStyle = c.val;
      lcdCtx.font = '800 72px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.perPerson, s.perPerson >= 1e7), 36, 178);

      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(36, 246, w - 72, 118);
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('GRAND TOTAL (BILL + TIP)', 56, 282);
      lcdCtx.fillStyle = c.accent;
      lcdCtx.font = '800 42px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.grandTotal, s.grandTotal >= 1e7), 56, 334);

      lcdCtx.fillStyle = c.stripBg;
      lcdCtx.fillRect(36, 386, w - 72, 106);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`Bill: ${formatMoney(s.bill, s.bill >= 1e7)}   ·   Tip: ${formatMoney(s.tipAmount)}`, 56, 426);
      lcdCtx.fillText(`Tip / Person: ${formatMoney(s.tipPerPerson)}`, 56, 466);
    } else if (mode === 'margin') {
      const s = calculateMarginStats();
      lcdCtx.textAlign = 'right';
      lcdCtx.fillStyle = s.isLoss ? '#fb7185' : '#4ade80';
      lcdCtx.fillText(s.isLoss ? 'LOSS' : 'PROFITABLE', w - 44, 47);

      lcdCtx.textAlign = 'left';
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(s.isLoss ? 'NET LOSS' : 'NET PROFIT', 36, 108);

      lcdCtx.fillStyle = s.isLoss ? '#fb7185' : c.val;
      lcdCtx.font = '800 72px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(formatMoney(s.profit, Math.abs(s.profit) >= 1e7), 36, 178);

      lcdCtx.fillStyle = c.toBg;
      lcdCtx.fillRect(36, 246, (w - 88) * 0.5, 134);
      lcdCtx.fillRect(52 + (w - 88) * 0.5, 246, (w - 88) * 0.5, 134);

      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('GROSS MARGIN', 56, 286);
      lcdCtx.fillStyle = c.val;
      lcdCtx.font = '800 44px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${s.marginPct}%`, 56, 344);

      const rx = 72 + (w - 88) * 0.5;
      lcdCtx.fillStyle = c.toLabel;
      lcdCtx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText('MARKUP', rx, 286);
      lcdCtx.fillStyle = c.accent;
      lcdCtx.font = '800 44px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`${s.markupPct}%`, rx, 344);

      lcdCtx.fillStyle = c.stripBg;
      lcdCtx.fillRect(36, 400, w - 72, 92);
      lcdCtx.fillStyle = c.label;
      lcdCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      lcdCtx.fillText(`Cost: ${formatMoney(s.cost, s.cost >= 1e7)}   →   Sell: ${formatMoney(s.sell, s.sell >= 1e7)}`, 56, 448);
    }

    lcdTex.needsUpdate = true;
  }

  function drawLcd(fxAmountOverride, unitAmountsOverride) {
    stations.forEach((st) => drawSingleLcd(st, calc.expr, calc.value));
    drawCurrencyLcd(typeof fxAmountOverride === 'string' ? fxAmountOverride : calc.value);
    drawBirthdayLcd();
    UNIT_MODES.forEach((cat) => {
      const raw = unitAmountsOverride && typeof unitAmountsOverride[cat] === 'string' ? unitAmountsOverride[cat] : '1';
      drawUnitLcd(unitStations[cat], cat, raw);
    });
    HEALTH_MODES.forEach((mode) => drawHealthLcd(healthStations[mode], mode));
    FINANCE_MODES.forEach((mode) => drawFinanceLcd(financeStations[mode], mode));
  }

  let camDist = 11.8;
  let currentCamX = 0;
  let currentCamZ = 0;
  const tmpColorA = new THREE.Color();
  const tmpColorB = new THREE.Color();
  const tmpAmb = new THREE.Color();
  const tmpSun = new THREE.Color();
  const tmpFill = new THREE.Color();
  const tmpGround = new THREE.Color();

  // Smoothly positions camera along X (themes) and Z/screen-Y (Currency Mode) and blends lighting.
  function setCameraPos(x, z) {
    currentCamX = x;
    currentCamZ = z;
    camera.position.set(x, camDist * 0.92, z + camDist * 0.39);
    camera.lookAt(x, 0, z + 0.15);

    sun.position.set(x + 6.5, 13, z + 5.5);
    sun.target.position.set(x, 0, z);
    sun.target.updateMatrixWorld();
    fill.position.set(x - 7, 6, z - 5);

    // 1. Horizontal theme blend along X
    const pos = Math.max(0, Math.min(THEMES.length - 1, x / STATION_SPACING));
    const i0 = Math.floor(pos);
    const i1 = Math.min(THEMES.length - 1, i0 + 1);
    const fx = pos - i0;
    const t0 = THEMES[i0];
    const t1 = THEMES[i1];

    tmpAmb.setHex(t0.ambientColor).lerp(tmpColorB.setHex(t1.ambientColor), fx);
    let ambI = t0.ambientInt + (t1.ambientInt - t0.ambientInt) * fx;

    tmpSun.setHex(t0.sunColor).lerp(tmpColorB.setHex(t1.sunColor), fx);
    let sunI = t0.sunInt + (t1.sunInt - t0.sunInt) * fx;

    tmpFill.setHex(t0.fillColor).lerp(tmpColorB.setHex(t1.fillColor), fx);
    let fillI = t0.fillInt + (t1.fillInt - t0.fillInt) * fx;

    tmpGround.setHex(t0.groundColor).lerp(tmpColorB.setHex(t1.groundColor), fx);
    let groundRough = (t0.id === 'koi' ? 0.18 : 0.94) + ((t1.id === 'koi' ? 0.18 : 0.94) - (t0.id === 'koi' ? 0.18 : 0.94)) * fx;
    let groundMetal = (t0.id === 'koi' ? 0.12 : 0.02) + ((t1.id === 'koi' ? 0.12 : 0.02) - (t0.id === 'koi' ? 0.12 : 0.02)) * fx;

    // Vertical blend across Currency (-22) <-> Calc (0) <-> Birthday (+22) <-> Units (+44)
    function blendIntoTheme(target, alpha) {
      tmpColorA.setHex(target.ambientColor);
      tmpAmb.lerp(tmpColorA, alpha);
      ambI += (target.ambientInt - ambI) * alpha;
      tmpColorA.setHex(target.sunColor);
      tmpSun.lerp(tmpColorA, alpha);
      sunI += (target.sunInt - sunI) * alpha;
      tmpColorA.setHex(target.fillColor);
      tmpFill.lerp(tmpColorA, alpha);
      fillI += (target.fillInt - fillI) * alpha;
      tmpColorA.setHex(target.groundColor);
      tmpGround.lerp(tmpColorA, alpha);
      groundRough += (0.94 - groundRough) * alpha;
      groundMetal += (0.02 - groundMetal) * alpha;
    }

    if (z < 0) {
      blendIntoTheme(CURRENCY_THEME, Math.min(1, z / CURRENCY_Z_OFFSET));
    } else if (z > 0) {
      const zStops = [
        { z: BIRTHDAY_Z_OFFSET, theme: BIRTHDAY_THEME },
        { z: LENGTH_Z_OFFSET, theme: UNIT_THEMES.length },
        { z: WEIGHT_Z_OFFSET, theme: UNIT_THEMES.weight },
        { z: TEMP_Z_OFFSET, theme: UNIT_THEMES.temperature },
        { z: AREA_Z_OFFSET, theme: UNIT_THEMES.area },
        { z: VOLUME_Z_OFFSET, theme: UNIT_THEMES.volume },
        { z: TIME_Z_OFFSET, theme: UNIT_THEMES.time },
        { z: SPEED_Z_OFFSET, theme: UNIT_THEMES.speed },
        { z: DATA_Z_OFFSET, theme: UNIT_THEMES.data },
        { z: PRESSURE_Z_OFFSET, theme: UNIT_THEMES.pressure },
        { z: POWER_Z_OFFSET, theme: UNIT_THEMES.power },
        { z: FUEL_Z_OFFSET, theme: UNIT_THEMES.fuel },
        { z: ANGLE_Z_OFFSET, theme: UNIT_THEMES.angle },
        { z: BMI_Z_OFFSET, theme: HEALTH_THEMES.bmi },
        { z: BMR_Z_OFFSET, theme: HEALTH_THEMES.bmr },
        { z: HYDRATION_Z_OFFSET, theme: HEALTH_THEMES.hydration },
        { z: EMI_Z_OFFSET, theme: FINANCE_THEMES.emi },
        { z: GST_Z_OFFSET, theme: FINANCE_THEMES.gst },
        { z: DISCOUNT_Z_OFFSET, theme: FINANCE_THEMES.discount },
        { z: SIP_Z_OFFSET, theme: FINANCE_THEMES.sip },
        { z: FD_Z_OFFSET, theme: FINANCE_THEMES.fd },
        { z: SPLIT_Z_OFFSET, theme: FINANCE_THEMES.split },
        { z: MARGIN_Z_OFFSET, theme: FINANCE_THEMES.margin }
      ];
      let prevZ = 0;
      for (let i = 0; i < zStops.length; i++) {
        const stop = zStops[i];
        if (z <= stop.z || i === zStops.length - 1) {
          const alpha = Math.max(0, Math.min(1, (z - prevZ) / (stop.z - prevZ)));
          blendIntoTheme(stop.theme, alpha);
          break;
        }
        blendIntoTheme(stop.theme, 1);
        prevZ = stop.z;
      }
    }

    ambient.color.copy(tmpAmb);
    ambient.intensity = ambI;
    sun.color.copy(tmpSun);
    sun.intensity = sunI;
    fill.color.copy(tmpFill);
    fill.intensity = fillI;
    sharedGroundMat.color.copy(tmpGround);
    sharedGroundMat.roughness = groundRough;
    sharedGroundMat.metalness = groundMetal;
    scene.background.copy(tmpGround);
  }

  function fitCamera() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);

    const fov = (camera.fov * Math.PI) / 180;
    const distH = (BODY_H * 1.62) / (2 * Math.tan(fov / 2));
    const distW = ((BODY_W + 3.6) * 1.15) / (2 * Math.tan(fov / 2) * camera.aspect);
    camDist = Math.max(distH, distW, 11.4);

    setCameraPos(currentCamX, currentCamZ);
  }

  drawLcd();
  fitCamera();

  return { scene, camera, renderer, stations, currencyStation, birthdayStation, unitStations, healthStations, financeStations, allActors, drawLcd, fitCamera, setCameraPos };
}
