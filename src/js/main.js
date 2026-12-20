// Connects pointer raycasting, keyboard shortcuts, HUD actions, and the render loop.
window.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('stage');
  const copyBtn = document.getElementById('copy-btn');
  const themeBtn = document.getElementById('theme-btn');
  const moonIcon = document.getElementById('icon-moon');
  const sunIcon = document.getElementById('icon-sun');
  const themeLabel = document.getElementById('theme-label');
  const soundLabel = document.getElementById('sound-label');
  const muteBtn = document.getElementById('mute-btn');
  const volOnIcon = document.getElementById('icon-vol-on');
  const volOffIcon = document.getElementById('icon-vol-off');
  const toastEl = document.getElementById('toast');

  const ctx = createSceneContext(stage);
  const { scene, camera, renderer, calcRoot, keyGroups, actors, drawLcd, fitCamera, setDarkMode } = ctx;

  let darkMode = false;
  try {
    darkMode = localStorage.getItem('desk_calc_dark') === '1';
  } catch (e) {}

  function applyTheme(dark, notify) {
    darkMode = dark;
    setDarkMode(darkMode);
    moonIcon.classList.toggle('hidden', darkMode);
    sunIcon.classList.toggle('hidden', !darkMode);
    themeLabel.textContent = darkMode ? 'Light' : 'Dark';
    try {
      localStorage.setItem('desk_calc_dark', darkMode ? '1' : '0');
    } catch (e) {}
    if (notify) showToast(darkMode ? 'Dark mode' : 'Light mode');
  }

  applyTheme(darkMode, false);

  themeBtn.addEventListener('click', () => {
    applyTheme(!darkMode, true);
  });

  const keyAnims = new Map();
  const bounce = { on: false, t: 0, dur: 0.72, dir: 1 };
  let hovered = null;
  let toastTimer = null;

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
  }

  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();

  // Raycasts pointer coordinates against the 3D keycap groups.
  function pickKey(cx, cy) {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.x = ((cx - r.left) / r.width) * 2 - 1;
    ptr.y = -((cy - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ptr, camera);
    const hits = ray.intersectObjects(keyGroups, true);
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
    const text = calc.value;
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

  muteBtn.addEventListener('click', () => {
    const enabled = toggleSound();
    volOnIcon.classList.toggle('hidden', !enabled);
    volOffIcon.classList.toggle('hidden', enabled);
    soundLabel.textContent = enabled ? 'Sound' : 'Muted';
    showToast(enabled ? 'Sound on' : 'Muted');
  });

  renderer.domElement.addEventListener('pointerdown', (e) => {
    const k = pickKey(e.clientX, e.clientY);
    if (k) hitKey(k);
  });

  window.addEventListener('pointermove', (e) => {
    hovered = pickKey(e.clientX, e.clientY);
    renderer.domElement.style.cursor = hovered ? 'pointer' : 'default';
  });

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    let id = null;
    if (/^[0-9]$/.test(e.key)) id = e.key;
    else if (e.key === '.') id = '.';
    else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') id = e.key;
    else if (e.key === 'Enter' || e.key === '=') id = '=';
    else if (e.key === 'Backspace') id = 'DEL';
    else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') id = 'AC';
    if (!id) return;
    const g = keyGroups.find((item) => item.userData.def.id === id);
    if (g) {
      e.preventDefault();
      hitKey(g);
    }
  });

  window.addEventListener('resize', fitCamera);

  const clock = new THREE.Clock();
  let lastT = 0;

  // Main animation loop for calculator bounce, character motion, and keycap springs.
  function tick() {
    requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    const dt = Math.min(0.05, t - lastT);
    lastT = t;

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

    calcRoot.position.y = posY;
    calcRoot.rotation.x = rotX;
    calcRoot.rotation.z = rotZ;

    actors.forEach((a) => {
      const ph = a.phase;
      if (a.kind === 'sit') {
        a.f.lLeg.rotation.x = Math.sin(t * 2.6 + ph) * 0.22;
        a.f.rLeg.rotation.x = -Math.sin(t * 2.6 + ph) * 0.22;
        a.f.head.rotation.y = Math.sin(t * 1.1 + ph) * 0.18;
        a.f.root.position.y = a.y + cheer * 0.12;
      } else if (a.kind === 'curious') {
        a.f.root.position.y = a.y + Math.abs(Math.sin(t * 1.8 + ph)) * 0.03 + cheer * 0.24;
        a.f.lArm.rotation.z = 0.25 + cheer * 1.8;
        a.f.rArm.rotation.z = -0.25 - cheer * 1.8;
      } else if (a.kind === 'wave') {
        a.f.rArm.rotation.z = 2.4 + Math.sin(t * 5.2 + ph) * 0.35;
        a.f.root.position.y = a.y + cheer * 0.22;
      } else if (a.kind === 'plane') {
        a.m.position.y = a.y + Math.sin(t * 1.3 + ph) * 0.14;
        a.m.position.x = a.x + Math.cos(t * 0.8 + ph) * 0.12;
      }
    });

    keyGroups.forEach((g) => {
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

    renderer.render(scene, camera);
  }

  tick();
});
