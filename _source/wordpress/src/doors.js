/* Interactive 3D doors. Source for assets/js/doors.js (bundled with tools/build-js.mjs). */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, CylinderGeometry, PlaneGeometry, SphereGeometry,
  MeshStandardMaterial, MeshBasicMaterial, ShadowMaterial, HemisphereLight, DirectionalLight, PointLight,
  PMREMGenerator, ACESFilmicToneMapping, PCFSoftShadowMap, SRGBColorSpace, TextureLoader, DoubleSide, Vector3,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import sign from './sign.png';

const H = 2.35;          // clear door height, metres
const FACE = 4.6;        // width of the shopfront
const BAR = 0.055;       // aluminium section

const mat = (color, roughness = 0.6, metalness = 0, extra = {}) => new MeshStandardMaterial({ color, roughness, metalness, ...extra });

function materials() {
  return {
    wall: mat(0x24395c, 0.82),
    groove: mat(0x1a2b48, 0.9),
    white: mat(0xf4f5f3, 0.7),
    frame: mat(0xb9c2cc, 0.34, 0.75),
    steel: mat(0xaeb8c4, 0.3, 0.85),
    glass: mat(0xbfd3de, 0.04, 0.1, { transparent: true, opacity: 0.13, side: DoubleSide, depthWrite: false, envMapIntensity: 1.7 }),
    mark: new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }),
    paving: mat(0x9aa6b3, 0.95),
    tile: mat(0xb9a88e, 0.42, 0.05),
    inner: mat(0xcdbb9c, 0.9),
    timber: mat(0xa9744a, 0.55),
    counter: mat(0x8a5c3b, 0.6),
    red: mat(0xc3141a, 0.5),
    mat: mat(0x27303f, 1),
    leaf: mat(0x2f5a3c, 0.8, 0, { side: DoubleSide }),
    pot: mat(0x3a475b, 0.7),
    glow: new MeshBasicMaterial({ color: 0xfff1d6 }),
    dark: mat(0x10192a, 0.4, 0.3),
  };
}

function box(parent, m, w, h, d, x, y, z, shadow = true) {
  const mesh = new Mesh(new BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/** A framed glass panel, origin at bottom-left. */
function panel(M, w, h = H, marks = true) {
  const g = new Group();
  box(g, M.frame, BAR, h, 0.045, BAR / 2, h / 2, 0);
  box(g, M.frame, BAR, h, 0.045, w - BAR / 2, h / 2, 0);
  box(g, M.frame, w, BAR, 0.045, w / 2, h - BAR / 2, 0);
  box(g, M.frame, w, 0.11, 0.045, w / 2, 0.055, 0);
  box(g, M.glass, w - BAR * 2, h - BAR - 0.11, 0.012, w / 2, (h + 0.11 - BAR) / 2, 0, false);
  if (marks) {
    const n = Math.max(3, Math.round((w - 0.2) / 0.11));
    for (let i = 0; i < n; i++) box(g, M.mark, 0.05, 0.05, 0.016, 0.1 + ((w - 0.2) * (i + 0.5)) / n, 1.05, 0, false);
  }
  return g;
}

function put(parent, child, x, z = 0) { child.position.set(x, 0, z); parent.add(child); return child; }

function operator(g, M, w, x = 0) {
  box(g, M.frame, w, 0.2, 0.2, x, H + 0.1, 0.07);
  box(g, M.dark, 0.26, 0.065, 0.07, x, H + 0.07, 0.2);
  box(g, M.red, 0.03, 0.02, 0.01, x + 0.08, H + 0.07, 0.237, false);
  for (const s of [-1, 1]) box(g, M.frame, 0.05, H, 0.25, x + s * (w / 2 + 0.024), H / 2, 0.035);
}

/** Solid wall either side of an opening, so every style shares one shopfront width. */
function piers(g, M, opening) {
  const w = (FACE - opening) / 2;
  if (w < 0.02) return;
  for (const s of [-1, 1]) {
    const x = s * (opening / 2 + w / 2);
    box(g, M.wall, w, H + 0.2, 0.2, x, (H + 0.2) / 2, 0.03);
    const n = Math.floor(w / 0.24);   // vertical cladding joints
    for (let i = 1; i < n; i++) box(g, M.groove, 0.014, H + 0.2, 0.012, x - w / 2 + (w * i) / n, (H + 0.2) / 2, 0.131, false);
  }
}

/** Two-link arm between a fixed pivot and a point on a swinging leaf (plan view). */
function makeArm(g, M, L1, L2, y) {
  const a = box(g, M.steel, L1, 0.03, 0.035, 0, y, 0);
  const b = box(g, M.steel, L2, 0.03, 0.03, 0, y - 0.03, 0);
  const knuckle = new Mesh(new CylinderGeometry(0.03, 0.03, 0.08, 16), M.red);
  g.add(knuckle);
  const lay = (m, ax, az, bx, bz) => { m.position.x = (ax + bx) / 2; m.position.z = (az + bz) / 2; m.rotation.y = -Math.atan2(bz - az, bx - ax); };
  return (px, pz, qx, qz) => {
    const dx = qx - px, dz = qz - pz, d = Math.min(Math.hypot(dx, dz), L1 + L2 - 1e-3);
    const k = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hgt = Math.sqrt(Math.max(0, L1 * L1 - k * k));
    const ux = dx / d, uz = dz / d, ex = px + ux * k - uz * hgt, ez = pz + uz * k + ux * hgt;
    const ex2 = px + ux * k + uz * hgt, ez2 = pz + uz * k - ux * hgt;
    const [jx, jz] = ez > ez2 ? [ex, ez] : [ex2, ez2];
    lay(a, px, pz, jx, jz); lay(b, jx, jz, qx, qz);
    knuckle.position.set(jx, y - 0.015, jz);
  };
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Each style returns a Group and a pose(t) that takes 0 (closed) to 1 (open). */
const STYLES = {
  single(M) {
    const g = new Group(), w = 1.5;
    piers(g, M, w * 2);
    put(g, panel(M, w), -w);
    const leaf = put(g, panel(M, w + 0.05), -0.05, 0.07);
    operator(g, M, w * 2);
    return { g, pose: (t) => { leaf.position.x = -0.05 - ease(t) * (w - 0.1); } };
  },
  double(M) {
    const g = new Group(), w = 1.08;
    piers(g, M, w * 4);
    put(g, panel(M, w), -w * 2); put(g, panel(M, w), w);
    const a = put(g, panel(M, w), -w, 0.07), b = put(g, panel(M, w), 0, 0.07);
    operator(g, M, w * 4);
    return { g, pose: (t) => { const d = ease(t) * (w - 0.08); a.position.x = -w - d; b.position.x = d; } };
  },
  telescopic(M) {
    const g = new Group(), w = 0.74;
    piers(g, M, w * 6);
    put(g, panel(M, w), -w * 3); put(g, panel(M, w), w * 2);
    const slowL = put(g, panel(M, w), -w * 2, 0.06), fastL = put(g, panel(M, w), -w, 0.12);
    const slowR = put(g, panel(M, w), w, 0.06), fastR = put(g, panel(M, w), 0, 0.12);
    operator(g, M, w * 6);
    return { g, pose: (t) => {
      const d = ease(t) * (w - 0.05);
      slowL.position.x = -w * 2 - d; fastL.position.x = -w - d * 2;
      slowR.position.x = w + d; fastR.position.x = d * 2;
    } };
  },
  swing(M) {
    const g = new Group(), w = 1.15, s = 0.95;
    piers(g, M, w + s * 2);
    put(g, panel(M, s), -w / 2 - s); put(g, panel(M, s), w / 2);
    const hinge = new Group(); hinge.position.set(-w / 2, 0, 0.03); g.add(hinge);
    hinge.add(panel(M, w));
    box(hinge, M.steel, 0.03, 0.9, 0.03, w - 0.12, 1.1, 0.07);
    box(g, M.frame, w + s * 2, 0.2, 0.12, 0, H + 0.1, 0);
    box(g, M.steel, 0.75, 0.13, 0.13, -0.1, H + 0.09, 0.12);
    const arm = makeArm(g, M, 0.42, 0.5, H - 0.02);
    return { g, pose: (t) => {
      const r = ease(t) * 1.45; hinge.rotation.y = -r;
      const q = 0.62; arm(0.12, 0.14, -w / 2 + Math.cos(r) * q, 0.06 + Math.sin(r) * q);
    } };
  },
  existing(M) {
    const g = new Group(), w = 1.1;
    piers(g, M, w + 0.14);
    for (const s of [-1, 1]) box(g, M.white, 0.07, H, 0.28, s * (w / 2 + 0.035), H / 2, 0.02);
    box(g, M.white, w + 0.14, 0.2, 0.28, 0, H + 0.1, 0.02);
    const hinge = new Group(); hinge.position.set(-w / 2, 0, 0.06); g.add(hinge);
    box(hinge, M.timber, w, H - 0.01, 0.05, w / 2, H / 2, 0);
    for (const y of [0.62, 1.66]) box(hinge, M.counter, w - 0.32, y < 1 ? 0.8 : 0.9, 0.012, w / 2, y, 0.027, false);
    box(hinge, M.steel, 0.05, 0.22, 0.03, w - 0.09, 1.05, 0.04); box(hinge, M.steel, 0.14, 0.025, 0.025, w - 0.14, 1.07, 0.075);
    box(g, M.red, 0.8, 0.14, 0.14, -0.05, H + 0.1, 0.17);
    const arm = makeArm(g, M, 0.42, 0.5, H - 0.03);
    box(g, M.steel, 0.16, 0.16, 0.02, w / 2 + 0.42, 1.05, 0.14); box(g, M.red, 0.09, 0.09, 0.02, w / 2 + 0.42, 1.05, 0.156);
    return { g, pose: (t) => {
      const r = ease(t) * 1.4; hinge.rotation.y = -r;
      const q = 0.62; arm(0.12, 0.2, -w / 2 + Math.cos(r) * q, 0.1 + Math.sin(r) * q);
    } };
  },
  revolving(M) {
    const g = new Group(), R = 1.12;
    piers(g, M, R * 2 + 0.1);
    const ring = (y, h, m, r = R + 0.05) => { const c = new Mesh(new CylinderGeometry(r, r, h, 64), m); c.position.y = y; c.castShadow = c.receiveShadow = true; g.add(c); };
    ring(H + 0.11, 0.24, M.frame); ring(0.012, 0.024, M.mat);
    for (const a of [Math.PI / 2, -Math.PI / 2]) {
      const c = new Mesh(new CylinderGeometry(R, R, H, 32, 1, true, a - 0.75, 1.5), M.glass); c.position.y = H / 2; g.add(c);
      for (const e of [-0.75, 0.75]) box(g, M.frame, 0.06, H, 0.06, Math.sin(a + e) * R, H / 2, Math.cos(a + e) * R);
    }
    const rotor = new Group(); g.add(rotor);
    for (let i = 0; i < 4; i++) { const arm = new Group(); arm.rotation.y = (i * Math.PI) / 2; arm.add(panel(M, R - 0.05, H - 0.02)); rotor.add(arm); }
    box(rotor, M.steel, 0.07, H, 0.07, 0, H / 2, 0);
    return { g, spin: true, pose: (t) => { rotor.rotation.y = Math.PI / 4 + t * Math.PI * 1.5; } };
  },
};

function building(M, scene) {
  const g = new Group(); scene.add(g);
  box(g, M.wall, FACE + 0.6, 0.95, 0.3, 0, H + 0.2 + 0.475, -0.02);
  box(g, M.white, 1.62, 0.8, 0.05, 0, H + 0.69, 0.145);
  for (const s of [-1, 1]) box(g, M.wall, 0.3, H + 0.2, 0.3, s * (FACE / 2 + 0.15), (H + 0.2) / 2, -0.02);
  box(g, M.red, FACE + 0.6, 0.06, 0.34, 0, H + 1.18, -0.01);
  box(g, M.paving, FACE + 0.9, 0.12, 1.7, 0, -0.06, 0.95); box(g, M.tile, FACE + 0.4, 0.12, 2.9, 0, -0.06, -1.45);
  box(g, M.mat, 1.9, 0.014, 0.85, 0, 0.007, 0.85, false);
  box(g, M.inner, FACE + 0.6, H + 1.15, 0.08, 0, (H + 1.15) / 2, -2.86); 
  for (const s of [-1, 1]) {
    box(g, M.inner, 0.04, H + 1.1, 2.75, s * (FACE / 2 + 0.22), (H + 1.1) / 2, -1.5);
    box(g, M.wall, 0.06, H + 1.15, 2.86, s * (FACE / 2 + 0.27), (H + 1.15) / 2, -1.44);
  }
  box(g, M.frame, FACE + 0.62, 0.035, 0.05, 0, H + 0.215, 0.14);
  box(g, M.wall, FACE + 0.6, 0.08, 2.9, 0, H + 1.12, -1.45); box(g, M.white, FACE + 0.4, 0.04, 2.7, 0, H + 0.66, -1.45, false);
  box(g, M.counter, 1.5, 1.02, 0.5, -0.75, 0.51, -2.2); box(g, M.white, 1.6, 0.05, 0.6, -0.75, 1.04, -2.2);
  box(g, M.timber, FACE, 0.9, 0.03, 0, 2.0, -2.8, false);
  for (const x of [-1.3, 0, 1.3]) box(g, M.glow, 0.7, 0.02, 0.12, x, H + 0.62, -1.4, false);
  const plant = (x, z, k) => {
    const p = new Mesh(new CylinderGeometry(0.19 * k, 0.15 * k, 0.4 * k, 28), M.white); p.position.set(x, 0.2 * k, z); p.castShadow = true; g.add(p);
    for (let i = 0; i < 15; i++) {          // upright strappy leaves
      const a = i * 2.4, lean = 0.12 + (i % 5) * 0.085, len = (0.95 - (i % 4) * 0.13) * k;
      const blade = new Mesh(new CylinderGeometry(0.006, 0.05 * k, len, 4, 1), M.leaf); blade.scale.z = 0.25;
      const pivot = new Group(); pivot.position.set(x + Math.cos(a) * 0.06 * k, 0.38 * k, z + Math.sin(a) * 0.06 * k);
      pivot.rotation.set(Math.sin(a) * lean, -a, -Math.cos(a) * lean); blade.position.y = len / 2; blade.castShadow = true; pivot.add(blade); g.add(pivot);
    }
  };
  plant(1.5, -2.1, 1.35); plant(-2.3, 0.62, 1.1); plant(2.3, 0.62, 1.1);
  for (const x of [-1.95, 1.95]) {
    const b = new Mesh(new CylinderGeometry(0.055, 0.055, 0.85, 24), M.steel); b.position.set(x, 0.425, 1.5); b.castShadow = true; g.add(b);
  }
  const t = new TextureLoader().load(sign, () => scene.userData.redraw && scene.userData.redraw()); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  const s = new Mesh(new PlaneGeometry(1.14, 0.684), new MeshBasicMaterial({ map: t, transparent: true })); s.position.set(0, H + 0.69, 0.173); g.add(s);
}

export function mount(canvas, opts = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opts.still });
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene(), M = materials();
  const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.62; pm.dispose();
  const cam = new PerspectiveCamera(26, 1, 0.1, 60), target = new Vector3(0.05, 1.5, 0);
  scene.add(new HemisphereLight(0xffffff, 0xb8c4d2, 0.55));
  const sun = new DirectionalLight(0xfff3e2, 2.3); sun.position.set(-4.5, 7, 6.5); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 1, far: 20 }); scene.add(sun);
  for (const x of [-1.2, 1.2]) { const l = new PointLight(0xffc98a, 9, 6, 1.7); l.position.set(x, H + 0.3, -1.4); scene.add(l); }
  const ground = new Mesh(new PlaneGeometry(30, 30), new ShadowMaterial({ opacity: 0.16 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.121; ground.receiveShadow = true; scene.add(ground);
  building(M, scene);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = null, key = '', t = 0, goal = 0, az = opts.az ?? -0.46, azGoal = az, raf = 0, last = 0, visible = true, wait = 0;
  const place = () => {
    const w = canvas.clientWidth || 800, h = canvas.clientHeight || 600, a = w / h;
    const d = Math.max(9.6, (6.3 / a) / (2 * Math.tan((cam.fov * Math.PI) / 360)) + 1.6), el = 0.15;
    cam.aspect = a; cam.position.set(target.x + Math.sin(az) * Math.cos(el) * d, target.y + Math.sin(el) * d, target.z + Math.cos(az) * Math.cos(el) * d);
    cam.lookAt(target); cam.updateProjectionMatrix();
  };
  const draw = () => { place(); if (cur) cur.pose(t); renderer.render(scene, cam); };
  scene.userData.redraw = draw;
  const tick = (now) => {
    raf = 0; const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    if (wait > 0) wait -= dt;
    else if (t !== goal) { const step = dt / (cur && cur.spin ? 5.5 : 1.5); t = goal > t ? Math.min(goal, t + step) : Math.max(goal, t - step); }
    az += (azGoal - az) * Math.min(1, dt * 7); draw();
    if (visible && (t !== goal || Math.abs(azGoal - az) > 0.0015)) kick();
  };
  const kick = () => { if (!raf && visible) { if (!last) last = performance.now(); raf = requestAnimationFrame(tick); } };
  const start = () => { last = performance.now(); kick(); };
  const size = () => { const r = Math.min(devicePixelRatio || 1, opts.still ? 2 : 1.75); renderer.setPixelRatio(r); renderer.setSize(canvas.clientWidth, canvas.clientHeight, false); draw(); };

  const api = {
    show(name, open = true) {
      if (!STYLES[name]) return; if (cur) scene.remove(cur.g);
      cur = STYLES[name](M); key = name; scene.add(cur.g); t = 0; goal = open ? 1 : 0; wait = 0.35;
      if (reduced || opts.still) { t = cur.spin ? 0.12 : goal; goal = t; draw(); } else start();
    },
    toggle(open) { goal = open === undefined ? (goal ? 0 : 1) : open ? 1 : 0; if (reduced) { t = goal; draw(); } else start(); return goal === 1; },
    turn(a) { azGoal = Math.max(-0.95, Math.min(0.95, a)); start(); },
    get angle() { return azGoal; }, get style() { return key; }, set(v) { t = goal = v; draw(); },
  };
  if (!opts.still) {
    let down = null;
    canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, a: azGoal }; canvas.setPointerCapture(e.pointerId); canvas.classList.add('is-turning'); });
    canvas.addEventListener('pointermove', (e) => { if (down) api.turn(down.a - (e.clientX - down.x) * 0.006); });
    const up = () => { down = null; canvas.classList.remove('is-turning'); };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(canvas);
    new ResizeObserver(size).observe(canvas);
  }
  size();
  return api;
}
