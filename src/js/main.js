window.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('stage');
  const copyBtn = document.getElementById('copy-btn');
  const copyLabelEl = document.getElementById('copy-label');
  const shareBtn = document.getElementById('share-btn');
  const themeBtn = document.getElementById('theme-btn');
  const themeNameEl = document.getElementById('theme-name');
  const themeCounterEl = document.getElementById('theme-counter');
  const modeCalcBtn = document.getElementById('mode-calc-btn');
  const toolsMenuBtn = document.getElementById('tools-menu-btn');
  const toolsBtnIcon = document.getElementById('tools-btn-icon');
  const toolsBtnLabel = document.getElementById('tools-btn-label');
  const toolsBtnChevron = document.getElementById('tools-btn-chevron');
  const toolsMenu = document.getElementById('tools-menu');
  const toolsViewMain = document.getElementById('tools-view-main');
  const toolsViewUnits = document.getElementById('tools-view-units');
  const toolsViewHealth = document.getElementById('tools-view-health');
  const toolsOpenUnitsBtn = document.getElementById('tools-open-units');
  const toolsOpenHealthBtn = document.getElementById('tools-open-health');
  const toolsBackBtn = document.getElementById('tools-back-btn');
  const toolsHealthBackBtn = document.getElementById('tools-health-back-btn');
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
  const healthBar = document.getElementById('health-bar');
  const healthHeightEl = document.getElementById('health-height');
  const healthWeightEl = document.getElementById('health-weight');
  const healthAgeWrap = document.getElementById('health-age-wrap');
  const healthAgeEl = document.getElementById('health-age');
  const healthGenderEl = document.getElementById('health-gender');
  const healthActivityEl = document.getElementById('health-activity');
  const healthWaistWrap = document.getElementById('health-waist-wrap');
  const healthWaistEl = document.getElementById('health-waist');
  const toastEl = document.getElementById('toast');
  const downloadApkBtn = document.getElementById('download-apk-btn');

  const isAndroidWebView = window.location.hostname === 'appassets.androidplatform.net';
  // Hide APK download link inside Android WebView.
  if (downloadApkBtn && isAndroidWebView) {
    downloadApkBtn.classList.add('hidden');
  }

  // Register offline Service Worker on web hosts.
  if (!isAndroidWebView && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const ctx = createSceneContext(stage);
  const { scene, camera, renderer, stations, currencyStation, birthdayStation, unitStations, healthStations, allActors, drawLcd, fitCamera, setCameraPos } = ctx;

  const VERTICAL_MODES = ['currency', 'calc', 'birthday', ...UNIT_MODES, ...HEALTH_MODES];
  const isUnitMode = (m) => UNIT_MODES.includes(m);
  const isHealthMode = (m) => HEALTH_MODES.includes(m);

  let activeMode = 'calc';
  let fxAmount = '100';
  let fxSwapTurns = 0;
  const unitAmounts = { length: '1', weight: '1', temperature: '25', area: '900', volume: '1', time: '1', speed: '100', data: '1', pressure: '1', power: '1', fuel: '15', angle: '180' };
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
    drawLcd(fxAmount, unitAmounts);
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
    drawLcd(fxAmount, unitAmounts);
  }

  function updateBdayHud() {
    if (bdayPicker) {
      const iso = getBirthdayIso();
      if (iso) bdayPicker.value = iso;
    }
    drawLcd(fxAmount, unitAmounts);
  }

  function populateUnitSelectors(cat = unitState.category) {
    if (!unitFromEl || !unitToEl) return;
    const list = getActiveUnitList(cat);
    const pair = getActiveUnitPair(cat);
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

  function updateUnitHud(cat = unitState.category) {
    const pair = getActiveUnitPair(cat);
    if (unitFromEl) unitFromEl.value = pair.from;
    if (unitToEl) unitToEl.value = pair.to;
    drawLcd(fxAmount, unitAmounts);
  }

  function handleUnitSwap() {
    const cat = isUnitMode(activeMode) ? activeMode : unitState.category;
    swapUnits(cat);
    unitSwapTurns += 1;
    if (unitSwapBtn) unitSwapBtn.style.transform = `rotate(${unitSwapTurns * 180}deg)`;
    clickSound('op');
    updateUnitHud(cat);
    startBounce();
  }

  function pressUnitInput(def) {
    const cat = isUnitMode(activeMode) ? activeMode : 'length';
    const id = def.id;
    let amt = unitAmounts[cat] || '0';
    if (id === 'SIGN') {
      if (amt !== '0') { amt = amt.startsWith('-') ? amt.slice(1) : `-${amt}`; }
    } else if (id === 'SWAP') {
      handleUnitSwap();
      return;
    } else if (id === 'COPY') {
      copyText(formatUnitDisplay(amt, cat));
      startBounce();
      return;
    } else if (id === 'AC') {
      amt = '0';
    } else if (id === 'DEL') {
      const sliced = amt.slice(0, -1);
      amt = (!sliced || sliced === '-') ? '0' : sliced;
    } else if (id === '.') {
      if (!amt.includes('.') && amt.length < 11) amt += '.';
    } else if (/^[0-9]$/.test(id)) {
      if (amt === '0') amt = id;
      else if (amt === '-0') amt = `-${id}`;
      else if (amt.length < 12) amt += id;
    }
    unitAmounts[cat] = amt;
    drawLcd(fxAmount, unitAmounts);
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
    currency:    { icon: '₹/$', label: 'Currency', pill: 'bg-amber-400 text-stone-950 shadow-sm',   itemActive: 'border-amber-400/70 bg-amber-400/15' },
    birthday:    { icon: '✦',   label: 'Birthday', pill: 'bg-rose-400 text-stone-950 shadow-sm',    itemActive: 'border-rose-400/70 bg-rose-400/15' },
    length:      { icon: '📏',  label: 'Length',   pill: 'bg-sky-400 text-stone-950 shadow-sm',     itemActive: 'border-sky-400/70 bg-sky-400/15' },
    weight:      { icon: '⚖',   label: 'Weight',   pill: 'bg-yellow-400 text-stone-950 shadow-sm',  itemActive: 'border-yellow-400/70 bg-yellow-400/15' },
    temperature: { icon: '🌡',  label: 'Temp',     pill: 'bg-orange-400 text-stone-950 shadow-sm',  itemActive: 'border-orange-400/70 bg-orange-400/15' },
    area:        { icon: '▦',   label: 'Area',     pill: 'bg-emerald-400 text-stone-950 shadow-sm', itemActive: 'border-emerald-400/70 bg-emerald-400/15' },
    volume:      { icon: '🧪',  label: 'Volume',   pill: 'bg-teal-400 text-stone-950 shadow-sm',    itemActive: 'border-teal-400/70 bg-teal-400/15' },
    time:        { icon: '⏱',   label: 'Time',     pill: 'bg-indigo-400 text-stone-950 shadow-sm',  itemActive: 'border-indigo-400/70 bg-indigo-400/15' },
    speed:       { icon: '⚡',  label: 'Speed',    pill: 'bg-red-400 text-stone-950 shadow-sm',     itemActive: 'border-red-400/70 bg-red-400/15' },
    data:        { icon: '💾',  label: 'Data',     pill: 'bg-lime-400 text-stone-950 shadow-sm',    itemActive: 'border-lime-400/70 bg-lime-400/15' },
    pressure:    { icon: '◔',   label: 'Pressure', pill: 'bg-cyan-400 text-stone-950 shadow-sm',    itemActive: 'border-cyan-400/70 bg-cyan-400/15' },
    power:       { icon: '🔋',  label: 'Power',    pill: 'bg-amber-400 text-stone-950 shadow-sm',   itemActive: 'border-amber-400/70 bg-amber-400/15' },
    fuel:        { icon: '⛽',  label: 'Fuel',     pill: 'bg-green-400 text-stone-950 shadow-sm',   itemActive: 'border-green-400/70 bg-green-400/15' },
    angle:       { icon: '∠',   label: 'Angle',    pill: 'bg-fuchsia-400 text-stone-950 shadow-sm', itemActive: 'border-fuchsia-400/70 bg-fuchsia-400/15' },
    bmi:         { icon: '♥',   label: 'BMI',      pill: 'bg-teal-400 text-stone-950 shadow-sm',    itemActive: 'border-teal-400/70 bg-teal-400/15' },
    bmr:         { icon: '🔥',  label: 'BMR',      pill: 'bg-orange-400 text-stone-950 shadow-sm',  itemActive: 'border-orange-400/70 bg-orange-400/15' },
    hydration:   { icon: '💧',  label: 'Water',    pill: 'bg-sky-400 text-stone-950 shadow-sm',     itemActive: 'border-sky-400/70 bg-sky-400/15' }
  };

  let toolsMenuOpen = false;
  function setToolsSubView(view) {
    if (!toolsViewMain || !toolsViewUnits) return;
    toolsViewMain.classList.toggle('hidden', view !== 'main');
    toolsViewUnits.classList.toggle('hidden', view !== 'units');
    if (toolsViewHealth) toolsViewHealth.classList.toggle('hidden', view !== 'health');
  }

  function setToolsMenuOpen(open) {
    if (!toolsMenu || !toolsMenuBtn) return;
    toolsMenuOpen = open;
    if (open) {
      setToolsSubView(isUnitMode(activeMode) ? 'units' : (isHealthMode(activeMode) ? 'health' : 'main'));
    }
    toolsMenu.classList.toggle('hidden', !open);
    toolsMenuBtn.setAttribute('aria-expanded', String(open));
    if (toolsBtnChevron) toolsBtnChevron.classList.toggle('rotate-180', open);
  }

  function syncHealthHud() {
    if (healthHeightEl) healthHeightEl.value = Math.round(healthState.heightCm);
    if (healthWeightEl) healthWeightEl.value = Number(healthState.weightKg.toFixed(1));
    if (healthAgeEl) healthAgeEl.value = Math.round(healthState.age);
    if (healthGenderEl) healthGenderEl.value = healthState.gender;
    if (healthActivityEl) healthActivityEl.value = String(healthState.activityIdx);
    if (healthWaistEl) healthWaistEl.value = Math.round(healthState.waistCm);
    if (healthAgeWrap) healthAgeWrap.classList.toggle('hidden', activeMode === 'bmi');
    if (healthWaistWrap) healthWaistWrap.classList.toggle('hidden', activeMode !== 'hydration');
    if (healthActivityEl) healthActivityEl.classList.toggle('hidden', activeMode === 'bmi');
    drawLcd(fxAmount, unitAmounts);
  }

  function pressHealthInput(def) {
    if (!def) return;
    if (def.id === 'H_UP') healthState.heightCm = Math.min(240, healthState.heightCm + 1);
    else if (def.id === 'H_DOWN') healthState.heightCm = Math.max(100, healthState.heightCm - 1);
    else if (def.id === 'W_UP') healthState.weightKg = Math.min(250, Number((healthState.weightKg + 1).toFixed(1)));
    else if (def.id === 'W_DOWN') healthState.weightKg = Math.max(25, Number((healthState.weightKg - 1).toFixed(1)));
    else if (def.id === 'AGE_UP') healthState.age = Math.min(110, healthState.age + 1);
    else if (def.id === 'AGE_DOWN') healthState.age = Math.max(10, healthState.age - 1);
    else if (def.id === 'WAIST_UP') healthState.waistCm = Math.min(180, healthState.waistCm + 1);
    else if (def.id === 'WAIST_DOWN') healthState.waistCm = Math.max(45, healthState.waistCm - 1);
    else if (def.id === 'TOGGLE_SEX') healthState.gender = healthState.gender === 'male' ? 'female' : 'male';
    else if (def.id === 'NEXT_ACT') healthState.activityIdx = (healthState.activityIdx + 1) % ACTIVITY_LEVELS.length;
    else if (def.id === 'TOGGLE_UNIT') {
      const next = healthState.heightUnit === 'cm' ? 'ft' : 'cm';
      healthState.heightUnit = next;
      healthState.weightUnit = next === 'ft' ? 'lb' : 'kg';
    } else if (def.id === 'COPY') {
      let text = '';
      if (activeMode === 'bmi') {
        const s = calculateBmiStats();
        text = `BMI ${s.bmi} (${s.category}) · Ideal ${s.idealRangeText}`;
      } else if (activeMode === 'bmr') {
        const s = calculateBmrStats();
        text = `BMR ${s.bmr} kcal · Maintain ${s.tdee} kcal/day`;
      } else {
        const s = calculateHydrationAndFatStats();
        text = `Water ${s.waterL} L (~${s.glasses} glasses) · Body Fat ${s.bodyFat}% (${s.fatCategory})`;
      }
      copyText(text);
      startBounce();
      return;
    }
    saveHealthState();
    syncHealthHud();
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
    const isUnit = isUnitMode(mode);
    const isHealth = isHealthMode(mode);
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
    if (toolsOpenUnitsBtn) {
      const unitActiveCls = isUnit
        ? 'border-sky-400/70 bg-sky-400/15'
        : 'bg-white/5 hover:bg-white/10 border-white/10';
      toolsOpenUnitsBtn.className = `group flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left border transition-all ${unitActiveCls}`;
    }
    if (toolsOpenHealthBtn) {
      const healthActiveCls = isHealth
        ? 'border-teal-400/70 bg-teal-400/15'
        : 'bg-white/5 hover:bg-white/10 border-white/10';
      toolsOpenHealthBtn.className = `col-span-2 group flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left border transition-all ${healthActiveCls}`;
    }

    setFloatBarVisible(fxBar, isFx);
    setFloatBarVisible(bdayBar, isBday);
    setFloatBarVisible(unitBar, isUnit);
    setFloatBarVisible(healthBar, isHealth);
    if (copyBtn) copyBtn.classList.toggle('hidden', !isCalc);
    if (themeBtn) themeBtn.classList.toggle('hidden', !isCalc);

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
    } else if (isUnit) {
      setUnitCategory(mode);
      populateUnitSelectors(mode);
      updateUnitHud(mode);
      unitStations[mode].root.position.x = alignX;
      startCameraGlide(alignX, UNIT_Z_OFFSETS[mode], animate);
    } else if (isHealth) {
      syncHealthHud();
      healthStations[mode].root.position.x = alignX;
      startCameraGlide(alignX, HEALTH_Z_OFFSETS[mode], animate);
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
  if (toolsOpenUnitsBtn) {
    toolsOpenUnitsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setToolsSubView('units');
    });
  }
  if (toolsOpenHealthBtn) {
    toolsOpenHealthBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setToolsSubView('health');
    });
  }
  if (toolsBackBtn) {
    toolsBackBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setToolsSubView('main');
    });
  }
  if (toolsHealthBackBtn) {
    toolsHealthBackBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setToolsSubView('main');
    });
  }

  function bindHealthInput(el, applyFn) {
    if (!el) return;
    el.addEventListener('input', () => {
      applyFn(el.value);
      saveHealthState();
      drawLcd(fxAmount, unitAmounts);
    });
    el.addEventListener('change', () => {
      applyFn(el.value);
      saveHealthState();
      syncHealthHud();
    });
  }
  bindHealthInput(healthHeightEl, (v) => { const n = parseFloat(v); if (Number.isFinite(n)) healthState.heightCm = clamp(n, 100, 240); });
  bindHealthInput(healthWeightEl, (v) => { const n = parseFloat(v); if (Number.isFinite(n)) healthState.weightKg = clamp(n, 25, 250); });
  bindHealthInput(healthAgeEl, (v) => { const n = parseFloat(v); if (Number.isFinite(n)) healthState.age = clamp(Math.round(n), 10, 110); });
  bindHealthInput(healthWaistEl, (v) => { const n = parseFloat(v); if (Number.isFinite(n)) healthState.waistCm = clamp(n, 45, 180); });
  if (healthGenderEl) {
    healthGenderEl.addEventListener('change', () => {
      healthState.gender = healthGenderEl.value === 'female' ? 'female' : 'male';
      saveHealthState();
      drawLcd(fxAmount, unitAmounts);
    });
  }
  if (healthActivityEl) {
    healthActivityEl.addEventListener('change', () => {
      const idx = parseInt(healthActivityEl.value, 10);
      if (!Number.isNaN(idx)) healthState.activityIdx = clamp(idx, 0, ACTIVITY_LEVELS.length - 1);
      saveHealthState();
      drawLcd(fxAmount, unitAmounts);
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
        drawLcd(fxAmount, unitAmounts);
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
      const cat = isUnitMode(activeMode) ? activeMode : unitState.category;
      setUnitPair(unitFromEl.value, unitToEl.value, cat);
      updateUnitHud(cat);
    });
    unitToEl.addEventListener('change', () => {
      const cat = isUnitMode(activeMode) ? activeMode : unitState.category;
      setUnitPair(unitFromEl.value, unitToEl.value, cat);
      updateUnitHud(cat);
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
    bounce.stationKey = activeMode === 'calc' ? activeThemeIdx : activeMode;
  }

  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();

  function getActiveKeyGroups() {
    if (activeMode === 'currency') return currencyStation.keyGroups;
    if (activeMode === 'birthday') return birthdayStation.keyGroups;
    if (isUnitMode(activeMode)) return unitStations[activeMode].keyGroups;
    if (isHealthMode(activeMode)) return healthStations[activeMode].keyGroups;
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
    } else if (isUnitMode(activeMode)) {
      pressUnitInput(g.userData.def);
    } else if (isHealthMode(activeMode)) {
      pressHealthInput(g.userData.def);
    } else {
      pressInput(g.userData.def.id, startBounce);
      drawLcd(fxAmount, unitAmounts);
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

  function buildSharePayload() {
    if (activeMode === 'birthday') {
      const st = calculateBirthdayStats();
      if (!st.valid) {
        return { slug: 'birthday', badge: 'Birthday Lounge', title: 'Age Summary', main: 'Select DOB', sub: st.reason, bgTop: '#2e1026', bgBot: '#140610', accent: '#fb7185' };
      }
      return {
        slug: 'birthday',
        badge: 'Birthday Lounge',
        title: `Born ${st.bornWeekday} · ${st.zodiac.symbol} ${st.zodiac.name}`,
        main: `${st.years}y ${st.months}m ${st.days}d`,
        sub: st.isBirthdayToday ? 'Happy Birthday Today!' : `${st.daysUntil} days to ${st.nextAge}th (${st.nextWeekday})`,
        details: [
          { label: 'Total Days', value: st.totalDays.toLocaleString('en-US') },
          { label: 'Total Weeks', value: st.totalWeeks.toLocaleString('en-US') },
          { label: 'Born On', value: st.bornWeekday.slice(0, 3) }
        ],
        bgTop: '#2e1026',
        bgBot: '#140610',
        accent: '#fb7185'
      };
    }

    if (activeMode === 'currency') {
      return {
        slug: 'currency',
        badge: 'Global Mint Vault',
        title: `${fxState.from} to ${fxState.to}`,
        fromText: `${fxAmount} ${fxState.from}`,
        main: formatCurrencyDisplay(fxAmount),
        sub: `1 ${fxState.from} = ${getRateText()}`,
        bgTop: '#29200e',
        bgBot: '#100c05',
        accent: '#fbbf24'
      };
    }

    if (isUnitMode(activeMode)) {
      const pair = getActiveUnitPair(activeMode);
      const amt = unitAmounts[activeMode] || '0';
      const meta = TOOL_UI[activeMode] || { label: activeMode };
      const accents = {
        length: '#38bdf8', weight: '#facc15', temperature: '#fb923c', area: '#34d399',
        volume: '#2dd4bf', time: '#818cf8', speed: '#f87171', data: '#a3e635',
        pressure: '#22d3ee', power: '#fbbf24', fuel: '#4ade80', angle: '#e879f9'
      };
      return {
        slug: activeMode,
        badge: `${meta.label} Converter`,
        title: `${pair.from} to ${pair.to}`,
        fromText: `${amt} ${pair.from}`,
        main: formatUnitDisplay(amt, activeMode),
        sub: getUnitRatioText(activeMode),
        bgTop: '#17202b',
        bgBot: '#090d12',
        accent: accents[activeMode] || '#38bdf8'
      };
    }

    if (activeMode === 'bmi') {
      const s = calculateBmiStats();
      return {
        slug: 'bmi',
        badge: 'Body Metrics Lab',
        title: `${formatHeightDisplay()} · ${formatWeightDisplay()}`,
        main: `BMI ${s.bmi.toFixed(1)}`,
        sub: s.category,
        details: [
          { label: 'Category', value: s.category },
          { label: 'Healthy Range', value: s.idealRangeText }
        ],
        bgTop: '#103234',
        bgBot: '#07191a',
        accent: '#2dd4bf'
      };
    }

    if (activeMode === 'bmr') {
      const s = calculateBmrStats();
      return {
        slug: 'bmr',
        badge: 'Metabolism Studio',
        title: `${healthState.gender.toUpperCase()} · ${healthState.age}y · ${s.activity.label}`,
        main: `${s.tdee.toLocaleString('en-US')} kcal/d`,
        sub: `BMR ${s.bmr.toLocaleString('en-US')} kcal/day`,
        details: [
          { label: 'Cut (-500)', value: `${s.cut}` },
          { label: 'Maintain', value: `${s.tdee}` },
          { label: 'Bulk (+300)', value: `${s.bulk}` }
        ],
        bgTop: '#2d200f',
        bgBot: '#140d06',
        accent: '#fb923c'
      };
    }

    if (activeMode === 'hydration') {
      const s = calculateHydrationAndFatStats();
      return {
        slug: 'hydration',
        badge: 'Hydration & Fat Lab',
        title: `${healthState.gender.toUpperCase()} · ${formatWeightDisplay()}`,
        main: `${s.waterL} L / day`,
        sub: `~${s.glasses} glasses · Body Fat ${s.bodyFat}% (${s.fatCategory})`,
        details: [
          { label: 'Lean Mass', value: `${s.leanMassKg} kg` },
          { label: 'Fat Mass', value: `${s.fatMassKg} kg` },
          { label: 'Method', value: s.method }
        ],
        bgTop: '#0f2540',
        bgBot: '#071222',
        accent: '#38bdf8'
      };
    }

    const theme = stations[activeThemeIdx].theme;
    return {
      slug: 'calculator',
      badge: theme.name,
      title: 'Calculator Result',
      fromText: calc.expr ? calc.expr.trim() : '',
      main: calc.value || '0',
      sub: 'GOD CALCULATOR',
      bgTop: '#262320',
      bgBot: '#0f0e0d',
      accent: '#fbbf24'
    };
  }

  if (shareBtn && typeof shareResultCard === 'function') {
    shareBtn.addEventListener('click', () => {
      clickSound('fn');
      shareResultCard(buildSharePayload(), (msg) => showToast(msg));
    });
  }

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

  const swipe = { active: false, x0: 0, y0: 0, t0: 0, id: null, key: null };

  renderer.domElement.addEventListener('pointerdown', (e) => {
    const k = pickKey(e.clientX, e.clientY);
    if (e.pointerType === 'mouse') {
      if (k) hitKey(k);
      return;
    }
    swipe.active = true;
    swipe.x0 = e.clientX;
    swipe.y0 = e.clientY;
    swipe.t0 = performance.now();
    swipe.id = e.pointerId;
    swipe.key = k;
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!swipe.active || e.pointerId !== swipe.id) return;
    swipe.active = false;
    const dx = e.clientX - swipe.x0;
    const dy = e.clientY - swipe.y0;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    const dt = performance.now() - swipe.t0;

    if (dt < 650 && Math.max(absX, absY) >= 56) {
      if (absX > absY * 1.25 && activeMode === 'calc') {
        goToTheme(dx < 0 ? activeThemeIdx + 1 : activeThemeIdx - 1, true);
        return;
      }
      if (absY > absX * 1.25) {
        const idx = VERTICAL_MODES.indexOf(activeMode);
        const nextIdx = dy < 0 ? idx + 1 : idx - 1;
        if (idx >= 0 && nextIdx >= 0 && nextIdx < VERTICAL_MODES.length) {
          setMode(VERTICAL_MODES[nextIdx], true);
          return;
        }
      }
    }

    if (swipe.key && Math.hypot(dx, dy) < 20) {
      hitKey(swipe.key);
    }
    swipe.key = null;
  });

  renderer.domElement.addEventListener('pointercancel', () => {
    swipe.active = false;
    swipe.key = null;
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
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const idx = VERTICAL_MODES.indexOf(activeMode);
      const nextIdx = e.key === 'ArrowUp' ? idx - 1 : idx + 1;
      if (idx >= 0 && nextIdx >= 0 && nextIdx < VERTICAL_MODES.length) {
        e.preventDefault();
        setMode(VERTICAL_MODES[nextIdx], true);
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

    if (isUnitMode(activeMode)) {
      let uKey = null;
      if (/^[0-9]$/.test(e.key)) uKey = e.key;
      else if (e.key === '.') uKey = '.';
      else if (e.key === '-') uKey = 'SIGN';
      else if (e.key === 'Backspace') uKey = 'DEL';
      else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') uKey = 'AC';
      else if (e.key === 'Enter') uKey = 'COPY';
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

    const allStations = [...stations, currencyStation, birthdayStation, ...UNIT_MODES.map((c) => unitStations[c]), ...HEALTH_MODES.map((m) => healthStations[m])];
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
