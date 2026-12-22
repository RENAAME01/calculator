// Pure Birthday & Age Calculator engine for the 3D Birthday Celebration terminal.
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const bdayState = {
  day: '15',
  month: '08',
  year: '2000',
  activeField: 'day', // 'day' | 'month' | 'year'
  freshSlot: true
};

function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function getZodiacSign(day, month) {
  const md = month * 100 + day;
  if (md >= 321 && md <= 419) return { name: 'Aries', symbol: '♈' };
  if (md >= 420 && md <= 520) return { name: 'Taurus', symbol: '♉' };
  if (md >= 521 && md <= 620) return { name: 'Gemini', symbol: '♊' };
  if (md >= 621 && md <= 722) return { name: 'Cancer', symbol: '♋' };
  if (md >= 723 && md <= 822) return { name: 'Leo', symbol: '♌' };
  if (md >= 823 && md <= 922) return { name: 'Virgo', symbol: '♍' };
  if (md >= 923 && md <= 1022) return { name: 'Libra', symbol: '♎' };
  if (md >= 1023 && md <= 1121) return { name: 'Scorpio', symbol: '♏' };
  if (md >= 1122 && md <= 1221) return { name: 'Sagittarius', symbol: '♐' };
  if (md >= 1222 || md <= 119) return { name: 'Capricorn', symbol: '♑' };
  if (md >= 120 && md <= 218) return { name: 'Aquarius', symbol: '♒' };
  return { name: 'Pisces', symbol: '♓' };
}

function calculateBirthdayStats(dayStr = bdayState.day, monthStr = bdayState.month, yearStr = bdayState.year, now = new Date()) {
  const d = parseInt(dayStr, 10);
  const m = parseInt(monthStr, 10);
  const y = parseInt(yearStr, 10);

  if (!dayStr || !monthStr || !yearStr || yearStr.length < 4 || Number.isNaN(d) || Number.isNaN(m) || Number.isNaN(y)) {
    return { valid: false, reason: 'ENTER BIRTH DATE (DD / MM / YYYY)' };
  }
  if (y < 1900 || y > now.getFullYear()) {
    return { valid: false, reason: `YEAR MUST BE 1900 – ${now.getFullYear()}` };
  }
  if (m < 1 || m > 12) {
    return { valid: false, reason: 'MONTH MUST BE 01 – 12' };
  }
  const maxD = daysInMonth(y, m);
  if (d < 1 || d > maxD) {
    return { valid: false, reason: `INVALID DAY FOR ${SHORT_MONTHS[m - 1].toUpperCase()} ${y}` };
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const birth = new Date(y, m - 1, d);
  if (birth > today) {
    return { valid: false, reason: 'BIRTH DATE CANNOT BE IN FUTURE' };
  }

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    const prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += prevMonthDays;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const msPerDay = 86400000;
  const totalDays = Math.round((today - birth) / msPerDay);
  const totalWeeks = Math.floor(totalDays / 7);
  const totalHours = totalDays * 24;

  const isBirthdayToday = today.getMonth() === m - 1 && today.getDate() === d;
  let nextBdayYear = today.getFullYear();
  const buildTarget = (yr) => {
    const clampedDay = Math.min(d, daysInMonth(yr, m));
    return new Date(yr, m - 1, clampedDay);
  };
  let nextBday = buildTarget(nextBdayYear);
  if (nextBday < today) {
    nextBdayYear += 1;
    nextBday = buildTarget(nextBdayYear);
  }
  const daysUntil = isBirthdayToday ? 0 : Math.round((nextBday - today) / msPerDay);
  const nextWeekday = SHORT_WEEKDAYS[nextBday.getDay()];
  const bornWeekday = WEEKDAYS[birth.getDay()];
  const zodiac = getZodiacSign(d, m);

  return {
    valid: true,
    day: d,
    month: m,
    year: y,
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalHours,
    bornWeekday,
    zodiac,
    isBirthdayToday,
    daysUntil,
    nextWeekday,
    nextAge: isBirthdayToday ? years : years + 1
  };
}

function getBirthdayIso() {
  const stats = calculateBirthdayStats();
  if (!stats.valid) return '';
  const mm = String(stats.month).padStart(2, '0');
  const dd = String(stats.day).padStart(2, '0');
  return `${stats.year}-${mm}-${dd}`;
}

function setBirthdayFromIso(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const [y, m, d] = iso.split('-');
  bdayState.year = y;
  bdayState.month = m;
  bdayState.day = d;
  bdayState.freshSlot = true;
  return true;
}

function selectBirthdayField(field) {
  if (field === 'day' || field === 'month' || field === 'year') {
    bdayState.activeField = field;
    bdayState.freshSlot = true;
  }
}

function inputBirthdayDigit(digit) {
  const f = bdayState.activeField;
  const maxLen = f === 'year' ? 4 : 2;
  if (bdayState.freshSlot) {
    bdayState[f] = digit;
    bdayState.freshSlot = false;
  } else if (bdayState[f].length < maxLen) {
    bdayState[f] += digit;
  } else {
    bdayState[f] = digit;
  }

  // Auto-advance from day -> month -> year once filled
  if (f === 'day' && bdayState.day.length === 2) {
    bdayState.activeField = 'month';
    bdayState.freshSlot = true;
  } else if (f === 'month' && bdayState.month.length === 2) {
    bdayState.activeField = 'year';
    bdayState.freshSlot = true;
  }
}

function backspaceBirthday() {
  const f = bdayState.activeField;
  if (bdayState[f].length > 0 && !bdayState.freshSlot) {
    bdayState[f] = bdayState[f].slice(0, -1);
  } else if (bdayState[f].length > 0) {
    bdayState[f] = bdayState[f].slice(0, -1);
    bdayState.freshSlot = false;
  } else if (f === 'year') {
    bdayState.activeField = 'month';
    bdayState.freshSlot = false;
  } else if (f === 'month') {
    bdayState.activeField = 'day';
    bdayState.freshSlot = false;
  }
}

function clearBirthday() {
  bdayState.day = '';
  bdayState.month = '';
  bdayState.year = '';
  bdayState.activeField = 'day';
  bdayState.freshSlot = true;
}

function stepBirthdayField(delta) {
  const nowYear = new Date().getFullYear();
  const f = bdayState.activeField;
  if (f === 'day') {
    const curY = parseInt(bdayState.year, 10) || 2000;
    const curM = Math.min(12, Math.max(1, parseInt(bdayState.month, 10) || 1));
    const maxD = daysInMonth(curY, curM);
    let d = parseInt(bdayState.day, 10) || 1;
    d = ((d - 1 + delta + maxD) % maxD) + 1;
    bdayState.day = String(d).padStart(2, '0');
  } else if (f === 'month') {
    let m = parseInt(bdayState.month, 10) || 1;
    m = ((m - 1 + delta + 12) % 12) + 1;
    bdayState.month = String(m).padStart(2, '0');
    const curY = parseInt(bdayState.year, 10) || 2000;
    const maxD = daysInMonth(curY, m);
    const d = parseInt(bdayState.day, 10);
    if (d > maxD) bdayState.day = String(maxD).padStart(2, '0');
  } else if (f === 'year') {
    let y = parseInt(bdayState.year, 10) || 2000;
    y = Math.min(nowYear, Math.max(1900, y + delta));
    bdayState.year = String(y);
  }
  bdayState.freshSlot = true;
}

function formatBirthdaySummary(stats = calculateBirthdayStats()) {
  if (!stats.valid) return 'Invalid birth date';
  const nextPart = stats.isBirthdayToday
    ? 'Happy Birthday today!'
    : `Next birthday in ${stats.daysUntil} days (${stats.nextWeekday})`;
  return `Age: ${stats.years} yrs, ${stats.months} mos, ${stats.days} days | Born: ${stats.bornWeekday} (${stats.zodiac.name}) | ${nextPart}`;
}
