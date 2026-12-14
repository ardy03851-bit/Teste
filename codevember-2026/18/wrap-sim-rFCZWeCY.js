const z=`// A square of shiny cloth held in a frame, and a ball through it. n x n particles, position based (XPBD, a
// few Gauss-Seidel sweeps per substep, many short substeps). The grid's distance constraints come in kinds
// and colours so that one dispatch never touches a particle twice:
//   kind 0/1  stretch, along x / along y          colour = first end's coordinate % 2
//   kind 2/3  shear, the two diagonals            colour = x % 2
//   kind 4/5  bend, skipping one, along x / y     colour = (coordinate / 2) % 2
// The edge particles are held by the frame on stiff springs, each with its own grip: pulled out further
// than its grip, it lets go for good. The ball is solid and moves on a given path; the cloth clings to it.
// The ball hangs on a rod from a pivot, and the rod is solid too.
// The cloth also keeps off itself: particles of far-apart places on the sheet are kept a thickness apart
// (a spatial hash, rebuilt every few substeps into a short list of neighbours per particle). Still air
// pushes back on the cloth's faces, as the square of the speed.

struct Params {
  n: u32, subs: u32, selfOn: u32, hashMask: u32,
  h: f32, d: f32, g: f32, damp: f32,
  aStretch: f32, aShear: f32, aBend: f32, airQ: f32,
  airT: f32, mu: f32, rc: f32, muSelf: f32,
  soft: f32, maxV: f32, cell: f32, ballR: f32,
  gap: f32, gripScale: f32, ballGrew: f32, pad2: f32, // ballGrew: how much bigger the ball is at the frame's end than its start
  b0: vec4f, // the ball's centre at the start and end of the frame
  b1: vec4f,
  piv: vec4f, // the pendulum's pivot; w the rod's radius (0: no rod)
}
struct Pass { kind: u32, color: u32, frac: f32, sub: u32 }

@group(0) @binding(0) var<storage, read_write> pos: array<vec4f>;
@group(0) @binding(1) var<storage, read_write> old: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> vel: array<vec4f>;
// the frame's hold on an edge particle: where it is held, w its grip (how far it may be pulled out); 0
// once let go, < 0 for a particle the frame never held
@group(0) @binding(3) var<storage, read_write> anchor: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> tmp: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> counts: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read_write> slots: array<u32>;
@group(0) @binding(7) var<storage, read_write> nbr: array<u32>;
@group(0) @binding(8) var<uniform> P: Params;
@group(0) @binding(9) var<uniform> pass_: Pass;
@group(0) @binding(10) var outPos: texture_storage_2d<rgba32float, write>;
@group(0) @binding(11) var outNor: texture_storage_2d<rgba32float, write>;

const K = 16u; // neighbours a particle keeps
const NONE = 0xffffffffu;

fn normalOf(i: u32) -> vec3f {
  let n = P.n;
  let x = i % n;
  let y = i / n;
  let l = old[select(i - 1u, i, x == 0u)].xyz;
  let r = old[select(i + 1u, i, x == n - 1u)].xyz;
  let b = old[select(i - n, i, y == 0u)].xyz;
  let t = old[select(i + n, i, y == n - 1u)].xyz;
  let c = cross(r - l, t - b);
  let len = length(c);
  return select(vec3f(0.0), c / len, len > 1e-12);
}

@compute @workgroup_size(256)
fn predict(@builtin(global_invocation_id) gid: vec3u) {
  let n = P.n;
  let i = gid.x;
  if (i >= n * n) { return; }
  let p = old[i];
  var v = vel[i].xyz * P.damp;
  // still air: a push against the face as the square of its speed through it, a little along it
  let nn = normalOf(i);
  let vn = dot(v, nn);
  v -= nn * (vn * min(1.0, P.airQ * abs(vn) * P.h));
  let vt = v - nn * dot(v, nn);
  v -= vt * min(1.0, P.airT * P.h);
  v.y -= P.g * P.h;
  let s = length(v);
  if (s > P.maxV) { v *= P.maxV / s; }
  var x = p.xyz + v * P.h;
  // the frame's hold: a stiff spring, until the sheet pulls it out further than its grip
  let a = anchor[i];
  if (a.w > 0.0) {
    let df = x - a.xyz;
    let dist = length(df);
    if (dist > a.w * P.gripScale) {
      anchor[i] = vec4f(a.xyz, 0.0);
    } else {
      x -= df / (1.0 + P.soft);
    }
  }
  pos[i] = vec4f(x, p.w);
}

@compute @workgroup_size(256)
fn edges(@builtin(global_invocation_id) gid: vec3u) {
  let n = P.n;
  let half = n / 2u;
  let t = gid.x;
  if (t >= half * n) { return; }
  let row = t / half;
  let m = t % half;
  let kind = pass_.kind;
  let c = pass_.color;
  var k: u32;
  var span = 1u;
  if (kind < 4u) {
    k = 2u * m + c;
  } else {
    k = 4u * (m / 2u) + 2u * c + (m % 2u);
    span = 2u;
  }
  if (k + span >= n) { return; }
  var ia: u32;
  var ib: u32;
  var rest = P.d;
  var alpha = P.aStretch;
  switch kind {
    case 0u: { ia = row * n + k; ib = ia + 1u; }
    case 1u: { ia = k * n + row; ib = ia + n; }
    case 2u: {
      if (row >= n - 1u) { return; }
      ia = row * n + k; ib = ia + n + 1u; rest = P.d * 1.41421356; alpha = P.aShear;
    }
    case 3u: {
      if (row >= n - 1u) { return; }
      ia = row * n + k + 1u; ib = ia + n - 1u; rest = P.d * 1.41421356; alpha = P.aShear;
    }
    case 4u: { ia = row * n + k; ib = ia + 2u; rest = 2.0 * P.d; alpha = P.aBend; }
    default: { ia = k * n + row; ib = ia + 2u * n; rest = 2.0 * P.d; alpha = P.aBend; }
  }
  let pa = pos[ia];
  let pb = pos[ib];
  let w = pa.w + pb.w;
  if (w == 0.0) { return; }
  let dv = pa.xyz - pb.xyz;
  let len = length(dv);
  if (len < 1e-9) { return; }
  var C = len - rest;
  // a bend spring only resists folding (being pushed shorter), never pulls: the stretch springs do that
  if (kind >= 4u) { C = min(C, 0.0); }
  // compliance is given per unit of the particles' own inverse mass
  let dl = -C / (w * (1.0 + alpha));
  let corr = dv * (dl / len);
  pos[ia] = vec4f(pa.xyz + corr * pa.w, pa.w);
  pos[ib] = vec4f(pb.xyz - corr * pb.w, pb.w);
}

// ---- keeping off itself
fn cellOf(x: vec3f) -> vec3i { return vec3i(floor(x / P.cell)); }
fn bucket(c: vec3i) -> u32 {
  let h = (u32(c.x) * 73856093u) ^ (u32(c.y) * 19349663u) ^ (u32(c.z) * 83492791u);
  return h & P.hashMask;
}

// a counting sort of the particles by bucket, so a bucket holds every particle that hashes there (none
// dropped, whatever the crowd) in one run of \`slots\`: slots[0, T) the start of each bucket within its block
// of 256, slots[T, T + T/256) where each block starts, slots[SORTED...) the particles in bucket order
fn blocks() -> u32 { return (P.hashMask + 1u) / 256u; }
fn sortedAt() -> u32 { return P.hashMask + 1u + blocks(); }
fn bucketStart(b: u32) -> u32 {
  if (b > P.hashMask) { return P.n * P.n; }
  return slots[b] + slots[P.hashMask + 1u + b / 256u];
}

@compute @workgroup_size(256)
fn hashClear(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x <= P.hashMask) { atomicStore(&counts[gid.x], 0u); }
}

@compute @workgroup_size(256)
fn hashCount(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= P.n * P.n) { return; }
  atomicAdd(&counts[bucket(cellOf(pos[i].xyz))], 1u);
}

var<workgroup> scan: array<u32, 256>;

// each block of 256 buckets: where each starts within the block, and the block's total
@compute @workgroup_size(256)
fn scanBlocks(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wid: vec3u) {
  let c = atomicLoad(&counts[gid.x]);
  scan[lid] = c;
  workgroupBarrier();
  for (var o = 1u; o < 256u; o <<= 1u) {
    var v = 0u;
    if (lid >= o) { v = scan[lid - o]; }
    workgroupBarrier();
    scan[lid] += v;
    workgroupBarrier();
  }
  slots[gid.x] = scan[lid] - c;
  if (lid == 255u) { slots[P.hashMask + 1u + wid.x] = scan[lid]; }
}

// one workgroup: the blocks' totals become where each block starts
@compute @workgroup_size(256)
fn scanSums(@builtin(local_invocation_index) lid: u32) {
  let nb = blocks();
  let per = (nb + 255u) / 256u;
  let base = P.hashMask + 1u;
  var sum = 0u;
  for (var k = 0u; k < per; k++) {
    let j = lid * per + k;
    if (j < nb) { sum += slots[base + j]; }
  }
  scan[lid] = sum;
  workgroupBarrier();
  for (var o = 1u; o < 256u; o <<= 1u) {
    var v = 0u;
    if (lid >= o) { v = scan[lid - o]; }
    workgroupBarrier();
    scan[lid] += v;
    workgroupBarrier();
  }
  var at = scan[lid] - sum;
  for (var k = 0u; k < per; k++) {
    let j = lid * per + k;
    if (j < nb) {
      let t = slots[base + j];
      slots[base + j] = at;
      at += t;
    }
  }
}

@compute @workgroup_size(256)
fn scatter(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= P.n * P.n) { return; }
  let b = bucket(cellOf(pos[i].xyz));
  let k = atomicSub(&counts[b], 1u) - 1u;
  slots[sortedAt() + bucketStart(b) + k] = i;
}

// the particles within reach, leaving out those near on the sheet itself (the grid's own springs keep those).
// When more are in reach than the list holds, it keeps the nearest (ties by index), and lists them in order of
// index: so the list, and the sums over it, come out the same whatever order the hash was filled in, and every
// run of the same cloth is the same run
@compute @workgroup_size(256)
fn neighbours(@builtin(global_invocation_id) gid: vec3u) {
  let n = P.n;
  let i = gid.x;
  if (i >= n * n) { return; }
  let x = pos[i].xyz;
  let c = cellOf(x);
  let gi = vec2f(f32(i % n), f32(i / n));
  let reach = P.cell * P.cell;
  let near = 2.0 * P.rc / P.d;
  var ids: array<u32, 16>;
  var ds: array<f32, 16>;
  var found = 0u;
  for (var dz = -1; dz <= 1; dz++) {
    for (var dy = -1; dy <= 1; dy++) {
      for (var dx = -1; dx <= 1; dx++) {
        let b = bucket(c + vec3i(dx, dy, dz));
        let s0 = bucketStart(b);
        let s1 = bucketStart(b + 1u);
        for (var s = s0; s < s1; s++) {
          let j = slots[sortedAt() + s];
          if (j == i) { continue; }
          let gj = vec2f(f32(j % n), f32(j / n));
          if (length(gi - gj) <= near) { continue; }
          let e = pos[j].xyz - x;
          let d2 = dot(e, e);
          if (d2 > reach) { continue; }
          // a bucket can hold the same particle twice over (two cells hashed alike): keep it once
          var dup = false;
          for (var q = 0u; q < found; q++) { if (ids[q] == j) { dup = true; } }
          if (dup) { continue; }
          // insert by (distance, index); when full, the farthest drops off the end
          var at = found;
          if (found == K) {
            let lj = ids[K - 1u];
            if (d2 > ds[K - 1u] || (d2 == ds[K - 1u] && j > lj)) { continue; }
            at = K - 1u;
          } else {
            found++;
          }
          while (at > 0u && (ds[at - 1u] > d2 || (ds[at - 1u] == d2 && ids[at - 1u] > j))) {
            ids[at] = ids[at - 1u];
            ds[at] = ds[at - 1u];
            at--;
          }
          ids[at] = j;
          ds[at] = d2;
        }
      }
    }
  }
  // in order of index
  for (var a = 1u; a < found; a++) {
    let v = ids[a];
    var b = a;
    while (b > 0u && ids[b - 1u] > v) {
      ids[b] = ids[b - 1u];
      b--;
    }
    ids[b] = v;
  }
  for (var q = 0u; q < K; q++) { nbr[i * K + q] = select(NONE, ids[q], q < found); }
}

// Jacobi: each particle moves itself half the overlap with every neighbour, so the pair together closes it;
// friction takes out some of their sliding past each other, so stacked folds stay stacked
@compute @workgroup_size(256)
fn selfCollide(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= P.n * P.n) { return; }
  let x = pos[i].xyz;
  if (P.selfOn == 0u) {
    tmp[i] = pos[i];
    return;
  }
  let mv = x - old[i].xyz;
  var corr = vec3f(0.0);
  var hits = 0.0;
  for (var q = 0u; q < K; q++) {
    let j = nbr[i * K + q];
    if (j == NONE) { break; }
    let xj = pos[j].xyz;
    let e = x - xj;
    let dist = length(e);
    if (dist >= P.rc || dist < 1e-9) { continue; }
    let nn = e / dist;
    let pen = P.rc - dist;
    corr += nn * (0.5 * pen);
    let rel = mv - (xj - old[j].xyz);
    let tang = rel - nn * dot(rel, nn);
    let tl = length(tang);
    if (tl > 1e-12) { corr -= tang * (0.5 * min(1.0, P.muSelf * pen / tl)); }
    hits += 1.0;
  }
  tmp[i] = vec4f(x + corr / max(1.0, hits * 0.5), pos[i].w);
}

// the ball, then the substep's velocities
@compute @workgroup_size(256)
fn collide(@builtin(global_invocation_id) gid: vec3u) {
  let n = P.n;
  let i = gid.x;
  if (i >= n * n) { return; }
  let p = tmp[i];
  let o = old[i];
  var x = p.xyz;
  let f1 = pass_.frac;
  let f0 = f1 - 1.0 / f32(P.subs);
  let c = mix(P.b0.xyz, P.b1.xyz, f1);
  let cp = mix(P.b0.xyz, P.b1.xyz, f0);
  // (a ball changing size does so over the frame's substeps; exactly ballR when it is not)
  let R = P.ballR - P.ballGrew * (1.0 - f1) + P.gap;
  let e = x - c;
  let dist = length(e);
  if (dist < R && dist > 1e-9) {
    let nn = e / dist;
    let pen = R - dist;
    x += nn * pen;
    // friction against the ball's surface, which moved (c - cp) this substep
    let rel = (x - o.xyz) - (c - cp);
    let tang = rel - nn * dot(rel, nn);
    let tl = length(tang);
    if (tl > 1e-12) { x -= tang * min(1.0, P.mu * pen / tl); }
  }
  // the rod: a thin capsule from the ball up to the pivot, swinging about the pivot
  if (P.piv.w > 0.0) {
    let pv = P.piv.xyz;
    let ax = c - pv;
    let u = clamp(dot(x - pv, ax) / dot(ax, ax), 0.0, 1.0);
    let q = pv + ax * u;
    let er = x - q;
    let dr = length(er);
    let Rr = P.piv.w + P.gap;
    if (dr < Rr && dr > 1e-9) {
      let nn = er / dr;
      let pen = Rr - dr;
      x += nn * pen;
      let qp = pv + (cp - pv) * u; // the same point on the rod a substep ago
      let rel = (x - o.xyz) - (q - qp);
      let tang = rel - nn * dot(rel, nn);
      let tl = length(tang);
      if (tl > 1e-12) { x -= tang * min(1.0, 0.3 * pen / tl); }
    }
  }
  pos[i] = vec4f(x, p.w);
  old[i] = vec4f(x, p.w);
  vel[i] = vec4f((x - o.xyz) / P.h, 0.0);
}

// once a frame: positions, and normals with how hollow the cloth is there (w), for drawing
@compute @workgroup_size(256)
fn publish(@builtin(global_invocation_id) gid: vec3u) {
  let n = P.n;
  let i = gid.x;
  if (i >= n * n) { return; }
  let x = i % n;
  let y = i / n;
  let c = old[i].xyz;
  let l = old[select(i - 1u, i, x == 0u)].xyz;
  let r = old[select(i + 1u, i, x == n - 1u)].xyz;
  let b = old[select(i - n, i, y == 0u)].xyz;
  let t = old[select(i + n, i, y == n - 1u)].xyz;
  let cr = cross(r - l, t - b);
  let len = length(cr);
  let nn = select(vec3f(0.0, 0.0, 1.0), cr / len, len > 1e-12);
  // the Laplacian against the normal: > 0 where the cloth curls towards its normal side
  var lap = vec3f(0.0);
  var cnt = 0.0;
  if (x > 0u && x < n - 1u) { lap += l + r - 2.0 * c; cnt += 1.0; }
  if (y > 0u && y < n - 1u) { lap += b + t - 2.0 * c; cnt += 1.0; }
  let hollow = select(0.0, dot(lap, nn) / (cnt * P.d), cnt > 0.0);
  textureStore(outPos, vec2u(x, y), vec4f(c, select(1.0, 0.0, anchor[i].w == 0.0)));
  textureStore(outNor, vec2u(x, y), vec4f(nn, hollow));
}
`,U={n:256,size:2,density:.25,hStep:5e-4,sweeps:2,gravity:2,damping:.3,air:1.2,airAlong:.4,stretch:0,shear:.1,bend:160,tension:6,give:.004,grip:80,gripSpread:.5,slot:.04,gap:.004,friction:.9,self:!0,thick:.008,selfFriction:.3,listEvery:4,maxSpeed:25},_=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,m=256,P=256,k=16,B=["predict","edges","hashClear","hashCount","scanBlocks","scanSums","scatter","neighbours","selfCollide","collide","publish"];class q{n;d;p;device;pipelines={};group;buffers;params=new ArrayBuffer(160);anchors;f32=new Float32Array(this.params);u32=new Uint32Array(this.params);hashSize;time=0;steps=0;subs=0;constructor(e,n,r,o){if(n.n%4)throw new Error("n must be a multiple of 4");this.device=e,this.p=n,this.n=n.n,this.d=n.size/(n.n-1);const i=this.n*this.n;this.hashSize=1<<Math.max(16,Math.ceil(Math.log2(i*4)));const t=(a,d=_)=>e.createBuffer({size:a,usage:d});this.buffers={pos:t(i*16),old:t(i*16),vel:t(i*16),anchor:t(i*16),tmp:t(i*16),counts:t(this.hashSize*4),slots:t((this.hashSize+this.hashSize/256+i)*4),nbr:t(i*k*4),params:t(this.params.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),passes:t(m*(12+P),GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST)};const u=e.createShaderModule({code:z});u.getCompilationInfo().then(a=>a.messages.forEach(d=>console.warn(`wrap.wgsl ${d.lineNum}:${d.linePos} ${d.message}`)));const p={visibility:GPUShaderStage.COMPUTE},c=(a,d,v=!1)=>({binding:a,...p,buffer:{type:d,hasDynamicOffset:v}}),s=a=>({binding:a,...p,storageTexture:{access:"write-only",format:"rgba32float",viewDimension:"2d"}}),f=e.createBindGroupLayout({entries:[0,1,2,3,4,5,6,7].map(a=>c(a,"storage")).concat([c(8,"uniform"),c(9,"uniform",!0)]).concat([s(10),s(11)])}),h=e.createPipelineLayout({bindGroupLayouts:[f]});for(const a of B)this.pipelines[a]=e.createComputePipeline({layout:h,compute:{module:u,entryPoint:a}});const l=this.buffers;this.group=e.createBindGroup({layout:f,entries:[...["pos","old","vel","anchor","tmp","counts","slots","nbr","params"].map((a,d)=>({binding:d,resource:{buffer:l[a]}})),{binding:9,resource:{buffer:l.passes,size:16}},{binding:10,resource:r.createView()},{binding:11,resource:o.createView()}]});const g=new ArrayBuffer(m*(12+P)),b=new Uint32Array(g);for(let a=0;a<6;a++)for(let d=0;d<2;d++)b.set([a,d],(2*a+d)*m/4);e.queue.writeBuffer(this.buffers.passes,0,g),this.reset()}get mass(){return this.p.density*this.p.size*this.p.size/(this.n*this.n)}reset(){const{n:e,d:n,device:r,p:o}=this,i=o.size,t=1/this.mass,u=new Float32Array(e*e*4),p=new Float32Array(e*e*4),c=o.grip*n*o.give;let s=12345;const f=()=>(s=s*1103515245+12345>>>0)/4294967296;for(let h=0;h<e;h++)for(let l=0;l<e;l++){const g=(h*e+l)*4,b=l*n-i/2,a=h*n-i/2;u.set([b,a,0,t],g);const d=(l===0||h===0||l===e-1||h===e-1)&&!(h===e-1&&Math.abs(b)<o.slot),v=l===0?-1:l===e-1?1:0,w=h===0?-1:h===e-1?1:0,x=o.tension*n*o.give,y=c*(1+o.gripSpread*(2*f()-1));p.set([b+v*x,a+w*x,0,d?Math.max(y,1.5*x*Math.hypot(v,w)):-1],g)}r.queue.writeBuffer(this.buffers.pos,0,u),r.queue.writeBuffer(this.buffers.old,0,u),r.queue.writeBuffer(this.buffers.tmp,0,u),r.queue.writeBuffer(this.buffers.anchor,0,p),this.anchors=p,r.queue.writeBuffer(this.buffers.vel,0,new Float32Array(e*e*4)),r.queue.writeBuffer(this.buffers.nbr,0,new Uint32Array(e*e*k).fill(4294967295)),this.time=0,this.steps=0}restore(e){const{device:n,n:r}=this,o=r*r*16,i=n.createCommandEncoder();for(const t of["pos","old","tmp"])i.copyBufferToBuffer(e.buffers.old,0,this.buffers[t],0,o);n.queue.submit([i.finish()]),n.queue.writeBuffer(this.buffers.anchor,0,e.anchors),n.queue.writeBuffer(this.buffers.vel,0,new Float32Array(r*r*4)),n.queue.writeBuffer(this.buffers.nbr,0,new Uint32Array(r*r*k).fill(4294967295)),this.time=0,this.steps=0}writeParams(e,n,r,o,i,t){const{f32:u,u32:p,n:c,p:s}=this,f=e/n,h=this.mass;p.set([c,n,s.self?1:0,this.hashSize-1],0),u.set([f,this.d,s.gravity,Math.exp(-s.damping*f)],4),u.set([s.stretch,s.shear,s.bend,.5*1.2*s.air/s.density],8),u.set([s.airAlong,s.friction,s.thick,s.selfFriction],12),u.set([s.give*h/(f*f),s.maxSpeed,2*s.thick,i],16),u.set([s.gap,t.gripScale??1,t.ballGrew??0,0],20),u.set([r[0],r[1],r[2],0,o[0],o[1],o[2],0],24);const l=t.pivot??[0,0,0];u.set([l[0],l[1],l[2],t.rod??0],32),this.device.queue.writeBuffer(this.buffers.params,0,this.params);const g=new ArrayBuffer(m*n),b=new Float32Array(g);for(let a=0;a<n;a++)b[a*m/4+2]=(a+1)/n;this.device.queue.writeBuffer(this.buffers.passes,12*m,g)}schedule(e,n,r,o={}){const{n:i,p:t}=this,u=o.sweeps??t.sweeps,p=o.listEvery??t.listEvery,c=Math.ceil(i*i/256),s=Math.ceil(i/2*i/256);for(let f=0;f<e;f++){n("predict",c);for(let h=0;h<u;h++)for(let l=0;l<12;l++)n("edges",s,l);t.self&&(this.steps*e+f)%p===0&&(n("hashClear",this.hashSize/256),n("hashCount",c),n("scanBlocks",this.hashSize/256),n("scanSums",1),n("scatter",c),n("neighbours",c)),n("selfCollide",c),n("collide",c,12+f)}r&&n("publish",c)}advance(e,n,r,o,i=!0,t={}){const{device:u,p}=this,c=Math.min(P,Math.max(1,Math.ceil(e/p.hStep)));this.subs=c,this.writeParams(e,c,n,r,o,t);const s=u.createCommandEncoder(),f=s.beginComputePass(t.timer?{timestampWrites:{querySet:t.timer.querySet,beginningOfPassWriteIndex:t.timer.at,endOfPassWriteIndex:t.timer.at+1}}:void 0);this.schedule(c,(h,l,g=0)=>{f.setPipeline(this.pipelines[h]),f.setBindGroup(0,this.group,[g*m]),f.dispatchWorkgroups(l)},i,t),f.end(),u.queue.submit([s.finish()]),this.steps++,this.time+=e}async profile(e,n,r,o,i={}){const{device:t,p:u}=this,p=Math.min(P,Math.max(1,Math.ceil(e/u.hStep)));this.writeParams(e,p,n,r,o,i);const c=[];this.schedule(p,v=>c.push(v),!0,i);const s=c.length*2,f=t.createQuerySet({type:"timestamp",count:s}),h=t.createBuffer({size:s*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),l=t.createBuffer({size:s*8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),g=t.createCommandEncoder();let b=0;this.schedule(p,(v,w,x=0)=>{const y=g.beginComputePass({timestampWrites:{querySet:f,beginningOfPassWriteIndex:b,endOfPassWriteIndex:b+1}});b+=2,y.setPipeline(this.pipelines[v]),y.setBindGroup(0,this.group,[x*m]),y.dispatchWorkgroups(w),y.end()},!0,i),g.resolveQuerySet(f,0,s,h,0),g.copyBufferToBuffer(h,0,l,0,s*8),t.queue.submit([g.finish()]),await l.mapAsync(GPUMapMode.READ);const a=new BigUint64Array(l.getMappedRange().slice(0));l.destroy(),h.destroy(),f.destroy();const d={};return c.forEach((v,w)=>d[v]=(d[v]??0)+Number(a[2*w+1]-a[2*w])/1e6),this.steps++,this.time+=e,{subs:p,ms:d}}async read(){const{device:e,n}=this,r=n*n*16,o=e.createBuffer({size:r,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),i=e.createBuffer({size:r,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),t=e.createCommandEncoder();t.copyBufferToBuffer(this.buffers.old,0,o,0,r),t.copyBufferToBuffer(this.buffers.anchor,0,i,0,r),e.queue.submit([t.finish()]),await Promise.all([o.mapAsync(GPUMapMode.READ),i.mapAsync(GPUMapMode.READ)]);const u=new Float32Array(o.getMappedRange().slice(0)),p=new Float32Array(i.getMappedRange().slice(0));return o.destroy(),i.destroy(),{pos:u,anchor:p}}}export{q as W,U as c};
