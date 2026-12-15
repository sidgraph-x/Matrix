/*
 * The stage art on the rollout tree. Each earlier stage of a field is a small 3D scene, described
 * as a signed distance field, ray-marched at a very low resolution and ordered-dithered into three
 * inks: dark ground, paper-white light and, on later stages, one ember accent. A route's first
 * stage is coarser than its second, so the art sharpens as the route nears the field's photo.
 *
 * Scenes sit in a box of about ±1.1 around the origin, y up; the camera orbits them.
 */

export type Scene = {
  sdf: (x: number, y: number, z: number, t: number) => number;
  cam: (t: number) => [yaw: number, pitch: number];
  zoom?: number; // half the view's height, in scene units
  paint?: (x: number, y: number, z: number, t: number) => void; // adjusts M at a hit, for surface detail
};

// the material of the nearest surface while a distance is evaluated: 0 paper, 1 ember, 2 ink
let M = 0;
let D = 0;
const put = (d: number, m = 0) => {
  if (d < D) { D = d; M = m; }
};
const begin = () => { D = 1e9; M = 0; };

const l2 = (a: number, b: number) => Math.sqrt(a * a + b * b);
const l3 = (a: number, b: number, c: number) => Math.sqrt(a * a + b * b + c * c);
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const sph = (x: number, y: number, z: number, r: number) => l3(x, y, z) - r;
function box(x: number, y: number, z: number, bx: number, by: number, bz: number, r = 0) {
  const qx = Math.abs(x) - bx + r, qy = Math.abs(y) - by + r, qz = Math.abs(z) - bz + r;
  return l3(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
}
/** A capped cylinder standing on the y axis, radius r, half-height h. */
function cyl(x: number, y: number, z: number, r: number, h: number) {
  const dx = l2(x, z) - r, dy = Math.abs(y) - h;
  return Math.min(Math.max(dx, dy), 0) + l2(Math.max(dx, 0), Math.max(dy, 0));
}
function seg(x: number, y: number, z: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number, r: number) {
  const px = x - ax, py = y - ay, pz = z - az, ux = bx - ax, uy = by - ay, uz = bz - az;
  const h = clamp((px * ux + py * uy + pz * uz) / (ux * ux + uy * uy + uz * uz), 0, 1);
  return l3(px - ux * h, py - uy * h, pz - uz * h) - r;
}
/** A ring lying flat (its axis is y). */
const ring = (x: number, y: number, z: number, R: number, r: number) => l2(l2(x, z) - R, y) - r;
/** A cone on the y axis from radius r1 at -h to r2 at +h. */
function cone(x: number, y: number, z: number, h: number, r1: number, r2: number) {
  const qx = l2(x, z), qy = y;
  const k2x = r2 - r1, k2y = 2 * h;
  const cax = qx - Math.min(qx, qy < 0 ? r1 : r2), cay = Math.abs(qy) - h;
  const t = clamp(((r2 - qx) * k2x + (h - qy) * k2y) / (k2x * k2x + k2y * k2y), 0, 1);
  const cbx = qx - r2 + k2x * t, cby = qy - h + k2y * t;
  const s = cbx < 0 && cay < 0 ? -1 : 1;
  return s * Math.sqrt(Math.min(cax * cax + cay * cay, cbx * cbx + cby * cby));
}
const rot = (a: number, b: number, ang: number): [number, number] => {
  const c = Math.cos(ang), s = Math.sin(ang);
  return [a * c - b * s, a * s + b * c];
};
const frac = (v: number) => v - Math.floor(v);

// ---------------------------------------------------------------------------------------------
// the scenes, two per field: [earlier, later]

const atom: Scene = {
  cam: (t) => [Math.sin(t * 0.6) * 0.5, 0.12],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.15;
    if (b > 0.3) return b;
    put(sph(x - 0.12, y - 0.07, z, 0.19), 1);
    put(sph(x + 0.12, y + 0.05, z - 0.04, 0.19), 1);
    put(sph(x, y - 0.03, z + 0.14, 0.18), 1);
    for (let i = 0; i < 3; i++) {
      const [x1, y1] = rot(x, y, -i * 2.094);
      const [y2, z2] = rot(y1, z, -1.15);
      put(ring(x1, y2, z2, 0.95, 0.05));
      const a = t * 2.2 + i * 2.1;
      put(sph(x1 - Math.cos(a) * 0.95, y2, z2 - Math.sin(a) * 0.95, 0.11));
    }
    return D;
  },
};

const reactor: Scene = {
  cam: (t) => [0.6 + Math.sin(t * 0.4) * 0.5, 0.55],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.3;
    if (b > 0.3) return b;
    put(box(x, y + 0.86, z, 0.64, 0.06, 0.64, 0.03));
    put(ring(x, y - 0.6, z, 0.64, 0.045));
    const ix = clamp(Math.round(x / 0.34), -1, 1), iz = clamp(Math.round(z / 0.34), -1, 1);
    const lift = Math.sin(t * 1.3 + ix * 1.7 + iz * 2.3) * 0.12;
    const mid = ix === 0 && iz === 0;
    put(cyl(x - ix * 0.34, y + 0.1 - (mid ? 0 : lift), z - iz * 0.34, mid ? 0.11 : 0.085, 0.72), mid ? 1 : 0);
    return D;
  },
};

const lock: Scene = {
  cam: (t) => [Math.sin(t * 0.7) * 0.6, 0.2],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.2;
    if (b > 0.3) return b;
    put(box(x, y + 0.28, z, 0.52, 0.4, 0.2, 0.07));
    const up = Math.max(0, Math.sin(t * 1.2)) * 0.16, sy = y - 0.2 - up;
    const arc = Math.max(l2(l2(x, sy) - 0.34, z) - 0.075, -sy);
    const legs = seg(Math.abs(x), sy, z, 0.34, 0, 0, 0.34, -0.25, 0, 0.075);
    put(Math.min(arc, legs));
    put(sph(x, y + 0.18, z + 0.2, 0.07), 1);
    put(box(x, y + 0.31, z + 0.2, 0.025, 0.08, 0.02), 1);
    return D;
  },
};

const firewall: Scene = {
  cam: (t) => [0.55 + Math.sin(t * 0.5) * 0.35, 0.25],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.4;
    if (b > 0.3) return b;
    const j = clamp(Math.round(y / 0.21), -2, 2), off = j & 1 ? 0.2 : 0;
    const i = clamp(Math.round((x - off) / 0.4), -2, 2);
    put(box(x - off - i * 0.4, y - j * 0.21, z, 0.18, 0.085, 0.14, 0.02));
    const bz = -0.26 - 0.6 * Math.abs(Math.sin(t * 1.6));
    put(sph(x - Math.sin(t * 0.9) * 0.3, y - Math.cos(t * 1.3) * 0.25, z - bz, 0.1), 1);
    return D;
  },
};

const abacus: Scene = {
  cam: (t) => [-0.35 + Math.sin(t * 0.45) * 0.3, 0.2],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.35;
    if (b > 0.3) return b;
    put(box(Math.abs(x) - 0.86, y, z, 0.05, 0.62, 0.06, 0.01));
    put(box(x, Math.abs(y) - 0.6, z, 0.9, 0.05, 0.07, 0.01));
    const j = clamp(Math.round(y / 0.3), -1, 1), qy = y - j * 0.3;
    put(seg(x, qy, z, -0.82, 0, 0, 0.82, 0, 0, 0.03));
    const slide = (0.5 + 0.5 * Math.sin(t * 1.1 + j * 1.9)) * 0.55, split = 3 - j;
    for (let i = 0; i < 5; i++) {
      const bx = -0.72 + i * 0.14 + (i >= split ? slide : 0);
      put(l2(l2(qy, z) - 0.055, x - bx) - 0.06, i === split && j === 0 ? 1 : 0);
    }
    return D;
  },
};

const chart: Scene = {
  cam: (t) => [0.6 + Math.sin(t * 0.35) * 0.25, 0.5],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.4;
    if (b > 0.3) return b;
    put(box(x, y + 0.72, z, 0.86, 0.03, 0.5, 0.01));
    const hs = [0, 1, 2, 3, 4].map((i) => 0.18 + 0.3 * (0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.3)) + i * 0.07);
    let top = 0;
    hs.forEach((h, i) => { if (h > hs[top]) top = i; });
    const i = clamp(Math.round(x / 0.3), -2, 2), h = hs[i + 2];
    put(box(x - i * 0.3, y + 0.69 - h, z, 0.1, h, 0.1, 0.01), i + 2 === top ? 1 : 0);
    return D;
  },
};

const divider: Scene = {
  cam: (t) => [Math.sin(t * 0.5) * 0.6, 0.3],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.35;
    if (b > 0.3) return b;
    const a = 0.38 + 0.08 * Math.sin(t * 1.2), ex = Math.sin(a) * 1.5, ey = 0.75 - Math.cos(a) * 1.5;
    put(seg(Math.abs(x), y, z, 0, 0.75, 0, ex, ey, 0, 0.085));
    put(cyl(x, z, y - 0.75, 0.15, 0.09), 1);
    put(seg(x, y, z, 0, 0.82, 0, 0, 1.05, 0, 0.055));
    put(ring(x, y - ey + 0.02, z, ex, 0.03));
    return D;
  },
};

const penTool: Scene = {
  zoom: 1.0,
  cam: (t) => [Math.sin(t * 0.5) * 0.5, 0.25],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.35;
    if (b > 0.3) return b;
    put(Math.max(l2(l2(x, y + 1.1) - 1.25, z) - 0.05, -(y + 0.19)));
    put(box(Math.abs(x) - 0.85, y + 0.19, z, 0.075, 0.075, 0.075));
    put(box(x, y - 0.15, z, 0.085, 0.085, 0.085), 1);
    put(seg(x, y, z, -0.5, 0.15, 0, 0.5, 0.15, 0, 0.02));
    put(sph(Math.abs(x) - 0.5, y - 0.15, z, 0.065));
    // the pen, its nib just above the chosen point
    const [px, py] = rot(x - 0.05, y - 0.27 - 0.04 * Math.sin(t * 2), 0.5);
    put(cone(px, py - 0.17, z, 0.17, 0.0, 0.085));
    put(cyl(px, py - 0.72, z, 0.085, 0.38));
    return D;
  },
};

const stethoscope: Scene = {
  cam: (t) => [Math.sin(t * 0.55) * 0.7, 0.2],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.3;
    if (b > 0.3) return b;
    put(Math.max(l2(l2(x, y - 0.15) - 0.42, z) - 0.085, y - 0.15));
    put(seg(Math.abs(x), y, z, 0.42, 0.15, 0, 0.3, 0.85, 0, 0.085));
    put(sph(Math.abs(x) - 0.3, y - 0.88, z, 0.11));
    put(seg(x, y, z, 0, -0.27, 0, 0.2, -0.6, 0, 0.08));
    put(seg(x, y, z, 0.2, -0.6, 0, 0.38, -0.74, 0, 0.08));
    const sw = Math.sin(t * 1.4) * 0.04;
    put(cyl(x - 0.47, z, y + 0.78 + sw, 0.19, 0.05));
    put(cyl(x - 0.47, z + 0.055, y + 0.78 + sw, 0.14, 0.012), 1);
    return D;
  },
};

const helix: Scene = {
  cam: (t) => [t * 0.7, 0.15],
  sdf(x, y, z) {
    begin();
    const b = l2(x, z) - 0.6;
    if (b > 0.3 || Math.abs(y) > 1.1) return Math.max(b, Math.abs(y) - 1.0);
    const sp = 0.2, i0 = clamp(Math.round(y / sp), -4, 4);
    for (let i = Math.max(-4, i0 - 1); i <= Math.min(4, i0 + 1); i++) {
      const th = i * 0.62, ax = Math.cos(th) * 0.45, az = Math.sin(th) * 0.45, ay = i * sp;
      put(sph(x - ax, y - ay, z - az, 0.08));
      put(sph(x + ax, y - ay, z + az, 0.08));
      put(seg(x, y, z, ax, ay, az, -ax, ay, -az, 0.024), i === 1 || i === -2 ? 1 : 0);
      if (i < 4) {
        const t2 = (i + 1) * 0.62, bx = Math.cos(t2) * 0.45, bz = Math.sin(t2) * 0.45;
        put(seg(x, y, z, ax, ay, az, bx, ay + sp, bz, 0.034));
        put(seg(x, y, z, -ax, ay, -az, -bx, ay + sp, -bz, 0.034));
      }
    }
    return D;
  },
};

const scroll: Scene = {
  cam: (t) => [Math.sin(t * 0.5) * 0.55, 0.25],
  sdf(x, y, z) {
    begin();
    const b = l3(x, y, z) - 1.2;
    if (b > 0.3) return b;
    const zc = z - 0.05 * Math.cos(y * 2.2);
    put(box(x, y, zc, 0.62, 0.5, 0.012));
    put(cyl(Math.abs(y) - 0.56, x, z, 0.075, 0.72));
    put(sph(Math.abs(x) - 0.78, Math.abs(y) - 0.56, z, 0.08));
    const j = clamp(Math.round((y - 0.04) / 0.15), -2, 2), w = [0.4, 0.48, 0.45, 0.3, 0.42][j + 2];
    put(box(x + 0.48 - w, y - 0.04 - j * 0.15, zc + 0.02, w - 0.1, 0.018, 0.01));
    put(cyl(x - 0.38, zc + 0.03, y + 0.34, 0.1, 0.02), 1);
    return D;
  },
};

const gavel: Scene = {
  zoom: 0.95,
  cam: (t) => [-0.5 + Math.sin(t * 0.4) * 0.3, 0.3],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.35;
    if (b > 0.3) return b;
    put(cyl(x + 0.15, y + 0.78, z, 0.42, 0.07));
    const ang = 0.55 * Math.max(0, Math.sin(t * 1.8));
    const [qx, qy] = rot(x - 0.85, y + 0.47, ang);
    put(seg(qx, qy, z, 0, 0, 0, -0.62, 0, 0, 0.045));
    put(cyl(qx + 0.75, qy, z, 0.15, 0.2));
    put(ring(qx + 0.75, Math.abs(qy) - 0.12, z, 0.152, 0.028), 1);
    return D;
  },
};

const flask: Scene = {
  cam: (t) => [t * 0.4, 0.3],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.4;
    if (b > 0.3) return b;
    put(cone(x, y + 0.3, z, 0.42, 0.55, 0.16));
    put(cyl(x, y - 0.4, z, 0.14, 0.3));
    put(ring(x, y - 0.7, z, 0.16, 0.035));
    for (let i = 0; i < 3; i++) {
      const f = frac(t * 0.35 + i / 3);
      put(sph(x - 0.05 * Math.sin(i * 2 + t * 3), y - 0.8 - f * 0.5, z, 0.06 * (1 - f) + 0.01));
    }
    return D;
  },
  paint(x, y, z, t) {
    if (M === 0 && y < -0.25 + 0.03 * Math.sin(t * 2 + x * 6) && l2(x, z) > 0.1) M = 1;
  },
};

const lattice: Scene = {
  cam: (t) => [t * 0.5, 0.45 + 0.2 * Math.sin(t * 0.3)],
  sdf(x, y, z) {
    begin();
    const b = l3(x, y, z) - 1.1;
    if (b > 0.3) return b;
    const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z), a = 0.5;
    put(sph(ax - a, ay - a, az - a, 0.11));
    put(seg(ax, ay, az, 0, a, a, a, a, a, 0.028));
    put(seg(ax, ay, az, a, 0, a, a, a, a, 0.028));
    put(seg(ax, ay, az, a, a, 0, a, a, a, 0.028));
    put(seg(ax, ay, az, 0, 0, 0, a, a, a, 0.022));
    put(sph(x, y, z, 0.15), 1);
    return D;
  },
};

const temple: Scene = {
  cam: (t) => [-0.4 + Math.sin(t * 0.35) * 0.5, 0.25],
  sdf(x, y, z) {
    begin();
    const b = l3(x, y, z) - 1.35;
    if (b > 0.3) return b;
    put(box(x, y + 0.72, z, 0.85, 0.06, 0.45));
    put(box(x, y + 0.6, z, 0.75, 0.06, 0.38));
    const ax = Math.abs(x), az = Math.abs(z), cx = ax < 0.36 ? 0.18 : 0.54;
    put(cyl(ax - cx, y + 0.08, az - 0.25, 0.07, 0.46));
    put(box(x, y - 0.42, z, 0.72, 0.06, 0.36));
    const py = y - 0.48;
    put(Math.max(az - 0.34, -py, (ax * 0.3846 + py - 0.3) / 1.0714));
    put(cyl(x, z + 0.35, y - 0.6, 0.06, 0.02), 1);
    return D;
  },
};

const NODES = [[0.4, 0.3], [-0.2, 1.4], [0.9, 2.6], [-0.6, 3.6], [0.1, 4.7], [0.7, 5.6]].map(([la, lo]) => [Math.cos(la) * Math.cos(lo) * 0.74, Math.sin(la) * 0.74, Math.cos(la) * Math.sin(lo) * 0.74]);
const globe: Scene = {
  cam: (t) => [t * 0.45, 0.3],
  sdf(x, y, z, t) {
    begin();
    const b = l3(x, y, z) - 1.15;
    if (b > 0.3) return b;
    put(sph(x, y, z, 0.72));
    const [ty, tz] = rot(y, z, 0.42);
    put(ring(x, ty, tz, 1.0, 0.02));
    const s = t * 0.9;
    put(sph(x - Math.cos(s), ty, tz - Math.sin(s), 0.06));
    for (const [nx, ny, nz] of NODES) put(sph(x - nx, y - ny, z - nz, 0.055), 1);
    return D;
  },
  paint(x, y, z) {
    if (M !== 0 || l3(x, y, z) > 0.75) return;
    const lat = Math.asin(clamp(y / 0.72, -1, 1)), lon = Math.atan2(z, x);
    if (Math.abs(frac(lat / (Math.PI / 8)) - 0.5) > 0.42 || Math.abs(frac(lon / (Math.PI / 6)) - 0.5) > 0.44) M = 2;
  },
};

export const SCENES: Record<string, [Scene, Scene]> = {
  nuclear: [atom, reactor],
  cyber: [lock, firewall],
  finance: [abacus, chart],
  design: [divider, penTool],
  healthcare: [stethoscope, helix],
  law: [scroll, gavel],
  materials: [flask, lattice],
  public: [temple, globe],
};

// ---------------------------------------------------------------------------------------------

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const INK = [25, 23, 20], PAPER = [243, 239, 231], EMBER = [255, 107, 44], GRID = [74, 70, 64];
const hash = (x: number, y: number, s: number) => frac(Math.sin(x * 12.9898 + y * 78.233 + s * 37.719) * 43758.5453);

/**
 * Draw `scene` at time t into `img`, one dithered pixel per cell, averaging `ss` × `ss` rays in
 * each. `reveal` (0 to 1) is how far the picture has resolved out of noise; with `accent` false
 * the ember parts are drawn in paper.
 */
export function renderStage(img: ImageData, scene: Scene, t: number, reveal: number, accent: boolean, seed: number, ss = 1, gain = 1) {
  const { width: W, height: H, data } = img;
  const [yaw, pitch] = scene.cam(t);
  const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  // camera axes: pitch about x, then yaw about y
  const tw = (x: number, y: number, z: number): [number, number, number] => {
    const y1 = y * cp - z * sp, z1 = y * sp + z * cp;
    return [x * cyw + z1 * syw, y1, -x * syw + z1 * cyw];
  };
  const [rx, ry, rz] = tw(1, 0, 0), [ux, uy, uz] = tw(0, 1, 0), [fx, fy, fz] = tw(0, 0, 1);
  const ln = Math.hypot(-0.55, 0.75, -0.45), [lx, ly, lz] = tw(-0.55 / ln, 0.75 / ln, -0.45 / ln);
  const S = scene.zoom ?? 1.2, aspect = W / H, f = scene.sdf, e = 0.004;

  // the light seen along one ray: [brightness 0 to 1, whether it lands on an ember part]
  const shade = (u: number, v: number): [number, boolean] => {
    const ox = rx * u + ux * v - fx * 4, oy = ry * u + uy * v - fy * 4, oz = rz * u + uz * v - fz * 4;
    let d = 0, steps = 0;
    for (; steps < 60; steps++) {
      const h = f(ox + fx * d, oy + fy * d, oz + fz * d, t);
      if (h < 0.004) break;
      d += h;
      if (d > 8) { steps = 99; break; }
    }
    if (steps >= 60) return [0, false];
    const x = ox + fx * d, y = oy + fy * d, z = oz + fz * d;
    // normal from four nearby samples, then the material at the hit itself
    const a = f(x + e, y - e, z - e, t), b2 = f(x - e, y - e, z + e, t), c = f(x - e, y + e, z - e, t), g = f(x + e, y + e, z + e, t);
    let nx = a - b2 - c + g, ny = -a - b2 + c + g, nz = -a + b2 - c + g;
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;
    f(x, y, z, t);
    scene.paint?.(x, y, z, t);
    const diff = Math.max(0, nx * lx + ny * ly + nz * lz);
    const rim = Math.pow(1 - Math.max(0, -(nx * fx + ny * fy + nz * fz)), 2) * 0.4;
    let val = (0.26 + 0.74 * Math.pow(diff, 0.8) + rim) * (1 - (steps / 60) * 0.35);
    if (M === 2) val *= 0.15;
    if (M === 1 && !accent) val = Math.min(1, val + 0.2);
    return [val, M === 1 && accent];
  };

  for (let py = 0; py < H; py++) {
    for (let px = 0; px < W; px++) {
      let val = 0, embers = 0;
      for (let sy = 0; sy < ss; sy++) for (let sx = 0; sx < ss; sx++) {
        const u = ((px + (sx + 0.5) / ss) / W * 2 - 1) * S * aspect, v = (1 - (py + (sy + 0.5) / ss) / H * 2) * S;
        const [l, em] = shade(u, v);
        val += l;
        if (em) embers++;
      }
      val = Math.min(1, (val / (ss * ss)) * gain);
      let ember = embers * 2 >= ss * ss;
      // still resolving: some pixels are noise
      let on: boolean;
      if (reveal < 1 && hash(px, py, 0) > reveal) {
        on = hash(px, py, seed) > 0.8;
        ember = false;
      } else {
        on = val > BAYER[(py & 3) * 4 + (px & 3)];
      }
      // a faint dot grid on the dark ground, as on a plotting sheet
      const col = on ? (ember ? EMBER : PAPER) : px % 6 === 3 && py % 6 === 3 ? GRID : INK, o = (py * W + px) * 4;
      data[o] = col[0]; data[o + 1] = col[1]; data[o + 2] = col[2]; data[o + 3] = 255;
    }
  }
}
