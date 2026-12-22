// Connects Calculator & Currency modes, X/Y ease-in-out camera glides, live FX UI, and 3D render loop.
window.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('stage');
  const copyBtn = document.getElementById('copy-btn');
  const copyLabelEl = document.getElementById('copy-label');
  const themeBtn = document.getElementById('theme-btn');
  const themeNameEl = document.getElementById('theme-name');
  const themeCounterEl = document.getElementById('theme-counter');
  const modeCalcBtn = document.getElementById('mode-calc-btn');
  const modeFxBtn = document.getElementById('mode-fx-btn');
  const fxPanel = document.getElementById('fx-panel');
  const fxFromEl = document.getElementById('fx-from');
  const fxToEl = document.getElementById('fx-to');
  const fxSwapTop = document.getElementById('fx-swap-top');
  const fxSwapBottom = document.getElementById('fx-swap-bottom');
  const fxRateText = document.getElementById('fx-rate-text');
  const fxStatusBadge = document.getElementById('fx-status-badge');
  const toastEl = document.getElementById('toast');
  const downloadApkBtn = document.getElementById('download-apk-btn');

  // Hide the Download for Android button inside the Android WebView app.
  if (downloadApkBtn && window.location.hostname === 'appassets.androidplatform.net') {
    downloadApkBtn.classList.add('hidden');
  }

  const ctx = createSceneContext(stage);
  const { scene, camera, renderer, stations, currencyStation, allActors, drawLcd, fitCamera, setCameraPos } = ctx;

  let activeMode = 'calc'; // 'calc' | 'currency'
  let activeThemeIdx = 0;
  try {
    const saved = parseInt(localStorage.getItem('desk_calc_theme_idx'), 10);
    if (!Number.isNaN(saved) && saved >= 0 && saved < stations.length) {
      activeThemeIdx = saved;
    }
  } catch (e) {}

  // Populate currency selectors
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
    fxRateText.textContent = getUnitRateText();
    fxStatusBadge.textContent = fxState.status;
    if (fxState.status === 'Live') {
      fxStatusBadge.className = 'px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300';
    } else if (fxState.status === 'Cached') {
      fxStatusBadge.className = 'px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300';
    } else {
      fxStatusBadge.className = 'px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-stone-500/30 text-stone-300';
    }
    drawLcd();
  }

  // Cubic ease-in-out curve for smooth camera gliding on both X (themes) and Y/-Z (currency mode).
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

  function setMode(mode, animate) {
    if (activeMode === mode && animate) return;
    activeMode = mode;
    hovered = null;
    renderer.domElement.style.cursor = 'default';

    const isFx = mode === 'currency';
    modeCalcBtn.setAttribute('aria-selected', String(!isFx));
    modeFxBtn.setAttribute('aria-selected', String(isFx));

    if (isFx) {
      modeCalcBtn.className = 'px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all text-stone-300 hover:text-white';
      modeFxBtn.className = 'px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all bg-amber-400 text-stone-950 shadow-sm flex items-center gap-1.5';
      fxPanel.classList.remove('hidden');
      themeBtn.classList.add('hidden');
      fxSwapBottom.classList.remove('hidden');
      copyLabelEl.textContent = 'Copy Converted';
      document.documentElement.style.background = CURRENCY_THEME.bgCss;
      document.body.style.background = CURRENCY_THEME.bgCss;

      // Align the Currency Vault station directly above the active calculator on the vertical Y-axis!
      const alignX = stations[activeThemeIdx].x;
      currencyStation.root.position.x = alignX;
      startCameraGlide(alignX, CURRENCY_Z_OFFSET, animate);
      refreshLiveRates(false, updateFxHud);
    } else {
      modeCalcBtn.className = 'px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all bg-white text-stone-900 shadow-sm';
      modeFxBtn.className = 'px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all text-stone-300 hover:text-white flex items-center gap-1.5';
      fxPanel.classList.add('hidden');
      themeBtn.classList.remove('hidden');
      fxSwapBottom.classList.add('hidden');
      copyLabelEl.textContent = 'Copy';
      updateThemeHud(activeThemeIdx);

      startCameraGlide(stations[activeThemeIdx].x, 0, animate);
    }
  }

  modeCalcBtn.addEventListener('click', () => setMode('calc', true));
  modeFxBtn.addEventListener('click', () => setMode('currency', true));
  themeBtn.addEventListener('click', () => goToTheme(activeThemeIdx + 1, true));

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
    updateFxHud();
    startBounce();
  }

  fxSwapTop.addEventListener('click', handleSwap);
  fxSwapBottom.addEventListener('click', handleSwap);

  const keyAnims = new Map();
  const bounce = { on: false, t: 0, dur: 0.72, dir: 1, stationKey: activeThemeIdx };
  let hovered = null;
  let toastTimer = null;

  goToTheme(activeThemeIdx, false);
  updateFxHud();
  // Always fetch fresh live rates automatically on every page load.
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
    bounce.stationKey = activeMode === 'currency' ? 'currency' : activeThemeIdx;
  }

  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();

  function getActiveKeyGroups() {
    return activeMode === 'currency' ? currencyStation.keyGroups : stations[activeThemeIdx].keyGroups;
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
    pressInput(g.userData.def.id, startBounce);
    drawLcd();
  }

  copyBtn.addEventListener('click', () => {
    const text = activeMode === 'currency'
      ? formatCurrencyDisplay(calc.value)
      : calc.value;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`Copied ${text}`)).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  });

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
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (document.activeElement && document.activeElement.tagName === 'SELECT') return;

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
    if (e.key === 'ArrowUp' && activeMode === 'calc') {
      e.preventDefault();
      setMode('currency', true);
      return;
    }
    if (e.key === 'ArrowDown' && activeMode === 'currency') {
      e.preventDefault();
      setMode('calc', true);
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

    const allStations = [...stations, currencyStation];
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
