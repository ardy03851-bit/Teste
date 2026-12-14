import{s as Pe,g as Se,S as Te,a as ue,C as Oe}from"./trace-DcUx426Y.js";const ve={seed:7,size:9,round:1.6,rough:.9,stairs:.5,fans:.3,pleats:.25,cubes:.12,arches:.2,pairs:.6},F=4,ce={stair:1,fan:2,cube:3},de={xyz:0,xzy:1,yxz:2,yzx:3,zxy:4,zyx:5},Q="xyz",Ee=o=>()=>{o=o+1831565813|0;let n=Math.imul(o^o>>>15,1|o);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};function pe(o={}){const n={...ve,...o},i=Ee(n.seed),r=Math.ceil(n.size)+4,x=r*2,p=e=>((e[2]+r)*x+e[1]+r)*x+e[0]+r,Z=e=>e.every(t=>t>=-r&&t<r),b=new Uint8Array(x*x*x),D=e=>(Math.abs(e[0]+.5)**n.round+Math.abs(e[1]+.5)**n.round+Math.abs(e[2]+.5)**n.round)**(1/n.round),T=(e,t)=>e[t]>=0?1:-1,L=(e,t,c)=>e.map((l,g)=>g===t?l+c:l),C=e=>Z(e)&&b[p(e)]===1,q=[];for(let e=-r;e<r;e++)for(let t=-r;t<r;t++)for(let c=-r;c<r;c++)q.push([c,t,e]);for(const e of q)D(e)<n.size&&(b[p(e)]=1);const H=q.filter(e=>Math.abs(D(e)-n.size)<2.5);let j=0;for(const e of H)if(C(e))for(let t=0;t<3;t++)C(L(e,t,T(e,t)))||j++;for(let e=Math.round(n.rough*j/3)*4;e>0;e--){const t=H[Math.floor(i()*H.length)],c=b[p(t)];i()<.5?!c&&D(t)<n.size+1.6&&[0,1,2].every(l=>t[l]===0||t[l]===-1||C(L(t,l,-T(t,l))))&&(b[p(t)]=1):c&&D(t)>n.size-1.6&&[0,1,2].every(l=>!C(L(t,l,T(t,l))))&&(b[p(t)]=0)}const te=Array.from({length:5},()=>[Math.round(i()*4-2),Math.round(i()*4-2),Math.round(i()*4-2),i()*Math.PI*2]),he=e=>te.reduce((t,[c,l,g,f])=>t+Math.cos((c*e[0]+l*e[1]+g*e[2])/8*Math.PI*2+f),0)/5,O=new Uint32Array(x*x*x*F),y={cube:0,stair:0,fan:0,small:0,arch:0,pair:0},M=(e,t,c,l)=>O[p(e)*F]=t<<1|(c|de[l]<<3)<<4;for(const e of q){if(b[p(e)]){O[p(e)*F]=1,y.cube++;continue}const t=[0,1,2].filter(f=>C(L(e,f,-T(e,f)))),c=[0,1,2].reduce((f,w)=>f|(T(e,w)<0?1<<w:0),0),[l,g]=[i(),i(),i()];if(t.length===2){if(he(e)<.3-n.stairs)continue;const[f,w]=t,k=Math.abs(e[f]+.5)>Math.abs(e[w]+.5)?f:w,K=g<.75?k:f+w-k,W=f+w-K;M(e,ce.stair,c,Q[W]+Q[K]+Q[3-W-K]),y.stair++}else if(t.length===3){const f=Object.keys(de);l<n.fans?(M(e,ce.fan,c,f[Math.floor(g*6)]),y.fan++):l<n.fans+n.pleats?(M(e,ce.stair,c,f[Math.floor(g*6)]),y.stair++):l<n.fans+n.pleats+n.cubes&&(M(e,ce.cube,c,"xyz"),y.small++)}}const P=e=>Math.round(Math.min(1,Math.max(0,e))*31);for(const e of q){if(!b[p(e)])continue;const t=[0,1,2].filter(m=>{const B=L(e,m,T(e,m));return Z(B)&&!b[p(B)]&&O[p(B)*F]===0}),c=[i(),i(),i()],[l,g,f,w,k,K,W]=[i(),i(),i(),i(),i(),i(),i()];let d=t.filter(m=>c[m]<n.arches);if(!d.length)continue;d.length===1&&t.length>1&&l<n.pairs&&(d=[d[0],t.find(m=>m!==d[0])]),d=d.slice(0,l<n.pairs?2:1);const I=.42+k*.3,ae=f<.2?0:(1-I)*(.35+K*.3),E=P(.13+w*.08)<<11|P(ae)<<16|P(ae+I)<<21|P(.3+W*.45)<<26;d.forEach((m,B)=>{const se=[0,1,2].filter(s=>s!==m),N=d.length===2?3-d[0]-d[1]:se[g<.5?0:1],oe=3-m-N,Y=(T(e,m)>0?1<<m:0)|(g*2-Math.floor(g*2)<.3?1<<N:0)|de[Q[oe]+Q[N]+Q[m]]<<3,R=d.length===2?d[1-B]+1:0;O[p(e)*F+1+m]=(1|Y<<1|R<<7|E|(R?2147483648:0))>>>0,y.arch++}),d.length===2&&y.pair++}return{G:x,half:r,data:O,count:y}}const Re=`// Shared by the planet's passes (gather.wgsl, paint.wgsl): the ball's cells, the shapes in them, a ray through
// them, one sample of the light on a point of the ball, and where that point keeps its light.
//
// The ball turns round the line toward the sun, so the sun meets every point of it the same way all the time,
// and so does the sky: the light on a point never changes. So it is gathered once, on the ball itself, and
// kept. Each flat face is cut into small squares (texels) of 1/texel of a cube in its own plane; a face that is
// not flat to an axis (the risers of a fan, the vault of an arch) is cut into small cubes of space. Each texel is
// a slot in one big table, found by hashing what it is (which way it faces, how deep, where in its plane).
// gather.wgsl adds samples of light into the table; paint.wgsl reads it. Once a texel has enough, it stops
// taking more, and the picture is done for good.
struct Params {
  size: vec2f, // the painted picture, pixels
  scale: f32, // pixels to a cube
  frame: f32,
  steps: f32, // steps in a flight
  turns: f32, // steps in a fan
  small: f32, // side of the small cube
  texel: f32, // texels across a cube
  right: vec4f, // the eye's axes: across the screen; w: half the grid, in cells
  up: vec4f, // up it; w: cells along the grid
  fore: vec4f, // and the way its rays go
  sun: vec4f, // toward the sun; w: how wide it is (radians)
  sunTone: vec4f,
  skyHigh: vec4f,
  skyLow: vec4f,
  clay: vec4f,
  skyUp: vec4f,
  more: vec4f, // slots in the table (a power of two), samples a texel keeps at most, rays a pixel, exposure
  grid: vec4f, // the points sampled a frame, across and down
  glow: vec4f, // a lit room's light; w: how many of the rooms are lit
  metal: vec4f, // the colour of gold
  mix: vec4f, // how many of the lines of cubes are gold, how many of the small cubes, and a number for which
}
@group(0) @binding(0) var<uniform> U: Params;
@group(0) @binding(1) var<storage, read> cells: array<u32>;

const WORDS = 4;
const PI = 3.14159265;

var<private> seed: u32;
fn rnd() -> f32 {
  seed = seed * 747796405u + 2891336453u;
  let w = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
  return f32((w >> 22u) ^ w) / 4294967296.0;
}

//#shapes

struct Hit {
  t: f32,
  n: vec3f,
  met: bool,
  what: u32, // 0: clay. 8: lit (it gives light). 9: gold
}

// the same number for the same thing, and a different one for every other: what each line of cubes, room or
// small cube is
fn chance(a: u32, b: u32) -> f32 {
  var h = (a * 747796405u) ^ ((b + 0x9e3779b9u) * 2654435761u) ^ u32(U.mix.z);
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  return f32(h) / 4294967296.0;
}
// On the flat pile a column, cubes and all, is gold or clay. A ball has no one up: here it is a line of cubes
// going out from the middle along the axis it is farthest along (which is up, for whoever stands there), and what
// stands in the cells of it
fn goldOf(cell: vec3i) -> u32 {
  let m = abs(vec3f(cell) + 0.5);
  let a = select(select(2, 1, m.y >= m.z), 0, m.x >= m.y && m.x >= m.z);
  let rest = select(select(cell.xy, cell.zx, a == 1), cell.yz, a == 0) + vec2i(128);
  // (and which side of the middle it is on: the two halves of a line are two lines)
  let key = u32(a) + 3u * (u32(rest.x) + 256u * (u32(rest.y) + 256u * u32(select(0, 1, cell[a] >= 0))));
  return select(0u, 9u, chance(key, 1u) < U.mix.x);
}

fn trace(o: vec3f, r: vec3f) -> Hit {
  var out: Hit;
  out.met = false;
  let dir = vec3f(select(r.x, 1e-6, abs(r.x) < 1e-6), select(r.y, 1e-6, abs(r.y) < 1e-6), select(r.z, 1e-6, abs(r.z) < 1e-6));
  let inv = 1.0 / dir;
  // into the grid, if the ray starts outside it
  let h = U.right.w;
  let ta = (vec3f(-h) - o) * inv;
  let tb = (vec3f(h) - o) * inv;
  let lo = min(ta, tb);
  let hi = max(ta, tb);
  let into = max(lo.x, max(lo.y, lo.z));
  let outOf = min(hi.x, min(hi.y, hi.z));
  if (outOf <= max(into, 0.0)) { return out; }
  var enter = 0.0;
  var axis = -1;
  if (into > 0.0) {
    enter = into;
    axis = select(select(2, 1, lo.y >= lo.z), 0, lo.x >= lo.y && lo.x >= lo.z);
  }
  let way = vec3i(sign(dir));
  let edge = i32(h);
  var cell = clamp(vec3i(floor(o + dir * (enter + 1e-4))), vec3i(-edge), vec3i(edge - 1));
  var next = (vec3f(cell) + max(sign(dir), vec3f(0.0)) - o) * inv;
  let g = i32(U.up.w);
  for (var n = 0; n < 160; n++) {
    if (any(cell < vec3i(-edge)) || any(cell >= vec3i(edge))) { return out; }
    let at = cell + vec3i(edge);
    let c = ((at.z * g + at.y) * g + at.x) * WORDS;
    let what = cells[c];
    let leave = min(next.x, min(next.y, next.z));
    let corner0 = vec3f(cell);
    if ((what & 1u) != 0u) {
      // a full cube. Which arch, if any, is cut into the face the ray comes in by
      // (one for each of its three outward faces: a ray that starts in here is in one of their rooms)
      var word = 0u;
      var other = 0u;
      var inside = false;
      let p0 = o + dir * enter - corner0;
      let outward = sign(vec3f(cell) + 0.5);
      for (var f = 0; f < 3 && !inside; f++) {
        let w = cells[c + 1 + f];
        if ((w & 1u) == 0u) { continue; }
        if (axis < 0) {
          inside = room(p0, w) > 0.0;
        } else if (axis == f && dir[f] * outward[f] < 0.0) {
          let q = laid(p0, (w >> 1u) & 63u);
          inside = outline(q.x, q.y, w) < 0.0;
        }
        if (inside) {
          word = w;
          // its twin in another face of the cube, if it has one
          let twin = (w >> 7u) & 3u;
          if (twin != 0u) { other = cells[c + i32(twin)]; }
        }
      }
      if (!inside) {
        out.met = true;
        out.t = enter;
        out.n = -dir;
        if (axis >= 0) {
          out.n = vec3f(0.0);
          out.n[axis] = -sign(dir[axis]);
        }
        out.what = goldOf(cell);
        return out;
      }
      var t = enter + 0.0005;
      for (var m = 0; m < 40 && t < leave; m++) {
        let p = o + dir * t - corner0;
        let d = rooms(p, word, other);
        if (d < 0.0008) {
          let e = vec2f(0.0015, -0.0015);
          out.met = true;
          out.t = t;
          out.n = normalize(e.xyy * rooms(p + e.xyy, word, other) + e.yyx * rooms(p + e.yyx, word, other) + e.yxy * rooms(p + e.yxy, word, other) + e.xxx * rooms(p + e.xxx, word, other));
          // (a lit room has its light on its back wall, the one that faces out of its mouth: the rest of it is lit by
          // that, as a room is by a lamp)
          let outward = -unlaidWay(vec3f(0.0, 0.0, 1.0), (word >> 1u) & 63u);
          let lit = chance(u32(c), word) < U.glow.w;
          out.what = select(select(goldOf(cell), 0u, lit), 8u, lit && dot(out.n, outward) > 0.8);
          return out;
        }
        t += d;
      }
    } else {
      let kind = (what >> 1u) & 7u;
      if (kind != 0u) {
        let code = (what >> 4u) & 63u;
        let a = laid(o - corner0, code);
        let b = laidWay(dir, code);
        let p = a + b * enter;
        var holds = false;
        var got = Got(-1.0, vec3f(0.0));
        if (kind == 1u) {
          holds = flightHolds(p);
          if (!holds) { got = flightMet(a, b, enter, leave); }
        } else if (kind == 2u) {
          holds = fanHolds(p);
          if (!holds) { got = fanMet(a, b, enter, leave); }
        } else {
          holds = max(p.x, max(p.y, p.z)) < U.small;
          if (!holds) { got = cubeMet(a, b, enter, leave); }
        }
        // (a small cube may be gold; stairs and fans are as their line of cubes is)
        let made = select(goldOf(cell), 9u, kind == 3u && chance(u32(c), 5u) < U.mix.y);
        if (holds) {
          // it came in through the open side of the shape
          out.met = true;
          out.what = made;
          out.t = enter;
          out.n = -dir;
          if (axis >= 0) {
            out.n = vec3f(0.0);
            out.n[axis] = -sign(dir[axis]);
          }
          return out;
        }
        if (got.t >= 0.0) {
          out.met = true;
          out.what = made;
          out.t = got.t;
          out.n = unlaidWay(got.n, code);
          return out;
        }
      }
    }
    if (next.x <= next.y && next.x <= next.z) {
      axis = 0;
      enter = next.x;
      next.x += abs(inv.x);
      cell.x += way.x;
    } else if (next.y <= next.z) {
      axis = 1;
      enter = next.y;
      next.y += abs(inv.y);
      cell.y += way.y;
    } else {
      axis = 2;
      enter = next.z;
      next.z += abs(inv.z);
      cell.z += way.z;
    }
  }
  return out;
}

fn sky(d: vec3f) -> vec3f {
  return mix(U.skyLow.rgb, U.skyHigh.rgb, clamp(dot(d, U.skyUp.xyz) * 0.5 + 0.5, 0.0, 1.0));
}

// a direction about n, more of them near it (as the clay takes light)
fn about(n: vec3f) -> vec3f {
  let a = 2.0 * PI * rnd();
  let z = 2.0 * rnd() - 1.0;
  let r = sqrt(max(1.0 - z * z, 0.0));
  return normalize(n + vec3f(r * cos(a), r * sin(a), z) * 0.999);
}

// the eye sees straight (no nearer is no bigger): a ray for a point of the painted picture, in pixels
struct Ray {
  o: vec3f,
  d: vec3f,
}
fn eye(px: vec2f) -> Ray {
  let s = (px - 0.5 * U.size) / U.scale;
  return Ray(U.right.xyz * s.x - U.up.xyz * s.y - U.fore.xyz * 2.0 * U.right.w, U.fore.xyz);
}

// Where a ray goes on from gold, as far as the first thing that is not gold (up to five turns: folds of gold
// face one another), and what it brings: the colour of the gold it met. A ray lost among them is \`met\` and
// \`what\` 9
struct Seen {
  hit: Hit,
  o: vec3f,
  d: vec3f,
  carry: vec3f,
  mirrored: bool,
}
fn onFrom(o0: vec3f, d0: vec3f) -> Seen {
  var s: Seen;
  s.o = o0;
  s.d = d0;
  s.carry = vec3f(1.0);
  s.mirrored = false;
  for (var turns = 0; turns < 6; turns++) {
    s.hit = trace(s.o, s.d);
    if (!s.hit.met || s.hit.what != 9u) { return s; }
    if (turns == 5) { return s; }
    s.o = s.o + s.d * s.hit.t + s.hit.n * 0.002;
    s.d = reflect(s.d, s.hit.n);
    s.carry *= U.metal.rgb;
    s.mirrored = true;
  }
  return s;
}
// what a ray that is not met sees: the sky, and the sun itself if gold turned it there. (Seen in gold the sky is
// made brighter, \`metal.w\` times, for the eye only: on the flat pile gold mostly faces more of the pile, on a ball
// it mostly faces the sky, and a dim sky in it looked like dull bronze. The light gold throws onto the clay
// about it is as it is)
fn away(d: vec3f, mirrored: bool, shown: bool) -> vec3f {
  var c = sky(d);
  if (mirrored) {
    if (shown) { c *= U.metal.w; }
    if (dot(d, U.sun.xyz) > cos(U.sun.w)) { c += U.sunTone.rgb / (2.0 * PI * (1.0 - cos(U.sun.w))); }
  }
  return c;
}

// one sample of the light on a point of the ball: the sun somewhere on its disc, the sky, three bounces off the
// clay (gold on the way turns a ray, and a lit room is light)
fn sample(here: vec3f, n0: vec3f) -> vec3f {
  var got = vec3f(0.0);
  var carry = U.clay.rgb;
  var o = here + n0 * 0.002;
  var n = n0;
  for (var bounce = 0; bounce < 3; bounce++) {
    let a = 2.0 * PI * rnd();
    let w = U.sun.w * sqrt(rnd());
    let side = normalize(cross(U.sun.xyz, vec3f(0.3, 1.0, 0.2)));
    let toSun = normalize(U.sun.xyz + (side * cos(a) + cross(U.sun.xyz, side) * sin(a)) * w);
    let facing = dot(n, toSun);
    if (facing > 0.0 && !trace(o, toSun).met) { got += carry * U.sunTone.rgb * facing; }
    // what further bounces would have brought, roughly
    if (bounce == 2) {
      got += carry * U.skyLow.rgb * 0.5;
      break;
    }
    let s = onFrom(o, about(n));
    carry *= s.carry;
    if (!s.hit.met) {
      got += carry * away(s.d, s.mirrored, false);
      break;
    }
    if (s.hit.what == 8u) {
      got += carry * U.glow.rgb;
      break;
    }
    if (s.hit.what == 9u) {
      got += carry * U.skyLow.rgb * 0.5; // (lost among mirrors: what it would have seen, roughly)
      break;
    }
    o = s.o + s.d * s.hit.t + s.hit.n * 0.002;
    n = s.hit.n;
    carry *= U.clay.rgb;
  }
  return got;
}

// ---- the table
fn hash(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
// a texel's slot (where to start looking), and what is written there to say it is this texel and no other: two
// hashes made apart, so that two texels are taken for one only if both agree
struct Key {
  slot: u32,
  check: u32,
}
fn keyOf(k: i32, a: i32, b: i32, c: i32) -> Key {
  var h = hash(bitcast<u32>(k) ^ 0x9e3779b9u);
  var g = hash(bitcast<u32>(k) + 0x7f4a7c15u);
  h = hash(h ^ bitcast<u32>(a));
  g = hash(g + bitcast<u32>(a) * 0x85ebca6bu);
  h = hash(h ^ bitcast<u32>(b));
  g = hash(g + bitcast<u32>(b) * 0xc2b2ae35u);
  h = hash(h ^ bitcast<u32>(c));
  g = hash(g + bitcast<u32>(c) * 0x27d4eb2fu);
  return Key(h & (u32(U.more.x) - 1u), g | 1u);
}
// the axis a face looks along, or -1 for one that looks along none
fn along(n: vec3f) -> i32 {
  let m = abs(n);
  if (m.x > 0.999) { return 0; }
  if (m.y > 0.999) { return 1; }
  if (m.z > 0.999) { return 2; }
  return -1;
}
// where a point is in the plane of a face that looks along axis a, in texels, less a half: the four texels
// nearest it are then the floor of this and the floor plus one
fn inPlane(p: vec3f, a: i32) -> vec2f {
  var q = p.xy;
  if (a == 0) { q = p.yz; }
  if (a == 1) { q = p.zx; }
  return q * U.texel - 0.5;
}
// a texel of a flat face: which way it looks, how deep its plane is (in 32nds of a cube: faces that look the same
// way are never nearer than a twelfth), and where in that plane
fn flatKey(p: vec3f, n: vec3f, a: i32, at: vec2i) -> Key {
  return keyOf(a * 2 + select(0, 1, n[a] > 0.0) + 8 * i32(round(p[a] * 32.0)), at.x, at.y, 0);
}
// a texel of a face that is not flat to an axis: a small cube of space, and which way the face looks (of 64)
fn roundKey(p: vec3f, n: vec3f) -> Key {
  var o = n.xy / (abs(n.x) + abs(n.y) + abs(n.z));
  if (n.z < 0.0) { o = (1.0 - abs(o.yx)) * select(vec2f(-1.0), vec2f(1.0), o >= vec2f(0.0)); }
  let bin = vec2i(clamp((o * 0.5 + 0.5) * 8.0, vec2f(0.0), vec2f(7.0)));
  let at = vec3i(floor(p * U.texel * 0.5));
  return keyOf(6 + 8 * (bin.x + 8 * bin.y), at.x, at.y, at.z);
}
`,Ae=`// Gathering: a scatter of points over the picture each frame, each taking one sample of the light where its ray
// meets the ball and adding it into the texel that keeps the light there. A flat face's sample goes into one of
// the four texels about it, each as often as it counts in reading them back, so what is read is fair. A texel
// that has as many as it keeps takes no more, and the ray is the only cost. A ray that meets gold goes on, and
// gathers for what is seen in it.
@group(0) @binding(2) var<storage, read_write> keys: array<atomic<u32>>;
@group(0) @binding(3) var<storage, read_write> sums: array<atomic<u32>>; // red, green, blue in 1024ths, and how many

// the slot a texel has, taking an empty one for it if it has none yet
fn slotOf(k: Key) -> i32 {
  let mask = u32(U.more.x) - 1u;
  var i = 0u;
  for (var tries = 0u; tries < 32u && i < 16u; tries++) {
    let s = (k.slot + i) & mask;
    let seen = atomicLoad(&keys[s]);
    if (seen == k.check) { return i32(s); }
    if (seen == 0u) {
      let r = atomicCompareExchangeWeak(&keys[s], 0u, k.check);
      if (r.exchanged || r.old_value == k.check) { return i32(s); }
      // (it may fail with the slot still empty: then the same slot again)
      if (r.old_value == 0u) { continue; }
    }
    i++;
  }
  return -1;
}

@compute @workgroup_size(8, 8)
fn gather(@builtin(global_invocation_id) id: vec3u) {
  if (f32(id.x) >= U.grid.x || f32(id.y) >= U.grid.y) { return; }
  seed = id.x + 7919u * (id.y + 104729u * u32(U.frame));
  rnd();
  seed ^= seed >> 15u;
  rnd();
  let ray = eye((vec2f(id.xy) + vec2f(rnd(), rnd())) / U.grid.xy * U.size);
  // (what is seen in gold is gathered where it is, as if seen straight)
  let seen = onFrom(ray.o, ray.d);
  let hit = seen.hit;
  if (!hit.met || hit.what >= 8u) { return; }
  let p = seen.o + seen.d * hit.t;
  let a = along(hit.n);
  var k: Key;
  if (a >= 0) {
    let f = inPlane(p, a);
    k = flatKey(p, hit.n, a, vec2i(floor(f)) + vec2i(select(0, 1, rnd() < fract(f.x)), select(0, 1, rnd() < fract(f.y))));
  } else {
    k = roundKey(p, hit.n);
  }
  let s = slotOf(k);
  if (s < 0) { return; }
  let at = u32(s) * 4u;
  if (f32(atomicLoad(&sums[at + 3u])) >= U.more.y) { return; }
  let c = clamp(sample(p, hit.n), vec3f(0.0), vec3f(15.0)) * 1024.0 + vec3f(rnd(), rnd(), rnd());
  atomicAdd(&sums[at], u32(c.r));
  atomicAdd(&sums[at + 1u], u32(c.g));
  atomicAdd(&sums[at + 2u], u32(c.b));
  atomicAdd(&sums[at + 3u], 1u);
}
`,Ge=`// Painting: every pixel sends a few rays (for smooth edges), and where one meets the ball, takes the light kept
// there. Nothing here is noisy: the noise is all in the gathering, and is averaged away in the table.
@group(0) @binding(2) var<storage, read> keys: array<u32>;
@group(0) @binding(3) var<storage, read> sums: array<u32>;

@vertex
fn vert(@builtin(vertex_index) n: u32) -> @builtin(position) vec4f {
  return vec4f(f32(n & 1u) * 4.0 - 1.0, f32(n >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

// what a texel has gathered, and from how many samples (0: nothing yet)
fn kept(k: Key) -> vec4f {
  let mask = u32(U.more.x) - 1u;
  for (var i = 0u; i < 16u; i++) {
    let s = (k.slot + i) & mask;
    let seen = keys[s];
    if (seen == k.check) {
      let at = s * 4u;
      let n = f32(sums[at + 3u]);
      if (n < 0.5) { return vec4f(0.0); }
      return vec4f(vec3f(f32(sums[at]), f32(sums[at + 1u]), f32(sums[at + 2u])) / (1024.0 * n), n);
    }
    if (seen == 0u) { break; }
  }
  return vec4f(0.0);
}

// the light on a point of the ball: from the four texels about it, as far as they have it; and until they do, a
// guess (the sun as if nothing were in its way, and the sky)
fn lightAt(p: vec3f, n: vec3f) -> vec3f {
  let guess = U.clay.rgb * (U.sunTone.rgb * max(dot(n, U.sun.xyz), 0.0) * 0.7 + sky(n) * 0.8);
  let a = along(n);
  var got = vec3f(0.0);
  var weight = 0.0;
  var sure = 0.0;
  if (a >= 0) {
    let f = inPlane(p, a);
    let i = vec2i(floor(f));
    let fr = fract(f);
    for (var j = 0; j < 4; j++) {
      let o = vec2i(j & 1, j >> 1);
      let w = mix(1.0 - fr.x, fr.x, f32(o.x)) * mix(1.0 - fr.y, fr.y, f32(o.y));
      let t = kept(flatKey(p, n, a, i + o));
      if (t.a > 0.0) {
        got += w * t.rgb;
        weight += w;
        sure += w * min(t.a / 6.0, 1.0);
      }
    }
  } else {
    let t = kept(roundKey(p, n));
    if (t.a > 0.0) {
      got = t.rgb;
      weight = 1.0;
      sure = min(t.a / 6.0, 1.0);
    }
  }
  if (weight <= 1e-4) { return guess; }
  return mix(guess, got / weight, sure / weight);
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  var offsets = array<vec2f, 4>(vec2f(-0.125, -0.375), vec2f(0.375, -0.125), vec2f(0.125, 0.375), vec2f(-0.375, 0.125));
  let rays = max(i32(U.more.z), 1);
  var sum = vec4f(0.0);
  for (var j = 0; j < rays; j++) {
    var off = vec2f(0.0);
    if (rays > 1) { off = offsets[j & 3]; }
    let ray = eye(at.xy + off);
    // gold shows what it faces, the way the eye sees it (so it is followed here, not gathered), and the light kept
    // where that is met
    let seen = onFrom(ray.o, ray.d);
    let hit = seen.hit;
    if (!hit.met && !seen.mirrored) { continue; }
    var c = vec3f(0.0);
    if (!hit.met) {
      c = away(seen.d, true, true);
    } else if (hit.what == 8u) {
      c = U.glow.rgb;
    } else if (hit.what == 9u) {
      c = U.skyLow.rgb * 0.5;
    } else {
      c = lightAt(seen.o + seen.d * hit.t, hit.n);
    }
    // a soft shoulder, then the screen's curve, for each ray before they are averaged (so edges are smooth on screen)
    c *= seen.carry * U.more.w;
    c = c * (1.0 + c * 0.12) / (1.0 + c * 0.55);
    c = pow(clamp(c, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
    sum += vec4f(c, 1.0);
  }
  return sum / f32(rays);
}
`,Le=`// The painted ball on the screen, over a plain ground. (The picture may have fewer pixels than the screen.)
struct Show {
  screen: vec2f,
  grain: f32,
  time: f32,
}
@group(0) @binding(0) var<uniform> S: Show;
@group(0) @binding(1) var painted: texture_2d<f32>;
@group(0) @binding(2) var smooth_: sampler;

@vertex
fn vert(@builtin(vertex_index) n: u32) -> @builtin(position) vec4f {
  return vec4f(f32(n & 1u) * 4.0 - 1.0, f32(n >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let ball = textureSampleLevel(painted, smooth_, at.xy / S.screen, 0.0); // its colour, already times how much of the pixel it covers
  let away = (at.xy - 0.5 * S.screen) / min(S.screen.x, S.screen.y);
  let back = mix(vec3f(0.83, 0.62, 0.57), vec3f(0.6, 0.4, 0.4), smoothstep(0.25, 1.1, length(away)));
  let grain = fract(sin(dot(at.xy + S.time * 61.0, vec2f(12.9898, 78.233))) * 43758.5453) - 0.5;
  return vec4f(ball.rgb + (1.0 - ball.a) * back + grain * S.grain, 1.0);
}
`,xe=40,Ce=ue.slice(ue.indexOf("// a point of a cell, laid the way a shape wants it"),ue.indexOf("struct Hit {")),a={...ve,steps:9,turns:12,small:.5,sunRight:.5,sunUp:.8,sunNear:.25,sunWide:50,sun:2.9,sunTone:"#ffe5bd",skyHigh:"#c99fd6",skyLow:"#5a3c72",sky:.64,clay:"#e8aea6",gold:.13,polish:1,metalTone:"#e8c27e",shine:2.2,glow:.35,glowTone:"#ffb066",glowPower:9,exposure:1,grain:.02,zoom:1,spin:1,tilt:35,detail:2.5,rays:4,texel:16,keep:1024,gather:.5},qe={seed:[1,999,1],size:[3,12,.5],round:[1,2.5,.05],rough:[0,4,.05],stairs:[0,1,.01],fans:[0,1,.01],pleats:[0,1,.01],cubes:[0,1,.01],arches:[0,1,.01],pairs:[0,1,.01],steps:[2,24,1],turns:[2,32,1],small:[.2,.8,.01],sunRight:[-1,1,.01],sunUp:[-1,1,.01],sunNear:[-1,1,.01],sunWide:[0,120,1],sun:[0,8,.05],sky:[0,3,.01],exposure:[.2,3,.01],grain:[0,.2,.005],zoom:[.3,4,.01],spin:[-3,3,1],tilt:[-89,89,1],detail:[.3,8,.1],rays:[1,4,1],texel:[6,32,1],keep:[16,8192,16],gather:[.1,1,.05],gold:[0,1,.01],polish:[0,1,.01],shine:[0,5,.05],glow:[0,1,.01],glowPower:[0,40,.5]},Be=new Set(["seed","size","round","rough","stairs","fans","pleats","cubes","arches","pairs","texel"]),_e=new Set(["steps","turns","small","sunRight","sunUp","sunNear","sunWide","sun","sunTone","skyHigh","skyLow","sky","clay","tilt","gold","polish","metalTone","shine","glow","glowTone","glowPower"]),De=(o,n)=>o[0]*n[0]+o[1]*n[1]+o[2]*n[2],G=(o,n)=>o.map(i=>i*n),ge=(...o)=>[0,1,2].map(n=>o.reduce((i,r)=>i+r[n],0)),we=o=>G(o,1/(Math.hypot(o[0],o[1],o[2])||1)),me=(o,n)=>[o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]],ne=(o,n,i)=>ge(G(o,Math.cos(i)),G(me(n,o),Math.sin(i)),G(n,De(n,o)*(1-Math.cos(i)))),Ke=async({wrap:o,canvas:n})=>{const i=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!i)throw new Error("WebGPU is not available");const r=await i.requestDevice(),x=n.getContext("webgpu"),p=navigator.gpu.getPreferredCanvasFormat();x.configure({device:r,format:p,alphaMode:"opaque"});const Z=Re.replace("//#shapes",Ce),b=s=>r.createShaderModule({code:s}),D=r.createComputePipeline({layout:"auto",compute:{module:b(Z+Ae),entryPoint:"gather"}}),T=b(Z+Ge),L=r.createRenderPipeline({layout:"auto",vertex:{module:T,entryPoint:"vert"},fragment:{module:T,entryPoint:"frag",targets:[{format:"rgba16float"}]}}),C=b(Le),q=r.createRenderPipeline({layout:"auto",vertex:{module:C,entryPoint:"vert"},fragment:{module:C,entryPoint:"frag",targets:[{format:p}]}}),H=s=>r.createBuffer({size:s,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),j=H(256),te=H(16),he=r.createSampler({magFilter:"linear",minFilter:"linear"}),O=(s,...h)=>r.createBindGroup({layout:s.getBindGroupLayout(0),entries:h.map((u,S)=>({binding:S,resource:u instanceof GPUTexture?u.createView():u instanceof GPUSampler?u:{buffer:u}}))});let y=pe(a),M=null,P=0,e=null,t=null,c=null,l=[0,0],g=null,f=!0,w=0;const k={hold:-1,frame:0,samples:0,pause:!1,rows:0,spent:0,interval:0,slots:0},K=()=>{const{G:s,data:h}=y,u=(U,z,v)=>U>=0&&z>=0&&v>=0&&U<s&&z<s&&v<s&&(h[((v*s+z)*s+U)*F]&1)===1;let S=0;for(let U=0;U<s;U++)for(let z=0;z<s;z++)for(let v=0;v<s;v++){const $=((U*s+z)*s+v)*F;if(h[$]&1){for(const[A,X,J]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])u(v+A,z+X,U+J)||S++;for(let A=1;A<=3;A++)h[$+A]&1&&(S+=2)}else h[$]>>1&7&&(S+=3)}const V=S*a.texel*a.texel*1.3;return 2**Math.min(22,Math.max(18,Math.ceil(Math.log2(V*2.2))))},W=()=>{!M||!e||!t||!c||(g={gather:O(D,j,M,e,t),paint:O(L,j,M,e,t),show:O(q,te,c,he)})},d=()=>(f=!0,w=0),I=()=>{y=pe(a),M?.destroy(),M=r.createBuffer({size:y.data.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),r.queue.writeBuffer(M,0,y.data);const s=K();if(s!==P){e?.destroy(),t?.destroy(),P=s;const h=u=>r.createBuffer({size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});e=h(P*4),t=h(P*16),k.slots=P}W(),d()},ae=()=>{const s=Math.min(1,Math.sqrt(a.detail*1e6/(n.width*n.height))),[h,u]=[Math.max(16,Math.round(n.width*s)),Math.max(16,Math.round(n.height*s))];h===l[0]&&u===l[1]||(c?.destroy(),c=r.createTexture({size:[h,u],format:"rgba16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),l=[h,u],W())};I();const E=[0,0];let m=!1;const B=()=>(m=!0,n.style.cursor="grabbing"),se=()=>(m=!1,n.style.cursor="grab"),N=s=>{m&&(E[0]+=s.movementX*.006,E[1]=Math.min(1.5,Math.max(-1.5,E[1]+s.movementY*.006)))},oe=s=>{s.preventDefault(),a.zoom=Math.min(4,Math.max(.3,a.zoom*Math.exp(-s.deltaY*.0015))),_.controllersRecursive().forEach(h=>h.updateDisplay())};n.addEventListener("pointerdown",B),window.addEventListener("pointerup",se),window.addEventListener("pointermove",N),n.addEventListener("wheel",oe,{passive:!1});const _=new Se({title:"planet"});_.close();for(const s of Object.keys(a)){const h=typeof a[s]=="string"?_.addColor(a,s):_.add(a,s,...qe[s]);Be.has(s)?h.onFinishChange(I):_e.has(s)&&h.onChange(d)}_.add({another:()=>(a.seed=1+Math.floor(Math.random()*998),_.controllersRecursive().forEach(s=>s.updateDisplay()),I())},"another");const Y=new Te;Y.dom.style.cssText="position:fixed;top:0;left:0",n.after(Y.dom),Object.assign(window,{__stairs:{look:a,state:k,rebuild:I,refresh:d,world:()=>y,device:r,centre:[0,0],turned:E}});const R=(s,h=1)=>new Oe(s).toArray().map(u=>u*h);o.render=({playhead:s})=>{if(k.pause)return;const h=k.hold>=0?k.hold:s;if(ae(),!g)return;const u=a.tilt*Math.PI/180,S=Math.PI/4,V=[Math.cos(u)*Math.sin(S),Math.sin(u),Math.cos(u)*Math.cos(S)],U=[Math.cos(S),0,-Math.sin(S)],z=me(V,U),v=we(ge(G(U,a.sunRight),G(z,a.sunUp),G(V,a.sunNear))),$=we(ge(z,G(V,.35))),A=-(h*a.spin*2*Math.PI+E[0]);let X=ne(U,v,A),J=ne(z,v,A),re=ne(V,v,A);[J,re]=[ne(J,X,-E[1]),ne(re,X,-E[1])],X=me(J,re);const be=G(re,-1),ke=a.zoom*.45*Math.min(l[0],l[1])/(a.size+1),fe=[Math.max(1,Math.round(l[0]*a.gather)),Math.max(1,Math.round(l[1]*a.gather))];r.queue.writeBuffer(j,0,new Float32Array([...l,ke,w,a.steps,a.turns,a.small,a.texel,...X,y.half,...J,y.G,...be,0,...v,a.sunWide/2*Math.PI/180,...R(a.sunTone,a.sun),0,...R(a.skyHigh,a.sky),0,...R(a.skyLow,a.sky),0,...R(a.clay),0,...$,0,P,a.keep,a.rays,a.exposure,...fe,0,0,...R(a.glowTone,a.glowPower),a.glow,...R(a.metalTone),a.shine,a.gold,a.polish,a.seed*7919,0])),r.queue.writeBuffer(te,0,new Float32Array([n.width,n.height,a.grain,Math.floor(h*xe*60)%997]));const ee=r.createCommandEncoder();f&&(ee.clearBuffer(e),ee.clearBuffer(t),f=!1);const ie=ee.beginComputePass();ie.setPipeline(D),ie.setBindGroup(0,g.gather),ie.dispatchWorkgroups(Math.ceil(fe[0]/8),Math.ceil(fe[1]/8)),ie.end();const ye=(Ue,ze,Me)=>{const le=ee.beginRenderPass({colorAttachments:[{view:Ue,loadOp:"clear",storeOp:"store"}]});le.setPipeline(ze),le.setBindGroup(0,Me),le.draw(3),le.end()};ye(c.createView(),L,g.paint),ye(x.getCurrentTexture().createView(),q,g.show),r.queue.submit([ee.finish()]),Y.update(),w++,k.frame++,k.samples=w},o.unload=()=>{n.removeEventListener("pointerdown",B),window.removeEventListener("pointerup",se),window.removeEventListener("pointermove",N),n.removeEventListener("wheel",oe),_.destroy(),Y.dom.remove(),r.destroy()}},We={mode:"webgpu",pixelRatio:window.devicePixelRatio,animate:!0,duration:xe*1e3,exportFps:60,framesFormat:["webm"]};Pe(Ke,We);
