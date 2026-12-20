// Material palette and physical dimensions for the Braun-inspired 3D calculator.
const KEY_PALETTE = {
  num: { bg: 0x2e3136, fg: '#f4f4f0', rough: 0.52, metal: 0.08 },
  op:  { bg: 0x43474e, fg: '#f5f5f2', rough: 0.50, metal: 0.10 },
  fn:  { bg: 0x8e6f3e, fg: '#fff8eb', rough: 0.48, metal: 0.12 },
  clr: { bg: 0x5c3a2e, fg: '#ffd8cc', rough: 0.50, metal: 0.10 },
  eq:  { bg: 0xeb5e28, fg: '#ffffff', rough: 0.42, metal: 0.08 }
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

// Builds a centered 2D rounded-rectangle shape for extruded meshes.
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

// Renders a crisp high-DPI keycap legend onto an offscreen canvas texture.
function keyLabelTex(text, bgInt, fg) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#' + bgInt.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, 256, 256);

  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(255,255,255,0.16)');
  g.addColorStop(0.45, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.14)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = fg;
  const size = text.length > 1 ? 82 : 108;
  ctx.font = `700 ${size}px Inter, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 132);

  const tex = new THREE.CanvasTexture(c);
  tex.encoding = THREE.sRGBEncoding;
  tex.anisotropy = 4;
  return tex;
}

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
  top.receiveShadow = true;
  g.add(top);

  const bot = new THREE.Mesh(coverGeo, coverMat);
  bot.position.y = -h * 0.44;
  bot.castShadow = true;
  bot.receiveShadow = true;
  g.add(bot);

  const spine = new THREE.Mesh(new THREE.BoxGeometry(w * 0.12, h, d), coverMat);
  spine.position.x = -w * 0.46;
  spine.castShadow = true;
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
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 14), skin);
  skull.castShadow = true;
  head.add(skull);

  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.168, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), hair);
  cap.position.y = 0.02;
  cap.rotation.x = -0.18;
  head.add(cap);

  const eyeGeo = new THREE.SphereGeometry(0.02, 8, 8);
  const eL = new THREE.Mesh(eyeGeo, eyeMat);
  eL.position.set(-0.055, 0.01, 0.145);
  const eR = new THREE.Mesh(eyeGeo, eyeMat);
  eR.position.set(0.055, 0.01, 0.145);
  head.add(eL, eR);
  root.add(head);

  if (cfg.pack) {
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.25, 0.12), stdMat(0xf4a261, 0.75, 0.02));
    pack.position.set(0, cfg.sit ? 0.24 : 0.52, -0.16);
    pack.castShadow = true;
    root.add(pack);
  }

  const armGeo = new THREE.CylinderGeometry(0.042, 0.038, 0.28, 10);
  const lArm = new THREE.Group();
  lArm.position.set(-0.18, cfg.sit ? 0.34 : 0.62, 0);
  const lArmM = new THREE.Mesh(armGeo, shirt);
  lArmM.position.y = -0.11;
  lArmM.castShadow = true;
  lArm.add(lArmM);

  const rArm = new THREE.Group();
  rArm.position.set(0.18, cfg.sit ? 0.34 : 0.62, 0);
  const rArmM = new THREE.Mesh(armGeo, shirt);
  rArmM.position.y = -0.11;
  rArmM.castShadow = true;
  rArm.add(rArmM);
  root.add(lArm, rArm);

  if (cfg.wave) {
    rArm.rotation.z = 2.45;
  } else if (cfg.book) {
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

  const legGeo = new THREE.CylinderGeometry(0.052, 0.046, 0.32, 10);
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
    lm.castShadow = true;
    lLeg.add(lm);
    const rm = new THREE.Mesh(legGeo, pants);
    rm.position.y = -0.16;
    rm.castShadow = true;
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

  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.17, 0.32, 14), potMat);
  pot.position.y = 0.16;
  pot.castShadow = true;
  pot.receiveShadow = true;
  g.add(pot);

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.06, 14), potMat);
  rim.position.y = 0.32;
  g.add(rim);

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), i % 2 === 0 ? leafA : leafB);
    leaf.scale.set(0.7, 1.5, 0.7);
    leaf.position.set(Math.cos(a) * 0.10, 0.45, Math.sin(a) * 0.10);
    leaf.rotation.z = -Math.cos(a) * 0.35;
    leaf.rotation.x = Math.sin(a) * 0.35;
    leaf.castShadow = true;
    g.add(leaf);
  }

  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 10), leafB);
  tip.scale.set(0.75, 1.7, 0.75);
  tip.position.y = 0.50;
  g.add(tip);
  return g;
}

function makeMug() {
  const g = new THREE.Group();
  const cupMat = stdMat(0xf4f1ea, 0.35, 0.08);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.28, 16), cupMat);
  cup.position.y = 0.14;
  cup.castShadow = true;
  g.add(cup);

  const brew = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.02, 14), stdMat(0x4a2c1d, 0.25, 0.05));
  brew.position.y = 0.265;
  g.add(brew);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 14, Math.PI), cupMat);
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

  const eraser = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.11, 10), stdMat(0xf28482, 0.85, 0));
  eraser.position.y = -0.63;
  g.add(eraser);
  return g;
}

function makePaperPlane() {
  const geom = new THREE.BufferGeometry();
  const verts = new Float32Array([
    0, 0, 0.35,   -0.28, 0.06, -0.22,   0, -0.02, -0.18,
    0, 0, 0.35,    0, -0.02, -0.18,     0.28, 0.06, -0.22,
    0, 0, 0.35,    0, -0.02, -0.18,     0, -0.10, -0.20
  ]);
  geom.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geom.computeVertexNormals();
  const mesh = new THREE.Mesh(geom, stdMat(0xffffff, 0.7, 0.02, { side: THREE.DoubleSide }));
  mesh.castShadow = true;
  return mesh;
}

// Initializes the Three.js scene, sky-down camera, calculator mesh, and desk props.
function createSceneContext(stageEl) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  stageEl.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0xffffff, 0.54);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xfff6e8, 0.92);
  sun.position.set(6.5, 13, 5.5);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 35;
  sun.shadow.camera.left = -9;
  sun.shadow.camera.right = 9;
  sun.shadow.camera.top = 9;
  sun.shadow.camera.bottom = -9;
  sun.shadow.bias = -0.0004;
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xd0e2ff, 0.29);
  fill.position.set(-7, 6, -5);
  scene.add(fill);

  const groundMat = stdMat(0x9e978b, 0.95, 0.02);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 44),
    groundMat
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const calcRoot = new THREE.Group();
  scene.add(calcRoot);

  const calcFlat = new THREE.Group();
  calcFlat.rotation.x = -Math.PI / 2;
  calcFlat.position.y = BODY_D + 0.08;
  calcRoot.add(calcFlat);

  const propsGroup = new THREE.Group();
  scene.add(propsGroup);

  const lcdCanvas = document.createElement('canvas');
  lcdCanvas.width = 768;
  lcdCanvas.height = 256;
  const lcdCtx = lcdCanvas.getContext('2d');
  const lcdTex = new THREE.CanvasTexture(lcdCanvas);
  lcdTex.encoding = THREE.sRGBEncoding;
  lcdTex.anisotropy = 4;

  const keyGroups = [];
  const actors = [];
  let isDarkMode = false;
  let deskMatMaterial = null;

  function drawLcd() {
    const w = lcdCanvas.width;
    const h = lcdCanvas.height;

    lcdCtx.fillStyle = isDarkMode ? '#0f1914' : '#8fa382';
    lcdCtx.fillRect(0, 0, w, h);

    lcdCtx.strokeStyle = isDarkMode ? '#274636' : '#5f7054';
    lcdCtx.lineWidth = 6;
    lcdCtx.strokeRect(4, 4, w - 8, h - 8);

    const sheen = lcdCtx.createLinearGradient(0, 0, w * 0.6, h);
    sheen.addColorStop(0, isDarkMode ? 'rgba(126,245,181,0.06)' : 'rgba(255,255,255,0.08)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
    lcdCtx.fillStyle = sheen;
    lcdCtx.fillRect(0, 0, w, h);

    lcdCtx.fillStyle = isDarkMode ? '#4fa87a' : '#35452e';
    lcdCtx.textAlign = 'right';
    lcdCtx.font = '500 28px "JetBrains Mono", monospace';
    lcdCtx.fillText(calc.expr.slice(-28), w - 26, 66);

    lcdCtx.fillStyle = isDarkMode ? '#7ef5b5' : '#1c2618';
    const size = calc.value.length > 10 ? 72 : 96;
    lcdCtx.font = `700 ${size}px "JetBrains Mono", monospace`;
    lcdCtx.fillText(calc.value, w - 26, 188);

    lcdTex.needsUpdate = true;
  }

  // Switches lighting, desk surface, and LCD colors between light and dark mode.
  function setDarkMode(dark) {
    isDarkMode = Boolean(dark);
    if (isDarkMode) {
      document.documentElement.style.background = 'radial-gradient(circle at 30% 20%, #151821, #0a0c12)';
      document.body.style.background = 'radial-gradient(circle at 30% 20%, #151821, #0a0c12)';
      groundMat.color.setHex(0x1b1f29);
      if (deskMatMaterial) deskMatMaterial.color.setHex(0x11141c);
      ambient.color.setHex(0x94a3b8);
      ambient.intensity = 0.44;
      sun.color.setHex(0xffe8c8);
      sun.intensity = 0.85;
      fill.color.setHex(0x6366f1);
      fill.intensity = 0.36;
    } else {
      document.documentElement.style.background = 'radial-gradient(circle at 30% 20%, #d8d5ce, #b8b3a8)';
      document.body.style.background = 'radial-gradient(circle at 30% 20%, #d8d5ce, #b8b3a8)';
      groundMat.color.setHex(0x9e978b);
      if (deskMatMaterial) deskMatMaterial.color.setHex(0x7f796e);
      ambient.color.setHex(0xffffff);
      ambient.intensity = 0.54;
      sun.color.setHex(0xfff6e8);
      sun.intensity = 0.92;
      fill.color.setHex(0xd0e2ff);
      fill.intensity = 0.29;
    }
    drawLcd();
  }

  function buildCalculator() {
    const chassisGeo = new THREE.ExtrudeGeometry(roundedRect(BODY_W, BODY_H, 0.32), {
      depth: BODY_D,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.07,
      bevelSegments: 4
    });
    chassisGeo.translate(0, 0, -BODY_D);
    const chassis = new THREE.Mesh(chassisGeo, stdMat(0x26282b, 0.58, 0.12));
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    calcFlat.add(chassis);

    const solarW = 1.25;
    const solarH = 0.24;
    const solar = new THREE.Mesh(new THREE.BoxGeometry(solarW, solarH, 0.04), stdMat(0x2a1f1d, 0.25, 0.65));
    solar.position.set(BODY_W / 2 - PAD_X - solarW / 2, BODY_H / 2 - 0.32, 0.07);
    calcFlat.add(solar);

    for (let i = -1; i <= 1; i++) {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, solarH - 0.04, 0.045),
        new THREE.MeshBasicMaterial({ color: 0x6b5650 })
      );
      bar.position.set(solar.position.x + i * 0.31, solar.position.y, 0.073);
      calcFlat.add(bar);
    }

    const dispY = BODY_H / 2 - TOP_H - DISP_H / 2;
    const bezelGeo = new THREE.ExtrudeGeometry(roundedRect(GRID_W + 0.16, DISP_H + 0.14, 0.14), {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 2
    });
    const bezel = new THREE.Mesh(bezelGeo, stdMat(0x16181a, 0.35, 0.25));
    bezel.position.set(0, dispY, 0.03);
    calcFlat.add(bezel);

    const lcd = new THREE.Mesh(
      new THREE.PlaneGeometry(GRID_W, DISP_H - 0.04),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    lcd.position.set(0, dispY, 0.128);
    calcFlat.add(lcd);

    const gridTopY = dispY - DISP_H / 2 - GAP_DISP;
    const keyDepth = 0.22;
    const keyGeo = new THREE.ExtrudeGeometry(roundedRect(KEY_SIZE - 0.04, KEY_SIZE - 0.04, 0.13), {
      depth: keyDepth,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.04,
      bevelSegments: 3
    });
    const faceGeo = new THREE.PlaneGeometry(KEY_SIZE - 0.12, KEY_SIZE - 0.12);

    KEYS.forEach((k) => {
      const g = new THREE.Group();
      const x = -GRID_W / 2 + KEY_SIZE / 2 + k.c * (KEY_SIZE + KEY_GAP);
      const y = gridTopY - KEY_SIZE / 2 - k.r * (KEY_SIZE + KEY_GAP);
      g.position.set(x, y, 0.06);

      const pal = KEY_PALETTE[k.kind];
      const body = new THREE.Mesh(keyGeo, stdMat(pal.bg, pal.rough, pal.metal));
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const face = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: keyLabelTex(k.label, pal.bg, pal.fg) }));
      face.position.z = keyDepth + 0.048;
      g.add(face);

      g.userData = { def: k, baseZ: 0.06 };
      body.userData.keyGroup = g;
      face.userData.keyGroup = g;
      calcFlat.add(g);
      keyGroups.push(g);
    });
  }

  function buildDeskScene() {
    const sideX = BODY_W / 2 + 1.55;
    const colors = [0xd95d39, 0x3d5a80, 0xe9c46a, 0x4d9078, 0x7f5539];

    deskMatMaterial = stdMat(0x7f796e, 0.92, 0.02);
    const mat = new THREE.Mesh(
      new THREE.ShapeGeometry(roundedRect(BODY_W + 1.2, BODY_H + 1.1, 0.45)),
      deskMatMaterial
    );
    mat.rotation.x = -Math.PI / 2;
    mat.position.y = 0.008;
    mat.receiveShadow = true;
    propsGroup.add(mat);

    const lx = -sideX - 0.15;
    const lz = 1.05;
    let y = 0;
    [
      { w: 1.55, h: 0.28, d: 1.10, col: colors[0], rot: 0.18 },
      { w: 1.42, h: 0.25, d: 1.00, col: colors[1], rot: -0.10 },
      { w: 1.30, h: 0.23, d: 0.94, col: colors[2], rot: 0.22 },
      { w: 1.18, h: 0.21, d: 0.86, col: colors[3], rot: -0.05 }
    ].forEach((b) => {
      const bk = makeBook(b.w, b.h, b.d, b.col);
      bk.position.set(lx, y + b.h / 2, lz);
      bk.rotation.y = b.rot;
      propsGroup.add(bk);
      y += b.h;
    });

    const reader = makeFigure({ scale: 1.18, shirt: colors[0], pants: colors[1], skin: 0xf4c29f, hair: 0x2c1d16, sit: true, book: true });
    reader.root.position.set(lx + 0.06, y, lz + 0.12);
    reader.root.rotation.y = 0.45;
    propsGroup.add(reader.root);
    actors.push({ kind: 'sit', f: reader, y, phase: 0.4 });

    const curious = makeFigure({ scale: 1.12, shirt: colors[2], pants: colors[3], skin: 0xe6ad85, hair: 0x1b1512, pack: true });
    curious.root.position.set(-BODY_W / 2 - 0.85, 0, 2.25);
    curious.root.rotation.y = 1.05;
    propsGroup.add(curious.root);
    actors.push({ kind: 'curious', f: curious, y: 0, phase: 1.7 });

    const pencil = makePencil();
    pencil.scale.setScalar(1.35);
    pencil.position.set(-sideX - 0.25, 0.06, -0.95);
    pencil.rotation.z = Math.PI / 2;
    pencil.rotation.y = 0.42;
    propsGroup.add(pencil);

    const ul1 = makeBook(1.30, 0.22, 0.92, colors[4]);
    ul1.position.set(-sideX - 0.15, 0.11, -2.05);
    ul1.rotation.y = -0.25;
    propsGroup.add(ul1);

    const ul2 = makeBook(1.12, 0.20, 0.82, colors[1]);
    ul2.position.set(-sideX - 0.10, 0.32, -2.02);
    ul2.rotation.y = 0.12;
    propsGroup.add(ul2);

    const waverLeft = makeFigure({ scale: 1.10, shirt: colors[3], pants: colors[0], skin: 0xf7cfa9, hair: 0x3b2416, wave: true });
    waverLeft.root.position.set(-BODY_W / 2 - 0.88, 0, -1.65);
    waverLeft.root.rotation.y = 0.65;
    propsGroup.add(waverLeft.root);
    actors.push({ kind: 'wave', f: waverLeft, y: 0, phase: 2.1 });

    const rx = sideX + 0.15;
    const rz = 0.85;
    let ry = 0;
    [
      { w: 1.50, h: 0.26, d: 1.04, col: colors[1], rot: -0.20 },
      { w: 1.36, h: 0.24, d: 0.96, col: colors[4], rot: 0.12 },
      { w: 1.22, h: 0.22, d: 0.88, col: colors[0], rot: -0.06 }
    ].forEach((b) => {
      const bk = makeBook(b.w, b.h, b.d, b.col);
      bk.position.set(rx, ry + b.h / 2, rz);
      bk.rotation.y = b.rot;
      propsGroup.add(bk);
      ry += b.h;
    });

    const plant = makePlant();
    plant.scale.setScalar(1.25);
    plant.position.set(rx + 0.10, ry, rz - 0.05);
    propsGroup.add(plant);

    const waverRight = makeFigure({ scale: 1.35, shirt: colors[3], pants: colors[1], skin: 0xd99b72, hair: 0x241914, wave: true });
    waverRight.root.position.set(BODY_W / 2 + 0.92, 0, 2.15);
    waverRight.root.rotation.y = -0.55;
    propsGroup.add(waverRight.root);
    actors.push({ kind: 'wave', f: waverRight, y: 0, phase: 0.9 });

    const mug = makeMug();
    mug.scale.setScalar(1.35);
    mug.position.set(sideX + 0.45, 0, 2.35);
    mug.rotation.y = 0.7;
    propsGroup.add(mug);

    const urBook = makeBook(1.35, 0.24, 0.96, colors[2]);
    urBook.position.set(sideX + 0.05, 0.12, -1.65);
    urBook.rotation.y = 0.28;
    propsGroup.add(urBook);

    const readerRight = makeFigure({ scale: 1.12, shirt: colors[4], pants: colors[0], skin: 0xf7cfa9, hair: 0x3b2416, sit: true, book: true });
    readerRight.root.position.set(sideX + 0.05, 0.24, -1.60);
    readerRight.root.rotation.y = -0.45;
    propsGroup.add(readerRight.root);
    actors.push({ kind: 'sit', f: readerRight, y: 0.24, phase: 2.3 });

    const planeL = makePaperPlane();
    planeL.scale.setScalar(1.2);
    planeL.position.set(-sideX - 0.45, 0.75, -0.15);
    planeL.rotation.set(0.08, 0.85, -0.12);
    propsGroup.add(planeL);
    actors.push({ kind: 'plane', m: planeL, x: -sideX - 0.45, y: 0.75, phase: 0.2 });

    const planeR = makePaperPlane();
    planeR.scale.setScalar(1.1);
    planeR.position.set(sideX + 0.55, 0.65, -0.45);
    planeR.rotation.set(0.06, -0.95, 0.10);
    propsGroup.add(planeR);
    actors.push({ kind: 'plane', m: planeR, x: sideX + 0.55, y: 0.65, phase: 2.1 });
  }

  function fitCamera() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);

    const fov = (camera.fov * Math.PI) / 180;
    const distH = (BODY_H * 1.46) / (2 * Math.tan(fov / 2));
    const distW = ((BODY_W + 3.4) * 1.15) / (2 * Math.tan(fov / 2) * camera.aspect);
    const dist = Math.max(distH, distW, 10.2);

    camera.position.set(0, dist * 0.92, dist * 0.39);
    camera.lookAt(0, 0, 0.15);
  }

  buildCalculator();
  buildDeskScene();
  drawLcd();
  fitCamera();

  return { scene, camera, renderer, calcRoot, keyGroups, actors, drawLcd, fitCamera, setDarkMode };
}
