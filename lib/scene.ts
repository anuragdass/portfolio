import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * One set of blocks rearranges itself for every section of the page.
 * The order of STAGES matches the order of the sections marked data-stage.
 */
const STAGES = ["hero", "about", "skills", "experience", "projects", "contact"] as const;
const GROUPS = 6;
const TUNNEL_LENGTH = 60;
const CLUSTER_RING = 1.7;

type Layout = { pos: Float32Array; quat: Float32Array; scale: Float32Array };
type Pose = { x: number; y: number; z: number; s: number; tilt: number; spin: number; opacity: number };

const DESKTOP: Pose[] = [
  { x: 3.7, y: 1.05, z: 0, s: 1, tilt: 0.35, spin: 0.12, opacity: 1 },
  { x: 4.4, y: 0, z: -2, s: 0.86, tilt: 0.1, spin: 0.1, opacity: 1 },
  { x: 3.75, y: 0, z: 0, s: 0.95, tilt: 0.3, spin: 0.14, opacity: 1 },
  { x: 0, y: 0, z: 0, s: 1, tilt: 0, spin: 0, opacity: 0.6 },
  { x: 0, y: -3.4, z: -4, s: 1, tilt: 0.12, spin: 0, opacity: 0.7 },
  { x: -2.4, y: -1, z: -2, s: 1, tilt: 0.5, spin: 0.08, opacity: 0.8 },
];
const MOBILE: Pose[] = [
  { x: 0, y: 1.35, z: 0, s: 0.56, tilt: 0.35, spin: 0.12, opacity: 1 },
  { x: 0, y: 0, z: -7, s: 0.9, tilt: 0.1, spin: 0.1, opacity: 0 },
  { x: 0.4, y: 0, z: -5, s: 0.8, tilt: 0.3, spin: 0.14, opacity: 0.16 },
  { x: 0, y: 0, z: 0, s: 0.7, tilt: 0, spin: 0, opacity: 0.2 },
  { x: 0, y: -3.6, z: -4, s: 1, tilt: 0.12, spin: 0, opacity: 0.4 },
  { x: 0, y: 1, z: -5, s: 0.8, tilt: 0.5, spin: 0.08, opacity: 0.2 },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function buildLayouts(n: number): Layout[] {
  const up = new THREE.Vector3(0, 1, 0);
  const p = new THREE.Vector3();
  const d = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const rand = seeded(42);

  const make = (place: (i: number, scale: THREE.Vector3) => void): Layout => {
    const out = {
      pos: new Float32Array(n * 3),
      quat: new Float32Array(n * 4),
      scale: new Float32Array(n * 3),
    };
    const s = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      q.identity();
      place(i, s);
      p.toArray(out.pos, i * 3);
      q.toArray(out.quat, i * 4);
      s.toArray(out.scale, i * 3);
    }
    return out;
  };

  const golden = Math.PI * (3 - Math.sqrt(5));

  const hero = make((i, s) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    d.set(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r);
    const len = 0.5 + 0.35 * Math.sin(d.x * 3.1 + 1) * Math.cos(d.y * 2.7) + rand() * 0.25;
    p.copy(d).multiplyScalar(1.75);
    q.setFromUnitVectors(up, d);
    s.set(0.085, len, 0.085);
  });

  const perRing = Math.ceil(n / 18);
  const about = make((i, s) => {
    const ring = Math.floor(i / perRing);
    const a = ((i % perRing) / perRing) * Math.PI * 2 + ring * 0.09;
    p.set(Math.cos(a) * 2.9, (ring - 8.5) * 0.46, Math.sin(a) * 2.9);
    q.setFromEuler(e.set(0, -a, 0));
    s.set(0.75 + 0.5 * Math.sin(a * 3 + ring * 0.5), 0.05, 0.2);
  });

  const perGroup = Math.ceil(n / GROUPS);
  const side = Math.ceil(Math.cbrt(perGroup));
  const skills = make((i, s) => {
    const g = i % GROUPS;
    const k = Math.floor(i / GROUPS);
    const a = (g / GROUPS) * Math.PI * 2;
    const c = (v: number) => (v - (side - 1) / 2) * 0.21;
    p.set(
      Math.cos(a) * CLUSTER_RING + c(k % side),
      Math.sin(a) * CLUSTER_RING + c(Math.floor(k / side) % side),
      c(Math.floor(k / (side * side))),
    );
    s.setScalar(0.13);
  });

  const experience = make((i, s) => {
    const a = golden * i;
    const r = 5.4 + rand() * 1.8;
    p.set(Math.cos(a) * r, Math.sin(a) * r, -(i / n) * TUNNEL_LENGTH);
    q.setFromEuler(e.set(0, 0, a));
    s.set(0.12, 0.12, 1.2 + rand() * 2.6);
  });

  const cols = Math.ceil(Math.sqrt(n * 1.8));
  const rows = Math.ceil(n / cols);
  const projects = make((i, s) => {
    p.set(((i % cols) - (cols - 1) / 2) * 0.52, 0, (Math.floor(i / cols) - rows / 2) * 0.6);
    s.set(0.4, 0.4, 0.4);
  });

  const contact = make((i, s) => {
    const a = (i / n) * Math.PI * 2;
    const b = golden * i;
    const r = 2.9 + Math.cos(b) * 0.55;
    p.set(Math.cos(a) * r, Math.sin(a) * r, Math.sin(b) * 0.55);
    d.set(Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b));
    q.setFromUnitVectors(up, d);
    s.set(0.06, 0.5, 0.06);
  });

  return [hero, about, skills, experience, projects, contact];
}

export type SceneHandle = { setSkill: (index: number) => void; dispose: () => void };

export function createScene(canvas: HTMLCanvasElement, reducedMotion: boolean): SceneHandle {
  const small = window.innerWidth < 1024;
  const n = small ? 432 : 864;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const black = new THREE.Color("#050505");
  const white = new THREE.Color("#f4f4f4");
  const fog = new THREE.Fog(black.clone(), 13, 34);
  scene.fog = fog;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  room.dispose();
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xffffff, 3.2);
  key.position.set(-5, 6, 5);
  const rim = new THREE.DirectionalLight(0xffffff, 2.4);
  rim.position.set(6, -2, -5);
  scene.add(key, rim);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 80);
  camera.position.z = 14;

  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({ roughness: 0.32, metalness: 0.55 });
  const onDark = new THREE.Color("#5e5e5e");
  const onLight = new THREE.Color("#0b0b0b");
  const mesh = new THREE.InstancedMesh(geometry, material, n);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  const group = new THREE.Group();
  group.add(mesh);
  scene.add(group);

  const layouts = buildLayouts(n);
  const heroLayout = layouts[0];
  const boost = new Float32Array(GROUPS).fill(0);
  let activeSkill = 0;

  // Section positions, refreshed whenever the page changes height.
  let tops: number[] = [];
  let lightness = document.documentElement.dataset.theme === "light" ? 1 : 0;
  let stage = 0;
  let width = 0;
  let height = 0;
  let poses = DESKTOP;
  let fit = 1;

  const targetStage = () => {
    const middle = window.scrollY + window.innerHeight / 2;
    const span = window.innerHeight * 0.8;
    let v = 0;
    for (let i = 1; i < tops.length; i++) v += clamp01((middle - tops[i]) / span + 0.5);
    return Math.min(v, STAGES.length - 1);
  };

  const measure = () => {
    tops = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]")).map(
      (el) => el.getBoundingClientRect().top + window.scrollY,
    );
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w !== width || h !== height) {
      width = w;
      height = h;
      poses = w < 1024 ? MOBILE : DESKTOP;
      // Narrower windows pull the shapes inwards and shrink them to match.
      fit = poses === DESKTOP ? Math.min(1, w / h / 1.6) : 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
  };
  measure();
  stage = targetStage();

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const matrix = new THREE.Matrix4();
  const pa = new THREE.Vector3();
  const pb = new THREE.Vector3();
  const qa = new THREE.Quaternion();
  const qb = new THREE.Quaternion();
  const sa = new THREE.Vector3();
  const sb = new THREE.Vector3();
  let turn = 0;

  const read = (l: number, i: number, t: number, p: THREE.Vector3, q: THREE.Quaternion, s: THREE.Vector3) => {
    p.fromArray(layouts[l].pos, i * 3);
    q.fromArray(layouts[l].quat, i * 4);
    s.fromArray(layouts[l].scale, i * 3);
    if (l === 0) {
      const wave =
        1 + 0.55 * Math.sin(heroLayout.pos[i * 3] * 1.7 + t * 0.9) * Math.cos(heroLayout.pos[i * 3 + 1] * 1.9 - t * 0.6);
      s.y *= wave;
      p.multiplyScalar(1 + (s.y * 0.5) / 1.75);
    } else if (l === 2) {
      const g = i % GROUPS;
      const a = (g / GROUPS) * Math.PI * 2;
      const cx = Math.cos(a) * CLUSTER_RING;
      const cy = Math.sin(a) * CLUSTER_RING;
      const k = 0.7 + boost[g] * 0.7;
      p.set(cx + (p.x - cx) * k, cy + (p.y - cy) * k, p.z * k + boost[g] * 0.6);
      s.multiplyScalar(0.7 + boost[g] * 0.55);
    } else if (l === 3) {
      const travel = window.scrollY * 0.006 + t * 0.4;
      p.z = ((((p.z + travel) % TUNNEL_LENGTH) + TUNNEL_LENGTH) % TUNNEL_LENGTH) - TUNNEL_LENGTH + 12;
    } else if (l === 4) {
      const h = Math.sin(p.x * 0.55 + t * 0.7) + Math.cos(p.z * 0.6 - t * 0.5);
      p.y += h * 0.32;
    }
  };

  const draw = (t: number, dt: number) => {
    const ease = reducedMotion ? 1 : 1 - Math.exp(-dt * 5);
    stage += (targetStage() - stage) * ease;
    const from = Math.min(Math.floor(stage), STAGES.length - 1);
    const to = Math.min(from + 1, STAGES.length - 1);
    const f = stage - from;

    const light = document.documentElement.dataset.theme === "light" ? 1 : 0;
    lightness += (light - lightness) * (reducedMotion ? 1 : 1 - Math.exp(-dt * 7));
    fog.color.lerpColors(black, white, lightness);
    material.color.lerpColors(onDark, onLight, lightness);
    material.envMapIntensity = 0.55 + lightness * 0.35;

    for (let g = 0; g < GROUPS; g++) boost[g] += ((g === activeSkill ? 1 : 0) - boost[g]) * ease;

    const a = poses[from];
    const b = poses[to];
    const m = smooth(f);
    const mix = (k: keyof Pose) => a[k] + (b[k] - a[k]) * m;
    pointer.sx += (pointer.x - pointer.sx) * ease * 0.6;
    pointer.sy += (pointer.y - pointer.sy) * ease * 0.6;
    turn += mix("spin") * dt;
    // Flat formations (skills, tunnel, floor, ring) sway instead of spinning.
    const spinWeight = clamp01(1 - Math.abs(stage - 0.5) * 2 + 1);
    const wrapped = Math.atan2(Math.sin(turn), Math.cos(turn));
    const sway = Math.sin(t * 0.35) * 0.22 * (stage > 2.6 && stage < 4.5 ? 0 : 1);
    group.position.set(mix("x") * fit, mix("y"), mix("z"));
    group.scale.setScalar(mix("s") * fit);
    group.rotation.set(
      mix("tilt") * (spinWeight > 0 ? 1 : 0.4) + pointer.sy * 0.12,
      wrapped * spinWeight + sway * (1 - spinWeight) + pointer.sx * 0.18,
      0,
    );
    canvas.style.opacity = String(mix("opacity"));

    for (let i = 0; i < n; i++) {
      read(from, i, t, pa, qa, sa);
      if (f > 0.001) {
        // Blocks leave one after another, so the change reads as a flow.
        const w = smooth(clamp01(f * 1.5 - (((i * 7919) % n) / n) * 0.5));
        read(to, i, t, pb, qb, sb);
        pa.lerp(pb, w);
        qa.slerp(qb, w);
        sa.lerp(sb, w);
      }
      mesh.setMatrixAt(i, matrix.compose(pa, qa, sa));
    }
    mesh.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  };

  let frame = 0;
  let last = 0;
  let clock = 0;
  const loop = (now: number) => {
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    clock += dt;
    draw(clock, dt);
    frame = requestAnimationFrame(loop);
  };
  const drawOnce = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => draw(0, 0));
  };

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onVisibility = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (!document.hidden) frame = requestAnimationFrame(loop);
  };
  const observer = new ResizeObserver(() => {
    measure();
    if (reducedMotion) drawOnce();
  });
  observer.observe(document.body);
  observer.observe(canvas);

  const themeObserver = new MutationObserver(drawOnce);
  if (reducedMotion) {
    window.addEventListener("scroll", drawOnce, { passive: true });
    themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    drawOnce();
  } else {
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(loop);
  }

  return {
    setSkill(index) {
      activeSkill = index;
      if (reducedMotion) drawOnce();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("scroll", drawOnce);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      mesh.dispose();
      geometry.dispose();
      material.dispose();
      env.dispose();
      renderer.dispose();
    },
  };
}
