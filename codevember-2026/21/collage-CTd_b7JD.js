import{s as nn,P as on,S as rn,g as an,f as sn,V as ie,r as kt,a as ln,C as cn}from"./cap-CGR2T8kQ.js";import{O as un}from"./OrbitControls-CqYvzNB1.js";import{T as fn}from"./arrange-tuF6cJ3_.js";import{s as hn}from"./show-CzAfRBv9.js";const dn=`// Clouds that happen to look like a head, from the front, and bolts through them. As head.wgsl, but there is no head:
// only whole VDB clouds, stamped where arrange.ts put them.

struct Params {
  size: vec4f, // of the picture marched, radians a pixel, time
  eye: vec4f,
  right: vec4f,
  up: vec4f,
  fore: vec4f,
  box: vec4f, // half the cloud's box, and a voxel
  thick: vec4f, // extinction at density 1; how much of that turns light aside; a step; how deep the picked-out detail is
  fray: vec4f, // how much finer stuff eats the edges, its size, how far it has drifted; how much fine shade
  moon: vec4f, // the way to it
  moonTone: vec4f,
  skyTone: vec4f,
  wire: vec4f, // how wide a bolt is, how bright its branches, its halo's width, how bright its core
  more: vec4f, // the picture's size, full, radians a pixel; how bright the halo
  hot: vec4f, // how white the core is; the finest level there is
  sea: vec4f, // how high the water is, how rough, the time, how much of what is above it gives back
  seaMore: vec4f, // its own colour; 1 if it is there
};
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var lin: sampler;
@group(0) @binding(2) var dense: texture_3d<f32>;
@group(0) @binding(3) var rough: texture_3d<f32>; // the most in each 8 voxels and round them
@group(0) @binding(4) var still: texture_3d<f32>; // the moon's light, the sky's
@group(0) @binding(5) var glow: texture_3d<f32>; // the light of the bolts, and how much that is
@group(0) @binding(7) var grain: texture_3d<f32>;
@group(0) @binding(8) var rep: sampler;

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}
fn place(p: vec3f) -> vec3f { return p / P.box.xyz * 0.5 + 0.5; }
fn density(p: vec3f, level: f32) -> f32 {
  let v = textureSampleLevel(dense, lin, place(p), max(level, P.hot.y)).r;
  return v * v;
}
// with its edges eaten into by finer stuff than the voxels hold
fn fine(p: vec3f) -> f32 {
  let d = density(p, 0.0);
  if (d < 0.002) { return 0.0; }
  // (two of it, going opposite ways: it boils)
  let n = textureSampleLevel(grain, rep, p * P.fray.y + vec3f(0.0, -P.fray.z, 0.0), 0.0).x;
  let m = textureSampleLevel(grain, rep, p * P.fray.y + vec3f(P.fray.z, 0.0, P.fray.z), 0.0).y;
  let eat = P.fray.x * (0.65 * n + 0.35 * m) * exp(-d * 9.0);
  return max(d - eat * 0.16, 0.0) * 1.15;
}
fn span(o: vec3f, d: vec3f) -> vec2f {
  let inv = 1.0 / select(d, vec3f(1e-6), abs(d) < vec3f(1e-6));
  let a = (-P.box.xyz - o) * inv;
  let b = (P.box.xyz - o) * inv;
  let lo = min(a, b);
  let hi = max(a, b);
  return vec2f(max(max(lo.x, max(lo.y, lo.z)), 0.0), min(hi.x, min(hi.y, hi.z)));
}
fn sky(d: vec3f) -> vec3f {
  let up = d.y + 0.12 * (1.0 - P.seaMore.w); // (over the water the haze sits on its horizon)
  return P.skyTone.rgb * (0.16 + 0.5 * exp(-abs(up) * 5.0));
}

// ---- the water ----

// its slope (dh/dx, dh/dz) where it is; waves smaller than a pixel there are left out, or the far water would glitter
fn waves(p: vec2f, foot: f32) -> vec2f {
  var g = vec2f(0.0);
  for (var i = 0; i < 10; i++) {
    let f = f32(i);
    let a = 0.55 * sin(f * 2.39 + 0.4); // (mostly coming at you: the glitter runs down the picture)
    let dir = vec2f(sin(a), cos(a));
    let len = 1.6 * pow(0.72, f);
    let k = 6.2831853 / len;
    // (a whole number of times round in a loop of 12 s)
    let w = max(1.0, round(sqrt(k) * 1.3 * 12.0 / 6.2831853)) * 6.2831853 / 12.0;
    let fade = smoothstep(3.0, 10.0, len / max(foot, 1e-4)); // (well before a pixel: else each one sees a different glint)
    g += dir * cos(dot(dir, p) * k - w * P.sea.z + f * 1.7) * 0.075 * P.sea.y * fade;
  }
  return g;
}
fn fresnel(d: vec3f, n: vec3f) -> f32 { return 0.02 + 0.98 * pow(1.0 - max(dot(-d, n), 0.0), 5.0); }
// where the eye's ray meets the water, how large a pixel is there, and how the water turns it
struct Wet { at: vec3f, n: vec3f, r: vec3f, f: f32 };
fn wet(o: vec3f, d: vec3f, perPixel: f32) -> Wet {
  var out: Wet;
  let t = (P.sea.x - o.y) / d.y;
  out.at = o + d * t;
  let g = waves(out.at.xz, t * perPixel / max(-d.y, 0.04));
  out.n = normalize(vec3f(-g.x, 1.0, -g.y));
  out.r = reflect(d, out.n);
  out.r.y = abs(out.r.y);
  out.f = fresnel(d, out.n);
  return out;
}

// ---- the clouds, seen ----

// (cheap, for what the water gives back: longer steps, no fine shade)
fn cloud(o: vec3f, d: vec3f, jump: f32, cheap: bool) -> vec4f {
  let s = span(o, d);
  var col = vec3f(0.0);
  var left = 1.0;
  if (s.y > s.x) {
    let step = P.thick.z * select(1.0, 1.5, cheap);
    var t = s.x + step * jump;
    for (var i = 0; i < 520 && t < s.y; i++) {
      let p = o + d * t;
      let most = textureSampleLevel(rough, lin, place(p), 0.0).r;
      if (most < 0.004) {
        t += P.box.w * 5.0;
        continue;
      }
      let v = fine(p);
      if (v > 0.001) {
        let ext = v * P.thick.x;
        let q = place(p);
        let g = textureSampleLevel(glow, lin, q, 0.0);
        var lit = 1.0;
        let l = textureSampleLevel(still, lin, q, 0.0);
        if (P.fray.w > 0.0 && g.a > 0.01 && !cheap) {
          // the fine shade: the way the light comes from, and what stands that way close by
          let h = 1.0 / vec3f(textureDimensions(glow));
          let up = vec3f(
            textureSampleLevel(glow, lin, q + vec3f(h.x, 0.0, 0.0), 0.0).a,
            textureSampleLevel(glow, lin, q + vec3f(0.0, h.y, 0.0), 0.0).a,
            textureSampleLevel(glow, lin, q + vec3f(0.0, 0.0, h.z), 0.0).a) - g.a;
          let to = up / max(length(up), 1e-5);
          let w = P.thick.w;
          let dark = (fine(p + to * w * 0.35) * 0.5 + fine(p + to * w) * 0.8 + density(p + to * w * 2.2, 1.0) * 1.2) * w * P.thick.x;
          lit = mix(1.0, 0.13 + 1.9 * exp(-dark * 0.5), P.fray.w);
        }
        let source = g.rgb * lit + P.moonTone.rgb * l.x + P.skyTone.rgb * l.y;
        let through = exp(-ext * step);
        col += left * (1.0 - through) * source;
        left *= through;
        if (left < 0.008) { left = 0.0; break; }
      }
      t += step;
    }
  }
  return vec4f(col, left);
}
@fragment
fn march(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = (at.xy / P.size.xy * 2.0 - 1.0) * vec2f(1.0, -1.0);
  let o = P.eye.xyz;
  let d = normalize(P.fore.xyz + P.right.xyz * uv.x + P.up.xyz * uv.y);
  let jump = fract(52.9829189 * fract(dot(floor(at.xy), vec2f(0.06711056, 0.00583715))));
  var c = cloud(o, d, jump, false);
  if (P.seaMore.w > 0.0 && d.y < 0.0 && c.a > 0.004) {
    // the water: what is above it, by its waves, and its own dark (the bolts in it are added at full size, in over)
    let w = wet(o, d, P.size.z);
    let back = cloud(w.at, w.r, jump, true);
    c = vec4f(c.rgb + c.a * (w.f * P.sea.w * (back.rgb + back.a * sky(w.r)) + P.seaMore.rgb), c.a);
  }
  return c;
}

// ---- the bolts ----

struct Piece { a: vec4f, b: vec4f };
@group(0) @binding(9) var<storage, read> pieces: array<Piece>;
struct Wire { glow: vec4f, tone: vec4f }; // how far up it has come, how bright; its colour
@group(0) @binding(10) var<uniform> W: array<Wire, 6>;
struct Ribbon {
  @builtin(position) at: vec4f,
  @location(0) side: vec2f, // across, and the core's share of the width
  @location(1) bright: vec2f, // core, halo
  @location(2) @interpolate(flat) tone: vec3f,
};
@vertex
fn ribbon(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Ribbon { return ribbonOf(v, i, false); }
// as seen in still water: drawn as though it hung upside down under it, and looked at through the water by over
@vertex
fn ribbonSea(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Ribbon { return ribbonOf(v, i, true); }
fn ribbonOf(v: u32, i: u32, sea: bool) -> Ribbon {
  var out: Ribbon;
  let c = v % 10u;
  let k = v / 10u; // (which of them: told by the first vertex drawn)
  var A = pieces[i].a;
  var Z = pieces[i].b;
  let real = mat2x3f(A.xyz, Z.xyz);
  if (sea) {
    A.y = 2.0 * P.sea.x - A.y;
    Z.y = 2.0 * P.sea.x - Z.y;
  }
  let lum = abs(A.w);
  let main = A.w > 0.0;
  let w = W[k];
  var fire = w.glow.y * smoothstep(w.glow.x - 0.04, w.glow.x + 0.02, Z.w) * select(P.wire.y * lum, 1.0, main);
  out.at = vec4f(2.0, 2.0, 2.0, 1.0);
  if (fire < 0.0015) { return out; }
  let end = (c == 1u || c == 2u || c == 4u);
  let side = select(-1.0, 1.0, c == 2u || c == 4u || c == 5u);
  let source = A.xyz - P.eye.xyz;
  let to = Z.xyz - P.eye.xyz;
  let view = vec3f(dot(P.right.xyz, P.right.xyz), dot(P.up.xyz, P.up.xyz), 0.0);
  let pa = vec3f(dot(source, P.right.xyz) / view.x, dot(source, P.up.xyz) / view.y, dot(source, P.fore.xyz));
  let pb = vec3f(dot(to, P.right.xyz) / view.x, dot(to, P.up.xyz) / view.y, dot(to, P.fore.xyz));
  if (pa.z < 0.05 || pb.z < 0.05) { return out; }
  let half = P.more.xy * 0.5;
  let a = pa.xy / pa.z * half;
  let b = pb.xy / pb.z * half;
  let along = normalize(b - a + vec2f(1e-4, 0.0));
  let r = P.wire.x * select(0.25 + 0.6 * sqrt(lum), 1.0, main);
  let z = mix(pa.z, pb.z, f32(end));
  let px = P.more.z;
  let wane = pow(min(fire, 1.0), 0.7); // (its middle goes out before its light does)
  let core = sqrt(r * r / (z * z * px * px) + 0.3); // in pixels
  let wide = core * 2.2 + P.wire.z * r / (z * px) * 3.0 + 1.0;
  let pt = mix(a, b, f32(end)) + (vec2f(-along.y, along.x) * side + along * select(-0.25, 0.25, end)) * wide;
  // how much of it gets through the cloud before it (in the water: on its way down to the water and up to the eye,
  // as straight as from the eye's own image under the water)
  let p = mix(real[0], real[1], f32(end));
  let eye = select(P.eye.xyz, vec3f(P.eye.x, 2.0 * P.sea.x - P.eye.y, P.eye.z), sea);
  let d = normalize(eye - p);
  var deep = 0.0;
  let n = 64;
  let far = min(span(p, d).y, length(eye - p));
  fire *= smoothstep(0.05, 0.4, length(eye - p)); // (not in one's face)
  for (var s = 0; s < n; s++) {
    let x = (f32(s) + 0.5) / f32(n);
    deep += fine(p + d * far * x * x) * 2.0 * x;
  }
  let through = exp(-deep * far / f32(n) * P.thick.x);
  out.at = vec4f(pt / half, 0.5, 1.0);
  out.side = vec2f(side * wide, core);
  out.bright = vec2f(fire * wane * through * min(1.0, r / (z * px) / core), fire * through * sqrt(lum));
  out.tone = w.tone.rgb;
  return out;
}
@fragment
fn spark(in: Ribbon) -> @location(0) vec4f {
  let x = in.side.x / in.side.y;
  let skin = exp(-abs(in.side.x) / (in.side.y * P.wire.z)) * 0.06;
  return vec4f(mix(in.tone, vec3f(1.0), P.hot.x) * P.wire.w * in.bright.x * exp(-x * x) + in.tone * P.more.w * in.bright.y * skin, 1.0);
}

// ---- putting it together, a slice at a time, the most of everything that is there ----

struct Stamp {
  x: vec4f, // its own axes, as the world's; and which cloud
  y: vec4f, // and how strong
  z: vec4f, // and the most its picture means
  at: vec4f, // its middle, and how large
  half: vec4f, // half of it, at size 1; and how worn its base is
};
struct Slice {
  z: f32, swellSize: f32, swell: f32, body: f32, // which; how fine the skin's swelling is, how far it goes; how dense she is
  half: vec4f, // of her box; how far in from her skin she is solid
  carve: vec4f, // the eyes, the mouth, how ragged they are; how wide her muzzle
  inside: vec4f, // how hollow, how thick the wall is, wisps in there; how soft her edge
  clump: vec4f, // how clumpy she is, and how fine that; voxels a texel
};
@group(0) @binding(11) var<uniform> S: Slice;
@group(0) @binding(12) var cloud0: texture_3d<f32>;
@group(0) @binding(13) var cloud1: texture_3d<f32>;
@group(0) @binding(14) var cloud2: texture_3d<f32>;
@group(0) @binding(15) var cloud3: texture_3d<f32>;
@group(0) @binding(32) var cloud4: texture_3d<f32>;
@group(0) @binding(33) var cloud5: texture_3d<f32>;
@group(0) @binding(34) var cloud6: texture_3d<f32>;
@group(0) @binding(35) var cloud7: texture_3d<f32>;
@group(0) @binding(36) var cloud8: texture_3d<f32>;
@group(0) @binding(37) var cloud9: texture_3d<f32>;
@group(0) @binding(23) var<storage, read> stamps: array<Stamp>;
fn cloudAt(k: i32, q: vec3f) -> f32 {
  switch k {
    case 0: { return textureSampleLevel(cloud0, lin, q, 0.0).r; }
    case 1: { return textureSampleLevel(cloud1, lin, q, 0.0).r; }
    case 2: { return textureSampleLevel(cloud2, lin, q, 0.0).r; }
    case 3: { return textureSampleLevel(cloud3, lin, q, 0.0).r; }
    case 4: { return textureSampleLevel(cloud4, lin, q, 0.0).r; }
    case 5: { return textureSampleLevel(cloud5, lin, q, 0.0).r; }
    case 6: { return textureSampleLevel(cloud6, lin, q, 0.0).r; }
    case 7: { return textureSampleLevel(cloud7, lin, q, 0.0).r; }
    case 8: { return textureSampleLevel(cloud8, lin, q, 0.0).r; }
    default: { return textureSampleLevel(cloud9, lin, q, 0.0).r; }
  }
}
fn slicePlace(at: vec2f) -> vec3f {
  let n = round(P.box.xyz * 2.0 / P.box.w / S.clump.z);
  return (vec3f(at, S.z + 0.5) / n * 2.0 - 1.0) * P.box.xyz;
}
// nothing at the block's sides
fn walls(p: vec3f) -> f32 {
  let e = P.box.xyz - abs(p);
  return smoothstep(0.0, 0.12, min(e.x, min(e.y, e.z)));
}
struct Quad { @builtin(position) at: vec4f, @location(0) @interpolate(flat) i: u32 };
@vertex
fn stampQuad(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Quad {
  let s = stamps[i];
  let p = slicePlace(vec2f(0.0));
  let r = length(s.half.xyz) * s.at.w;
  let dz = p.z - s.at.z;
  var out: Quad;
  out.i = i;
  out.at = vec4f(2.0, 2.0, 0.0, 1.0);
  if (abs(dz) < r) {
    let c = vec2f(f32(v == 1u || v == 2u || v == 4u), f32(v == 2u || v == 4u || v == 5u)) * 2.0 - 1.0;
    let q = (s.at.xy + c * sqrt(r * r - dz * dz)) / P.box.xy;
    out.at = vec4f(q.x, -q.y, 0.0, 1.0); // (the picture's rows go up the block)
  }
  return out;
}
@fragment
fn stamp(in: Quad) -> @location(0) vec4f {
  let s = stamps[in.i];
  let p = slicePlace(in.at.xy);
  let q = p - s.at.xyz;
  let u = vec3f(dot(q, s.x.xyz), dot(q, s.y.xyz), dot(q, s.z.xyz)) / (s.half.xyz * s.at.w) * 0.5 + 0.5;
  if (any(u < vec3f(0.0)) || any(u > vec3f(1.0))) { discard; }
  let v = cloudAt(i32(s.x.w), u);
  // (its flat base worn ragged, by billows coming up from below)
  let n = textureSampleLevel(grain, rep, p * 1.3, 0.0);
  let worn = smoothstep(0.0, 0.25, u.y - s.half.w * (1.4 * n.x + 0.6 * n.y - 0.75));
  var d = v * v * s.z.w * s.y.w * walls(p) * mix(1.0, worn, step(0.001, s.half.w));
  return vec4f(sqrt(clamp(d, 0.0, 1.0)), 0.0, 0.0, 1.0);
}
@group(0) @binding(16) var below: texture_3d<f32>;
@fragment
fn shrink(@builtin(position) at: vec4f) -> @location(0) vec4f {
  // (the mean of the density, not of its root)
  var sum = 0.0;
  for (var i = 0; i < 8; i++) {
    let v = textureLoad(below, vec3i(vec2i(at.xy) * 2, i32(S.z) * 2) + vec3i(i & 1, (i >> 1) & 1, i >> 2), 0).r;
    sum += v * v;
  }
  return vec4f(sqrt(sum / 8.0), 0.0, 0.0, 1.0);
}
@fragment
fn roughen(@builtin(position) at: vec4f) -> @location(0) vec4f {
  // of the picture two sizes down, the most in two texels and one round them
  let n = vec3i(textureDimensions(below));
  let c = vec3i(vec2i(at.xy), i32(S.z)) * 2;
  var most = 0.0;
  for (var z = -2; z < 4; z++) { for (var y = -2; y < 4; y++) { for (var x = -2; x < 4; x++) {
    most = max(most, textureLoad(below, clamp(c + vec3i(x, y, z), vec3i(0), n - 1), 0).r);
  } } }
  return vec4f(most * 6.0, 0.0, 0.0, 1.0);
}

// ---- finer stuff: billows and, finer, again (repeats) ----

@group(0) @binding(17) var grainOut: texture_storage_3d<rgba8unorm, write>;
fn scramble(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
fn unit01(v: u32) -> f32 { return f32(v >> 8u) / 16777216.0; }
fn worley(p: vec3f, cells: i32) -> f32 {
  let i = vec3i(floor(p));
  var best = 9.0;
  for (var z = -1; z < 2; z++) { for (var y = -1; y < 2; y++) { for (var x = -1; x < 2; x++) {
    let c = i + vec3i(x, y, z);
    let w = ((c % cells) + cells) % cells;
    let h = scramble(u32(w.x) + 137u * u32(w.y) + 7919u * u32(w.z) + u32(cells) * 31337u);
    let h2 = scramble(h);
    let q = vec3f(c) + vec3f(unit01(h), unit01(h2), unit01(scramble(h2))) - p;
    best = min(best, dot(q, q));
  } } }
  return clamp(sqrt(best), 0.0, 1.0);
}
@compute @workgroup_size(4, 4, 4)
fn makeGrain(@builtin(global_invocation_id) id: vec3u) {
  let u = (vec3f(id) + 0.5) / 96.0;
  let a = 0.6 * worley(u * 6.0, 6) + 0.4 * worley(u * 12.0, 12);
  let b = 0.6 * worley(u * 18.0, 18) + 0.4 * worley(u * 30.0, 30);
  textureStore(grainOut, id, vec4f(a, b, 0.0, 1.0));
}

// ---- the light in the clouds, worked out once ----

struct Bake { first: u32, many: u32, turn: u32, pad: u32, worth: f32, mean: f32, pad1: f32, pad2: f32, size: vec4u };
@group(0) @binding(18) var<uniform> K: Bake;
@group(0) @binding(19) var<storage, read_write> tallied: array<atomic<u32>>;
@group(0) @binding(20) var<storage, read> done: array<u32>;
@group(0) @binding(21) var made: texture_storage_3d<rgba16float, write>;

var<private> seed: u32;
fn rnd() -> f32 {
  seed = scramble(seed);
  return unit01(seed);
}
fn anyway() -> vec3f {
  let z = rnd() * 2.0 - 1.0;
  let a = rnd() * 6.2831853;
  let r = sqrt(max(1.0 - z * z, 0.0));
  return vec3f(r * cos(a), z, r * sin(a));
}
@compute @workgroup_size(64)
fn photons(@builtin(global_invocation_id) id: vec3u) {
  let index = id.x + K.turn * 262144u;
  seed = scramble(index ^ 0x5bd1e995u);
  let k = min(u32(unit01(index * 3679390609u) * f32(K.many)), K.many - 1u) + K.first;
  let A = pieces[k].a;
  let Z = pieces[k].b;
  var p = mix(A.xyz, Z.xyz, rnd());
  let channel = min(u32(Z.w * 4.0), 3u);
  let worth = length(Z.xyz - A.xyz) / K.mean * 64.0;
  var d = anyway();
  var want = -log(max(rnd(), 1e-6));
  if (any(abs(p) > P.box.xyz)) { // (from outside: it starts where it comes in)
    let s = span(p, d);
    if (s.y <= s.x) { return; }
    p += d * s.x;
  }
  let size = vec3f(K.size.xyz);
  let step = P.box.w * 4.0;
  for (var i = 0; i < 900; i++) {
    p += d * step;
    if (any(abs(p) >= P.box.xyz)) { return; }
    let c = vec3u(place(p) * size);
    atomicAdd(&tallied[((c.z * K.size.y + c.y) * K.size.x + c.x) * 4u + channel], u32(worth));
    let ext = density(p, 2.0) * P.thick.x * P.thick.y;
    want -= ext * step;
    if (want < 0.0) {
      d = anyway();
      want = -log(max(rnd(), 1e-6));
    }
  }
}
@compute @workgroup_size(4, 4, 4)
fn settle(@builtin(global_invocation_id) id: vec3u) {
  let n = vec3i(K.size.xyz);
  let p = vec3i(id);
  if (any(p >= n)) { return; }
  var sum = vec4f(0.0);
  var area = 0.0;
  for (var r = 0; r <= 2; r++) {
    for (var z = -r; z <= r; z++) { for (var y = -r; y <= r; y++) { for (var x = -r; x <= r; x++) {
      if (max(abs(x), max(abs(y), abs(z))) != r) { continue; }
      let q = p + vec3i(x, y, z);
      if (any(q < vec3i(0)) || any(q >= n)) { continue; }
      let i = u32((q.z * n.y + q.y) * n.x + q.x) * 4u;
      let w = exp(-f32(x * x + y * y + z * z) * 0.5);
      sum += w * vec4f(f32(done[i]), f32(done[i + 1u]), f32(done[i + 2u]), f32(done[i + 3u]));
      area += w;
    } } }
    if (r > 0 && dot(sum, vec4f(1.0)) > 64.0 * 900.0) { break; }
  }
  textureStore(made, p, sum / area * K.worth);
}
@compute @workgroup_size(4, 4, 4)
fn moonlight(@builtin(global_invocation_id) id: vec3u) {
  let n = vec3i(K.size.xyz);
  let c = vec3i(id);
  if (any(c >= n)) { return; }
  let p = ((vec3f(c) + 0.5) / vec3f(n) * 2.0 - 1.0) * P.box.xyz;
  var out = vec4f(0.0, 0.0, 0.0, 1.0);
  for (var k = 0; k < 7; k++) {
    var d = P.moon.xyz;
    if (k > 0) {
      let a = f32(k) * 2.399963;
      let y = 1.0 - (f32(k) - 0.5) / 6.0 * 1.15;
      d = vec3f(cos(a) * sqrt(max(1.0 - y * y, 0.0)), y, sin(a) * sqrt(max(1.0 - y * y, 0.0)));
    }
    let far = span(p, d).y;
    var deep = 0.0;
    for (var i = 0; i < 40; i++) {
      let x = (f32(i) + 0.5) / 40.0;
      deep += density(p + d * far * x * x, 1.0) * 2.0 * x;
    }
    deep *= far / 40.0 * P.thick.x;
    // what is turned aside is not lost: some of it comes all the same
    let t = 0.55 * exp(-deep) + 0.3 * exp(-deep * 0.35) + 0.15 * exp(-deep * 0.1);
    if (k == 0) { out.x = t; } else { out.y += t / 6.0; }
  }
  textureStore(made, c, out);
}

// ---- the light of all the bolts, a frame's ----

struct Gather { shine: array<vec4f, 6>, tone: array<vec4f, 6>, near: vec4f }; // how bright each quarter of each is; its colour; how white the light is close by
@group(0) @binding(25) var<uniform> G: Gather;
@group(0) @binding(26) var glow0: texture_3d<f32>;
@group(0) @binding(27) var glow1: texture_3d<f32>;
@group(0) @binding(28) var glow2: texture_3d<f32>;
@group(0) @binding(29) var glow3: texture_3d<f32>;
@group(0) @binding(30) var glow4: texture_3d<f32>;
@group(0) @binding(31) var glow5: texture_3d<f32>;
fn glowAt(k: u32, c: vec3u) -> vec4f {
  switch k {
    case 0u: { return textureLoad(glow0, c, 0); }
    case 1u: { return textureLoad(glow1, c, 0); }
    case 2u: { return textureLoad(glow2, c, 0); }
    case 3u: { return textureLoad(glow3, c, 0); }
    case 4u: { return textureLoad(glow4, c, 0); }
    default: { return textureLoad(glow5, c, 0); }
  }
}
@compute @workgroup_size(4, 4, 4)
fn gather(@builtin(global_invocation_id) id: vec3u) {
  var out = vec4f(0.0);
  for (var k = 0u; k < 6u; k++) {
    if (G.tone[k].w == 0.0) { continue; }
    let lit = dot(glowAt(k, id), G.shine[k]);
    out += lit * vec4f(mix(G.tone[k].rgb, vec3f(1.0), G.near.x * lit / (lit + G.near.y)), 1.0);
  }
  textureStore(made, id, out);
}

// ---- the clouds over the sky, at full size ----

@group(0) @binding(22) var marched: texture_2d<f32>;
@group(0) @binding(38) var mirrored: texture_2d<f32>; // the bolts, upside down under the water
@fragment
fn over(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = at.xy / P.more.xy;
  let h = 0.5 / vec2f(textureDimensions(marched));
  var c = vec4f(0.0);
  for (var i = 0; i < 4; i++) { c += 0.25 * textureSampleLevel(marched, lin, uv + h * vec2f(f32(i & 1) * 2.0 - 1.0, f32(i >> 1) * 2.0 - 1.0), 0.0); }
  let q = (uv * 2.0 - 1.0) * vec2f(1.0, -1.0);
  let d = normalize(P.fore.xyz + P.right.xyz * q.x + P.up.xyz * q.y);
  if (P.seaMore.w > 0.0 && d.y < 0.0) {
    // the bolts in the water: where in the picture of them, upside down, this way off the water looks
    let w = wet(P.eye.xyz, d, P.more.z);
    let m = vec3f(w.r.x, -w.r.y, w.r.z); // (the same way, in the picture drawn from above)
    let z = dot(m, P.fore.xyz);
    if (z > 0.01) {
      let s = vec2f(dot(m, P.right.xyz) / dot(P.right.xyz, P.right.xyz), dot(m, P.up.xyz) / dot(P.up.xyz, P.up.xyz)) / z;
      let at2 = (s * vec2f(1.0, -1.0)) * 0.5 + 0.5;
      // (a little blurred, most of all down the picture, as the streaks go)
      let h2 = 1.0 / vec2f(textureDimensions(mirrored));
      var b = vec3f(0.0);
      for (var i = -2; i <= 2; i++) {
        let w2 = 1.0 - abs(f32(i)) * 0.3;
        b += w2 * (textureSampleLevel(mirrored, lin, at2 + h2 * vec2f(0.5 * f32(i & 1) - 0.25, 1.5 * f32(i)), 0.0).rgb);
      }
      b /= 3.8;
      return vec4f(c.rgb + c.a * w.f * P.sea.w * b, 1.0);
    }
    return vec4f(c.rgb, 1.0);
  }
  return vec4f(c.rgb + c.a * sky(d), 1.0);
}
`,P=12,J=6,zt=7,ce=[512,416,448],be=.0068,Pt=.02,le=ce.map(S=>S*be/2),F=ce.map(S=>S/4),Mt=4,St=7.5,At=-1.2,pn=-1,mn=["01","02","03","04","05","06","07","08","09","10"],gn=["off","sea","sockets","crawl","through","eyes","ears","mouth","down","frame","behind"],e={rate:1.4,restrikes:3,tail:.4,hum:0,flicker:.5,only:"all",freeze:!1,moment:2,bolt1:"sockets",bolt2:"through",bolt3:"behind",bolt4:"ears",bolt5:"sockets",bolt6:"sea",seed:4,depth:.03,weave:.14,stray:.06,bends:7,cell:.024,eta:4.5,forks:3,sparks:18,core:.0022,hot:24,white:.75,halo:2,haloWide:5,branches:.6,flash:.42,toneA:"#98a8ff",toneB:"#98a8ff",near:.5,shade:1,shadeDeep:.045,moon:.05,moonTone:"#8aa6d8",moonTurn:140,moonHigh:38,sky:.008,skyTone:"#33415f",lots:8,thick:800,aside:.55,fray:.3,fraySize:1.1,boil:1,step:.007,pieces:12,arrange:3,smallest:.2,largest:.5,eyesOpen:.85,loose:1,deep:.2,cover:.05,power:1,tilt:25,ragged:.2,backdrop:0,backZ:-.85,socket:-.45,water:!0,waterAt:-1.6,rough:.35,shine:1,seaTone:"#010204",fov:34,sway:.06,exposure:1,bloom:.075,spread:.85,colour:1.05,grain:.025,vignette:.5,detail:1.6},je={...e},wn={rate:[0,8,.1],restrikes:[0,8,1],tail:[.05,2,.01],hum:[0,2,.01],flicker:[0,1,.01],moment:[0,P,.01],seed:[1,99,1],depth:[-.3,.4,.005],weave:[0,.5,.005],stray:[0,.4,.005],bends:[3,16,1],cell:[.012,.08,.001],eta:[2.5,10,.1],forks:[0,12,1],sparks:[0,160,1],core:[5e-4,.02,1e-4],hot:[0,100,.5],white:[0,1,.01],halo:[0,30,.1],haloWide:[1,20,.1],branches:[0,2,.05],flash:[0,4,.01],near:[0,1,.01],shade:[0,1,.01],shadeDeep:[.005,.2,.001],moon:[0,1.5,.005],moonTurn:[-180,180,1],moonHigh:[0,90,1],sky:[0,.4,.002],lots:[1,64,1],thick:[5,1200,1],aside:[.05,1,.01],fray:[0,3,.05],fraySize:[.2,6,.05],boil:[0,6,1],step:[.003,.03,5e-4],pieces:[3,40,1],arrange:[1,99,1],smallest:[.08,.6,.01],largest:[.15,1,.01],eyesOpen:[0,2.5,.05],loose:[.5,4,.05],deep:[0,.8,.01],cover:[.005,.5,.005],power:[.2,3,.05],tilt:[0,90,1],ragged:[0,.6,.01],backdrop:[0,1,.01],backZ:[-1.4,0,.01],socket:[-1.3,.4,.01],waterAt:[-3,-1.45,.01],rough:[0,4,.01],shine:[0,3,.01],fov:[12,80,1],sway:[0,1.5,.01],exposure:[.1,4,.01],bloom:[0,.6,.005],spread:[.3,1.2,.01],colour:[0,2,.01],grain:[0,.1,.005],vignette:[0,1.5,.01],detail:[.2,6,.1]},yn={when:["rate","restrikes","tail","hum","flicker","only","freeze","moment"],"where the bolts go":["socket","bolt1","bolt2","bolt3","bolt4","bolt5","bolt6","seed","depth","weave","stray","bends"],"the bolts":["cell","eta","forks","sparks","branches","core","hot","white","halo","haloWide"],light:["flash","toneA","toneB","near","shade","shadeDeep","moon","moonTone","moonTurn","moonHigh","sky","skyTone","lots"],cloud:["thick","aside","fray","fraySize","boil","step"],"the clouds":["pieces","arrange","smallest","largest","eyesOpen","loose","deep","cover","power","tilt","ragged","backdrop","backZ"],"the sea":["water","waterAt","rough","shine","seaTone"],eye:["fov","sway"],picture:["exposure","bloom","spread","colour","grain","vignette","detail"]},Tt={rate:"strikes a second; 0: only the hum, and B",restrikes:"how many times each strike flickers again",tail:"how long a strike's light lasts, seconds",hum:"how bright the bolts are all the while",only:"one bolt alone",freeze:"stop at `moment`",depth:"how far under her skin the crawling bolts run (below 0: outside)",weave:"how far in and out of it they go",stray:"how far off its route a bolt is",bends:"how many points a crawling bolt goes by",cell:"how fine a bolt's kinks are",eta:"low: bushy, high: straight",white:"how white a bolt's middle is",toneA:"bolts 1, 3, 5",toneB:"bolts 2, 4, 6",near:"how white the light is close to a bolt",shade:"picked-out detail",shadeDeep:"how deep that looks",lots:"quarter millions of photons for each bolt: fewer is quicker and noisier",thick:"low: you see into her",aside:"low: the light goes deep, high: it stays by the bolt",boil:"how many times over the edges drift in a loop",pieces:"how many clouds make her",arrange:"another way of putting them there",smallest:"the size of the smallest cloud",largest:"and of the largest",eyesOpen:"how wide the gaps for her eyes are",loose:"high: only roughly her (coarser likeness)",deep:"how far in and out they are",cover:"how thin a cloud may be and still count as covering",power:"how dense the clouds are",tilt:"how far over a cloud may lean, degrees",ragged:"how worn the flat bases of the clouds are",backdrop:"a cloud behind her face, seen through her eyes (0: none)",backZ:"how far back it is",socket:"how far back the bolts behind her eyes run",step:"smaller: finer and slower",detail:"millions of pixels marched"},vn=new Set(["socket","water","waterAt","bolt1","bolt2","bolt3","bolt4","bolt5","bolt6","seed","depth","weave","stray","bends","cell","eta","forks","sparks"]),bn=new Set(["power","ragged","backdrop","backZ"]),xn=new Set(["thick","aside","lots"]),kn=new Set(["thick","moonTurn","moonHigh"]),zn=new Set(["pieces","arrange","smallest","largest","eyesOpen","loose","deep","cover","tilt"]),_t={storm:{},"daylight, for the shape":{rate:0,hum:0,moon:.9,moonTone:"#ffe9cf",moonTurn:55,moonHigh:40,sky:.06,skyTone:"#5c7cb0"},amber:{toneA:"#ffb45c",toneB:"#ff8a3c",near:.45,skyTone:"#2a2f3c"},"two colours":{toneA:"#5c8cff",toneB:"#ff5ca8",hum:.06,near:.15},"teal, over the sea":{toneA:"#5ad8ff",toneB:"#3ab4ff",near:.4,skyTone:"#0b1c27",seaTone:"#000305",bolt3:"sea",rate:1.1},"lit from inside":{bolt1:"sockets",bolt2:"sockets",bolt3:"off",bolt4:"off",bolt5:"off",bolt6:"off",hum:.15,rate:2,moon:.02},"thin, see the bolts":{thick:160,hum:.12,aside:.8},"just clouds":{eyesOpen:0,loose:4}},ve=(S,I=1)=>new cn(S).toArray().map(V=>V*I),qt=(S,I=0,V=1)=>Math.min(V,Math.max(I,S)),Pn=async({wrap:S,canvas:I})=>{const V=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!V)throw new Error("WebGPU is not available");const c=await V.requestDevice(),We=I.getContext("webgpu"),Ke=navigator.gpu.getPreferredCanvasFormat();We.configure({device:c,format:Ke,alphaMode:"opaque"});const q="rgba16float",U=c.createShaderModule({code:dn}),xe=c.createShaderModule({code:hn}),Bt={color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}},L=(o,r,n,t=!1,i="vert")=>c.createRenderPipeline({layout:"auto",vertex:{module:o,entryPoint:i},fragment:{module:o,entryPoint:r,targets:[{format:n,blend:t?Bt:void 0}]}}),X=o=>c.createComputePipeline({layout:"auto",compute:{module:U,entryPoint:o}}),Ot={color:{operation:"max",srcFactor:"one",dstFactor:"one"},alpha:{operation:"max",srcFactor:"one",dstFactor:"one"}},Ze=((o,r)=>c.createRenderPipeline({layout:"auto",vertex:{module:U,entryPoint:o},fragment:{module:U,entryPoint:r,targets:[{format:"r8unorm",blend:Ot}]}}))("stampQuad","stamp"),Gt=L(U,"shrink","r8unorm"),Ut=L(U,"roughen","r8unorm"),Ve=L(U,"march",q),Ye=L(U,"over",q),He=L(U,"spark",q,!0,"ribbon"),$e=L(U,"spark",q,!0,"ribbonSea"),Lt=X("makeGrain"),Et=X("photons"),Rt=X("settle"),Ct=X("moonlight"),Qe=X("gather"),Je=L(xe,"down",q),Xe=L(xe,"up",q,!0),et=L(xe,"frag",Ke),Y=o=>c.createBuffer({size:o,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),ee=new Float32Array(64),B=Y(ee.byteLength),ke=Y(192),tt=Y(208),ze=Y(48),Pe=Y(80),nt=c.createBuffer({size:ce[2]*80,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),te=Y(48),ot={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"},O=c.createSampler(ot),ue=c.createSampler({...ot,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),N=(o,r,n,t=1)=>c.createTexture({size:o,dimension:"3d",format:r,mipLevelCount:t,usage:GPUTextureUsage.TEXTURE_BINDING|n}),A=(o,r)=>c.createBindGroup({layout:o.getBindGroupLayout(0),entries:Object.entries(r).map(([n,t])=>({binding:+n,resource:t instanceof GPUBuffer?{buffer:t}:t instanceof GPUTexture?t.createView():t}))}),g={grow:!0,rebuild:2,moon:!0,relight:!0,fresh:!0,arrange:!1},y={frame:0,hold:null,time:0,scale:1,skies:1,busy:1,pieces:0,baked:0,loaded:0,composed:0,grown:0,arranged:0,arranging:0},Dt=performance.now(),H=await Promise.all(mn.map(async o=>{const r=await fetch(`./clouds/small/${o}.vol`),n=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[t,i,l,s]=new Float32Array(n,0,4),a=N([t,i,l],"r8unorm",GPUTextureUsage.COPY_DST);return c.queue.writeTexture({texture:a},new Uint8Array(n,16),{bytesPerRow:t,rowsPerImage:i},[t,i,l]),{tex:a,half:[t,i,l].map(u=>u*Pt/2),most:s,dims:[t,i,l],bytes:new Uint8Array(n,16),source:Pt}})),rt=await new Response((await fetch("./clouds/suzanne.bin")).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[ne,oe,fe,at,st,it,An]=new Float32Array(rt,0,7),lt=new Int8Array(rt,28,ne*oe*fe);y.loaded=performance.now()-Dt;const Me=new Worker(new URL(""+new URL("worker-xPk5CWax.js",import.meta.url).href,import.meta.url),{type:"module"});Me.postMessage({clouds:H.map(o=>({dims:o.dims,most:o.most,bytes:o.bytes.slice(),source:o.source})),her:{nx:ne,ny:oe,nz:fe,half:[at,st,it],distances:lt.slice()}});let Se=null,Ae="";const ct=()=>{const o=[e.pieces,e.arrange,e.smallest,e.largest,e.eyesOpen,e.loose,e.deep,e.cover,e.tilt].join();o!==Ae&&(Ae=o,y.arranging=1,Me.postMessage({key:o,ask:{pieces:e.pieces,seed:e.arrange,smallest:e.smallest,largest:Math.max(e.smallest,e.largest),eyes:e.eyesOpen,loose:e.loose,deep:e.deep,soft:e.cover*800,half:le,steps:6e4,far:St,eyeY:At,tilt:e.tilt*Math.PI/180}}))},Ft=new Promise(o=>{Me.onmessage=r=>{r.data.key===Ae&&(Se=r.data,y.arranged=r.data.ms,y.arranging=0,g.rebuild=2,o())}});ct(),await Ft;const Te=GPUTextureUsage.RENDER_ATTACHMENT,E=N(ce,"r8unorm",Te,Mt),ut=N(ce.map(o=>o/8),"r8unorm",Te),re=N([96,96,96],"rgba8unorm",GPUTextureUsage.STORAGE_BINDING),ft=N(F,q,GPUTextureUsage.STORAGE_BINDING),j=Array.from({length:J},()=>N(F,q,GPUTextureUsage.STORAGE_BINDING)),ht=N(F,q,GPUTextureUsage.STORAGE_BINDING),_e=c.createBuffer({size:F[0]*F[1]*F[2]*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),k=(o,...r)=>ee.set(r,o*4),qe=()=>{k(5,...le,be),k(6,e.thick,e.aside,e.step,e.shadeDeep);const[o,r]=[e.moonTurn*Math.PI/180,e.moonHigh*Math.PI/180];k(8,Math.sin(o)*Math.cos(r),Math.sin(r),Math.cos(o)*Math.cos(r))};let Be=0;const dt=(o,r,n)=>{const t=Math.max(1,o.depthOrArrayLayers>>r),i=[...new Array(17).fill(0),1<<r],l=new Float32Array(t*20);for(let a=0;a<t;a++)l.set([a,...i],a*20);c.queue.writeBuffer(nt,0,l);const s=c.createCommandEncoder();for(let a=0;a<t;a++){s.copyBufferToBuffer(nt,a*80,Pe,0,80);const u=s.beginRenderPass({colorAttachments:[{view:o.createView({baseMipLevel:r,mipLevelCount:1}),depthSlice:a,loadOp:"clear",storeOp:"store"}]});n(u),u.end()}c.queue.submit([s.finish()])},pt=(o=0)=>{Be=o,qe(),c.queue.writeBuffer(B,0,ee);const r=performance.now(),n=[];for(const a of Se?.pieces??[]){const u=2*Math.PI*a.turn/fn,f=a.mirror?-1:1,m=H[a.cloud],d=(Math.abs(Math.sin(u))*m.half[0]+Math.abs(Math.cos(u))*m.half[2])*a.size,p=qt(a.z,-le[2]+.08+d,le[2]-.08-d),[w,x]=[Math.cos(a.roll),Math.sin(a.roll)],b=(_,D,h)=>[_*w-D*x,_*x+D*w,h];n.push(...b(f*Math.cos(u),0,-Math.sin(u)),a.cloud,...b(0,1,0),e.power,...b(f*Math.sin(u),0,Math.cos(u)),m.most,a.x,a.y,Number.isFinite(p)?p:0,a.size,...m.half,e.ragged)}if(e.backdrop>0){const a=H.reduce((m,d,p)=>d.half[0]>H[m].half[0]?p:m,0),u=H[a],f=Math.max(e.backZ,-le[2]+.08+u.half[2]*e.backdrop);n.push(1,0,0,a,0,1,0,e.power,0,0,1,u.most,0,.22,f,e.backdrop,...u.half,e.ragged)}const t=c.createBuffer({size:n.length*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});c.queue.writeBuffer(t,0,new Float32Array(n));const i=[12,13,14,15,32,33,34,35,36,37],l=A(Ze,{0:B,1:O,7:re,8:ue,11:Pe,23:t,...Object.fromEntries(H.map((a,u)=>[i[u],a.tex]))});dt(E,o,a=>{a.setPipeline(Ze),a.setBindGroup(0,l),a.draw(6,n.length/20)});const s=(a,u,f,m)=>{const d=A(a,{11:Pe,16:m});dt(u,f,p=>{p.setPipeline(a),p.setBindGroup(0,d),p.draw(3)})};for(let a=o+1;a<Mt;a++)s(Gt,E,a,E.createView({baseMipLevel:a-1,mipLevelCount:1}));s(Ut,ut,0,E.createView({baseMipLevel:2,mipLevelCount:1})),t.destroy(),y.composed=performance.now()-r},he=(o,r,n)=>{const t=c.createCommandEncoder(),i=t.beginComputePass();i.setPipeline(o),i.setBindGroup(0,A(o,r)),i.dispatchWorkgroups(...n),i.end(),c.queue.submit([t.finish()])};he(Lt,{17:re},[24,24,24]);const It=o=>{const r=o.map((n,t)=>qt(Math.floor((n/[at,st,it][t]+1)*.5*[ne,oe,fe][t]),0,[ne,oe,fe][t]-1));return lt[(r[2]*oe+r[1])*ne+r[0]]/127*.4},Nt=o=>{let r=.3;for(let n=.3;n<1.7;n+=.02)It(o.map(t=>t*n))<0&&(r=n);return r},jt=(o,r)=>{const n=(s=1)=>(r()-.5)*2*s,t=r()<.5?-1:1,i=[],l=s=>s.map(([a,u,f])=>[a*t,u,f]);switch(o){case"crawl":{const s=r()*2*Math.PI,a=s+Math.PI+n(.9),[u,f]=[n(.55),n(.5)],m=e.bends;for(let d=0;d<m;d++){const p=d/(m-1),w=Math.sin(Math.PI*p),x=[Math.cos(s)*(1-p)+Math.cos(a)*p+u*w,Math.sin(s)*(1-p)+Math.sin(a)*p+f*w,w*1.1-.15],b=Math.hypot(...x)||1,_=x.map(v=>v/b),D=d===0||d===m-1,h=Nt(_)+.06-(D?-.25:e.depth+e.weave*(d%2?-1:1)*(.5+.5*r()));i.push(_.map(v=>v*h))}return i}case"through":{const s=r()*2*Math.PI,a=[Math.cos(s),.35+.65*Math.sin(s),n(.5)];return[1.75,1.05,.5,0,-.5,-1.05,-1.75].map(u=>a.map((f,m)=>f*u+(Math.abs(u)<1.5?n(.2):0)+(m===2?.2:0)))}case"eyes":return l([[1.75,1.35,.3],[1,.95,.85],[.42,.3,1],[.3,.2,.6],[0,.3,.4],[-.3,.22,.6],[-.4,.22,1.02],[-.95,-.15,.95],[-1.6,-.8,.8]]);case"ears":return l([[1.85,.75,-.1],[1.25,.25,-.1],[.7,.15,.1],[.2,.3,.35],[-.3,.1,.2],[-.75,.2,0],[-1.25,.2,-.1],[-1.85,-.35,.1]]);case"mouth":return l([[.5,1.75,-.2],[.3,1,.1],[.1,.4,.3],[-.12,-.1,.45],[.15,-.55,.62],[-.1,-.72,.95],[.05,-1.3,1.1]]);case"down":return l([[-.35,1.8,.1],[.1,1.05,.3],[-.25,.6,.75],[.1,.2,.65],[-.15,-.3,.75],[.1,-.75,.6],[-.1,-1.4,.4]]);case"frame":return l([[-.75,-1.4,.7],[-1.1,-.75,.65],[-1.4,0,.6],[-1.1,.7,.65],[-.5,1.02,.7],[.4,1.04,.65],[1.05,.75,.7],[1.42,.1,.6],[1.15,-.7,.75],[.75,-1.4,.8]]);case"sockets":{const s=e.socket;return l([[-1.7,-.5+n(.3),s-.3],[-.95,.1+n(.1),s-.1],[-.37+n(.06),.25+n(.05),s],[n(.08),.12+n(.06),s-.12],[.37+n(.06),.25+n(.05),s],[.95,.45+n(.1),s-.1],[1.7,.9+n(.3),s-.3]])}case"sea":{const s=e.waterAt,a=n(.35);return[[a*.3,-.35,.15],[a*.5+n(.1),-.85,.25],[a*.7+n(.15),(-.85+s)/2,.35],[a+n(.12),s+.25,.45],[a,s-.05,.5]]}case"behind":return l([[1.75,1.5,-1],[1,.9,-1.05],[.3,.45,-1.2],[-.6,.6,-1.1],[-1.2,-.1,-1],[-1.75,-.9,-1.1]])}return i};let R=[],$,W=[],z=null;const Oe=[],Wt=()=>{const o=performance.now(),r=[];R=[];for(let n=0;n<J;n++){const t=e[`bolt${n+1}`],i=t==="crawl"?[e.depth,e.weave,e.bends]:[],l=[t,e.seed,e.stray,e.cell,e.eta,e.forks,e.sparks,...i].join();if(Oe[n]?.key!==l){const f=kt(e.seed*101+n*17),m=jt(t,f).map(x=>x.map(b=>b+(f()-.5)*2*e.stray)),d=m.length?ln(m,e.seed*31+n,{cell:e.cell,eta:e.eta,rho:2,forks:e.forks,sparks:e.sparks,floor:e.water?e.waterAt:-99}):{pieces:[]},p=d.pieces.filter(x=>x.main),w=p.reduce((x,b)=>x+Math.hypot(b.a[0]-b.b[0],b.a[1]-b.b[1],b.a[2]-b.b[2]),0);Oe[n]={key:l,main:p,rest:d.pieces.filter(x=>!x.main),run:w},W.includes(n)||W.push(n),z?.take===n&&(z=null)}const{main:s,rest:a,run:u}=Oe[n];R.push({first:r.length/8,count:s.length+a.length,main:s.length,mean:u/Math.max(1,s.length),run:u});for(const f of[...s,...a])r.push(...f.a,f.lum*(f.main?1:-1),...f.b,f.s)}$?.destroy(),$=c.createBuffer({size:Math.max(32,r.length*4),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),c.queue.writeBuffer($,0,new Float32Array(r)),y.pieces=r.length/8,Ge=Ue=null,y.grown=performance.now()-o};let Ge=null,Ue=null;const Le=F.map(o=>o/4),Kt=()=>{qe(),c.queue.writeBuffer(B,0,ee),c.queue.writeBuffer(te,32,new Uint32Array([...F,0])),he(Ct,{0:B,1:O,2:E,18:te,21:ft},Le)},Zt=o=>{if(!z){if(!W.length)return;W.sort((s,a)=>T[a]-T[s]),z={take:W.shift(),lot:0};const l=c.createCommandEncoder();l.clearBuffer(_e),c.queue.submit([l.finish()])}const r=R[z.take];if(!r.main){z=null;return}const n=1<<18,t=(be*4)**3,i=l=>{const s=new ArrayBuffer(48);new Uint32Array(s).set([r.first,r.main,l,0]),new Float32Array(s).set([be*4*r.run/(e.lots*n*64*t),r.mean],4),new Uint32Array(s).set([...F,0],8),c.queue.writeBuffer(te,0,s)};for(let l=0;l<o&&z.lot<e.lots;l++,z.lot++)i(z.lot),he(Et,{0:B,1:O,2:E,9:$,18:te,19:_e},[n/64]);z.lot<e.lots||(i(0),he(Rt,{18:te,20:_e,21:j[z.take]},Le),z=null)},Vt=A(Qe,{21:ht,25:tt,26:j[0],27:j[1],28:j[2],29:j[3],30:j[4],31:j[5]}),T=new Float32Array(J),Yt=A(Ve,{0:B,1:O,2:E,3:ut,4:ft,5:ht,7:re,8:ue});let de=null;const Ht=(o,r,n,t,i)=>{de?.all.forEach(d=>d.destroy());const l=[],s=(d,p)=>{const w=c.createTexture({size:[Math.max(1,d),Math.max(1,p)],format:q,usage:GPUTextureUsage.TEXTURE_BINDING|Te});return l.push(w),w.createView()},a=s(r,n),u=s(t>>1,i>>1),f=s(t,i),m=Array.from({length:zt},(d,p)=>s(t>>p+1,i>>p+1));de={key:o,marched:a,full:f,glows:m,all:l,over:A(Ye,{0:B,1:O,22:a,38:u}),mirror:u,down:m.map((d,p)=>A(Je,{1:p?m[p-1]:f,2:O})),up:m.slice(1).map(d=>A(Xe,{0:ze,1:d,2:O})),show:A(et,{0:ze,1:f,2:O,3:m[0]})}},pe=new on(34,1,.1,50);pe.position.set(0,At,St);const C=new un(pe,I);C.enableDamping=!0,C.target.set(0,pn,0),C.minDistance=.4,C.maxDistance=14;let Ee=[],mt="";const $t=()=>{const o=R.flatMap((s,a)=>s.main?[a]:[]),r=[e.rate,e.restrikes,e.seed,o].join();if(r===mt)return;mt=r,Ee=[];const n=kt(e.seed*977+5),t=Math.round(e.rate*P);let i=[],l=-1;for(let s=0;s<t&&o.length;s++){i.length||(i=[...o]);let a=Math.floor(n()*i.length);i[a]===l&&i.length>1&&(a=(a+1)%i.length);const u=l=i.splice(a,1)[0];let f=(s+.15+n()*.7)/t*P,m=.7+.6*n();for(let d=0;d<=e.restrikes;d++)Ee.push({take:u,t:f%P,gain:m,fresh:d===0}),f+=.05+.16*n()**2,m*=.55+.45*n()}},me=[],gt=()=>{const o=R.flatMap((r,n)=>r.main&&(e.only==="all"||+e.only===n+1)?[n]:[]);o.length&&me.push({take:o[Math.floor(Math.random()*o.length)],at:K}),me.length>8&&me.shift()},wt=o=>{o.key!=="b"||o.metaKey||o.ctrlKey||o.target instanceof HTMLInputElement||gt()};window.addEventListener("keydown",wt);const Qt=o=>.4*Math.exp(-o/e.tail)+.6*Math.exp(-o/(e.tail*.26)),Re=new Float32Array(J),Jt=o=>{$t(),T.fill(0),Re.fill(-1);const r=2*Math.PI*o/P,n=(t,i,l,s)=>{T[t]+=l*Qt(i),s&&i<.06&&(Re[t]=1.05-1.2*(i/.06))};for(const t of Ee){const i=(o-t.t+P)%P;i<Math.min(P-1,e.tail*8)&&n(t.take,i,t.gain,t.fresh)}if(y.hold===null&&!e.freeze){for(const t of me)if(K-t.at<4)for(const[i,l]of[[0,1.6],[.14,1],[.24,.6]])K-t.at>=i&&n(t.take,K-t.at-i,l,i===0)}for(let t=0;t<J;t++){const i=.5+.5*Math.sin(r*(7+t*2)+t*2.1)*Math.sin(r*(13+t*3)+t),l=.6*Math.sin(r*(173+t*14)+t)+.4*Math.sin(r*(388-t*22)+t*3);T[t]=T[t]*(1+.16*e.flicker*l)+e.hum*(1+e.flicker*((i-.5)*1.6+.2*l)),(!R[t].main||T[t]<.002||e.only!=="all"&&+e.only!==t+1)&&(T[t]=0)}},Ce=new rn;document.body.append(Ce.dom);const G=new an;G.close();const ge=(o,r=!0)=>{if(r&&vn.has(o)&&(g.grow=!0),zn.has(o)){r&&(g.arrange=!0),y.hold===null&&localStorage.setItem(De,JSON.stringify(Fe()));return}bn.has(o)&&(g.rebuild=Math.max(g.rebuild,r?2:1)),kn.has(o)&&(g.moon=!0),xn.has(o)&&(g.relight=!0),r&&(g.fresh=!0),y.busy=Math.max(y.busy,1),y.hold===null&&localStorage.setItem(De,JSON.stringify(Fe()))},De="bolt-collage",Fe=()=>Object.fromEntries(Object.entries(e).filter(([o,r])=>r!==je[o])),ae=o=>{const r={...e};for(const[n,t]of Object.entries({...je,...o}))n in e&&typeof t==typeof je[n]&&(e[n]=t);for(const n of Object.keys(e))e[n]!==r[n]&&ge(n);G.controllersRecursive().forEach(n=>n.updateDisplay())},Ie=(o,r,n)=>{o.name(r),setTimeout(()=>o.name(n),1500)},Q={preset:"storm",strike:gt,"other bolts":()=>ae({...e,seed:e.seed%99+1}),copy:()=>navigator.clipboard.writeText(JSON.stringify(Fe(),null,1)).then(()=>Ie(yt,"copied","copy settings"),()=>Ie(yt,"the browser won't let me","copy settings")),paste:()=>navigator.clipboard.readText().then(o=>ae(JSON.parse(o))).catch(()=>Ie(Xt,"no settings there","paste settings")),reset:()=>ae({})};G.add(Q,"preset",Object.keys(_t)).onChange(o=>ae(_t[o])),G.add(Q,"strike").name("strike (B)"),G.add(Q,"other bolts");const yt=G.add(Q,"copy").name("copy settings"),Xt=G.add(Q,"paste").name("paste settings");G.add(Q,"reset");for(const[o,r]of Object.entries(yn)){const n=G.addFolder(o).close();for(const t of r){const i=t.startsWith("bolt")?gn:t==="only"?["all","1","2","3","4","5","6"]:null,l=i?n.add(e,t,i):typeof e[t]=="string"?n.addColor(e,t):n.add(e,t,...wn[t]??[]);l.onChange(()=>ge(t,!1)),l.onFinishChange(()=>ge(t)),Tt[t]&&(l.domElement.title=Tt[t])}}try{ae(JSON.parse(localStorage.getItem(De)??"{}"))}catch{}const en=sn(60);let K=0,vt=performance.now();const[Ne,bt,we,ye]=[new ie,new ie,new ie,new ie],xt=new ie(0,1,0);S.render=()=>{if(y.hold===null&&!en())return;const o=performance.now();y.busy&&K<.05||(K+=Math.min(.1,(o-vt)/1e3)),vt=o;const r=((y.hold??(e.freeze?e.moment:K))%P+P)%P;qe(),g.arrange&&ct(),g.arrange=!1,g.rebuild&&pt(g.rebuild===1?1:0),g.grow&&Wt(),(g.rebuild||g.moon)&&Kt(),(g.rebuild||g.relight)&&(W=R.map((h,v)=>v),g.fresh&&(z=null)),g.grow=g.moon=g.relight=g.fresh=!1,g.rebuild=0,y.time=r;const[n,t]=[I.width,I.height],i=Math.min(1,Math.sqrt(e.detail*1e6/(n*t))),[l,s]=[Math.max(16,Math.round(n*i)),Math.max(16,Math.round(t*i))],a=`${l} ${s} ${n} ${t}`;de?.key!==a&&Ht(a,l,s,n,t);const u=n/t,f=Math.tan(e.fov*Math.PI/360)*Math.max(1,1.25/u);C.update();const m=e.sway*Math.sin(2*Math.PI*r/P);ye.copy(pe.position).sub(C.target).applyAxisAngle(xt,m),we.copy(ye).normalize().negate(),ye.add(C.target),Ne.crossVectors(we,xt).normalize(),bt.crossVectors(Ne,we),k(0,l,s,2*f/s,r),k(1,...ye.toArray(),0),k(2,...Ne.multiplyScalar(f*u).toArray(),0),k(3,...bt.multiplyScalar(f).toArray(),0),k(4,...we.toArray(),0),Jt(r);const d=new Float32Array(48),p=new Float32Array(52);for(let h=0;h<J;h++){const v=ve(h%2?e.toneB:e.toneA),[M,Z]=[T[h],Re[h]];d.set([Z,M,0,0,...v,0],h*8),p.set([0,1,2,3].map(se=>[.125,.375,.625,.875].filter(tn=>(se+tn)/4>Z).length/4*M*e.flash),h*4),p.set([...v,M>0?1:0],24+h*4)}p.set([e.near,2],48),c.queue.writeBuffer(ke,0,d),c.queue.writeBuffer(tt,0,p),k(7,e.fray,e.fraySize,e.boil*r/P,e.shade),k(9,...ve(e.moonTone,e.moon)),k(10,...ve(e.skyTone,e.sky*10)),k(11,e.core,e.branches,e.haloWide,e.hot),k(12,n,t,2*f/t,e.halo),k(13,e.white,Be),k(14,e.waterAt,e.rough,r,e.shine),k(15,...ve(e.seaTone),e.water?1:0),c.queue.writeBuffer(B,0,ee),c.queue.writeBuffer(ze,0,new Float32Array([n,t,e.exposure,e.grain,y.hold===null?y.frame%64:0,e.vignette,e.bloom,e.spread,2*f/s,1,e.colour,1])),Zt(Be?1:2),y.busy=W.length+(z?1:0);const w=de,x=c.createCommandEncoder(),b=(h,v,M)=>{const Z=x.beginRenderPass({colorAttachments:[{view:h,loadOp:v?"load":"clear",storeOp:"store"}]});M(Z),Z.end()},_=(h,v,M,Z=!1)=>b(h,Z,se=>{se.setPipeline(v),se.setBindGroup(0,M),se.draw(3)});Ge??=A(He,{0:B,1:O,2:E,7:re,8:ue,9:$,10:ke}),Ue??=A($e,{0:B,1:O,2:E,7:re,8:ue,9:$,10:ke});const D=x.beginComputePass();D.setPipeline(Qe),D.setBindGroup(0,Vt),D.dispatchWorkgroups(...Le),D.end(),_(w.marched,Ve,Yt),b(w.mirror,!1,h=>{e.water&&(h.setPipeline($e),h.setBindGroup(0,Ue),R.forEach((v,M)=>T[M]>0&&h.draw(6,v.count,M*10,v.first)))}),_(w.full,Ye,w.over),b(w.full,!0,h=>{h.setPipeline(He),h.setBindGroup(0,Ge),R.forEach((v,M)=>T[M]>0&&h.draw(6,v.count,M*10,v.first))}),w.down.forEach((h,v)=>_(w.glows[v],Je,h));for(let h=zt-2;h>=0;h--)_(w.glows[h],Xe,w.up[h],!0);_(We.getCurrentTexture().createView(),et,w.show),c.queue.submit([x.finish()]),y.frame++,Ce.update()},S.resize=()=>{},S.unload=()=>{G.destroy(),Ce.dom.remove(),window.removeEventListener("keydown",wt),C.dispose(),c.destroy()},Object.assign(window,{__bolt:{look:e,state:y,changed:ge,device:c,camera:pe,orbit:C,compose:pt,laid:()=>Se,render:()=>S.render({})}})},Mn={mode:"webgpu",pixelRatio:Math.min(window.devicePixelRatio,2),animate:!0,duration:P*1e3,exportFps:60,framesFormat:["webm"]};nn(Pn,Mn);
