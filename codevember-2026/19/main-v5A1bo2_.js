import"./modulepreload-polyfill-B5Qt9EMX.js";import{s as pn,P as vn,O as mn,g as xn,S as wn,C as He,V as gn}from"./stats.module-DRdqm-9g.js";const yn=`// The air: mist and blown sand between the eye and the surface. They are soft, so they are worked out at a half of the picture's
// size or less, and laid over the surface with care at the edges of things.

@group(0) @binding(20) var surfMap: texture_2d<f32>; // the surface: its light; how far off it is

// one of the noises of bake.wgsl; a whole number of TILES cells is a whole turn of it
fn tileAt(p: vec2f, k: i32) -> f32 {
  return textureSampleLevel(tileMap, again, p / TILES[k], 0.0)[k];
}

// how thick the blown sand is at a point, and the spray off the waves
fn blown(p: vec3f) -> vec2f {
  let q = onMap(p.xz);
  if (q.x < F.map.x + 20.0) {
    return vec2f(0.0);
  }
  let l = textureSampleLevel(lipMap, look, mapUv(q), 0.0);
  var out = vec2f(0.0);
  let u = F.size.w;
  if (l.w > 0.02) {
    let up = p.y - textureSampleLevel(topMap, look, mapUv(q), 0.0).r;
    let body = exp(-max(up, 0.0) / 0.75) * l.w;
    if (body > 0.01) {
      let a = tileAt(vec2f(p.x / 2.2 + u * 180.0, p.z * 0.6 + p.y * 1.3), 2);
      let b = tileAt(vec2f(p.x / 0.8 + u * 496.0, p.z * 1.9 + p.y * 2.0), 3);
      out.y = F.more.x * body * smoothstep(0.25, 0.8, a * 0.65 + b * 0.35);
    }
  }
  let back = l.y;
  if (l.z <= 0.01 || back <= 0.1) {
    return out;
  }
  let wide = F.drift.z * (0.25 + 0.06 * back);
  let up = (p.y - l.x - 0.15 - 0.02 * back) / wide;
  // (none right at the crest: the map's cells are coarse, and some of it would lie on the windward side, in lumps)
  let body = exp(-up * up) * exp(-back / F.drift.y) * l.z * smoothstep(54.0, 30.0, back) * smoothstep(0.6, 3.0, back);
  if (body < 0.004) {
    return out;
  }
  let a = tileAt(vec2f(p.x / 24.0 + u * 18.0, p.z * 0.22), 2);
  let b = tileAt(vec2f(p.x / 7.0 + u * 62.0, p.z * 0.9 + p.y * 0.8), 3);
  let gust = smoothstep(0.3, 0.8, wrapNoise(vec2f(u * 9.0, p.z * 0.02 + 5.0), 9, 73u));
  out.x = F.drift.x * body * mix(1.0, smoothstep(0.25, 0.85, a) * (0.3 + 1.4 * b * b), F.drift.w) * (0.2 + 0.8 * gust);
  return out;
}

// mist: an even haze that thins with height, and low banks of it that go out over the sea
fn mistAt(p: vec3f) -> f32 {
  let h = max(p.y, 0.0);
  let even = F.haze.x * exp(-h * F.haze.y);
  let u = F.size.w;
  let a = tileAt(vec2f(p.x / 46.0 + u * 4.0, p.z / 80.0 + p.y * 0.05), 0);
  let b = tileAt(vec2f(p.x / 17.0 + u * 11.0, p.z / 24.0 + p.y * 0.14 + 4.0), 1);
  let bank = smoothstep(F.mist.z, F.mist.z + 0.5, a * 0.65 + b * 0.35);
  return even + F.mist.x * bank * exp(-h / F.mist.y) * smoothstep(40.0, 160.0, length(p - F.eye.xyz));
}

struct Air {
  @location(0) mist: vec4f, // the light it gives; how much it lets through
  @location(1) dust: vec4f, // blown sand; spray; how far off the surface is that this is in front of
};
@fragment
fn air(@builtin(position) at: vec4f) -> Air {
  // of the pixels it stands for, by turns the nearest and the farthest
  let whole = vec2i(textureDimensions(surfMap));
  let each = i32(F.more2.x);
  let h = vec2i(at.xy);
  var c = min(h * each, whole - 1);
  var far = textureLoad(surfMap, c, 0).a;
  for (var k = 1; k < 4; k++) {
    let o = min(h * each + vec2i(k & 1, k >> 1) * (each - 1), whole - 1);
    let d = textureLoad(surfMap, o, 0).a;
    if (select(d > far, d < far, ((h.x + h.y) & 1) == 0)) {
      far = d;
      c = o;
    }
  }
  let ro = F.eye.xyz;
  let rd = rayAt((vec2f(c) + 0.5 + jitter()) / F.size.xy * 2.0 - 1.0);
  // a different part of the step from pixel to pixel, evenly over any nine of them
  let dice = fract(52.9829189 * fract(dot(vec2f(h), vec2f(0.06711056, 0.00583715))) + F.size.z * 0.61803399);

  var o: Air;
  var dust = vec2f(0.0);
  let top = F.haze.w;
  var t = 0.4;
  if (ro.y > top) {
    t = select((top - ro.y) / rd.y, FAR, rd.y >= 0.0);
  }
  let end = min(far, 420.0);
  if (F.drift.x > 0.0) {
    for (var i = 0; i < 160; i++) {
      if (t >= end) {
        break;
      }
      let go = min(1.5 + t * 0.014, end - t + 0.01);
      let p = ro + rd * (t + go * dice);
      if (p.y > top && rd.y > 0.0) {
        break;
      }
      let b = blown(p);
      if (b.x + b.y > 0.0) {
        dust += b * go * (0.3 + 0.7 * patchAt(p));
      }
      t += go;
    }
  }

  // mist: gathered along the ray, lit where the sun gets to it
  let m = max(dot(rd, F.sun.xyz), 0.0);
  let span = min(far, 1500.0);
  let steps = 30;
  var thick = 0.0;
  var glow = vec3f(0.0);
  let away = skyTone(normalize(vec3f(rd.x, 0.03, rd.z)));
  let ahead = F.sunTone.rgb * F.mist.w * (0.10 + 0.9 * pow(m, 5.0));
  var s0 = 0.0;
  for (var i = 0; i < steps; i++) {
    let x1 = (f32(i) + 1.0) / f32(steps);
    let s1 = span * x1 * x1;
    let sm = mix(s0, s1, dice);
    let p = ro + rd * sm;
    if (p.y > 130.0) {
      break;
    }
    let d = mistAt(p) * (s1 - s0);
    if (d > 1e-5) {
      let tr = exp(-thick);
      let a = 1.0 - exp(-d);
      let sunny = sunAt(p) * patchAt(p);
      glow += tr * a * (away * (0.72 + 0.28 * sunny) + ahead * sunny);
      thick += d;
    }
    s0 = s1;
  }
  o.mist = vec4f(glow, exp(-thick));
  o.dust = vec4f(dust, far, 1.0);
  return o;
}

@group(0) @binding(21) var mistMap: texture_2d<f32>;
@group(0) @binding(22) var dustMap: texture_2d<f32>;

// the air over the surface: from the nine small pixels round a place, those that are as far off as it
@fragment
fn mixed(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let surf = textureLoad(surfMap, vec2i(at.xy), 0);
  let rd = rayAt((at.xy + jitter()) / F.size.xy * 2.0 - 1.0);
  let size = vec2i(textureDimensions(mistMap));
  let q = at.xy / F.more2.x;
  let c = vec2i(floor(q));
  var mist = vec4f(0.0);
  var dust = vec2f(0.0);
  var all = 0.0;
  for (var k = 0; k < 9; k++) {
    let i = clamp(c + vec2i(k % 3 - 1, k / 3 - 1), vec2i(0), size - 1);
    let o = max(1.5 - abs(vec2f(i) + 0.5 - q), vec2f(0.0));
    let d = textureLoad(dustMap, i, 0);
    let w = o.x * o.y * (1e-4 + exp(-18.0 * abs(d.z - surf.a) / min(d.z, surf.a)));
    mist += textureLoad(mistMap, i, 0) * w;
    dust += d.xy * w;
    all += w;
  }
  mist /= all;
  dust /= all;
  var col = surf.rgb;
  // blown sand, lit from behind
  let m = max(dot(rd, F.sun.xyz), 0.0);
  let spray = 1.0 - exp(-dust.y);
  let sprayTone = vec3f(0.9) * (F.sunTone.rgb * (0.16 + 0.5 * pow(m, 3.0)) + skyFall(vec3f(rd.x, 0.6, rd.z)) * 0.75);
  col = mix(col, sprayTone, spray * 0.9);
  let veil = 1.0 - exp(-dust.x);
  let veilTone = F.sand.rgb * (F.sunTone.rgb * (0.22 + 0.7 * pow(m, 3.0)) + skyFall(vec3f(rd.x, 0.5, rd.z)) * 0.8);
  col = mix(col, veilTone, veil * 0.85);
  return vec4f(col * mist.a + mist.rgb, 1.0);
}
`,bn=`// Pictures that stay as they are and only slide, made once when the page starts: noise that repeats on both sides, the
// clouds' shadows, the clouds, the far hills. Worked out anew at every step of every ray they were most of a frame's time.

@group(0) @binding(1) var tilesOut: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var patchOut: texture_storage_2d<rgba16float, write>;
@group(0) @binding(3) var cloudOut: texture_storage_2d<rgba16float, write>;
@group(0) @binding(4) var hillOut: texture_storage_2d<rgba8unorm, write>;

fn place(id: vec3u, size: vec2u) -> vec2f {
  return (vec2f(id.xy) + 0.5) / vec2f(size);
}

// noise that repeats both ways; of the rows there are without end, those up to \`last\` are the ones kept
fn rowOf(y: i32, n: i32, last: i32) -> i32 {
  let r = ((y % n) + n) % n;
  return select(r, r - n, r >= last);
}
fn tile(p: vec2f, n: vec2i, last: i32, salt: u32) -> f32 {
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let x1 = (i.x + 1) % n.x;
  let y0 = rowOf(i.y, n.y, last);
  let y1 = rowOf(i.y + 1, n.y, last);
  return mix(mix(h2(i.x, y0, salt), h2(x1, y0, salt), u.x), mix(h2(i.x, y1, salt), h2(x1, y1, salt), u.x), u.y);
}
// four noises, each of as many cells as TILES says
@compute @workgroup_size(8, 8)
fn tiles(@builtin(global_invocation_id) id: vec3u) {
  let uv = place(id, textureDimensions(tilesOut));
  var v = vec4f(0.0);
  for (var k = 0; k < 4; k++) {
    v[k] = tile(uv * TILES[k], vec2i(TILES[k]), TILE_LAST[k], TILE_SALT[k]);
  }
  textureStore(tilesOut, id.xy, v);
}

// the sand's noises, with their slopes; then each half the size, for sand far off
@group(0) @binding(5) var grainOut: texture_storage_2d_array<rgba16float, write>;
@group(0) @binding(6) var grainIn: texture_2d_array<f32>;
@compute @workgroup_size(8, 8)
fn grains(@builtin(global_invocation_id) id: vec3u) {
  let k = id.z;
  let n = vec2i(GRAINS[k]);
  let p = place(id, textureDimensions(grainOut)) * GRAINS[k];
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  let x1 = (i.x + 1) % n.x;
  let y0 = rowOf(i.y, n.y, 24);
  let y1 = rowOf(i.y + 1, n.y, 24);
  let salt = GRAIN_SALT[k];
  let ga = slopeWay(i.x, y0, salt);
  let gb = slopeWay(x1, y0, salt);
  let gc = slopeWay(i.x, y1, salt);
  let gd = slopeWay(x1, y1, salt);
  let a = dot(ga, f);
  let b = dot(gb, f - vec2f(1.0, 0.0));
  let c = dot(gc, f - vec2f(0.0, 1.0));
  let d = dot(gd, f - vec2f(1.0, 1.0));
  let v = mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  let g = mix(mix(ga, gb, u.x), mix(gc, gd, u.x), u.y) + du * vec2f(mix(b - a, d - c, u.y), mix(c - a, d - b, u.x));
  textureStore(grainOut, id.xy, k, vec4f(v, g, 0.0));
}
@compute @workgroup_size(8, 8)
fn halve(@builtin(global_invocation_id) id: vec3u) {
  let c = id.xy * 2u;
  var sum = vec4f(0.0);
  for (var k = 0u; k < 4u; k++) {
    sum += textureLoad(grainIn, c + vec2u(k & 1u, k >> 1u), id.z, 0);
  }
  textureStore(grainOut, id.xy, id.z, sum * 0.25);
}

// where the sun comes through the clouds
@compute @workgroup_size(8, 8)
fn patches(@builtin(global_invocation_id) id: vec3u) {
  let uv = place(id, textureDimensions(patchOut));
  let a = wrapBoth(uv * vec2f(8.0, 12.0) + vec2f(0.0, 3.0), vec2i(8, 12), 81u);
  let b = wrapBoth(uv * vec2f(16.0, 22.0) + vec2f(0.0, 9.0), vec2i(16, 22), 83u);
  textureStore(patchOut, id.xy, vec4f(smoothstep(0.30, 0.62, a * 0.7 + b * 0.3), 0.0, 0.0, 0.0));
}

// two sheets of cloud, over the place that is asked for
fn sheet(q: vec2f, salt: u32) -> f32 {
  let w = vec2f(fbmWrap(q * 0.9 + 3.0, 4096, salt), fbmWrap(q * 0.9 + 19.0, 4096, salt + 6u)) - 0.47;
  return (fbmWrap(q * vec2f(0.8, 0.9) + w * 1.6, 4096, salt + 12u) * 0.7 + fbmWrap(q * vec2f(2.4, 4.5) + w * 4.0, 4096, salt + 18u) * 0.3 - 0.47) * 2.4;
}
@compute @workgroup_size(8, 8)
fn clouds(@builtin(global_invocation_id) id: vec3u) {
  let q = CLOUD_FROM + place(id, textureDimensions(cloudOut)) * CLOUD_WIDE;
  textureStore(cloudOut, id.xy, vec4f(sheet(q, 11u), sheet(q, 111u), 0.0, 0.0));
}

// far hills, one behind another, each paler: how much of their colour there is in the sky at a place
@compute @workgroup_size(8, 8)
fn hills(@builtin(global_invocation_id) id: vec3u) {
  let at = HILL_FROM + place(id, textureDimensions(hillOut)) * HILL_WIDE;
  let az = at.x;
  let e = at.y;
  var all = 0.0;
  for (var k = 0; k < 4; k++) {
    let fk = f32(k);
    let x = az * (3.0 + 1.5 * fk) + fk * 13.7;
    let big = wrapNoise(vec2f(x, fk), 4096, 121u + u32(k)) * 0.6 + wrapNoise(vec2f(x * 2.7, fk), 4096, 131u + u32(k)) * 0.28 + wrapNoise(vec2f(x * 7.0, fk), 4096, 141u + u32(k)) * 0.08;
    // they stand to the right, and go down to the sea on the left
    let stand = smoothstep(-0.95 + 0.14 * fk, 0.05 + 0.04 * fk, az);
    let top = F.hills.w * (1.0 - 0.17 * fk) * stand * (0.35 + 0.95 * big);
    let trees = wrapNoise(vec2f(az * 900.0, fk), 1 << 20, 151u) * 0.0014 * smoothstep(0.4, 3.0, fk);
    // their feet stand in the mist
    let body = (0.34 + 0.16 * fk) * smoothstep(0.0, 0.05, e);
    all = mix(all, body, smoothstep(0.0012, -0.0012, e - top - trees) * step(0.002, stand));
  }
  textureStore(hillOut, id.xy, vec4f(all, 0.0, 0.0, 1.0));
}
`,kn=`// Put in front of every shader of the page. x runs inland from the sea, y up, z along the coast towards the eye; metres.
// Everything is drawn in the eye's own frame: the eye stands still and the coast goes away from it.

struct Frame {
  eye: vec4f,   // .w: how steep the ground is at the person, to their right
  right: vec4f, // .w: half the picture's width at distance 1
  up: vec4f,    // .w: half its height
  ahead: vec4f, // .w: and along their way
  size: vec4f,  // the picture's width and height; which frame of a still this is; how far through the loop, 0 … 1
  sun: vec4f,   // towards the sun; how big it is (tangent of its radius)
  sunTone: vec4f, // its colour; how much the clouds shade
  map: vec4f,   // where the maps start in x; their length in x and in z; size of a cell
  coast: vec4f, // how far along the coast the eye is, in all and within this loop; how the coast bends; a bay's length
  sea: vec4f,   // seconds; the tide now; where the water's grid ends inland; depth out at sea
  low: vec4f,   // sky: at the horizon under the sun; how bright the sky is
  side: vec4f,  // at the horizon away from it; how much cloud
  mid: vec4f,   // a little above the horizon; how far up that is
  top: vec4f,   // overhead; how much light comes back off the sand
  cool: vec4f,  // the sky's light as it falls on things; how much of it is that, not the sky as seen
  sand: vec4f,  // the sand; how rough it looks to the light
  water: vec4f, // the water's own colour; how rough it is
  haze: vec4f,  // how thick it is; how fast it thins with height; how much the sand's face shows in the shade; the highest ground
  mist: vec4f,  // banks of mist: how thick; how high; how patchy; how much sun they catch
  drift: vec4f, // blown sand: how thick; how far it goes; how high; how streaky
  fine: vec4f,  // ripples: height, wavelength; how swelling and mottled the sand is; its grain
  hills: vec4f, // the far hills: colour; how high
  walk: vec4f,  // the person: place on the ground, how tall
  pose: vec4f,  // their step (radians); lean; stride; which way they face
  more: vec4f,  // spray; the colour of shallow water
  more2: vec4f, // how many pixels of the picture one of the air's is wide; which half of the bounced light is made anew (-1: all)
  way: array<vec4f, 16>, // the line they keep: 64 places over a loop, in the maps' x
};
@group(0) @binding(0) var<uniform> F: Frame;

const TAU = 6.2831853;

// (QUICK is put before this by index.ts: where there is a lot of noise a pixel, a plainer way of scattering will do)
fn pcg(v: u32) -> u32 {
  if (QUICK) {
    let q = (v ^ (v >> 15u)) * 747796405u;
    return q ^ (q >> 16u);
  }
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
fn h1(v: u32) -> f32 {
  return f32(pcg(v)) * (1.0 / 4294967296.0);
}
fn h2(x: i32, y: i32, salt: u32) -> f32 {
  return h1((u32(x) * 1597334677u) ^ (u32(y) * 3812015801u) ^ (salt * 2798796415u));
}
// noise that repeats after n cells in its first direction
fn wrapNoise(p: vec2f, n: i32, salt: u32) -> f32 {
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let x0 = ((i.x % n) + n) % n;
  let x1 = (((i.x + 1) % n) + n) % n;
  return mix(mix(h2(x0, i.y, salt), h2(x1, i.y, salt), u.x), mix(h2(x0, i.y + 1, salt), h2(x1, i.y + 1, salt), u.x), u.y);
}
// and after n cells in both
fn wrapBoth(p: vec2f, n: vec2i, salt: u32) -> f32 {
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let a = ((i % n) + n) % n;
  let b = (((i + 1) % n) + n) % n;
  return mix(mix(h2(a.x, a.y, salt), h2(b.x, a.y, salt), u.x), mix(h2(a.x, b.y, salt), h2(b.x, b.y, salt), u.x), u.y);
}
// the same, with its slopes: value, d/dx, d/dy
fn wrapSlope(p: vec2f, n: vec2i, salt: u32) -> vec3f {
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  let a = ((i % n) + n) % n;
  let b = (((i + 1) % n) + n) % n;
  let h00 = h2(a.x, a.y, salt);
  let h10 = h2(b.x, a.y, salt);
  let h01 = h2(a.x, b.y, salt);
  let h11 = h2(b.x, b.y, salt);
  return vec3f(mix(mix(h00, h10, u.x), mix(h01, h11, u.x), u.y), du.x * mix(h10 - h00, h11 - h01, u.y), du.y * mix(h01 - h00, h11 - h10, u.x));
}
// noise of slopes, not of heights, which shows less of its grid; repeats after n cells in its first direction: value
// (about -0.7 … 0.7), d/dx, d/dy
fn slopeWay(x: i32, y: i32, salt: u32) -> vec2f {
  let a = h2(x, y, salt) * TAU;
  return vec2f(cos(a), sin(a));
}
fn wrapHill(p: vec2f, n: i32, salt: u32) -> vec3f {
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  let x0 = ((i.x % n) + n) % n;
  let x1 = (((i.x + 1) % n) + n) % n;
  let ga = slopeWay(x0, i.y, salt);
  let gb = slopeWay(x1, i.y, salt);
  let gc = slopeWay(x0, i.y + 1, salt);
  let gd = slopeWay(x1, i.y + 1, salt);
  let a = dot(ga, f);
  let b = dot(gb, f - vec2f(1.0, 0.0));
  let c = dot(gc, f - vec2f(0.0, 1.0));
  let d = dot(gd, f - vec2f(1.0, 1.0));
  let v = mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  let g = mix(mix(ga, gb, u.x), mix(gc, gd, u.x), u.y) + du * vec2f(mix(b - a, d - c, u.y), mix(c - a, d - b, u.x));
  return vec3f(v, g);
}
// cells round scattered points, as bubbles lie: how far in from the wall a place is (0 on it), and which cell. Repeats
// after n cells in its first direction.
fn bubbles(p: vec2f, n: i32, salt: u32) -> vec2f {
  let i = vec2i(floor(p));
  var d1 = 9.0;
  var d2 = 9.0;
  var which = 0.0;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let c = i + vec2i(x, y);
      let cx = ((c.x % n) + n) % n;
      let o = vec2f(h2(cx, c.y, salt), h2(cx, c.y, salt + 1u));
      let d = length(vec2f(c) + 0.1 + 0.8 * o - p);
      if (d < d1) {
        d2 = d1;
        d1 = d;
        which = o.x;
      } else if (d < d2) {
        d2 = d;
      }
    }
  }
  return vec2f(d2 - d1, which);
}
fn fbmWrap(p: vec2f, n: i32, salt: u32) -> f32 {
  return 0.5 * wrapNoise(p, n, salt) + 0.25 * wrapNoise(p * 2.0 + vec2f(0.0, 7.3), n * 2, salt + 1u) + 0.125 * wrapNoise(p * 4.0 + vec2f(0.0, 3.1), n * 4, salt + 2u) + 0.0625 * wrapNoise(p * 8.0, n * 8, salt + 3u);
}

// what bake.wgsl makes: how many cells each of the four noises has; what of the clouds and of the hills is kept
const TILES = array<vec2f, 4>(vec2f(4.0, 16.0), vec2f(11.0, 32.0), vec2f(18.0, 32.0), vec2f(31.0, 31.0));
const TILE_LAST = array<i32, 4>(2, 8, 2, 4);
const TILE_SALT = array<u32, 4>(91u, 93u, 71u, 72u);
// the sand's noises: cells along the coast (those of the swells, all but the last, are cells a bay) and inland
const GRAINS = array<vec2f, 8>(vec2f(5.0, 32.0), vec2f(13.0, 32.0), vec2f(37.0, 32.0), vec2f(16.0, 32.0), vec2f(7.0, 32.0), vec2f(22.0, 32.0), vec2f(9.0, 32.0), vec2f(34.0, 32.0));
const GRAIN_SALT = array<u32, 8>(181u, 182u, 183u, 184u, 41u, 45u, 47u, 61u);
const GRAIN_WIDE = 512.0; // pixels
const CAST = 128.0; // pixels of the picture of the person from the sun's side
const CLOUD_FROM = vec2f(-5.4, -1.7);
const CLOUD_WIDE = vec2f(12.8, 9.6);
const HILL_FROM = vec2f(-1.2, 0.0);
const HILL_WIDE = vec2f(4.3416, 0.22);

// the sky, without clouds; smooth enough to light the sand by
fn skyTone(d: vec3f) -> vec3f {
  let flat = normalize(vec3f(d.x, 0.0, d.z) + vec3f(1e-5, 0.0, 0.0));
  let sunFlat = normalize(vec3f(F.sun.x, 0.0, F.sun.z));
  let a = dot(flat, sunFlat) * 0.5 + 0.5;
  let e = max(d.y, 0.0);
  let hor = mix(F.side.rgb, F.low.rgb, a * a * a);
  var col = mix(hor, F.mid.rgb * mix(0.86, 1.06, a), smoothstep(0.0, F.mid.w, e));
  col = mix(col, F.top.rgb, smoothstep(F.mid.w * 0.8, F.mid.w * 3.4, e));
  let m = max(dot(d, F.sun.xyz), 0.0);
  col += F.low.rgb * (0.14 * pow(m, 6.0) + 0.7 * pow(m, 60.0));
  return col * F.low.w;
}
fn skyFall(d: vec3f) -> vec3f {
  return mix(skyTone(d), F.cool.rgb * (0.65 + 0.6 * max(d.y, 0.0)), F.cool.w);
}

// the swell that comes in from the sea: height over still water. Each wave's speed and slant are such that a loop
// later, one bay along, it is the same.
const SWELL = array<vec3f, 7>(vec3f(0.42, 4.0, 0.0), vec3f(0.28, 5.0, 1.0), vec3f(0.24, 3.0, -1.0), vec3f(0.14, 7.0, 2.0), vec3f(0.10, 9.0, -2.0), vec3f(0.06, 11.0, 3.0), vec3f(0.04, 14.0, -3.0));
fn swellAt(x: f32, z: f32, t: f32, speed: f32) -> f32 {
  var sum = 0.0;
  for (var i = 0; i < 7; i++) {
    let s = SWELL[i];
    let w = TAU * (s.y - s.z / 8.0) / 40.0;
    sum += s.x * cos(w * (t - (x + 95.0) / speed) + TAU * s.z * z / 480.0 + f32(i) * 1.7);
  }
  return sum * 1.35;
}
`,zn=`// The light on the sand, worked out on the dunes' own grid. First what the sun lights. Then, for each place, the sky
// it sees over the dunes round it, and the light that comes back off those dunes: warm from the lit slopes, dim from
// the shaded ones. This is what fills the shadows.

@group(0) @binding(1) var heightMap: texture_2d<f32>;
@group(0) @binding(2) var look: sampler;
@group(0) @binding(7) var shadeMap: texture_2d<f32>;
@group(0) @binding(3) var litOut: texture_storage_2d<rgba16float, write>;

fn heightAt(uv: vec2f) -> f32 {
  return textureSampleLevel(heightMap, look, uv, 0.0).r;
}
fn normalAt(uv: vec2f, e: vec2f) -> vec3f {
  let gx = heightAt(uv + vec2f(e.x, 0.0)) - heightAt(uv - vec2f(e.x, 0.0));
  let gy = heightAt(uv + vec2f(0.0, e.y)) - heightAt(uv - vec2f(0.0, e.y));
  return normalize(vec3f(-gx / (2.0 * e.x * F.map.y), 1.0, -gy / (2.0 * e.y * F.map.z)));
}

@compute @workgroup_size(8, 8)
fn sunned(@builtin(global_invocation_id) id: vec3u) {
  let size = vec2f(textureDimensions(litOut));
  if (any(vec2f(id.xy) >= size)) {
    return;
  }
  let uv = (vec2f(id.xy) + 0.5) / size;
  let h = heightAt(uv);
  let n = normalAt(uv, 1.0 / size);
  let sh = textureSampleLevel(shadeMap, look, uv, 0.0);
  let wide = sh.y * F.sun.w + 0.05;
  let vis = smoothstep(-wide, wide, h - sh.x);
  let lit = vis * max(dot(n, F.sun.xyz), 0.0);
  textureStore(litOut, id.xy, vec4f(F.sunTone.rgb * lit + skyFall(vec3f(0.0, 1.0, 0.0)) * 0.6, h));
}

@group(0) @binding(4) var litMap: texture_2d<f32>;
@group(0) @binding(5) var fillOut: texture_storage_2d<rgba16float, write>;
const WAYS = 12;
const STEPS = 10;

@compute @workgroup_size(8, 8)
fn gather(@builtin(global_invocation_id) id: vec3u, @builtin(workgroup_id) block: vec3u) {
  let size = vec2f(textureDimensions(fillOut));
  if (any(vec2f(id.xy) >= size)) {
    return;
  }
  // while it plays, one half of the blocks in one frame and the other in the next
  let half = i32(F.more2.y);
  if (half >= 0 && i32((block.x + block.y) & 1u) != half) {
    return;
  }
  let uv = (vec2f(id.xy) + 0.5) / size;
  let h = heightAt(uv);
  let n = normalAt(uv, 1.0 / size);
  let off = h1(id.x * 7919u + id.y * 104729u);
  var sum = vec3f(0.0);
  for (var a = 0; a < WAYS; a++) {
    let th = (f32(a) + off) / f32(WAYS) * TAU;
    let way = vec3f(cos(th), 0.0, sin(th));
    let dir = vec2f(way.x / F.map.y, way.z / F.map.z);
    // the slope of the place itself is where its own ground is in the way
    let along = dot(n, way);
    var top = max(-along / n.y, -2.0); // tangent of how high the view is blocked
    let base = atan(top);
    var el = base;
    var s = 1.2;
    for (var i = 0; i < STEPS; i++) {
      let v = uv + dir * s;
      let t = (heightAt(v) - h) / s;
      if (t > top) {
        // the strip of view between the last thing seen and this
        let e2 = atan(t);
        let m = 0.5 * (el + e2);
        let face = max(along * cos(m) + n.y * sin(m), 0.0);
        let from1 = textureSampleLevel(litMap, look, v, 0.0).rgb * F.sand.rgb;
        sum += from1 * F.top.w * face * cos(m) * (e2 - el);
        top = t;
        el = e2;
      }
      s *= 1.5;
    }
    // and from there up, sky
    let m0 = el;
    let m1 = TAU * 0.25;
    for (var k = 0; k < 3; k++) {
      let m = mix(m0, m1, (f32(k) + 0.5) / 3.0);
      let face = max(along * cos(m) + n.y * sin(m), 0.0);
      sum += skyFall(vec3f(way.x * cos(m), sin(m), way.z * cos(m))) * face * cos(m) * (m1 - m0) / 3.0;
    }
  }
  // divided by pi, so that a full even sky gives its own brightness
  textureStore(fillOut, id.xy, vec4f(sum / f32(WAYS) * 2.0, 1.0));
}

@group(0) @binding(6) var fillIn: texture_2d<f32>;

// evened out, as the ways looked differ from place to place
@compute @workgroup_size(8, 8)
fn even(@builtin(global_invocation_id) id: vec3u) {
  let n = vec2i(textureDimensions(fillOut));
  let c = vec2i(id.xy);
  if (any(c >= n)) {
    return;
  }
  var sum = vec3f(0.0);
  var all = 0.0;
  for (var y = -2; y <= 2; y++) {
    for (var x = -2; x <= 2; x++) {
      let k = vec2i(clamp(c.x + x, 0, n.x - 1), (c.y + y + n.y) % n.y);
      let w = f32((3 - abs(x)) * (3 - abs(y)));
      sum += textureLoad(fillIn, k, 0).rgb * w;
      all += w;
    }
  }
  textureStore(fillOut, c, vec4f(sum / all, 1.0));
}
`,Fn=`// The ground at this moment, made from the two moments nearest it: each is moved towards the other by as far as its
// shapes go in that time, so dunes travel instead of fading over. Then the top of things, water laid on the ground;
// the edge of the air that comes loose behind each crest (the wind comes off the land); and the height below which a place is in shadow.

struct Made {
  size: vec4f,  // cells of the ground along x and z; how many moments; the moment it is, 0 … 1
  range: vec4f, // lowest and highest height; the largest move; how many columns of sea are put before the ground
  beach: vec4f, // slope; length of the slope; how the waterline wanders; a bay's length
  more: vec4f,  // where the ground starts in x; cells a loop is along the coast; a block's size; slope of the sea floor
  tall: vec4f,  // how much taller the dunes are drawn
};
@group(0) @binding(1) var<storage, read> keys: array<u32>;
@group(0) @binding(2) var<storage, read> moves: array<u32>;
@group(0) @binding(3) var<uniform> M: Made;
@group(0) @binding(4) var groundOut: texture_storage_2d<r32float, write>;

// a height kept for moment k; the moment after the last is the first again, one stretch of coast further on
fn keyAt(k0: i32, i: i32, j0: i32) -> f32 {
  let n = vec2i(M.size.xy);
  let many = i32(M.size.z);
  var k = k0;
  var j = j0;
  if (k >= many) {
    k -= many;
    j -= i32(M.more.y);
  }
  j = ((j % n.y) + n.y) % n.y;
  let at = u32(k) * u32(n.x * n.y) + u32(clamp(i, 0, n.x - 1)) * u32(n.y) + u32(j);
  let w = keys[at >> 1u];
  return f32(select(w & 0xffffu, w >> 16u, (at & 1u) == 1u));
}
fn alongX(k: i32, x: f32, j: i32) -> f32 {
  let i = floor(x);
  return mix(keyAt(k, i32(i), j), keyAt(k, i32(i) + 1, j), x - i);
}
fn moveCell(k: i32, i: i32, j: i32) -> f32 {
  let b = i32(M.more.z);
  let n = vec2i(M.size.xy) / b;
  let at = u32(k) * u32(n.x * n.y) + u32(clamp(i, 0, n.x - 1)) * u32(n.y) + u32(((j % n.y) + n.y) % n.y);
  return f32((moves[at >> 2u] >> (8u * (at & 3u))) & 255u) / 255.0 * M.range.z;
}
fn moveAt(k: i32, c: vec2f) -> f32 {
  let q = c / M.more.z - 0.5;
  let i = vec2i(floor(q));
  let f = fract(q);
  return mix(mix(moveCell(k, i.x, i.y), moveCell(k, i.x + 1, i.y), f.x), mix(moveCell(k, i.x, i.y + 1), moveCell(k, i.x + 1, i.y + 1), f.x), f.y);
}

@compute @workgroup_size(8, 8)
fn ground(@builtin(global_invocation_id) id: vec3u) {
  let wide = i32(M.size.x + M.range.w);
  let c = vec2i(i32(id.x) - i32(M.range.w), i32(id.y));
  if (i32(id.x) >= wide || c.y >= i32(M.size.y)) {
    return;
  }
  var h = 0.0;
  if (c.x < 2) {
    let z = f32(c.y) * F.map.w;
    let w = TAU / M.beach.w;
    let line = M.beach.z * (sin(w * z) + 0.35 * sin(2.0 * w * z + 1.1));
    h = max(M.more.w * (M.more.x + f32(c.x) * F.map.w - line), -3.0);
  } else {
    let t = M.size.w * M.size.z;
    let k = i32(floor(t));
    let f = t - f32(k);
    let d = moveAt(k, vec2f(c));
    let a = alongX(k, f32(c.x) + d * f, c.y);
    let b = alongX(k + 1, f32(c.x) - d * (1.0 - f), c.y);
    h = mix(M.range.x, M.range.y, mix(a, b, f) / 65535.0);
    // taller than they are, above the beach
    let up = max(h - 1.0, 0.0);
    h += (M.tall.x - 1.0) * up * up / (up + 2.0);
  }
  textureStore(groundOut, vec2i(id.xy), vec4f(h, 0.0, 0.0, 0.0));
}

@group(0) @binding(5) var groundIn: texture_2d<f32>;
@group(0) @binding(6) var<storage, read> state: array<vec4f>; // the water: depth, flow along x and z, the ground under it
@group(0) @binding(7) var<storage, read> skin: array<vec2f>;  // foam; wetness
@group(0) @binding(8) var topOut: texture_storage_2d<r32float, write>;
@group(0) @binding(9) var waterOut: texture_storage_2d<rgba16float, write>;

// the maps are in this loop's own place along the coast; the water's grid is in the world's
@compute @workgroup_size(8, 8)
fn lay(@builtin(global_invocation_id) id: vec3u) {
  let n = vec2i(textureDimensions(groundIn));
  let c = vec2i(id.xy);
  if (any(c >= n)) {
    return;
  }
  let h = textureLoad(groundIn, c, 0).r;
  let wn = vec2i(textureDimensions(waterOut));
  var depth = 0.0;
  if (c.x < wn.x) {
    let off = i32(round((F.coast.x - F.coast.y) / F.map.w));
    let j = (((c.y + off) % n.y) + n.y) % n.y;
    let at = u32(c.x) * u32(n.y) + u32(j);
    let s = state[at];
    depth = s.x;
    textureStore(waterOut, c, vec4f(depth, skin[at], length(s.yz) / max(depth, 0.05)));
  }
  textureStore(topOut, c, vec4f(h + depth, 0.0, 0.0, 0.0));
}

@group(0) @binding(10) var topIn: texture_2d<f32>;
@group(0) @binding(14) var waterIn: texture_2d<f32>;
@group(0) @binding(11) var lipOut: texture_storage_2d<rgba16float, write>;

// x: height of the edge of the sheltered air above a place; y: how far back the crest is that makes it;
// z: how sharp that crest is, which says how much sand comes off it; w: spray blown off a wave that breaks up the wind
@compute @workgroup_size(8, 8)
fn lip(@builtin(global_invocation_id) id: vec3u) {
  let n = vec2i(textureDimensions(topIn));
  let c = vec2i(id.xy) * 2;
  if (any(c >= n)) {
    return;
  }
  let dx = F.map.w;
  var best = textureLoad(topIn, c, 0).r;
  var back = 0.0;
  for (var i = 1; i < 48; i++) {
    let h = textureLoad(topIn, vec2i(min(c.x + i * 2, n.x - 1), c.y), 0).r - f32(i * 2) * dx * 0.10;
    if (h > best) {
      best = h;
      back = f32(i * 2) * dx;
    }
  }
  let bx = min(c.x + i32(back / dx), n.x - 1);
  let top = textureLoad(topIn, vec2i(bx, c.y), 0).r;
  let after = textureLoad(topIn, vec2i(max(bx - 6, 0), c.y), 0).r;
  let sharp = smoothstep(0.15, 0.5, (top - after) / (6.0 * dx)) * smoothstep(1.5, 4.0, top);
  var spray = 0.0;
  let wide = i32(textureDimensions(waterIn).x);
  for (var i = 0; i < 18; i++) {
    let x = c.x + i;
    if (x + 1 >= wide) {
      break;
    }
    let w = textureLoad(waterIn, vec2i(x, c.y), 0);
    if (w.x > 0.12) {
      let tilt = (textureLoad(topIn, vec2i(max(x - 1, 0), c.y), 0).r - textureLoad(topIn, vec2i(x + 1, c.y), 0).r) / (2.0 * dx);
      spray = max(spray, smoothstep(0.22, 0.55, tilt) * smoothstep(0.2, 0.6, w.y) * smoothstep(0.15, 0.5, w.x) * exp(-f32(i) * dx / 4.5));
    }
  }
  textureStore(lipOut, vec2i(id.xy), vec4f(best, back, sharp, spray));
}

@group(0) @binding(12) var look: sampler;
@group(0) @binding(13) var shadeOut: texture_storage_2d<rg32float, write>;

// x: the height up to which a place is in shadow; y: how far off the thing is that shades it. Each step looks twice as
// far towards the sun as the one before and keeps the higher, so that eight of them miss nothing on the way.
@group(0) @binding(15) var shadeIn: texture_2d<f32>;
override FAR_AS: f32 = 0.6;
fn towards(uv: vec2f, go: f32) -> vec2f {
  let flat = length(F.sun.xz);
  return uv + vec2f(F.sun.x / F.map.y, F.sun.z / F.map.z) / flat * go;
}
@compute @workgroup_size(8, 8)
fn shadeFirst(@builtin(global_invocation_id) id: vec3u) {
  let size = vec2f(textureDimensions(topIn));
  if (any(vec2f(id.xy) >= size)) {
    return;
  }
  let uv = (vec2f(id.xy) + 0.5) / size;
  let rise = F.sun.y / length(F.sun.xz);
  // not from the place itself
  let a = textureSampleLevel(topIn, look, towards(uv, 0.9), 0.0).r - 0.9 * rise;
  let b = textureSampleLevel(topIn, look, towards(uv, 0.9 + FAR_AS), 0.0).r - (0.9 + FAR_AS) * rise;
  textureStore(shadeOut, id.xy, select(vec4f(a, 0.9, 0.0, 0.0), vec4f(b, 0.9 + FAR_AS, 0.0, 0.0), b > a));
}
@compute @workgroup_size(8, 8)
fn shadeNext(@builtin(global_invocation_id) id: vec3u) {
  let size = vec2f(textureDimensions(shadeIn));
  if (any(vec2f(id.xy) >= size)) {
    return;
  }
  let uv = (vec2f(id.xy) + 0.5) / size;
  let rise = F.sun.y / length(F.sun.xz);
  let a = textureLoad(shadeIn, vec2i(id.xy), 0).rg;
  let b = textureSampleLevel(shadeIn, look, towards(uv, FAR_AS), 0.0).rg + vec2f(-rise, 1.0) * FAR_AS;
  textureStore(shadeOut, id.xy, vec4f(select(a, b, b.x > a.x), 0.0, 0.0));
}
`,Mn=`// Someone small, walking along the water with the wind off the land at their side: a coat, a hood, a scarf that streams off. Lengths are in their own height.

fn part(p: vec3f, a: vec3f, b: vec3f, ra: f32, rb: f32) -> f32 {
  let pa = p - a;
  let ba = b - a;
  let t = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * t) - mix(ra, rb, t);
}
fn melt(a: f32, b: f32, k: f32) -> f32 {
  let h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

// the same, squeezed along x (which way they face): clothes and chests are not round
fn flat1(p: vec3f, a: vec3f, b: vec3f, ra: f32, rb: f32, k: f32) -> f32 {
  let s = vec3f(1.0 / k, 1.0, 1.0);
  return part(p * s, a * s, b * s, ra, rb) * k;
}
// a place between two joints, each limb as long as \`len\`, that bends the way \`out\` says
fn joint(a: vec3f, b: vec3f, len: f32, out: vec3f) -> vec3f {
  let v = b - a;
  let d = min(length(v), 1.98 * len);
  let w = normalize(v);
  return a + w * d * 0.5 + normalize(out - w * dot(out, w)) * sqrt(len * len - d * d * 0.25);
}

// p: x the way they face, y up, z to their right. x: distance; y: what of them it is: 0 coat, 1 scarf, 2 trousers and
// boots, 3 face and hands
fn personAt(p0: vec3f) -> vec2f {
  let p = vec3f(p0.xy, -p0.z); // the wind is at their other side, off the land: it blows towards -z
  let step = F.pose.x;
  let lean = F.pose.y;
  let stride = F.pose.z;
  let slope = F.ahead.w;
  let across = F.eye.w; // the feet stand on the ground as it lies
  let wind = TAU * F.size.w;
  let up = normalize(vec3f(sin(lean), cos(lean), 0.13)); // they lean into the climb and into the wind
  let twist = 0.22 * sin(step);
  let hip = vec3f(0.0, 0.485 + 0.014 * cos(2.0 * step), 0.0);
  let across1 = vec3f(sin(twist), 0.0, cos(twist)); // the shoulders turn against the hips
  let neck = hip + up * 0.325;
  var cloth = 9.0;
  var legs = 9.0;
  var skin = 9.0;
  // legs, and the coat that goes round each of them down to the knee
  var skirt = 9.0;
  for (var k = 0; k < 2; k++) {
    let s = step + f32(k) * 3.14159;
    let side = (f32(k) - 0.5) * 0.094;
    let fx = stride * sin(s);
    let lift = max(cos(s), 0.0);
    let top = hip + vec3f(0.02 * sin(s) * 0.5, 0.0, side * 0.9);
    let heel = vec3f(fx - 0.01, fx * slope - side * across + 0.042 + 0.085 * lift * lift + 0.035 * smoothstep(-0.2, -1.0, sin(s)), side * 0.8);
    let knee = joint(top, heel, 0.247, vec3f(1.0, 0.1, 0.0));
    legs = min(legs, part(p, mix(knee, heel, 0.12), heel, 0.044, 0.032)); // (the coat hides what is above)
    // the foot rolls: toe down behind, heel down in front
    let roll = 0.75 * lift * smoothstep(0.6, -0.8, sin(s)) + 0.5 * smoothstep(-0.2, -1.0, sin(s)) - 0.3 * smoothstep(0.5, 1.0, sin(s));
    let toe = heel + vec3f(0.092 * cos(roll), -0.016 - 0.092 * sin(roll), 0.0);
    legs = melt(legs, part(p, heel - vec3f(0.018, 0.012, 0.0), toe, 0.033, 0.024), 0.02);
    let hang = mix(top, knee, 1.0) + vec3f(0.004 - 0.026 * max(-sin(s), 0.0), -0.022, side * 0.20 - 0.010);
    skirt = min(skirt, flat1(p, top + vec3f(0.0, 0.03, -side * 0.25), hang, 0.068, 0.077, 0.9));
  }
  // joined, as cloth is from one leg to the other; its tail goes off with the wind
  let tail0 = hip + vec3f(-0.035, 0.02, -0.02);
  let tail1 = hip + vec3f(-0.075, -0.10, -0.085 + 0.012 * sin(wind * 43.0));
  let tail2 = hip + vec3f(-0.085 + 0.02 * sin(wind * 43.0 - 0.8), -0.195 + 0.02 * sin(wind * 61.0), -0.165 + 0.03 * sin(wind * 43.0 - 1.4));
  var tail = melt(flat1(p, tail0, tail1, 0.055, 0.05, 0.6), flat1(p, tail1, tail2, 0.05, 0.022, 0.5), 0.04);
  // folds that hang
  let fold = 0.0045 * sin(atan2(p.x - hip.x, p.z - hip.z) * 9.0 + p.y * 14.0) * smoothstep(0.52, 0.34, p.y);
  cloth = melt(skirt, tail, 0.07) + fold;
  // waist, chest and shoulders
  cloth = melt(cloth, flat1(p, hip + up * 0.0, hip + up * 0.10, 0.088, 0.072, 0.74), 0.05);
  let chest = flat1(p, hip + up * 0.11, hip + up * 0.245, 0.073, 0.094, 0.70);
  cloth = melt(cloth, chest, 0.06);
  let left = hip + up * 0.298 - across1 * 0.098;
  let right = hip + up * 0.298 + across1 * 0.098;
  cloth = melt(cloth, flat1(p, left, right, 0.044, 0.044, 0.9), 0.06);
  // arms: one swings, the other holds the coat shut against the wind
  for (var k = 0; k < 2; k++) {
    let s = step + f32(1 - k) * 3.14159;
    let side = f32(k) * 2.0 - 1.0;
    let sh = select(left, right, k == 1);
    let swing = 0.42 * sin(s) + 0.12 + lean * 0.4;
    var hand = sh + vec3f(0.29 * sin(swing) + 0.05, -0.29 * cos(swing) + 0.01, side * 0.035);
    if (k == 1) {
      hand = hip + up * 0.15 + vec3f(0.115, 0.0, 0.035) + vec3f(0.012 * sin(step), 0.0, 0.0);
    }
    let elbow = joint(sh, hand, 0.165, vec3f(-0.8, -0.25, side * 0.75));
    let arm = melt(part(p, sh, elbow, 0.044, 0.037), part(p, elbow, hand, 0.037, 0.031), 0.025);
    cloth = melt(cloth, arm, 0.018);
    skin = min(skin, length(p - mix(hand, hand + (hand - elbow) * 0.22, 0.8)) - 0.026);
  }
  // neck, head and hood
  let face = normalize(vec3f(cos(0.35), -0.16, 0.20)); // bent a little, into the wind
  let head = neck + up * 0.085 + vec3f(0.022, 0.0, 0.0);
  skin = min(skin, flat1(p, head + vec3f(0.008, 0.026, 0.0), head + vec3f(0.018, -0.030, 0.0), 0.050, 0.038, 1.0));
  var hood = melt(part(p, head + vec3f(-0.010, 0.022, 0.0), head + vec3f(-0.030, -0.045, 0.0), 0.071, 0.066), part(p, head + vec3f(-0.045, 0.030, 0.0), head + vec3f(-0.095, -0.005, -0.015), 0.040, 0.014), 0.05);
  // open in front
  hood = max(hood, -(length((p - head - face * 0.085 - vec3f(0.0, -0.005, 0.0)) * vec3f(0.8, 0.85, 1.1)) - 0.066));
  cloth = melt(cloth, hood, 0.025);
  // the scarf: wound round, and an end that flies, broad and thin
  var sc = part(p, neck + vec3f(0.022, 0.018, -0.034), neck + vec3f(0.022, 0.022, 0.034), 0.046, 0.046);
  sc = min(sc, part(p, neck + vec3f(-0.02, 0.018, -0.03), neck + vec3f(-0.02, 0.022, 0.03), 0.048, 0.048));
  // a ribbon that stands on edge: broad up and down, thin along the way they face, narrower towards its end
  var a = neck + vec3f(-0.03, 0.015, -0.04);
  var fly = 9.0;
  for (var i = 0; i < 8; i++) {
    let fi = f32(i);
    let grow = min(fi * 0.3, 1.0);
    let b = a + vec3f(-0.016 + 0.022 * grow * sin(wind * 71.0 - fi * 0.8), 0.006 - 0.004 * fi + 0.024 * grow * sin(wind * 52.0 - fi * 0.9), -0.052);
    fly = min(fly, flat1(p, a, b, 0.029 - 0.0014 * fi, 0.0276 - 0.0014 * fi, 0.5));
    a = b;
  }
  sc = min(sc, fly);
  var d = vec2f(cloth, 0.0);
  if (legs < d.x) {
    d = vec2f(legs, 2.0);
  }
  if (skin < d.x) {
    d = vec2f(skin, 3.0);
  }
  if (sc < d.x) {
    d = vec2f(sc, 1.0);
  }
  return d;
}
fn personTone(of1: f32) -> vec3f {
  if (of1 > 2.5) {
    return vec3f(0.34, 0.19, 0.12);
  }
  if (of1 > 1.5) {
    return vec3f(0.036, 0.031, 0.031);
  }
  if (of1 > 0.5) {
    return vec3f(0.46, 0.055, 0.035);
  }
  return vec3f(0.078, 0.063, 0.056);
}

// a ray against them: how far along it meets them (or a big number), and what of them
fn meetPerson(ro: vec3f, rd: vec3f, most: f32) -> vec2f {
  let tall = F.walk.w;
  let mid = F.walk.xyz + vec3f(0.12, 0.5, 0.0) * tall;
  let oc = ro - mid;
  let b = dot(oc, rd);
  let q = b * b - dot(oc, oc) + tall * tall * 0.64;
  if (q < 0.0) {
    return vec2f(1e9, 0.0);
  }
  var t = max(-b - sqrt(q), 0.0);
  let end = min(-b + sqrt(q), most);
  for (var i = 0; i < 48; i++) {
    if (t > end) {
      break;
    }
    let w = (ro + rd * t - F.walk.xyz) / tall;
    let m = personAt(toThem(w));
    if (m.x < 0.003) {
      return vec2f(t, m.y);
    }
    t += max(m.x * 0.8, 0.003) * tall;
  }
  return vec2f(1e9, 0.0);
}
// how near a ray to the sun comes to them, as a soft shadow
fn personOnSelf(ro: vec3f, rd: vec3f) -> f32 {
  let tall = F.walk.w;
  let mid = F.walk.xyz + vec3f(0.12, 0.5, 0.0) * tall;
  let oc = ro - mid;
  let b = dot(oc, rd);
  let q = b * b - dot(oc, oc) + tall * tall * 0.8;
  if (q < 0.0 || -b + sqrt(q) < 0.0) {
    return 1.0;
  }
  var t = max(-b - sqrt(q), 0.02);
  let end = -b + sqrt(q);
  var low = 1.0;
  for (var i = 0; i < 40; i++) {
    if (t > end) {
      break;
    }
    let w = (ro + rd * t - F.walk.xyz) / tall;
    let m = personAt(toThem(w)).x * tall;
    low = min(low, 0.5 + 0.5 * m / (t * F.sun.w + 0.01));
    if (low <= 0.0) {
      return 0.0;
    }
    t += max(m * 0.8, 0.02);
  }
  return smoothstep(0.0, 1.0, low);
}

`,Xe=`// What the passes that draw the picture share: where things are, the light on them, the sky. (bake.wgsl makes the pictures
// read here.)

@group(0) @binding(1) var topMap: texture_2d<f32>;   // the top of things: the ground, or the water on it
@group(0) @binding(2) var look: sampler;             // repeats along the coast, not inland
@group(0) @binding(3) var lipMap: texture_2d<f32>;
@group(0) @binding(4) var fillMap: texture_2d<f32>;
@group(0) @binding(5) var shadeMap: texture_2d<f32>;
@group(0) @binding(6) var waterMap: texture_2d<f32>; // depth, foam, wetness, speed
@group(0) @binding(8) var tileMap: texture_2d<f32>;
@group(0) @binding(9) var again: sampler;            // repeats both ways
@group(0) @binding(10) var patchMap: texture_2d<f32>;
@group(0) @binding(11) var cloudMap: texture_2d<f32>;
@group(0) @binding(12) var hillMap: texture_2d<f32>;

const FAR = 2400.0;

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

// the coast bends: how far it has swung seaward at a distance
fn bend(z: f32) -> f32 {
  return 0.5 * F.coast.z * z * z;
}
// from the eye's frame to the maps': x from the sea inland, z along this loop's stretch
fn onMap(p: vec2f) -> vec2f {
  return vec2f(p.x + bend(p.y), p.y + F.coast.y);
}
fn mapUv(q: vec2f) -> vec2f {
  return vec2f((q.x - F.map.x) / F.map.y, q.y / F.map.z) + vec2f(0.5 * F.map.w) / F.map.yz;
}
// land that rises far inland
fn inland(x: f32) -> f32 {
  let a = smoothstep(290.0, 900.0, x);
  return 34.0 * a * a;
}
// the clouds' shadows: patches of sun that go along the coast, one whole picture of them a loop
fn patchAt(p: vec3f) -> f32 {
  let s = p.xz - F.sun.xz / F.sun.y * p.y;
  return mix(1.0, textureSampleLevel(patchMap, again, vec2f(s.y / 720.0 + F.size.w, s.x / 1320.0), 0.0).r, F.sunTone.w);
}
// how much of the sun's disc is seen from a place
fn sunAt(p: vec3f) -> f32 {
  let q = onMap(p.xz);
  if (q.x < F.map.x + 10.0) {
    return 1.0;
  }
  let s = textureSampleLevel(shadeMap, look, mapUv(q), 0.0).rg;
  let wide = s.y * F.sun.w + 0.06;
  return smoothstep(-wide, wide, p.y - inland(q.x) - s.x);
}

// the ray through a place in the picture, from -1 to 1
fn rayAt(uv: vec2f) -> vec3f {
  return normalize(F.ahead.xyz + F.right.xyz * (uv.x * F.right.w) - F.up.xyz * (uv.y * F.up.w));
}
fn jitter() -> vec2f {
  return fract(vec2f(0.5) + F.size.z * vec2f(0.7548776662, 0.5698402910)) - 0.5;
}

// far hills over what is behind them
fn hillsAt(d: vec3f, behind: vec3f) -> vec3f {
  let at = (vec2f(atan2(d.x, -d.z), d.y / length(d.xz)) - HILL_FROM) / HILL_WIDE;
  if (at.x < 0.0 || at.x > 1.0 || at.y > 1.0) {
    return behind;
  }
  return mix(behind, F.hills.rgb, textureSampleLevel(hillMap, look, vec2f(at.x, clamp(at.y, 0.002, 0.998)), 0.0).r);
}
fn skyAt(d: vec3f) -> vec3f {
  var col = skyTone(d);
  let e = max(d.y, 0.0);
  let m = max(dot(d, F.sun.xyz), 0.0);
  let shown = smoothstep(0.02, 0.16, e);
  if (shown > 0.0) {
    let u = F.size.w;
    let k = 0.5 - 0.5 * cos(TAU * u);
    let az = atan2(d.x, -d.z);
    let q = (vec2f((az + e) * 1.6, e * 6.0 - az * 0.5) - CLOUD_FROM) / CLOUD_WIDE;
    let s1 = textureSampleLevel(cloudMap, again, q - vec2f(fract(u + 0.5) * 0.3 / CLOUD_WIDE.x, 0.0), 0.0).r;
    let s2 = textureSampleLevel(cloudMap, again, q - vec2f(u * 0.3 / CLOUD_WIDE.x, 0.0), 0.0).g;
    let c = (s1 * (1.0 - k) + s2 * k) / sqrt(k * k + (1.0 - k) * (1.0 - k)) + 0.5;
    let least = 0.85 - 0.55 * F.side.w;
    let cloud = mix(F.top.rgb * 1.05, F.low.rgb, 0.25 + 0.6 * pow(m, 3.0)) * F.low.w;
    col = mix(col, cloud, smoothstep(least, least + 0.5, c) * shown * 0.6);
  }
  // the sun, through the haze
  col += F.sunTone.rgb * (0.10 * pow(m, 350.0) + 0.22 * pow(m, 3500.0));
  return col;
}
`,Bt=`// The person as the rest of the picture knows them: their shadow, read from a small picture made from the sun's side
// (walker.wgsl), the dark round their feet, and a stand-in for what is mirrored in water. Their body is only known to
// walker.wgsl: in a shader as large as the surface's it would slow down every place, also where they are not.

@group(0) @binding(14) var castMap: texture_2d<f32>;
@group(0) @binding(15) var soft: sampler;

// from the world, seen from where they stand, to their own frame: the way they face, up, their right
fn toThem(w: vec3f) -> vec3f {
  let c = cos(F.pose.w);
  let n = sin(F.pose.w);
  return vec3f(w.x * n + w.z * c, w.y, -w.x * c + w.z * n);
}
fn fromThem(v: vec3f) -> vec3f {
  let c = cos(F.pose.w);
  let n = sin(F.pose.w);
  return vec3f(v.x * n - v.z * c, v.y, v.x * c + v.z * n);
}

// the square the shadow picture covers: across the sun's light, round the middle of them
fn castSide() -> vec3f {
  return normalize(vec3f(F.sun.z, 0.0, -F.sun.x));
}
fn castHalf() -> f32 {
  return 0.85 * F.walk.w;
}
fn castMid() -> vec3f {
  return F.walk.xyz + vec3f(-0.12, 0.5, 0.0) * F.walk.w;
}
// how much of the sun's disc is seen past them
fn personShade(p: vec3f) -> f32 {
  let o = p - castMid();
  let side = castSide();
  let q = vec2f(dot(o, side), dot(o, cross(F.sun.xyz, side))) / castHalf();
  if (max(abs(q.x), abs(q.y)) >= 0.99) {
    return 1.0;
  }
  let c = textureSampleLevel(castMap, soft, q * 0.5 + 0.5, 0.0).rg; // how near the light passes them, and where on its way
  let off = c.y - dot(o, F.sun.xyz);
  if (off < -0.02) {
    return 1.0;
  }
  return smoothstep(0.0, 1.0, 0.5 + 0.5 * c.x / (off * F.sun.w + 0.02));
}
// how far a place, in their own lengths, is from their feet
fn feetFrom(k: vec3f) -> f32 {
  var d = 9.0;
  for (var i = 0; i < 2; i++) {
    let s = F.pose.x + f32(i) * 3.14159;
    let side = (0.5 - f32(i)) * 0.075;
    let fx = F.pose.z * sin(s);
    let lift = max(cos(s), 0.0);
    d = min(d, length(k - vec3f(fx + 0.03, fx * F.ahead.w + side * F.eye.w + 0.03 + 0.085 * lift * lift, side)) - 0.055);
  }
  return d;
}
// how near a ray passes the line between two places (less the thickness there)
fn passes(ro: vec3f, rd: vec3f, a: vec3f, b: vec3f, thick: f32) -> f32 {
  let ba = b - a;
  let oa = ro - a;
  let u = dot(ba, ba);
  let v = dot(ba, rd);
  let w = dot(oa, rd);
  let x = dot(ba, oa);
  let s = clamp((x - v * w) / max(u - v * v, 1e-5), 0.0, 1.0);
  let q = a + ba * s;
  return length(q - ro - rd * max(dot(q - ro, rd), 0.0)) - thick;
}
fn mirroredPerson(ro: vec3f, rd: vec3f) -> f32 {
  let tall = F.walk.w;
  let o = toThem((ro - F.walk.xyz) / tall);
  let d = toThem(rd);
  if (passes(o, d, vec3f(0.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), 0.35) > 0.0) {
    return 0.0;
  }
  let sw = F.pose.z * sin(F.pose.x);
  let body = min(min(passes(o, d, vec3f(0.0, 0.40, 0.0), vec3f(0.04, 0.75, 0.0), 0.10), passes(o, d, vec3f(0.08, 0.90, 0.0), vec3f(0.08, 0.93, 0.0), 0.07)),
    min(passes(o, d, vec3f(sw, 0.03, 0.04), vec3f(0.0, 0.42, 0.04), 0.05), passes(o, d, vec3f(-sw, 0.03, -0.04), vec3f(0.0, 0.42, -0.04), 0.05)));
  return smoothstep(0.01, -0.01, body);
}
`,An=`// The lit picture, put on the screen: bright things glow, and the whole is brought into the range a screen has.

struct Shown {
  size: vec4f, // of the screen; exposure; frame
  more: vec4f, // how much glow; how much colour; grain; shade in the corners
};
@group(0) @binding(0) var<uniform> S: Shown;
@group(0) @binding(1) var lit: texture_2d<f32>;
@group(0) @binding(2) var soft: sampler;
@group(0) @binding(3) var glow: texture_2d<f32>;

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

// the glow: the picture halved again and again, then each size added back onto the one above it
@fragment
fn down(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(lit));
  let uv = at.xy * 2.0 * texel;
  var sum = textureSampleLevel(lit, soft, uv, 0.0).rgb * 4.0;
  for (var k = 0; k < 4; k++) {
    let o = vec2f(f32(k & 1), f32(k >> 1)) * 2.0 - 1.0;
    sum += textureSampleLevel(lit, soft, uv + o * texel, 0.0).rgb;
  }
  return vec4f(min(sum / 8.0, vec3f(20.0)), 1.0);
}
@fragment
fn up(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(lit));
  let uv = at.xy * 0.5 * texel;
  var sum = vec3f(0.0);
  for (var k = 0; k < 8; k++) {
    let a = f32(k) * 0.785398;
    sum += textureSampleLevel(lit, soft, uv + vec2f(cos(a), sin(a)) * texel * 1.4, 0.0).rgb;
  }
  return vec4f(sum / 8.0 * 0.85, 1.0);
}

// ACES, as fitted by Narkowicz
fn curve(x: vec3f) -> vec3f {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), vec3f(0.0), vec3f(1.0));
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = at.xy / S.size.xy;
  var col = textureSampleLevel(lit, soft, uv, 0.0).rgb;
  col = mix(col, textureSampleLevel(glow, soft, uv, 0.0).rgb * 0.3, S.more.x);
  col *= S.size.z;
  let v = uv - 0.5;
  col *= 1.0 - S.more.w * dot(v, v);
  let grey = dot(col, vec3f(0.2126, 0.7152, 0.0722));
  col = max(mix(vec3f(grey), col, S.more.y), vec3f(0.0));
  col = pow(curve(col), vec3f(1.0 / 2.2));
  // a print's contrast: a gentle S
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.6);
  let n = fract(sin(dot(at.xy + S.size.w * 0.37, vec2f(12.9898, 78.233))) * 43758.5453);
  return vec4f(col + (n - 0.5) * (S.more.z * 0.05 + 1.0 / 255.0), 1.0);
}
`,Sn=`// The surface: sand, water, the person or the sky, whichever a ray meets first, and how far off it is. The air in front
// of it is air.wgsl's.

// the open sea, beyond the water's grid
fn ocean(q: vec2f) -> f32 {
  let z = q.y - F.coast.y + F.coast.x;
  return F.sea.y + swellAt(q.x, z, F.sea.x, 5.425) * smoothstep(-900.0, -300.0, q.x);
}
fn rough(p: vec2f) -> f32 {
  let q = onMap(p);
  if (q.x < F.map.x + 4.0) {
    return ocean(q);
  }
  return textureSampleLevel(topMap, look, mapUv(q), 0.0).r + inland(q.x);
}
struct Four {
  a: vec4f, // weights
  u: vec4f, // places: x0, x1, y0, y1
};
fn four(size: vec2f, uv: vec2f) -> Four {
  let q = uv * size - 0.5;
  let i = floor(q);
  let f = q - i;
  let w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
  let w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  let w3 = f * f * f / 6.0;
  let w2 = 1.0 - w0 - w1 - w3;
  let a = w0 + w1;
  let b = w2 + w3;
  var o: Four;
  o.a = vec4f(a.x, b.x, a.y, b.y);
  let t0 = (i - 0.5 + w1 / a) / size;
  let t1 = (i + 1.5 + w3 / b) / size;
  o.u = vec4f(t0.x, t1.x, t0.y, t1.y);
  return o;
}
fn spline(t: texture_2d<f32>, uv: vec2f) -> vec4f {
  let k = four(vec2f(textureDimensions(t)), uv);
  return k.a.z * (k.a.x * textureSampleLevel(t, look, k.u.xz, 0.0) + k.a.y * textureSampleLevel(t, look, k.u.yz, 0.0)) +
    k.a.w * (k.a.x * textureSampleLevel(t, look, k.u.xw, 0.0) + k.a.y * textureSampleLevel(t, look, k.u.yw, 0.0));
}
fn smooth1(p: vec2f) -> f32 {
  let q = onMap(p);
  if (q.x < F.map.x + 4.0) {
    return ocean(q);
  }
  return spline(topMap, mapUv(q)).r + inland(q.x);
}
fn waterAt(q: vec2f) -> vec4f {
  if (q.x < F.map.x + 6.0) {
    return vec4f(3.0, 0.0, 1.0, 1.0);
  }
  if (q.x > F.sea.z) {
    return vec4f(0.0);
  }
  return spline(waterMap, vec2f((q.x - F.map.x + 0.5 * F.map.w) / (F.map.w * f32(textureDimensions(waterMap).x)), q.y / F.map.z + 0.5 * F.map.w / F.map.z));
}

// where the person walked at a moment of the loop
fn wayAt(u: f32) -> f32 {
  let t = fract(u) * 64.0;
  let i = i32(floor(t));
  let f = t - f32(i);
  let a = i & 63;
  let b = (i + 1) & 63;
  return mix(F.way[a >> 2][a & 3], F.way[b >> 2][b & 3], f);
}

@group(0) @binding(13) var grainMap: texture_2d_array<f32>;
// one of the sand's noises at a place given in its cells, as fine as is seen where a pixel is \`wide\` cells: value, slopes
fn grainAt(p: vec2f, k: i32, wide: f32) -> vec3f {
  return textureSampleLevel(grainMap, again, p / GRAINS[k], k, max(log2(wide * GRAIN_WIDE / GRAINS[k].x) - 1.5, 0.0)).xyz;
}

// what a ray off water or wet sand sees: the person, else the dunes, else the sky
fn mirrored(ro: vec3f, rd: vec3f, dice: f32) -> vec3f {
  let who = mirroredPerson(ro, rd);
  if (who > 0.5) {
    return vec3f(0.045, 0.037, 0.034);
  }
  let sky = hillsAt(rd, skyAt(rd));
  if (rd.x < -0.02) {
    return sky;
  }
  var s = 2.0 * (1.0 + dice);
  for (var i = 0; i < 14; i++) {
    let p = ro + rd * s;
    if (p.y > F.haze.w) {
      break;
    }
    if (p.y < rough(p.xz)) {
      let fill = textureSampleLevel(fillMap, look, mapUv(onMap(p.xz)), 0.0).rgb;
      let sand = F.sand.rgb * (fill + F.sunTone.rgb * 0.25 * sunAt(p) * patchAt(p));
      return mix(sky, sand, exp(-s * 0.006));
    }
    s *= 1.4;
  }
  return sky;
}
fn glint(n: vec3f, v: vec3f, l: vec3f, a: f32) -> f32 {
  let h = normalize(v + l);
  let nh = max(dot(n, h), 0.0);
  let a2 = a * a;
  let d = a2 / (3.14159 * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0));
  let vh = max(dot(v, h), 0.0);
  let f = 0.02 + 0.98 * pow(1.0 - vh, 5.0);
  return d * f * 0.25 / max(max(dot(n, v), dot(n, l)), 0.08);
}

// small waves: cells a bay; cells they go out in a loop; which way they go along it; how steep
const CHOP = array<vec4f, 5>(vec4f(7.0, 16.0, 0.0, 0.10), vec4f(15.0, 29.0, 1.0, 0.09), vec4f(31.0, 47.0, -1.0, 0.08), vec4f(67.0, 83.0, 1.0, 0.07), vec4f(149.0, 131.0, 0.0, 0.05));

// the sand's swells: cells a bay; how much shorter they are inland than along the coast; how steep; how much they colour it
const SWELLS = array<vec4f, 4>(vec4f(5.0, 1.5, 0.075, 0.35), vec4f(13.0, 1.4, 0.050, 0.3), vec4f(37.0, 1.3, 0.022, 0.22), vec4f(112.0, 1.2, 0.012, 0.25));

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let f = F.size.z;
  let ro = F.eye.xyz;
  let rd = rayAt((at.xy + jitter()) / F.size.xy * 2.0 - 1.0);
  let pix = 2.0 * F.up.w / F.size.y;
  let dice = h1(u32(at.x) + u32(at.y) * 8192u + u32(f) * 0x1000193u);
  let l = F.sun.xyz;

  // how fast the ground comes nearer, mostly; where it is steeper still a step may end in it, and is taken back
  let fall = 0.88 * length(rd.xz) - rd.y;
  let ceil1 = F.haze.w;
  var t = 0.4;
  if (ro.y > ceil1) {
    if (rd.y >= 0.0) {
      t = FAR;
    } else {
      t = (ceil1 - ro.y) / rd.y;
    }
  }
  var hit = false;
  var t0 = t;
  var over0 = 1.0;
  var gone = false;
  for (var i = 0; i < 300; i++) {
    let p = ro + rd * t;
    if ((p.y > ceil1 && rd.y > 0.0) || t > FAR) {
      gone = true;
      break;
    }
    let over = p.y - rough(p.xz);
    if (over < pix * t * 0.2) {
      if (over < -0.2 * pix * t && i > 0) {
        // between the last place above the ground and this one
        var a = vec2f(t0, over0);
        var b = vec2f(t, over);
        for (var k = 0; k < 3; k++) {
          let m = mix(a.x, b.x, clamp(a.y / (a.y - b.y), 0.1, 0.9));
          let q = ro + rd * m;
          let o = q.y - rough(q.xz);
          if (o > 0.0) {
            a = vec2f(m, o);
          } else {
            b = vec2f(m, o);
          }
        }
        t = mix(a.x, b.x, a.y / (a.y - b.y));
      }
      hit = true;
      break;
    }
    t0 = t;
    over0 = over;
    t += max(over / max(fall, 0.05) * 0.92, pix * t * 0.35);
  }
  hit = hit || (!gone && t < FAR);
  if (hit) {
    // onto the smooth ground: one step, and then by how much that step brought
    let d0 = ro.y + rd.y * t - smooth1(ro.xz + rd.xz * t);
    let s0 = d0 / max(fall, 0.15) * 0.9;
    let d1 = ro.y + rd.y * (t + s0) - smooth1(ro.xz + rd.xz * (t + s0));
    let less = (d0 - d1) / select(s0, 1e-4, abs(s0) < 1e-4); // how fast it comes nearer
    t += s0 + clamp(d1 / max(less, 0.12), -pix * t, pix * t);
  }
  var col = vec3f(0.0);
  var far = FAR;
  if (hit) {
    far = t;
    let p = ro + rd * t;
    let q = onMap(p.xz);
    let e = max(0.35, pix * t * 0.8);
    let hx = smooth1(p.xz + vec2f(e, 0.0)) - smooth1(p.xz - vec2f(e, 0.0));
    let hz = smooth1(p.xz + vec2f(0.0, e)) - smooth1(p.xz - vec2f(0.0, e));
    var n = normalize(vec3f(-hx, 2.0 * e, -hz));
    let steep = smoothstep(0.42, 0.58, length(vec2f(hx, hz)) / (2.0 * e));
    let w = waterAt(q);
    let u = F.size.w;
    let vis0 = sunAt(p + n * 0.03) * patchAt(p);
    let vis = min(vis0, personShade(p + n * 0.03));
    let fill = textureSampleLevel(fillMap, look, mapUv(q), 0.0).rgb;

    // ---- the sand, also under shallow water
    var sn = n;
    // how big a pixel is on the ground
    let print = pix * t / sqrt(max(-rd.y, 0.04));
    let high = smoothstep(1.6, 3.0, p.y);
    // swells and hollows of all sizes, and ripples across the wind. All of it repeats with the bays.
    let zc = q.y / F.coast.w; // bays
    let deep = w.x > 0.8;
    var swells = vec2f(0.0); // slopes along x and z
    var mottle = 0.0;
    for (var k = 0; k < 4; k++) {
      let L = SWELLS[k];
      let each = F.coast.w / L.x;
      // (leant over, so that the cells do not line up with the coast)
      // not where it is too small to be seen, or under water
      if (deep || print > 0.7 * each) {
        continue;
      }
      let g = grainAt(vec2f(zc * L.x + q.x * 0.37 / each, q.x * L.y / each), k, print / each);
      let keep = smoothstep(0.7, 0.2, print / each);
      swells += vec2f(g.y * 0.37 + g.z * L.y, g.y) * L.z * keep;
      mottle += g.x * L.w * keep;
    }
    let bend1 = grainAt(vec2f(zc * 7.0 + q.x * 0.05, q.x * 0.11), 4, print * 0.117);
    let bend2 = grainAt(vec2f(zc * 22.0 + q.x * 0.12, q.x * 0.31), 5, print * 0.37);
    let bent = 2.4 * bend1.x + 1.0 * bend2.x;
    let bentBy = 2.4 * vec2f(bend1.y * 0.05 + bend1.z * 0.11, bend1.y * 7.0 / F.coast.w) + 1.0 * vec2f(bend2.y * 0.12 + bend2.z * 0.31, bend2.y * 22.0 / F.coast.w);
    // not near a crest, where the sand is blown smooth
    let crest = textureSampleLevel(topMap, look, mapUv(q - vec2f(6.0, 0.0)), 0.0).r - p.y;
    // how far apart two pixels are on the ground, to the side and away
    let aside = normalize(vec2f(F.right.x, F.right.z)) * pix * t;
    let off = normalize(rd.xz) * pix * t / max(dot(n, -rd), 0.05);
    let slid0 = grainAt(vec2f(zc * 9.0 - q.x * 0.06, q.x * 0.19), 6, print * 0.15);
    var ripples = vec2f(0.0);
    for (var k = 0; k < select(2, 0, deep); k++) {
      // small ones, and broad low ones that are seen from afar, in patches
      let wide = F.fine.y * (1.0 + 2.1 * f32(k));
      let w0 = vec2f(1.0 / wide, 0.0) + bentBy * (1.0 - 0.55 * f32(k));
      let wave = TAU * (q.x / wide + bent * (1.0 - 0.55 * f32(k)));
      let cycles = abs(dot(w0, aside)) + abs(dot(w0, off));
      let patchy = smoothstep(-0.12, 0.4, select(mottle + bend2.x, 0.9 * slid0.x - 0.5 * bend1.x, k == 1));
      let seen = (1.0 - smoothstep(0.10, 0.36, cycles)) * mix(0.12, 1.0, patchy);
      ripples += normalize(w0) * cos(wave + 0.6 * sin(wave)) * F.fine.x * (1.0 + 0.3 * f32(k)) * seen;
    }
    ripples *= (1.0 - steep) * mix(0.3, 1.0, high) * smoothstep(-0.9, 0.1, crest);
    // where sand slides down a steep face it leaves tongues
    let slid = grainAt(vec2f(zc * 34.0 + 0.3 * bend2.x, p.y * 0.30 + 3.0), 7, print * 0.57);
    let tongue = slid.x * steep;
    sn = normalize(sn - vec3f(ripples.x, 0.0, ripples.y) - vec3f(swells.x, 0.0, swells.y) * F.fine.z * mix(0.35, 1.0, high) * (1.0 - 0.6 * steep) + vec3f(0.0, 0.0, 0.05) * tongue);
    // footprints, strung out behind the person
    let tall = F.walk.w;
    let behind = F.walk.z - p.z;
    var dent = 0.0;
    if (behind > -0.5 && behind < 45.0) {
      let px = wayAt(u - behind / F.coast.w) - bend(p.z);
      if (abs(p.x - px) < 0.4 * tall) {
        let pace = 2.0 * F.pose.z * tall;
        let s0 = F.pose.x / 3.14159265;
        let kk = round(behind / pace - fract(s0));
        let left = (i32(floor(s0)) - i32(kk)) & 1;
        let o = (vec2f(behind, p.x - px) - vec2f((kk + fract(s0)) * pace, (0.5 - f32(left)) * 0.10 * tall)) / (vec2f(0.11, 0.055) * tall);
        dent = exp(-dot(o, o)) * exp(-behind / 22.0) * smoothstep(-0.5, 0.2, behind) * (1.0 - smoothstep(0.0, 0.02, w.x));
        sn = normalize(sn + vec3f(o.y, 0.0, -o.x) * dent * 0.9);
      }
    }
    let nl = max(dot(sn, l), 0.0);
    let nv = max(dot(sn, -rd), 0.02);
    let r2 = F.sand.w * F.sand.w;
    let cosPhi = dot(normalize(l - sn * dot(sn, l)), normalize(-rd - sn * dot(sn, -rd)));
    let sa = sqrt(max((1.0 - nl * nl) * (1.0 - nv * nv), 0.0)) / max(max(nl, nv), 0.25);
    let oren = (1.0 - 0.5 * r2 / (r2 + 0.33)) + 0.45 * r2 / (r2 + 0.09) * max(cosPhi, 0.0) * sa;
    var sand = F.sand.rgb * (1.0 + F.fine.z * (0.55 * mottle + 0.5 * tongue));
    // paler grains gather apart from the darker, redder ones
    sand *= mix(vec3f(1.0), vec3f(1.03, 1.0, 0.95), clamp(bend2.x * 1.6, -1.0, 1.0) * F.fine.z * 5.0);
    let speck = h2(i32(floor(p.x * 37.0)), i32(floor((p.z) * 37.0)), 7u) - 0.5;
    sand *= 1.0 + F.fine.w * speck * (1.0 - smoothstep(0.02, 0.12, pix * t));
    // the beach is paler and flatter in colour than the dunes
    sand = mix(sand * vec3f(0.80, 0.88, 1.02), sand, smoothstep(0.8, 2.8, p.y));
    let wet = w.z * (1.0 - smoothstep(2.0, 4.0, p.y));
    var fill2 = fill;
    if (distance(p, F.walk.xyz) < tall) {
      fill2 *= mix(0.35, 1.0, smoothstep(0.0, 0.16, feetFrom(toThem((p - F.walk.xyz) / tall))));
    }
    fill2 *= 1.0 - 0.45 * dent;
    // in the shade, what leans away from the sun sees more of the open sky
    let open = normalize(vec3f(-l.x, 0.9, -l.z));
    fill2 *= clamp(1.0 + F.haze.z * dot(sn - n, open), 0.5, 1.5);
    let damp = mix(sand, sand * sand * 0.6 + sand * 0.16, wet * 0.85);
    let dry = damp * (F.sunTone.rgb * nl * oren * vis + fill2);
    col = dry;

    // ---- wet sand and water
    let flood = smoothstep(0.004, 0.05, w.x);
    if (wet > 0.02 || flood > 0.0 || w.y > 0.02) {
      // small waves the grid is too coarse for; smaller in a film
      var wn = normalize(mix(vec3f(0.0, 1.0, 0.0), n, max(flood, 0.6)));
      let t0 = F.sea.x;
      let zz = q.y - F.coast.y + F.coast.x;
      // the wind off the land drives them out to sea; each layer goes by a whole number of its cells in a loop
      var chop = vec2f(0.0);
      var lost = 0.0;
      for (var k = 0; k < 5; k++) {
        let L = CHOP[k];
        let wide = F.coast.w / L.x;       // a cell along the coast, metres; across it is less than that
        let g = wrapSlope(vec2f(q.x / (wide * 0.55) + L.y * u, zc * L.x + L.z * L.x * u), vec2i(i32(L.y), i32(L.x)), 161u + u32(k)).yz;
        let keep = smoothstep(0.9, 0.2, print / (wide * 0.55));
        chop += g * vec2f(1.0 / 0.55, 1.0) * L.w * keep;
        lost += L.w * (1.0 - keep);
      }
      let choppy = smoothstep(0.02, 0.8, w.x);
      wn = normalize(wn + vec3f(-chop.x, 0.0, -chop.y) * mix(0.02, 1.0, choppy));
      wn = normalize(wn - rd * max(dot(wn, rd) + 0.02, 0.0));
      var rr = reflect(rd, wn);
      // rough water shows sky from higher up, on the whole
      rr = normalize(vec3f(rr.x, abs(rr.y) + 0.004 + 0.34 * choppy, rr.z));
      let fres = 0.02 + 0.98 * pow(1.0 - max(dot(wn, -rd), 0.0), 5.0) * mix(1.0, 0.48, choppy);
      let seen = mirrored(p + vec3f(0.0, 0.05, 0.0), normalize(rr), dice);
      let ruf = mix(0.10, F.water.w, choppy) + lost * choppy;
      let spark = glint(wn, -rd, l, max(ruf, 0.06)) * vis0;
      let mirror = seen * fres + F.sunTone.rgb * min(spark, 6.0);
      // what is under it: pale sand, seen through water that takes the red out of it and gives back turquoise while
      // it is shallow, blue where it is deep
      let thin = exp(-w.x * vec3f(1.6, 0.42, 0.40));
      let own = mix(F.more.yzw, F.water.rgb, smoothstep(0.2, 1.7, w.x));
      let above = skyFall(vec3f(0.0, 1.0, 0.0));
      let light = mix(above, vec3f(dot(above, vec3f(0.34))), 0.55) * 1.1 + F.sunTone.rgb * 0.16 * vis0;
      // light gathered by the waves runs over the bottom in a net
      var net1 = 1.0;
      if (w.x > 0.05 && w.x < 2.2) {
        let a1 = wrapHill(vec2f(zc * 29.0 + q.x * 0.31 + 29.0 * u + chop.x * 1.2, q.x * 0.52 + chop.y * 0.8), 29, 191u);
        let b1 = wrapHill(vec2f(zc * 43.0 - q.x * 0.44 - 43.0 * u + a1.y * 0.25, q.x * 0.74 + a1.z * 0.25), 43, 193u);
        let line = max(1.0 - 2.8 * abs(a1.x), 0.0) * 0.6 + max(1.0 - 3.4 * abs(b1.x), 0.0) * 0.6;
        net1 = mix(1.0, 0.86 + 0.55 * line * line, smoothstep(0.05, 0.25, w.x) * smoothstep(2.2, 0.9, w.x) * smoothstep(0.9, 0.25, print / 1.2));
      }
      let floor1 = mix(sand, vec3f(dot(sand, vec3f(0.4))), 0.25) * (F.sunTone.rgb * 0.13 * vis0 + fill2 * 0.5) * net1;
      let murk = 1.0 - exp(-w.x * 1.9);
      let body = own * light * murk * mix(1.0, net1, 0.25);
      // light comes through a wave that stands against the sun
      let back = max(dot(rd, l), 0.0);
      let lit = F.water.rgb * vec3f(0.8, 1.15, 1.0) * F.sunTone.rgb * 0.5 * back * back * smoothstep(0.12, 0.35, length(n.xz)) * vis0;
      let under = mix(dry, body + lit * murk + floor1 * thin, smoothstep(0.0, 0.12, w.x));
      let watery = under * (1.0 - fres) + mirror;
      let shiny = dry * (1.0 - fres * wet) + mirror * wet * mix(0.75, 1.0, wet);
      col = mix(shiny, watery, flood);
      // foam: a net of bubbles that opens into lace as it dies
      // the face of a wave that breaks is white too
      let face = smoothstep(0.20, 0.45, length(n.xz)) * smoothstep(0.05, 0.25, w.x);
      let c1 = wrapHill(vec2f(zc * 43.0 + q.x * 0.29, q.x * 0.70), 43, 171u);
      let c2 = wrapHill(vec2f(zc * 127.0 + q.x * 0.71, q.x * 2.0), 127, 173u);
      // the grid's own squares must not show: what is read off it is read from a little to the side
      let w2 = waterAt(q + (vec2f(c1.z, c1.y) * 0.45 + vec2f(c2.z, c2.y) * 0.22) * mix(1.0, 0.35, steep));
      // at its edge, where it is only a film, it comes apart
      let film = smoothstep(0.10, 0.004, w2.x);
      let k1 = clamp(max(w2.y * 1.15, face * 0.9) - film * max(0.22 + 0.55 * c1.x + 0.75 * c2.x, 0.0), 0.0, 1.0);
      if (k1 > 0.015) {
        let warp = vec2f(c1.y, c1.z) * 0.30 + vec2f(c2.y, c2.z) * 0.10;
        let fineness = smoothstep(0.5, 0.1, print / 0.25);
        let wall1 = bubbles(vec2f(zc * 46.0 + q.x * 0.31, q.x * 0.77) + warp, 46, 175u);
        let wall2 = bubbles(vec2f(zc * 139.0 - q.x * 0.83, q.x * 2.3) + warp * 1.7, 139, 177u);
        let c3 = wrapHill(vec2f(zc * 367.0 + q.x * 2.3, q.x * 5.9), 367, 179u);
        let net = wall1.x * 0.62 + wall2.x * 0.42 * mix(0.6, 1.0, fineness) + c1.x * 0.18 + c2.x * 0.16 + c3.x * 0.22 * fineness;
        let lace = smoothstep(k1 * 1.25, k1 * 1.25 - 0.28, net) * smoothstep(0.02, 0.25, k1);
        let foamed = max(lace, smoothstep(0.80, 1.0, k1) * 0.9);
        // it is heaped, not flat
        let heap = c1.zy * 0.20 + c2.zy * 0.26 + c3.zy * 0.28 * fineness;
        let fn1 = normalize(n + vec3f(heap.x, 0.0, heap.y) * 0.55);
        let thickness = clamp(k1 * 1.2 - net * 0.7, 0.0, 1.0);
        let foamLight = mix(vec3f(0.50, 0.56, 0.62), vec3f(0.78, 0.79, 0.80), thickness) * (F.sunTone.rgb * (0.07 + 0.62 * max(dot(fn1, l), 0.0)) * vis0 + mix(fill, vec3f(dot(fill, vec3f(0.34))), 0.45) * (0.6 + 0.4 * thickness));
        col = mix(col, foamLight, foamed * 0.92);
      }
    }
  } else {
    col = hillsAt(rd, skyAt(rd));
  }

  // the land and the sea end in haze, not in a line
  if (hit && far > 450.0 && far < FAR) {
    let d0 = normalize(vec3f(rd.x, max(rd.y, 0.004), rd.z));
    col = mix(col, hillsAt(d0, skyTone(d0)), smoothstep(450.0, 1250.0, far));
  }
  return vec4f(max(col, vec3f(0.0)), min(far, FAR));
}
`,_n=`// The person: their body where it is seen, over the surface; and the picture of them from the sun's side that their shadow
// is read from.

// ground between the eye and them
fn hidden(ro: vec3f, rd: vec3f, t: f32) -> bool {
  for (var i = 1; i <= 64; i++) {
    let p = ro + rd * (t - 0.8 * f32(i) - 0.4);
    if (p.y > F.haze.w || 0.8 * f32(i) > t - 1.0) {
      break;
    }
    let q = onMap(p.xz);
    if (p.y < textureSampleLevel(topMap, look, mapUv(q), 0.0).r + inland(q.x)) {
      return true;
    }
  }
  // and what they stand in
  let p = ro + rd * t;
  return p.y < textureSampleLevel(topMap, look, mapUv(onMap(p.xz)), 0.0).r - 0.02;
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let ro = F.eye.xyz;
  let rd = rayAt((at.xy + jitter()) / F.size.xy * 2.0 - 1.0);
  let l = F.sun.xyz;
  let who = meetPerson(ro, rd, FAR);
  if (who.x > 1e8 || hidden(ro, rd, who.x)) {
    discard;
  }
  let far = who.x;
  let p = ro + rd * far;
  let k = toThem((p - F.walk.xyz) / F.walk.w);
  let ee = 0.006;
  let b = personAt(k).x;
  let nl = normalize(vec3f(personAt(k + vec3f(ee, 0.0, 0.0)).x, personAt(k + vec3f(0.0, ee, 0.0)).x, personAt(k + vec3f(0.0, 0.0, ee)).x) - b);
  let n = fromThem(nl);
  let vis = sunAt(p) * patchAt(p);
  let cloth = personTone(who.y);
  // darker in the folds and under the arms
  let open = clamp(0.35 + 0.65 * personAt(k + nl * 0.07).x / 0.07, 0.3, 1.0);
  var col = cloth * (F.sunTone.rgb * max(dot(n, l), 0.0) * min(vis, personOnSelf(p + n * 0.04, l)) + skyFall(normalize(vec3f(n.x, abs(n.y) + 0.3, n.z))) * 0.8 * open);
  // and light off the sand, from below
  col += cloth * F.sand.rgb * F.sunTone.rgb * 0.10 * max(0.4 - 0.6 * n.y, 0.0) * open;
  col += F.sunTone.rgb * 0.05 * pow(1.0 - max(dot(n, -rd), 0.0), 3.0) * vis * max(0.0, dot(rd, l));
  return vec4f(max(col, vec3f(0.0)), far);
}

@fragment
fn fromSun(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let q = at.xy / CAST * 2.0 - 1.0;
  let side = castSide();
  let half = castHalf();
  let from1 = castMid() + (side * q.x + cross(F.sun.xyz, side) * q.y) * half;
  let tall = F.walk.w;
  var s = -half * 1.1;
  var near = 9.0;
  var where1 = 0.0;
  for (var i = 0; i < 64; i++) {
    let d = personAt(toThem((from1 + F.sun.xyz * s - F.walk.xyz) / tall)).x * tall;
    if (d < near) {
      near = d;
      where1 = s;
    }
    s += max(abs(d) * 0.8, 0.03);
    if (s > half * 1.1) {
      break;
    }
  }
  return vec4f(near, where1, 0.0, 1.0);
}
`,qn=`// The sea on the beach: shallow water, which runs up the sand and drains off it. (Second order in space; the ground is
// taken in the way of Audusse et al. 2004, so still water stays still over any ground and no depth goes below zero.)

struct Water {
  size: vec4f, // cells along x and z; size of a cell; seconds a step
  now: vec4f,  // seconds; the tide; how far this loop's maps are along the coast, in cells; where the grid starts in x
};
@group(0) @binding(0) var<uniform> W: Water;
@group(0) @binding(1) var groundMap: texture_2d<f32>;
@group(0) @binding(2) var<storage, read> was: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> next: array<vec4f>;
@group(0) @binding(4) var<storage, read> skinWas: array<vec2f>;
@group(0) @binding(5) var<storage, read_write> skinNext: array<vec2f>;

const G = 9.81;
const TAU = 6.2831853;
const DRY = 0.0015;

const SWELL = array<vec3f, 7>(vec3f(0.42, 4.0, 0.0), vec3f(0.28, 5.0, 1.0), vec3f(0.24, 3.0, -1.0), vec3f(0.14, 7.0, 2.0), vec3f(0.10, 9.0, -2.0), vec3f(0.06, 11.0, 3.0), vec3f(0.04, 14.0, -3.0));
fn swellAt(x: f32, z: f32, t: f32, speed: f32) -> f32 {
  var sum = 0.0;
  for (var i = 0; i < 7; i++) {
    let s = SWELL[i];
    let w = TAU * (s.y - s.z / 8.0) / 40.0;
    sum += s.x * cos(w * (t - (x + 95.0) / speed) + TAU * s.z * z / 480.0 + f32(i) * 1.7);
  }
  return sum * 1.35;
}

fn cell(c: vec2i) -> u32 {
  let n = vec2i(W.size.xy);
  return u32(clamp(c.x, 0, n.x - 1)) * u32(n.y) + u32(((c.y % n.y) + n.y) % n.y);
}
fn bedAt(c: vec2i) -> f32 {
  let n = vec2i(W.size.xy);
  let j = c.y - i32(W.now.z);
  return textureLoad(groundMap, vec2i(clamp(c.x, 0, n.x - 1), ((j % n.y) + n.y) % n.y), 0).r;
}

// what a cell holds, as depth, height of the surface, and speed
fn held(c: vec2i) -> vec4f {
  let s = was[cell(c)];
  let h = s.x;
  let k = 2.0 * h / (h * h + max(h * h, 1e-4));
  return vec4f(h, h + bedAt(c), s.y * k, s.z * k);
}
fn least(a: vec4f, b: vec4f) -> vec4f {
  return select(vec4f(0.0), sign(a) * min(abs(a), abs(b)), a * b > vec4f(0.0));
}

struct Side {
  flow: vec3f, // through the face: depth, and the two flows
  mine: f32,   // what the ground adds for the cell on the left
  other: f32,  // and on the right
};
// through the face between two states; the first speed is the one across the face
fn face(l: vec4f, r: vec4f) -> Side {
  let bl = l.y - l.x;
  let br = r.y - r.x;
  let b = max(bl, br);
  let hl = max(l.y - b, 0.0);
  let hr = max(r.y - b, 0.0);
  let cl = sqrt(G * hl);
  let cr = sqrt(G * hr);
  var o: Side;
  o.mine = 0.5 * G * (l.x * l.x - hl * hl);
  o.other = 0.5 * G * (r.x * r.x - hr * hr);
  let sl = min(min(l.z - cl, r.z - cr), 0.0);
  let sr = max(max(l.z + cl, r.z + cr), 0.0);
  if (sr - sl < 1e-5) {
    o.flow = vec3f(0.0);
    return o;
  }
  let ul = vec3f(hl, hl * l.z, hl * l.w);
  let ur = vec3f(hr, hr * r.z, hr * r.w);
  let fl = vec3f(ul.y, ul.y * l.z + 0.5 * G * hl * hl, ul.y * l.w);
  let fr = vec3f(ur.y, ur.y * r.z + 0.5 * G * hr * hr, ur.y * r.w);
  o.flow = (sr * fl - sl * fr + sl * sr * (ur - ul)) / (sr - sl);
  return o;
}

// the change of a cell along one direction, from the two cells on each side of it. Speeds: across, along.
fn across(a: vec4f, b: vec4f, c: vec4f, d: vec4f, e: vec4f) -> vec3f {
  var sb = 0.5 * least(b - a, c - b);
  var sc = 0.5 * least(c - b, d - c);
  var sd = 0.5 * least(d - c, e - d);
  // no slopes by the water's edge
  if (min(min(a.x, b.x), min(c.x, min(d.x, e.x))) < 0.02) {
    sb = vec4f(0.0);
    sc = vec4f(0.0);
    sd = vec4f(0.0);
  }
  let left = face(b + sb, c - sc);
  let right = face(c + sc, d - sd);
  let cl = c - sc;
  let cr = c + sc;
  var out = left.flow - right.flow;
  out.y += left.other - right.mine;
  // the slope of the ground within the cell
  out.y += G * 0.5 * (cl.x + cr.x) * ((cl.y - cl.x) - (cr.y - cr.x));
  return out;
}

@compute @workgroup_size(8, 8)
fn flow(@builtin(global_invocation_id) id: vec3u) {
  let n = vec2i(W.size.xy);
  let c = vec2i(id.xy);
  if (any(c >= n)) {
    return;
  }
  let dx = W.size.z;
  let dt = W.size.w;
  let me = held(c);
  // the ground has moved since: water keeps its height, it is not carried up on the back of a dune
  let bed = bedAt(c);
  let grown = bed - was[cell(c)].w;
  let X = across(held(c - vec2i(2, 0)), held(c - vec2i(1, 0)), me, held(c + vec2i(1, 0)), held(c + vec2i(2, 0)));
  let Z = across(held(c - vec2i(0, 2)).xywz, held(c - vec2i(0, 1)).xywz, me.xywz, held(c + vec2i(0, 1)).xywz, held(c + vec2i(0, 2)).xywz);
  var s = was[cell(c)].xyz + dt / dx * vec3f(X.x + Z.x, X.y + Z.z, X.z + Z.y);
  s.x = max(s.x, 0.0);
  if (grown > 0.0 || s.x > 0.05) {
    let left = max(s.x - grown, 0.0);
    s = vec3f(left, s.yz * min(left / max(s.x, 1e-4), 1.0));
  }
  // rubbing on the sand, and sinking into it where it is only a film
  let speed = length(me.zw);
  let rub = G * 0.0009 * speed / pow(max(s.x, 0.01), 1.3333);
  s = vec3f(s.x, s.yz / (1.0 + dt * rub));
  // waves that run along the beach and are trapped there would slosh for minutes, and the loop would not close
  s.z *= exp(-dt * 0.12);
  s.x = max(s.x - dt * 0.008 * smoothstep(0.05, 0.0, s.x), 0.0);
  if (s.x < DRY) {
    s = vec3f(s.x, 0.0, 0.0);
  }
  // out at sea it does what the swell says
  let x = W.now.w + f32(c.x) * dx;
  let deep = max(W.now.y - bedAt(c), 0.5);
  let up = swellAt(x, f32(c.y) * dx, W.now.x, sqrt(G * 3.0));
  let pull = smoothstep(16.0, 2.0, f32(c.x) * dx) * 0.12;
  let want = deep + up;
  s = mix(s, vec3f(want, want * up * sqrt(G / deep), 0.0), pull);
  next[cell(c)] = vec4f(s, bed);
}

fn skinAt(p: vec2f) -> vec2f {
  let i = vec2i(floor(p));
  let f = fract(p);
  return mix(mix(skinWas[cell(i)], skinWas[cell(i + vec2i(1, 0))], f.x), mix(skinWas[cell(i + vec2i(0, 1))], skinWas[cell(i + vec2i(1, 1))], f.x), f.y);
}
// foam goes with the water: made where the surface is steep and the water runs together, gone in some seconds.
// And how wet the sand is.
@compute @workgroup_size(8, 8)
fn foam(@builtin(global_invocation_id) id: vec3u) {
  let n = vec2i(W.size.xy);
  let c = vec2i(id.xy);
  if (any(c >= n)) {
    return;
  }
  let dx = W.size.z;
  let dt = W.size.w * 2.0; // done once for two steps of the water
  let me = held(c);
  var k = skinAt(vec2f(c) - me.zw * dt / dx);
  let l = held(c - vec2i(1, 0));
  let r = held(c + vec2i(1, 0));
  let d = held(c - vec2i(0, 1));
  let u = held(c + vec2i(0, 1));
  let run = -((r.z - l.z) + (u.w - d.w)) / (2.0 * dx);
  var tilt = vec2f(0.0);
  if (min(min(l.x, r.x), min(d.x, u.x)) > DRY) {
    tilt = vec2f(r.y - l.y, u.y - d.y) / (2.0 * dx);
  }
  var make = 5.0 * smoothstep(0.35, 1.0, run) * smoothstep(0.02, 0.12, me.x);
  make += 6.0 * smoothstep(0.16, 0.36, length(tilt)) * smoothstep(0.05, 0.2, me.x);
  // the front of the water as it runs up
  make += 4.0 * smoothstep(0.5, 1.5, length(me.zw)) * smoothstep(0.004, 0.02, me.x) * smoothstep(0.16, 0.04, me.x);
  k.x += make * dt * (1.0 - k.x);
  k.x *= exp(-dt * mix(0.5, 0.22, smoothstep(0.3, 0.05, me.x)));
  // neither foam nor wet sand stays on a steep bank: that is a dune's face coming on, and what was there is under it
  let bank = smoothstep(0.16, 0.40, length(vec2f(bedAt(c + vec2i(1, 0)) - bedAt(c - vec2i(1, 0)), bedAt(c + vec2i(0, 1)) - bedAt(c - vec2i(0, 1)))) / (2.0 * dx));
  k.x *= exp(-dt * mix(1.2, 9.0, bank) * smoothstep(0.012, DRY, me.x));
  // (it dries fast: the sand here is soon other sand, that a dune has brought)
  k.y = max(skinWas[cell(c)].y * exp(-dt * mix(0.2, 2.5, bank)), smoothstep(0.002, 0.01, me.x));
  skinNext[cell(c)] = clamp(k, vec2f(0.0), vec2f(1.0));
}

// still water at the tide's level
@compute @workgroup_size(8, 8)
fn still(@builtin(global_invocation_id) id: vec3u) {
  let n = vec2i(W.size.xy);
  let c = vec2i(id.xy);
  if (any(c >= n)) {
    return;
  }
  let h = max(W.now.y - bedAt(c), 0.0);
  next[cell(c)] = vec4f(h, 0.0, 0.0, bedAt(c));
  skinNext[cell(c)] = vec2f(0.0, step(DRY, h));
}
`;function Ln(b){return new Worker(""+new URL("unpack-s7J8YYO6.js",import.meta.url).href,{name:b?.name})}const Ye=-1.586134342,Ze=-.05298011854,Ve=.8829110762,$e=.4435068522,Oe=1.149604398,Gt=async b=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Tn=(b,y,E,o)=>{const _=E>>1,F=o>>1,C=new Float32Array(_*o),P=new Float32Array(_*o);for(let d=0;d<_;d++)for(let w=0;w<o;w++)C[d*o+w]=b[d*y+w]/Oe,P[d*o+w]=b[(d+_)*y+w]*Oe;const U=(d,w,s,A)=>{for(let I=0;I<_;I++){const i=I*o,x=A(I)*o;for(let c=0;c<o;c++)d[i+c]-=s*(w[i+c]+w[x+c])}},G=d=>d?d-1:0,m=d=>d<_-1?d+1:d;U(C,P,$e,G),U(P,C,Ve,m),U(C,P,Ze,G),U(P,C,Ye,m);for(let d=0;d<_;d++)b.set(C.subarray(d*o,d*o+o),2*d*y),b.set(P.subarray(d*o,d*o+o),(2*d+1)*y);const p=new Float32Array(F),a=new Float32Array(F);for(let d=0;d<E;d++){const w=d*y;for(let s=0;s<F;s++)p[s]=b[w+s]/Oe,a[s]=b[w+F+s]*Oe;p[0]-=$e*2*a[0];for(let s=1;s<F;s++)p[s]-=$e*(a[s-1]+a[s]);for(let s=0;s<F-1;s++)a[s]-=Ve*(p[s]+p[s+1]);a[F-1]-=Ve*2*p[F-1],p[0]-=Ze*2*a[0];for(let s=1;s<F;s++)p[s]-=Ze*(a[s-1]+a[s]);for(let s=0;s<F-1;s++)a[s]-=Ye*(p[s]+p[s+1]);a[F-1]-=Ye*2*p[F-1];for(let s=0;s<F;s++)b[w+2*s]=p[s],b[w+2*s+1]=a[s]}},Pn=async({part:b,n:y,m:E,levels:o,step:_,lo:F,hi:C})=>{const P=await Gt(b),U=y*E;let G=U;const m=i=>{let x=P[i];return x===255&&(x=P[G]|P[G+1]<<8|P[G+2]<<16,G+=3),x>>>1^-(x&1)},p=new Float32Array(U);let a=0;const d=y>>o,w=E>>o,s=new Int32Array(d*w);for(let i=0;i<d;i++){let x=0;for(let c=0;c<w;c++)x+=m(a++),s[i*w+c]=x+(i?s[(i-1)*w+c]:0),p[i*E+c]=s[i*w+c]*_}for(let i=o-1;i>=0;i--){const x=y>>i+1,c=E>>i+1;for(const[u,k]of[[0,c],[x,0],[x,c]])for(let g=0;g<x;g++)for(let O=0;O<c;O++)p[(u+g)*E+k+O]=m(a++)*_}for(let i=o-1;i>=0;i--)Tn(p,E,y>>i,E>>i);const A=new Uint16Array(U),I=65535/(C-F);for(let i=0;i<U;i++)A[i]=Math.min(65535,Math.max(0,Math.round(p[i]*I)));return A};typeof document>"u"&&typeof self<"u"&&(self.onmessage=async({data:b})=>{try{const y=await Pn(b);self.postMessage({k:b.k,out:y},[y.buffer])}catch(y){self.postMessage({k:b.k,error:String(y)})}});const Un=async(b,y,E)=>{const{n:o,m:_,keys:F,parts:C}=y,P=o*_,U=C.reduce((p,a)=>p+a,0),G=new Uint16Array(P*F),m=Array.from({length:Math.min(6,Math.max(1,(navigator.hardwareConcurrency||4)-2))},()=>new Ln);try{const p=await fetch(b);if(!p.ok||!p.body)throw new Error(`${b}: ${p.status}`);const a=new Uint8Array(U),d=C.map((k=>g=>k+=g)(0));let w,s=0,A=0,I,i;const x=new Promise((k,g)=>{i=k,I=g});x.catch(()=>{});for(const k of m)k.onmessage=({data:g})=>{if(g.error)return I(new Error(g.error));G.set(g.out,g.k*P),++s===F&&i()},k.onerror=g=>I(new Error(g.message||"a worker stopped"));const c=p.body.getReader();let u=0;for(;;){const{done:k,value:g}=await c.read();if(k)break;if(u+g.length>U)throw new Error(`${b} is too long`);for(a.set(g,u),u+=g.length,E(u/U);A<C.length&&d[A]<=u;){const O=a.slice(d[A]-C[A],d[A]).buffer;if(A===F)w=Gt(O);else{const{levels:H,step:X,lo:N,hi:S}=y,W={part:O,k:A,n:o,m:_,levels:H,step:X,lo:N,hi:S};m[A%m.length].postMessage(W,[O])}A++}}if(u<U||!w)throw new Error(`${b} is too short`);return await x,{data:G,moves:await w}}finally{for(const p of m)p.terminate()}},Q=2400;function In(b,y,E){const{n:o,m:_,keys:F,dx:C,lo:P,hi:U,shift:G,x0:m,D:p}=y,a=(c,u)=>(c%u+u)%u,d=(c,u,k)=>{const g=Math.floor(c/F),O=Math.min(o-1,Math.max(0,u));return P+(U-P)/65535*b[a(c,F)*o*_+O*_+a(k-g*G,_)]},w=(c,u,k)=>{const g=(c-m)/C,O=u/C,H=Math.floor(g),X=Math.floor(O),N=g-H,S=O-X,W=k*F,J=Math.floor(W),Y=W-J,oe=ee=>(d(ee,H,X)*(1-N)+d(ee,H+1,X)*N)*(1-S)+(d(ee,H,X+1)*(1-N)+d(ee,H+1,X+1)*N)*S,ne=oe(J)*(1-Y)+oe(J+1)*Y,j=Math.max(ne-1,0);return ne+(E()-1)*j*j/(j+2)};let s={x:0,swing:0,when:0},A=new Float32Array(Q+1),I="";const i=c=>s.x+s.swing*Math.sin(2*Math.PI*(c+s.when));return{groundAt:w,walkAt:(c,u,k,g,O)=>{const H=[u,k.x,k.swing,k.when,g,O,E()].join(" ");if(H!==I){s={...k},A=new Float32Array(Q+1);const V=B=>w(i(B),u+p*B,a(B,1));for(let B=0;B<Q;B++){const ye=B/Q,ce=(B+1)/Q,qe=Math.hypot(p/Q,i(ce)-i(ye),V(ce)-V(ye));A[B+1]=A[B]+qe/(4*O*g)}const se=Math.round(A[Q])/A[Q];for(let B=0;B<=Q;B++)A[B]*=se*2*Math.PI;I=H}const X=a(c,1)*Q,N=Math.min(Q-1,Math.floor(X)),S=i(c),W=(i(c+.004)-i(c-.004))/.008/p,J=w(i(c+.03),u+p*(c+.03),c),Y=w(i(c-.03),u+p*(c-.03),c),oe=(J-Y)/(.06*p),ne=.3*g,j=Math.atan(W),ee=Math.sin(j)*ne,xe=Math.cos(j)*ne,we=u+p*c,ge=(V,se)=>(w(S+V,we+se,c)-w(S-V,we-se,c))/(2*ne);return{x:S,y:w(S,u+p*c,c),step:A[N]+(A[N+1]-A[N])*(X-N),turn:j,slope:ge(ee,xe),across:ge(-xe,ee),lean:.13+.35*Math.max(-.2,Math.min(.6,oe))+.04*Math.sin(2*Math.PI*c*3)}},wayAt:i}}const pe=40,On=64,Se=60,_e=120,ue=360;let Dt=Number(new URLSearchParams(location.search).get("warm")??2400);const Rt=40,e={play:!0,at:.2,free:!1,eyeX:-9,eyeY:33,eyeZ:0,aimX:-30,aimY:0,aimZ:-147,fov:46,sway:1.2,curve:9e-4,tall:1.25,tide:.35,water:"#37616f",shallow:"#3f8f92",choppy:.2,who:3.6,whoZ:-86,whoX:8,swing:6,when:.56,stride:.23,sunTurn:-58,sunHeight:7.5,sunWide:1.2,sunTone:"#ffd6a2",sun:4.4,patches:.75,low:"#ffe9bf",side:"#b4c0ca",mid:"#bcc6ca",midUp:.12,top:"#7d98b6",sky:.82,clouds:.8,cool:"#6f95ee",coolness:.85,sand:"#c59c6c",matte:.6,bounce:.8,hills:"#4d6484",hillsUp:.11,haze:8e-4,hazeThin:.03,mist:.007,mistHigh:5,mistPatchy:.42,mistSun:.5,spray:.5,drift:.24,driftFar:10,driftHigh:1.5,driftStreak:.8,ripple:.018,relief:1.8,rippleWide:.7,streak:.14,speck:.08,exposure:.9,glow:.12,colour:1,noise:.4,corner:.3,res:window.devicePixelRatio>1?.7:1},Wn={...e},Ke={sunHeight:20,sunTone:"#ffeacb",sun:3.3,low:"#f4f1e6",side:"#c2d6e4",mid:"#b4d0e4",top:"#5f95cc",sky:.9,clouds:.6,patches:.45,cool:"#8ea6f2",coolness:.75,shallow:"#4aa6a4",hills:"#5d7d9c",haze:6e-4,mist:.0045,mistSun:.3,exposure:.83},En={at:[0,1],eyeX:[-60,260],eyeY:[1,80],eyeZ:[-100,100],aimX:[-120,260],aimY:[-20,40],aimZ:[-300,0],fov:[5,80],sway:[0,10],curve:[-.003,.003],tall:[.5,2],tide:[0,1],choppy:[.03,.6],who:[.5,8],whoZ:[-400,-5],whoX:[-60,60],swing:[0,12],when:[0,1],stride:[.1,.4],sunTurn:[-180,180],sunHeight:[1,60],sunWide:[.1,6],sun:[0,10],patches:[0,1],midUp:[.03,.8],sky:[0,2],clouds:[0,1],coolness:[0,1],matte:[0,1],bounce:[0,3],hillsUp:[0,.4],haze:[0,.01],hazeThin:[.005,.2],mist:[0,.04],mistHigh:[.5,30],mistPatchy:[0,.9],mistSun:[0,3],spray:[0,3],drift:[0,.6],driftFar:[1,60],driftHigh:[.1,5],driftStreak:[0,1],ripple:[0,.2],relief:[0,12],rippleWide:[.2,4],streak:[0,.6],speck:[0,.6],exposure:[.2,3],glow:[0,1],colour:[0,2],noise:[0,2],corner:[0,1.5],res:[.25,2]},Cn=async({wrap:b,canvas:y})=>{const E=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!E)throw new Error("WebGPU is not available");if(!E.features.has("float32-filterable"))throw new Error("this device cannot blend float textures");const o=await(await fetch("./coast.json")).json(),_=document.getElementById("veil"),F=_?.querySelector(".how"),C=t=>F&&(F.lastElementChild.textContent=t),{data:P,moves:U}=await Un("./coast.pack",o,t=>{_?.style.setProperty("--have",`${(t*100).toFixed(1)}%`),C(`${Math.floor(t*100)}%`)});F?.classList.add("wait"),C("the sea is coming in");const{n:G,m}=o,p=G*m*o.keys,a=await E.requestDevice({requiredFeatures:["float32-filterable"],requiredLimits:{maxStorageBufferBindingSize:Math.max(p*2,134217728),maxBufferSize:Math.max(p*2,268435456)}}),d=y.getContext("webgpu"),w=navigator.gpu.getPreferredCanvasFormat();d.configure({device:a,format:w,alphaMode:"opaque"});const s=t=>`const QUICK = ${t};
${kn}`,A={now:s(!1)+Fn,light:s(!1)+zn,bake:s(!1)+bn,trace:s(!0)+Xe+Bt+Sn,walker:s(!0)+Xe+Bt+Mn+_n,air:s(!1)+Xe+yn,water:qn,show:An},I={};for(const[t,n]of Object.entries(A)){const r=a.createShaderModule({code:n,label:t});I[t]=r;const f=await r.getCompilationInfo();for(const l of f.messages)console[l.type==="error"?"error":"warn"](`${t}:${l.lineNum}:${l.linePos} ${l.message}
${n.split(`
`)[l.lineNum-1]}`)}const i=(t,n)=>a.createComputePipeline({layout:"auto",compute:{module:I[t],entryPoint:n}}),x=(t,n)=>a.createBindGroup({layout:t.getBindGroupLayout(0),entries:n.map(([r,f])=>({binding:r,resource:f instanceof GPUBuffer?{buffer:f}:f}))}),c=t=>{const n=new Float32Array(t),r=a.createBuffer({size:n.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return{array:n,buffer:r}},u=c(168),k=c(20),g=c(8),O=t=>a.createBuffer({size:Math.ceil(t/4)*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),H=O(p*2);a.queue.writeBuffer(H,0,P);const X=O(U.byteLength),N=new Uint8Array(Math.ceil(U.byteLength/4)*4);N.set(U),a.queue.writeBuffer(X,0,N);const S=G+_e,W=(t,n,r)=>a.createTexture({size:[t,n],format:r,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}).createView(),J=W(S,m,"r32float"),Y=W(S,m,"r32float"),oe=W(ue,m,"rgba16float"),ne=W(S/2,m/2,"rgba16float"),j=W(S,m,"rg32float"),ee=W(S,m,"rg32float"),xe=W(S,m,"rgba16float"),we=W(S/2,m/2,"rgba16float"),ge=W(S/2,m/2,"rgba16float"),V=a.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"repeat"}),se=a.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"repeat",addressModeV:"repeat"}),B=a.createSampler({magFilter:"linear",minFilter:"linear"}),ye=W(256,256,"rgba16float"),ce=W(256,256,"rgba16float"),qe=W(2048,1024,"rgba16float"),Qe=W(8192,512,"rgba8unorm"),Nt=[["tiles",1,ye,256,256],["patches",2,ce,256,256],["clouds",3,qe,2048,1024]].map(([t,n,r,f,l])=>{const q=i("bake",t);return{pipe:q,group:x(q,[[n,r]]),w:f,h:l,deep:1}}),Je=8,et=a.createTexture({size:[512,512,8],format:"rgba16float",mipLevelCount:Je,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),We=t=>et.createView({dimension:"2d-array",baseMipLevel:t,mipLevelCount:1}),tt=i("bake","grains"),nt=i("bake","halve"),jt=Array.from({length:Je},(t,n)=>({pipe:n?nt:tt,group:n?x(nt,[[5,We(n)],[6,We(n-1)]]):x(tt,[[5,We(0)]]),w:512>>n,h:512>>n,deep:8})),at=i("bake","hills"),Ht={pipe:at,group:x(at,[[0,u.buffer],[4,Qe]]),w:8192,h:512,deep:1};let ot=-1;const st=t=>{const n=a.createCommandEncoder(),r=n.beginComputePass();for(const{pipe:f,group:l,w:q,h,deep:L}of t)r.setPipeline(f),r.setBindGroup(0,l),r.dispatchWorkgroups(Math.ceil(q/8),Math.ceil(h/8),L);r.end(),a.queue.submit([n.finish()])};st([...Nt,...jt]);const be=[0,1].map(()=>O(ue*m*16)),ke=[0,1].map(()=>O(ue*m*8)),Ee=new Float32Array(Rt*64),Ce=a.createBuffer({size:Ee.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Be=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform",hasDynamicOffset:!0}},{binding:1,visibility:GPUShaderStage.COMPUTE,texture:{sampleType:"unfilterable-float"}},...[2,3,4,5].map(t=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:t%2?"storage":"read-only-storage"}}))]}),De=t=>a.createComputePipeline({layout:a.createPipelineLayout({bindGroupLayouts:[Be]}),compute:{module:I.water,entryPoint:t}}),rt=De("flow"),Xt=De("foam"),it=De("still"),Yt=[0,1].map(t=>a.createBindGroup({layout:Be,entries:[{binding:0,resource:{buffer:Ce,size:32}},{binding:1,resource:J},{binding:2,resource:{buffer:be[t]}},{binding:3,resource:{buffer:be[1-t]}},{binding:4,resource:{buffer:ke[t]}},{binding:5,resource:{buffer:ke[1-t]}}]})),Zt=[0,1].map(t=>a.createBindGroup({layout:Be,entries:[{binding:0,resource:{buffer:Ce,size:32}},{binding:1,resource:J},{binding:2,resource:{buffer:be[0]}},{binding:3,resource:{buffer:be[1]}},{binding:4,resource:{buffer:ke[t]}},{binding:5,resource:{buffer:ke[1-t]}}]})),lt=i("now","ground"),ct=i("now","lay"),ft=i("now","lip"),Vt=Array.from({length:8},(t,n)=>a.createComputePipeline({layout:"auto",compute:{module:I.now,entryPoint:n?"shadeNext":"shadeFirst",constants:{FAR_AS:o.dx*2**n}}})),ht=i("light","sunned"),dt=i("light","gather"),ut=i("light","even"),$t=x(lt,[[0,u.buffer],[1,H],[2,X],[3,k.buffer],[4,J]]),Kt=[0,1].map(t=>x(ct,[[0,u.buffer],[5,J],[6,be[0]],[7,ke[t]],[8,Y],[9,oe]])),Qt=[[ft,x(ft,[[0,u.buffer],[10,Y],[11,ne],[14,oe]]),S/2,m/2],...Vt.map((t,n)=>{const r=n%2?j:ee;return[t,x(t,[[0,u.buffer],[12,V],[13,r],n?[15,n%2?ee:j]:[10,Y]]),S,m]}),[ht,x(ht,[[0,u.buffer],[1,Y],[2,V],[3,xe],[7,j]]),S,m],[dt,x(dt,[[0,u.buffer],[1,Y],[2,V],[4,xe],[5,we]]),S/2,m/2],[ut,x(ut,[[5,ge],[6,we]]),S/2,m/2]],pt={srcFactor:"constant",dstFactor:"one-minus-constant",operation:"add"},re=(t,n,r,f)=>a.createRenderPipeline({layout:"auto",vertex:{module:I[t],entryPoint:"vert"},fragment:{module:I[t],entryPoint:n,targets:[r].flat().map(l=>({format:l,blend:f}))}}),vt=a.createTexture({size:[128,128],format:"rgba16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),mt=re("trace","frag","rgba16float"),xt=re("walker","frag","rgba16float"),wt=re("walker","fromSun","rgba16float"),gt=re("air","air",["rgba16float","rgba16float"]),yt=re("air","mixed","rgba16float",{color:pt,alpha:pt}),bt=re("show","down","rgba16float"),kt={srcFactor:"one",dstFactor:"one"},zt=re("show","up","rgba16float",{color:kt,alpha:kt}),Ft=re("show","frag",w),Jt=x(mt,[[0,u.buffer],[1,Y],[2,V],[4,ge],[5,j],[6,oe],[9,se],[10,ce],[11,qe],[12,Qe],[13,et.createView()],[14,vt],[15,B]]),en=x(xt,[[0,u.buffer],[1,Y],[2,V],[5,j],[9,se],[10,ce]]),tn=x(wt,[[0,u.buffer]]);let D=null,Le,Re,Ge=[],Te,Pe=[],Mt,At,St,ze=[],fe=[],_t=[],qt=[];const Lt=()=>Math.max(2,Math.round(2*e.res*y.width/(y.clientWidth||y.width))),nn=()=>{const t=Math.max(64,Math.round(y.width*e.res)),n=Math.max(64,Math.round(y.height*e.res));if(D&&D.width===t&&D.height===n)return;for(const l of[D,Re,...Ge,...ze])l?.destroy();const r=(l,q)=>a.createTexture({size:[l,q],format:"rgba16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});D=r(t,n),Le=D.createView(),Re=r(t,n),Te=Re.createView();const f=Lt();Ge=[0,1].map(()=>r(Math.ceil(t/f),Math.ceil(n/f))),Pe=Ge.map(l=>l.createView()),Mt=x(gt,[[0,u.buffer],[1,Y],[2,V],[3,ne],[5,j],[8,ye],[9,se],[10,ce],[20,Te]]),At=x(yt,[[0,u.buffer],[20,Te],[21,Pe[0]],[22,Pe[1]]]),ze=[1,2,3,4,5,6].map(l=>r(Math.max(1,t>>l),Math.max(1,n>>l))),fe=ze.map(l=>l.createView()),_t=fe.map((l,q)=>x(bt,[[1,q?fe[q-1]:Le],[2,B]])),qt=fe.slice(1).map(l=>x(zt,[[1,l],[2,B]])),St=x(Ft,[[0,g.buffer],[1,Le],[2,B],[3,fe[0]]]),v.still=0},$=new vn(38,1,.1,4e3),Fe=new mn($,y),v={frame:0,still:0,hold:-1,spp:1,walk:{},tick:-1,due:0,laps:0},{groundAt:an,walkAt:on,wayAt:sn}=In(P,o,()=>e.tall),ve=new xn({title:"coast"});ve.close();for(const t of Object.keys(e)){const n=En[t],r=e;n?ve.add(r,t,n[0],n[1],n[2]):typeof r[t]=="string"?ve.addColor(e,t):ve.add(r,t)}const Ne=[...document.getElementById("bar")?.querySelectorAll("[data-sun]")??[]];let me=null;const Tt=(t,n=performance.now())=>{const r={...e};for(const f of Object.keys(Ke))Object.assign(r,{[f]:(t==="day"?Ke:Wn)[f]});me={from:{...e},to:r,since:n};for(const f of Ne)f.setAttribute("aria-pressed",String(f.dataset.sun===t))},rn=()=>{if(!me)return;const t=Math.min(1,(performance.now()-me.since)/2600),n=t*t*(3-2*t);for(const r of Object.keys(Ke)){const f=me.from[r],l=me.to[r];Object.assign(e,{[r]:typeof f=="string"?`#${new He(f).lerp(new He(l),n).getHexString()}`:f+(l-f)*n})}if(!(t<1)){me=null;for(const r of ve.controllersRecursive())r.updateDisplay()}},Pt=t=>{const n=t.currentTarget.dataset.sun;Tt(n),history.replaceState(null,"",n==="day"?"#day":"#")};for(const t of Ne)t.addEventListener("click",Pt);location.hash==="#day"&&Tt("day",-1e9);const Ue=new wn;Ue.dom.id="stats",document.body.appendChild(Ue.dom),Object.assign(window,{__coast:{look:e,state:v,camera:$,controls:Fe,device:a,groundAt:an,LOOP:pe}});const ln=t=>new He(t).toArray();let Ut="",je=0,Ie=0;const It=t=>e.tide*Math.sin(2*Math.PI*t),Ot=(t,n)=>{k.array.set([G,m,o.keys,n-Math.floor(n)]),k.array.set([o.lo,o.hi,o.most,_e],4),k.array.set([o.slope,o.toe,o.bay,o.D],8),k.array.set([o.x0,o.shift,o.block,o.shelf],12),k.array[16]=e.tall,a.queue.writeBuffer(k.buffer,0,k.array);const r=t.beginComputePass();r.setPipeline(lt),r.setBindGroup(0,$t),r.dispatchWorkgroups(Math.ceil(S/8),Math.ceil(m/8)),r.end()},cn=(t,n,r)=>{const f=Math.floor(v.tick/Se/pe);for(let h=0;h<n;h++){const L=(v.tick+h+1)/Se;Ee.set([ue,m,o.dx,.5/Se,L,It(L/pe),f*o.shift,o.x0-_e*o.dx],h*64)}a.queue.writeBuffer(Ce,0,Ee);const l=t.beginComputePass(),q=(h,L,z)=>{l.setPipeline(h),l.setBindGroup(0,Yt[L],[z*256]),l.dispatchWorkgroups(Math.ceil(ue/8),Math.ceil(m/8))};r&&(q(it,0,0),q(it,1,0));for(let h=0;h<n;h++)q(rt,0,h),q(rt,1,h),l.setPipeline(Xt),l.setBindGroup(0,Zt[Ie],[h*256]),l.dispatchWorkgroups(Math.ceil(ue/8),Math.ceil(m/8)),Ie=1-Ie;l.end(),v.tick+=n};b.render=({playhead:t})=>{rn(),nn();const n=D.width,r=D.height,f=v.hold>=0?v.hold:e.play?t:e.at;v.hold<0&&e.play&&f<je-.5&&v.laps++,(v.hold>=0||!e.play)&&(v.laps=0);const l=f-je,q=v.hold<0&&e.play&&l>0&&l<.01?v.frame%2:-1;je=f;const h=Math.min(1,Math.max(0,(1.6-n/r)/.6)),L=e.free?e.fov:e.fov+3*h+16*Math.max(0,1-n/r);if(e.free)Fe.update();else{const Z=2*Math.PI*f;$.position.set(e.eyeX+e.sway*Math.sin(Z),e.eyeY+e.sway*.3*Math.sin(Z+1.4),e.eyeZ),Fe.target.set(e.aimX+17*h,e.aimY-4*h,e.aimZ),$.lookAt(Fe.target)}$.aspect=n/r,$.fov=L,$.updateProjectionMatrix(),$.updateMatrixWorld();const z=$.matrixWorld.elements,K=Math.tan(L*Math.PI/360),R=e.sunTurn*Math.PI/180,ae=e.sunHeight*Math.PI/180,ie=[Math.sin(R)*Math.cos(ae),Math.sin(ae),-Math.cos(R)*Math.cos(ae)],T=on(f,e.whoZ,{x:e.whoX,swing:e.swing,when:e.when},e.who,e.stride);v.walk=T;const Ae=.5*e.curve*e.whoZ*e.whoZ,te=(Z,de=1)=>ln(Z).map(un=>un*de),dn=u.array;let Et=0;const M=(...Z)=>{dn.set(Z,Et),Et+=4};M(z[12],z[13],z[14],T.across),M(z[0],z[1],z[2],K*$.aspect),M(z[4],z[5],z[6],K),M(-z[8],-z[9],-z[10],T.slope),M(n,r,0,f),M(ie[0],ie[1],ie[2],Math.tan(e.sunWide*Math.PI/180)),M(...te(e.sunTone,e.sun),e.patches),M(o.x0-_e*o.dx,S*o.dx,m*o.dx,o.dx),M(o.D*(v.laps+f),o.D*f,e.curve,o.D),M((v.laps+f)*pe,It(f),o.x0+(ue-_e-3)*o.dx,3),M(...te(e.low),e.sky),M(...te(e.side),e.clouds),M(...te(e.mid),e.midUp),M(...te(e.top),e.bounce),M(...te(e.cool),e.coolness),M(...te(e.sand),e.matte),M(...te(e.water),e.choppy),M(e.haze,e.hazeThin,e.relief,o.hi*Math.max(e.tall,1)+2),M(e.mist,e.mistHigh,e.mistPatchy,e.mistSun),M(e.drift,e.driftFar,e.driftHigh,e.driftStreak),M(e.ripple,e.rippleWide,e.streak,e.speck),M(...te(e.hills),e.hillsUp),M(T.x-Ae,T.y,e.whoZ,e.who),M(T.step,T.lean,e.stride,T.turn),M(e.spray,...te(e.shallow)),M(Lt(),q,0,0);for(let Z=0;Z<64;Z+=4)M(...[0,1,2,3].map(de=>sn((Z+de)/64)));const le=Math.round((v.laps+f)*pe*Se);v.due=le;let Ct=!1;if((!Wt||le<v.tick||le-v.tick>Dt)&&(v.tick=le-Dt,Me=!0,Wt=!0),v.tick<le||Me){a.queue.writeBuffer(u.buffer,0,u.array);for(let Z=0;Z<Rt&&(v.tick<le||Me);Z+=2){const de=a.createCommandEncoder();Ot(de,v.tick/Se/pe),cn(de,Math.min(2,le-v.tick),Me),a.queue.submit([de.finish()]),Me=!1}Ct=!0}if(v.tick<le){v.still=0,v.frame++;return}hn(Ct,f),_&&!_.classList.contains("gone")&&(_.classList.add("gone"),setTimeout(()=>_.remove(),1500))};const he=new gn,fn=()=>{const[t,n,r,f]=u.array.slice(88,92);let l=1e9,q=-1e9,h=1e9,L=-1e9;for(let T=0;T<8;T++){if(he.set(t+f*(T&1?.45:-.85),n+f*(T&2?1.15:-.15),r+f*(T&4?.5:-.5)),he.clone().applyMatrix4($.matrixWorldInverse).z>-.2)return[0,0,D.width,D.height];he.project($),l=Math.min(l,(he.x*.5+.5)*D.width),q=Math.max(q,(he.x*.5+.5)*D.width),h=Math.min(h,(.5-he.y*.5)*D.height),L=Math.max(L,(.5-he.y*.5)*D.height)}const z=(T,Ae)=>Math.min(Ae,Math.max(0,Math.round(T))),K=z(l-2,D.width),R=z(q+2,D.width),ae=z(h-2,D.height),ie=z(L+2,D.height);return R>K&&ie>ae?[K,ae,R-K,ie-ae]:null};let Me=!1,Wt=!1;const hn=(t,n)=>{const r=u.array,f=r.join(" ");(f!==Ut||t)&&(v.still=0),Ut=f;const l=a.createCommandEncoder();if(v.still===0){a.queue.writeBuffer(u.buffer,0,r),ot!==e.hillsUp&&st([Ht]),ot=e.hillsUp,Ot(l,n);const h=l.beginComputePass();h.setPipeline(ct),h.setBindGroup(0,Kt[Ie]),h.dispatchWorkgroups(Math.ceil(S/8),Math.ceil(m/8));for(const[L,z,K,R]of Qt)h.setPipeline(L),h.setBindGroup(0,z),h.dispatchWorkgroups(Math.ceil(K/8),Math.ceil(R/8));h.end()}if(v.still<On){a.queue.writeBuffer(u.buffer,72,new Float32Array([v.still]));const h=(L,z,K,R=1,ae="clear",ie)=>{const T=l.beginRenderPass({colorAttachments:L.map(Ae=>({view:Ae,loadOp:ae,storeOp:"store"}))});T.setPipeline(z),T.setBindGroup(0,K),T.setBlendConstant([R,R,R,R]),T.draw(3),ie?.(T),T.end()};v.still===0&&h([vt],wt,tn),h([Te],mt,Jt,1,"clear",L=>{const z=fn();z&&(L.setPipeline(xt),L.setBindGroup(0,en),L.setScissorRect(...z),L.draw(3))}),h(Pe,gt,Mt),h([Le],yt,At,1/(v.still+1),v.still===0?"clear":"load"),v.still++}g.array.set([y.width,y.height,e.exposure,v.frame%61]),g.array.set([e.glow,e.colour,e.noise,e.corner],4),a.queue.writeBuffer(g.buffer,0,g.array);const q=(h,L,z,K="clear")=>{const R=l.beginRenderPass({colorAttachments:[{view:h,loadOp:K,storeOp:"store"}]});R.setPipeline(L),R.setBindGroup(0,z),R.draw(3),R.end()};for(let h=0;h<ze.length;h++)q(fe[h],bt,_t[h]);for(let h=ze.length-2;h>=0;h--)q(fe[h],zt,qt[h],"load");q(d.getCurrentTexture().createView(),Ft,St),a.queue.submit([l.finish()]),Ue.update(),v.frame++};b.resize=()=>v.still=0,b.unload=()=>{for(const t of Ne)t.removeEventListener("click",Pt);ve.destroy(),Ue.dom.remove(),Fe.dispose(),a.destroy()}},Bn={mode:"webgpu",pixelRatio:Math.min(window.devicePixelRatio,2),animate:!0,duration:pe*1e3,exportFps:60,framesFormat:["webm"]};pn(Cn,Bn);
