import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { BUBBLE_W, PHOTO_W, buildLayouts, buildSkillShapes, emptyLayout } from "./shapes";

/**
 * One set of blocks rearranges itself for every section of the page.
 * The order of STAGES matches the order of the sections marked data-stage.
 */
const STAGES = ["hero", "projects", "experience", "skills", "about", "contact"] as const;

/**
 * turns: 1 spins freely. sway: 1 rocks gently, for shapes that face the viewer.
 * lean: how far the shape leans towards the pointer.
 */
type Pose = {
  x: number; y: number; z: number; s: number;
  tilt: number; spin: number; turns: number; sway: number; lean: number; opacity: number;
};

// Experience, About and Contact are pinned to elements on the page while visible.
const DESKTOP: Pose[] = [
  { x: 3.7, y: 1.05, z: 0, s: 1, tilt: 0.35, spin: 0.12, turns: 1, sway: 0, lean: 1, opacity: 1 },
  { x: 0, y: -3.4, z: -4, s: 1, tilt: 0.05, spin: 0, turns: 0, sway: 0, lean: 1, opacity: 0.1 },
  { x: 0, y: 0, z: 0, s: 1, tilt: 0, spin: 0, turns: 0, sway: 0, lean: 0, opacity: 0.85 },
  { x: 4.1, y: 0, z: 0, s: 0.95, tilt: 0.08, spin: 0, turns: 0, sway: 1, lean: 1, opacity: 1 },
  { x: 4.4, y: 0, z: 0, s: 0.86, tilt: 0, spin: 0, turns: 0, sway: 0, lean: 0.5, opacity: 0.2 },
  { x: 0, y: 0, z: 0, s: 0.5, tilt: 0, spin: 0, turns: 0, sway: 1, lean: 1, opacity: 0.9 },
];
// Small screens have no clear space beside the text, so only the hero shows its shape.
const HIDDEN: Pose = { x: 0, y: 0, z: -5, s: 0.8, tilt: 0, spin: 0, turns: 0, sway: 0, lean: 0, opacity: 0 };
const MOBILE: Pose[] = [
  // y, s and opacity are replaced by heroPose, which fits the space above the name.
  { x: 0, y: 1.35, z: 0, s: 0.56, tilt: 0.35, spin: 0.12, turns: 1, sway: 0, lean: 0, opacity: 1 },
  { x: 0, y: -3.6, z: -4, s: 1, tilt: 0.05, spin: 0, turns: 0, sway: 0, lean: 0, opacity: 0.08 },
  HIDDEN,
  HIDDEN,
  HIDDEN,
  HIDDEN,
];

const CAMERA_Z = 14;
const FOV = 35;
const HERO_RADIUS = 2.75;
const HEADER_HEIGHT = 64;

/** World units per pixel at the depth of the shapes. */
const unitsPerPixel = (height: number) => (2 * CAMERA_Z * Math.tan(((FOV / 2) * Math.PI) / 180)) / height;

type Box = { x: number; y: number; width: number };

/** Layout position on the page, ignoring entrance transforms. */
function pageBox(el: HTMLElement): Box {
  let x = 0;
  let y = 0;
  for (let node: Element | null = el; node instanceof HTMLElement; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2, width: el.offsetWidth };
}

/** Keeps a shape on a page element while it scrolls, and just off screen beyond it. */
function pinnedPose(base: Pose, box: Box, shapeWidth: number, width: number, height: number, fit: number): Pose {
  const unit = unitsPerPixel(height);
  const y = (height / 2 - (box.y - window.scrollY)) * unit;
  return {
    ...base,
    x: ((box.x - width / 2) * unit) / fit,
    y: Math.min(9, Math.max(-9, y)),
    s: ((box.width / shapeWidth) * unit) / fit,
  };
}

/** The line between company and work, in page pixels, with a mark for each company. */
type Timeline = { x: number; top: number; bottom: number; marks: number[] };

function measureTimeline(): Timeline | undefined {
  const jobs = Array.from(document.querySelectorAll<HTMLElement>("#experience article"));
  const work = document.querySelector<HTMLElement>("#experience article > ul");
  if (!jobs.length || !work) return undefined;
  const boxes = jobs.map((job) => ({ y: pageBox(job).y, half: job.offsetHeight / 2 }));
  const column = pageBox(work);
  const last = boxes[boxes.length - 1];
  const marks = boxes.map((b) => b.y - b.half + 28);
  return { x: column.x - column.width / 2, top: marks[0], bottom: last.y + last.half, marks };
}

/** Centres the hero shape between the header and the name, for stacked layouts. */
function heroPose(base: Pose, width: number, height: number): Pose {
  const name = document.querySelector<HTMLElement>("#home h1");
  if (!name) return base;
  const free = name.offsetTop - HEADER_HEIGHT;
  const unit = unitsPerPixel(height);
  const s = Math.min(0.62, (Math.min(free, width) * unit) / 2 / HERO_RADIUS);
  return {
    ...base,
    y: (height / 2 - HEADER_HEIGHT - free / 2) * unit,
    s: Math.max(s, 0.01),
    opacity: free < 90 ? 0 : base.opacity,
  };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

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

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
  camera.position.z = CAMERA_Z;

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
  const skillShapes = buildSkillShapes(n);
  // The skills layout is rewritten while it changes from one group's shape to the next.
  const skillStart = emptyLayout(n);
  let activeSkill = 0;
  let skillProgress = 1;
  const copyLayout = (to: typeof skillStart, source: typeof skillStart) => {
    to.pos.set(source.pos);
    to.quat.set(source.quat);
    to.scale.set(source.scale);
  };
  copyLayout(layouts.skills, skillShapes[0]);

  // Section positions, refreshed whenever the page changes height.
  let tops: number[] = [];
  let lights: boolean[] = [];
  let stage = 0;
  let width = 0;
  let height = 0;
  let poses = DESKTOP;
  let photo: Box | undefined;
  let bubble: Box | undefined;
  let timeline: Timeline | undefined;
  let fit = 1;

  const targetStage = () => {
    const middle = window.scrollY + window.innerHeight / 2;
    const span = window.innerHeight * 0.8;
    // On tall screens the page can end before the last section is centred.
    const latest = document.documentElement.scrollHeight - window.innerHeight / 2 - span / 2;
    let v = 0;
    for (let i = 1; i < tops.length; i++) v += clamp01((middle - Math.min(tops[i], latest)) / span + 0.5);
    return Math.min(v, STAGES.length - 1);
  };

  const measure = () => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
    tops = sections.map((el) => el.getBoundingClientRect().top + window.scrollY);
    lights = sections.map((el) => el.dataset.stage === "light");
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w !== width || h !== height) {
      width = w;
      height = h;
      // Narrower windows pull the shapes inwards and shrink them to match.
      fit = w >= 1024 ? Math.min(1, w / h / 1.6) : 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    poses = w < 1024 ? [heroPose(MOBILE[0], w, h), ...MOBILE.slice(1)] : DESKTOP;
    const box = (selector: string) => {
      const el = w < 1024 ? null : document.querySelector<HTMLElement>(selector);
      return el ? pageBox(el) : undefined;
    };
    photo = box("[data-halo]");
    bubble = box("[data-bubble]");
    timeline = w < 1024 ? undefined : measureTimeline();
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

  // Draws each visible section's slice in its own theme, so the blocks change
  // colour exactly at the section edge.
  const render = () => {
    renderer.setScissorTest(true);
    for (let i = 0; i < tops.length; i++) {
      const top = i === 0 ? 0 : Math.max(0, tops[i] - window.scrollY);
      const bottom = i === tops.length - 1 ? height : Math.min(height, tops[i + 1] - window.scrollY);
      if (bottom <= top) continue;
      const light = lights[i];
      fog.color.copy(light ? white : black);
      material.color.copy(light ? onLight : onDark);
      material.envMapIntensity = light ? 0.9 : 0.55;
      renderer.setScissor(0, height - bottom, width, bottom - top);
      renderer.render(scene, camera);
    }
  };

  const read = (l: number, i: number, t: number, p: THREE.Vector3, q: THREE.Quaternion, s: THREE.Vector3) => {
    const kind = STAGES[l];
    const layout = layouts[kind];
    p.fromArray(layout.pos, i * 3);
    q.fromArray(layout.quat, i * 4);
    s.fromArray(layout.scale, i * 3);
    if (kind === "hero") {
      const wave = 1 + 0.55 * Math.sin(p.x * 1.7 + t * 0.9) * Math.cos(p.y * 1.9 - t * 0.6);
      s.y *= wave;
      p.multiplyScalar(1 + (s.y * 0.5) / 1.75);
    } else if (kind === "about") {
      s.y *= 1 + 0.3 * Math.sin(p.x * 1.3 + p.y * 0.9 + t * 0.7);
    } else if (kind === "projects") {
      const h = Math.sin(p.x * 0.55 + t * 0.7) + Math.cos(p.z * 0.6 - t * 0.5);
      p.y += h * 0.32;
    }
  };

  /** Short ticks down the page. Those already read are long, those ahead are short. */
  const placeTimeline = () => {
    if (!timeline) return;
    const { x, top, bottom, marks } = timeline;
    const { pos, quat, scale } = layouts.experience;
    const unit = unitsPerPixel(height);
    const perMark = Math.floor(n / 8);
    const ticks = n - perMark * marks.length;
    const reading = window.scrollY + height * 0.55;
    for (let i = 0; i < n; i++) {
      let px = x;
      let py: number;
      let pz = 0;
      let w: number;
      let h: number;
      if (i < ticks) {
        py = top + (i / ticks) * (bottom - top);
        const done = smooth(clamp01((reading - py) / 90 + 0.5));
        const near = Math.exp(-(((py - reading) / 45) ** 2));
        // Skipping two in three keeps the line light.
        const on = i % 3 === 0 ? 1 : 0;
        w = (5 + done * 9 + near * 12) * on;
        h = (1.5 + done) * on;
        if (marks.some((m) => Math.abs(py - m) < 20)) w = h = 0;
      } else {
        const k = (i - ticks) % perMark;
        const mark = marks[Math.floor((i - ticks) / perMark)];
        const y = 1 - (2 * (k + 0.5)) / perMark;
        const r = Math.sqrt(1 - y * y) * 11;
        px += Math.cos(k * 2.4) * r;
        py = mark + y * 11;
        pz = Math.sin(k * 2.4) * r * unit;
        w = h = 1.5 + 2.5 * smooth(clamp01((reading - mark) / 90 + 0.5));
      }
      pos[i * 3] = (px - width / 2) * unit;
      pos[i * 3 + 1] = (height / 2 - (py - window.scrollY)) * unit;
      pos[i * 3 + 2] = pz;
      quat[i * 4 + 3] = 1;
      scale[i * 3] = w * unit;
      scale[i * 3 + 1] = h * unit;
      scale[i * 3 + 2] = h * unit;
    }
  };

  const changeSkillShape = (dt: number) => {
    if (skillProgress >= 1) return;
    skillProgress = reducedMotion ? 1 : Math.min(1, skillProgress + dt / 0.9);
    const target = skillShapes[activeSkill];
    const now = layouts.skills;
    for (let i = 0; i < n; i++) {
      const w = smooth(clamp01(skillProgress * 1.5 - (((i * 7919) % n) / n) * 0.5));
      pa.fromArray(skillStart.pos, i * 3).lerp(pb.fromArray(target.pos, i * 3), w).toArray(now.pos, i * 3);
      qa.fromArray(skillStart.quat, i * 4).slerp(qb.fromArray(target.quat, i * 4), w).toArray(now.quat, i * 4);
      sa.fromArray(skillStart.scale, i * 3).lerp(sb.fromArray(target.scale, i * 3), w).toArray(now.scale, i * 3);
    }
  };

  const draw = (t: number, dt: number) => {
    const ease = reducedMotion ? 1 : 1 - Math.exp(-dt * 5);
    stage += (targetStage() - stage) * ease;
    const from = Math.min(Math.floor(stage), STAGES.length - 1);
    const to = Math.min(from + 1, STAGES.length - 1);
    const f = stage - from;

    const pose = (i: number): Pose => {
      const base = poses[i];
      const pin = (box: Box, shapeWidth: number) => pinnedPose(base, box, shapeWidth, width, height, fit);
      if (STAGES[i] === "about" && photo) return pin(photo, PHOTO_W);
      if (STAGES[i] === "contact" && bubble) return pin(bubble, BUBBLE_W);
      // The timeline is already placed in screen units.
      if (STAGES[i] === "experience" && timeline) return { ...base, s: 1 / fit };
      return base;
    };
    const a = pose(from);
    const b = pose(to);
    const m = smooth(f);
    const mix = (k: keyof Pose) => a[k] + (b[k] - a[k]) * m;
    pointer.sx += (pointer.x - pointer.sx) * ease * 0.6;
    pointer.sy += (pointer.y - pointer.sy) * ease * 0.6;
    turn += mix("spin") * dt;
    const wrapped = Math.atan2(Math.sin(turn), Math.cos(turn));
    const sway = Math.sin(t * 0.35) * 0.22;
    group.position.set(mix("x") * fit, mix("y"), mix("z"));
    group.scale.setScalar(mix("s") * fit);
    group.rotation.set(
      mix("tilt") + pointer.sy * 0.12 * mix("lean"),
      wrapped * mix("turns") + sway * mix("sway") + pointer.sx * 0.18 * mix("lean"),
      0,
    );
    // Blocks pass behind text on their way to the next shape, so they dim until they land.
    const opacity = mix("opacity") * (1 - 0.8 * Math.sin(Math.PI * f));
    canvas.style.opacity = String(opacity);
    changeSkillShape(dt);
    if (opacity < 0.01) return;
    if (STAGES[from] === "experience" || STAGES[to] === "experience") placeTimeline();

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
    render();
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

  // The name moves when the web font arrives, without changing the page height.
  let disposed = false;
  document.fonts.ready.then(() => {
    if (disposed) return;
    measure();
    if (reducedMotion) drawOnce();
  });

  if (reducedMotion) {
    window.addEventListener("scroll", drawOnce, { passive: true });
    drawOnce();
  } else {
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(loop);
  }

  return {
    setSkill(index) {
      if (index === activeSkill || !skillShapes[index]) return;
      copyLayout(skillStart, layouts.skills);
      activeSkill = index;
      skillProgress = 0;
      if (reducedMotion) drawOnce();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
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
