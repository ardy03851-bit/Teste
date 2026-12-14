import"./modulepreload-polyfill-B5Qt9EMX.js";import{s as _n,P as Rn,W as fn,O as Un,M as j,g as En,S as Gn,V as ke}from"./stats.module-DRdqm-9g.js";import{t as qn}from"./MarchingCubes-DM4Qow6b.js";const B=`// Put in front of every shader of the page: the numbers the page sends, the grid, the noise, the band and its rock.

struct Params {
  grid: vec4f,   // cells along x, y, z; size of a cell
  low: vec4f,    // corner of the grid in the rock's own space; steps taken so far
  band: vec4f,   // ring radius, half width, half thickness, rounding of the corners
  twist: vec4f,  // angle of the cross-section at the start, how bunched the twist is, angle of the front, seed
  strata: vec4f, // layers in a unit of height, tilt, warp, scale of the warp
  seeds: vec4f,  // size of a cavity cell, squash across the layers, part of the seeds that grow, width of a wall in cells
  rock: vec4f,   // how soft the soft layers are, how much the massive blotches resist, scale of the blotches, crust depth
  wear: vec4f,   // rate, power on softness, boost for sheltered rock, how fast crumbs go
  zone: vec4f,   // parts of a lap behind the front: wear rises over, wear fades from, to; rock comes back from
  heal: vec4f,   // all back by; rate of coming back; wear with no air near (in a seed); pull of the wind
  wind: vec4f,   // where the wind blows to, in the rock's space; rind depth
  more: vec4f,   // width of the first edge in cells; smoothing of the meshed field; wear everywhere; raggedness of the front
  foam: vec4f,   // reach of the smallest cavity in cells; where a window between two starts, as part of the reach; hardness of the shelves; reach of the biggest
  foam2: vec4f,  // how bent the cavities are; size of a window in the crust, as part of the reach; how fast loose pieces go; how much sand
  foam3: vec4f,  // size of the small cavities as part of the big; part of their seeds that grow; laps the front has made
};
@group(0) @binding(0) var<uniform> P: Params;

const TAU = 6.2831853;

fn cells() -> vec3u {
  return vec3u(P.grid.xyz);
}
// the place of a cell in the long array; cells off the grid read the nearest one, which is always air
fn cellAt(c: vec3i) -> u32 {
  let n = vec3i(cells());
  let k = clamp(c, vec3i(0), n - 1);
  return u32(k.x + n.x * (k.y + n.y * k.z));
}
// the point in the rock's space a grid position stands for
fn place(c: vec3f) -> vec3f {
  return P.low.xyz + (c + 0.5) * P.grid.w;
}

// ---- noise

fn pcg3(v: vec3u) -> vec3u {
  var x = v * 1664525u + 1013904223u;
  x.x += x.y * x.z;
  x.y += x.z * x.x;
  x.z += x.x * x.y;
  x ^= x >> vec3u(16u);
  x.x += x.y * x.z;
  x.y += x.z * x.x;
  x.z += x.x * x.y;
  return x;
}
fn rand3(c: vec3i) -> vec3f {
  return vec3f(pcg3(bitcast<vec3u>(c))) / 4294967296.0;
}
fn rand1(c: vec3i) -> f32 {
  return rand3(c).x;
}
fn noise(p: vec3f) -> f32 {
  let i = vec3i(floor(p));
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let a = mix(rand1(i), rand1(i + vec3i(1, 0, 0)), u.x);
  let b = mix(rand1(i + vec3i(0, 1, 0)), rand1(i + vec3i(1, 1, 0)), u.x);
  let c = mix(rand1(i + vec3i(0, 0, 1)), rand1(i + vec3i(1, 0, 1)), u.x);
  let d = mix(rand1(i + vec3i(0, 1, 1)), rand1(i + vec3i(1, 1, 1)), u.x);
  return mix(mix(a, b, u.y), mix(c, d, u.y), u.z);
}
fn fbm(p: vec3f) -> f32 {
  var q = p;
  var sum = 0.0;
  var amp = 0.5;
  for (var i = 0; i < 4; i++) {
    sum += amp * noise(q);
    q = q * 2.03 + vec3f(13.1, 7.7, 3.3);
    amp *= 0.5;
  }
  return sum / 0.9375;
}

// ---- the band

// where a point is in the cross-section of the band: across the width, across the thickness; angle round the ring
fn bandFrame(p: vec3f) -> vec3f {
  let th = atan2(p.z, p.x);
  // half a turn of twist in one lap; the sine bunches it up on one side and leaves a long plain wall on the other
  let ph = 0.5 * th + P.twist.x - P.twist.y * sin(th);
  let q = vec2f(length(p.xz) - P.band.x, p.y);
  let c = cos(ph);
  let s = sin(ph);
  return vec3f(q.x * c + q.y * s, -q.x * s + q.y * c, th);
}
// distance to the band before any wear, below zero inside
fn bandDist(p: vec3f) -> f32 {
  let f = bandFrame(p);
  let e = abs(f.xy) - P.band.yz + P.band.w;
  return length(max(e, vec2f(0.0))) + min(max(e.x, e.y), 0.0) - P.band.w;
}
// how full a cell is at a distance from the first surface
fn fill(sd: f32) -> f32 {
  return clamp(0.5 - sd / (P.more.x * P.grid.w), 0.0, 1.0);
}

// ---- the rock

// which layer a point is in: whole numbers count layers. The layers lie flat in the block the band was cut from,
// a little tilted and bent, so they run along the band where it stands as a wall and across it where it lies flat.
fn layerAt(p: vec3f) -> f32 {
  let seed = P.twist.w * 7.31;
  let bend = fbm(p * P.strata.w + seed) - 0.5;
  let fine = noise(p * vec3f(5.0, 1.0, 5.0) + seed) - 0.5;
  return (p.y + P.strata.y * p.x + 0.4 * P.strata.y * p.z + P.strata.z * (bend + 0.12 * fine)) * P.strata.x;
}
// a number that stays the same within a layer and differs between layers, 0 … 1
fn layerRand(s: f32, k: i32) -> f32 {
  let i = i32(floor(s));
  let f = smoothstep(0.3, 0.7, fract(s));
  let seed = i32(P.twist.w);
  return mix(rand1(vec3i(i, k, seed)), rand1(vec3i(i + 1, k, seed)), f);
}
// how hard the layer is, 0 soft … 1 hard: thick beds of one kind with thin beds of another inside them
fn layerHard(s: f32) -> f32 {
  return clamp(0.55 * layerRand(s, 0) + 0.45 * layerRand(s * 0.23 + 5.3, 1) + 0.25 * (layerRand(s * 2.7, 2) - 0.5), 0.0, 1.0);
}

// The rock is a sponge in waiting: seeds scattered through it, each the heart of a round cavity of its own size.
// A cavity stops at the wall half way to the next seed, unless both reach that far: then they join through a
// round window in the wall. What no cavity reaches stays as the bridges.
struct Foam {
  near: vec2f, // distances to the two nearest seeds, in cells
  size: f32,   // how far the cavity of the nearest seed reaches, in cells; 0 if that part of the rock is massive
};
// size is the size of a cell; odds, the part of the seeds that grow; which, a number that tells the scatterings apart
fn foamAt(p: vec3f, size: f32, odds: f32, which: i32) -> Foam {
  var q = p / size;
  // cavities are lenses lying along the layers
  q.y *= P.seeds.y;
  // bent, so the cavities are not quite balls
  q += (vec3f(noise(q * 0.9 + 3.1), noise(q * 0.9 + 11.9), noise(q * 0.9 + 23.3)) - 0.5) * P.foam2.x;
  let c = vec3i(floor(q));
  let seed = i32(P.twist.w) * 17 + which * 1013;
  var near = vec2f(9.0);
  var first = vec3i(0);
  for (var z = -1; z <= 1; z++) {
    for (var y = -1; y <= 1; y++) {
      for (var x = -1; x <= 1; x++) {
        let cc = c + vec3i(x, y, z);
        let d = length(vec3f(cc) + rand3(cc + vec3i(seed, 0, 0)) - q);
        if (d < near.x) {
          near = vec2f(d, near.x);
          first = cc;
        } else if (d < near.y) {
          near.y = d;
        }
      }
    }
  }
  // massive parts of the block come in big blotches: fewer seeds grow there
  let blot = fbm(vec3f(first) * size * P.rock.z + 31.7 + P.twist.w);
  let grows = odds * (1.0 - P.rock.y * smoothstep(0.4, 0.6, blot));
  let dice = rand3(first + vec3i(0, seed + 91, 0));
  var o: Foam;
  o.near = near;
  o.size = step(dice.x, grows) * mix(P.foam.x, P.foam.w, dice.y);
  return o;
}

// how soft the cavities of one scattering of seeds make the rock at a point; skin is 1 at the first surface
fn cavityAt(p: vec3f, skin: f32, size: f32, odds: f32, which: i32) -> f32 {
  let foam = foamAt(p, size, odds, which);
  let wall = P.seeds.w;
  let far = foam.near.x / max(foam.size, 0.01); // 0 at the heart of the cavity, 1 where it stops
  // a cavity is softest at its heart and hardens towards its edge
  var soft = 1.0 - smoothstep(0.5, 1.0, far);
  // the wall between two cavities, with a round window where this one reaches well past it
  let between = 1.0 - smoothstep(wall, wall * 2.5, foam.near.y - foam.near.x);
  soft *= 1.0 - between * smoothstep(P.foam.y * 0.85, P.foam.y, far);
  // the crust: the first surface is case hardened, and a cavity opens to the air through a window smaller than itself
  soft *= 1.0 - skin * smoothstep(P.foam2.y * 0.8, P.foam2.y, far);
  return soft;
}

// how easily the rock wears at a point, 0 never … 1 at once. sd is the distance to the first surface.
fn softness(p: vec3f, sd: f32) -> f32 {
  let depth = max(-sd, 0.0);
  let s = layerAt(p);
  let lay = layerHard(s);
  let skin = 1.0 - smoothstep(0.4 * P.rock.w, P.rock.w, depth);
  // big cavities, and a scattering of small ones
  var soft = cavityAt(p, skin, P.seeds.x, P.seeds.z, 0);
  soft = max(soft, cavityAt(p, skin, P.seeds.x * P.foam3.x, P.foam3.y, 1));
  // thin hard beds stand through the cavities as shelves
  soft *= 1.0 - P.foam.z * smoothstep(0.8, 0.9, layerRand(s * 2.7, 2));
  // soft layers also weather back a little way from the surface, which leaves the hard ones standing as ledges
  let groove = P.rock.x * smoothstep(0.55, 0.2, lay) * exp(-depth / P.wind.w) * (0.6 + 0.8 * noise(p * 9.0));
  return clamp(max(soft, groove), 0.0, 1.0);
}
`,On=`// The picture: the sky behind, the meshed rock lit by a low sun, and the map of what the sun sees for the shadows.

@group(0) @binding(2) var shadeMap: texture_depth_2d;
@group(0) @binding(3) var shadeLook: sampler_comparison;

fn lin(c: vec3f) -> vec3f {
  return pow(c, vec3f(2.2));
}

// ---- sky

const SUNSET = vec3f(1.0, 0.68, 0.42);

// flat-topped hills on the horizon: how high the land stands in a direction, as a slope
fn mesa(az: f32, k: f32) -> f32 {
  let x = az * (5.0 + 3.0 * k) + k * 17.3;
  let i = floor(x);
  let f = fract(x);
  let a = rand1(vec3i(i32(i), i32(k), 5));
  let b = rand1(vec3i(i32(i) + 1, i32(k), 5));
  // steep sides and level tops
  let top = mix(a, b, smoothstep(0.42, 0.58, f));
  let rough = noise(vec3f(az * 60.0, k * 3.0, 0.0)) * 0.12;
  return smoothstep(0.45, 0.6, top) * (0.6 + 0.4 * top) + rough * top;
}

fn skyAt(d: vec3f) -> vec3f {
  let h = d.y / max(length(d.xz), 1e-4);
  let zenith = lin(vec3f(0.34, 0.42, 0.62));
  let middle = lin(vec3f(0.80, 0.62, 0.64));
  let low = lin(vec3f(1.0, 0.76, 0.54));
  var col = mix(low, middle, smoothstep(0.0, 0.2, h));
  col = mix(col, zenith, smoothstep(0.08, 0.6, h));
  // the glow round the sun
  let c = max(dot(normalize(d), F.sun.xyz), 0.0);
  let glow = SUNSET * (0.3 * pow(c, 5.0) + 1.0 * pow(c, 40.0));
  col += glow + SUNSET * 40.0 * pow(c, 2500.0);
  // thin high cloud, lit from below
  let over = vec3f(d.x, d.z, 0.0) / max(d.y + 0.3, 0.05);
  let streak = fbm(over * vec3f(0.35, 1.5, 1.0) + 3.0) * 0.7 + fbm(over * vec3f(1.1, 4.0, 1.0) + 9.0) * 0.3;
  col = mix(col, low * 0.9 + middle * 0.25 + glow, smoothstep(0.48, 0.72, streak) * smoothstep(0.02, 0.25, h) * 0.55);
  // the desert: three rows of flat-topped hills, each nearer and less lost in haze, then the plain
  let hazed = low * (0.95 + 0.5 * pow(c, 5.0)) + glow * 0.6;
  let az = atan2(d.z, d.x);
  for (var k = 0.0; k < 3.0; k += 1.0) {
    let top = (0.05 - 0.028 * k) * mesa(az, k) - 0.018 * k;
    let land = lin(vec3f(0.60, 0.36, 0.28)) * (0.55 + 0.6 * pow(c, 3.0));
    let through = mix(hazed, land, 0.22 + 0.2 * k);
    col = mix(col, through, smoothstep(top + 0.002, top - 0.002, h));
  }
  if (h < -0.04) {
    let ground = lin(vec3f(0.70, 0.44, 0.30)) * (0.5 + 0.7 * pow(c, 3.0));
    col = mix(col, ground, (1.0 - exp((h + 0.04) * 7.0)) * 0.8);
  }
  return col * F.sky.x;
}

@vertex
fn skyVert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 1.0, 1.0);
}

@fragment
fn skyFrag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = (at.xy / F.size.xy) * 2.0 - 1.0;
  let d = normalize(F.ahead.xyz + uv.x * F.right.w * F.right.xyz - uv.y * F.up.w * F.up.xyz);
  return vec4f(skyAt(d), 1.0);
}

// ---- rock

struct Rock {
  @builtin(position) at: vec4f,
  @location(0) own: vec3f,  // the place in the rock's space
  @location(1) nor: vec3f,
  @location(2) more: vec2f, // how open; depth below the first surface
};

@vertex
fn rockVert(@location(0) a: vec4f, @location(1) b: vec4f) -> Rock {
  var o: Rock;
  o.at = F.view * (F.model * vec4f(a.xyz, 1.0));
  o.own = a.xyz;
  o.nor = b.xyz;
  o.more = vec2f(a.w, b.w);
  return o;
}

@vertex
fn shadeVert(@location(0) a: vec4f) -> @builtin(position) vec4f {
  return F.shade * (F.model * vec4f(a.xyz, 1.0));
}

// the colour of a layer: cream, orange and red beds, with thin pale and dark seams
fn layerColour(s: f32) -> vec3f {
  let cream = lin(vec3f(0.94, 0.82, 0.66));
  let peach = lin(vec3f(0.90, 0.64, 0.46));
  let orange = lin(vec3f(0.80, 0.46, 0.28));
  let red = lin(vec3f(0.62, 0.27, 0.22));
  let pale = lin(vec3f(0.97, 0.91, 0.80));
  let a = layerRand(s, 3);
  let b = layerRand(s * 0.23 + 5.3, 4);
  let e = layerRand(s * 2.7, 5);
  let g = layerRand(s * 0.61 + 2.1, 6);
  var col = mix(peach, cream, smoothstep(0.3, 0.7, a));
  col = mix(col, orange, 0.8 * smoothstep(0.45, 0.75, g));
  col = mix(col, red, 0.9 * smoothstep(0.5, 0.75, b) * (0.5 + 0.5 * a));
  col = mix(col, pale, 0.75 * smoothstep(0.78, 0.92, e));
  col = mix(col, red * 0.55, 0.7 * smoothstep(0.14, 0.04, e));
  return col;
}

// how much of the sun reaches a point in the world
fn sunlit(w: vec3f, n: vec3f) -> f32 {
  let cell = F.ahead.w;
  let q = F.shade * vec4f(w + n * cell * 1.5, 1.0);
  let uv = q.xy * vec2f(0.5, -0.5) + 0.5;
  let px = F.tone.z / vec2f(textureDimensions(shadeMap));
  var sum = 0.0;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      sum += textureSampleCompareLevel(shadeMap, shadeLook, uv + vec2f(f32(x), f32(y)) * px, q.z - 0.0015);
    }
  }
  return sum / 9.0;
}

@fragment
fn rockFrag(i: Rock) -> @location(0) vec4f {
  let p = i.own;
  let s = layerAt(p);
  let hard = layerHard(s);
  var col = layerColour(s);

  // fine lines inside a layer and the grain of the sand
  let fine = noise(vec3f(s * 9.0, p.x * 3.0, p.z * 3.0));
  let grain = noise(p * 260.0) * 0.6 + noise(p * 97.0) * 0.4;
  col *= 1.0 + F.size.w * (fine - 0.5) * 0.7;
  col *= 1.0 + F.size.z * (grain - 0.5);
  // the first surface has a darker, redder skin; rock laid bare by the wear is fresher and paler
  let loose = i.more.y < -0.5;
  let depth = select(i.more.y, -1.0 - i.more.y, loose);
  let bare = smoothstep(0.2, 2.5, depth / F.ahead.w);
  col = mix(col * mix(vec3f(1.0), vec3f(0.78, 0.66, 0.6), F.tone.x), col * vec3f(1.06, 1.0, 0.92), bare);

  // the normal, roughened: grains, and small steps where hard and soft layers meet
  var n = normalize(i.nor);
  let e = 0.0017;
  let bump = vec3f(
    noise((p + vec3f(e, 0.0, 0.0)) * 210.0) - noise((p - vec3f(e, 0.0, 0.0)) * 210.0),
    noise((p + vec3f(0.0, e, 0.0)) * 210.0) - noise((p - vec3f(0.0, e, 0.0)) * 210.0),
    noise((p + vec3f(0.0, 0.0, e)) * 210.0) - noise((p - vec3f(0.0, 0.0, e)) * 210.0));
  let ledge = layerHard(s + 0.06) - layerHard(s - 0.06);
  n = normalize(n - F.size.z * 0.9 * bump - vec3f(0.0, 1.0, 0.0) * ledge * F.size.w * 1.5);

  let nw = normalize((F.model * vec4f(n, 0.0)).xyz);
  let w = (F.model * vec4f(p, 1.0)).xyz;
  let v = normalize(F.eye.xyz - w);
  let l = F.sun.xyz;
  let open = mix(1.0, i.more.x, F.tone.y);

  let lit = sunlit(w, nw);
  let facing = max(dot(nw, l), 0.0);
  let sunCol = SUNSET * F.sun.w;
  var light = sunCol * facing * lit;
  // the sky from above, the warm ground from below
  let above = mix(lin(vec3f(0.86, 0.50, 0.30)) * 0.55, lin(vec3f(0.62, 0.62, 0.86)), nw.y * 0.5 + 0.5);
  light += above * F.sky.x * open;
  // light that has already bounced off the rock fills the hollows with its own colour
  light += col * SUNSET * F.sky.w * (1.0 - open) * (0.4 + 0.6 * lit);
  var shade = col * light;
  // the rim: grazing faces that the sun is behind
  let graze = pow(1.0 - max(dot(nw, v), 0.0), 3.0);
  shade += sunCol * col * F.sky.z * graze * smoothstep(-0.35, 0.5, dot(nw, l)) * (0.3 + 0.7 * lit) * open;

  // haze between the eye and the rock
  let far = length(F.eye.xyz - w);
  shade = mix(shade, lin(vec3f(1.0, 0.76, 0.54)) * F.sky.x, 1.0 - exp(-far * F.sky.y));

  let show = F.tone.w;
  if (show == 1.0) {
    shade = vec3f(open);
  } else if (show == 2.0) {
    shade = nw * 0.5 + 0.5;
  } else if (show == 3.0) {
    shade = vec3f(lit);
  } else if (show == 4.0) {
    shade = vec3f(hard);
  } else if (show == 5.0 && loose) {
    shade = vec3f(0.0, 0.6, 1.0);
  }
  return vec4f(shade, 1.0);
}

// ---- sand

struct Grain {
  at: vec4f,  // place in the world; seconds left
  vel: vec4f, // speed; seconds it had at the start
};
@group(0) @binding(4) var<storage, read> grains: array<Grain>;

struct Mote {
  @builtin(position) at: vec4f,
  @location(0) uv: vec2f,
  @location(1) light: vec4f,
};

// each grain is a small square turned to the eye, pulled out a little along its flight
@vertex
fn sandVert(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Mote {
  const QUAD = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(-1.0, 1.0), vec2f(-1.0, 1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0));
  let g = grains[i];
  let c = QUAD[v];
  let dice = rand3(vec3i(i32(i), 7, 1));
  let age = 1.0 - g.at.w / max(g.vel.w, 0.01);
  var size = F.sand.x * (0.4 + 1.2 * dice.x * dice.x);
  if (g.at.w <= 0.0) {
    size = 0.0;
  }
  let w = g.at.xyz + (F.right.xyz * c.x + F.up.xyz * c.y) * size + g.vel.xyz * c.x * 0.003;
  var o: Mote;
  o.at = F.view * vec4f(w, 1.0);
  o.uv = c;
  // in the shadow of the rock a grain is lit by the sky alone
  let q = F.shade * vec4f(g.at.xyz, 1.0);
  let dim = vec2f(textureDimensions(shadeMap));
  let px = vec2i(clamp((q.xy * vec2f(0.5, -0.5) + 0.5) * dim, vec2f(0.0), dim - 1.0));
  let lit = step(q.z - 0.003, textureLoad(shadeMap, px, 0));
  // dust is brightest seen against the sun
  let toEye = normalize(F.eye.xyz - g.at.xyz);
  let against = pow(max(dot(-toEye, F.sun.xyz), 0.0), 3.0);
  let fade = smoothstep(0.0, 0.08, age) * (1.0 - smoothstep(0.5, 1.0, age));
  let col = lin(vec3f(1.0, 0.86, 0.66)) * (SUNSET * F.sun.w * lit * (0.35 + 2.5 * against) + lin(vec3f(0.7, 0.62, 0.7)) * F.sky.x * 0.6);
  o.light = vec4f(col * F.sand.y, fade * (0.5 + 0.5 * dice.y));
  return o;
}

@fragment
fn sandFrag(i: Mote) -> @location(0) vec4f {
  let r = dot(i.uv, i.uv);
  let a = i.light.w * pow(max(1.0 - r, 0.0), 1.5);
  return vec4f(i.light.rgb * a, a * 0.7);
}
`,Nn=`// One step of the wear. Rock goes from the surface inward: a cell loses rock as fast as it is soft, open to the air
// and sheltered. Behind the front that travels round the ring the wear is on; further back the rock comes back.

@group(0) @binding(1) var<storage, read> made: array<vec2f>;  // softness; distance to the first surface
@group(0) @binding(2) var<storage, read> was: array<f32>;
@group(0) @binding(3) var<storage, read_write> next: array<f32>;
// the coarse field is bound at 4, what holds the rock up at 7
@group(0) @binding(5) var<storage, read_write> born: array<vec4f>;  // where sand came off in this step
@group(0) @binding(6) var<storage, read_write> tally: array<atomic<u32>, 4>;

@compute @workgroup_size(4, 4, 4)
fn erode(@builtin(global_invocation_id) id: vec3u) {
  let n = cells();
  if (any(id >= n)) {
    return;
  }
  let c = vec3i(id);
  let i = id.x + n.x * (id.y + n.y * id.z);
  let m = made[i];
  let full = fill(m.y);
  if (full <= 0.0) {
    next[i] = 0.0;
    return;
  }
  var d = was[i];
  let p = place(vec3f(id));
  // how far behind the front this cell is, in laps; the front is a little ragged
  let ragged = P.more.w * (noise(p * 2.5 + 5.0) - 0.5);
  let age = fract((P.twist.z - atan2(p.z, p.x)) / TAU + ragged);
  if (age > P.heal.x) {
    next[i] = full;
    return;
  }
  // in the first lap the wear is on only where the front has already been, so it starts from a whole ring
  let passed = step(age, P.foam3.z);
  let wearing = passed * smoothstep(0.0, P.zone.x, age) * (1.0 - smoothstep(P.zone.y, P.zone.z, age));
  let healing = smoothstep(P.zone.w, P.zone.w + 0.03, age);
  if (d <= 0.0 && healing <= 0.0) {
    next[i] = d;
    return;
  }

  // the cells around: how much air touches this one, the fullest of them, and which way the rock lies
  var open = 0.0;
  var most = 0.0;
  var into = vec3f(0.0);
  for (var z = -1; z <= 1; z++) {
    for (var y = -1; y <= 1; y++) {
      for (var x = -1; x <= 1; x++) {
        let o = vec3i(x, y, z);
        let far = x * x + y * y + z * z;
        if (far == 0) {
          continue;
        }
        let v = was[cellAt(c + o)];
        let w = 1.0 / f32(far);
        open += w * (1.0 - v);
        most = max(most, v);
        into += w * v * vec3f(o);
      }
    }
  }
  open /= 14.6667;

  if (d > 0.0 && healing < 1.0) {
    let around = wideAt(vec3f(id)); // how much rock there is in the wider surroundings, 0 … 1
    let soft = pow(m.x, P.wear.y) + P.more.z;
    // tafoni: sheltered rock stays damp and weakens faster, so a pit deepens into a cave and its rim stays
    let shelter = 1.0 + P.wear.z * smoothstep(0.45, 0.8, around);
    // crumbs: rock with almost nothing around it, and threads one cell thin, go whatever they are made of
    let crumb = max(1.0 - smoothstep(0.02, 0.06, around), smoothstep(0.78, 0.9, open)) * (1.0 - healing);
    // faces turned into the wind wear faster
    var blown = 1.0;
    let len = length(into);
    if (len > 1e-4) {
      blown = max(1.0 + P.heal.w * dot(into / len, P.wind.xyz), 0.2);
    }
    // rock with no air near it wears only in the heart of a seed
    let air = max(open, P.heal.z * smoothstep(0.9, 1.0, m.x));
    // a piece that has come loose from the ring falls apart
    let loose = (1.0 - smoothstep(0.0, 0.01, heldAt(vec3f(id)))) * (1.0 - healing);
    let take = min(d, P.wear.x * (wearing * soft * shelter * blown + P.wear.w * crumb + P.foam2.z * loose) * air);
    d -= take;
    // a few of the cells that lost rock send out a grain of sand
    if (take > 0.008 && open > 0.1) {
      let dice = rand3(c + vec3i(i32(P.low.w) * 7, i32(P.low.w) * 13, 0));
      if (dice.x < take * P.foam2.w) {
        let slot = atomicAdd(&tally[1], 1u);
        if (slot < arrayLength(&born)) {
          born[slot] = vec4f(p + (dice - 0.5) * P.grid.w, take);
        }
      }
    }
  }
  // coming back, as the wear run backwards: the hardest rock first, then the cavities close towards their hearts.
  // Rock only comes back next to rock, so what was lost whole grows out again from what is left.
  if (healing > 0.0) {
    let on = (age - P.zone.w) / (P.heal.x - P.zone.w);
    let level = on * 1.3 - 0.15; // rock no softer than this is back
    let goal = full * (1.0 - smoothstep(level - 0.08, level + 0.08, m.x));
    if (goal > d) {
      d += min(goal - d, P.heal.y) * smoothstep(0.3, 0.6, most);
    }
  }
  next[i] = d;
}
`,Dn=`// Fields made from the rock after each step: the coarse one (how much rock is around) and the smoothed one that
// is meshed.

@group(0) @binding(1) var<storage, read> rock: array<f32>;
@group(0) @binding(2) var<storage, read_write> rough: array<f32>;

// every coarse cell: the mean of its 4×4×4 cells
@compute @workgroup_size(4, 4, 4)
fn gather(@builtin(global_invocation_id) id: vec3u) {
  let m = (cells() + 3u) / 4u;
  if (any(id >= m)) {
    return;
  }
  var sum = 0.0;
  for (var z = 0; z < 4; z++) {
    for (var y = 0; y < 4; y++) {
      for (var x = 0; x < 4; x++) {
        sum += rock[cellAt(vec3i(id) * 4 + vec3i(x, y, z))];
      }
    }
  }
  rough[id.x + m.x * (id.y + m.y * id.z)] = sum / 64.0;
}

@group(0) @binding(3) var<storage, read> coarse: array<f32>;
@group(0) @binding(4) var<storage, read_write> wider: array<f32>;

// the coarse field blurred over its neighbours
@compute @workgroup_size(4, 4, 4)
fn blur(@builtin(global_invocation_id) id: vec3u) {
  let m = vec3i((cells() + 3u) / 4u);
  let c = vec3i(id);
  if (any(c >= m)) {
    return;
  }
  var sum = 0.0;
  for (var z = -1; z <= 1; z++) {
    for (var y = -1; y <= 1; y++) {
      for (var x = -1; x <= 1; x++) {
        let k = clamp(c + vec3i(x, y, z), vec3i(0), m - 1);
        let w = f32((2 - abs(x)) * (2 - abs(y)) * (2 - abs(z)));
        sum += w * coarse[k.x + m.x * (k.y + m.y * k.z)];
      }
    }
  }
  wider[c.x + m.x * (c.y + m.y * c.z)] = sum / 64.0;
}

@group(0) @binding(5) var<storage, read> sharp: array<f32>;
@group(0) @binding(6) var<storage, read_write> smoothed: array<f32>;

// the field that is meshed: the rock blended with its neighbours, which rounds off the steps of single cells
@compute @workgroup_size(4, 4, 4)
fn soften(@builtin(global_invocation_id) id: vec3u) {
  let n = cells();
  if (any(id >= n)) {
    return;
  }
  let c = vec3i(id);
  let i = id.x + n.x * (id.y + n.y * id.z);
  let d = sharp[i];
  var sum = 0.0;
  for (var z = -1; z <= 1; z++) {
    for (var y = -1; y <= 1; y++) {
      for (var x = -1; x <= 1; x++) {
        let w = f32((2 - abs(x)) * (2 - abs(y)) * (2 - abs(z)));
        sum += w * sharp[cellAt(c + vec3i(x, y, z))];
      }
    }
  }
  smoothed[i] = mix(d, sum / 64.0, P.more.y);
}
`,dn=`// What changes with every frame: the camera, the sun, the turn of the rock, and the look values of the picture.

struct Frame {
  view: mat4x4f,  // world to screen
  shade: mat4x4f, // world to the sun's map
  model: mat4x4f, // the rock's space to the world
  eye: vec4f,     // the eye; time in seconds
  right: vec4f,   // the camera's right; tan of half the view times the aspect
  up: vec4f,      // the camera's up; tan of half the view
  ahead: vec4f,   // where the camera looks; size of a cell
  sun: vec4f,     // towards the sun; its strength
  sky: vec4f,     // sky strength, haze, rim, bounce
  size: vec4f,    // of the picture; grain; lines
  tone: vec4f,    // patina, ao strength, shadow softness, what to show
  wind: vec4f,    // where the wind blows to in the world; its speed
  sand: vec4f,    // size of a grain, brightness, swirl, how fast it falls
};
@group(0) @binding(1) var<uniform> F: Frame;
`,In=`// What holds the rock up, worked out on a grid of half the fineness. The part of the ring that is whole is the
// anchor; from it a number spreads through cells that have rock in them, losing a little with each cell. A piece
// that has come loose gets nothing from the anchor any more: its number runs down to nothing, and the wear takes it.

@group(0) @binding(1) var<storage, read> rock: array<f32>;       // the smoothed rock, as it is meshed
@group(0) @binding(2) var<storage, read_write> lumps: array<f32>; // the part of each 2×2×2 cells that is rock
@group(0) @binding(3) var<storage, read> held: array<f32>;
@group(0) @binding(4) var<storage, read_write> holds: array<f32>;

@compute @workgroup_size(4, 4, 4)
fn lump(@builtin(global_invocation_id) id: vec3u) {
  let m = (cells() + 1u) / 2u;
  if (any(id >= m)) {
    return;
  }
  var sum = 0.0;
  for (var k = 0; k < 8; k++) {
    // the smoothed field, so that what holds is just what is drawn: a film too thin to show holds nothing
    sum += step(0.5, rock[cellAt(vec3i(id) * 2 + vec3i(k & 1, (k >> 1) & 1, k >> 2))]);
  }
  lumps[id.x + m.x * (id.y + m.y * id.z)] = sum / 8.0;
}

// one round of the spreading: a cell takes the most of its six neighbours, less a little
@compute @workgroup_size(4, 4, 4)
fn hold(@builtin(global_invocation_id) id: vec3u) {
  let m = vec3i((cells() + 1u) / 2u);
  let c = vec3i(id);
  if (any(c >= m)) {
    return;
  }
  let i = c.x + m.x * (c.y + m.y * c.z);
  if (lumps[i] < 0.06) {
    holds[i] = 0.0;
    return;
  }
  var most = held[i];
  most = max(most, held[max(c.x - 1, 0) + m.x * (c.y + m.y * c.z)]);
  most = max(most, held[min(c.x + 1, m.x - 1) + m.x * (c.y + m.y * c.z)]);
  most = max(most, held[c.x + m.x * (max(c.y - 1, 0) + m.y * c.z)]);
  most = max(most, held[c.x + m.x * (min(c.y + 1, m.y - 1) + m.y * c.z)]);
  most = max(most, held[c.x + m.x * (c.y + m.y * max(c.z - 1, 0))]);
  most = max(most, held[c.x + m.x * (c.y + m.y * min(c.z + 1, m.z - 1))]);
  let p = place(vec3f(c) * 2.0 + 0.5);
  let age = fract((P.twist.z - atan2(p.z, p.x)) / TAU);
  holds[i] = max(most - 1.0 / 1024.0, step(P.heal.x + 0.5 * P.more.w, age));
}
`,Wn=`// The start: every cell of the grid gets how full it is (from the distance to the band) and the rock it is made of.

@group(0) @binding(1) var<storage, read_write> made: array<vec2f>; // softness; distance to the first surface
@group(0) @binding(2) var<storage, read_write> rock: array<f32>;   // how full, 0 air … 1 rock
@group(0) @binding(3) var<storage, read_write> twin: array<f32>;

@compute @workgroup_size(4, 4, 4)
fn init(@builtin(global_invocation_id) id: vec3u) {
  let n = cells();
  if (any(id >= n)) {
    return;
  }
  let i = id.x + n.x * (id.y + n.y * id.z);
  let p = place(vec3f(id));
  let sd = bandDist(p);
  var soft = 0.0;
  if (sd < 2.0 * P.grid.w) {
    soft = softness(p, sd);
  }
  made[i] = vec2f(soft, sd);
  rock[i] = fill(sd);
  twin[i] = fill(sd);
}
`,Ln=`// Marching cubes: every cube of eight neighbouring cells that the surface passes through writes its triangles
// into one long list. A shared counter hands each cube its place in the list.

struct Corner {
  at: vec4f,  // place in the rock's space; how open to the sky
  nor: vec4f, // which way the surface faces; depth below the first surface
};

@group(0) @binding(1) var<storage, read> field: array<f32>;  // the smoothed rock
@group(0) @binding(2) var<storage, read> made: array<vec2f>;
// the coarse field is bound at 3, what holds the rock up at 8
@group(0) @binding(4) var<storage, read> cases: array<i32>;  // for each of the 256 cubes, the edges its triangles use
@group(0) @binding(5) var<storage, read_write> list: array<Corner>;
@group(0) @binding(6) var<storage, read_write> tally: array<atomic<u32>, 4>;
@group(0) @binding(7) var<storage, read_write> draw: array<u32, 4>;

// corners of a cube and the pairs of them that make its twelve edges, in the usual order (Bourke)
const CORNER = array<vec3i, 8>(
  vec3i(0, 0, 0), vec3i(1, 0, 0), vec3i(1, 1, 0), vec3i(0, 1, 0),
  vec3i(0, 0, 1), vec3i(1, 0, 1), vec3i(1, 1, 1), vec3i(0, 1, 1));
const EDGE = array<vec2u, 12>(
  vec2u(0, 1), vec2u(1, 2), vec2u(2, 3), vec2u(3, 0), vec2u(4, 5), vec2u(5, 6),
  vec2u(6, 7), vec2u(7, 4), vec2u(0, 4), vec2u(1, 5), vec2u(2, 6), vec2u(3, 7));

fn fieldAt(c: vec3f) -> f32 {
  let i = vec3i(floor(c));
  let f = fract(c);
  let a = mix(field[cellAt(i)], field[cellAt(i + vec3i(1, 0, 0))], f.x);
  let b = mix(field[cellAt(i + vec3i(0, 1, 0))], field[cellAt(i + vec3i(1, 1, 0))], f.x);
  let e = mix(field[cellAt(i + vec3i(0, 0, 1))], field[cellAt(i + vec3i(1, 0, 1))], f.x);
  let g = mix(field[cellAt(i + vec3i(0, 1, 1))], field[cellAt(i + vec3i(1, 1, 1))], f.x);
  return mix(mix(a, b, f.y), mix(e, g, f.y), f.z);
}
// which way the rock gets fuller at a cell
fn slope(c: vec3i) -> vec3f {
  return vec3f(
    field[cellAt(c + vec3i(1, 0, 0))] - field[cellAt(c - vec3i(1, 0, 0))],
    field[cellAt(c + vec3i(0, 1, 0))] - field[cellAt(c - vec3i(0, 1, 0))],
    field[cellAt(c + vec3i(0, 0, 1))] - field[cellAt(c - vec3i(0, 0, 1))]);
}

@compute @workgroup_size(4, 4, 4)
fn march(@builtin(global_invocation_id) id: vec3u) {
  let n = cells();
  if (any(id >= n - 1u)) {
    return;
  }
  let c = vec3i(id);
  var v: array<f32, 8>;
  var kind = 0u;
  for (var k = 0u; k < 8u; k++) {
    v[k] = field[cellAt(c + CORNER[k])];
    if (v[k] < 0.5) {
      kind |= 1u << k;
    }
  }
  if (kind == 0u || kind == 255u) {
    return;
  }
  var count = 0u;
  while (count < 15u && cases[kind * 16u + count] >= 0) {
    count++;
  }
  let first = atomicAdd(&tally[0], count);
  if (first + count > arrayLength(&list)) {
    return;
  }
  var g: array<vec3f, 8>;
  var sd: array<f32, 8>;
  for (var k = 0u; k < 8u; k++) {
    g[k] = slope(c + CORNER[k]);
    sd[k] = made[cellAt(c + CORNER[k])].y;
  }
  for (var k = 0u; k < count; k++) {
    let e = EDGE[cases[kind * 16u + k]];
    let t = clamp((0.5 - v[e.x]) / (v[e.y] - v[e.x]), 0.0, 1.0);
    let at = vec3f(c) + mix(vec3f(CORNER[e.x]), vec3f(CORNER[e.y]), t);
    var nor = -mix(g[e.x], g[e.y], t);
    let len = length(nor);
    if (len > 1e-6) {
      nor /= len;
    } else {
      nor = vec3f(0.0, 1.0, 0.0);
    }
    // how open the place is: rock found a little way out along the normal, near and far, closes it
    let near = fieldAt(at + nor * 1.6) + fieldAt(at + nor * 3.2);
    let far = wideAt(at + nor * 5.0) + wideAt(at + nor * 10.0);
    let open = clamp(1.0 - 0.45 * near, 0.0, 1.0) * clamp(1.15 - 1.1 * far, 0.0, 1.0);
    // depth below the first surface; kept below −1 for a piece that has come loose from the ring
    var depth = max(-mix(sd[e.x], sd[e.y], t), 0.0);
    if (heldAt(at) <= 0.0) {
      depth = -1.0 - depth;
    }
    list[first + k] = Corner(vec4f(place(at), open), vec4f(nor, depth));
  }
}

// the count for the draw call, kept within the list
@compute @workgroup_size(1)
fn finish() {
  draw[0] = min(atomicLoad(&tally[0]), arrayLength(&list));
  draw[1] = 1u;
  draw[2] = 0u;
  draw[3] = 0u;
}
`,Vn=`// The sand that comes off the rock: each grain starts where a cell lost rock in this step, is taken by the wind
// and fades.

struct Grain {
  at: vec4f,  // place in the world; seconds left
  vel: vec4f, // speed; seconds it had at the start
};
@group(0) @binding(2) var<storage, read_write> grains: array<Grain>;
@group(0) @binding(3) var<storage, read> born: array<vec4f>; // places in the rock's space that lost rock; how much
@group(0) @binding(4) var<storage, read> tally: array<u32, 4>;

// a field that swirls: three unrelated noises, slowly drifting
fn swirl(p: vec3f, t: f32) -> vec3f {
  let q = p * 1.6 + vec3f(0.0, t * 0.25, t * 0.1);
  return vec3f(noise(q + 11.0), noise(q + 37.0), noise(q + 71.0)) - 0.5;
}

@compute @workgroup_size(64)
fn drift(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= arrayLength(&grains)) {
    return;
  }
  var g = grains[i];
  let dt = 1.0 / 60.0;
  let t = F.eye.w;
  if (g.at.w <= 0.0) {
    // a grain at rest takes a place from the list at random; the fuller the list, the more of them start
    let dice = rand3(vec3i(i32(i), i32(t * 60.0), 3));
    let slot = u32(dice.x * f32(arrayLength(&born)));
    if (slot >= min(tally[1], arrayLength(&born))) {
      return;
    }
    let start = (F.model * vec4f(born[slot].xyz, 1.0)).xyz;
    let life = mix(1.2, 5.0, dice.y * dice.y);
    g.at = vec4f(start, life);
    g.vel = vec4f((rand3(vec3i(i32(i), i32(t * 60.0), 9)) - 0.5) * 0.08, life);
  }
  let age = 1.0 - g.at.w / g.vel.w;
  // a grain hangs and falls for a moment, then the wind has it
  let taken = smoothstep(0.0, 0.35, age);
  let want = F.wind.xyz * F.wind.w * (0.25 + 0.75 * taken) + swirl(g.at.xyz, t) * F.sand.z;
  var v = g.vel.xyz;
  v += (want - v) * min(2.5 * dt, 1.0);
  v.y -= F.sand.w * (1.0 - 0.7 * taken) * dt;
  g.at = vec4f(g.at.xyz + v * dt, g.at.w - dt);
  g.vel = vec4f(v, g.vel.w);
  grains[i] = g;
}
`,Hn=`// The lit picture, put on the screen: brought into the range a screen has.

struct Shown {
  size: vec4f, // of the screen; exposure; frame
};
@group(0) @binding(0) var<uniform> S: Shown;
@group(0) @binding(1) var lit: texture_2d<f32>;
@group(0) @binding(2) var soft: sampler;

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

// ACES, as fitted by Narkowicz
fn curve(x: vec3f) -> vec3f {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), vec3f(0.0), vec3f(1.0));
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = at.xy / S.size.xy;
  var col = textureSampleLevel(lit, soft, uv, 0.0).rgb * S.size.z;
  let v = uv - 0.5;
  col *= 1.0 - 0.45 * dot(v, v);
  col = pow(curve(col), vec3f(1.0 / 2.2));
  let n = fract(sin(dot(at.xy + S.size.w * 0.37, vec2f(12.9898, 78.233))) * 43758.5453);
  return vec4f(col + (n - 0.5) / 255.0, 1.0);
}
`,Yn=`// The coarse field: one number for every 4×4×4 cells, blurred. It says how much rock there is around a place.

@group(0) @binding(WIDE) var<storage, read> wide: array<f32>;

fn wideCell(c: vec3i) -> f32 {
  let n = vec3i((cells() + 3u) / 4u);
  let k = clamp(c, vec3i(0), n - 1);
  return wide[k.x + n.x * (k.y + n.y * k.z)];
}
// read at a grid position, blended between the eight coarse cells around it
fn wideAt(c: vec3f) -> f32 {
  let q = (c - 1.5) / 4.0;
  let i = vec3i(floor(q));
  let f = fract(q);
  let a = mix(wideCell(i), wideCell(i + vec3i(1, 0, 0)), f.x);
  let b = mix(wideCell(i + vec3i(0, 1, 0)), wideCell(i + vec3i(1, 1, 0)), f.x);
  let e = mix(wideCell(i + vec3i(0, 0, 1)), wideCell(i + vec3i(1, 0, 1)), f.x);
  let g = mix(wideCell(i + vec3i(0, 1, 1)), wideCell(i + vec3i(1, 1, 1)), f.x);
  return mix(mix(a, b, f.y), mix(e, g, f.y), f.z);
}

@group(0) @binding(HELD) var<storage, read> held: array<f32>;

fn heldCell(c: vec3i) -> f32 {
  let n = vec3i((cells() + 1u) / 2u);
  let k = clamp(c, vec3i(0), n - 1);
  return held[k.x + n.x * (k.y + n.y * k.z)];
}
// whether the rock at a grid position still hangs on the ring: above zero if any of the cells round it does.
// These cells are 2×2×2 of the grid's.
fn heldAt(c: vec3f) -> f32 {
  let q = (c - 0.5) / 2.0;
  let i = vec3i(floor(q));
  let f = fract(q);
  let a = mix(heldCell(i), heldCell(i + vec3i(1, 0, 0)), f.x);
  let b = mix(heldCell(i + vec3i(0, 1, 0)), heldCell(i + vec3i(1, 1, 0)), f.x);
  let e = mix(heldCell(i + vec3i(0, 0, 1)), heldCell(i + vec3i(1, 0, 1)), f.x);
  let g = mix(heldCell(i + vec3i(0, 1, 1)), heldCell(i + vec3i(1, 1, 1)), f.x);
  return mix(mix(a, b, f.y), mix(e, g, f.y), f.z);
}
`,Pe=new URLSearchParams(location.search),l=Math.max(64,Math.round(+(Pe.get("n")??288)/4)*4),jn=+(Pe.get("corners")??45e5),$n=4096,ze=+(Pe.get("grains")??3e5),Qn=24,hn=2048,E=1/60,e={radius:1,width:.74,thick:.3,round:.035,twistAt:90,bunch:.3,seed:1,layers:26,tilt:.1,warp:.09,warpScale:1.5,cell:.26,squash:1.5,grow:.85,wall:.14,bent:.25,fine:.4,fineSize:.42,small:.5,big:.95,join:.85,window:.6,shelf:0,layerSoft:.15,rind:.03,massive:.6,blotch:1.3,crust:.06,rate:.5,power:1.6,shelter:1.5,crumbs:.3,inside:0,windPull:.4,loose:1,sandy:2,slow:.0015,lap:24,front:200,spin:1,rise:.05,fadeFrom:.5,fadeTo:.6,healFrom:.7,healTo:.94,healRate:.2,ragged:.05,play:!0,edge:2,smooth:1,lean:42,sunTurn:75,sunHeight:17,sun:5.5,sky:.55,rim:1.2,bounce:.5,haze:.012,ao:1,patina:.6,wind:.9,swirl:.7,fall:.5,grainSize:.0018,sandGlow:1,grain:.2,lines:.45,shadowSoft:1.2,exposure:.85,res:1,turn:0,show:0},Xn={radius:[.6,1],width:[.3,.92],thick:[.1,.34],round:[0,.1],twistAt:[0,180],bunch:[0,.5],seed:[1,99,1],layers:[3,40],tilt:[0,.5],warp:[0,.3],warpScale:[.3,5],cell:[.06,.5],squash:[.5,3],grow:[0,1],wall:[.01,.2],bent:[0,1.5],fine:[0,1],fineSize:[.2,.8],small:[.1,1],big:[.1,1.2],join:[.3,1],window:[.1,1],shelf:[0,1],layerSoft:[0,1],rind:[.005,.15],massive:[0,1],blotch:[.3,5],crust:[0,.15],rate:[0,1],power:[.5,4],shelter:[0,5],crumbs:[0,2],inside:[0,1],windPull:[0,1],loose:[0,3],sandy:[0,3],slow:[0,.05],lap:[6,60],front:[0,360],spin:[0,1],rise:[.005,.2],fadeFrom:[.1,.9],fadeTo:[.1,.9],healFrom:[.3,.95],healTo:[.5,.99],healRate:[.02,1],ragged:[0,.2],edge:[1,4],smooth:[0,1],lean:[-60,60],sunTurn:[-180,180],sunHeight:[2,85],sun:[0,12],sky:[0,2],rim:[0,4],bounce:[0,2],haze:[0,.1],ao:[0,1],patina:[0,1],wind:[0,3],swirl:[0,3],fall:[0,3],grainSize:[.001,.03],sandGlow:[0,4],grain:[0,1],lines:[0,1],shadowSoft:[.3,4],exposure:[.2,3],res:[.25,1],turn:[-1,1],show:[0,5,1]},Kn=["radius","width","thick","round","twistAt","bunch","seed","layers","tilt","warp","warpScale","cell","squash","grow","wall","bent","fine","fineSize","small","big","join","window","shelf","layerSoft","rind","massive","blotch","crust","edge"],Jn=async({wrap:Be,canvas:C})=>{const G=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!G)throw new Error("WebGPU is not available");const ae=Math.hypot(e.width/2,e.thick/2),P=2*(e.radius+ae)/(l-6),p=Math.ceil((2*ae/P+6)/4)*4,A=l*p*l,q=[l/4,p/4,l/4],re=[-l*P/2,-p*P/2,-l*P/2],oe=G.features.has("timestamp-query"),Ce=Math.min(G.limits.maxStorageBufferBindingSize,G.limits.maxBufferSize),$=Math.floor(Math.min(jn,Ce/32)/3)*3;if(A*8>Ce)throw new Error(`a grid of ${l} is too big for this device`);const t=await G.requestDevice({requiredFeatures:oe?["timestamp-query"]:[],requiredLimits:{maxStorageBufferBindingSize:Math.max($*32,A*8),maxBufferSize:Math.max($*32,A*8)}}),Ae=C.getContext("webgpu"),Se=navigator.gpu.getPreferredCanvasFormat();Ae.configure({device:t,format:Se,alphaMode:"opaque"});const m=GPUBufferUsage.STORAGE,d=new Float32Array(60),v=t.createBuffer({size:d.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),h=new Float32Array(88),S=t.createBuffer({size:h.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),se=new Float32Array(4),Fe=t.createBuffer({size:se.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),ie=t.createBuffer({size:A*8,usage:m}),F=[0,1].map(()=>t.createBuffer({size:A*4,usage:m})),le=t.createBuffer({size:A*4,usage:m}),Me=q[0]*q[1]*q[2],Te=t.createBuffer({size:Me*4,usage:m}),ce=t.createBuffer({size:Me*4,usage:m}),_e=t.createBuffer({size:256*16*4,usage:m|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(_e,0,qn);const Q=t.createBuffer({size:$*32,usage:m|GPUBufferUsage.VERTEX}),M=t.createBuffer({size:16,usage:m|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),X=t.createBuffer({size:16,usage:m|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC}),O=[l/2,p/2,l/2],fe=O[0]*O[1]*O[2],Re=t.createBuffer({size:fe*4,usage:m}),N=[0,1].map(()=>t.createBuffer({size:fe*4,usage:m|GPUBufferUsage.COPY_DST})),Ue=t.createBuffer({size:ze*32,usage:m}),Ee=t.createBuffer({size:$n*16,usage:m}),T=t.createBuffer({size:80,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),D=oe?t.createQuerySet({type:"timestamp",count:8}):null,Ge=t.createBuffer({size:64,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),I=(n,r=!0,i=!0)=>D?{timestampWrites:{querySet:D,beginningOfPassWriteIndex:r?n*2:void 0,endOfPassWriteIndex:i?n*2+1:void 0}}:{},qe=(n,r)=>Yn.replace("@binding(WIDE)",`@binding(${n})`).replace("@binding(HELD)",`@binding(${r})`),un={init:B+Wn,erode:B+qe(4,7)+Nn,field:B+Dn,hold:B+In,march:B+qe(3,8)+Ln,draw:B+dn+On,sand:B+dn+Vn,show:Hn},g={};for(const[n,r]of Object.entries(un)){const i=t.createShaderModule({code:r,label:n});g[n]=i;const o=await i.getCompilationInfo();for(const c of o.messages)console[c.type==="error"?"error":"warn"](`${n}:${c.lineNum}:${c.linePos} ${c.message}
${r.split(`
`)[c.lineNum-1]}`)}const w=(n,r)=>t.createComputePipeline({layout:"auto",compute:{module:g[n],entryPoint:r}}),u=(n,r)=>t.createBindGroup({layout:n.getBindGroupLayout(0),entries:r.map(([i,o])=>({binding:i,resource:o instanceof GPUBuffer?{buffer:o}:o}))}),Oe=w("init","init"),Ne=w("erode","erode"),De=w("field","gather"),Ie=w("field","blur"),de=w("field","soften"),We=w("march","march"),Le=w("march","finish"),Ve=w("hold","lump"),He=w("hold","hold"),Ye=w("sand","drift"),mn=u(Oe,[[0,v],[1,ie],[2,F[0]],[3,F[1]]]),pn=[0,1].map(n=>u(Ne,[[0,v],[1,ie],[2,F[n]],[3,F[1-n]],[4,ce],[5,Ee],[6,M],[7,N[0]]])),gn=[0,1].map(n=>u(De,[[0,v],[1,F[n]],[2,Te]])),vn=u(Ie,[[0,v],[3,Te],[4,ce]]),je=[0,1].map(n=>u(de,[[0,v],[5,F[n]],[6,le]])),wn=u(We,[[0,v],[1,le],[2,ie],[3,ce],[4,_e],[5,Q],[6,M],[8,N[0]]]),yn=[0,1].map(n=>u(He,[[0,v],[2,Re],[3,N[n]],[4,N[1-n]]])),xn=u(Ve,[[0,v],[1,le],[2,Re]]),bn=u(Ye,[[1,S],[2,Ue],[3,Ee],[4,M]]),kn=u(Le,[[5,Q],[6,M],[7,X]]),$e={arrayStride:32,attributes:[{shaderLocation:0,offset:0,format:"float32x4"},{shaderLocation:1,offset:16,format:"float32x4"}]},W=4,Qe=t.createRenderPipeline({layout:"auto",vertex:{module:g.draw,entryPoint:"skyVert"},fragment:{module:g.draw,entryPoint:"skyFrag",targets:[{format:"rgba16float"}]},depthStencil:{format:"depth24plus",depthWriteEnabled:!1,depthCompare:"always"},multisample:{count:W}}),Xe=t.createRenderPipeline({layout:"auto",vertex:{module:g.draw,entryPoint:"rockVert",buffers:[$e]},fragment:{module:g.draw,entryPoint:"rockFrag",targets:[{format:"rgba16float"}]},primitive:{cullMode:"none"},depthStencil:{format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"},multisample:{count:W}}),Ke=t.createRenderPipeline({layout:"auto",vertex:{module:g.draw,entryPoint:"shadeVert",buffers:[$e]},primitive:{cullMode:"none"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less",depthBias:2,depthBiasSlopeScale:2}}),Je=t.createRenderPipeline({layout:"auto",vertex:{module:g.draw,entryPoint:"sandVert"},fragment:{module:g.draw,entryPoint:"sandFrag",targets:[{format:"rgba16float",blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}}}]},depthStencil:{format:"depth24plus",depthWriteEnabled:!1,depthCompare:"less"},multisample:{count:W}}),Ze=t.createRenderPipeline({layout:"auto",vertex:{module:g.show,entryPoint:"vert"},fragment:{module:g.show,entryPoint:"frag",targets:[{format:Se}]}}),he=t.createTexture({size:[hn,hn],format:"depth32float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),zn=u(Qe,[[1,S]]),Pn=u(Ke,[[1,S]]),Bn=u(Je,[[1,S],[2,he],[4,Ue]]),Cn=u(Xe,[[0,v],[1,S],[2,he],[3,t.createSampler({compare:"less",magFilter:"linear",minFilter:"linear"})]]),An=t.createSampler({magFilter:"linear",minFilter:"linear"});let ue=null,x=null,me=null,en=null;const Sn=()=>{const n=Math.max(1,Math.round(C.width*e.res)),r=Math.max(1,Math.round(C.height*e.res));x&&x.width===n&&x.height===r||(ue?.destroy(),x?.destroy(),me?.destroy(),ue=t.createTexture({size:[n,r],format:"rgba16float",sampleCount:W,usage:GPUTextureUsage.RENDER_ATTACHMENT}),x=t.createTexture({size:[n,r],format:"rgba16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),me=t.createTexture({size:[n,r],format:"depth24plus",sampleCount:W,usage:GPUTextureUsage.RENDER_ATTACHMENT}),en=u(Ze,[[0,Fe],[1,x.createView()],[2,An]]))},f=new Rn(30,1,.1,100);f.coordinateSystem=fn,f.position.set(.2,-.45,4.5);const k=new Un(f,C);k.target.set(0,.12,0),k.enableDamping=!0,k.update();const s={frame:0,step:0,goto:-1,cells:[l,p,l],size:P,corners:0,room:$,sand:0,ms:{step:0,mesh:0,shadow:0,picture:0,frame:0},timing:oe},pe=new j,ge=new j,z=new ke,Fn=n=>e.front*Math.PI/180+n*E*2*Math.PI/e.lap,ve=n=>{const r=Fn(n);pe.makeRotationX(e.lean*Math.PI/180).multiply(ge.makeRotationY(e.spin*(r-e.front*Math.PI/180))),ge.copy(pe).invert(),z.set(1,.25,-.2).normalize().transformDirection(ge),d.set([l,p,l,P],0),d.set([re[0],re[1],re[2],n],4),d.set([e.radius,e.width/2,e.thick/2,e.round],8),d.set([e.twistAt*Math.PI/180,e.bunch,r,e.seed],12),d.set([e.layers,e.tilt,e.warp,e.warpScale],16),d.set([e.cell,e.squash,e.grow,e.wall],20),d.set([e.layerSoft,e.massive,e.blotch,e.crust],24),d.set([e.rate,e.power,e.shelter,e.crumbs],28),d.set([e.rise,e.fadeFrom,e.fadeTo,e.healFrom],32),d.set([e.healTo,e.healRate,e.inside,e.windPull],36),d.set([z.x,z.y,z.z,e.rind],40),d.set([e.edge,e.smooth,e.slow,e.ragged],44),d.set([e.small,e.join,e.shelf,e.big],48),d.set([e.bent,e.window,e.loose,e.sandy],52),d.set([e.fineSize,e.fine,n*E/e.lap,0],56),t.queue.writeBuffer(v,0,d)},b=n=>n.map(r=>Math.ceil(r/4)),nn=(n,r,i=!1)=>{const o=n.beginComputePass(i?I(0,!1,!0):{});o.setPipeline(De),o.setBindGroup(0,gn[r]),o.dispatchWorkgroups(...b(q)),o.setPipeline(Ie),o.setBindGroup(0,vn),o.dispatchWorkgroups(...b(q)),o.setPipeline(de),o.setBindGroup(0,je[r]),o.dispatchWorkgroups(...b([l,p,l])),o.setPipeline(Ve),o.setBindGroup(0,xn),o.dispatchWorkgroups(...b(O)),o.setPipeline(He);for(let c=0;c<Qn;c++)o.setBindGroup(0,yn[c%2]),o.dispatchWorkgroups(...b(O));o.end()};let _=0;const L=()=>{ve(0);const n=new Float32Array(fe).fill(1);for(const o of N)t.queue.writeBuffer(o,0,n);const r=t.createCommandEncoder(),i=r.beginComputePass();i.setPipeline(Oe),i.setBindGroup(0,mn),i.dispatchWorkgroups(...b([l,p,l])),i.end(),nn(r,0),t.queue.submit([r.finish()]),_=0,s.step=0},Mn=n=>{s.step++,ve(s.step);const r=t.createCommandEncoder(),i=r.beginComputePass(n?I(0,!0,!1):{});i.setPipeline(Ne),i.setBindGroup(0,pn[_]),i.dispatchWorkgroups(...b([l,p,l])),i.end(),_=1-_,nn(r,_,n),t.queue.submit([r.finish()])};L();const we=n=>{(!n||Kn.includes(n))&&L()},V=new En({title:"voxel erosion"});V.close();for(const n of Object.keys(e)){const r=Xn[n],i=e;r?V.add(i,n,r[0],r[1],r[2]).onChange(()=>we(n)):V.add(i,n).onChange(()=>we(n))}V.add({again:()=>L()},"again");const K=new Gn;K.dom.id="stats",document.body.appendChild(K.dom),Object.assign(window,{__voxel:{look:e,state:s,refresh:we,make:L,camera:f,controls:k,device:t}});const Tn=new ke,ye=new j,tn=new j,R=new ke,an=new j;let J=!1,xe=0,H=0;Be.render=({deltaTime:n})=>{if(e.turn!==0){const a=e.turn*n/1e3,Y=f.position.clone().sub(k.target);Y.applyAxisAngle(f.up,a),f.position.copy(k.target).add(Y)}k.update(),Sn();const r=x.width,i=x.height;f.aspect=r/i,f.fov=Math.atan(Math.tan(Math.PI/12)*Math.max(1,1.6/f.aspect))*360/Math.PI,f.updateProjectionMatrix(),f.updateMatrixWorld();let o=0;if(e.play){for(H+=n;H>=E*1e3-.01&&o<3;)H-=E*1e3,o++;H=Math.min(H,E*1e3)}s.goto>=0&&(s.goto<s.step&&L(),o=Math.min(s.goto-s.step,30)),t.queue.writeBuffer(M,0,new Uint32Array(4));for(let a=0;a<o;a++)Mn(a===o-1);ve(s.step);const c=f.matrixWorld.elements,rn=Math.tan(f.fov*Math.PI/360),on=e.sunTurn*Math.PI/180,be=e.sunHeight*Math.PI/180;R.set(Math.sin(on)*Math.cos(be),Math.sin(be),Math.cos(on)*Math.cos(be));const Z=e.radius+ae+.1;ye.identity().lookAt(R.clone().multiplyScalar(4),Tn.set(0,0,0),f.up),ye.setPosition(R.clone().multiplyScalar(4)).invert(),tn.makeOrthographic(-Z,Z,Z,-Z,.5,8,fn).multiply(ye),an.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),h.set(an.elements,0),h.set(tn.elements,16),h.set(pe.elements,32),h.set([c[12],c[13],c[14],s.step*E],48),h.set([c[0],c[1],c[2],rn*f.aspect],52),h.set([c[4],c[5],c[6],rn],56),h.set([-c[8],-c[9],-c[10],P],60),h.set([R.x,R.y,R.z,e.sun],64),h.set([e.sky,e.haze,e.rim,e.bounce],68),h.set([r,i,e.grain,e.lines],72),h.set([e.patina,e.ao,e.shadowSoft,e.show],76),z.set(1,.25,-.2).normalize(),h.set([z.x,z.y,z.z,e.wind],80),h.set([e.grainSize,e.sandGlow,e.swirl,e.fall],84),t.queue.writeBuffer(S,0,h),se.set([C.width,C.height,e.exposure,s.frame]),t.queue.writeBuffer(Fe,0,se);const y=t.createCommandEncoder();if(o>0){const a=y.beginComputePass();a.setPipeline(Ye),a.setBindGroup(0,bn),a.dispatchWorkgroups(Math.ceil(ze/64)),a.end()}{const a=y.beginComputePass(I(1));o===0&&(a.setPipeline(de),a.setBindGroup(0,je[_]),a.dispatchWorkgroups(...b([l,p,l]))),a.setPipeline(We),a.setBindGroup(0,wn),a.dispatchWorkgroups(...b([l,p,l])),a.setPipeline(Le),a.setBindGroup(0,kn),a.dispatchWorkgroups(1),a.end()}{const a=y.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:he,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"},...I(2)});a.setPipeline(Ke),a.setBindGroup(0,Pn),a.setVertexBuffer(0,Q),a.drawIndirect(X,0),a.end()}{const a=y.beginRenderPass({colorAttachments:[{view:ue.createView(),resolveTarget:x.createView(),loadOp:"clear",storeOp:"discard"}],depthStencilAttachment:{view:me.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"discard"},...I(3)});a.setPipeline(Qe),a.setBindGroup(0,zn),a.draw(3),a.setPipeline(Xe),a.setBindGroup(0,Cn),a.setVertexBuffer(0,Q),a.drawIndirect(X,0),a.setPipeline(Je),a.setBindGroup(0,Bn),a.draw(6,ze),a.end()}{const a=y.beginRenderPass({colorAttachments:[{view:Ae.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store"}]});a.setPipeline(Ze),a.setBindGroup(0,en),a.draw(3),a.end()}if(J||(y.copyBufferToBuffer(X,0,T,0,4),y.copyBufferToBuffer(M,4,T,4,4),D&&(y.resolveQuerySet(D,0,8,Ge,0),y.copyBufferToBuffer(Ge,0,T,16,64))),t.queue.submit([y.finish()]),!J){J=!0;const a=o>0;T.mapAsync(GPUMapMode.READ).then(()=>{const Y=T.getMappedRange(),ln=new Uint32Array(Y,0,2);if(s.corners=ln[0],s.sand=ln[1],D){const cn=new BigInt64Array(Y,16,8),ee=U=>Number(cn[U*2+1]-cn[U*2])/1e6,ne=(U,te)=>te>0&&te<1e3?U?U*.9+te*.1:te:U;a&&(s.ms.step=ne(s.ms.step,ee(0))),s.ms.mesh=ne(s.ms.mesh,ee(1)),s.ms.shadow=ne(s.ms.shadow,ee(2)),s.ms.picture=ne(s.ms.picture,ee(3))}T.unmap(),J=!1})}const sn=performance.now();xe&&(s.ms.frame=s.ms.frame*.9+(sn-xe)*.1),xe=sn,K.update(),s.frame++},Be.unload=()=>{V.destroy(),K.dom.remove(),k.dispose(),t.destroy()}},Zn={mode:"webgpu",pixelRatio:Math.min(window.devicePixelRatio,2),animate:!0,duration:e.lap*1e3,exportFps:60,framesFormat:["webm"]};_n(Jn,Zn);
