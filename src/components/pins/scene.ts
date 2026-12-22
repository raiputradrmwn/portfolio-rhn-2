// Pin art: a board of loose pins that takes the shape of a picture. The pointer lifts the pins, a click changes the picture.
// The page stays black and white; colour only lives in raised pins.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Icon = { d: string; from: string; to: string }; // a 24 x 24 line icon, coloured top to bottom
export type Pins = { show: (i: number) => void; setDark: (d: boolean) => void; dispose: () => void };
type Opts = { dark: boolean; still: boolean; font: string; icons: Icon[]; onPick: (i: number) => void };

const COLS = 74, ROWS = 60, GAP = 0.07, N = COLS * ROWS, W = COLS * GAP, H = ROWS * GAP, LIFT = 0.42;

/** Pictures as pin heights, 0 to 1: "rd." in the site's own font, then the icons. */
function pictures(font: string, icons: Icon[]) {
  const k = 8, c = document.createElement("canvas"); c.width = COLS * k; c.height = ROWS * k;
  const q = c.getContext("2d", { willReadFrequently: true })!;
  const read = (draw: () => void) => {
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.width, c.height); q.fillStyle = "#fff"; draw();
    const d = q.getImageData(0, 0, c.width, c.height).data, out = new Float32Array(N);
    for (let r = 0; r < ROWS; r++) for (let x = 0; x < COLS; x++) { let a = 0; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) a += d[((r * k + j) * c.width + x * k + i) * 4 + 3]; out[r * COLS + x] = Math.min(1, (a / (k * k * 255)) * 1.15); }
    return out;
  };
  const name = read(() => { q.font = `700 ${45 * k}px ${font}`; q.textAlign = "center"; const m = q.measureText("rd."); q.fillText("rd.", c.width / 2, c.height / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); });
  return [name, ...icons.map((ic) => read(() => { const s = (54 * k) / 24; q.translate(c.width / 2 - 12 * s, c.height / 2 - 12 * s); q.scale(s, s); q.strokeStyle = "#fff"; q.lineWidth = 2.1; q.lineCap = q.lineJoin = "round"; q.stroke(new Path2D(ic.d)); }))];
}

export function createPins(canvas: HTMLCanvasElement, box: HTMLElement, o: Opts): Pins {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 1, 40);
  const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(new RoomEnvironment(), 0.04); scene.environment = env.texture; pm.dispose();
  const key = new THREE.DirectionalLight("#ffffff", 2.6); key.position.set(-4.5, 5, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.normalBias = 0.02; key.shadow.radius = 4;
  Object.assign(key.shadow.camera, { left: -3.8, right: 3.8, top: 3.4, bottom: -3.4, near: 1, far: 16 }); scene.add(key);

  const boardMat = new THREE.MeshStandardMaterial({ roughness: 0.55 }), frameMat = new THREE.MeshStandardMaterial({ roughness: 0.32, metalness: 0.2 });
  const back = new THREE.Mesh(new RoundedBoxGeometry(W + 0.34, H + 0.34, 0.16, 6, 0.08), boardMat); back.position.z = -0.08; back.receiveShadow = true; scene.add(back);
  const outer = new THREE.Shape(), ring = (s: THREE.Path, w: number, h: number, r: number) => { const x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2, false); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false); };
  ring(outer, W + 0.36, H + 0.36, 0.2); const inner = new THREE.Path(); ring(inner, W + 0.1, H + 0.1, 0.1); outer.holes.push(inner);
  const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(outer, { depth: 0.2, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 4, curveSegments: 24 }), frameMat); frame.position.z = -0.12; frame.castShadow = frame.receiveShadow = true; scene.add(frame);

  // one pin: a shaft with a rounded head, its tip at z = 0
  const R = 0.0305, pts = [new THREE.Vector2(R, -0.75), ...Array.from({ length: 4 }, (_, i) => new THREE.Vector2(Math.max(0.0001, R * Math.cos((i / 3) * (Math.PI / 2))), -R + R * Math.sin((i / 3) * (Math.PI / 2))))];
  const pins = new THREE.InstancedMesh(new THREE.LatheGeometry(pts, 7).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.05 }), N);
  pins.castShadow = pins.receiveShadow = true; pins.frustumCulled = false; scene.add(pins);
  const px = new Float32Array(N), py = new Float32Array(N), z = new Float32Array(N), vel = new Float32Array(N), wait = new Float32Array(N);
  for (let i = 0; i < N; i++) { px[i] = ((i % COLS) - COLS / 2 + 0.5) * GAP; py[i] = (ROWS / 2 - 0.5 - Math.floor(i / COLS)) * GAP; }

  const art = pictures(o.font, o.icons), low = new THREE.Color(), high = new THREE.Color();
  { const m = new THREE.Matrix4(); for (let i = 0; i < N; i++) pins.setMatrixAt(i, m.makeTranslation(px[i], py[i], 0)); }
  // what colour each pin takes when it rises: the icon's own, or for "rd." black or white letters on a field that carries every icon's colour
  const tint = art.map((a, k) => { const out = new Float32Array(N * 3), c = new THREE.Color(), e = new THREE.Color(); for (let i = 0; i < N; i++) { if (k) c.set(o.icons[k - 1].from).lerp(e.set(o.icons[k - 1].to), Math.floor(i / COLS) / ROWS); else { const f = ((i % COLS) / COLS) * (o.icons.length - 1), n = Math.floor(f); c.set(o.icons[n].from).lerp(e.set(o.icons[Math.min(n + 1, o.icons.length - 1)].from), f - n); } c.toArray(out, i * 3); } return out; });
  const ink = new Float32Array(N * 3);
  let pic = 0, was = 0, frameId = 0, last = 0, dead = false, visible = true, w = 0, h = 0, inside = false, clock = 0, wasPic: Float32Array = new Float32Array(N);
  const want = { yaw: -0.36, pitch: 0.16 }, now = { ...want }, hand = new THREE.Vector2(9, 9);
  const wake = () => { if (!frameId && !dead) { frameId = requestAnimationFrame(tick); } };
  const change = (to: number, x: number, y: number) => { wasPic = art[pic]; was = pic; pic = to; clock = 0; for (let i = 0; i < N; i++) wait[i] = Math.hypot(px[i] - x, py[i] - y) / 7; wake(); };

  const rgb = new Float32Array(N * 3); pins.instanceColor = new THREE.InstancedBufferAttribute(rgb, 3);
  function paint(i: number, dt: number) {
    const k = clock > wait[i] || o.still ? pic : was, src = tint[k], mono = k === 0 ? art[0][i] : 0, up = Math.min(1, Math.max(0, z[i] / (LIFT * 0.8))), e = o.still ? 1 : 1 - Math.exp(-dt * 16);
    for (let c = 0; c < 3; c++) { const j = i * 3 + c, hi = src[j] + ((c === 0 ? high.r : c === 1 ? high.g : high.b) - src[j]) * mono, lo = c === 0 ? low.r : c === 1 ? low.g : low.b; ink[j] += (hi - ink[j]) * e; rgb[j] = lo + (ink[j] - lo) * up; }
  }
  function tick(t: number) {
    frameId = 0; if (dead || !visible) return;
    const dt = Math.min(0.033, Math.max(0.001, (t - last) / 1000)); last = t; clock += dt; let busy = clock < 1.3;
    for (const k of ["yaw", "pitch"] as const) { const g = want[k] - now[k]; if (Math.abs(g) < 0.0005 || o.still) now[k] = want[k]; else { now[k] += g * (1 - Math.exp(-dt * 9)); busy = true; } }
    const a = art[pic];
    for (let i = 0; i < N; i++) {
      const s = clock - wait[i]; let g = (s > 0 || o.still ? a[i] : wasPic[i]) * LIFT;
      if (s > 0 && s < 0.28 && !o.still) g += Math.sin((s / 0.28) * Math.PI) * 0.16; // the ring that runs out from the click
      if (inside) { const dx = px[i] - hand.x, dy = py[i] - hand.y, d = dx * dx + dy * dy; if (d < 1) g += 0.34 * Math.exp(-d * 6); }
      if (o.still) { z[i] = g; continue; }
      vel[i] += ((g - z[i]) * 190 - vel[i] * 19) * dt; z[i] += vel[i] * dt; if (!busy && (Math.abs(vel[i]) > 0.002 || Math.abs(g - z[i]) > 0.0008)) busy = true;
    }
    for (let i = 0; i < N; i++) { pins.instanceMatrix.array[i * 16 + 14] = 0.07 + z[i]; paint(i, dt); }
    pins.instanceMatrix.needsUpdate = true; pins.instanceColor!.needsUpdate = true;
    const aspect = w / h, dist = Math.max(H / 2 + 0.42, (W / 2 + 0.22) / aspect) / Math.tan((cam.fov * Math.PI) / 360) + 0.6;
    cam.position.set(Math.sin(now.yaw) * Math.cos(now.pitch) * dist, Math.sin(now.pitch) * dist, Math.cos(now.yaw) * Math.cos(now.pitch) * dist); cam.lookAt(0, 0, 0.1);
    renderer.render(scene, cam); if (busy) wake();
  }
  const setDark = (d: boolean) => {
    low.set(d ? "#2b2b2c" : "#d6d6d6"); high.set(d ? "#f5f5f5" : "#0f0f0f"); boardMat.color.set(d ? "#0c0c0c" : "#8d8d8d"); frameMat.color.set(d ? "#1c1c1c" : "#f4f4f4");
    scene.environmentIntensity = d ? 0.45 : 0.75; key.intensity = d ? 2.5 : 2.2; wake();
  };
  const size = () => { w = box.clientWidth; h = box.clientHeight; if (!w || !h) return; renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); wake(); };
  const ro = new ResizeObserver(size); ro.observe(box);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); wake(); } }); io.observe(box);

  const ray = new THREE.Raycaster(), m = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.2), at = new THREE.Vector3();
  const touch = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); m.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2); ray.setFromCamera(m, cam); const p = ray.ray.intersectPlane(plane, at); inside = !!p && Math.abs(at.x) < W / 2 + 0.2 && Math.abs(at.y) < H / 2 + 0.2; if (inside) hand.set(at.x, at.y); wake(); };
  let drag: { x: number; y: number; yaw: number; pitch: number; moved: boolean } | null = null;
  const on: [string, (e: PointerEvent) => void][] = [
    ["pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, yaw: want.yaw, pitch: want.pitch, moved: false }; touch(e); }],
    ["pointermove", (e) => { touch(e); if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 6) { drag.moved = true; canvas.setPointerCapture(e.pointerId); } if (drag.moved) { want.yaw = THREE.MathUtils.clamp(drag.yaw - dx * 0.005, -1.15, 1.15); if (e.pointerType === "mouse") want.pitch = THREE.MathUtils.clamp(drag.pitch + dy * 0.004, -0.6, 0.9); } }],
    ["pointerup", (e) => { if (drag && !drag.moved && inside) { change((pic + 1) % art.length, hand.x, hand.y); o.onPick(pic); } drag = null; if (e.pointerType !== "mouse") inside = false; wake(); }],
    ["pointercancel", () => { drag = null; inside = false; wake(); }], ["pointerleave", () => { inside = false; wake(); }],
  ];
  on.forEach(([n, f]) => canvas.addEventListener(n, f as EventListener));
  setDark(o.dark); wasPic = new Float32Array(N); for (let i = 0; i < N; i++) wait[i] = 0.15 + Math.hypot(px[i] + W / 2, py[i]) / 7; size();

  return {
    show: (i) => { if (i !== pic) change(i, 0, -H / 2); }, setDark,
    dispose() { dead = true; cancelAnimationFrame(frameId); ro.disconnect(); io.disconnect(); on.forEach(([n, f]) => canvas.removeEventListener(n, f as EventListener)); scene.traverse((k) => { const q = k as THREE.Mesh; q.geometry?.dispose(); (q.material as THREE.Material)?.dispose(); }); pins.dispose(); env.dispose(); renderer.dispose(); },
  };
}
