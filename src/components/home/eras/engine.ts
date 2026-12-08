import { FULL_VS, GLYPH_FS, SCENE_FS } from "./shaders";

/*
 * The eras stage: the stacked artwork, re-drawn every frame as coloured ASCII. A camera follows
 * the ember left to right through each era, then climbs to the next, past to future, and after
 * the last it dives back to the first fire.
 */

const STRIP_ASPECT = 1280 / 549;
const PAN = 10; // s across one era
const CLIMB = 2.2; // s to rise to the next era
const RETURN = 2.6; // s to fall back from orbit to the first fire
const VIEW_H = 1; // share of an era's height the window shows

// weight ramp: ten levels of four glyphs each, then the edge glyphs | - / \
const RAMP = [
  "  . ", "'.`,", "^:'~", ";!i<", "+rj?", "tf{1", "unxc", "YUJC", "ZXQ0", "@$%B",
];
const EDGES = "|-/\\";
const NG = 48;

export type Stage = { frame(t: number): void; resize(): void; dispose(): void };

function compile(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(p, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
  const loc: Record<string, WebGLUniformLocation | null> = {};
  return { use: () => gl.useProgram(p), u: (n: string) => (loc[n] ??= gl.getUniformLocation(p, n)) };
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Window of the atlas at time t: [u0, v0, width, height] in atlas uv (v down, past at the bottom). */
export function camera(t: number, aspect: number) {
  let winH = VIEW_H, winW = (aspect * winH) / STRIP_ASPECT;
  if (winW > 1) { winW = 1; winH = STRIP_ASPECT / aspect; }
  const spanX = 1 - winW, spanY = 1 - winH;
  const stripTop = (s: number) => (2 - s) / 3; // atlas v of an era's top edge
  const at = (s: number, x: number, y: number) => [x * spanX, stripTop(s) + (y * spanY) / 3];
  const cycle = 3 * PAN + 2 * CLIMB + RETURN;
  let k = t % cycle;
  let u = 0, v = 0;
  for (let s = 0; s < 3; s++) {
    if (k < PAN) {
      const e = easeInOut(k / PAN);
      // drift a little upward with the ember as it rises across the frame
      [u, v] = at(s, e, 0.7 - 0.5 * e);
      return [u, v, winW, winH / 3];
    }
    k -= PAN;
    const last = s === 2;
    const len = last ? RETURN : CLIMB;
    if (k < len) {
      const e = easeInOut(k / len);
      const [u0, v0] = at(s, 1, 0.2);
      const [u1, v1] = at(last ? 0 : s + 1, 0, 0.7);
      return [u0 + (u1 - u0) * e, v0 + (v1 - v0) * e, winW, winH / 3];
    }
    k -= len;
  }
  return [0, 0, winW, winH / 3];
}

function glyphAtlas(cell: number, family: string) {
  const c = document.createElement("canvas");
  c.width = cell * NG;
  c.height = cell;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `600 ${Math.round(cell * 0.88)}px ${family}`;
  const chars = RAMP.join("") + EDGES;
  for (let i = 0; i < chars.length; i++) g.fillText(chars[i], i * cell + cell / 2, cell / 2 + cell * 0.04);
  return c;
}

export function createStage(canvas: HTMLCanvasElement, img: HTMLImageElement): Stage | null {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, stencil: false, alpha: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  let scene: ReturnType<typeof compile>, glyph: ReturnType<typeof compile>;
  try {
    scene = compile(gl, FULL_VS, SCENE_FS);
    glyph = compile(gl, FULL_VS, GLYPH_FS);
  } catch (e) {
    console.warn("[eras]", e);
    return null;
  }
  gl.bindVertexArray(gl.createVertexArray());

  const art = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, art);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const glyphs = gl.createTexture();
  const cells = gl.createTexture();
  const fb = gl.createFramebuffer();
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim() || "ui-monospace, Menlo, monospace";

  let cols = 0, rows = 0, cellPx = 0;
  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    // about 240 columns on a laptop, never smaller than 5 CSS px a glyph
    const cssCell = Math.max(5, Math.round(w / 240));
    cellPx = Math.round(cssCell * dpr);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    cols = Math.ceil(canvas.width / cellPx);
    rows = Math.ceil(canvas.height / cellPx);

    gl.bindTexture(gl.TEXTURE_2D, glyphs);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, glyphAtlas(cellPx, family));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);

    gl.bindTexture(gl.TEXTURE_2D, cells);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, cells, 0);
  };
  resize();

  const frame = (t: number) => {
    const cam = camera(t, canvas.width / canvas.height);
    // sample the artwork a little finer than one texel per cell, so detail survives
    const lod = Math.max(0, Math.log2((cam[2] * img.naturalWidth) / cols) - 1);

    scene.use();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.viewport(0, 0, cols, rows);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, art);
    gl.uniform1i(scene.u("IMG"), 0);
    gl.uniform4f(scene.u("CAM"), cam[0], cam[1], cam[2], cam[3]);
    gl.uniform2f(scene.u("GRID"), cols, rows);
    gl.uniform1f(scene.u("T"), t);
    gl.uniform1f(scene.u("LOD"), lod);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    glyph.use();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, cells);
    gl.uniform1i(glyph.u("CELLS"), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, glyphs);
    gl.uniform1i(glyph.u("GLYPHS"), 1);
    gl.uniform2f(glyph.u("GRID"), cols, rows);
    gl.uniform2f(glyph.u("RES"), canvas.width, canvas.height);
    gl.uniform1f(glyph.u("CELL"), cellPx);
    gl.uniform1f(glyph.u("NG"), NG);
    gl.uniform1f(glyph.u("T"), t);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    frame,
    resize,
    dispose() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
