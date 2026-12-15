/*
 * The rollout tree in the landing page's hero box. S3I sits on the left as a small cube; the
 * trajectories it explores fan out to the right, and one route through them reaches each field.
 * The tree is grown once and stays: what moves is which route is in focus, the routes it
 * explored on the way, and a slow drift of the nodes.
 *
 * Unit space: x runs 0 (S3I) to 1 (the fields), y runs -1 to 1 across the fan.
 */

export type Node = { x: number; y: number; p: number; ph: number; ring: boolean; warm: boolean };
export type Tree = {
  nodes: Node[];
  ends: number[]; // each field's node
  paths: number[][]; // each field's route, from S3I
  alts: number[][]; // the branches each route weighed
  stages: [number, number][]; // the two nodes on each route where its earlier stages are drawn
  fixed: Set<number>; // nodes that hold still, since something sits on them
};
export type Frame = { w: number; h: number; x0: number; x1: number; cy: number; hy: number; cube: number };

const TAU = Math.PI * 2;
const INK = "25,23,20";
const EMBER = "255,107,44";
const STEP = 0.15;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The tree's place in a canvas of w × h CSS px; `card` px on the right are left for the last photos. */
export function layout(w: number, h: number, card: number): Frame {
  const cube = Math.max(11, Math.min(16, h * 0.035));
  return { w, h, x0: cube * 1.6, x1: w - card - 6, cy: h * 0.5, hy: h * 0.5 - 12, cube };
}

/** A point of the tree's unit space on screen (without the drift). */
export const place = (f: Frame, x: number, y: number): [number, number] => [f.x0 + x * (f.x1 - f.x0), f.cy + y * f.hy];

/** One tree with a route to each field, which sit at `fields` in unit space. */
export function grow(fields: [number, number][], seed = 11): Tree {
  const r = rng(seed);
  const nodes: Node[] = [{ x: 0, y: 0, p: -1, ph: 0, ring: true, warm: false }];
  const add = (x: number, y: number, p: number) => {
    nodes.push({ x, y, p, ph: r() * TAU, ring: r() < 0.07, warm: r() < 0.05 });
    return nodes.length - 1;
  };
  const span = (x: number) => Math.min(0.95, 0.04 + Math.pow(x, 0.75)); // the fan's half-width at x
  // the nearest node behind (x, y), measured as it looks on screen (the fan is wider than tall)
  const nearest = (x: number, y: number) => {
    let best = 0, bd = Infinity;
    nodes.forEach((n, i) => {
      if (n.x > x - 0.03) return;
      const d = (x - n.x) ** 2 + ((y - n.y) * 0.45) ** 2;
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  };

  // explore: grow toward random points in the fan, one step at a time
  for (let i = 0; i < 360; i++) {
    const x = 0.03 + r() * 0.93;
    const y = (r() * 2 - 1) * span(x);
    const a = nodes[nearest(x, y)];
    let dx = x - a.x, dy = y - a.y;
    const d = Math.hypot(dx, dy * 0.45);
    if (d > STEP) { dx *= STEP / d; dy *= STEP / d; }
    add(a.x + dx, a.y + dy, nodes.indexOf(a));
  }

  // then a route from about halfway out to each field, wherever it sits on the tree
  const ends: number[] = [];
  for (const [ex, ey] of fields) {
    let i = nearest(ex * (0.45 + r() * 0.12), ey * 0.5);
    for (;;) {
      const a = nodes[i];
      const dx = ex - a.x;
      if (dx <= STEP * 1.2) { i = add(ex, ey, i); break; }
      const step = STEP * (0.8 + r() * 0.3);
      const nx = a.x + step;
      let ny = a.y + (ey - a.y) * (step / dx) + (r() - 0.5) * 0.14;
      // steer around the other fields' photos (just right of their points, name above), leaving
      // room for a stage drawing; go round whichever side is nearer and still inside the fan
      for (const [ox, oy] of fields) {
        if ((ox === ex && oy === ey) || nx < ox - 0.05 || nx > ox + 0.19) continue;
        const up = oy - 0.46, down = oy + 0.36;
        if (ny <= up || ny >= down) continue;
        const canUp = up > -0.98, canDown = down < 0.98;
        ny = canUp && (!canDown || ny - up < down - ny) ? up : down;
      }
      i = add(nx, ny, i);
    }
    ends.push(i);
  }

  const kids: number[][] = nodes.map(() => []);
  nodes.forEach((n, i) => n.p >= 0 && kids[n.p].push(i));
  const paths = ends.map((e) => {
    const p: number[] = [];
    for (let i = e; i >= 0; i = nodes[i].p) p.unshift(i);
    return p;
  });
  // the alternatives a route weighed: branches leaving it, two steps deep
  const alts = paths.map((path) => {
    const on = new Set(path), out: number[] = [];
    for (const i of path) for (const c of kids[i]) {
      if (on.has(c)) continue;
      out.push(c);
      for (const g of kids[c]) out.push(g);
    }
    return out;
  });
  // the earlier stages sit about two fifths and seven tenths of the way along each route
  const stages = paths.map((p): [number, number] => [p[Math.round((p.length - 1) * 0.4)], p[Math.round((p.length - 1) * 0.72)]]);
  return { nodes, ends, paths, alts, stages, fixed: new Set([...ends, ...stages.flat()]) };
}

const CUBE_V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const CUBE_F: [number[], number[]][] = [
  [[0, 1, 5, 4], [0, -1, 0]], [[3, 2, 6, 7], [0, 1, 0]], [[0, 1, 2, 3], [0, 0, -1]],
  [[4, 5, 6, 7], [0, 0, 1]], [[0, 3, 7, 4], [-1, 0, 0]], [[1, 2, 6, 5], [1, 0, 0]],
];

/** S3I: a dark cube with an ember top, turning slowly, seen a little from above. */
function drawCube(g: CanvasRenderingContext2D, cx: number, cy: number, s: number, ang: number) {
  const halo = g.createRadialGradient(cx, cy, 0, cx, cy, s * 2.6);
  halo.addColorStop(0, "rgba(255,255,255,1)");
  halo.addColorStop(0.6, "rgba(255,255,255,.85)");
  halo.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = halo;
  g.beginPath();
  g.arc(cx, cy, s * 2.6, 0, TAU);
  g.fill();
  const ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(0.62), st = Math.sin(0.62);
  const turn = ([x, y, z]: number[]) => {
    const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;
    return [x1, y * ct - z1 * st, y * st + z1 * ct];
  };
  const P = CUBE_V.map(turn);
  g.lineJoin = "round";
  for (const [ix, n] of CUBE_F) {
    const [nx, , nz] = turn(n);
    if (nz >= 0) continue;
    g.beginPath();
    ix.forEach((i, j) => (j ? g.lineTo : g.moveTo).call(g, cx + P[i][0] * s, cy + P[i][1] * s));
    g.closePath();
    const v = Math.round(30 + 26 * Math.max(0, -nx));
    g.fillStyle = n[1] === -1 ? `rgb(${EMBER})` : `rgb(${v},${v - 3},${v - 6})`;
    g.fill();
    g.strokeStyle = "rgba(255,255,255,.55)";
    g.lineWidth = 1;
    g.stroke();
  }
}

/**
 * One frame. `w[k]` is how far field k is in focus (0 to 1, eased by the caller), `all` how far
 * S3I itself is, which brings every route forward. `t` drives the drift and the cube's turn.
 */
export function paint(g: CanvasRenderingContext2D, f: Frame, tree: Tree, w: number[], all: number, t: number) {
  g.clearRect(0, 0, f.w, f.h);
  const P = tree.nodes.map((n, i) => {
    const drift = tree.fixed.has(i) ? 0 : Math.min(1, n.x * 5) * 1.6;
    return [f.x0 + n.x * (f.x1 - f.x0), f.cy + n.y * f.hy + Math.sin(t * 0.55 + n.ph) * drift];
  });
  // an edge leaves and arrives level, as in a hand-drawn rollout
  const edge = (path: Path2D, i: number) => {
    const n = tree.nodes[i];
    if (n.p < 0) return;
    const [x0, y0] = P[n.p], [x1, y1] = P[i], m = (x1 - x0) * 0.5;
    path.moveTo(x0, y0);
    path.bezierCurveTo(x0 + m, y0, x1 - m, y1, x1, y1);
  };
  const stroke = (path: Path2D, color: string, a: number, lw: number) => {
    if (a < 0.005) return;
    g.strokeStyle = `rgba(${color},${a})`;
    g.lineWidth = lw;
    g.stroke(path);
  };
  const dots = (ids: Iterable<number>, rad: number, color: string, a: number, rings = false) => {
    if (a < 0.005) return;
    const d = new Path2D(), o = new Path2D();
    for (const i of ids) {
      const [x, y] = P[i];
      d.moveTo(x + rad, y);
      d.arc(x, y, rad, 0, TAU);
      if (rings && tree.nodes[i].ring) { o.moveTo(x + rad * 2.6, y); o.arc(x, y, rad * 2.6, 0, TAU); }
    }
    g.fillStyle = `rgba(${color},${a})`;
    g.fill(d);
    if (rings) stroke(o, color, a * 0.45, 0.8);
  };

  // the whole exploration, faint
  const base = new Path2D();
  for (let i = 1; i < tree.nodes.length; i++) edge(base, i);
  stroke(base, INK, 0.16, 0.8);
  const all1 = tree.nodes.map((_, i) => i);
  dots(all1.filter((i) => !tree.nodes[i].warm), 1.3, INK, 0.32, true);
  dots(all1.filter((i) => tree.nodes[i].warm), 1.5, EMBER, 0.75);

  // each route in focus: the branches it weighed, then the route itself
  tree.paths.forEach((path, k) => {
    const a = Math.max(w[k], all * 0.7);
    if (a < 0.005) return;
    const alt = new Path2D(), route = new Path2D();
    for (const i of tree.alts[k]) edge(alt, i);
    for (const i of path) edge(route, i);
    stroke(alt, INK, 0.4 * w[k], 0.9);
    dots(tree.alts[k], 1.5, INK, 0.55 * w[k]);
    stroke(route, INK, 0.92 * a, 1.6);
    dots(path, 2.1, INK, 0.95 * a, true);
  });

  // the fields' end points
  tree.ends.forEach((e, k) => {
    const [x, y] = P[e];
    const on = w[k];
    const q = 5 + 3 * on;
    g.fillStyle = on > 0.5 ? `rgb(${EMBER})` : `rgb(${INK})`;
    g.fillRect(x - q / 2, y - q / 2, q, q);
    if (on > 0.02) {
      g.beginPath();
      g.arc(x, y, 9, 0, TAU);
      g.strokeStyle = `rgba(${INK},${0.7 * on})`;
      g.lineWidth = 1;
      g.stroke();
    }
  });

  drawCube(g, P[0][0], P[0][1], f.cube, t * 0.4);
}
