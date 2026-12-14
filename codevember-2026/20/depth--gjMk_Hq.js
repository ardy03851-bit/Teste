const de=`struct Frame {
  viewProj: mat4x4f,
  eye: vec4f,            // in the world
  size: vec4f,           // pixels, and how many pixels a unit is at distance 1
  spin: vec4f,           // w: fibre width
  misc: vec4f,           // the loop's angle; the lens: how wide it opens, what it is focused on
}
struct Shape { centre: vec4f, x: vec4f, y: vec4f, z: vec4f, abp: vec4f }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<uniform> shapes: array<Shape, 4>;
// what moves as one: from its own frame to the world (rows), the eye as it is from there, which cocoon it is,
// and who may stand in its light
struct Body { x: vec4f, y: vec4f, z: vec4f, eye: vec4f, id: vec4u, who: array<vec4u, 3> }
@group(0) @binding(2) var<uniform> body: Body;
fn place(p: vec3f) -> vec3f { return vec3f(dot(body.x.xyz, p) + body.x.w, dot(body.y.xyz, p) + body.y.w, dot(body.z.xyz, p) + body.z.w); }
fn swing(d: vec3f) -> vec3f { return vec3f(dot(body.x.xyz, d), dot(body.y.xyz, d), dot(body.z.xyz, d)); }


fn radial(s: Shape, d: vec3f) -> f32 {
  let rho = sqrt(d.y * d.y + d.z * d.z + 1e-12);
  let t = d.x / 0.42;
  let w = (1.0 + 0.05 * d.x) * (1.0 - 0.022 * exp(-t * t));
  return pow(pow(abs(d.x) / s.abp.x, s.abp.z) + pow(rho / (s.abp.y * w), s.abp.z), -1.0 / s.abp.z);
}

// the crinkled surface's normal (as the cluster hangs) at direction \`own\` of a cocoon's own frame, from what is known there
fn crinkled(s: Shape, own: vec3f, k: vec4f) -> vec3f {
  let sn = sqrt(max(1.0 - own.x * own.x, 1e-8));
  let cp = own.y / sn;
  let sp = own.z / sn;
  let up = sqrt(max(1.0 - dot(k.xy, k.xy), 0.02));
  let n = vec3f(0.0, -sp, cp) * k.x + vec3f(-sn, own.x * cp, own.x * sp) * k.y + own * up;
  return s.x.xyz * n.x + s.y.xyz * n.y + s.z.xyz * n.z;
}

// the blur's radius in pixels at depth w: nearer than the focus negative. About the focus there is none at all.
fn blurAt(w: f32) -> f32 {
  let b = frame.misc.y * frame.size.z * (1.0 / frame.misc.z - 1.0 / w);
  return sign(b) * clamp(abs(b) - frame.size.w, 0.0, frame.misc.w);
}

// Shadows of one cocoon on another: each was learnt on its own.
struct Occluder { x: vec4f, y: vec4f, z: vec4f }       // to where it is a ball of radius 1
struct Shadow { lamps: array<vec4f, 3>, look: vec4f, now: array<Occluder, 24>, dark: array<vec4f, 6>, colours: array<vec4f, 3> }
@group(0) @binding(3) var<uniform> shadow: Shadow;

fn blocked(o: Occluder, p: vec3f, d: vec3f) -> f32 {
  let q = vec3f(dot(o.x.xyz, p) + o.x.w, dot(o.y.xyz, p) + o.y.w, dot(o.z.xyz, p) + o.z.w);
  let w = vec3f(dot(o.x.xyz, d), dot(o.y.xyz, d), dot(o.z.xyz, d));
  let l = length(w);
  let along = -dot(q, w) / l;                           // how far on it passes nearest, in balls
  let near = length(q + w / l * along);
  let soft = 0.06 + shadow.look.y * max(along, 0.0);     // the lamp is wide
  return (1.0 - smoothstep(1.0 - soft, 1.0 + soft, near)) * smoothstep(-0.15, 0.35, along);
}

// what comes of each lamp's light to a place p of the body's own
fn veil(p: vec3f) -> vec3f {
  var out = vec3f(1.0);
  if (body.who[0].x > 23u) { return out; }
  let here = place(p);
  for (var i = 0u; i < 12u; i++) {
    let w = body.who[i >> 2u][i & 3u];
    if (w > 23u) { break; }
    for (var k = 0u; k < 3u; k++) { out[k] *= 1.0 - shadow.look.x * shadow.dark[w >> 2u][w & 3u] * blocked(shadow.now[w], here, shadow.lamps[k].xyz); }
  }
  return out;
}
fn shaded(light: array<vec3f, 3>, v: vec3f) -> vec3f { return light[0] * v.x + light[1] * v.y + light[2] * v.z; }

// what is far is dimmer (o.clip.w in a fragment shader is one over the depth)
fn dimmed(w: f32) -> f32 { return exp(-max(1.0 / w - frame.spin.y, 0.0) * frame.spin.x); }
`,fe=`// every stretch between two control points is a ribbon turned to the eye, never drawn thinner than a
// pixel: a thinner fibre is drawn a pixel wide and that much fainter

struct Kind { first: u32, n: u32, points: u32, knots: u32, codeFirst: u32, own: u32, count: u32, lit: u32, map: u32, cull: u32, veil: u32, veils: u32, full: u32, stride: u32, wide: f32, rest: u32 }
@group(1) @binding(0) var<uniform> kind: Kind;
// of every fibre only each \`stride\`th point, and the last
fn pointOf(j: u32) -> u32 { return min(j * kind.stride, kind.full - 1u); }
@group(1) @binding(1) var<storage, read> points: array<vec4f>;
@group(1) @binding(2) var<storage, read> lit: array<vec2u>;

struct Out {
  @builtin(position) clip: vec4f,
  @location(0) light: vec3f,
  @location(1) @interpolate(linear) across: f32,       // pixels from the middle
  @location(2) @interpolate(linear) wide: f32,         // and how many it is wide
  @location(3) @interpolate(linear) blur: f32,
}

// how many ribbons between two control points; and how far the air moves it
@group(1) @binding(3) var<uniform> split: vec4u;


@vertex
fn vertex(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> Out {
  let per = (kind.points - 1u) * split.x;
  let i = ii / per;
  let step = ii - i * per + (vi >> 1u);
  let j = min(step / split.x, kind.points - 2u);
  let t = f32(step - j * split.x) / f32(split.x);
  let side = f32(vi & 1u) * 2.0 - 1.0;
  let row = kind.first + i * kind.full;
  var o: Out;
  if (kind.cull > 0u) {
    // on the far side of its cocoon
    let c = shapes[body.id.x].centre.xyz;
    let m = points[row + kind.full / 2u].xyz;
    if (dot(normalize(m - c), normalize(body.eye.xyz - m)) < -0.34) {
      o.clip = vec4f(0.0, 0.0, -1.0, 1.0);
      return o;
    }
  }
  // a smooth curve through the control points, the one Cycles draws
  let b = points[row + pointOf(j)];
  let c = points[row + pointOf(j + 1u)];
  let a = points[row + pointOf(max(j, 1u) - 1u)].xyz;
  if (b.w + c.w < 1e-7) {                              // not there now
    o.clip = vec4f(0.0, 0.0, -1.0, 1.0);
    return o;
  }
  let d = points[row + pointOf(min(j + 2u, kind.points - 1u))].xyz;
  let k1 = 0.5 * (c.xyz - a);
  let k2 = a - 2.5 * b.xyz + 2.0 * c.xyz - 0.5 * d;
  let k3 = 0.5 * (d - a) + 1.5 * (b.xyz - c.xyz);
  var p = b.xyz + t * (k1 + t * (k2 + t * k3));
  let w = k1 + t * (2.0 * k2 + t * 3.0 * k3);
  // the air moves what isn't tied down: nothing at a fibre's ends, most in its middle
  let s = (f32(j) + t) / f32(kind.points - 1u);
  let slack = bitcast<f32>(split.y) * sin(3.14159265359 * s);
  let air = frame.misc.x + vec3f(dot(p, vec3f(1.9, 1.1, -1.6)), dot(p, vec3f(-1.3, 1.7, 2.1)), dot(p, vec3f(1.2, -1.5, 1.8)));
  p += slack * (sin(air * vec3f(1.0) + frame.misc.x * vec3f(3.0, 4.0, 2.0)) * vec3f(1.0, 0.45, 1.0)
     + 0.35 * sin(air.zxy * 3.0 + frame.misc.x * vec3f(6.0, 4.0, 8.0) + f32(i) * 0.37));
  let clip = frame.viewProj * vec4f(place(p), 1.0);
  let along = frame.viewProj * vec4f(swing(w), 0.0);
  let way = (along.xy * clip.w - clip.xy * along.w) * frame.size.xy;
  let across = normalize(vec2f(-way.y, way.x) + vec2f(1e-12, 0.0));
  o.wide = 2.0 * kind.wide * mix(b.w, c.w, t) * frame.spin.w * frame.size.z / clip.w;
  o.blur = blurAt(clip.w);
  let half = max(o.wide, 1.0) * 0.5 + 0.5;
  o.across = side * half;
  o.clip = vec4f(clip.xy + across * side * half * 2.0 / frame.size.xy * clip.w, clip.zw);
  let q = kind.lit + i * kind.points + j;
  let l = lit[q];
  let m = lit[q + 1u];
  o.light = mix(vec3f(unpack2x16float(l.x), unpack2x16float(l.y).x), vec3f(unpack2x16float(m.x), unpack2x16float(m.y).x), t);
  return o;
}

struct Ink { @location(0) light: vec4f, @location(1) soft: vec4f }

@fragment
fn fragment(o: Out) -> Ink {
  let a = clamp(max(o.wide, 1.0) * 0.5 + 0.5 - abs(o.across), 0.0, 1.0) * min(o.wide, 1.0);
  return Ink(vec4f(o.light * a * dimmed(o.clip.w), a), vec4f(abs(o.blur) * a, a, sign(o.blur) * a, a));
}
`,S=`// The cocoons' relief, as bake/cocoon.py makes it, from the same noise.
struct Made { wave: f32, high: f32, ring: f32, seed: u32, A: f32, B: f32, p: f32, layer: u32, lo: f32, hi: f32, style: u32, pad: u32 }
@group(0) @binding(0) var<uniform> made: Made;
@group(0) @binding(1) var<storage, read_write> field: array<vec4f>;      // height, thickness, height blurred (round, then also along)
const NU = 1536u;
const NV = 768u;
const PI = 3.14159265359;

fn grad(i: vec3i, f: vec3f, seed: u32) -> f32 {
  var h = (bitcast<u32>(i.x) * 0x8DA6B343u) ^ (bitcast<u32>(i.y) * 0xD8163841u) ^ (bitcast<u32>(i.z) * 0xCB1AB31Fu) ^ (seed * 0x9E3779B1u);
  h ^= h >> 16u; h *= 0x7FEB352Du; h ^= h >> 15u; h *= 0x846CA68Bu; h ^= h >> 16u;
  let g = vec3f(f32(h & 1023u), f32((h >> 10u) & 1023u), f32((h >> 20u) & 1023u)) / 511.5 - 1.0;
  return dot(g, f);
}
fn noise(p: vec3f, seed: u32) -> f32 {
  let fl = floor(p);
  let i = vec3i(fl);
  let f = p - fl;
  let w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  var o = 0.0;
  for (var c = 0; c < 8; c++) {
    let k = vec3i(c & 1, (c >> 1) & 1, c >> 2);
    let b = vec3f(k);
    let m = mix(1.0 - w, w, b);
    o += grad(i + k, f - b, seed) * m.x * m.y * m.z;
  }
  return o * 1.5;
}
fn noise3(p: vec3f, seed: u32) -> vec3f { return vec3f(noise(p, seed + 1u), noise(p, seed + 18u), noise(p, seed + 35u)); }
fn direction(u: f32, v: f32) -> vec3f {
  let phi = u * 2.0 * PI;
  let th = v * PI;
  return vec3f(cos(th), sin(th) * cos(phi), sin(th) * sin(phi));
}
fn radial(d: vec3f) -> f32 {
  let rho = sqrt(d.y * d.y + d.z * d.z);
  let t = d.x / 0.42;
  let w = (1.0 + 0.05 * d.x) * (1.0 - 0.022 * exp(-t * t));
  return pow(pow(abs(d.x) / made.A, made.p) + pow(rho / (made.B * w), made.p), -1.0 / made.p);
}
fn smooth_(a: f32, b: f32, x: f32) -> f32 { let t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }

@compute @workgroup_size(8, 8)
fn crinkle(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= NU || id.y >= NV) { return; }
  let d = direction((f32(id.x) + 0.5) / f32(NU), (f32(id.y) + 0.5) / f32(NV));
  let p = d * radial(d);
  let s = made.seed;
  let q = p * vec3f(made.ring, 1.0, 1.0) / sqrt(made.ring);
  let w = made.wave;
  let warp = noise3(q / (w * 2.1), s + 1u) * w * 0.42 + noise3(q / (w * 0.8), s + 2u) * w * 0.16;
  if (made.style == 2u) {
    // the studio's (bake/studio.py): worms, ridges with round backs, drawn out along or round it patch by patch
    let warp2 = noise3(p / (w * 3.4), s + 1u) * w * 0.80 + noise3(p / (w * 1.3), s + 2u) * w * 0.36;
    let along = smooth_(-0.35, 0.35, noise(p / 0.45, s + 14u));
    let q1 = (p + warp2) * vec3f(0.62, 1.1, 1.1);
    let q2 = (p + warp2) * vec3f(1.25, 0.82, 0.82);
    let b1 = noise(q1 / w, s + 3u) * 3.1;
    let b2 = noise(q2 / w, s + 23u) * 3.1;
    let s1 = noise(q1 * 1.75 / w, s + 4u) * 2.8;
    let s2 = noise(q2 * 1.75 / w, s + 24u) * 2.8;
    let big = exp(-b1 * b1) * along + exp(-b2 * b2) * (1.0 - along);
    let small = exp(-s1 * s1) * along + exp(-s2 * s2) * (1.0 - along);
    let ridge = max(big, 0.72 * small) * 0.75 + 0.25 * (0.6 * big + 0.4 * small);
    let soft = 0.55 + 0.45 * smooth_(-0.5, 0.5, noise(p / 0.40, s + 6u));
    let lump_ = noise(p / 0.62, s + 7u) * 0.013 + noise(p / 0.27, s + 8u) * 0.006 + 0.0045 * noise(p / 0.095, s + 12u);
    let weave = 0.0009 * noise(p / 0.0105, s + 9u) + 0.0006 * noise(p / 0.0060, s + 10u);
    let t = clamp(0.55 + 0.22 * noise(p / 0.36, s + 11u) + 0.5 * (ridge - 0.5) + 0.10 * noise(p / 0.03, s + 13u), 0.0, 1.0);
    field[id.y * NU + id.x] = vec4f(lump_ + made.high * soft * 2.0 * (ridge - 0.5) + weave, t, 0.0, 0.0);
    return;
  }
  if (made.style == 1u) {
    // pebbled: winding ridges with rounded backs, two sizes of them, and no felt
    let r1 = noise((q + warp * 1.2) / w, s + 3u);
    let r2 = noise((q + warp * 0.9 + 3.1) / (w * 0.6), s + 4u);
    let ridge = exp(-r1 * r1 * 9.0) * 0.62 + exp(-r2 * r2 * 8.0) * 0.38;
    let soft = 0.75 + 0.25 * smooth_(-0.5, 0.6, noise(p / 0.42, s + 6u));
    let lump_ = noise(p / 0.55, s + 7u) * 0.012 + noise(p / 0.28, s + 8u) * 0.005;
    let t = clamp(0.5 + 0.2 * noise(p / 0.36, s + 11u) + 0.35 * (ridge - 0.5), 0.0, 1.0);
    field[id.y * NU + id.x] = vec4f(lump_ + made.high * soft * 2.0 * (ridge - 0.5), t, 0.0, 0.0);
    return;
  }
  let b1 = abs(noise((q + warp) / w, s + 3u));
  let b2 = abs(noise((q + warp * 0.8 + 3.1) / (w * 0.52), s + 4u));
  let b3 = noise((q + warp) / (w * 2.2), s + 5u);
  let crease = min(1.0, 1.9 * sqrt(b1 * b1 + 0.004)) * 0.62 + min(1.0, 1.7 * sqrt(b2 * b2 + 0.006)) * 0.38;
  let patch_ = 0.72 + 0.28 * smooth_(-0.5, 0.6, noise(p / 0.42, s + 6u));
  let lump = noise(p / 0.55, s + 7u) * 0.016 + noise(p / 0.28, s + 8u) * 0.006;
  let felt = noise(p / 0.026, s + 9u) * 0.55 + noise(p / 0.0125, s + 10u) * 0.45;
  let h = lump + made.high * patch_ * (2.2 * (crease - 0.62) + 0.45 * b3) + 0.0011 * felt;
  let thick = clamp(0.5 + 0.42 * noise(p / 0.36, s + 11u) + 0.30 * noise(p / 0.11, s + 12u) + 0.35 * (crease - 0.6) + 0.22 * noise(p / 0.035, s + 13u), 0.0, 1.0);
  field[id.y * NU + id.x] = vec4f(h, thick, 0.0, 0.0);
}

// blurred: a gaussian, round and then along
const SIGMA = 11.0;
fn weight(k: i32) -> f32 { let t = f32(k) / SIGMA; return exp(-0.5 * t * t); }
@compute @workgroup_size(8, 8)
fn blurRound(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= NU || id.y >= NV) { return; }
  var sum = 0.0;
  var all = 0.0;
  for (var k = -33; k <= 33; k++) {
    let x = u32(i32(id.x) + k + i32(NU)) % NU;
    sum += weight(k) * field[id.y * NU + x].x;
    all += weight(k);
  }
  field[id.y * NU + id.x].z = sum / all;
}
@compute @workgroup_size(8, 8)
fn blurAlong(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= NU || id.y >= NV) { return; }
  var sum = 0.0;
  var all = 0.0;
  for (var k = -33; k <= 33; k++) {
    let y = u32(clamp(i32(id.y) + k, 0, i32(NV) - 1));
    sum += weight(k) * field[y * NU + id.x].z;
    all += weight(k);
  }
  field[id.y * NU + id.x].w = sum / all;
}

// between the grid's points, round in u
fn lookup(u: f32, v: f32) -> vec4f {
  let x = u * f32(NU) - 0.5;
  let y = clamp(v * f32(NV) - 0.5, 0.0, f32(NV) - 1.001);
  let x0 = floor(x);
  let y0 = u32(floor(y));
  let f = vec2f(x - x0, y - floor(y));
  let a = u32(i32(x0) + i32(NU)) % NU;
  let b = (a + 1u) % NU;
  return mix(mix(field[y0 * NU + a], field[y0 * NU + b], f.x), mix(field[(y0 + 1u) * NU + a], field[(y0 + 1u) * NU + b], f.x), f.y);
}
fn place(u: f32, v: f32) -> vec3f { let d = direction(u, v); return d * (radial(d) + lookup(u, clamp(v, 0.0, 1.0)).x); }

// which way it faces, how far down a crease it is, how thick (cocoon.detail)
@group(0) @binding(2) var detailOut: texture_storage_2d_array<rgba8unorm, write>;
@compute @workgroup_size(8, 8)
fn detail(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(detailOut);
  if (id.x >= size.x || id.y >= size.y) { return; }
  let u = (f32(id.x) + 0.5) / f32(size.x);
  let v = (f32(id.y) + 0.5) / f32(size.y);
  let eu = 0.6 / f32(size.x);
  let ev = 0.6 / f32(size.y);
  var n = normalize(cross(place(u, v + ev) - place(u, v - ev), place(u + eu, v) - place(u - eu, v)));
  let d = direction(u, v);
  if (dot(n, d) < 0.0) { n = -n; }
  let phi = u * 2.0 * PI;
  let sn = sqrt(max(1.0 - d.x * d.x, 0.0));
  let e1 = vec3f(0.0, -sin(phi), cos(phi));
  let e2 = vec3f(-sn, d.x * cos(phi), d.x * sin(phi));
  let k = lookup(u, v);
  textureStore(detailOut, id.xy, made.layer, vec4f(dot(n, e1) * 0.5 + 0.5, dot(n, e2) * 0.5 + 0.5, clamp((k.x - k.w) / 0.06 + 0.5, 0.0, 1.0), k.y));
}

// the shells' mesh: a little under the real one, so that the silk lying on it is never hidden; a byte a point
@group(0) @binding(3) var<storage, read_write> relief: array<u32>;
const MU = 512u;
const MV = 256u;
fn meshHeight(vi: u32) -> u32 {
  let u = f32(vi % MU) / f32(MU);
  let v = f32(vi / MU) / f32(MV);
  var least = 1e9;
  var sum = 0.0;
  for (var i = -1; i <= 1; i++) { for (var j = -1; j <= 1; j++) {
    let h = lookup(u + f32(i) / f32(MU) / 2.0, clamp(v + f32(j) / f32(MV) / 2.0, 0.0, 1.0)).x;
    least = min(least, h);
    sum += h;
  } }
  let r = least * 0.5 + sum / 18.0 - 0.0015;
  return u32(clamp(round((r - made.lo) / (made.hi - made.lo) * 255.0), 0.0, 255.0));
}
@compute @workgroup_size(64)
fn mesh(@builtin(global_invocation_id) id: vec3u) {
  let first = made.layer * MU * (MV + 1u);
  if (id.x * 4u >= MU * (MV + 1u)) { return; }
  var word = 0u;
  for (var b = 0u; b < 4u; b++) { word |= meshHeight(id.x * 4u + b) << (b * 8u); }
  relief[first / 4u + id.x] = word;
}

// smaller copies
@group(0) @binding(4) var from_: texture_2d_array<f32>;
@compute @workgroup_size(8, 8)
fn half_(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(detailOut);
  if (id.x >= size.x || id.y >= size.y) { return; }
  for (var l = 0u; l < 4u; l++) {
    let q = vec2i(id.xy) * 2;
    let c = textureLoad(from_, q, l, 0) + textureLoad(from_, q + vec2i(1, 0), l, 0) + textureLoad(from_, q + vec2i(0, 1), l, 0) + textureLoad(from_, q + vec2i(1, 1), l, 0);
    textureStore(detailOut, id.xy, l, c * 0.25);
  }
}
`,ce=(e,s,ue,f)=>{const[u,d]=f?[3072,1536]:[1536,768],{u:c,v,layers:w}=s.detail,{u:g,v:y,lo:j,hi:A}=s.relief,{UNIFORM:G,STORAGE:b,COPY_DST:C,COPY_SRC:M}=GPUBufferUsage,k=5,p=e.createTexture({size:[c,v,w],format:"rgba8unorm",mipLevelCount:k,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC}),h=n=>p.createView({dimension:"2d-array",baseMipLevel:n,mipLevelCount:1}),z=e.createBuffer({size:g*(y+1)*w,usage:b|M}),_=e.createBuffer({size:u*d*16,usage:b}),I=e.createShaderModule({code:f?f(S):S}),B=n=>e.createComputePipeline({layout:"auto",compute:{module:I,entryPoint:n}}),D=(n,o)=>e.createBindGroup({layout:n.getBindGroupLayout(0),entries:o.map(([r,t])=>({binding:r,resource:t}))}),[E,P,V,R,F,W]=["crinkle","blurRound","blurAlong","detail","mesh","half_"].map(B),O=e.createCommandEncoder(),i=(n,o,r,t=1)=>{const a=O.beginComputePass();a.setPipeline(n),a.setBindGroup(0,D(n,o)),a.dispatchWorkgroups(r,t),a.end()};s.made.forEach((n,o)=>{const r=e.createBuffer({size:48,usage:G|C}),t=new Float32Array(12),{A:a,B:$,p:H}=s.cocoons[o],{wave:Y,high:K,ring:X}=n;t.set([Y,K,X,0,a,$,H,0,j,A]);const x=new Uint32Array(t.buffer);x[3]=n.seed,x[7]=o,x[10]=n.style??0,e.queue.writeBuffer(r,0,t);const[m,l]=[[0,{buffer:r}],[1,{buffer:_}]];i(E,[m,l],u/8,d/8),i(P,[l],u/8,d/8),i(V,[l],u/8,d/8),i(R,[m,l,[2,h(0)]],c/8,v/8),i(F,[m,l,[3,{buffer:z}]],Math.ceil(g*(y+1)/4/64))});for(let n=1;n<k;n++)i(W,[[2,h(n)],[4,h(n-1)]],(c>>n)/8,(v>>n)/8);return e.queue.submit([O.finish()]),e.queue.onSubmittedWorkDone().then(()=>_.destroy()),{texture:p,view:p.createView({dimension:"2d-array"}),relief:z}},ve=`// What lies off the focus is spread over a disc, each half-size pixel by its own amount. The blur of a pixel
// is that of the silk in it, not of the black behind: \`soft\` holds how much x cover, cover, and near or far x cover.
// (Near and far apart: one over the other, blurs of both signs would add up to none.)
struct Lens { size: vec4f }                 // half the picture's size, the widest blur (half-size pixels)
@group(0) @binding(0) var<uniform> lens: Lens;
@group(0) @binding(1) var sharp: texture_2d<f32>;
@group(0) @binding(2) var smp: sampler;
@group(0) @binding(3) var soft: texture_2d<f32>;

struct Out { @builtin(position) clip: vec4f, @location(0) uv: vec2f }
@vertex
fn screen(@builtin(vertex_index) i: u32) -> Out {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return Out(vec4f(p * 2.0 - 1.0, 0.0, 1.0), vec2f(p.x, 1.0 - p.y));
}

fn blurOf(s: vec3f) -> f32 { return s.x / max(s.y, 1e-3) * select(-1.0, 1.0, s.z >= 0.0); }

// colour, and the blur's radius in half-size pixels (which way off the focus is asked of \`soft\`: halved, both would cancel)
@fragment
fn half_(o: Out) -> @location(0) vec4f {
  let own = textureSampleLevel(soft, smp, o.uv, 0.0).xyz;
  // black beside a hair takes the hair's, so that averaging the two later doesn't make the hair sharper
  let t = 1.0 / vec2f(textureDimensions(soft));
  var round = own * 2.0;
  for (var i = 0; i < 4; i++) {
    let s = vec2f(f32(i & 1) * 2.0 - 1.0, f32(i >> 1) * 2.0 - 1.0);
    round += textureSampleLevel(soft, smp, o.uv + s * t * 2.0, 0.0).xyz + 0.5 * textureSampleLevel(soft, smp, o.uv + s * t * 5.0, 0.0).xyz;
  }
  let b = select(0.0, mix(blurOf(round), blurOf(own), smoothstep(0.2, 0.9, own.y)), round.y > 1e-3);
  return vec4f(textureSampleLevel(sharp, smp, o.uv, 0.0).rgb, abs(b) * 0.5);
}

// the same again, smaller
@fragment
fn small(o: Out) -> @location(0) vec4f { return textureSampleLevel(sharp, smp, o.uv, 0.0); }

const COUNT = 96;
const INWARD = 0.75;                        // 0.5 spaces the taps evenly: more than that, denser near the middle
@fragment
fn gather(o: Out) -> @location(0) vec4f {
  let mid = textureSampleLevel(sharp, smp, o.uv, 0.0);
  let most = lens.size.z;
  // how much of it is black or only a hair: nothing to stop what is behind
  let here = textureSampleLevel(soft, smp, o.uv, 0.0);
  let gap = 64.0 * (1.0 - smoothstep(0.2, 0.9, here.y));
  let mine = mid.w * select(-1.0, 1.0, here.z >= 0.0);
  var sum = vec3f(0.0);
  var cover = 0.0;
  var all = 0.0;
  for (var i = 0; i < COUNT; i++) {
    let t = (f32(i) + 0.5) / f32(COUNT);
    let r = pow(t, INWARD) * most;
    let area = 2.0 * r * most * INWARD * pow(t, INWARD - 1.0) / f32(COUNT);
    let a = f32(i) * 2.39996323;
    // from a copy as coarse as the taps are far apart, or a hair would come out as many
    let at = o.uv + vec2f(cos(a), sin(a)) * r / lens.size.xy;
    let c = textureSampleLevel(sharp, smp, at, log2(max(1.0, 1.5 * sqrt(area))));
    var b = abs(c.w);
    // what is behind doesn't spill over what is sharp in front
    if (b > 0.3 && textureSampleLevel(soft, smp, at, 0.0).z > 0.0 && b > mine) { b = min(b, abs(mid.w) * 2.0 + gap); }
    let reach = clamp(b - r + 1.0, 0.0, 1.0);
    let w = reach * area / (b * b + b + 0.3333);        // a disc with a soft rim, all of it adding up to one
    let s = smoothstep(0.35, 0.8, b);
    sum += c.rgb * w * s;
    cover += w * s;
    all += w;
  }
  let k = 1.0 / max(all, 1.0);
  return vec4f(sum * k, min(cover * k, 1.0));
}

@group(0) @binding(4) var spread: texture_2d<f32>;
@fragment
fn lay(o: Out) -> @location(0) vec4f {
  let c = textureSampleLevel(sharp, smp, o.uv, 0.0).rgb;
  let b = abs(blurOf(textureSampleLevel(soft, smp, o.uv, 0.0).xyz)) * 0.5;
  // a wide tent: half-size pixels don't show
  let t = 1.0 / vec2f(textureDimensions(spread));
  var s = vec4f(0.0);
  for (var i = 0; i < 4; i++) { s += 0.25 * textureSampleLevel(spread, smp, o.uv + (vec2f(f32(i & 1), f32(i >> 1)) - 0.5) * t, 0.0); }
  return vec4f(c * (1.0 - s.a) * (1.0 - smoothstep(0.35, 0.8, b)) + s.rgb, 1.0);
}
`,pe=`  let n = body.id.x;
  let s = shapes[n];
  let v = p - s.centre.xyz;
  let r = length(v);
  let d = v / r;
  if (dot(d, view) < -0.6) { return; }                 // the far side of its cocoon: hidden
  let own = vec3f(dot(s.x.xyz, d), dot(s.y.xyz, d), dot(s.z.xyz, d));
  let off = r / radial(s, own) - 1.0;
  let uv = vec2f(fract(atan2(own.z, own.y) / 6.28318530718), acos(clamp(own.x, -1.0, 1.0)) / 3.14159265359);
  let k = textureSampleLevel(detailTex, around, uv, n, 0.0) * 2.0 - 1.0;
  let normal = crinkled(s, own, k);
  var x: array<vec4f, 12>;
  for (var l = 0u; l < 4u; l++) { x[l] = textureSampleLevel(coarseTex, around, uv, n * 4u + l, 0.0) * 2.0 - 1.0; }
  for (var l = 0u; l < 2u; l++) { x[4u + l] = textureSampleLevel(fineTex, around, uv, n * 2u + l, 0.0) * 2.0 - 1.0; }
  x[6] = code2(i, t, 0u);
  x[7] = vec4f(d, view.x);
  x[8] = vec4f(view.yz, tangent.xy);
  x[9] = vec4f(tangent.z, normal);
  x[10] = vec4f(k.zw, dot(normal, tangent), dot(d, view));
  x[11] = vec4f(dot(tangent, view), t * 2.0 - 1.0, clamp(off * 12.0, -1.0, 3.0), 0.0);
  let c = shaded(run_on(&x), veilAt(i, t));
`,he=`// the light at every control point of every fibre of a kind, seen from the eye

struct Kind { first: u32, n: u32, points: u32, knots: u32, codeFirst: u32, own: u32, count: u32, lit: u32, map: u32, cull: u32, veil: u32, veils: u32, full: u32, stride: u32, wide: f32, rest: u32 }
@group(1) @binding(0) var<uniform> kind: Kind;
// of every fibre only each \`stride\`th point, and the last
fn pointOf(j: u32) -> u32 { return min(j * kind.stride, kind.full - 1u); }
@group(1) @binding(1) var<storage, read> points: array<vec4f>;
@group(1) @binding(2) var<storage, read> codes: array<u32>;
@group(1) @binding(3) var<storage, read_write> lit: array<vec2u>;
// whose learnt numbers a strand takes
@group(1) @binding(4) var<storage, read> codeOf: array<u32>;
// the shadows, at a few places along each (veil.wgsl)
@group(1) @binding(5) var<storage, read> veils: array<vec2u>;
fn veilAt(i: u32, t: f32) -> vec3f {
  let x = t * f32(kind.veils - 1u);
  let j = min(u32(x), kind.veils - 2u);
  let a = veils[kind.veil + i * kind.veils + j];
  let b = veils[kind.veil + i * kind.veils + j + 1u];
  return mix(vec3f(unpack2x16float(a.x), unpack2x16float(a.y).x), vec3f(unpack2x16float(b.x), unpack2x16float(b.y).x), x - f32(j));
}
@group(1) @binding(6) var coarseTex: texture_2d_array<f32>;
@group(1) @binding(7) var fineTex: texture_2d_array<f32>;
@group(1) @binding(8) var around: sampler;
@group(1) @binding(9) var detailTex: texture_2d_array<f32>;

fn code(i: u32, j: u32, k: u32) -> vec4f { return unpack4x8unorm(codes[kind.codeFirst + (codeOf[kind.map + i] * kind.knots + j) * kind.own + k]); }

fn code2(i: u32, t: f32, k: u32) -> vec4f {
  let x = t * f32(kind.knots - 1u);
  let j = min(u32(x), kind.knots - 2u);
  return mix(code(i, j, k), code(i, j + 1u, k), x - f32(j)) * 2.0 - 1.0;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let at = id.x + id.y * 65535u * 64u;
  if (at >= kind.count) { return; }
  let i = at / kind.points;
  let j = at - i * kind.points;
  let row = kind.first + i * kind.full;
  let q = pointOf(j);
  let p = points[row + q].xyz;
  let eye = body.eye.xyz;
  let toEye = eye - p;
  let view = normalize(toEye);
  let t = f32(q) / f32(kind.full - 1u);
  let tangent = normalize(points[row + pointOf(min(j + 1u, kind.points - 1u))].xyz - points[row + pointOf(max(j, 1u) - 1u)].xyz);
  SHADE
  lit[kind.lit + at] = vec2u(pack2x16float(min(c.rg, vec2f(200.0))), pack2x16float(vec2f(min(c.b, 200.0), 0.0)));
}
`,xe=`@group(1) @binding(0) var<storage, read> relief: array<u32>;
struct Grid { u: u32, v: u32, lo: f32, hi: f32 }
@group(1) @binding(1) var<uniform> grid: Grid;
@group(1) @binding(2) var lightTex: texture_2d_array<f32>;
@group(1) @binding(3) var smp: sampler;
struct Glaze { w: u32, h: u32, layer: u32, lod: f32 }
@group(1) @binding(4) var<uniform> glaze: Glaze;

struct Out {
  @builtin(position) clip: vec4f,
  @location(0) @interpolate(linear) own: vec3f,        // where it is, in the cocoon's own frame and as it hangs
  @location(1) body: vec3f,
  @location(2) @interpolate(flat) n: u32,
}

@vertex
fn vertex(@builtin(vertex_index) vi: u32, @builtin(instance_index) n: u32) -> Out {
  let iu = vi % grid.u;
  let iv = vi / grid.u;
  let phi = f32(iu) / f32(grid.u) * 6.28318530718;
  let th = f32(iv) / f32(grid.v) * 3.14159265359;
  let own = vec3f(cos(th), sin(th) * cos(phi), sin(th) * sin(phi));
  let s = shapes[n];
  let at = n * grid.u * (grid.v + 1u) + vi;
  let h = mix(grid.lo, grid.hi, f32((relief[at / 4u] >> ((at % 4u) * 8u)) & 255u) / 255.0);
  let d = s.x.xyz * own.x + s.y.xyz * own.y + s.z.xyz * own.z;
  var o: Out;
  o.body = s.centre.xyz + d * (radial(s, own) + h);
  o.own = own;
  o.n = n;
  o.clip = frame.viewProj * vec4f(place(o.body), 1.0);
  return o;
}

struct Ink { @location(0) light: vec4f, @location(1) soft: vec4f }

@fragment
fn fragment(o: Out) -> Ink {
  let own = normalize(o.body);
  let u = fract(atan2(own.z, own.y) / 6.28318530718);
  let v = acos(clamp(own.x, -1.0, 1.0)) / 3.14159265359;
  let size = vec2f(textureDimensions(lightTex));
  let at = vec2f(u * f32(glaze.w) + 0.5, clamp(v * f32(glaze.h), 0.5, f32(glaze.h) - 0.5)) / size;
  return Ink(vec4f(textureSampleLevel(lightTex, smp, at, glaze.layer, 0.0).rgb * dimmed(o.clip.w), 1.0), vec4f(abs(blurAt(1.0 / o.clip.w)), 1.0, sign(blurAt(1.0 / o.clip.w)), 1.0));
}

// debug: the mesh's lines, and the mesh itself to hide those behind it
@fragment
fn wire() -> @location(0) vec4f { return vec4f(0.56, 0.63, 0.76, 1.0) * 0.6; }
@fragment
fn none() -> @location(0) vec4f { return vec4f(0.0); }
`,me=`// The shells' light, worked out once a frame for every place of a grid over each and not for every pixel of the
// screen: most of them lies under silk. Finer when it is near.
@group(1) @binding(0) var coarseTex: texture_2d_array<f32>;
@group(1) @binding(1) var fineTex: texture_2d_array<f32>;
@group(1) @binding(2) var around: sampler;
@group(1) @binding(3) var detailTex: texture_2d_array<f32>;
@group(1) @binding(4) var lightTex: texture_storage_2d_array<rgba16float, write>;
struct Glaze { w: u32, h: u32, layer: u32, lod: f32 }
@group(1) @binding(5) var<uniform> glaze: Glaze;

// the shadows change slowly: at the corners of every eight by eight, and between
var<workgroup> corner: array<vec3f, 4>;
fn along(uv: vec2f) -> vec3f {
  let phi = uv.x * 6.28318530718;
  let th = uv.y * 3.14159265359;
  return vec3f(cos(th), sin(th) * cos(phi), sin(th) * sin(phi));
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(workgroup_id) tile: vec3u, @builtin(local_invocation_id) l: vec3u, @builtin(local_invocation_index) k0: u32) {
  if (k0 < 4u) {
    let at = (vec2f(tile.xy) + vec2f(f32(k0 & 1u), f32(k0 >> 1u))) * 8.0 / vec2f(f32(glaze.w), f32(glaze.h));
    let o = along(at);
    corner[k0] = veil(o * radial(shapes[body.id.x], o));
  }
  workgroupBarrier();
  // one column more than there are: the first again, to blend round to
  if (id.x > glaze.w || id.y >= glaze.h) { return; }
  let uv = vec2f(f32(id.x % glaze.w) / f32(glaze.w), (f32(id.y) + 0.5) / f32(glaze.h));
  let own = along(uv);
  let n = body.id.x;
  let s = shapes[n];
  let d = own;
  let p = d * radial(s, own);
  let view = normalize(body.eye.xyz - p);
  if (dot(d, view) < -0.42) { return; }
  let f = vec2f(l.xy) / 8.0;
  let shade = mix(mix(corner[0], corner[1], f.x), mix(corner[2], corner[3], f.x), f.y);
  let k = textureSampleLevel(detailTex, around, uv, n, glaze.lod) * 2.0 - 1.0;
  let normal = crinkled(s, own, k);
  var x: array<vec4f, 10>;
  for (var l = 0u; l < 4u; l++) { x[l] = textureSampleLevel(coarseTex, around, uv, n * 4u + l, 0.0) * 2.0 - 1.0; }
  for (var l = 0u; l < 2u; l++) { x[4u + l] = textureSampleLevel(fineTex, around, uv, n * 2u + l, 0.0) * 2.0 - 1.0; }
  x[6] = vec4f(d, view.x);
  x[7] = vec4f(view.yz, normal.xy);
  x[8] = vec4f(normal.z, k.zw, dot(d, view));
  x[9] = vec4f(dot(normal, view), 0.0, 0.0, 0.0);
  textureStore(lightTex, id.xy, glaze.layer, vec4f(min(shaded(run_shell(&x), shade), vec3f(200.0)), 1.0));
}
`,we=`// how much more or less of each lamp's light comes to a few places along every fibre than where nothing stands near

struct Kind { first: u32, n: u32, points: u32, knots: u32, codeFirst: u32, own: u32, count: u32, lit: u32, map: u32, cull: u32, veil: u32, veils: u32, full: u32, stride: u32, wide: f32, rest: u32 }
@group(1) @binding(0) var<uniform> kind: Kind;
// of every fibre only each \`stride\`th point, and the last
fn pointOf(j: u32) -> u32 { return min(j * kind.stride, kind.full - 1u); }
@group(1) @binding(1) var<storage, read> points: array<vec4f>;
@group(1) @binding(2) var<storage, read_write> veils: array<vec2u>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= kind.n * kind.veils) { return; }
  let i = id.x / kind.veils;
  let k = id.x - i * kind.veils;
  let p = points[kind.first + i * kind.full + (k * (kind.full - 1u)) / (kind.veils - 1u)].xyz;
  let v = veil(p);
  veils[kind.veil + id.x] = vec2u(pack2x16float(v.xy), pack2x16float(vec2f(v.z, 0.0)));
}
`,ge=`  var x: array<vec4f, 2>;
  x[0] = vec4f(tangent, view.x);
  x[1] = vec4f(view.yz, dot(tangent, view), 1.0);
  let c = shaded(run_strand(&x), veilAt(i, t));
`,[N,Z,U,L]=[24,40,24,.1],ye=[-N/2,-13,-U/2].map(e=>e*L),be=192,ke=96,q=`const GX = ${N}; const GY = ${Z}; const GZ = ${U}; const CELL = ${L};
`,J=`
fn lampDir(k: u32) -> vec3f {
  let d = shadow.lamps[k].xyz;
  return body.x.xyz * d.x + body.y.xyz * d.y + body.z.xyz * d.z;
}
fn glintHash(x: u32) -> f32 {
  var h = x * 0x8da6b343u;
  h ^= h >> 16u; h *= 0x7feb352du; h ^= h >> 15u; h *= 0x846ca68bu; h ^= h >> 16u;
  return f32(h) / 4294967296.0;
}
// light off a strand's skin, which the networks blur away: a cone about it. Silk isn't round, so it comes and goes.
fn glints(t: vec3f, v: vec3f, n: vec3f, lies: f32, seed: u32, along: f32, lit: vec3f) -> vec3f {
  var sum = vec3f(0.0);
  if (shadow.look.z <= 0.0) { return sum; }
  let tt = normalize(t + n * 0.10 * (glintHash(seed * 5u + 1u) - 0.5));
  let a = dot(tt, v);
  for (var k = 0u; k < 3u; k++) {
    let l = lampDir(k);
    let m = dot(tt, l) + a;
    let facing = mix(1.0, smoothstep(-0.15, 0.45, dot(n, l)), lies);
    sum += shadow.colours[k].rgb * lit[k] * exp(-m * m * 55.0) * facing;
  }
  let flat_ = glintHash(seed * 977u + u32(along * 17.0));
  return sum * shadow.look.z * (0.35 + 2.2 * flat_ * flat_ * flat_);
}
`,Q=e=>e.replace("who: array<vec4u, 3> }","who: array<vec4u, 3>, lit: array<vec4u, 2>, box: vec4f, lamp: vec4f, pupa: vec4f, spine: vec4f }")+J,T=e=>`${q}
@group(1) @binding(${e}) var<storage, read> grid: array<u32>;
fn cell(c: vec3i) -> f32 {
  if (any(c < vec3i(0)) || any(c >= vec3i(GX, GY, GZ))) { return 0.0; }
  return f32(grid[((u32(body.box.w) * GZ + u32(c.z)) * GY + u32(c.y)) * GX + u32(c.x)]);
}
fn silkAt(p: vec3f) -> f32 {
  let x = (p - body.box.xyz) / CELL - 0.5;
  let i = vec3i(floor(x));
  let f = x - floor(x);
  return mix(mix(mix(cell(i), cell(i + vec3i(1, 0, 0)), f.x), mix(cell(i + vec3i(0, 1, 0)), cell(i + vec3i(1, 1, 0)), f.x), f.y),
             mix(mix(cell(i + vec3i(0, 0, 1)), cell(i + vec3i(1, 0, 1)), f.x), mix(cell(i + vec3i(0, 1, 1)), cell(i + vec3i(1, 1, 1)), f.x), f.y), f.z);
}
fn webShade(here: vec3f) -> vec3f {
  var out = vec3f(1.0);
  if (shadow.look.w <= 0.0) { return out; }
  for (var k = 0u; k < 3u; k++) {
    var sum = 0.0;
    for (var s = 0u; s < 8u; s++) { sum += silkAt(here + shadow.lamps[k].xyz * (0.09 + 0.15 * f32(s))); }
    // what is stopped goes on from strand to strand: never quite dark
    out[k] = mix(0.10, 1.0, exp(-sum * 0.15 / 4096.0 * shadow.look.w));
  }
  return out;
}
`,ee=e=>e.replace("@compute",`${T(3)}
@compute`).replace("let v = veil(p);",`var v = veil(p);
  if (kind.cull == 0u) { v *= webShade(place(p)); }`),ne=e=>T(0)+e,te=e=>q+e,ie=`let field = textureSampleLevel(fieldTex, around, uv, body.id.y, 0.0);
  let vv = veilAt(i, t) * field.rgb;
  let c = shaded(run_on(&x), vv) + glints(tangent, view, normal, 1.0, i, t, vv);`,oe=e=>e.replace("let c = shaded(run_on(&x), veilAt(i, t));",ie),re=e=>e.replace("@group(1) @binding(9)",`@group(1) @binding(10) var fieldTex: texture_2d_array<f32>;
@group(1) @binding(9)`),ae=e=>e.replace("let c = shaded(run_strand(&x), veilAt(i, t));",`let vv = veilAt(i, t);
  let c = shaded(run_strand(&x), vv) + glints(tangent, view, view, 0.0, i, t, vv);`),le=e=>e.replace("let c = run_free(&x);",`let vv = veilAt(i, t);
  let c = shaded(run_free(&x), vv) + glints(tangent, view, view, 0.0, i, t, vv);`),se=e=>e.replace("@compute",`@group(1) @binding(6) var fieldTex: texture_2d_array<f32>;
@compute`).replace("  textureStore(lightTex",`  let field = textureSampleLevel(fieldTex, around, uv, body.id.y, 0.0);
  textureStore(lightTex`).replace("min(shaded(run_shell(&x), shade)","min(shaded(run_shell(&x), shade * field.rgb)"),ze={common:Q,veil:ee,field:ne,splat:te,on:oe,shade:re,strand:ae,free:le,glaze:se};export{ye as C,be as F,N as G,he as a,pe as b,de as c,ze as d,ge as e,fe as f,me as g,ke as h,Z as i,U as j,ve as l,ce as m,xe as s,we as v};
