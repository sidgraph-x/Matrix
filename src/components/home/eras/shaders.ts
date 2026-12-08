/*
 * Two passes.
 *
 * SCENE runs once per glyph cell. It samples the stacked eras artwork through the camera,
 * adds the motion that lives in each era (the ember, fire, steam train, rocket, orbit…), cuts
 * the colour to twelve tones and works out whether the cell sits on an edge, and which way the
 * edge runs. Coordinates inside an era are "local": x and y in 0..1 across that strip, y down.
 * The atlas stacks the eras with the past at the bottom: strip 0 (firelight) is the lowest band.
 *
 * GLYPH runs per screen pixel. It reads its cell, picks a glyph by brightness (or an edge glyph),
 * and draws it over a darker block of the same colour.
 */

export const FULL_VS = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

export const SCENE_FS = `#version 300 es
precision highp float;
uniform sampler2D IMG;
uniform vec4 CAM;   // atlas uv of the window: x0, y0, width, height
uniform vec2 GRID;  // cells
uniform float T;    // seconds
uniform float LOD;
out vec4 o;

const float SA = 2.3315; // strip aspect, width / height

float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y);
}
float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
vec3 img(float s, vec2 q) {
  q = clamp(q, vec2(0.0008), vec2(0.9992));
  vec2 uv = vec2(q.x, (2.0 - s + q.y) / 3.0);
  vec3 c = textureLod(IMG, uv, LOD).rgb;
  // unsharp mask: push each cell away from its wider surroundings so contours stay crisp
  vec3 wide = textureLod(IMG, uv, LOD + 1.6).rgb;
  return max(c + 1.1 * (c - wide), 0.0);
}
bool inRect(vec2 p, vec2 a, vec2 b) { return p.x >= a.x && p.y >= a.y && p.x <= b.x && p.y <= b.y; }
// gaussian blob in aspect-correct space
float blob(vec2 p, vec2 c, float r) { vec2 d = (p - c) * vec2(SA, 1.0); return exp(-dot(d, d) / (r * r)); }
float ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }

// the ember's path through each era, as drawn in the artwork (local coordinates)
vec2 path(float s, int i) {
  if (s < 0.5) {
    vec2 P[6] = vec2[6](vec2(.17, .62), vec2(.27, .42), vec2(.42, .26), vec2(.60, .20), vec2(.77, .19), vec2(.95, .38));
    return P[i];
  } else if (s < 1.5) {
    vec2 P[6] = vec2[6](vec2(.255, .335), vec2(.36, .30), vec2(.50, .25), vec2(.64, .18), vec2(.74, .17), vec2(.85, .20));
    return P[i];
  }
  vec2 P[6] = vec2[6](vec2(.575, .32), vec2(.62, .27), vec2(.68, .21), vec2(.74, .16), vec2(.81, .11), vec2(.885, .085));
  return P[i];
}

// a streak that races along a polyline: a bright head and a fading trail behind it
float comet(vec2 p, float s, float head, float trail, float w) {
  vec2 ap = p * vec2(SA, 1.0);
  float best = 1e9, bt = 0.0, acc = 0.0, total = 0.0;
  for (int i = 0; i < 5; i++) total += length((path(s, i + 1) - path(s, i)) * vec2(SA, 1.0));
  for (int i = 0; i < 5; i++) {
    vec2 a = path(s, i) * vec2(SA, 1.0), b = path(s, i + 1) * vec2(SA, 1.0);
    vec2 ba = b - a;
    float L = length(ba);
    float t = clamp(dot(ap - a, ba) / (L * L), 0.0, 1.0);
    float d = length(ap - a - ba * t);
    if (d < best) { best = d; bt = (acc + t * L) / total; }
    acc += L;
  }
  float behind = head - bt;
  float tail = behind >= 0.0 ? 1.0 - smoothstep(0.0, trail, behind) : 0.0;
  // the head: find its position and add a hot core
  float hd = 1e9; acc = 0.0;
  for (int i = 0; i < 5; i++) {
    vec2 a = path(s, i) * vec2(SA, 1.0), b = path(s, i + 1) * vec2(SA, 1.0);
    float L = length(b - a);
    float u = (head * total - acc) / L;
    if (u >= 0.0 && u <= 1.0) hd = length(ap - mix(a, b, u));
    acc += L;
  }
  return tail * exp(-best * best / (w * w)) + 1.8 * exp(-hd * hd / (w * w * 2.2));
}

// a shooting star in the night sky of an era
float meteor(vec2 p, float s, vec2 lo, vec2 hi, float period) {
  float k = floor(T / period + s * 0.37);
  float ph = fract(T / period + s * 0.37) / 0.3; // streaks for the first 30% of the period
  if (ph > 1.0) return 0.0;
  vec2 start = lo + (hi - lo) * vec2(h1(vec2(k, s)), h1(vec2(s, k + 0.3)));
  vec2 dir = normalize(vec2(-1.0, 0.42));
  vec2 ap = p * vec2(SA, 1.0), a = start * vec2(SA, 1.0);
  vec2 head = a + dir * 0.75 * ph;
  vec2 d = ap - head;
  float along = -dot(d, dir), across = length(d + dir * along);
  if (along < 0.0 || along > 0.22) return exp(-dot(d, d) / 0.00012);
  return (1.0 - along / 0.22) * exp(-across * across / 0.00006) * (1.0 - ph * 0.5);
}

vec3 scene(vec2 uv) {
  float band = clamp(floor(uv.y * 3.0), 0.0, 2.0);
  float s = 2.0 - band;
  vec2 p = vec2(uv.x, uv.y * 3.0 - band);
  vec2 q = p;
  float gain = 1.0;
  vec3 add = vec3(0.0);
  vec3 EMB = vec3(1.0, 0.52, 0.16);

  if (s < 0.5) {
    // FIRELIGHT: the first campfire, the cave, the first harvest
    float fire = blob(p, vec2(.175, .68), .16);
    float torch = blob(p, vec2(.385, .25), .07);
    float f = max(fire, torch);
    q += f * vec2(0.004 * sin(T * 11.0 + p.y * 70.0), 0.012 * sin(T * 14.0 + p.x * 90.0));
    gain *= 1.0 + f * 0.7 * (n2(vec2(p.x * 40.0, T * 9.0)) - 0.35);
    if (p.x > 0.7 && p.y > 0.58) q.x += 0.006 * sin(p.y * 30.0 + T * 2.6 + p.x * 24.0) * smoothstep(0.58, 0.95, p.y); // wheat in the wind
    add += vec3(1.0, 0.8, 0.5) * blob(p, vec2(.955, .40), .09) * (0.25 + 0.2 * sin(T * 1.7)); // the sun breathing
    add += vec3(0.9, 0.9, 1.0) * meteor(p, s, vec2(.05, .03), vec2(.33, .2), 2.6);
  } else if (s < 1.5) {
    // STARS TO SILICON: telescope, steam train on the viaduct, the first computers
    vec2 R0 = vec2(.352, .405), R1 = vec2(.662, .530);
    float off = mix(-0.32, 0.34, fract(T / 6.0));
    if (inRect(p, R0, R1)) {
      vec2 src = p - vec2(off, 0.0);
      q = inRect(src, R0, R1) ? src : vec2(p.x, p.y - 0.1); // the train, or the hills behind it
    }
    // steam from the stack, blown back along the train
    float sx = 0.395 + off;
    if (sx > R0.x && sx < R1.x) {
      for (int i = 0; i < 6; i++) {
        float age = fract(T * 0.95 + float(i) / 6.0);
        vec2 c = vec2(sx - age * 0.13, 0.39 - age * 0.17);
        float r = 0.025 + age * 0.06;
        add += vec3(0.78, 0.8, 0.86) * blob(p, c, r) * (1.0 - age) * (0.55 + 0.5 * n2(p * 60.0 + T));
      }
      add += vec3(1.0, 0.85, 0.45) * blob(p, vec2(0.371 + off, 0.455), 0.03) * 1.2; // headlamp
    }
    if (inRect(p, vec2(.44, .74), vec2(.63, 1.0))) q.x += 0.004 * sin(p.y * 90.0 - T * 6.0); // the river
    if (inRect(p, vec2(.69, .48), vec2(.79, .74))) {
      float on = h1(floor(p * vec2(90.0, 50.0)) + floor(T * 3.0));
      gain *= lum(img(s, p)) > 0.45 ? (on > 0.45 ? 1.6 : 0.35) : 1.0; // blinking panel lamps
    }
    if (inRect(p, vec2(.885, .60), vec2(.97, .73))) q.y = 0.60 + fract((p.y - 0.60) / 0.13 + T * 0.4) * 0.13; // terminal scroll
    if (inRect(p, vec2(.88, .26), vec2(1.0, .58))) gain *= 0.7 + 0.7 * step(0.35, h1(floor(p * 160.0) + floor(T * 1.5))); // city windows
    add += vec3(1.0, 0.7, 0.3) * blob(p, vec2(.855, .17), .05) * (0.4 + 0.35 * sin(T * 3.0)); // the bulb
    add += vec3(0.9, 0.9, 1.0) * meteor(p, s, vec2(.15, .03), vec2(.6, .18), 3.1);
  } else {
    // GREEN CITY TO ORBIT: the terrace, the launch, the Earth from orbit
    float ph = fract(T / 8.0);
    float launch = smoothstep(0.22, 1.0, ph);
    float lift = launch * launch * 0.75;
    if (inRect(p, vec2(.528, 0.0), vec2(.588, .44))) {
      vec2 src = vec2(p.x, p.y + lift);
      // below the rocket's old base, the flame column
      q = src.y > 0.43 ? vec2(p.x, 0.43 - fract((src.y - 0.43) * 6.0) * 0.06) : src;
      gain *= 1.0 + 0.6 * launch * n2(vec2(p.x * 80.0, p.y * 30.0 - T * 20.0));
    }
    add += vec3(1.0, 0.75, 0.3) * blob(p, vec2(.557, .60), .12) * (0.25 + 0.5 * launch) * (0.7 + 0.3 * n2(vec2(T * 12.0, 0.0)));
    if (inRect(p, vec2(.33, .03), vec2(.72, .33))) q.x += 0.004 * sin(T * 0.9 + p.y * 30.0); // clouds
    gain *= 1.0 + 0.6 * (blob(p, vec2(.105, .18), .05) + blob(p, vec2(.115, .86), .06)) * (n2(vec2(T * 7.0, p.y)) - 0.4); // lanterns
    // a craft racing along its orbit just above the Earth's limb
    float a = mix(3.85, 4.6, fract(T / 4.0));
    vec2 C = vec2(2.45, 1.25);
    vec2 ship = C + 1.16 * vec2(cos(a), sin(a));
    vec2 ap = p * vec2(SA, 1.0);
    float d = length(ap - ship);
    float r = length(ap - C);
    float ang = atan(ap.y - C.y, ap.x - C.x);
    float behind = a - ang;
    float trail = (behind > 0.0 && behind < 0.25) ? (1.0 - behind / 0.25) * exp(-pow(r - 1.16, 2.0) / 0.00005) : 0.0;
    add += vec3(0.75, 0.9, 1.0) * (1.6 * exp(-d * d / 0.00009) + trail);
    add += vec3(1.0, 0.85, 0.4) * blob(p, vec2(.885, .085), .03) * (0.8 + 0.6 * sin(T * 4.0)); // the new star
    add += vec3(0.9, 0.9, 1.0) * meteor(p, s, vec2(.72, .03), vec2(.98, .28), 2.3);
  }

  // the ember, racing from one era's beginning to its end
  float head = fract(T / 3.4 + s * 0.31) * 1.25;
  add += EMB * comet(p, s, head, 0.28, 0.012) * 1.3;

  vec3 col = img(s, q) * gain + add;
  // stars twinkle wherever the sky is dark
  float l = lum(col);
  if (l > 0.35 && lum(img(s, p + vec2(0.01, 0.0))) < 0.2) col *= 0.6 + 0.8 * n2(p * 300.0 + T * 4.0);
  return col;
}

vec2 cellUV(vec2 c) { return CAM.xy + (c + 0.5) / GRID * CAM.zw; }

void main() {
  vec2 c = vec2(gl_FragCoord.x - 0.5, GRID.y - gl_FragCoord.y + 0.5);
  vec3 col = scene(cellUV(c));
  float l = lum(col);
  float gx = lum(scene(cellUV(c + vec2(1, 0)))) - lum(scene(cellUV(c - vec2(1, 0))));
  float gy = lum(scene(cellUV(c + vec2(0, 1)))) - lum(scene(cellUV(c - vec2(0, 1))));
  float code = 0.0;
  if (length(vec2(gx, gy)) > 0.3 && l > 0.1 && l < 0.85) {
    float a = atan(abs(gy), abs(gx));
    code = a < 0.39 ? 1.0 : a > 1.18 ? 2.0 : (gx * gy > 0.0 ? 3.0 : 4.0); // vertical, horizontal, rising, falling
  }
  // lift the night-time artwork so it reads as glyphs, then cut it to eight tones
  col = pow(max(col, 0.0), vec3(0.78)) * 1.12;
  col = floor(clamp(col, 0.0, 1.0) * 11.0 + 0.5) / 11.0; // twelve tones
  o = vec4(col, code / 8.0);
}`;

export const GLYPH_FS = `#version 300 es
precision highp float;
uniform sampler2D CELLS;
uniform sampler2D GLYPHS;
uniform vec2 GRID;
uniform vec2 RES;
uniform float CELL; // device px per cell
uniform float NG;   // glyph slots in the atlas
uniform float T;
out vec4 o;
float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, RES.y - gl_FragCoord.y);
  vec2 cell = floor(px / CELL);
  if (cell.x >= GRID.x || cell.y >= GRID.y) { o = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec4 d = texelFetch(CELLS, ivec2(cell.x, GRID.y - 1.0 - cell.y), 0);
  vec3 col = d.rgb;
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  int code = int(d.a * 8.0 + 0.5);
  float slot;
  if (code > 0) slot = 39.0 + float(code);
  else {
    float lv = floor(clamp(l * 1.15 + 0.06, 0.0, 0.999) * 10.0);
    // each cell picks among four glyphs of the same weight, and changes its mind now and then
    float v = floor(h1(cell + floor(T * 0.9 + h1(cell.yx) * 9.0)) * 4.0);
    slot = lv * 4.0 + v;
  }
  vec2 f = fract(px / CELL);
  float m = texture(GLYPHS, vec2((slot + f.x) / NG, f.y)).a;
  // a dark block of the cell's colour with a bright glyph on it: the picture is drawn in characters
  // the block carries the picture; the glyph is a brighter mark on it
  vec3 bg = col * 0.85;
  vec3 fg = min(vec3(1.0), mix(col, vec3(1.0), 0.2) * 1.35 + 0.05);
  // the artwork sits behind the page, so it is dimmed a little overall
  o = vec4(mix(bg, fg, m) * 0.82, 1.0);
}`;
