import{s as xt,r as Se,b as wt,p as kt,P as zt,S as Pt,g as Et,f as At,V as $,B as Bt,C as ct,a as Tt,t as qt,c as St,d as R,l as Mt,e as Ut}from"./cap-CGR2T8kQ.js";import{O as _t}from"./OrbitControls-CqYvzNB1.js";import{s as Gt}from"./show-CzAfRBv9.js";const Lt=`// A tree of rays a pixel: at glass each ray goes on as two, the brighter at once and the other from a stack. All
// faces are flat and nothing is left to chance, so there is no noise. What the bolt gives is gathered along the way.

const BLADES = 14;
const BOXES = 6;
const LONG = 10; // coarse pieces of a bolt
const DEEP = 10; // rays put by, at most
const NEVER = 1e9;

struct Blade {
  ball: vec4f, // its middle and how far it reaches
  axis: vec4f, // the way it runs, and how many faces
  // its planes, four at a time and a component at a time: x, y, z of the normal, then how far out
  four: array<array<vec4f, 4>, 2>,
};
fn normalOf(i: i32, f: i32) -> vec3f {
  let k = f >> 2u;
  let c = f & 3;
  return vec3f(B[i].four[k][0][c], B[i].four[k][1][c], B[i].four[k][2][c]);
}
struct Bolt { // a bolt that is showing
  tree: vec4f, // its first node and the one after its last, then how far the leader has come and how bright it is
  fire: vec4f, // how far down the stroke coming up has got, how bright, how bright its branches, and where its channel's nodes end
};
struct Box { c: vec4f, u: vec4f, v: vec4f }; // a lamp: its middle and power, its halves across and up (and colour in the w's)
struct Scene {
  bolts: array<Bolt, 2>,
  shine: array<vec4f, 2>, // how bright each is on the whole
  box: array<Box, BOXES>,
  long: array<vec4f, 40>, // LONG * 2 of them, only those alight, first: from and how bright, to and 1 over its length squared
};
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<uniform> B: array<Blade, BLADES>;
@group(0) @binding(2) var<uniform> S: Scene;
@group(0) @binding(3) var<storage, read> nodes: array<vec4f>;
@group(0) @binding(4) var<storage, read> pieces: array<vec4f>;

@group(0) @binding(11) var noises: texture_2d<f32>;
@group(0) @binding(12) var rep: sampler;
// the bolts' light on the floor, a layer a bolt: what comes by way of glass, in its colours, and what comes straight
@group(0) @binding(14) var floors: texture_2d_array<f32>;
@group(0) @binding(15) var slant: sampler;
@group(0) @binding(5) var seen: texture_2d<f32>;
struct Marks { count: atomic<u32>, pad0: u32, pad1: u32, pad2: u32, at: array<u32> };
@group(0) @binding(6) var<storage, read_write> marks: Marks;
@group(0) @binding(7) var<storage, read_write> more: array<array<vec4f, 3>>;
@group(0) @binding(8) var<storage, read_write> asked: array<u32, 8>;
struct Marked { count: u32, pad0: u32, pad1: u32, pad2: u32, at: array<u32> };
@group(0) @binding(9) var<storage, read> listed: Marked;
@group(0) @binding(10) var<storage, read> found: array<array<vec4f, 3>>;

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

fn hash2(p: vec2f) -> f32 {
  let q = fract(p * vec2f(0.1031, 0.11369));
  let r = q + dot(q, q.yx + 19.19);
  return fract((r.x + r.y) * r.x);
}
// noise, 32 of its largest cells to a repeat: four octaves in x, one alone in y and in z
fn noise(p: vec2f, level: f32) -> vec3f { return textureSampleLevel(noises, rep, p / 32.0, level).xyz; }

var<private> tally: vec3f; // legs, boxes, pieces (for a look at the cost)

// ---- the bolt ----

// how near a ray comes to a piece: the distance, and where along the ray
fn near(o: vec3f, d: vec3f, a: vec3f, b: vec3f) -> vec2f {
  let e = b - a;
  let w = o - a;
  let ee = max(dot(e, e), 1e-9);
  let de = dot(d, e);
  let den = ee - de * de;
  var s = 0.0;
  if (den > 1e-9) { s = clamp((dot(w, e) - de * dot(w, d)) / den, 0.0, 1.0); }
  let q = a + e * s;
  let t = dot(q - o, d);
  return vec2f(length(o + d * t - q), t);
}

// the bolt's own light along a ray, from \`from\` before its start: (the hot core, the skin of light round it)
fn core(o: vec3f, d: vec3f, far: f32, before: f32, strong: f32) -> vec2f {
  let inv = 1.0 / select(d, vec3f(1e-7), abs(d) < vec3f(1e-7));
  var best = vec2f(0.0);
  for (var k = 0; k < 2; k++) {
    let bolt = S.bolts[k];
    if (bolt.fire.y + bolt.tree.w < 0.002) { continue; }
    var n = u32(bolt.tree.x);
    let end = u32(select(bolt.fire.w, bolt.tree.y, strong > P.tune.x));
    for (var guard = 0; guard < 600 && n < end; guard++) {
      tally.y += 1.0;
      let lo = nodes[n * 2u];
      let hi = nodes[n * 2u + 1u];
      let t0 = (lo.xyz - o) * inv;
      let t1 = (hi.xyz - o) * inv;
      let a = min(t0, t1);
      let b = max(t0, t1);
      let into = max(max(a.x, a.y), max(a.z, 0.0));
      let out = min(min(b.x, b.y), min(b.z, far));
      if (into > out) {
        n = u32(lo.w);
        continue;
      }
      if (hi.w >= 0.0) {
        let first = u32(hi.w) >> 3u;
        let many = u32(hi.w) & 7u;
        for (var i = first; i < first + many; i++) {
          tally.z += 1.0;
          let A = pieces[i * 2u];
          let Z = pieces[i * 2u + 1u];
          let g = near(o, d, A.xyz, Z.xyz);
          if (g.y < 0.0 || g.y > far) { continue; }
          let main = A.w > 0.0;
          let lum = abs(A.w);
          var glow = bolt.fire.y * smoothstep(bolt.fire.x - 0.04, bolt.fire.x + 0.02, Z.w) * select(bolt.fire.z * lum, 1.0, main);
          if (Z.w < bolt.tree.z) { glow += bolt.tree.w * select(lum * 1.5, 1.0, main) * (0.10 + exp((Z.w - bolt.tree.z) * 45.0)); }
          if (glow < 0.001) { continue; }
          let r = P.bolt.x * select(0.25 + 0.6 * sqrt(lum), 1.0, main);
          let px = (before + g.y) * P.size.z * 0.55;
          let w = sqrt(r * r + px * px);
          best.x = max(best.x, glow * exp(-g.x * g.x / (w * w)) * r / w);
          best.y = max(best.y, glow * exp(-g.x / (r * 3.5 + px)) * sqrt(lum));
        }
        n = u32(lo.w);
      } else {
        n = n + 1u;
      }
    }
  }
  return best;
}

// what the haze shows of it along a ray: mist throws light mostly forward, so a point
// passed at a distance d adds about 1/d^2, and a piece a difference of arctangents (1/d would make it asinhs)
fn haze(o: vec3f, d: vec3f, far: f32) -> f32 {
  var sum = 0.0;
  let many = i32(P.glow.z);
  for (var i = 0; i < many; i++) {
    let A = S.long[i * 2];
    let Z = S.long[i * 2 + 1].xyz;
    let wa = A.xyz - o;
    let wz = Z - o;
    let pa = wa - d * dot(wa, d);
    let e = (wz - d * dot(wz, d)) - pa;
    let l = max(length(e), 1e-4);
    let u = e / l;
    let t = -dot(pa, u);
    let off = sqrt(max(dot(pa, pa) - t * t, 0.0) + P.glow.y * P.glow.y);
    let mid = 0.5 * dot(wa + wz, d);
    let dm = length(0.5 * (pa + pa + e)) + P.glow.y;
    // (an arctangent of a sort: only to leave out what is behind the start or past the end)
    let y = vec2f(far - mid, mid) / dm;
    let part = dot(y * inverseSqrt(y * y + vec2f(1.0)), vec2f(0.5));
    sum += A.w * part * atan2(l * off, off * off - t * (l - t)) / off * length(Z - A.xyz) / l;
  }
  return sum;
}

// its light on a surface (either side of one, when \`thin\`)
// and what a wiped face, rough one way, throws of it toward \`r\`
fn lit(p: vec3f, n: vec3f, thin: bool, r: vec3f, across: vec3f) -> vec2f {
  var sum = 0.0;
  var sheen = 0.0;
  let s1 = 1.0 / P.dust.w;
  let many = i32(P.glow.z);
  for (var i = 0; i < many; i++) {
    let A = S.long[i * 2];
    let Z = S.long[i * 2 + 1].xyz;
    let e = Z - A.xyz;
    let k = clamp(dot(p - A.xyz, e) / dot(e, e), 0.2, 0.8);
    let v = A.xyz + e * k - p;
    let rr = dot(v, v) + 0.02;
    let c = dot(n, v) / sqrt(rr);
    if (thin) {
      // the nearest of it to the ray, and how far off that is: much less matters across the marks than along them
      let g = near(p, r, A.xyz, Z);
      if (g.y > 0.0) {
        let q = A.xyz + e * clamp(dot(p + r * g.y - A.xyz, e) / dot(e, e), 0.0, 1.0) - (p + r * g.y);
        let x = dot(q, across);
        let off = (dot(q, q) - 0.93 * x * x) / (g.y * g.y + 0.05);
        sheen += A.w * exp(-off * s1 * s1) / (1.0 + g.y);
      }
    }
    sum += A.w * length(e) * select(max(c, 0.0), abs(c), thin) / rr;
  }
  return vec2f(sum, sheen);
}

// ---- the room ----

fn back(d: vec3f) -> vec3f {
  let up = max(d.y, 0.0);
  let side = exp(-up * 5.0);
  return P.back.rgb * (0.25 + 0.75 * exp(-up * 1.8)) + P.back2.rgb * side * (0.4 + 0.6 * smoothstep(-0.9, 0.9, -d.z + 0.3 * d.x));
}

// the lamps of the studio, seen only in things
fn lamps(o: vec3f, d: vec3f) -> vec3f {
  var sum = vec3f(0.0);
  for (var i = 0; i < BOXES; i++) {
    let b = S.box[i];
    if (b.c.w <= 0.0) { continue; }
    let n = normalize(cross(b.u.xyz, b.v.xyz));
    let t = dot(b.c.xyz - o, n) / dot(d, n);
    if (t < 0.0) { continue; }
    let q = o + d * t - b.c.xyz;
    let x = dot(q, b.u.xyz) / dot(b.u.xyz, b.u.xyz);
    let y = dot(q, b.v.xyz) / dot(b.v.xyz, b.v.xyz);
    let soft = P.room.x;
    let m = smoothstep(1.0, 1.0 - soft, abs(x)) * smoothstep(1.0, 1.0 - soft, abs(y));
    let fall = 0.35 + 0.65 * (0.5 + 0.5 * y);
    sum += b.c.w * m * fall * mix(vec3f(1.0), vec3f(b.u.w, b.v.w, 1.0), 1.0);
  }
  return sum;
}

// ---- the glass ----

struct Hit { t: f32, blade: i32, face: i32 };

fn pick(v: vec4f, m: f32) -> i32 { return select(select(select(3, 2, v.z == m), 1, v.y == m), 0, v.x == m); }

fn glass(o: vec3f, d: vec3f, mask: u32, last: i32, lastFace: i32) -> Hit {
  var h = Hit(NEVER, -1, -1);
  let count = i32(P.room.y);
  for (var i = 0; i < count; i++) {
    let within = ((mask >> u32(i)) & 1u) == 1u;
    if (!within) {
      if (i == last) { continue; }
      let ball = B[i].ball;
      let m = ball.xyz - o;
      let along = dot(m, d);
      if (dot(m, m) - along * along > ball.w * ball.w || along < -ball.w || along - ball.w > h.t) { continue; }
    }
    let a0 = B[i].four[0];
    let b0 = B[i].four[1];
    let da = a0[0] * d.x + a0[1] * d.y + a0[2] * d.z;
    let db = b0[0] * d.x + b0[1] * d.y + b0[2] * d.z;
    let ta = (a0[3] - a0[0] * o.x - a0[1] * o.y - a0[2] * o.z) / da;
    let tb = (b0[3] - b0[0] * o.x - b0[1] * o.y - b0[2] * o.z) / db;
    if (within) {
      var va = select(vec4f(NEVER), max(ta, vec4f(0.0)), da > vec4f(1e-6));
      var vb = select(vec4f(NEVER), max(tb, vec4f(0.0)), db > vec4f(1e-6));
      if (i == last) {
        va = select(va, vec4f(NEVER), vec4i(0, 1, 2, 3) == vec4i(lastFace));
        vb = select(vb, vec4f(NEVER), vec4i(4, 5, 6, 7) == vec4i(lastFace));
      }
      let v = min(va, vb);
      let t = min(min(v.x, v.y), min(v.z, v.w));
      if (t < h.t) {
        let c = pick(v, t);
        h = Hit(t, i, select(c + 4, c, va[c] == t));
      }
    } else {
      let na = select(vec4f(-NEVER), ta, da < vec4f(0.0));
      let nb = select(vec4f(-NEVER), tb, db < vec4f(0.0));
      let fa = select(vec4f(NEVER), ta, da > vec4f(0.0));
      let fb = select(vec4f(NEVER), tb, db > vec4f(0.0));
      let n = max(na, nb);
      let f = min(fa, fb);
      let t0 = max(max(n.x, n.y), max(n.z, n.w));
      let t1 = min(min(f.x, f.y), min(f.z, f.w));
      if (t0 < t1 && t0 > 0.0 && t0 < h.t) {
        let c = pick(n, t0);
        h = Hit(t0, i, select(c + 4, c, na[c] == t0));
      }
    }
  }
  return h;
}

// how far a point of a face is from the nearest edge of it
fn toEdge(p: vec3f, i: i32, n: vec3f) -> f32 {
  var best = NEVER;
  for (var k = 0; k < 2; k++) {
    let q = B[i].four[k];
    let c = q[0] * n.x + q[1] * n.y + q[2] * n.z;
    let t = (q[3] - q[0] * p.x - q[1] * p.y - q[2] * p.z) * inverseSqrt(max(vec4f(1.0) - c * c, vec4f(1e-4)));
    let v = select(t, vec4f(NEVER), c > vec4f(0.9999));
    best = min(best, min(min(v.x, v.y), min(v.z, v.w)));
  }
  return max(best, 0.0);
}

fn fresnel(c: f32, eta: f32) -> f32 { // eta: from over to
  let s2 = eta * eta * (1.0 - c * c);
  if (s2 >= 1.0) { return 1.0; }
  let ct = sqrt(1.0 - s2);
  let a = (eta * c - ct) / (eta * c + ct);
  let b = (c - eta * ct) / (c + eta * ct);
  return 0.5 * (a * a + b * b);
}

// ---- the floor ----

struct Floor { n: vec3f, rough: f32, tone: f32, wet: f32 };
fn ground(p: vec2f, px: f32) -> Floor {
  let turn = mat2x2f(P.tile.y, P.tile.z, -P.tile.z, P.tile.y);
  let q = turn * p / P.tile.x;
  let id = floor(q);
  let f = abs(fract(q) - 0.5);
  let seam = (0.5 - max(f.x, f.y)) * P.tile.x;
  let line = 1.0 - smoothstep(P.tile.w - px * 0.7, P.tile.w + px * 0.7, seam);
  let line2 = line * min(1.0, 2.0 * P.tile.w / px);
  let tilt = (vec2f(hash2(id + 3.1), hash2(id + 17.7)) - 0.5) * P.floor.w;
  let pool = noise(p * 0.35 + 4.0, log2(px * 6.0)).x;
  let fine = noise(p * 3.0 + 20.0, log2(px * 48.0)).x;
  let dry = smoothstep(0.35, 0.65, pool * 0.75 + fine * 0.3);
  var g: Floor;
  let wave = (noise(p * 1.3, log2(px * 20.0)).yz - 0.5) * P.floor.w * 0.5;
  g.n = normalize(vec3f(tilt.x + wave.x, 1.0, tilt.y + wave.y));
  g.rough = mix(P.floor.y, P.floor.z, dry) + line2 * 0.1;
  g.wet = (1.0 - 0.75 * line2) * mix(1.0, 0.72, dry);
  g.tone = (0.6 + 0.8 * fine) * (1.0 - 0.8 * line2);
  return g;
}

// ---- all of it ----

struct Out {
  @location(0) seen: vec4f, // what is seen outright (and how far off the first thing is)
  @location(1) mirrored: vec4f, // what the floor mirrors there, unblurred; 1 where it is the floor
  @location(2) aux: vec4f, // how far off what it mirrors is, how strongly, how roughly, how far to the floor
};

fn pixel(at: vec2f) -> Out {
  var out: Out;
  var name = 0; // of what the ray met first, to tell neighbours apart
  let uv = (at / P.size.xy * 2.0 - 1.0) * vec2f(1.0, -1.0);
  var o = P.eye.xyz;
  var d = normalize(P.fore.xyz + P.right.xyz * uv.x + P.up.xyz * uv.y);
  let first = d;
  var mask = 0u;
  var last = -1;
  var face = -1;
  var thr = vec3f(1.0);
  var been = 0.0;
  var depth = 0;
  var mirror = false; // has been turned back by something, so it may see the lamps
  var sum = vec3f(0.0);
  var onFloor = false;
  var plain = vec3f(0.0); // what was seen before the floor took over
  var away = vec2f(0.0); // light times distance, and light
  var floorT = 0.0;

  var so: array<vec4f, DEEP>;
  var sd: array<vec4f, DEEP>;
  var st: array<vec4f, DEEP>;
  var si: array<vec4i, DEEP>;
  var top = 0;
  let most = i32(P.room.z);
  let cut = P.room.w;
  let ior = P.glass.x;

  for (var step = 0; step < most; step++) {
    tally.x += 1.0;
    var h = glass(o, d, mask, last, face);
    let inside = mask != 0u;
    var far = h.t;
    var what = select(0, 1, h.blade >= 0);
    if (!inside && d.y < -1e-5) {
      let t = -o.y / d.y;
      if (t > 1e-4 && t < far) { far = t; what = 2; }
    }
    let reach = min(far, 80.0);
    var got = vec3f(0.0);
    // the bolt along the way
    let c = core(o, d, reach, been, max(thr.x, thr.z));
    got += P.hot.rgb * c.x + P.skin.rgb * c.y;
    if (inside) {
      let soak = exp(-P.tint.rgb * reach);
      got *= sqrt(soak);
      sum += thr * got;
      away += dot(thr * got, vec3f(1.0)) * vec2f(been - floorT + reach * 0.5, 1.0);
      thr *= soak;
    } else {
      if (P.glow.x > 0.0 && depth < 4 && max(thr.x, thr.z) > P.tune.y) { got += P.haze.rgb * haze(o, d, reach); }
      sum += thr * got;
      away += dot(thr * got, vec3f(1.0)) * vec2f(been - floorT + min(reach, 12.0) * 0.5, 1.0);
    }
    if (onFloor && away.y == 0.0) { away = vec2f(min(reach, 14.0), 1.0) * 0.004; } // (so that where it is all but dark there is a distance too)
    been += reach;
    var go = false; // does this ray go on
    if (step < 2 && !onFloor) {
      name = (name * 7 + select(0, (h.blade + 1) * 13 + h.face + 1, what == 1) + select(0, 5, what == 2)) % 1021;
    }

    let p = o + d * far;
    var n = vec3f(0.0, 1.0, 0.0);
    var across = vec3f(1.0, 0.0, 0.0);
    var ends = false; // between two blades that overlap there is no face
    if (what == 1) {
      n = normalOf(h.blade, h.face);
      ends = mask != 0u && (mask ^ (1u << u32(h.blade))) != 0u;
      if (inside) { n = -n; }
      across = normalize(cross(n, B[h.blade].axis.xyz));
    }
    var gets = vec2f(0.0);
    var mapped = 0.0; // a place on the floor that the maps of its light cover
    if (what == 2) {
      let q = abs(p.xz) / P.maps.x;
      mapped = smoothstep(1.0, 0.8, max(q.x, q.y));
    }
    if (what != 0 && !ends && mapped < 1.0 && max(thr.x, thr.z) > P.tune.z) { gets = lit(p, n, what == 1, reflect(d, n), across); }

    if (what == 0) {
      var sky = back(d);
      if (mirror) { sky += lamps(o, d); }
      sum += thr * sky;
      away += dot(thr * sky, vec3f(1.0)) * vec2f(been - floorT, 1.0);
    } else if (what == 2) {
      let px = been * P.size.z / max(-d.y, 0.05);
      let g = ground(p.xz, px);
      let fog = exp(-been * P.back.w);
      var light = gets.x * (1.0 - mapped) * P.lit.rgb + P.lamp.rgb * 0.02;
      if (mapped > 0.0) {
        let at = p.xz / P.maps.x * 0.5 + 0.5;
        let flat = normalize(d.xz);
        let s1 = vec2f(-flat.y, flat.x) * been * P.size.z / P.maps.x * 0.5;
        let s2 = flat * px / P.maps.x * 0.5;
        for (var k = 0; k < 2; k++) {
          let much = S.shine[k].x;
          if (much < 0.002) { continue; }
          let m = textureSampleGrad(floors, slant, at, i32(select(P.maps.y, P.maps.z, k == 1)), s1, s2);
          light += mapped * much * (m.a * P.lit.rgb + m.rgb * pow(max(m.g, 1e-4) * 8.0, P.maps.w - 1.0) * P.thrown.rgb);
        }
      }
      sum += thr * (light * P.floor.x * g.tone * fog + back(normalize(vec3f(d.x, 0.0, d.z))) * (1.0 - fog));
      let cosi = max(-d.y, 0.0);
      let f = (P.lamp.w + (1.0 - P.lamp.w) * pow(1.0 - cosi, 5.0)) * g.wet * fog;
      let r = reflect(d, g.n);
      if (depth == 0) {
        // from here on it is the floor's picture that is drawn, and left to be blurred
        onFloor = true;
        plain = sum;
        sum = vec3f(0.0);
        away = vec2f(0.0);
        floorT = been;
        out.aux = vec4f(0.0, f, g.rough, been);
        // (one pixel in four: it is blurred anyway)
        if (((u32(at.x) | u32(at.y)) & 1u) == 1u) {
          out.seen = vec4f(plain, f32(name));
          out.mirrored = vec4f(0.0);
          return out;
        }
      } else {
        thr *= f;
      }
      o = p;
      d = normalize(vec3f(r.x, abs(r.y), r.z));
      last = -1;
      face = -1;
      mirror = true;
      go = true;
    } else {
      let bit = 1u << u32(h.blade);
      let to = mask ^ bit;
      if (ends) {
        // from one blade into another: all one glass
        o = p;
        mask = to;
        last = h.blade;
        face = h.face;
        go = true;
      } else {
        let eta = select(1.0 / ior, ior, inside);
        // the edges are ground, and catch light
        let px = been * P.size.z;
        let e = toEdge(p, h.blade, select(n, -n, inside));
        let bevel = P.glass.z;
        let cover = clamp((bevel + 0.5 * px - e) / px, 0.0, 1.0) * min(1.0, 2.0 * bevel / px + 0.15);
        // dust and wipe marks on the faces, long along the blade
        let ax = B[h.blade].axis.xyz;
        let bx = across;
        let fuv = vec2f(dot(p, ax), dot(p, bx)) + f32(h.blade) * 3.7 + f32(h.face) * 1.9;
        let smear = noise(fuv * vec2f(0.8, 5.0), log2(been * P.size.z * 80.0)).x;
        let marks = smoothstep(0.45, 0.8, smear);
        let dust = P.dust.x * (0.25 + 1.6 * marks);
        if (max(thr.x, thr.z) > P.tune.z) {
          let near = gets.x;
          sum += thr * (P.lit.rgb * near * (dust + cover * P.glass.w) + P.sheen.rgb * gets.y * (0.015 + 0.25 * marks * marks));
          sum += thr * P.lamp.rgb * cover * P.dust.y * (0.3 + 0.7 * abs(n.y));
          away += dot(thr * P.lit.rgb * near * (dust + cover * P.glass.w), vec3f(1.0)) * vec2f(been - floorT, 1.0);
        }
        // the wiped places hold a little of the lamps' light too
        let key = abs(dot(n, vec3f(0.35, 0.8, 0.48)));
        sum += thr * P.lamp.rgb * P.tune.w * (0.12 + marks) * (0.15 + key * key);
        thr *= 1.0 - 0.75 * cover;
        // the faces are not quite flat
        let bend = (noise(fuv * vec2f(0.5, 1.7), 0.0).yz - 0.5) * P.dust.z;
        let nb = normalize(n + ax * bend.x + bx * bend.y);
        let cb = max(dot(-d, nb), 1e-4);
        var f = fresnel(cb, eta);
        if (!inside) { f = f + (1.0 - f) * P.glass.y * (0.6 + 0.8 * marks); }
        let into = refract(d, nb, eta);
        let back = reflect(d, nb);
        let turned = dot(into, into) < 0.5;
        if (turned) { f = 1.0; }
        var rd = back;
        if (dot(rd, n) < 1e-4) { rd = normalize(rd + n * (1e-3 - dot(rd, n))); }
        let tr = thr * f;
        let tt = thr * (1.0 - f);
        let big = f > 0.5;
        // the brighter goes on now, the other waits
        let wr = max(tr.x, max(tr.y, tr.z));
        let wt = max(tt.x, max(tt.y, tt.z));
        if (big) {
          if (wt > cut && top < DEEP) {
            so[top] = vec4f(p, been); sd[top] = vec4f(into, 0.0); st[top] = vec4f(tt, 0.0);
            si[top] = vec4i(i32(to), h.blade, h.face, (depth + 1) * 2 + select(0, 1, mirror));
            top++;
          }
          d = rd; thr = tr; mirror = true;
        } else {
          if (wr > cut && top < DEEP) {
            so[top] = vec4f(p, been); sd[top] = vec4f(rd, 0.0); st[top] = vec4f(tr, 0.0);
            si[top] = vec4i(i32(mask), h.blade, h.face, (depth + 1) * 2 + 1);
            top++;
          }
          d = into; thr = tt; mask = to;
        }
        o = p;
        last = h.blade;
        face = h.face;
        go = true;
      }
    }
    depth++;
    if (go && max(thr.x, max(thr.y, thr.z)) < cut) { go = false; }
    if (!go) {
      if (top == 0) { break; }
      top--;
      o = so[top].xyz;
      been = so[top].w;
      d = sd[top].xyz;
      thr = st[top].xyz;
      mask = u32(si[top].x);
      last = si[top].y;
      face = si[top].z;
      depth = si[top].w >> 1u;
      mirror = (si[top].w & 1) == 1;
    }
  }
  if (P.eye.w > 1.5) {
    out.seen = vec4f(tally / vec3f(26.0, 600.0, 200.0), 1.0);
    out.mirrored = vec4f(0.0);
    out.aux = vec4f(0.0);
    return out;
  }
  if (onFloor) {
    out.seen = vec4f(plain, f32(name));
    out.mirrored = vec4f(min(sum, vec3f(60.0)), 1.0);
    out.aux.x = away.x / max(away.y, 1e-5);
  } else {
    out.seen = vec4f(min(sum, vec3f(200.0)), f32(name));
    out.mirrored = vec4f(0.0);
    out.aux = vec4f(0.0);
  }
  return out;
}

@fragment
fn frag(@builtin(position) at: vec4f) -> Out { return pixel(at.xy); }

// ---- more rays where edges are ----

@compute @workgroup_size(8, 8)
fn gather(@builtin(global_invocation_id) id: vec3u) {
  let size = vec2u(P.size.xy);
  if (id.x >= size.x || id.y >= size.y) { return; }
  let p = vec2i(id.xy);
  let hi = vec2i(size) - 1;
  let mid = textureLoad(seen, p, 0);
  var edge = false;
  for (var k = 0; k < 4; k++) {
    let o = vec2i(select(0, select(-1, 1, k == 1), k < 2), select(0, select(-1, 1, k == 3), k > 1));
    if (textureLoad(seen, clamp(p + o, vec2i(0), hi), 0).a != mid.a) { edge = true; }
  }
  if (edge) {
    let i = atomicAdd(&marks.count, 1u);
    if (i < arrayLength(&marks.at)) { marks.at[i] = id.x | (id.y << 16u); }
  }
}
@compute @workgroup_size(1)
fn count() {
  let n = min(atomicLoad(&marks.count), arrayLength(&marks.at));
  asked[0] = (n + 63u) / 64u;
  asked[1] = 1u;
  asked[2] = 1u;
  asked[4] = n;
  asked[5] = 1u;
  asked[6] = u32(P.size.x) * 0u;
  asked[7] = 0u;
}
@compute @workgroup_size(64)
fn mend(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= min(atomicLoad(&marks.count), arrayLength(&marks.at))) { return; }
  let m = marks.at[id.x];
  let p = vec2f(f32(m & 0xffffu), f32(m >> 16u)) + 0.5;
  let n = i32(P.sheen.w);
  var a = vec4f(0.0);
  var b = vec4f(0.0);
  var c = vec4f(0.0);
  for (var i = 0; i < n; i++) {
    let x = fract(0.5 + f32(i + 1) * vec2f(0.7548777, 0.5698403));
    let o = pixel(p + x - 0.5);
    a += o.seen;
    b += o.mirrored;
    c += o.aux;
  }
  more[id.x] = array<vec4f, 3>(a / f32(n), b / f32(n), c / f32(n));
}
struct Spot { @builtin(position) at: vec4f, @location(0) @interpolate(flat, either) i: u32 };
@vertex
fn spot(@builtin(vertex_index) i: u32) -> Spot {
  let m = listed.at[i];
  let p = (vec2f(f32(m & 0xffffu), f32(m >> 16u)) + 0.5) / P.size.xy * 2.0 - 1.0;
  return Spot(vec4f(p.x, -p.y, 0.0, 1.0), i);
}
@fragment
fn blend(s: Spot) -> Out {
  let f = found[s.i];
  return Out(f[0], f[1], f[2]);
}

// ---- the light on the floor, worked out once for each bolt ----

struct Bake {
  turn: u32, // which lot of photons this is
  size: u32, // of the map
  each: f32, // what a photon is worth, over a texel's area
  power: f32, // the whole bolt's
  bends: f32, // of a colour from the next: how far the glass's index goes from one end to the other
  ripple: f32, // how uneven the faces are to this light
  wide: f32, // of a hot place
  many: f32, // of them
  hot: array<vec4f, 12>, // where the bolt touches glass, and how strong there
};
@group(0) @binding(16) var<uniform> K: Bake;
@group(0) @binding(17) var<storage, read_write> tallied: array<atomic<u32>>;
@group(0) @binding(18) var made: texture_storage_2d<rgba16float, write>;
@group(0) @binding(19) var<storage, read> done: array<u32>;
@group(0) @binding(20) var sharp: texture_2d<f32>;

fn scramble(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
fn unit01(v: u32) -> f32 { return f32(v >> 8u) / 16777216.0; }

fn insideOf(p: vec3f) -> u32 {
  var mask = 0u;
  for (var i = 0; i < i32(P.room.y); i++) {
    var all = true;
    for (var k = 0; k < 2; k++) {
      let q = B[i].four[k];
      if (any(q[0] * p.x + q[1] * p.y + q[2] * p.z > q[3])) { all = false; }
    }
    if (all) { mask |= 1u << u32(i); }
  }
  return mask;
}

@compute @workgroup_size(64)
fn photons(@builtin(global_invocation_id) id: vec3u) {
  let index = id.x + K.turn * 1048576u;
  var seed = scramble(index ^ 0x5bd1e995u);
  // (spread evenly over where they start, which way they go and what colour they are)
  let hot = K.hot[min(u32(unit01(index * 3679390609u) * K.many), u32(K.many) - 1u)];
  let z = unit01(index * 2700274805u) * 2.0 - 1.0;
  let turn = unit01(index * 2313257605u) * 6.2831853;
  let r = sqrt(max(1.0 - z * z, 0.0));
  var d = vec3f(r * cos(turn), z, r * sin(turn));
  let j0 = scramble(seed + 1u);
  let j1 = scramble(j0);
  let j2 = scramble(j1);
  var o = hot.xyz + (vec3f(unit01(j0), unit01(j1), unit01(j2)) * 2.0 - 1.0) * K.wide;
  o.y = max(o.y, 0.02);
  let hue = unit01(index * 3152041523u);
  let ior = P.glass.x + (hue - 0.5) * K.bends;
  let colour = max(vec3f(1.0 - 2.0 * hue, 1.0 - abs(2.0 * hue - 1.0), 2.0 * hue - 1.0), vec3f(0.0)) * vec3f(4.0, 2.0, 4.0);
  var mask = insideOf(o);
  var last = -1;
  var face = -1;
  var w = hot.w;
  var met = 0;
  for (var step = 0; step < 14; step++) {
    let h = glass(o, d, mask, last, face);
    let inside = mask != 0u;
    if (!inside && d.y < -1e-5 && -o.y / d.y < h.t) {
      if (met == 0) { return; }
      let p = o + d * (-o.y / d.y);
      let at = (p.xz / P.maps.x * 0.5 + 0.5) * f32(K.size);
      if (any(at < vec2f(0.0)) || any(at >= vec2f(f32(K.size)))) { return; }
      let q = vec2u(at);
      let i = (q.y * K.size + q.x) * 4u;
      atomicAdd(&tallied[i], u32(w * 256.0 * colour.x));
      atomicAdd(&tallied[i + 1u], u32(w * 256.0 * colour.y));
      atomicAdd(&tallied[i + 2u], u32(w * 256.0 * colour.z));
      atomicAdd(&tallied[i + 3u], 256u);
      return;
    }
    if (h.blade < 0) { return; }
    if (inside) { w *= exp(-dot(P.tint.rgb, vec3f(0.333)) * h.t); }
    if (w < 0.01) { return; }
    o = o + d * h.t;
    last = h.blade;
    face = h.face;
    let to = mask ^ (1u << u32(h.blade));
    if (mask != 0u && to != 0u) {
      mask = to;
      continue;
    }
    met++;
    var n = normalOf(h.blade, h.face);
    if (inside) { n = -n; }
    let ax = B[h.blade].axis.xyz;
    let bx = normalize(cross(n, ax));
    let fuv = vec2f(dot(o, ax), dot(o, bx)) + f32(h.blade) * 3.7 + f32(h.face) * 1.9;
    let bend = (noise(fuv * vec2f(0.5, 1.7), 0.0).yz - 0.5) * P.dust.z + (noise(fuv * vec2f(0.7, 1.3) + 5.0, 1.0).yz - 0.5) * K.ripple;
    let nb = normalize(n + ax * bend.x + bx * bend.y);
    let eta = select(1.0 / ior, ior, inside);
    var f = fresnel(max(dot(-d, nb), 1e-4), eta);
    if (!inside) { f = f + (1.0 - f) * P.glass.y; }
    let into = refract(d, nb, eta);
    seed = scramble(seed);
    if (dot(into, into) < 0.5 || unit01(seed) < f) {
      d = reflect(d, nb);
      if (dot(d, n) < 1e-4) { d = normalize(d + n * (1e-3 - dot(d, n))); }
    } else {
      d = into;
      mask = to;
    }
  }
}

// the photons of each texel and as many round it as it takes to be sure
@compute @workgroup_size(8, 8)
fn settle(@builtin(global_invocation_id) id: vec3u) {
  let size = i32(K.size);
  let p = vec2i(id.xy);
  if (p.x >= size || p.y >= size) { return; }
  var sum = vec4f(0.0);
  var area = 0.0;
  for (var r = 0; r <= 9; r++) {
    for (var y = -r; y <= r; y++) {
      for (var x = -r; x <= r; x++) {
        if (max(abs(x), abs(y)) != r || x * x + y * y > r * r + r) { continue; }
        let q = p + vec2i(x, y);
        if (any(q < vec2i(0)) || any(q >= vec2i(size))) { continue; }
        let i = u32(q.y * size + q.x) * 4u;
        sum += vec4f(f32(done[i]), f32(done[i + 1u]), f32(done[i + 2u]), f32(done[i + 3u])) / 256.0;
        area += 1.0;
      }
    }
    if (r > 0 && sum.a > 60.0) { break; }
  }
  // (nothing so hot that it is all one sees)
  textureStore(made, p, vec4f(min(sum.rgb / area * K.each, vec3f(2.2)), textureLoad(sharp, p, 0).r));
}

// what comes to the floor with no glass in the way
@compute @workgroup_size(8, 8)
fn open(@builtin(global_invocation_id) id: vec3u) {
  let p = vec2u(id.xy);
  if (p.x >= K.size || p.y >= K.size) { return; }
  var seed = scramble(p.x + p.y * K.size);
  let o = vec3f((f32(p.x) + 0.5) / f32(K.size) * 2.0 - 1.0, 0.0, (f32(p.y) + 0.5) / f32(K.size) * 2.0 - 1.0) * P.maps.x + vec3f(0.0, 1e-3, 0.0);
  var sum = 0.0;
  let each = 24u;
  for (var i = 0u; i < u32(K.many) * each; i++) {
    let hot = K.hot[i / each];
    let j1 = scramble(seed);
    let j2 = scramble(j1);
    seed = scramble(j2);
    let at = hot.xyz + (vec3f(unit01(j1), unit01(j2), unit01(seed)) * 2.0 - 1.0) * K.wide;
    let v = vec3f(at.x, max(at.y, 0.02), at.z) - o;
    let rr = dot(v, v);
    let d = v / sqrt(rr);
    let h = glass(o, d, 0u, -1, -1);
    if (h.t * h.t < rr) { continue; }
    sum += hot.w * max(d.y, 0.0) / (rr + 0.03);
  }
  textureStore(made, p, vec4f(sum * K.power / (K.many * f32(each))));
}
`,re=10,pe=6,at=10,ot=6,rt=7,S=1024,st=1<<20,Me=["size","eye","right","up","fore","bolt","hot","skin","glow","haze","lit","lamp","back","back2","room","glass","tint","dust","sheen","floor","tile","tune","maps","thrown"],Ot=`struct Params {
${Me.map(k=>`  ${k}: vec4f,`).join(`
`)}
};
`,e={seed:5,cell:.07,eta:4.5,rho:2,forks:4,sparks:60,stray:.22,core:.0075,hot:20,hotTone:"#ffc27a",skin:.7,skinTone:"#ff7a1e",branches:.5,haze:.011,hazeTone:"#ff8a35",hazeNear:.28,shine:1.05,shineTone:"#ff9a48",ior:1.5,coat:.12,bevel:.008,bevelShine:.35,bevelLamp:.5,tint:"#1d2126",soak:.35,dust:.03,waves:.012,veil:.022,sheen:1.4,sheenWide:.16,edgeRays:2,lampPower:2.4,lampTone:"#bcd2ff",lampSoft:.5,back:"#0b0f16",backLow:"#0e131c",fog:.012,caustics:14,castTone:"#ffb468",bends:.08,ripple:.14,hots:4,hotWide:.02,crisp:2,reach:9,lots:40,stone:.07,mirror:.45,roughLow:.004,roughHigh:.03,tilt:.004,tile:3.1,seam:.02,fov:34,far:22,high:4.4,lookAt:3.7,sway:10,exposure:1.05,bloom:.1,spread:.85,colour:1.08,grain:.02,vignette:.45,detail:1.6,adapt:!0,rays:16,cutoff:.035,dimFine:.15,dimHaze:.25,dimLit:.15,cost:!1},Rt={seed:[1,99,1],cell:[.04,.2,.005],eta:[2.5,10,.1],rho:[1,4,.1],forks:[0,12,1],sparks:[0,160,1],stray:[0,1,.01],core:[.003,.06,.001],hot:[0,60,.5],skin:[0,6,.05],branches:[0,2,.05],haze:[0,.2,.001],hazeNear:[.01,.5,.005],shine:[0,5,.05],ior:[1,2.2,.01],coat:[0,.6,.01],bevel:[0,.06,.001],bevelShine:[0,4,.05],bevelLamp:[0,6,.05],soak:[0,2,.01],dust:[0,.2,.001],waves:[0,.1,.001],veil:[0,.4,.002],sheen:[0,8,.05],sheenWide:[.02,.6,.01],edgeRays:[0,8,1],lampPower:[0,8,.05],lampSoft:[.02,1,.01],fog:[0,.15,.001],caustics:[0,30,.1],bends:[0,.3,.005],ripple:[0,.4,.005],hots:[1,8,1],crisp:[1,3,.05],hotWide:[.005,.5,.005],reach:[3,20,.5],lots:[1,200,1],stone:[0,.4,.005],mirror:[0,.6,.01],roughLow:[0,.2,.001],roughHigh:[0,.4,.001],tilt:[0,.1,.001],tile:[.5,8,.1],seam:[0,.1,.002],fov:[15,80,1],far:[8,50,.1],high:[.3,14,.1],lookAt:[0,10,.1],sway:[0,60,1],exposure:[.1,4,.01],bloom:[0,.6,.005],spread:[.3,1.2,.01],colour:[0,2,.01],grain:[0,.1,.005],vignette:[0,1.5,.01],detail:[.2,9,.1],rays:[1,60,1],dimFine:[0,1,.01],dimHaze:[0,1,.01],dimLit:[0,1,.01],cutoff:[.001,.1,.001]},it=new Set(["ior","coat","waves","tint","soak","reach","lots","bends","ripple","hots","hotWide","crisp"]),lt=new Set(["hots","seed","cell","eta","rho","forks","sparks","stray"]),qe=[R(-60,-20,.5),R(150,165,.4),R(335,290,.35),R(525,360,.2),R(352,520,.35),R(500,660,.6),R(735,770,.3),R(700,865,.6),R(600,960,.2),[.5,.02,.9]],Ft=[{c:[3,17,-4],u:[7,0,0],v:[0,.6,3.2],power:2.4},{c:[-13,9,3],u:[0,0,3.5],v:[.6,5,0],power:1.2},{c:[13,6,4],u:[0,0,-2.2],v:[-.5,5.5,0],power:1.5},{c:[5,9,17],u:[2.2,0,.3],v:[0,4.5,-1],power:.9},{c:[-9,13,10],u:[3,0,2],v:[.5,1.5,-2.5],power:1.3},{c:[7.6,5.5,-13],u:[.55,0,0],v:[0,3.2,0],power:.4}],_=(k,E=1)=>new ct(k).toArray().map(U=>U*E),me=k=>k*k*(3-2*k),ae=(k,E=0,U=1)=>Math.min(U,Math.max(E,k)),oe=(()=>{const k=Se(21),E=[];let U=1.9,l=0;for(;U<7.6;)E.push({t:U,take:l++%pe,gain:E.length?.55+.45*k():1.25}),U+=E.length%3?.14+.16*k():.5+.5*k();return E})(),Ct=8.6,Nt=async({wrap:k,canvas:E})=>{const U=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!U)throw new Error("WebGPU is not available");const l=await U.requestDevice(),Ue=E.getContext("webgpu"),_e=navigator.gpu.getPreferredCanvasFormat();Ue.configure({device:l,format:_e,alphaMode:"opaque"});const Ge=t=>l.createShaderModule({code:t}),V=(t,c,h,n=!1)=>l.createRenderPipeline({layout:"auto",vertex:{module:t,entryPoint:"vert"},fragment:{module:t,entryPoint:c,targets:h.map(r=>({format:r,blend:n?{color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}}:void 0}))}}),A="rgba16float",se=Ge(Ot+Lt),Le=V(se,"frag",[A,A,A]),Oe=1<<18,K=t=>l.createComputePipeline({layout:"auto",compute:{module:se,entryPoint:t}}),Re=K("gather"),Fe=K("mend"),J=l.createBuffer({size:16+Oe*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),Ce=l.createBuffer({size:Oe*48,usage:GPUBufferUsage.STORAGE}),ve=l.createBuffer({size:32,usage:GPUBufferUsage.INDIRECT|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Ne=K("count"),ft=K("photons"),ut=K("settle"),dt=K("open"),De=l.createRenderPipeline({layout:"auto",vertex:{module:se,entryPoint:"spot"},fragment:{module:se,entryPoint:"blend",targets:[A,A,A].map(t=>({format:t,blend:{color:{srcFactor:"constant",dstFactor:"one-minus-constant"},alpha:{srcFactor:"constant",dstFactor:"one-minus-constant"}}}))},primitive:{topology:"point-list"}}),Q=Ge(Gt),ie=V(Q,"halve",[A]),Ve=V(Q,"join",[A]),Ke=V(Q,"down",[A]),je=V(Q,"up",[A],!0),Ie=V(Q,"frag",[_e]),ee=(t,c=GPUBufferUsage.UNIFORM)=>l.createBuffer({size:t,usage:c|GPUBufferUsage.COPY_DST}),ge=new Float32Array(Me.length*4),F=ee(ge.byteLength),y=(t,...c)=>ge.set(c,Me.indexOf(t)*4),We=wt(),He=kt(We),te=ee(He.byteLength);l.queue.writeBuffer(te,0,He);const N=new Float32Array((6+ot*3+at*4)*4),be=ee(N.byteLength),le=ee(48),j=l.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),ye=(()=>{const[t,c]=[512,32],h=Se(77),n=s=>{const f=Float32Array.from({length:s*s},h),w=new Float32Array(t*t);for(let u=0;u<t;u++)for(let d=0;d<t;d++){const[g,m]=[d/t*s,u/t*s],[i,b]=[Math.floor(g),Math.floor(m)],[o,z]=[me(g-i),me(m-b)],q=(C,M)=>f[M%s*s+C%s];w[u*t+d]=(q(i,b)*(1-o)+q(i+1,b)*o)*(1-z)+(q(i,b+1)*(1-o)+q(i+1,b+1)*o)*z}return w},r=[1,2,4,8].map(s=>n(c*s)),[a,v]=[n(c),n(c)];let x=[r[0].map((s,f)=>.5*s+.25*r[1][f]+.125*r[2][f]+.0625*r[3][f]),a,v];const p=l.createTexture({size:[t,t],format:"rgba8unorm",mipLevelCount:10,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});for(let s=0,f=t;s<10;s++,f>>=1){const w=new Uint8Array(f*f*4);x.forEach((d,g)=>d.forEach((m,i)=>w[i*4+g]=Math.round(m*255))),l.queue.writeTexture({texture:p,mipLevel:s},w,{bytesPerRow:f*4},[f,f]);const u=f>>1;u&&(x=x.map(d=>Float32Array.from({length:u*u},(g,m)=>{const i=m%u*2+Math.floor(m/u)*2*f;return(d[i]+d[i+1]+d[i+f]+d[i+f+1])/4})))}return p.createView()})(),xe=l.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"repeat",addressModeV:"repeat"});let I=[],ce,fe;const P={frame:0,hold:null,pieces:0,grown:0,time:0,scale:1,skies:1,busy:1},Ze=()=>{const t=performance.now(),c=Se(e.seed*101);let h=qe,n;const r=[];I=[];let[a,v]=[0,0];for(let p=0;p<pe;p++){const s=Tt(h,e.seed*31+p,{...e,old:n,keep:n?2:0});n??=s.path;const f=()=>e.core*5,w=[s.pieces.filter(g=>g.main),s.pieces.filter(g=>!g.main)].map(g=>{const m=qt(g,f),i=m.nodes.length/8;for(let b=0;b<i;b++)m.nodes[b*8+3]+=a,m.nodes[b*8+7]>=0&&(m.nodes[b*8+7]+=v*8);return r.push(m),a+=i,v+=m.count,i}),u=St(s,at),d=g=>g.reduce((m,i)=>m+Mt(Ut(i.b,i.a)),0);I.push({from:a-w[0]-w[1],mid:a-w[1],to:a,hot:h.slice(-1-e.hots),chord:d(u),long:u}),h=qe.map((g,m)=>m?g.map((i,b)=>b===1&&m===qe.length-1?i:i+(c()-.5)*2*e.stray):g)}const x=p=>{const s=l.createBuffer({size:p.reduce((w,u)=>w+u.byteLength,0),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});let f=0;for(const w of p)l.queue.writeBuffer(s,f,w),f+=w.byteLength;return s};ce?.destroy(),fe?.destroy(),ce=x(r.map(p=>p.nodes)),fe=x(r.map(p=>p.pieces)),P.pieces=v/pe,P.grown=performance.now()-t,we=ke=null,ne=I.map((p,s)=>s),T=null},B=(t,c)=>l.createBindGroup({layout:t.getBindGroupLayout(0),entries:Object.entries(c).map(([h,n])=>({binding:+h,resource:n instanceof GPUBuffer?{buffer:n}:n}))});let we=null,ke=null;const Ye=7,W=l.createTexture({size:[S,S,pe],format:A,mipLevelCount:Ye,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),Xe=l.createTexture({size:[S,S],format:A,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}),$e=l.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8}),ze=l.createBuffer({size:S*S*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Je=ee(224);let ne=[],T=null;const ht=t=>{if(!T){if(!ne.length)return;T={take:ne.shift(),lot:0};const a=l.createCommandEncoder();a.clearBuffer(ze),l.queue.submit([a.finish()])}const c=I[T.take],h=(a,v,x,p)=>{const s=new ArrayBuffer(224);new Uint32Array(s).set([x,S]);const f=2*e.reach/S,w=c.hot.length;new Float32Array(s).set([4*Math.PI*c.chord/(e.lots*st)/(f*f),c.chord,e.bends,e.ripple,e.hotWide,w],2),c.hot.forEach((g,m)=>new Float32Array(s).set([g[0],Math.max(g[1],.3),g[2],g[1]<.1?.22:1],8+m*4)),l.queue.writeBuffer(Je,0,s);const u=l.createCommandEncoder(),d=u.beginComputePass();d.setPipeline(a),d.setBindGroup(0,B(a,{16:Je,...v})),d.dispatchWorkgroups(...p),d.end(),l.queue.submit([u.finish()])};for(let a=0;a<t&&T.lot<e.lots;a++,T.lot++)h(ft,{0:F,1:te,11:ye,12:xe,17:ze},T.lot,[st/64]);if(T.lot<e.lots)return;const n=(a,v)=>a.createView({dimension:"2d",baseArrayLayer:T.take,arrayLayerCount:1,baseMipLevel:v,mipLevelCount:1});h(dt,{0:F,1:te,18:Xe.createView()},0,[S/8,S/8]),h(ut,{18:n(W,0),19:ze,20:Xe.createView()},0,[S/8,S/8]);const r=l.createCommandEncoder();for(let a=1;a<Ye;a++)D(r,[n(W,a)],ie,B(ie,{1:n(W,a-1),2:j}));l.queue.submit([r.finish()]),T=null};Ze();const mt=B(Ne,{0:F,6:J,8:ve}),pt=B(De,{0:F,9:J,10:Ce});let H=null;const vt=(t,c)=>{H?.all.forEach(u=>u.destroy());const h=[],n=(u,d,g=1)=>{const m=l.createTexture({size:[Math.max(1,u),Math.max(1,d)],format:A,mipLevelCount:g,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});return h.push(m),m},r=n(t,c).createView(),a=n(t,c).createView(),v=7,x=n(t,c,v),p=Array.from({length:v},(u,d)=>x.createView({baseMipLevel:d,mipLevelCount:1})),s=x.createView(),f=n(t,c).createView(),w=Array.from({length:rt},(u,d)=>n(t>>d+1,c>>d+1).createView());H={size:[t,c],seen:r,aux:a,mirrored:s,mirrors:p,joined:f,glows:w,all:h,binds:{gather:B(Re,{0:F,5:r,6:J}),halve:p.slice(1).map((u,d)=>B(ie,{1:p[d],2:j})),join:B(Ve,{0:le,1:r,2:j,3:s,4:a}),down:w.map((u,d)=>B(Ke,{1:d?w[d-1]:f,2:j})),up:w.slice(1).map(u=>B(je,{0:le,1:u,2:j})),show:B(Ie,{0:le,1:f,2:j,3:w[0]})}}},D=(t,c,h,n,r=!1)=>{const a=t.beginRenderPass({colorAttachments:c.map(v=>({view:v,loadOp:r?"load":"clear",storeOp:"store"}))});a.setPipeline(h),a.setBindGroup(0,n),a.draw(3),a.end()},G=new zt(e.fov,1,.1,200),L=new _t(G,E);L.enableDamping=!0,L.enablePan=!1,L.maxPolarAngle=Math.PI*.495;const Qe=()=>{G.position.set(0,e.high,e.far),L.target.set(0,e.lookAt,0),L.update()};Qe();const gt=t=>{const c=[],h=1-me(ae((t-7.5)/(Ct-7.5)));let n=-1;if(oe.forEach((r,a)=>{t>=r.t&&(n=a)}),n<0){const r=oe[0].t,a=ae((t-.5)/(r-.5)),v=Math.pow(a,1.6),x=26,p=a<=0?-1:(Math.floor(v*x)+me(ae(v*x%1*3)))/x;c.push({take:oe[0].take,head:p,lead:a>0?.16:0,front:2,fire:0})}else for(const r of[n,n-1]){if(r<0)continue;const a=oe[r],v=t-a.t,x=oe[r+1]?.t??1/0,p=1+.12*Math.sin(v*91+r)+.08*Math.sin(v*203+r*2);let s=a.gain*(.4+.6*Math.exp(-v/.16))*p*h;r!==n&&(s*=Math.exp(-(t-x)/.06));const f=r===0?1.05-1.2*ae(v/.07):-1;c.push({take:a.take,head:r===0&&v<.07?2:-1,lead:r===0?.16:0,front:f,fire:s<.003?0:s})}return c},Pe=new Pt;document.body.append(Pe.dom);const ue=new Et,bt={lightning:["seed","cell","eta","rho","forks","sparks","stray","core","hot","hotTone","skin","skinTone","branches","haze","hazeTone","hazeNear","shine","shineTone"],glass:["ior","coat","bevel","bevelShine","bevelLamp","tint","soak","dust","waves","veil","sheen","sheenWide"],room:["lampPower","lampTone","lampSoft","back","backLow","fog"],floor:["caustics","castTone","bends","ripple","hotWide","reach","lots","stone","mirror","roughLow","roughHigh","tilt","tile","seam"],eye:["fov","far","high","lookAt","sway"],picture:["exposure","bloom","spread","colour","grain","vignette","detail","adapt","edgeRays","rays","cutoff","dimFine","dimHaze","dimLit","cost"]},Ee=t=>{lt.has(t)&&Ze(),it.has(t)&&(ne=I.map((c,h)=>h),T=null),["far","high","lookAt"].includes(t)&&Qe()};for(const[t,c]of Object.entries(bt)){const h=ue.addFolder(t).close();for(const n of c){const r=typeof e[n]=="string"?h.addColor(e,n):h.add(e,n,...Rt[n]??[]);lt.has(n)||it.has(n)?r.onFinishChange(()=>Ee(n)):r.onChange(()=>Ee(n))}}ue.close();const et={pause:!1};ue.add(et,"pause");const yt=At(60);let Ae=0,[Z,Y,O,tt]=[.0167,0,1,1/.97],Be=performance.now();const Te=new $,nt=new $,de=new $,he=new $;k.render=()=>{if(P.hold===null&&!yt())return;const t=performance.now();!et.pause&&!(P.busy&&Ae<.05)&&(Ae+=Math.min(.1,(t-Be)/1e3));const c=Math.min(.1,(t-Be)/1e3);Be=t;const h=((P.hold??Ae)%re+re)%re;P.time=h;const[n,r]=[E.width,E.height];P.busy?Z=.0167:e.adapt&&P.hold===null?(Z+=(c-Z)*.12,++Y>24&&Z>.021?(tt=O,O=Math.max(.4,O*Math.max(.7,Math.sqrt(.0175/Z))),Y=0):Y>150&&Z<.0176&&O<1&&(O=Math.min(1,O*1.07,Y>700?1:tt*.97),Y=Y>700?0:60)):(!e.adapt||P.hold!==null)&&(O=1),P.scale=O;const a=O*Math.min(1,Math.sqrt(e.detail*1e6/(n*r))),[v,x]=[Math.max(16,Math.round(n*a)),Math.max(16,Math.round(r*a))];(!H||H.size[0]!==v||H.size[1]!==x)&&vt(v,x),ke??=B(Fe,{14:W.createView(),15:$e,0:F,1:te,2:be,3:ce,4:fe,6:J,7:Ce,11:ye,12:xe}),we??=B(Le,{14:W.createView(),15:$e,0:F,1:te,2:be,3:ce,4:fe,11:ye,12:xe}),L.update(),G.fov=e.fov,G.aspect=n/r;const p=Math.tan(e.fov*Math.PI/360)*Math.max(1+.2*ae((G.aspect-.8)/.5),.86/G.aspect),s=e.sway*Math.PI/180*Math.sin(h/re*2*Math.PI),f=L.target;he.copy(G.position).sub(f).applyAxisAngle(new $(0,1,0),s).add(f),de.copy(f).sub(he).normalize(),Te.crossVectors(de,new $(0,1,0)).normalize(),nt.crossVectors(Te,de),y("size",v,x,2*p/x,h),y("eye",...he.toArray(),e.cost?2:1),y("right",...Te.multiplyScalar(p*G.aspect).toArray(),0),y("up",...nt.multiplyScalar(p).toArray(),0),y("fore",...de.toArray(),0),y("bolt",e.core),y("hot",..._(e.hotTone,e.hot)),y("skin",..._(e.skinTone,e.skin)),y("haze",..._(e.hazeTone,e.haze)),y("lit",..._(e.shineTone,e.shine)),y("lamp",..._(e.lampTone,e.lampPower),e.mirror),y("back",..._(e.back),e.fog),y("back2",..._(e.backLow)),y("room",e.lampSoft,Math.min(Bt,We.length),e.rays,e.cutoff),y("glass",e.ior,e.coat,e.bevel,e.bevelShine);const w=new ct(e.tint).toArray().map(o=>(1-o)*e.soak);y("tint",...w),y("dust",e.dust,e.bevelLamp*.1,e.waves,e.sheenWide),y("sheen",..._(e.shineTone,e.sheen*e.shine),e.edgeRays),y("tune",e.dimFine,e.dimHaze,e.dimLit,e.veil),y("floor",e.stone,e.roughLow,e.roughHigh,e.tilt),y("tile",e.tile,Math.cos(.55),Math.sin(.55),e.seam),N.fill(0);const u=gt(h),d=4*(6+ot*3);let g=0;y("maps",e.reach,u[0]?.take??0,u[1]?.take??0,e.crisp),y("thrown",..._(e.castTone,e.shine*e.caustics)),u.forEach((o,z)=>{const q=M=>(M>o.front?o.fire:0)+(M<o.head?o.lead*.15:0);N[16+z*4]=Array.from({length:16},(M,X)=>q(.6+.4*(X+.5)/16)).reduce((M,X)=>M+X)/16;const C=I[o.take];N.set([C.from,C.to,o.head,o.lead,o.front,o.fire,e.branches,C.mid],z*8),C.long.forEach(M=>{const X=q(M.s);X>(z?.05:.002)&&N.set([...M.a,X,...M.b,0],d+g++*8)})}),y("glow",e.haze,e.hazeNear,g),l.queue.writeBuffer(F,0,ge);const m=_(e.lampTone,1);Ft.forEach((o,z)=>N.set([...o.c,o.power*e.lampPower*m[2],...o.u,m[0]/m[2],...o.v,m[1]/m[2]],24+z*12)),l.queue.writeBuffer(be,0,N),l.queue.writeBuffer(le,0,new Float32Array([n,r,e.exposure,e.grain,P.hold===null?P.frame%64:0,e.vignette,e.bloom,e.spread,2*p/x,1,e.colour,he.y])),ht(P.frame<3?0:3),P.busy=ne.length+(T?1:0);const i=H,b=l.createCommandEncoder();if(D(b,[i.seen,i.mirrors[0],i.aux],Le,we),e.edgeRays){b.clearBuffer(J,0,16);let o=b.beginComputePass();o.setPipeline(Re),o.setBindGroup(0,i.binds.gather),o.dispatchWorkgroups(Math.ceil(v/8),Math.ceil(x/8)),o.setPipeline(Ne),o.setBindGroup(0,mt),o.dispatchWorkgroups(1),o.end(),o=b.beginComputePass(),o.setPipeline(Fe),o.setBindGroup(0,ke),o.dispatchWorkgroupsIndirect(ve,0),o.end();const z=b.beginRenderPass({colorAttachments:[i.seen,i.mirrors[0],i.aux].map(C=>({view:C,loadOp:"load",storeOp:"store"}))}),q=e.edgeRays/(e.edgeRays+1);z.setBlendConstant([q,q,q,q]),z.setPipeline(De),z.setBindGroup(0,pt),z.drawIndirect(ve,16),z.end()}i.binds.halve.forEach((o,z)=>D(b,[i.mirrors[z+1]],ie,o)),D(b,[i.joined],Ve,i.binds.join),i.binds.down.forEach((o,z)=>D(b,[i.glows[z]],Ke,o));for(let o=rt-2;o>=0;o--)D(b,[i.glows[o]],je,i.binds.up[o],!0);D(b,[Ue.getCurrentTexture().createView()],Ie,i.binds.show),l.queue.submit([b.finish()]),P.frame++,Pe.update()},k.resize=()=>{},k.unload=()=>{ue.destroy(),Pe.dom.remove(),L.dispose(),l.destroy()},Object.assign(window,{__bolt:{look:e,state:P,changed:Ee,device:l,camera:G,controls:L,maps:[W],render:()=>k.render({})}})},Dt={mode:"webgpu",pixelRatio:Math.min(window.devicePixelRatio,2),animate:!0,duration:re*1e3,exportFps:60,framesFormat:["webm"]};xt(Nt,Dt);
