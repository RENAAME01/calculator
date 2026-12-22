// Standard 4x5 keypad layout mapped to grid row (r) and column (c).
const KEYS = [
  { id: 'AC',  label: 'AC', kind: 'clr', r: 0, c: 0 },
  { id: 'NEG', label: '±',  kind: 'fn',  r: 0, c: 1 },
  { id: '%',   label: '%',  kind: 'fn',  r: 0, c: 2 },
  { id: '/',   label: '÷',  kind: 'op',  r: 0, c: 3 },
  { id: '7',   label: '7',  kind: 'num', r: 1, c: 0 },
  { id: '8',   label: '8',  kind: 'num', r: 1, c: 1 },
  { id: '9',   label: '9',  kind: 'num', r: 1, c: 2 },
  { id: '*',   label: '×',  kind: 'op',  r: 1, c: 3 },
  { id: '4',   label: '4',  kind: 'num', r: 2, c: 0 },
  { id: '5',   label: '5',  kind: 'num', r: 2, c: 1 },
  { id: '6',   label: '6',  kind: 'num', r: 2, c: 2 },
  { id: '-',   label: '−',  kind: 'op',  r: 2, c: 3 },
  { id: '1',   label: '1',  kind: 'num', r: 3, c: 0 },
  { id: '2',   label: '2',  kind: 'num', r: 3, c: 1 },
  { id: '3',   label: '3',  kind: 'num', r: 3, c: 2 },
  { id: '+',   label: '+',  kind: 'op',  r: 3, c: 3 },
  { id: '0',   label: '0',  kind: 'num', r: 4, c: 0 },
  { id: '.',   label: '.',  kind: 'num', r: 4, c: 1 },
  { id: 'DEL', label: '⌫',  kind: 'fn',  r: 4, c: 2 },
  { id: '=',   label: '=',  kind: 'eq',  r: 4, c: 3 }
];

const calc = {
  value: '0',
  expr: '',
  prev: null,
  op: null,
  waitNext: false,
  lastOp: null,
  lastOperand: null
};

// Formats results cleanly and avoids floating-point noise on the LCD.
function fmt(n) {
  if (!isFinite(n) || Number.isNaN(n)) return 'Error';
  if (Math.abs(n) >= 1e13 || (Math.abs(n) > 0 && Math.abs(n) < 1e-7)) {
    return n.toExponential(5).replace(/\.?0+e/, 'e');
  }
  return String(Math.round(n * 1e9) / 1e9);
}

function evalOp(a, b, op) {
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '/') return b === 0 ? NaN : a / b;
  return b;
}

// Processes a key press and invokes onFinalResult when '=' evaluates cleanly.
function pressInput(id, onFinalResult) {
  if (calc.value === 'Error' && id !== 'AC') {
    calc.value = '0';
    calc.expr = '';
    calc.prev = null;
    calc.op = null;
    calc.lastOp = null;
    calc.lastOperand = null;
  }

  if (/^[0-9]$/.test(id)) {
    if (calc.waitNext) {
      calc.value = id;
      calc.waitNext = false;
      if (!calc.op) {
        calc.lastOp = null;
        calc.lastOperand = null;
      }
    } else {
      calc.value = calc.value === '0' ? id : (calc.value.length < 13 ? calc.value + id : calc.value);
    }
  } else if (id === '.') {
    if (calc.waitNext) {
      calc.value = '0.';
      calc.waitNext = false;
      if (!calc.op) {
        calc.lastOp = null;
        calc.lastOperand = null;
      }
    } else if (!calc.value.includes('.')) {
      calc.value += '.';
    }
  } else if (id === 'AC') {
    calc.value = '0';
    calc.expr = '';
    calc.prev = null;
    calc.op = null;
    calc.waitNext = false;
    calc.lastOp = null;
    calc.lastOperand = null;
  } else if (id === 'DEL') {
    if (!calc.waitNext) {
      calc.value = calc.value.length > 1 ? calc.value.slice(0, -1) : '0';
      if (calc.value === '-') calc.value = '0';
    }
  } else if (id === 'NEG') {
    const v = parseFloat(calc.value);
    if (!Number.isNaN(v)) calc.value = fmt(-v);
  } else if (id === '%') {
    const v = parseFloat(calc.value);
    if (!Number.isNaN(v)) calc.value = fmt(v / 100);
  } else if (id === '+' || id === '-' || id === '*' || id === '/') {
    const cur = parseFloat(calc.value);
    const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' }[id];
    if (calc.prev === null) {
      calc.prev = cur;
    } else if (calc.op && !calc.waitNext) {
      calc.prev = evalOp(calc.prev, cur, calc.op);
      calc.value = fmt(calc.prev);
    }
    calc.op = id;
    calc.lastOp = null;
    calc.lastOperand = null;
    calc.expr = `${fmt(calc.prev)} ${sym}`;
    calc.waitNext = true;
  } else if (id === '=' && (calc.op !== null && calc.prev !== null || calc.lastOp !== null)) {
    const isRepeat = calc.op === null;
    const op = isRepeat ? calc.lastOp : calc.op;
    const left = isRepeat ? parseFloat(calc.value) : calc.prev;
    const right = isRepeat ? calc.lastOperand : parseFloat(calc.value);
    const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' }[op];
    const res = fmt(evalOp(left, right, op));
    calc.expr = `${fmt(left)} ${sym} ${fmt(right)} =`;
    calc.value = res;
    calc.prev = null;
    calc.op = null;
    calc.lastOp = res === 'Error' ? null : op;
    calc.lastOperand = res === 'Error' ? null : right;
    calc.waitNext = true;
    if (res !== 'Error' && onFinalResult) onFinalResult();
  }
}
