window.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('stage');
  const copyBtn = document.getElementById('copy-btn');
  const copyLabelEl = document.getElementById('copy-label');
  const themeBtn = document.getElementById('theme-btn');
  const themeNameEl = document.getElementById('theme-name');
  const themeCounterEl = document.getElementById('theme-counter');
  const modeCalcBtn = document.getElementById('mode-calc-btn');
  const toolsMenuBtn = document.getElementById('tools-menu-btn');
  const toolsBtnIcon = document.getElementById('tools-btn-icon');
  const toolsBtnLabel = document.getElementById('tools-btn-label');
  const toolsBtnChevron = document.getElementById('tools-btn-chevron');
  const toolsMenu = document.getElementById('tools-menu');
  const toolItems = toolsMenu ? Array.from(toolsMenu.querySelectorAll('.tool-item')) : [];
  const calcFooter = document.getElementById('calc-footer');
  const fxBar = document.getElementById('fx-bar');
  const fxFromEl = document.getElementById('fx-from');
  const fxToEl = document.getElementById('fx-to');
  const fxSwapBtn = document.getElementById('fx-swap-btn');
  const bdayBar = document.getElementById('bday-bar');
  const bdayPicker = document.getElementById('bday-picker');
  const unitBar = document.getElementById('unit-bar');
  const unitFromEl = document.getElementById('unit-from');
  const unitToEl = document.getElementById('unit-to');
  const unitSwapBtn = document.getElementById('unit-swap-btn');
  const toastEl = document.getElementById('toast');
  const downloadApkBtn = document.getElementById('download-apk-btn');

  // Hide APK download link inside Android WebView.
  if (downloadApkBtn && window.location.hostname === 'appassets.androidplatform.net') {
    downloadApkBtn.classList.add('hidden');
  }

  const ctx = createSceneContext(stage);
  const { scene, camera, renderer, stations, currencyStation, birthdayStation, unitsStation, allActors, drawLcd, fitCamera, setCameraPos } = ctx;

  let activeMode = 'calc'; // 'calc' | 'currency' | 'birthday' | 'units'
  let fxAmount = '100';
  let fxSwapTurns = 0;
  let unitAmount = '1';
  let unitSwapTurns = 0;
  let activeThemeIdx = 0;
  try {
    const saved = parseInt(localStorage.getItem('desk_calc_theme_idx'), 10);
    if (!Number.isNaN(saved) && saved >= 0 && saved < stations.length) {
      activeThemeIdx = saved;
    }
  } catch (e) {}

  CURRENCIES.forEach((c) => {
    const opt1 = document.createElement('option');
    opt1.value = c.code;
    opt1.textContent = `${c.code} (${c.symbol})`;
    fxFromEl.appendChild(opt1);

    const opt2 = document.createElement('option');
    opt2.value = c.code;
    opt2.textContent = `${c.code} (${c.symbol})`;
    fxToEl.appendChild(opt2);
  });

  function updateFxHud() {
    fxFromEl.value = fxState.from;
    fxToEl.value = fxState.to;
    drawLcd(fxAmount, unitAmount);
  }

  function pressFxInput(def) {
    const id = def.id;
    if (def.preset) {
      fxAmount = def.preset;
    } else if (id === 'SWAP') {
      handleSwap();
      return;
    } else if (id === 'COPY') {
      copyText(formatCurrencyDisplay(fxAmount));
      startBounce();
      return;
    } else if (id === 'AC') {
      fxAmount = '0';
    } else if (id === 'DEL') {
      fxAmount = fxAmount.length > 1 ? fxAmount.slice(0, -1) : '0';
    } else if (id === '.') {
      if (!fxAmount.includes('.') && fxAmount.length < 11) fxAmount += '.';
    } else if (/^[0-9]$/.test(id)) {
      if (fxAmount === '0') fxAmount = id;
      else if (fxAmount.length < 12) fxAmount += id;
    }
    drawLcd(fxAmount, unitAmount);
  }

  function updateBdayHud() {
    if (bdayPicker) {
      const iso = getBirthdayIso();
      if (iso) bdayPicker.value = iso;
    }
    drawLcd(fxAmount, unitAmount);
  }

  function populateUnitSelectors() {
    if (!unitFromEl || !unitToEl) return;
    const list = getActiveUnitList();
    const pair = getActiveUnitPair();
    unitFromEl.innerHTML = '';
    unitToEl.innerHTML = '';
    list.forEach((u) => {
      const opt1 = document.createElement('option');
      opt1.value = u.code;
      opt1.textContent = `${u.code} · ${u.name}`;
      unitFromEl.appendChild(opt1);

      const opt2 = document.createElement('option');
      opt2.value = u.code;
      opt2.textContent = `${u.code} · ${u.name}`;
      unitToEl.appendChild(opt2);
    });
    unitFromEl.value = pair.from;
    unitToEl.value = pair.to;
  }

  function updateUnitHud() {
    const pair = getActiveUnitPair();
    if (unitFromEl) unitFromEl.value = pair.from;
    if (unitToEl) unitToEl.value = pair.to;
    drawLcd(fxAmount, unitAmount);
  }

  function handleUnitSwap() {
    swapUnits();
    unitSwapTurns += 1;
    if (unitSwapBtn) unitSwapBtn.style.transform = `rotate(${unitSwapTurns * 180}deg)`;
    clickSound('op');
    updateUnitHud();
    startBounce();
  }

  function pressUnitInput(def) {
    const id = def.id;
    if (def.category) {
      if (unitState.category !== def.category) {
        setUnitCategory(def.category);
        if (def.category !== 'temperature' && unitAmount.startsWith('-')) {
          unitAmount = unitAmount.slice(1) || '0';
        }
        populateUnitSelectors();
        startBounce();
      }
      updateUnitHud();
      return;
    } else if (id === 'SIGN') {
      if (unitState.category !== 'temperature') {
        showToast('Sign toggle is for Temperature');
        return;
      }
      if (unitAmount !== '0') {
        unitAmount = unitAmount.startsWith('-') ? unitAmount.slice(1) : `-${unitAmount}`;
      }
    } else if (id === 'SWAP') {
      handleUnitSwap();
      return;
    } else if (id === 'COPY') {
      copyText(formatUnitDisplay(unitAmount));
      startBounce();
      return;
    } else if (id === 'AC') {
      unitAmount = '0';
    } else if (id === 'DEL') {
      const sliced = unitAmount.slice(0, -1);
      unitAmount = (!sliced || sliced === '-') ? '0' : sliced;
    } else if (id === '.') {
      if (!unitAmount.includes('.') && unitAmount.length < 11) unitAmount += '.';
    } else if (/^[0-9]$/.test(id)) {
      if (unitAmount === '0') unitAmount = id;
      else if (unitAmount === '-0') unitAmount = `-${id}`;
      else if (unitAmount.length < 12) unitAmount += id;
    }
    drawLcd(fxAmount, unitAmount);
  }

  function pressBdayInput(def) {
    const id = def.id;
    if (def.field) {
      selectBirthdayField(def.field);
    } else if (id === 'STEP_UP') {
      stepBirthdayField(1);
    } else if (id === 'STEP_DN') {
      stepBirthdayField(-1);
    } else if (id === 'DEL') {
      backspaceBirthday();
    } else if (id === 'AC') {
      clearBirthday();
    } else if (id === 'NEXT') {
      const order = ['day', 'month', 'year'];
      const next = order[(order.indexOf(bdayState.activeField) + 1) % order.length];
      selectBirthdayField(next);
    } else if (id === 'COPY') {
      copyText(formatBirthdaySummary());
      startBounce();
      return;
    } else if (/^[0-9]$/.test(id)) {
      inputBirthdayDigit(id);
    }
    updateBdayHud();
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  const camGlide = {
    active: false,
    startX: stations[activeThemeIdx].x,
    targetX: stations[activeThemeIdx].x,
    currentX: stations[activeThemeIdx].x,
    startZ: 0,
    targetZ: 0,
    currentZ: 0,
    elapsed: 0,
    duration: 0.95
  };

  function startCameraGlide(targetX, targetZ, animate) {
    if (!animate) {
      camGlide.active = false;
      camGlide.currentX = targetX;
      camGlide.startX = targetX;
      camGlide.targetX = targetX;
      camGlide.currentZ = targetZ;
      camGlide.startZ = targetZ;
      camGlide.targetZ = targetZ;
      setCameraPos(targetX, targetZ);
      return;
    }

    const dx = Math.abs(targetX - camGlide.currentX);
    const dz = Math.abs(targetZ - camGlide.currentZ);
    const dist = Math.hypot(dx, dz);
    camGlide.startX = camGlide.currentX;
    camGlide.targetX = targetX;
    camGlide.startZ = camGlide.currentZ;
    camGlide.targetZ = targetZ;
    camGlide.elapsed = 0;
    camGlide.duration = Math.min(1.45, 0.80 + (dist / STATION_SPACING) * 0.14);
    camGlide.active = true;
  }

  function updateThemeHud(idx) {
    const theme = stations[idx].theme;
    themeNameEl.textContent = theme.name;
    themeCounterEl.textContent = `${idx + 1}/${stations.length}`;
    if (activeMode === 'calc') {
      document.documentElement.style.background = theme.bgCss;
      document.body.style.background = theme.bgCss;
    }
  }

  function goToTheme(nextIdx, animate) {
    const wrapped = (nextIdx + stations.length) % stations.length;
    activeThemeIdx = wrapped;
    hovered = null;
    renderer.domElement.style.cursor = 'default';

    updateThemeHud(activeThemeIdx);
    try {
      localStorage.setItem('desk_calc_theme_idx', String(activeThemeIdx));
    } catch (e) {}

    if (activeMode === 'calc') {
      startCameraGlide(stations[activeThemeIdx].x, 0, animate);
    }
  }

  function setFloatBarVisible(el, visible) {
    if (!el) return;
    if (visible) {
      el.classList.remove('opacity-0', '-translate-y-2', 'pointer-events-none');
      el.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
    } else {
      el.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
      el.classList.add('opacity-0', '-translate-y-2', 'pointer-events-none');
    }
  }

  const TOOL_UI = {
    currency: { icon: '₹/$', label: 'Currency', pill: 'bg-amber-400 text-stone-950 shadow-sm', itemActive: 'border-amber-400/70 bg-amber-400/15' },
    birthday: { icon: '✦',   label: 'Birthday', pill: 'bg-rose-400 text-stone-950 shadow-sm',  itemActive: 'border-rose-400/70 bg-rose-400/15' },
    units:    { icon: '⏣',   label: 'Units',    pill: 'bg-sky-400 text-stone-950 shadow-sm',   itemActive: 'border-sky-400/70 bg-sky-400/15' }
  };

  let toolsMenuOpen = false;
  function setToolsMenuOpen(open) {
    if (!toolsMenu || !toolsMenuBtn) return;
    toolsMenuOpen = open;
    toolsMenu.classList.toggle('hidden', !open);
    toolsMenuBtn.setAttribute('aria-expanded', String(open));
    if (toolsBtnChevron) toolsBtnChevron.classList.toggle('rotate-180', open);
  }

  function setMode(mode, animate) {
    setToolsMenuOpen(false);
    if (activeMode === mode && animate) return;
    activeMode = mode;
    hovered = null;
    renderer.domElement.style.cursor = 'default';

    const isCalc = mode === 'calc';
    const isFx = mode === 'currency';
    const isBday = mode === 'birthday';
    const isUnits = mode === 'units';
    modeCalcBtn.setAttribute('aria-selected', String(isCalc));

    const baseTab = 'px-3 sm:px-4 py-1.5 rounded-xl text-xs font-semibold transition-all';
    modeCalcBtn.className = isCalc
      ? `${baseTab} bg-white text-stone-900 shadow-sm`
      : `${baseTab} text-stone-300 hover:text-white`;

    if (toolsMenuBtn) {
      const meta = TOOL_UI[mode];
      if (meta) {
        toolsMenuBtn.className = `px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${meta.pill}`;
        if (toolsBtnIcon) { toolsBtnIcon.textContent = meta.icon; toolsBtnIcon.className = 'leading-none'; }
        if (toolsBtnLabel) toolsBtnLabel.textContent = meta.label;
      } else {
        toolsMenuBtn.className = 'px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all text-stone-200 hover:text-white flex items-center gap-1.5';
        if (toolsBtnIcon) { toolsBtnIcon.textContent = '⊞'; toolsBtnIcon.className = 'text-amber-300 leading-none'; }
        if (toolsBtnLabel) toolsBtnLabel.textContent = 'Tools';
      }
    }

    toolItems.forEach((btn) => {
      const m = btn.dataset.mode;
      const active = m === mode;
      const stateCls = active
        ? (TOOL_UI[m] ? TOOL_UI[m].itemActive : 'border-white/40 bg-white/15')
        : 'bg-white/5 hover:bg-white/10 border-white/10';
      btn.className = `tool-item group flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left border transition-all ${stateCls}`;
    });

    setFloatBarVisible(fxBar, isFx);
    setFloatBarVisible(bdayBar, isBday);
    setFloatBarVisible(unitBar, isUnits);
    if (calcFooter) {
      if (isCalc) {
        calcFooter.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');
        calcFooter.classList.add('opacity-100', 'translate-y-0');
      } else {
        calcFooter.classList.remove('opacity-100', 'translate-y-0');
        calcFooter.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
      }
    }

    const alignX = stations[activeThemeIdx].x;
    if (isFx) {
      const calcNum = parseFloat(calc.value);
      if (Number.isFinite(calcNum) && calcNum > 0) {
        fxAmount = calc.value;
      }
      updateFxHud();
      currencyStation.root.position.x = alignX;
      startCameraGlide(alignX, CURRENCY_Z_OFFSET, animate);
      refreshLiveRates(false, updateFxHud);
    } else if (isBday) {
      updateBdayHud();
      birthdayStation.root.position.x = alignX;
      startCameraGlide(alignX, BIRTHDAY_Z_OFFSET, animate);
    } else if (isUnits) {
      const calcNum = parseFloat(calc.value);
      if (Number.isFinite(calcNum) && calcNum > 0) {
        unitAmount = calc.value;
      }
      updateUnitHud();
      unitsStation.root.position.x = alignX;
      startCameraGlide(alignX, UNITS_Z_OFFSET, animate);
    } else {
      copyLabelEl.textContent = 'Copy';
      updateThemeHud(activeThemeIdx);
      startCameraGlide(alignX, 0, animate);
    }
  }

  modeCalcBtn.addEventListener('click', () => setMode('calc', true));
  if (toolsMenuBtn) {
    toolsMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setToolsMenuOpen(!toolsMenuOpen);
    });
  }
  toolItems.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode, true));
  });
  document.addEventListener('pointerdown', (e) => {
    if (!toolsMenuOpen) return;
    if (toolsMenu && !toolsMenu.contains(e.target) && toolsMenuBtn && !toolsMenuBtn.contains(e.target)) {
      setToolsMenuOpen(false);
    }
  });
  themeBtn.addEventListener('click', () => goToTheme(activeThemeIdx + 1, true));

  if (bdayPicker) {
    const todayIso = new Date().toISOString().split('T')[0];
    bdayPicker.max = todayIso;
    bdayPicker.min = '1900-01-01';
    bdayPicker.addEventListener('change', () => {
      if (setBirthdayFromIso(bdayPicker.value)) {
        clickSound('fn');
        drawLcd(fxAmount, unitAmount);
        startBounce();
      }
    });
    if (bdayBar) {
      bdayBar.addEventListener('click', (e) => {
        if (e.target === bdayPicker) return;
        if (typeof bdayPicker.showPicker === 'function') {
          try { bdayPicker.showPicker(); } catch (err) { bdayPicker.focus(); bdayPicker.click(); }
        } else {
          bdayPicker.focus();
          bdayPicker.click();
        }
      });
    }
  }

  fxFromEl.addEventListener('change', () => {
    setCurrencyPair(fxFromEl.value, fxToEl.value);
    updateFxHud();
  });

  fxToEl.addEventListener('change', () => {
    setCurrencyPair(fxFromEl.value, fxToEl.value);
    updateFxHud();
  });

  function handleSwap() {
    swapCurrencies();
    fxSwapTurns += 1;
    if (fxSwapBtn) fxSwapBtn.style.transform = `rotate(${fxSwapTurns * 180}deg)`;
    clickSound('op');
    updateFxHud();
    startBounce();
  }

  if (fxSwapBtn) fxSwapBtn.addEventListener('click', handleSwap);

  if (unitFromEl && unitToEl) {
    unitFromEl.addEventListener('change', () => {
      setUnitPair(unitFromEl.value, unitToEl.value);
      updateUnitHud();
    });
    unitToEl.addEventListener('change', () => {
      setUnitPair(unitFromEl.value, unitToEl.value);
      updateUnitHud();
    });
  }
  if (unitSwapBtn) unitSwapBtn.addEventListener('click', handleUnitSwap);

  const keyAnims = new Map();
  const bounce = { on: false, t: 0, dur: 0.72, dir: 1, stationKey: activeThemeIdx };
  let hovered = null;
  let toastTimer = null;

  populateUnitSelectors();
  goToTheme(activeThemeIdx, false);
  setMode('calc', false);
  updateFxHud();
  updateBdayHud();
  updateUnitHud();
  refreshLiveRates(true, updateFxHud);

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 1500);
  }

  function startBounce() {
    bounce.on = true;
    bounce.t = 0;
    bounce.dir *= -1;
    bounce.stationKey =
      activeMode === 'currency' ? 'currency'
      : activeMode === 'birthday' ? 'birthday'
      : activeMode === 'units' ? 'units'
      : activeThemeIdx;
  }

  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();

  function getActiveKeyGroups() {
    if (activeMode === 'currency') return currencyStation.keyGroups;
    if (activeMode === 'birthday') return birthdayStation.keyGroups;
    if (activeMode === 'units') return unitsStation.keyGroups;
    return stations[activeThemeIdx].keyGroups;
  }

  function pickKey(cx, cy) {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.x = ((cx - r.left) / r.width) * 2 - 1;
    ptr.y = -((cy - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ptr, camera);
    const hits = ray.intersectObjects(getActiveKeyGroups(), true);
    if (!hits.length) return null;
    let o = hits[0].object;
    while (o) {
      if (o.userData.keyGroup) return o.userData.keyGroup;
      if (o.userData.def) return o;
      o = o.parent;
    }
    return null;
  }

  function hitKey(g) {
    if (!g) return;
    keyAnims.set(g, { p: 0 });
    clickSound(g.userData.def.kind);
    if (activeMode === 'currency') {
      pressFxInput(g.userData.def);
    } else if (activeMode === 'birthday') {
      pressBdayInput(g.userData.def);
    } else if (activeMode === 'units') {
      pressUnitInput(g.userData.def);
    } else {
      pressInput(g.userData.def.id, startBounce);
      drawLcd(fxAmount, unitAmount);
    }
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`Copied ${text}`)).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  copyBtn.addEventListener('click', () => copyText(calc.value));

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`Copied ${text}`);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    const k = pickKey(e.clientX, e.clientY);
    if (k) hitKey(k);
  });

  let hoverDirty = false;
  let lastPointerX = 0;
  let lastPointerY = 0;

  window.addEventListener('pointermove', (e) => {
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    hoverDirty = true;
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toolsMenuOpen) {
      setToolsMenuOpen(false);
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (document.activeElement && (document.activeElement.tagName === 'SELECT' || document.activeElement.tagName === 'INPUT')) return;

    if (e.key === 'ArrowLeft' && activeMode === 'calc') {
      e.preventDefault();
      goToTheme(activeThemeIdx - 1, true);
      return;
    }
    if (e.key === 'ArrowRight' && activeMode === 'calc') {
      e.preventDefault();
      goToTheme(activeThemeIdx + 1, true);
      return;
    }
    if (e.key === 'ArrowUp') {
      if (activeMode === 'calc') {
        e.preventDefault();
        setMode('currency', true);
        return;
      }
      if (activeMode === 'birthday') {
        e.preventDefault();
        setMode('calc', true);
        return;
      }
      if (activeMode === 'units') {
        e.preventDefault();
        setMode('birthday', true);
        return;
      }
    }
    if (e.key === 'ArrowDown') {
      if (activeMode === 'currency') {
        e.preventDefault();
        setMode('calc', true);
        return;
      }
      if (activeMode === 'calc') {
        e.preventDefault();
        setMode('birthday', true);
        return;
      }
      if (activeMode === 'birthday') {
        e.preventDefault();
        setMode('units', true);
        return;
      }
    }

    if (activeMode === 'currency') {
      let fxKey = null;
      if (/^[0-9]$/.test(e.key)) fxKey = e.key;
      else if (e.key === '.') fxKey = '.';
      else if (e.key === 'Backspace') fxKey = 'DEL';
      else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') fxKey = 'AC';
      else if (e.key === 'Enter') fxKey = 'COPY';
      if (fxKey) {
        const g = getActiveKeyGroups().find((item) => item.userData.def.id === fxKey);
        if (g) {
          e.preventDefault();
          hitKey(g);
        }
      }
      return;
    }

    if (activeMode === 'birthday') {
      let bKey = null;
      if (/^[0-9]$/.test(e.key)) bKey = e.key;
      else if (e.key === 'Backspace') bKey = 'DEL';
      else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') bKey = 'AC';
      else if (e.key === 'Enter') bKey = 'COPY';
      else if (e.key === 'Tab') bKey = 'NEXT';
      else if (e.key === '+' || e.key === '=') bKey = 'STEP_UP';
      else if (e.key === '-') bKey = 'STEP_DN';
      if (bKey) {
        const g = getActiveKeyGroups().find((item) => item.userData.def.id === bKey);
        if (g) {
          e.preventDefault();
          hitKey(g);
        }
      }
      return;
    }

    if (activeMode === 'units') {
      let uKey = null;
      if (/^[0-9]$/.test(e.key)) uKey = e.key;
      else if (e.key === '.') uKey = '.';
      else if (e.key === '-') uKey = 'SIGN';
      else if (e.key === 'Backspace') uKey = 'DEL';
      else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') uKey = 'AC';
      else if (e.key === 'Enter') uKey = 'COPY';
      else if (e.key.toLowerCase() === 'l') uKey = 'CAT_LEN';
      else if (e.key.toLowerCase() === 'w') uKey = 'CAT_WT';
      else if (e.key.toLowerCase() === 't') uKey = 'CAT_TEMP';
      else if (e.key.toLowerCase() === 'a') uKey = 'CAT_AREA';
      else if (e.key.toLowerCase() === 'v') uKey = 'CAT_VOL';
      if (uKey) {
        const g = getActiveKeyGroups().find((item) => item.userData.def.id === uKey);
        if (g) {
          e.preventDefault();
          hitKey(g);
        }
      }
      return;
    }

    let id = null;
    if (/^[0-9]$/.test(e.key)) id = e.key;
    else if (e.key === '.') id = '.';
    else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') id = e.key;
    else if (e.key === 'Enter' || e.key === '=') id = '=';
    else if (e.key === 'Backspace') id = 'DEL';
    else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') id = 'AC';
    if (!id) return;

    const g = getActiveKeyGroups().find((item) => item.userData.def.id === id);
    if (g) {
      e.preventDefault();
      hitKey(g);
    }
  });

  window.addEventListener('resize', fitCamera);

  const clock = new THREE.Clock();
  let lastT = 0;

  function tick() {
    requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    const dt = Math.min(0.05, t - lastT);
    lastT = t;

    if (hoverDirty) {
      hoverDirty = false;
      hovered = pickKey(lastPointerX, lastPointerY);
      renderer.domElement.style.cursor = hovered ? 'pointer' : 'default';
    }

    if (camGlide.active) {
      camGlide.elapsed += dt;
      const p = Math.min(1, camGlide.elapsed / camGlide.duration);
      const eased = easeInOutCubic(p);
      camGlide.currentX = camGlide.startX + (camGlide.targetX - camGlide.startX) * eased;
      camGlide.currentZ = camGlide.startZ + (camGlide.targetZ - camGlide.startZ) * eased;
      setCameraPos(camGlide.currentX, camGlide.currentZ);
      if (p >= 1) camGlide.active = false;
    }

    let posY = 0;
    let rotX = 0;
    let rotZ = 0;
    let cheer = 0;

    if (bounce.on) {
      bounce.t += dt;
      const p = Math.min(1, bounce.t / bounce.dur);
      const decay = Math.exp(-p * 4.8);
      const wave = Math.sin(p * Math.PI * 2.2);
      const pop = Math.sin(p * Math.PI);

      posY = pop * 0.28 * decay;
      rotX = -wave * 0.05 * decay;
      rotZ = wave * 0.06 * decay * bounce.dir;
      cheer = pop;
      if (p >= 1) bounce.on = false;
    }

    const allStations = [...stations, currencyStation, birthdayStation, unitsStation];
    allStations.forEach((st) => {
      if (st.index === bounce.stationKey) {
        st.calcRoot.position.y = posY;
        st.calcRoot.rotation.x = rotX;
        st.calcRoot.rotation.z = rotZ;
      } else {
        st.calcRoot.position.y = 0;
        st.calcRoot.rotation.x = 0;
        st.calcRoot.rotation.z = 0;
      }
    });

    allActors.forEach((a) => {
      const ph = a.phase || 0;
      const localCheer = a.stationKey === bounce.stationKey ? cheer : 0;
      if (a.kind === 'sit') {
        a.f.lLeg.rotation.x = Math.sin(t * 2.6 + ph) * 0.22;
        a.f.rLeg.rotation.x = -Math.sin(t * 2.6 + ph) * 0.22;
        a.f.head.rotation.y = Math.sin(t * 1.1 + ph) * 0.18;
        a.f.root.position.y = a.y + localCheer * 0.12;
      } else if (a.kind === 'wave') {
        a.f.rArm.rotation.z = 2.4 + Math.sin(t * 5.2 + ph) * 0.35;
        a.f.root.position.y = a.y + localCheer * 0.22;
      } else if (a.kind === 'lowGrav') {
        a.f.root.position.y = a.y + Math.abs(Math.sin(t * 1.4 + ph)) * 0.24 + localCheer * 0.35;
        a.f.rArm.rotation.z = 2.2 + Math.sin(t * 2.6 + ph) * 0.25;
      } else if (a.kind === 'plane') {
        a.m.position.y = a.y + Math.sin(t * 1.3 + ph) * 0.14;
        a.m.position.x = a.x + Math.cos(t * 0.8 + ph) * 0.12;
      } else if (a.kind === 'spinFloat') {
        a.m.position.y = a.y + Math.sin(t * 1.6 + ph) * 0.14 + localCheer * 0.20;
        a.m.rotation.y = t * 1.0 + ph;
        a.m.rotation.x = Math.sin(t * 0.8 + ph) * 0.18;
      } else if (a.kind === 'spinY' || a.kind === 'gearZ') {
        a.m.rotation.y = t * a.speed;
      } else if (a.kind === 'spinZ') {
        a.m.rotation.z = t * a.speed;
      } else if (a.kind === 'koi') {
        const ang = t * a.speed + ph;
        const nx = a.cx + Math.cos(ang) * a.rx;
        const nz = a.cz + Math.sin(ang) * a.rz;
        const dx = -Math.sin(ang) * a.rx * a.speed;
        const dz = Math.cos(ang) * a.rz * a.speed;
        a.m.position.set(nx, 0.08, nz);
        a.m.rotation.y = Math.atan2(dx, dz);
      } else if (a.kind === 'hop') {
        a.m.position.y = a.y + Math.abs(Math.sin(t * 2.2 + ph)) * 0.06 + localCheer * 0.28;
      } else if (a.kind === 'flicker') {
        const sY = 0.90 + Math.sin(t * 11 + ph) * 0.14 + localCheer * 0.25;
        a.m.scale.set(1, sY, 1);
      }
    });

    allStations.forEach((st) => {
      st.keyGroups.forEach((g) => {
        const baseZ = g.userData.baseZ;
        let targetZ = baseZ;
        if (keyAnims.has(g)) {
          const anim = keyAnims.get(g);
          anim.p += 0.14;
          if (anim.p >= 1) keyAnims.delete(g);
          else targetZ = baseZ - Math.sin(anim.p * Math.PI) * 0.15;
        } else if (hovered === g) {
          targetZ = baseZ + 0.032;
        }
        g.position.z += (targetZ - g.position.z) * 0.32;
      });
    });

    renderer.render(scene, camera);
  }

  tick();
});
