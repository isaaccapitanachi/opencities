// California Memorial Stadium at UC Berkeley: the concrete oval of 1923 with its arches, the benches that climb from the field to the rim, and the field with plain lines.
// The plan and every height are read from the public domain USGS 3DEP laser scan of 2021. Arches and colors follow openly licensed photos on Wikimedia Commons. The press box of 2012 is only a simple shape, and the words and logos on the field are left out.
// Drawn from the middle of the bowl, at the height of the field. Angles run counterclockwise from east. Meters.
//   node site/scripts/art/berkeley-memorial-stadium.mjs OUT.glb
// With --ground it also cuts the map's ground open under the stands, because the hill behind the eastern half would come up through the seats.
import { readFileSync, writeFileSync } from "node:fs";
import { masonry } from "./masonry.mjs";

const out = process.argv[2], { PI, abs, atan2, cos, floor, hypot, max, min, round, sin } = Math;
if (!out) throw new Error("Say where to save it: node site/scripts/art/berkeley-memorial-stadium.mjs OUT.glb");
const k = masonry(), { s } = k, WALL = "concrete #cfcbc0", TRIM = "stone #dad6cc", STEP = "concrete #b5afa3", DARK = "stone #35332f", GLASS = "glass #3b4a55", WHITE = "paint #e6e8e6", STEEL = "metal #a4a8a9", GRAY = "paint #a7b0b6", LETTER = "paint #75889c";
const BENCH = ["paint #cfa54c", "paint #c89b45", "paint #b9853f", "paint #a87240"], TURF = "dull #3f7a3c", TURF2 = "dull #48863f", LINE = "paint #eef0ee", NAVY = "dull #22345c", GOLD = "dull #e0ab2f";
// Every five degrees: where the outer rim stands, where the stands begin, and how high the ground outside is.
const RIM = [97.3, 94.3, 91.6, 89.2, 87.2, 85.6, 84.4, 83.5, 83.1, 83.2, 83.7, 84.7, 86.3, 88.2, 90.5, 93.1, 95.9, 98.8, 101.8, 104.6, 107.2, 109.4, 111, 112.2, 112.8, 113.1, 113.2, 113.2, 113.2, 113.1, 112.8, 112.2, 111, 109.2, 106.8, 104.2, 101.7, 98.7, 95.8, 93.3, 91.2, 89.5, 88.3, 87.6, 87.3, 87.3, 87.8, 88.8, 90.2, 92.3, 95, 98.2, 101.4, 103.8, 106.6, 109.3, 111.7, 113.4, 114.5, 115, 115.1, 115, 114.9, 114.8, 114.6, 114.1, 113.2, 111.6, 109.5, 106.8, 103.7, 100.5];
const INNER = [49.8, 47.4, 45.2, 43.1, 41.1, 39.3, 37.9, 37, 36.8, 37.1, 37.9, 38.9, 40.1, 41.4, 43, 44.9, 47.1, 49.8, 52.9, 56.2, 59.5, 62.5, 64.9, 66.6, 67.7, 68.4, 68.8, 69.1, 69.2, 69, 68.1, 66.6, 64.3, 61.6, 58.7, 55.8, 53.2, 50.8, 48.7, 46.9, 45.3, 44.1, 43.2, 42.6, 42.4, 42.4, 42.8, 43.5, 44.5, 45.9, 47.5, 49.5, 51.7, 54.2, 57.1, 60.3, 63.4, 66.4, 68.7, 70.2, 70.9, 71, 70.7, 70.3, 69.8, 69, 67.7, 65.6, 62.8, 59.5, 56, 52.7];
const read = (list, deg) => { const t = (((deg % 360) + 360) % 360) / 5, i = floor(t), f = t - i, n = list.length, [a, b, c, d] = [-1, 0, 1, 2].map((q) => list[(i + q + n) % n]); return b + (f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))) / 2; };
const rad = (deg) => (deg * PI) / 180, polar = (deg, r, y) => [r * cos(rad(deg)), y, -r * sin(rad(deg))];
const LOW = 1.6, HIGH = 20.3, ROWS = 42, near = (deg, at) => abs(((deg - at + 540) % 360) - 180);
/** Turns the field's own axes, along it and toward the press box, into the map's. */
const AXIS = 131.8, MIDDLE = [-0.4, -2.1], spot = (u, v, y) => { const a = rad(AXIS), c = cos(a), d = sin(a); return [MIDDLE[0] + u * c - v * d, y, -(MIDDLE[1] + u * d + v * c)]; };
const flat = (m, u0, u1, v0, v1, y) => s.quad(m, spot(u0, v0, y), spot(u1, v0, y), spot(u1, v1, y), spot(u0, v1, y));

// ---- The field ----
const HALF = 54.86, SIDE = 24.38;
for (let d = 0; d < 360; d += 3) s.tri(TURF, [0, 0.05, 0], polar(d, read(INNER, d), 0.05), polar(d + 3, read(INNER, d + 3), 0.05));
flat(NAVY, -HALF - 3.2, HALF + 3.2, -SIDE - 3.2, SIDE + 3.2, 0.12);
for (const e of [-1, 1]) flat(NAVY, -23, 23, e > 0 ? SIDE + 3 : -SIDE - 9, e > 0 ? SIDE + 9 : -SIDE - 3, 0.12);
flat(LINE, -HALF - 0.2, HALF + 0.2, -SIDE - 1.4, SIDE + 1.4, 0.19);
for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) flat(j ? TURF : TURF2, -45.7 + i * 9.144 + j * 4.572, -45.7 + i * 9.144 + (j + 1) * 4.572, -SIDE, SIDE, 0.26);
for (const e of [-1, 1]) flat(GOLD, min(e * 45.8, e * HALF), max(e * 45.8, e * HALF), -SIDE, SIDE, 0.26);
for (let i = 0; i <= 20; i++) flat(LINE, -45.72 + i * 4.572 - 0.08, -45.72 + i * 4.572 + 0.08, -SIDE, SIDE, 0.33);
for (let i = 1; i < 100; i++) if (i % 5) for (const v of [-6.1, 6.1, -SIDE + 0.5, SIDE - 0.5]) flat(LINE, -45.72 + i * 0.9144 - 0.05, -45.72 + i * 0.9144 + 0.05, v - 0.3, v + 0.3, 0.33);
for (const e of [-1, 1]) { const bar = (a, b, w) => s.bar("paint #e3c23a", spot(...a), spot(...b), w); bar([e * (HALF + 1.8), 0, 0], [e * (HALF + 1.8), 0, 3.05], 0.3); bar([e * (HALF + 1.8), 0, 3], [e * HALF, 0, 3.05], 0.25); bar([e * HALF, -2.82, 3.05], [e * HALF, 2.82, 3.05], 0.16); for (const v of [-2.82, 2.82]) bar([e * HALF, v, 3.05], [e * HALF, v, 10.7], 0.12); }

// ---- The stands ----
// Each end has a tunnel to the field. Gray covers lie over the seats on both sides of the southeastern one.
const TUNNELS = [132.6, 311], half = (deg) => 3.4 / rad(1) / read(INNER, deg), N = 240, D = 360 / N;
const rowAt = (deg, t, y) => polar(deg, read(INNER, deg) + (read(RIM, deg) - read(INNER, deg)) * t, y), height = (t) => LOW + (HIGH - LOW) * (0.94 * t + 0.06 * t * t);
/** The big plain C in the northeastern stands: across from its middle in meters, and how far up. */
const letter = (deg, t) => { const u = -rad(((deg - 41.8 + 540) % 360) - 180) * 66, v = (t - 0.24) / 0.54; if (abs(u) > 12 || v < 0 || v > 1) return false; const left = u < -6, bar = v < 0.23 || v > 0.77, tip = u > 6.3 && (v < 0.36 || v > 0.64), corner = abs(u) > 9.6 && (v < 0.09 || v > 0.91); return (left || bar || tip) && !corner; };
for (let i = 0; i < N; i++) {
  const a = i * D, b = a + D, m = a + D / 2, tunnel = TUNNELS.some((t) => near(m, t) < 3.1), cover = near(m, 311) < 13.5 && near(m, 311) > 3.1;
  // The newer seats of the southeast are golden, and the northwestern benches are brown.
  const shade = max(0, min(3, round(1.5 - 1.7 * cos(rad(m - 311)) + ((i * 7) % 3) * 0.25 - 0.25)));
  s.quad(WALL, polar(a, read(INNER, a), 0), polar(a, read(INNER, a), LOW + 0.9), polar(b, read(INNER, b), LOW + 0.9), polar(b, read(INNER, b), 0));
  if (tunnel) continue;
  if (cover) { s.quad(GRAY, rowAt(b, 0.02, LOW + 1), rowAt(a, 0.02, LOW + 1), rowAt(a, 1, HIGH + 0.7), rowAt(b, 1, HIGH + 0.7)); continue; }
  for (let r = 0; r < ROWS; r++) {
    const t = r / ROWS, u = (r + 1) / ROWS, q = t + 0.55 / ROWS, y = height(u) - 0.42, y0 = height(t) - 0.42, m2 = letter(m, (t + u) / 2) ? LETTER : BENCH[shade];
    s.quad(STEP, rowAt(b, t, y0), rowAt(a, t, y0), rowAt(a, t, y), rowAt(b, t, y));
    s.quad(STEP, rowAt(b, t, y), rowAt(a, t, y), rowAt(a, q, y), rowAt(b, q, y));
    s.quad(m2, rowAt(b, q, y), rowAt(a, q, y), rowAt(a, q, y + 0.42), rowAt(b, q, y + 0.42));
    s.quad(m2, rowAt(b, q, y + 0.42), rowAt(a, q, y + 0.42), rowAt(a, u, y + 0.42), rowAt(b, u, y + 0.42));
  }
}
// Aisles run up between the benches.
for (let i = 0; i < 64; i++) {
  const deg = i * 5.625 + 1.4; if (near(deg, 311) < 14 || TUNNELS.some((t) => near(deg, t) < 5)) continue;
  const w = (t) => 0.6 / rad(1) / (read(INNER, deg) + (read(RIM, deg) - read(INNER, deg)) * t);
  for (let j = 0; j < 6; j++) { const [t, u] = [j / 6, (j + 1) / 6]; s.quad("concrete #c9c4b8", rowAt(deg + w(t), t, height(t) + 0.12), rowAt(deg - w(t), t, height(t) + 0.12), rowAt(deg - w(u), u, height(u) + 0.12), rowAt(deg + w(u), u, height(u) + 0.12)); }
}
/** A block over the stands or beside them, between two angles and two distances from the middle. */
function block(m, a, b, r0, r1, y0, y1, n = max(1, round(abs(b - a) / 2.5))) {
  for (let i = 0; i < n; i++) {
    const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, R0 = (d) => (typeof r0 === "function" ? r0(d) : r0), R1 = (d) => (typeof r1 === "function" ? r1(d) : r1);
    s.quad(m, polar(p, R1(p), y0), polar(q, R1(q), y0), polar(q, R1(q), y1), polar(p, R1(p), y1)); s.quad(m, polar(q, R0(q), y0), polar(p, R0(p), y0), polar(p, R0(p), y1), polar(q, R0(q), y1));
    s.quad(m, polar(p, R0(p), y1), polar(p, R1(p), y1), polar(q, R1(q), y1), polar(q, R0(q), y1)); s.quad(m, polar(q, R0(q), y0), polar(q, R1(q), y0), polar(p, R1(p), y0), polar(p, R0(p), y0));
    if (!i) s.quad(m, polar(p, R0(p), y0), polar(p, R1(p), y0), polar(p, R1(p), y1), polar(p, R0(p), y1));
    if (i === n - 1) s.quad(m, polar(q, R1(q), y0), polar(q, R0(q), y0), polar(q, R0(q), y1), polar(q, R1(q), y1));
  }
}
const stand = (t) => (d) => read(INNER, d) + (read(RIM, d) - read(INNER, d)) * t;
// The exits halfway up: a dark opening under a small landing.
for (const deg of [118, 147, 160, 175, 192, 206, 220, 234, 248, 264, 280, 293]) { const w = 2.1 / rad(1) / 74; block(STEP, deg - w * 2.1, deg + w * 2.1, stand(0.34), stand(0.4), height(0.34) - 0.5, height(0.34) + 0.12); block(DARK, deg - w * 0.7, deg + w * 0.7, stand(0.38), stand(0.5), height(0.36), height(0.38) + 2); block(STEP, deg - w, deg + w, stand(0.37), stand(0.5), height(0.38) + 2, height(0.38) + 2.35); }
for (const t of TUNNELS) {
  const w = 3.1; s.quad(STEP, rowAt(t + w, 0, 0.06), rowAt(t - w, 0, 0.06), rowAt(t - w, 1, 0.06), rowAt(t + w, 1, 0.06));
  for (const e of [-1, 1]) for (let j = 0; j < 8; j++) { const [p, q] = [j / 8, (j + 1) / 8], d = t + e * w, quad = [rowAt(d, p, 0), rowAt(d, q, 0), rowAt(d, q, height(q)), rowAt(d, p, height(p))]; s.quad(WALL, ...(e > 0 ? quad : quad.reverse())); }
  // A deck covers the upper part of the tunnel, and more benches stand on it.
  block(STEP, t - w - 0.9, t + w + 0.9, stand(0.3), stand(1), 6.4, 7.2); block(DARK, t - w, t + w, stand(0.32), stand(0.36), 0, 6.4);
  for (let r = 13; r < ROWS; r++) { const y = height((r + 1) / ROWS), m = t > 200 ? GRAY : BENCH[3]; block(r % 2 ? STEP : m, t - w - 0.9, t + w + 0.9, stand(r / ROWS), stand((r + 1) / ROWS), y - 0.7, y, 2); }
}

// ---- The rim, and the outer wall where the ground is lower ----
block(TRIM, 0, 360, (d) => read(RIM, d) - 0.1, (d) => read(RIM, d) + 0.35, HIGH - 0.4, HIGH + 1.05, 120);
block(STEP, 0, 360, (d) => read(RIM, d) - 0.4, (d) => read(RIM, d) + 1.6, HIGH - 0.9, HIGH - 0.3, 120);
const FROM = 96, TO = 309, OUT = 1.7, walls = [];
{ // Bays of about ten meters along the wall.
  let total = 0; const step = 0.25, at = []; for (let d = FROM; d <= TO; d += step) { at.push([total, d]); const [p, q] = [polar(d, read(RIM, d) + OUT, 0), polar(d + step, read(RIM, d + step) + OUT, 0)]; total += hypot(q[0] - p[0], q[2] - p[2]); }
  const n = round(total / 9.6), ang = (l) => at.reduce((b, c) => (abs(c[0] - l) < abs(b[0] - l) ? c : b))[1];
  for (let i = 0; i < n; i++) walls.push([ang((total * i) / n), ang((total * (i + 1)) / n)]);
}
const side = (a, b) => { const p = polar(a, read(RIM, a) + OUT, 0), q = polar(b, read(RIM, b) + OUT, 0), L = hypot(q[0] - p[0], q[2] - p[2]), t = [(q[0] - p[0]) / L, (q[2] - p[2]) / L], m = [(p[0] + q[0]) / 2, (p[2] + q[2]) / 2]; return { long: L, at: (u, y, d = 0) => [m[0] + t[0] * u - t[1] * d, y, m[1] + t[1] * u + t[0] * d] }; };
walls.forEach(([a, b], i) => {
  const f = side(a, b), H = f.long / 2 + 0.03, m = (a + b) / 2, single = i % 4 === 3, w = single ? 1.75 : 2.3, top = single ? 14 : 14.8, gate = near(m, TUNNELS[0]) < 5.2;
  const dark = (h, d) => k.pane(DARK, f, h.u0, h.u1, h.y0, h.y1, d);
  k.wall(WALL, f, -H, H, -4, 6.7, 0.18, gate ? [] : [{ u0: -1.25, u1: 1.25, y0: 1.7, y1: 5.2, deep: 0.9, fill: dark }]);
  k.mould(TRIM, f, -H, H, [[0.18, 6.35], [0.34, 6.45], [0.34, 6.8], [0, 6.85]]);
  k.wall(WALL, f, -H, H, 6.7, 17.6, 0, gate ? [] : [{ u0: -w, u1: w, y0: 7.2, y1: top, deep: 1.1, arch: true, fill: (h, d) => { k.pane(GLASS, f, h.u0, h.u1, 9.9, h.y1, d); k.pane(DARK, f, h.u0, h.u1, h.y0, 9.9, d); k.block(TRIM, f, h.u0, h.u1, 9.7, 10.1, d, d + 0.3); for (const e of [-0.4, 0.4]) k.block(DARK, f, e * w - 0.05, e * w + 0.05, 10.1, h.y1 - 0.3, d, d + 0.08); } }]);
  if (gate) return void k.pane(WALL, f, -H, H, 17.6, HIGH + 1.2, 0);
  // Wedge-shaped stones around the arch, a sill or a balcony below it, and the ledges that run all along.
  k.hoop(TRIM, f, [0, top - w], [[w + 0.95, 0], [w + 0.95, 0.12], [w, 0.12], [w, -0.1]], 18, 0, 0.5);
  for (const e of [-1, 1]) k.block(TRIM, f, e > 0 ? w : -w - 0.95, e > 0 ? w + 0.95 : -w, 7, top - w, 0, 0.12);
  k.block(TRIM, f, -0.35, 0.35, top - 0.1, top + 1.15, 0, 0.3);
  if (single) { k.block(TRIM, f, -w - 0.9, w + 0.9, 6.7, 7.1, 0, 1.3); k.block(TRIM, f, -w - 0.8, w + 0.8, 8, 8.15, 1.05, 1.2); k.row(TRIM, f, -w - 0.8, w + 0.8, 0.35, 0.14, 7.1, 8, 1.07, 1.18); for (const e of [-1.6, 1.6]) k.block(TRIM, f, e - 0.2, e + 0.2, 5.8, 6.7, 0, 0.9); }
  k.mould(TRIM, f, -H, H, [[0, 17.3], [0.18, 17.4], [0.18, 17.75], [0.05, 17.8], [0.05, 18.7], [0.3, 18.9], [0.62, 19.1], [0.66, 19.55], [0, 19.7]]);
  k.row(TRIM, f, -H, H, 0.8, 0.3, 18.5, 18.85, 0, 0.32); k.pane(WALL, f, -H, H, 19.6, HIGH + 1.2, -0.1); k.block(TRIM, f, -H, H, HIGH + 1.05, HIGH + 1.35, -1.6, 0.05);
  if (i % 2 && near(m, 224) > 41) s.bar(STEEL, f.at(-H, 19, -0.6), f.at(-H, 31.5, -0.6), 0.16);
});
// Thin joints that make the lower wall look like blocks.
walls.forEach(([a, b]) => { const f = side(a, b), H = f.long / 2; for (let y = 2.4; y < 6.3; y += 0.72) for (const [p, q] of [[-H, -1.3], [1.3, H]]) k.pane("concrete #aaa69b", f, p, q, y, y + 0.06, 0.19); for (const y of [15.9, 16.6]) k.pane("concrete #b3afa4", f, -H, H, y, y + 0.05, 0.01); });

// ---- The two Memorial Arches ----
for (const [n, deg] of TUNNELS.entries()) {
  const w = 8.2 / rad(1) / read(RIM, deg), f = side(deg - w, deg + w), H = f.long / 2, D1 = 2.2, base = n ? 14 : -4;
  k.wall(WALL, f, -H, H, base, 27, D1, n ? [] : [{ u0: -3.3, u1: 3.3, y0: 1.5, y1: 14.6, deep: 3.4, arch: true, fill: (h, d) => { k.pane(DARK, f, h.u0, h.u1, h.y0, h.y1, d); for (let i = 0; i < 12; i++) k.block(STEEL, f, -3.1 + i * 0.56, -3.04 + i * 0.56, 1.5, 5.5, d + 1.2, d + 1.26); } }]);
  const back = { long: f.long, at: (u, y, d = 0) => f.at(-u, y, -d) }; k.pane(WALL, back, -H, H, HIGH - 1, 27, 1.6);
  for (const e of [-1, 1]) { const p = [f.at(e * H, base, D1), f.at(e * H, base, -1.6), f.at(e * H, 27, -1.6), f.at(e * H, 27, D1)]; s.quad(WALL, ...(e > 0 ? p : p.reverse())); }
  k.block(TRIM, f, -H - 0.3, H + 0.3, 27, 27.9, -1.9, D1 + 0.35); k.block(TRIM, f, -H - 0.15, H + 0.15, 21.2, 21.8, -1.7, D1 + 0.25); k.block(TRIM, f, -H + 1, H - 1, 22.7, 26.1, D1 - 0.05, D1 + 0.1);
  if (!n) { k.hoop(TRIM, f, [0, 11.3], [[4.4, D1], [4.4, D1 + 0.16], [3.3, D1 + 0.16], [3.3, D1 - 0.1]], 24, 0, 0.5); for (const e of [-1, 1]) k.block(TRIM, f, e > 0 ? 3.3 : -4.4, e > 0 ? 4.4 : -3.3, 1.6, 11.3, D1, D1 + 0.16); }
}
// The scoreboard behind the northwestern arch faces the field.
{ const f = side(TUNNELS[0] - 4, TUNNELS[0] + 4), back = { long: f.long, at: (u, y, d = 0) => f.at(-u, y, -d) }; k.block("paint #2c3136", back, -7.6, 7.6, 22.4, 30.4, 2.6, 4); k.block("lamp #3d4a58", back, -7, 7, 23, 29.8, 4, 4.05); }

// ---- The press box, the lights and the poles ----
const A = 185.5, B = 262, PR = [[185, 84], [195, 78], [205, 74.6], [215, 72.4], [225, 72.3], [235, 73.8], [245, 77], [255, 81.6], [262, 86.5]], edge = (d) => { for (let i = 1; i < PR.length; i++) if (d <= PR[i][0]) { const [a, b] = [PR[i - 1], PR[i]], t = (d - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * t; } return 86.5; };
const wide = (e) => (d) => edge(d) + e;
block(WHITE, A, B, wide(0), wide(16), 30.2, 31.1); block(WHITE, A, B, wide(14), wide(23.3), 26.2, 27);
block(WHITE, A, B, wide(1.6), wide(20.5), 24.6, 25.4); block(WHITE, A, B, wide(3.5), wide(20), 19.6, 20.6);
block(GLASS, A + 0.6, B - 0.6, wide(4), wide(15.5), 25.4, 30.2); block(GLASS, A + 0.6, B - 0.6, wide(6), wide(19.5), 20.6, 24.6);
for (let d = A + 0.6; d < B; d += 3.17) { s.bar(WHITE, polar(d, edge(d) + 3.9, 25.4), polar(d, edge(d) + 3.9, 30.2), 0.22); s.bar(STEEL, polar(d, edge(d) + 23, 26.3), polar(d, edge(d) + 15.6, 30.2), 0.2); s.bar(STEEL, polar(d, edge(d) + 23, 26.3), polar(d, edge(d) + 17, 18), 0.25); }
for (const [a, b] of [[195, 199], [250, 254.5]]) block(WHITE, a, b, wide(6), wide(12), 31.1, 32.2);
for (const deg of [186.5, 199, 212, 224, 236, 249, 261]) s.bar(TRIM, polar(deg, edge(deg) + 17.5, -1), polar(deg, edge(deg) + 17.5, 20), 1.1);
const pole = (x, y) => { const a = rad(125), b = rad(215), e = x * cos(a) + y * cos(b), n = x * sin(a) + y * sin(b); return [e, n]; };
for (const [x, y] of [[-66, -83.5], [-11, -89], [30, -84.5], [81, -66.5]]) { const [e, n] = pole(x, y), d = (atan2(-n, -e)); s.bar(STEEL, [e, 19.5, -n], [e, 40, -n], 0.5); for (let j = 0; j < 4; j++) { const c = [e + 0.5 * cos(d), 33.5 + j * 1.6, -(n + 0.5 * sin(d))], t = [-sin(d) * 1.7, 0, -cos(d) * 1.7]; s.bar("lamp #f4f1e4", [c[0] - t[0], c[1], c[2] - t[2]], [c[0] + t[0], c[1], c[2] + t[2]], 0.5); } }
writeFileSync(out, k.save());

if (process.argv.includes("--ground")) {
  // The cut runs 4 m inside the outer rim, hidden under the top rows.
  const FIELD = 123.9, [lat, lon] = [37.871018, -122.250743], file = new URL("../../../places/us/berkeley/place.json", import.meta.url), place = JSON.parse(readFileSync(file, "utf8")), name = "California Memorial Stadium";
  const edge = Array.from({ length: 48 }, (_, i) => { const [e, , south] = polar(i * 7.5, read(RIM, i * 7.5) - 4, 0); return [lat - south / 111320, lon + e / (111320 * cos(rad(lat)))].map((v) => round(v * 1e6) / 1e6); });
  place.pits = [...(place.pits ?? []).filter((p) => p.name !== name), { name, edge, floor: [edge.map((q) => [...q, FIELD - 0.1])] }];
  writeFileSync(file, `${JSON.stringify(place, null, 2)}\n`);
}
