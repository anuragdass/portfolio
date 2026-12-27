import * as THREE from "three";

/** Block arrangements for the 3D scene, one per page section and one per skill group. */
export type Layout = { pos: Float32Array; quat: Float32Array; scale: Float32Array };

/** The halo is drawn around a photo of this size; the scene scales it to the real one. */
export const PHOTO_W = 4;
const PHOTO_H = 5;
export const BUBBLE_W = 5;

const HALO_RINGS = 4;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const UP = new THREE.Vector3(0, 1, 0);

type Block = { p: THREE.Vector3; q: THREE.Quaternion; s: THREE.Vector3 };
type Cell = [x: number, y: number, z: number];

export function emptyLayout(n: number): Layout {
  return {
    pos: new Float32Array(n * 3),
    quat: new Float32Array(n * 4),
    scale: new Float32Array(n * 3),
  };
}

function make(n: number, place: (i: number, block: Block) => void): Layout {
  const out = emptyLayout(n);
  const block = { p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3() };
  for (let i = 0; i < n; i++) {
    block.q.identity();
    place(i, block);
    block.p.toArray(out.pos, i * 3);
    block.q.toArray(out.quat, i * 4);
    block.s.toArray(out.scale, i * 3);
  }
  return out;
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Point i of count, spread evenly over a unit sphere. */
function onSphere(i: number, count: number, out: THREE.Vector3) {
  const y = 1 - (2 * (i + 0.5)) / count;
  const r = Math.sqrt(1 - y * y);
  return out.set(Math.cos(GOLDEN * i) * r, y, Math.sin(GOLDEN * i) * r);
}

/** Two layers of cubes filling a flat outline, as fine as n blocks allow without gaps. */
function fromOutline(n: number, extent: number, inside: (x: number, y: number, size: number) => boolean) {
  let size = 0.12;
  let cells: Cell[] = [];
  do {
    size *= 1.03;
    cells = [];
    const reach = Math.ceil(extent / size);
    for (const z of [size / 2, -size / 2]) {
      for (let row = -reach; row <= reach; row++) {
        for (let col = -reach; col <= reach; col++) {
          if (inside(col * size, row * size, size)) cells.push([col * size, row * size, z]);
        }
      }
    }
  } while (cells.length > n);
  return make(n, (i, { p, s }) => {
    p.set(...cells[i % cells.length]);
    s.setScalar(size * 0.8);
  });
}

/** Distance from a point to the segment a–b. */
function toSegment(x: number, y: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}

/** Tips a finished shape so its top is visible. */
function turned(layout: Layout, n: number, x: number, y: number): Layout {
  const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, 0));
  const p = new THREE.Vector3();
  const q = new THREE.Quaternion();
  for (let i = 0; i < n; i++) {
    p.fromArray(layout.pos, i * 3).applyQuaternion(turn).toArray(layout.pos, i * 3);
    q.fromArray(layout.quat, i * 4).premultiply(turn).toArray(layout.quat, i * 4);
  }
  return layout;
}

function hero(n: number) {
  const rand = seeded(42);
  const d = new THREE.Vector3();
  return make(n, (i, { p, q, s }) => {
    onSphere(i, n, d);
    const len = 0.5 + 0.35 * Math.sin(d.x * 3.1 + 1) * Math.cos(d.y * 2.7) + rand() * 0.25;
    p.copy(d).multiplyScalar(1.75);
    q.setFromUnitVectors(UP, d);
    s.set(0.085, len, 0.085);
  });
}

function projects(n: number) {
  const cols = Math.ceil(Math.sqrt(n * 1.8));
  const rows = Math.ceil(n / cols);
  return make(n, (i, { p, s }) => {
    p.set(((i % cols) - (cols - 1) / 2) * 0.52, 0, (Math.floor(i / cols) - rows / 2) * 0.6);
    s.set(0.4, 0.4, 0.4);
  });
}

/** Rays around the About photo, on outlines that step outwards and get shorter. */
function halo(n: number) {
  const axis = new THREE.Vector3(0, 0, 1);
  const d = new THREE.Vector3();
  const perRing = Math.ceil(n / HALO_RINGS);
  return make(n, (i, { p, q, s }) => {
    const ring = Math.floor(i / perRing);
    const gap = 0.13 + ring * 0.2;
    const arc = (Math.PI / 2) * gap;
    const sides = [PHOTO_W, arc, PHOTO_H, arc, PHOTO_W, arc, PHOTO_H, arc];
    const corners = [
      [PHOTO_W / 2, PHOTO_H / 2],
      [PHOTO_W / 2, -PHOTO_H / 2],
      [-PHOTO_W / 2, -PHOTO_H / 2],
      [-PHOTO_W / 2, PHOTO_H / 2],
    ];
    let along = (((i % perRing) + (ring % 2) / 2) / perRing) * sides.reduce((sum, v) => sum + v, 0);
    let k = 0;
    while (k < 7 && along > sides[k]) along -= sides[k++];
    const quarter = Math.floor(k / 2);
    const [cx, cy] = corners[quarter];
    // Outward direction: up, right, down, left, turning through each corner.
    const angle = Math.PI / 2 - quarter * (Math.PI / 2) - (k % 2 ? along / gap : 0);
    d.set(Math.cos(angle), Math.sin(angle), 0);
    p.set(cx + d.x * gap, cy + d.y * gap, 0);
    if (k % 2 === 0) {
      const back = sides[k] - along;
      p.x -= d.y * back;
      p.y += d.x * back;
    }
    q.setFromAxisAngle(axis, angle - Math.PI / 2);
    s.set(0.03 - ring * 0.005, 0.16 - ring * 0.03, 0.02);
  });
}

/** A speech bubble with three typing dots. */
function bubble(n: number) {
  return fromOutline(n, 2.6, (x, y, size) => {
    const dx = Math.max(0, Math.abs(x) - 1.6);
    const dy = Math.max(0, Math.abs(y - 0.45) - 0.75);
    const body = Math.hypot(dx, dy) < 0.8;
    const tail = y < -0.9 && y > -2 && x > -1.5 && x < -1.5 + (y + 2) * 1.05;
    // Each dot is a hole of three by three blocks.
    const snap = (v: number) => Math.round(v / size) * size;
    const onRow = Math.abs(y - snap(0.45)) < size * 1.2;
    const dot = onRow && [-1.2, 0, 1.2].some((c) => Math.abs(x - snap(c)) < size * 1.2);
    return (body || tail) && !dot;
  });
}

/** GenAI and agents: one centre node linked to six others. */
function network(n: number) {
  const nodes = Array.from({ length: 6 }, (_, g) => {
    const a = (g / 6) * Math.PI * 2 + 0.3;
    return new THREE.Vector3(Math.cos(a) * 1.8, Math.sin(a) * 1.7, g % 2 ? 0.55 : -0.55);
  });
  const core = Math.floor(n * 0.24);
  const perNode = Math.floor(n * 0.09);
  const links = n - core - perNode * 6;
  return make(n, (i, { p, q, s }) => {
    if (i < core) {
      onSphere(i, core, p);
      q.setFromUnitVectors(UP, p);
      p.multiplyScalar(0.68);
      s.setScalar(0.13);
    } else if (i < core + perNode * 6) {
      const k = i - core;
      onSphere(Math.floor(k / 6), perNode, p);
      q.setFromUnitVectors(UP, p);
      p.multiplyScalar(0.38).add(nodes[k % 6]);
      s.setScalar(0.11);
    } else {
      const k = i - core - perNode * 6;
      const node = nodes[k % 6];
      const t = Math.floor(k / 6) / Math.ceil(links / 6);
      p.copy(node).multiplyScalar(0.38 + t * 0.42);
      s.setScalar(0.05);
    }
  });
}

/** LLMs and evals: five rising bars. */
function bars(n: number) {
  const perBar = Math.ceil(n / 5);
  const layers = Math.floor(perBar / 9);
  return make(n, (i, { p, s }) => {
    const bar = Math.floor(i / perBar);
    const k = (i % perBar) % (layers * 9);
    const height = 0.9 + bar * 0.78;
    const step = height / layers;
    p.set(
      (bar - 2) * 0.92 + ((k % 3) - 1) * 0.21,
      -2 + (Math.floor(k / 9) + 0.5) * step,
      ((Math.floor(k / 3) % 3) - 1) * 0.21,
    );
    s.set(0.18, step * 0.72, 0.18);
  });
}

/** Full-stack: three flat layers, one above another. */
function layers(n: number) {
  const perLayer = Math.ceil(n / 3);
  const side = Math.ceil(Math.sqrt(perLayer));
  const step = 2.9 / side;
  const flat = make(n, (i, { p, s }) => {
    const k = i % perLayer;
    p.set(
      ((k % side) - (side - 1) / 2) * step,
      (Math.floor(i / perLayer) - 1) * 1.15,
      (Math.floor(k / side) - (side - 1) / 2) * step,
    );
    s.set(step * 0.8, 0.14, step * 0.8);
  });
  return turned(flat, n, 0.5, Math.PI / 4);
}

/** Data: a database drum in three parts. */
function database(n: number) {
  const perDrum = Math.ceil(n / 3);
  const lid = Math.floor(perDrum * 0.4);
  const perRow = Math.ceil((perDrum - lid) / 4);
  const upright = make(n, (i, { p, q, s }) => {
    const y = (Math.floor(i / perDrum) - 1) * 1.2;
    const k = i % perDrum;
    if (k < lid) {
      const r = 1.4 * Math.sqrt((k + 0.5) / lid);
      p.set(Math.cos(GOLDEN * k) * r, y + 0.42, Math.sin(GOLDEN * k) * r);
      s.set(0.16, 0.06, 0.16);
    } else {
      const a = (((k - lid) % perRow) / perRow) * Math.PI * 2;
      p.set(Math.cos(a) * 1.5, y + 0.3 - Math.floor((k - lid) / perRow) * 0.22, Math.sin(a) * 1.5);
      q.setFromAxisAngle(UP, -a);
      s.set(0.1, 0.17, 0.17);
    }
  });
  return turned(upright, n, 0.42, 0);
}

/** Cloud and DevOps: overlapping puffs on a flat base. */
function cloud(n: number) {
  const base = -0.95;
  const puffs = [
    { x: -1.35, y: -0.3, r: 0.8 },
    { x: -0.3, y: 0.35, r: 1.2 },
    { x: 1.05, y: -0.05, r: 0.95 },
  ];
  const points: THREE.Vector3[] = [];
  for (const puff of puffs) {
    const count = Math.round(260 * puff.r * puff.r);
    for (let i = 0; i < count; i++) {
      const v = onSphere(i, count, new THREE.Vector3()).multiplyScalar(puff.r);
      v.x += puff.x;
      v.y = Math.max(base, v.y + puff.y);
      const hidden = puffs.some((o) => o !== puff && Math.hypot(v.x - o.x, v.y - o.y, v.z) < o.r * 0.97);
      if (!hidden) points.push(v);
    }
  }
  return make(n, (i, { p, s }) => {
    p.copy(points[n < points.length ? Math.floor((i * points.length) / n) : i % points.length]);
    s.setScalar(0.14);
  });
}

/** Responsible AI: a shield with a check mark cut out. */
function shield(n: number) {
  return fromOutline(n, 2.2, (x, y) => {
    const top = 1.75 + 0.3 * Math.max(0, 1 - Math.abs(x) / 0.9);
    const half = y > 0.2 ? 1.65 : 1.65 * Math.sqrt(Math.max(0, 1 - ((0.2 - y) / 2.3) ** 2));
    const check = Math.min(toSegment(x, y, -0.75, 0.05, -0.2, -0.55), toSegment(x, y, -0.2, -0.55, 0.85, 0.75));
    return y < top && Math.abs(x) < half && check > 0.19;
  });
}

/** Same order as skillGroups in content/profile.ts. */
export const buildSkillShapes = (n: number) => [
  network(n),
  bars(n),
  layers(n),
  database(n),
  cloud(n),
  shield(n),
];

/** Fixed layouts. The timeline and the skill shapes are filled in by the scene. */
export const buildLayouts = (n: number) => ({
  hero: hero(n),
  projects: projects(n),
  experience: emptyLayout(n),
  skills: emptyLayout(n),
  about: halo(n),
  contact: bubble(n),
});
