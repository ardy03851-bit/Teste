import{n as Is,N as js,u as Ie,V as Ae,R as Ct,H as Zt,t as Pe,p as Gs,a as Vs,b as Vn,c as Ce,Q as $s,d as Hs,e as Qt,f as Jt,g as Ws,F as Rt,v as Be,h as Xs,L as Ys,i as Ks,j as $n,l as Zs,s as Qs,m as ms,k as Js,o as eo,W as to,A as no,C as Y,B as Hn,q as Te,M as en,D as Wn,T as so,r as Mt,w as Xn,S as tn,P as oo,O as ao,x as ro,y as io,z as co,E as Yn,G as lo,I as uo,J as gs,K as bs,U as vs,X as Kn,Y as ho,Z as fo}from"./three.webgpu-BTjuBFOM.js";const se=new $s,po=new Ce,mo=new Ce(1,0),go=new Ce(0,1);let nn;const bo=Rt(({input:f,threshold:e,smoothWidth:t})=>{const o=Zs(f.rgb),a=Qs(e,e.add(t),o);return ms(Be(0),f,a)});class vo extends js{static get type(){return"BloomNode"}constructor(e,t=1,o=0,a=0){super("vec4"),this.inputNode=e,this.strength=t.isNode?t:Ie(t),this.radius=o.isNode?o:Ie(o),this.threshold=a.isNode?a:Ie(a),this.smoothWidth=Ie(.01),this.bloomTintColors=[new Ae(1,1,1),new Ae(1,1,1),new Ae(1,1,1),new Ae(1,1,1),new Ae(1,1,1)],this._resolutionScale=.5,this.highPassFn=bo,this._renderTargetsHorizontal=[],this._renderTargetsVertical=[],this._nMips=5,this._renderTargetBright=new Ct(1,1,{depthBuffer:!1,type:Zt}),this._renderTargetBright.texture.name="UnrealBloomPass.bright",this._renderTargetBright.texture.generateMipmaps=!1;for(let n=0;n<this._nMips;n++){const i=new Ct(1,1,{depthBuffer:!1,type:Zt});i.texture.name="UnrealBloomPass.h"+n,i.texture.generateMipmaps=!1,this._renderTargetsHorizontal.push(i);const c=new Ct(1,1,{depthBuffer:!1,type:Zt});c.texture.name="UnrealBloomPass.v"+n,c.texture.generateMipmaps=!1,this._renderTargetsVertical.push(c)}this._compositeMaterial=null,this._highPassFilterMaterial=null,this._separableBlurMaterials=[],this._textureNodeBright=Pe(this._renderTargetBright.texture),this._textureNodeBlur0=Pe(this._renderTargetsVertical[0].texture),this._textureNodeBlur1=Pe(this._renderTargetsVertical[1].texture),this._textureNodeBlur2=Pe(this._renderTargetsVertical[2].texture),this._textureNodeBlur3=Pe(this._renderTargetsVertical[3].texture),this._textureNodeBlur4=Pe(this._renderTargetsVertical[4].texture),this._textureOutput=Gs(this,this._renderTargetsHorizontal[0].texture),this.updateBeforeType=Vs.FRAME}getTextureNode(){return this._textureOutput}setResolutionScale(e){return this._resolutionScale=e,this}getResolutionScale(){return this._resolutionScale}setSize(e,t){let o=Math.floor(e*this._resolutionScale),a=Math.floor(t*this._resolutionScale);this._renderTargetBright.setSize(o,a);for(let n=0;n<this._nMips;n++)this._renderTargetsHorizontal[n].setSize(o,a),this._renderTargetsVertical[n].setSize(o,a),this._separableBlurMaterials[n].invSize.value.set(1/o,1/a),o=Math.floor(o/2),a=Math.floor(a/2)}updateBefore(e){const{renderer:t}=e;nn=Vn.resetRendererState(t,nn);const o=t.getDrawingBufferSize(po);this.setSize(o.width,o.height),t.setRenderTarget(this._renderTargetBright),se.material=this._highPassFilterMaterial,se.name="Bloom [ High Pass ]",se.render(t);let a=this._renderTargetBright;for(let n=0;n<this._nMips;n++)se.material=this._separableBlurMaterials[n],this._separableBlurMaterials[n].colorTexture.value=a.texture,this._separableBlurMaterials[n].direction.value=mo,t.setRenderTarget(this._renderTargetsHorizontal[n]),se.name=`Bloom [ Blur Horizontal - ${n} ]`,se.render(t),this._separableBlurMaterials[n].colorTexture.value=this._renderTargetsHorizontal[n].texture,this._separableBlurMaterials[n].direction.value=go,t.setRenderTarget(this._renderTargetsVertical[n]),se.name=`Bloom [ Blur Vertical - ${n} ]`,se.render(t),a=this._renderTargetsVertical[n];t.setRenderTarget(this._renderTargetsHorizontal[0]),se.material=this._compositeMaterial,se.name="Bloom [ Composite ]",se.render(t),Vn.restoreRendererState(t,nn)}setup(e){const t=Hs(e.getSharedContext());this._highPassFilterMaterial=this._highPassFilterMaterial||new Qt,this._highPassFilterMaterial.contextNode=t,this._highPassFilterMaterial.fragmentNode=this.highPassFn({input:this.inputNode,threshold:this.threshold,smoothWidth:this.smoothWidth}),this._highPassFilterMaterial.name="Bloom_highPass",this._highPassFilterMaterial.needsUpdate=!0;const o=[6,10,14,18,22];for(let c=0;c<this._nMips;c++)this._separableBlurMaterials.push(this._getSeparableBlurMaterial(t,o[c]));const a=Jt([1,.8,.6,.4,.2]),n=Ws(this.bloomTintColors),i=Rt(()=>{const c=Qe(a.element(0),this.radius).mul(Be(n.element(0),1)).mul(this._textureNodeBlur0),p=Qe(a.element(1),this.radius).mul(Be(n.element(1),1)).mul(this._textureNodeBlur1),h=Qe(a.element(2),this.radius).mul(Be(n.element(2),1)).mul(this._textureNodeBlur2),b=Qe(a.element(3),this.radius).mul(Be(n.element(3),1)).mul(this._textureNodeBlur3),g=Qe(a.element(4),this.radius).mul(Be(n.element(4),1)).mul(this._textureNodeBlur4);return c.add(p).add(h).add(b).add(g).mul(this.strength)});return this._compositeMaterial=this._compositeMaterial||new Qt,this._compositeMaterial.contextNode=t,this._compositeMaterial.fragmentNode=i(),this._compositeMaterial.name="Bloom_comp",this._compositeMaterial.needsUpdate=!0,this._textureOutput}dispose(){super.dispose();for(let e=0;e<this._renderTargetsHorizontal.length;e++)this._renderTargetsHorizontal[e].dispose();for(let e=0;e<this._renderTargetsVertical.length;e++)this._renderTargetsVertical[e].dispose();this._renderTargetBright.dispose(),this._highPassFilterMaterial!==null&&this._highPassFilterMaterial.dispose(),this._compositeMaterial!==null&&this._compositeMaterial.dispose();for(let e=0;e<this._separableBlurMaterials.length;e++)this._separableBlurMaterials[e].dispose()}_getSeparableBlurMaterial(e,t){const o=[],a=t/3;for(let l=0;l<t;l++)o.push(.39894*Math.exp(-.5*l*l/(a*a))/a);const n=o[0],i=[],c=[];for(let l=1;l<t;l+=2){const s=o[l],S=l+1<t?o[l+1]:0,A=s+S;i.push((l*s+(l+1)*S)/A),c.push(A)}const p=Pe(null),h=Jt(i),b=Jt(c),g=Ie(new Ce),m=Ie(new Ce(.5,.5)),v=Xs(),y=l=>p.sample(l),x=Rt(()=>{const l=y(v).rgb.mul(n).toVar();return Ys({start:$n(0),end:$n(i.length),type:"int",condition:"<"},({i:s})=>{const S=b.element(s),A=m.mul(g).mul(h.element(s)),C=y(v.add(A)).rgb,_=y(v.sub(A)).rgb;l.addAssign(Ks(C,_).mul(S))}),Be(l,1)}),M=new Qt;return M.contextNode=e,M.fragmentNode=x(),M.name="Bloom_separable",M.needsUpdate=!0,M.colorTexture=p,M.direction=m,M.invSize=g,M}}const Qe=Rt(({factor:f,radius:e})=>{const t=Js(1.2).sub(f);return ms(f,t,e)},{factor:"float",radius:"float",return:"float"}),wo=(f,e,t,o)=>new vo(Is(f),e,t,o),yo=`// A sheet of cloth, n x n particles on a square grid, position based (XPBD, one Gauss-Seidel sweep per
// substep, many substeps). Every distance constraint of one kind and one colour touches each particle at
// most once, so a dispatch solves them all at once with no races:
//   kind 0/1  stretch, along x / along y          colour = first end's coordinate % 2
//   kind 2/3  shear, the two diagonals            colour = x % 2
//   kind 4/5  bend, skipping one, along x / y     colour = (coordinate / 2) % 2
// The sheet hangs from a few pins, each a small heavy body on an elastic cable. The cloth can never be
// further from a pin than it is across the flat sheet (long range attachments), which is what keeps a
// fine sheet from stretching like rubber; the pins feel the pull back, so they give when the sheet is
// pushed. Pushers are invisible solid shapes moving on given paths.

struct Params {
  n: u32, subs: u32, npush: u32, npin: u32,
  h: f32, d: f32, g: f32, damp: f32,
  aStretch: f32, aShear: f32, aBend: f32, air: f32,
  thick: f32, mu: f32, slack: f32, mass: f32,
  pinMass: f32, cableK: f32, pinDamp: f32, maxV: f32,
  feed: f32, pad0: f32, pad1: f32, pad2: f32,
  faceO: vec4f, // the face's field: origin (from the nose tip), cell
  faceD: vec4f, // and its size in cells
}

// one moving shape: centre and turn at the start and end of the frame; c0.w is its kind, size its measures
struct Pusher { c0: vec4f, c1: vec4f, q0: vec4f, q1: vec4f, size: vec4f }
// a pin: its particle (and grid place) and the cable's far end, anchor.w the cable's rest length
struct Pin { node: u32, gx: u32, gy: u32, pad: u32, anchor: vec4f }
struct Body { p: vec4f, v: vec4f }
struct Pass { kind: u32, color: u32, frac: f32, sub: u32 }

@group(0) @binding(0) var<storage, read_write> pos: array<vec4f>;
@group(0) @binding(1) var<storage, read_write> old: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> vel: array<vec4f>;
@group(0) @binding(3) var<uniform> P: Params;
@group(0) @binding(4) var<uniform> pass_: Pass;
@group(0) @binding(5) var<storage, read> pushers: array<Pusher>;
@group(0) @binding(6) var<storage, read> pins: array<Pin>;
@group(0) @binding(7) var<storage, read_write> bodies: array<Body>;
@group(0) @binding(8) var<storage, read_write> react: array<atomic<i32>>;
@group(0) @binding(9) var outPos: texture_storage_2d<rgba32float, write>;
@group(0) @binding(10) var outNor: texture_storage_2d<rgba32float, write>;
@group(0) @binding(11) var<storage, read_write> target_: array<vec4f>;
@group(0) @binding(12) var faceField: texture_3d<f32>;
@group(0) @binding(13) var faceSampler: sampler;
// the nap: which way the hairs lean, in the world; combed along the sheet's grid +y, never brushed
@group(0) @binding(14) var outNap: texture_storage_2d<rgba32float, write>;

const SCALE = 1e7; // reaction sums are fixed point, so they add up the same in any order
const MAX_PINS = 16u;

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

var<workgroup> wacc: array<atomic<i32>, 64>;

@compute @workgroup_size(256)
fn step(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_index) lid: u32) {
  if (lid < 64u) { atomicStore(&wacc[lid], 0); }
  workgroupBarrier();
  let n = P.n;
  let i = gid.x;
  if (i < n * n) {
    let p = old[i];
    if (p.w > 0.0) {
      var v = vel[i].xyz * P.damp;
      // air pushes back on the sheet's face, hardly on its edge
      let nn = normalOf(i);
      v -= nn * (dot(v, nn) * P.air);
      v.y -= P.g * P.h;
      // while recording a loop: drawn softly towards where it was at the start (vanishes once it repeats)
      if (P.feed > 0.0) {
        let tg = target_[i];
        v += (tg.xyz - p.xyz) * (P.feed * P.h);
      }
      let s = length(v);
      if (s > P.maxV) { v *= P.maxV / s; }
      var x = p.xyz + v * P.h;
      // never further from a pin than across the flat sheet; first, so the stretch and bend passes
      // after it mend whatever this tugs out of shape
      let gx = f32(i % n);
      let gy = f32(i / n);
      for (var j = 0u; j < P.npin; j++) {
        let pin = pins[j];
        let R = P.d * P.slack * length(vec2f(gx - f32(pin.gx), gy - f32(pin.gy)));
        let df = x - bodies[j].p.xyz;
        let dist = length(df);
        if (dist > R && dist > 1e-9) {
          let C = dist - R;
          let dir = df / dist;
          x -= dir * C;
          let r = dir * min(C, 1e-3) * SCALE;
          atomicAdd(&wacc[4u * j], i32(round(r.x)));
          atomicAdd(&wacc[4u * j + 1u], i32(round(r.y)));
          atomicAdd(&wacc[4u * j + 2u], i32(round(r.z)));
          atomicAdd(&wacc[4u * j + 3u], 1);
        }
      }
      pos[i] = vec4f(x, p.w);
    }
  }
  workgroupBarrier();
  if (lid < 4u * P.npin) {
    let v = atomicLoad(&wacc[lid]);
    if (v != 0) { atomicAdd(&react[lid], v); }
  }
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
  let C = len - rest;
  // compliance is given per unit of the particles' own inverse mass
  let dl = -C / (w * (1.0 + alpha));
  let corr = dv * (dl / len);
  pos[ia] = vec4f(pa.xyz + corr * pa.w, pa.w);
  pos[ib] = vec4f(pb.xyz - corr * pb.w, pb.w);
}

// one thread: the pins, as small bodies on springs, tied to each other by the sheet between them
@compute @workgroup_size(1)
fn pinStep() {
  let h = P.h;
  var before: array<vec3f, MAX_PINS>;
  var at: array<vec3f, MAX_PINS>;
  for (var j = 0u; j < P.npin; j++) {
    let b = bodies[j];
    let pin = pins[j];
    let rx = f32(atomicExchange(&react[4u * j], 0)) / SCALE;
    let ry = f32(atomicExchange(&react[4u * j + 1u], 0)) / SCALE;
    let rz = f32(atomicExchange(&react[4u * j + 2u], 0)) / SCALE;
    let count = f32(atomicExchange(&react[4u * j + 3u], 0));
    var v = b.v.xyz;
    let toA = pin.anchor.xyz - b.p.xyz;
    let dist = length(toA);
    let stretch = max(dist - pin.anchor.w, 0.0);
    v += toA * (P.cableK * stretch / (P.pinMass * dist) * h);
    v *= P.pinDamp;
    var p = b.p.xyz + v * h;
    // the sheet's pull: what the particles held back by this pin asked of it, shared by mass
    p += vec3f(rx, ry, rz) * (P.mass / (P.pinMass + count * P.mass));
    before[j] = b.p.xyz;
    at[j] = p;
  }
  // two pins are never further apart than across the sheet
  for (var it = 0; it < 4; it++) {
    for (var a = 0u; a < P.npin; a++) {
      for (var b = a + 1u; b < P.npin; b++) {
        let g = vec2f(f32(pins[a].gx) - f32(pins[b].gx), f32(pins[a].gy) - f32(pins[b].gy));
        let rest = length(g) * P.d * P.slack;
        let dv = at[a] - at[b];
        let len = length(dv);
        if (len > rest) {
          let corr = dv * (0.5 * (len - rest) / len);
          at[a] -= corr;
          at[b] += corr;
        }
      }
    }
  }
  for (var j = 0u; j < P.npin; j++) {
    bodies[j] = Body(vec4f(at[j], 0.0), vec4f((at[j] - before[j]) / h, 0.0));
    let node = pins[j].node;
    pos[node] = vec4f(at[j], 0.0);
    old[node] = vec4f(at[j], 0.0);
  }
}

fn turn(q: vec4f, v: vec3f) -> vec3f {
  let t = 2.0 * cross(q.xyz, v);
  return v + q.w * t + cross(q.xyz, t);
}
fn unturn(q: vec4f, v: vec3f) -> vec3f { return turn(vec4f(-q.xyz, q.w), v); }

fn shape(p: vec3f, kind: u32, s: vec4f) -> f32 {
  switch kind {
    case 1u: { return length(p) - s.x; } // ball
    case 2u: { // rod along y, round ended: a finger
      let q = vec3f(p.x, p.y - clamp(p.y, -s.y, s.y), p.z);
      return length(q) - s.x;
    }
    case 3u: { // rounded box
      let q = abs(p) - s.xyz;
      return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - s.w;
    }
    case 4u: { // ring in the xz plane
      let q = vec2f(length(p.xz) - s.x, p.y);
      return length(q) - s.y;
    }
    case 5u: { // egg: an ellipsoid (approximate distance)
      let k0 = length(p / s.xyz);
      let k1 = length(p / (s.xyz * s.xyz));
      return k0 * (k0 - 1.0) / max(k1, 1e-6);
    }
    case 6u: { // cone, round tipped, point up: s.x base radius, s.y height, s.z tip radius
      let q = vec2f(length(p.xz), p.y);
      let r1 = s.x;
      let r2 = s.z;
      let hh = s.y;
      let b = (r1 - r2) / hh;
      let a = sqrt(1.0 - b * b);
      let k = dot(q, vec2f(-b, a));
      if (k < 0.0) { return length(q) - r1; }
      if (k > a * hh) { return length(q - vec2f(0.0, hh)) - r2; }
      return dot(q, vec2f(a, b)) - r1;
    }
    case 7u: { // drum: upright cylinder, s.x radius, s.y half height, s.z edge rounding
      let q = vec2f(length(p.xz) - (s.x - s.z), abs(p.y) - (s.y - s.z));
      return min(max(q.x, q.y), 0.0) + length(max(q, vec2f(0.0))) - s.z;
    }
    case 8u: { // the face, s.x metres per field unit; looking along +z, nose tip at the origin
      let q = p / s.x;
      let size = P.faceD.xyz * P.faceO.w;
      let rel = q - P.faceO.xyz;
      let out = length(max(max(-rel, rel - size), vec3f(0.0)));
      let uvw = clamp(rel / size, vec3f(0.0), vec3f(1.0));
      let d = textureSampleLevel(faceField, faceSampler, uvw, 0.0).x;
      return (d + out) * s.x;
    }
    default: { return 1e9; }
  }
}

@compute @workgroup_size(256)
fn collide(@builtin(global_invocation_id) gid: vec3u) {
  let n = P.n;
  let i = gid.x;
  if (i < n * n) {
    let p = pos[i];
    let o = old[i];
    if (p.w > 0.0) {
      var x = p.xyz;
      let f1 = pass_.frac;
      let f0 = f1 - 1.0 / f32(P.subs);
      for (var k = 0u; k < P.npush; k++) {
        let s = pushers[k];
        let kind = u32(s.c0.w);
        if (kind == 0u) { continue; }
        let c = mix(s.c0.xyz, s.c1.xyz, f1);
        let q = normalize(mix(s.q0, s.q1, f1));
        let lp = unturn(q, x - c);
        let dd = shape(lp, kind, s.size);
        if (dd < P.thick) {
          let e = 1e-3;
          let gr = vec3f(
            shape(lp + vec3f(e, 0.0, 0.0), kind, s.size) - shape(lp - vec3f(e, 0.0, 0.0), kind, s.size),
            shape(lp + vec3f(0.0, e, 0.0), kind, s.size) - shape(lp - vec3f(0.0, e, 0.0), kind, s.size),
            shape(lp + vec3f(0.0, 0.0, e), kind, s.size) - shape(lp - vec3f(0.0, 0.0, e), kind, s.size));
          let gl = length(gr);
          if (gl > 1e-9) {
            var nw = turn(q, gr / gl);
            var pen = P.thick - dd;
            let cp = mix(s.c0.xyz, s.c1.xyz, f0);
            let qp = normalize(mix(s.q0, s.q1, f0));
            // where it was at the start of the substep, seen from the shape: if that was on the other
            // side, it has been pulled through (a thin finger, a tether's tug), so put it back on that side
            let lo = unturn(qp, o.xyz - cp);
            let dOld = shape(lo, kind, s.size);
            if (dOld > 0.0) {
              let go = vec3f(
                shape(lo + vec3f(e, 0.0, 0.0), kind, s.size) - shape(lo - vec3f(e, 0.0, 0.0), kind, s.size),
                shape(lo + vec3f(0.0, e, 0.0), kind, s.size) - shape(lo - vec3f(0.0, e, 0.0), kind, s.size),
                shape(lo + vec3f(0.0, 0.0, e), kind, s.size) - shape(lo - vec3f(0.0, 0.0, e), kind, s.size));
              let gol = length(go);
              if (gol > 1e-9) {
                let no = turn(q, go / gol);
                if (dot(no, nw) < 0.2) {
                  // the old surface point, carried with the shape, and the plane through it
                  let surf = c + turn(q, lo - (go / gol) * dOld);
                  nw = no;
                  pen = max(P.thick - dot(x - surf, no), 0.0);
                }
              }
            }
            x += nw * pen;
            // friction: how the shape's surface moved here this substep, against how the cloth did
            let carried = x - (cp + turn(qp, unturn(q, x - c)));
            let rel = (x - o.xyz) - carried;
            let tang = rel - nw * dot(rel, nw);
            let tl = length(tang);
            if (tl > 1e-12) { x -= tang * min(1.0, P.mu * pen / tl); }
          }
        }
      }
      pos[i] = vec4f(x, p.w);
      old[i] = vec4f(x, p.w);
      vel[i] = vec4f((x - o.xyz) / P.h, 0.0);
    } else {
      vel[i] = vec4f(0.0);
    }
  }
}

// once a frame: positions, and normals with how hollow the sheet is there (w), for drawing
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
  let nn = select(vec3f(0.0, 1.0, 0.0), cr / len, len > 1e-12);
  // the Laplacian against the normal: > 0 where the sheet curls towards its normal side
  var lap = vec3f(0.0);
  var cnt = 0.0;
  if (x > 0u && x < n - 1u) { lap += l + r - 2.0 * c; cnt += 1.0; }
  if (y > 0u && y < n - 1u) { lap += b + t - 2.0 * c; cnt += 1.0; }
  let hollow = select(0.0, dot(lap, nn) / (cnt * P.d), cnt > 0.0);
  textureStore(outPos, vec2u(x, y), vec4f(c, 1.0));
  textureStore(outNor, vec2u(x, y), vec4f(nn, hollow));
  // the nap in the world: combed along the grid's +y, so it turns only as the sheet does
  let tv = t - b;
  textureStore(outNap, vec2u(x, y), vec4f(select(vec3f(0.0, 0.0, 1.0), normalize(tv), length(tv) > 1e-9), 1.0));
}

// while recording a loop: keep this frame's sheet as the target for the same frame next period
@compute @workgroup_size(256)
fn keep(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= P.n * P.n) { return; }
  target_[i] = old[i];
}
`,B={size:2,density:1,substeps:24,gravity:9.81,damping:.4,air:3,stretch:0,shear:.5,bend:30,thick:.006,friction:.25,slack:1,pinMass:.25,cableK:80,pinDamping:25,maxSpeed:12},xo=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,Je=256,ko=12,ge=16,Mo=["step","edges","pinStep","collide","publish","keep"];class zo{n;d;pins;device;pipelines={};group;buffers;params=new ArrayBuffer(128);face;f32=new Float32Array(this.params);u32=new Uint32Array(this.params);pusherData=new Float32Array(ko*20);last=[];feed=0;steps=0;constructor(e,t,o,a,n,i,c){if(this.face=c,t%4)throw new Error("n must be a multiple of 4");this.device=e,this.n=t,this.pins=o,this.d=B.size/(t-1);const p=(C,_=xo)=>e.createBuffer({size:C,usage:_}),h=t*t;this.buffers={pos:p(h*16),old:p(h*16),vel:p(h*16),target:p(h*16),params:p(this.params.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),passes:p(Je*140,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),pushers:p(this.pusherData.byteLength),pins:p(ge*32),bodies:p(ge*32),react:p(ge*16)};const b=e.createShaderModule({code:yo});b.getCompilationInfo().then(C=>C.messages.forEach(_=>console.warn(`cloth.wgsl ${_.lineNum}:${_.linePos} ${_.message}`)));const g={visibility:GPUShaderStage.COMPUTE},m=(C,_,R=!1)=>({binding:C,...g,buffer:{type:_,hasDynamicOffset:R}}),v=C=>({binding:C,...g,storageTexture:{access:"write-only",format:"rgba32float",viewDimension:"2d"}}),y=e.createBindGroupLayout({entries:[m(0,"storage"),m(1,"storage"),m(2,"storage"),m(3,"uniform"),m(4,"uniform",!0),m(5,"read-only-storage"),m(6,"read-only-storage"),m(7,"storage"),m(8,"storage"),v(9),v(10),m(11,"storage"),{binding:12,...g,texture:{sampleType:"float",viewDimension:"3d"}},{binding:13,...g,sampler:{type:"filtering"}},v(14)]}),[x,M,l]=c.dims,s=e.createTexture({size:[x,M,l],dimension:"3d",format:"r16float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});e.queue.writeTexture({texture:s},c.data,{bytesPerRow:x*2,rowsPerImage:M},[x,M,l]);const S=e.createPipelineLayout({bindGroupLayouts:[y]});for(const C of Mo)this.pipelines[C]=e.createComputePipeline({layout:S,compute:{module:b,entryPoint:C}});const A=this.buffers;this.group=e.createBindGroup({layout:y,entries:[{binding:0,resource:{buffer:A.pos}},{binding:1,resource:{buffer:A.old}},{binding:2,resource:{buffer:A.vel}},{binding:3,resource:{buffer:A.params}},{binding:4,resource:{buffer:A.passes,size:16}},{binding:5,resource:{buffer:A.pushers}},{binding:6,resource:{buffer:A.pins}},{binding:7,resource:{buffer:A.bodies}},{binding:8,resource:{buffer:A.react}},{binding:9,resource:a.createView()},{binding:10,resource:n.createView()},{binding:11,resource:{buffer:A.target}},{binding:12,resource:s.createView()},{binding:13,resource:e.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"})},{binding:14,resource:i.createView()}]}),this.reset()}reset(){const{n:e,d:t,device:o}=this,a=B.size,n=B.density*a*a/(e*e),i=new Float32Array(e*e*4),c=new Set(this.pins.map(m=>m.gy*e+m.gx));for(let m=0;m<e;m++)for(let v=0;v<e;v++){const y=(m*e+v)*4;i[y]=v*t-a/2,i[y+1]=0,i[y+2]=m*t-a/2,i[y+3]=c.has(m*e+v)?0:1/n}o.queue.writeBuffer(this.buffers.pos,0,i),o.queue.writeBuffer(this.buffers.old,0,i),o.queue.writeBuffer(this.buffers.target,0,i),o.queue.writeBuffer(this.buffers.vel,0,new Float32Array(e*e*4));const p=new ArrayBuffer(ge*32),h=new Uint32Array(p),b=new Float32Array(p),g=new Float32Array(ge*8);this.pins.forEach((m,v)=>{h.set([m.gy*e+m.gx,m.gx,m.gy,0],v*8),b.set([...m.anchor,m.rest],v*8+4),g.set([m.gx*t-a/2,0,m.gy*t-a/2,0],v*8)}),o.queue.writeBuffer(this.buffers.pins,0,p),o.queue.writeBuffer(this.buffers.bodies,0,g),o.queue.writeBuffer(this.buffers.react,0,new Int32Array(ge*4)),this.steps=0,this.last=[]}writeParams(e,t){const{f32:o,u32:a,n}=this,i=B.substeps,c=e/i,p=B.density*B.size*B.size/(n*n);a.set([n,i,t,this.pins.length],0),o.set([c,this.d,B.gravity,Math.exp(-B.damping*c)],4),o.set([B.stretch,B.shear,B.bend,1-Math.exp(-B.air*(.12/B.density)*c)],8),o.set([B.thick,B.friction,B.slack,p],12),o.set([B.pinMass,B.cableK,Math.exp(-B.pinDamping*c),B.maxSpeed],16),o.set([this.feed,0,0,0],20),o.set([...this.face.origin,this.face.cell,...this.face.dims,0],24),this.device.queue.writeBuffer(this.buffers.params,0,this.params);const h=new ArrayBuffer(Je*(12+i)),b=new Uint32Array(h),g=new Float32Array(h);for(let m=0;m<6;m++)for(let v=0;v<2;v++)b.set([m,v],(2*m+v)*Je/4);for(let m=0;m<i;m++){const v=(12+m)*Je/4;g[v+2]=(m+1)/i,b[v+3]=m}this.device.queue.writeBuffer(this.buffers.passes,0,h)}advance(e,t,o=!0,a=!1){const{device:n,n:i}=this,c=this.last.length===t.length?this.last:t,p=this.pusherData;p.fill(0),t.forEach((y,x)=>{const M=c[x],l=M.kind===y.kind?M:y,s=l.q,S=s[0]*y.q[0]+s[1]*y.q[1]+s[2]*y.q[2]+s[3]*y.q[3]<0?-1:1;p.set([...l.c,y.kind,...y.c,0,...s,...y.q.map(A=>A*S),...y.size],x*20)}),n.queue.writeBuffer(this.buffers.pushers,0,p),this.writeParams(e,t.length),this.last=t.map(y=>({...y,c:[...y.c],q:[...y.q]}));const h=n.createCommandEncoder(),b=h.beginComputePass(),g=Math.ceil(i*i/256),m=Math.ceil(i/2*i/256),v=(y,x,M=0)=>{b.setPipeline(this.pipelines[y]),b.setBindGroup(0,this.group,[M*Je]),b.dispatchWorkgroups(x)};for(let y=0;y<B.substeps;y++){v("step",g);for(let x=0;x<12;x++)v("edges",m,x);v("pinStep",1),v("collide",g,12+y)}o&&v("publish",g),a&&v("keep",g),b.end(),n.queue.submit([h.finish()]),this.steps++}async read(){const{device:e,n:t}=this,o=t*t*16,a=e.createBuffer({size:o,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),n=e.createBuffer({size:ge*32,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),i=e.createCommandEncoder();i.copyBufferToBuffer(this.buffers.old,0,a,0,o),i.copyBufferToBuffer(this.buffers.bodies,0,n,0,ge*32),e.queue.submit([i.finish()]),await Promise.all([a.mapAsync(GPUMapMode.READ),n.mapAsync(GPUMapMode.READ)]);const c=new Float32Array(a.getMappedRange().slice(0)),p=new Float32Array(n.getMappedRange().slice(0));return a.destroy(),n.destroy(),{pos:c,bodies:p}}}const Po=120,To=33,Nt=62,mn=66,Lt=69,ws=74,ys=78,xs=79,dn=81,Zn=(f,e)=>[[0,Nt,1],[1,Nt,1],[2,mn,1],[3,Lt,1],[4,Lt,2],[6,dn,1],[7,dn,2],[9,e,1],[10,e,2]].map(([t,o,a])=>({at:f+t,midi:[o],dur:a})),hn=[...Zn(2,ys),...Zn(14,xs),{at:27,midi:[Nt,mn,Lt,ws],dur:4}],So={[Nt]:[-.03,.5,.15],[mn]:[.33,.15,.15],[Lt]:[.68,-.2,.15],[ws]:[-.38,.07,.12],[ys]:[-.06,-.24,.12],[xs]:[.15,-.45,.12],[dn]:[.39,-.69,.12]},ks=116.4,Ut=19.28,_o=+(134.68-ks).toFixed(3),Qn=f=>+(f-ks).toFixed(3),Et=62,fn=66,Ft=69,Bo=67,Ao=71,Co=73,rt=74,qt=76,sn=78,Uo=79,Eo=80,zt=81,Pt=83,et=86,qo=[[117.25,Et],[117.63,fn],[117.95,Ft],[118.31,rt,.61],[118.98,et],[119.42,et],[120.04,zt],[120.43,zt],[121.08,Et],[121.4,Et],[121.75,fn],[122.11,Ft],[122.41,rt],[123.05,et],[123.37,et],[123.97,Pt],[124.32,Pt],[124.96,qt,.24],[125.44,qt],[126.32,Uo],[126.85,Pt],[129.02,Eo],[129.38,zt],[129.7,sn],[130.97,et],[131.33,sn],[131.63,sn],[132.28,qt],[132.62,Pt],[133.26,zt],[133.66,rt,.36],[134.26,rt,.05]],Ro=[[131.63,[Bo,Ao,rt]],[132.62,[Ft,Co,qt]],[133.66,[Et,fn,Ft]]],Jn=[...qo.map(([f,e,t])=>({t:Qn(f),midi:[e],hold:t})),...Ro.map(([f,e])=>({t:Qn(f),midi:e,chord:!0}))].sort((f,e)=>f.t-e.t),Ms=[2,4,6,7,8,9,11,1];function No(f,e=0){const t=[.7096,-.7046],o=[.7046,.7096],a=f/Ms.length*Math.PI*2+e,n=[.12,-.08],i=-Math.cos(a)*.52,c=-Math.sin(a)*.52;return[n[0]+i*t[0]+c*o[0],n[1]+i*t[1]+c*o[1]]}const Tt=typeof location<"u"?new URLSearchParams(location.search).get("show"):null,G=Tt==="danube"||Tt==="beats"||Tt==="manual"?Tt:"waltz",Lo=G==="danube"?Po:96,gn=60/Lo,ue=G==="waltz"?Ut:(G==="danube"?To:32)*gn,es=typeof location<"u"?new URLSearchParams(location.search).get("lag"):null,Ve={lag:es!==null?Number(es):G==="waltz"?.39:0},Fo=G==="waltz"?1:gn,Do=[[0,0,225,22,.07],[1,0,315,16,.06],[1,1,45,4,.07],[0,1,135,10,.06],[.56,0,268,30,.05],[1,.52,2,-8,.06],[0,.62,180,-4,.06]],St=3.2;function Oo(f){const e=B.size;return Do.map(([t,o,a,n,i])=>{const c=Math.round(t*(f-1)),p=Math.round(o*(f-1)),h=(c/(f-1)-.5)*e,b=(p/(f-1)-.5)*e,g=a*Math.PI/180,m=n*Math.PI/180,v=[h+St*Math.cos(m)*Math.cos(g),St*Math.sin(m),b+St*Math.cos(m)*Math.sin(g)];return{gx:c,gy:p,anchor:v,rest:St-i}})}const Io=[[.19,.14,.12,.12,.12,.11,.1,.1,.12],[.07,.05,.04,.03,.02,.02,.02,.02,.03],[0,-.02,-.03,-.04,-.05,-.06,-.06,-.05,-.04],[-.06,-.08,-.09,-.1,-.11,-.11,-.11,-.11,-.09],[-.1,-.12,-.13,-.14,-.14,-.14,-.15,-.14,-.14],[-.1,-.14,-.15,-.16,-.16,-.17,-.17,-.16,-.14],[-.08,-.13,-.15,-.16,-.17,-.17,-.17,-.16,-.13],[-.05,-.11,-.13,-.15,-.16,-.16,-.15,-.14,-.11],[-.02,-.09,-.11,-.13,-.14,-.15,-.15,-.13,-.08]];function bn(f,e){const t=Math.min(Math.max((f/B.size+.5)*8,0),7.999),o=Math.min(Math.max((e/B.size+.5)*8,0),7.999),a=Math.floor(t),n=Math.floor(o),i=t-a,c=o-n,p=(h,b)=>Io[b][h];return(p(a,n)*(1-i)+p(a+1,n)*i)*(1-c)+(p(a,n+1)*(1-i)+p(a+1,n+1)*i)*c}const F=-.3;function ts(f){const e=[];for(const{at:t,x:o,z:a,lift:n,hold:i=1,up:c=.5,down:p=.5,yaw:h=0,tilt:b=0}of f){const g=t-c,m=e.length?e[e.length-1][0]:-1/0;if(m>g+1e-6)throw new Error(`pops overlap at beat ${t}`);m<g-1e-6&&e.push([g,o,F,a,h,b,"s"]),e.push([t,o,n,a,h,b,"o"]),i>0&&e.push([t+i,o,n,a,h,b,"s"]),e.push([t+i+p,o,F,a,h,b,"i"])}return e}const ns=[[-.54,.32],[-.18,.1],[.18,-.12],[.54,-.34]],ss=[.15,.3,.045,0],re=(f,e,t=.4,o={})=>({at:e,x:ns[f][0],z:ns[f][1],lift:t,...o}),je={hold:.5,up:.35,down:.35},jo=[...[0,1,2,3].map(f=>({kind:7,size:ss,top:ss[1],keys:ts([re(f,1+f),...f<3?[re(f,7-f,.4,f===0?{hold:2}:{hold:1})]:[],...f>0?[re(f,8,.46,{hold:1})]:[],...f===3?[re(3,16.5,.34,je),re(3,18.5,.34,je)]:[],...f===2?[re(2,17.5,.34,je),re(2,19.5,.34,je)]:[],...f===0?[re(0,23,.36,je)]:[],...f===3?[re(3,25,.36,je)]:[]].sort((e,t)=>e.at-t.at))})),{kind:1,size:[.28,0,0,0],top:.28,keys:[[9,-.25,F,.15,0,0,"s"],[11,-.25,.42,.15,0,0,"o"],[12,-.15,.34,.1,0,0,"c"],[13,-.05,.46,.03,0,0,"c"],[14,.05,.36,-.03,0,0,"c"],[15,.12,.44,-.08,0,0,"c"],[16,.15,F,-.1,0,0,"i"]]},{kind:3,size:[.15,.15,.15,.015],top:.26,tiltAxis:[1,0,1],keys:[[11.5,.36,F,-.42,0,54.7,"s"],[12,.36,.34,-.42,0,54.7,"o"],[13,.34,.36,-.4,40,54.7,"o"],[14,.32,.38,-.38,80,54.7,"o"],[15,.3,.38,-.36,120,54.7,"o"],[16,.3,F,-.36,130,54.7,"i"]]},{kind:4,size:[.25,.045,0,0],top:.045,keys:[[16,-.45,F,.4,0,0,"s"],[17,-.45,.24,.4,0,0,"o"],[18,-.44,.26,.39,0,0,"s"],[19,-.4,.3,.36,0,28,"o"],[20,-.4,F,.34,0,40,"i"]]},{kind:8,size:[.45,0,0,0],top:0,tiltAxis:[1,0,0],keys:[[20,0,-.4,.05,0,-72,"s"],[22,0,.33,.08,0,-72,"o"],[23,.03,.36,.07,14,-70,"o"],[24,-.03,.36,.08,-12,-74,"o"],[25,0,.38,.07,0,-64,"o"],[26,0,.36,.08,0,-72,"o"],[27.5,0,-.4,.05,0,-72,"i"]]},{kind:5,size:[.13,.22,.13,0],top:.2,tiltAxis:[1,0,0],keys:ts([{at:28,x:-.5,z:-.45,lift:.3,hold:.75,up:.5,down:.6,yaw:40,tilt:30}])}],zs=.06,Go=Object.entries(So).map(([f,[e,t,o]])=>{const a=hn.filter(h=>h.midi.includes(+f)).sort((h,b)=>h.at-b.at),n=[],i=(h,b,g)=>n.push([h,e,b,t,0,0,g]);let c=-1/0,p=0;for(const h of a){const b=h.midi.length>1,g=h.dur>=2,m=b||g?.42:.34,v=b?3.3:g?1:.12,y=b?.7:.4;h.at-c>1.3?(n.length&&i(c+p,F,"i"),i(h.at-y,F,"s")):i(c+(h.at-c)*.45,zs,"i"),i(h.at,m,"o"),i(h.at+v,b?.5:m,"s"),c=h.at+v,p=b?.7:.4}return i(c+p,F,"i"),{kind:7,size:[o,.3,.045,0],top:.3,keys:n}}),Vo=.35;function Ps(f){const e=[],t=Jn.map(a=>a.t);return{acts:Ms.map((a,n)=>{const i=[];for(const l of[-1,0,1])for(const s of Jn){const S=s.midi.filter(K=>K%12===a);if(!S.length)continue;const A=s.t+l*Ut,C=t.find(K=>K>s.t+.02)??t[0]+Ut,_={t:A,oct:Math.floor(Math.max(...S)/12)-1,chord:!!s.chord,gap:Math.min(C,_o)-s.t,ids:[`${s.t.toFixed(2)}:${a}`],cycle:l,hold:s.hold},R=i.find(K=>Math.abs(K.t-A)<.02);R?(R.oct=Math.max(R.oct,_.oct),R.chord||=_.chord,R.gap=Math.max(R.gap,_.gap),_.hold!==void 0&&(R.hold=Math.max(R.hold??0,_.hold)),R.ids.includes(_.ids[0])||R.ids.push(..._.ids)):i.push(_)}i.sort((l,s)=>l.t-s.t);const c=l=>l.ids.every(s=>f[s]?.mute),p=l=>{const s=l.ids.map(S=>f[S]?.hold).filter(S=>S!==void 0);return s.length?Math.max(...s):l.hold},h=i.filter(l=>!c(l)),b=[];let g=0;const m=(l,s,S)=>{const[A,C]=No(n,g);b.push([l,A,s,C,0,0,S])},v=.28,y=.3,x=l=>{const s=p(l),S=s!==void 0?s>=.3:l.gap>=.55;return{long:S,hold:s??(l.chord?l.gap>.9?1:.85:S?Math.min(l.gap-.3,2):.08)}};let M=-1/0;h.forEach((l,s)=>{const S=h[s+1];let{long:A,hold:C}=x(l);const _=l.chord?.4:.26+.07*(l.oct-4)+(A?.05:0),R=l.chord?.35:v;l.t-R-M>y+.05?(b.length&&m(M+y,F,"i"),g=0,m(l.t-R,F,"s")):m(M+(l.t-M)*.45,zs,"i"),m(l.t,_,"o"),S&&S.t-(l.t+C)<.15&&(C=Math.max(.05,S.t-l.t-.15)),(A||l.chord)&&(g+=Vo*C),m(l.t+C,_,"s"),M=l.t+C,l.cycle===0&&e.push({ids:l.ids,drum:n,t:l.t,hold:C,oct:l.oct,chord:l.chord,muted:!1,edited:l.ids.some(K=>f[K])})});for(const l of i)l.cycle===0&&c(l)&&e.push({ids:l.ids,drum:n,t:l.t,hold:x(l).hold,oct:l.oct,chord:l.chord,muted:!0,edited:!0});return b.length?m(M+y,F,"i"):(m(-1,F,"s"),m(Ut+1,F,"s")),{kind:7,size:[.13,.3,.045,0],top:.3,keys:b}}),notes:e}}const Ts=f=>f.map(e=>e.keys.map(([t,o,a,n,i,c,p])=>[t*Fo,o,bn(o,n)+a-e.top,n,i,c,p]));let ct=G==="waltz"?Ps({}):void 0,Dt=ct?ct.acts:G==="danube"?Go:G==="manual"?[]:jo,Ss=Ts(Dt);const $o=()=>ct?.notes??[];function Ho(f){G==="waltz"&&(ct=Ps(f),Dt=ct.acts,Ss=Ts(Dt))}function _s(f,e,t){const o=Math.hypot(...t)||1,a=e*Math.PI/360,n=[t[0]/o*Math.sin(a),t[1]/o*Math.sin(a),t[2]/o*Math.sin(a),Math.cos(a)],i=f*Math.PI/360,c=[0,Math.sin(i),0,Math.cos(i)];return[c[3]*n[0]+c[0]*n[3]+c[1]*n[2]-c[2]*n[1],c[3]*n[1]-c[0]*n[2]+c[1]*n[3]+c[2]*n[0],c[3]*n[2]+c[0]*n[1]-c[1]*n[0]+c[2]*n[3],c[3]*n[3]-c[0]*n[0]-c[1]*n[1]-c[2]*n[2]]}function on(f){const t=((f-Ve.lag)%ue+ue)%ue;return Dt.map((o,a)=>{const n=Ss[a],i=n[0][0],c=n[n.length-1][0];if(t<=i||t>=c)return{kind:0,c:[0,-3,0],q:[0,0,0,1],size:o.size};let p=0;for(;n[p+1][0]<t;)p++;const h=n[p],b=n[p+1],g=(t-h[0])/(b[0]-h[0]),m=b[0]-h[0];let v;if(b[6]==="c"){const y=(l,s)=>l<=0||l>=n.length-1?0:(n[l+1][s]-n[l-1][s])/(n[l+1][0]-n[l-1][0])*m,x=g*g,M=x*g;v=l=>(2*M-3*x+1)*h[l]+(M-2*x+g)*y(p,l)+(-2*M+3*x)*b[l]+(M-x)*y(p+1,l)}else{const y=b[6]==="o"?1-(1-g)**3:b[6]==="i"?g*g:g*g*(3-2*g);v=x=>h[x]+(b[x]-h[x])*y}return{kind:o.kind,c:[v(1),v(2),v(3)],q:_s(v(4),v(5),o.tiltAxis??[1,0,0]),size:o.size}})}const os=[[.55,()=>({kind:7,size:[.12+Math.random()*.05,.3,.045,0],top:.3,lift:.38,tilt:0,axis:[1,0,0]})],[.17,()=>{const f=.17+Math.random()*.07;return{kind:1,size:[f,0,0,0],top:f,lift:.36,tilt:0,axis:[1,0,0]}}],[.14,()=>({kind:3,size:[.14,.14,.14,.015],top:.25,lift:.34,tilt:54.7,axis:[1,0,1]})],[.14,()=>({kind:5,size:[.13,.22,.13,0],top:.22,lift:.34,tilt:0,axis:[1,0,0]})]];function Wo(){let f=Math.random();for(const[e,t]of os)if((f-=e)<=0)return t();return os[0][1]()}const as=6,an=2,Xo=30,_t=.85;class Yo{slots=[];press(e,t,o){if(this.slots.some(c=>c.id===e))return;let a=this.slots.findIndex(c=>!c.live);if(a<0&&this.slots.length<as&&(a=this.slots.length),a<0)return;const[n,i]=rs(t,o);this.slots[a]={...Wo(),id:e,x:n,z:i,tx:n,tz:i,h:F,v:0,yaw:Math.random()*360,live:!0}}move(e,t,o){const a=this.slots.find(n=>n.id===e);a&&([a.tx,a.tz]=rs(t,o))}release(e){const t=this.slots.find(o=>o.id===e);t&&(t.id=null)}get busy(){return this.slots.some(e=>e.live)}step(e){for(const t of this.slots){if(!t.live)continue;t.id!==null?(t.h+=(t.lift-t.h)*(1-Math.exp(-12*e)),t.v=0):(t.v+=Xo*e,t.h-=t.v*e,t.h<=F&&(t.live=!1));const o=1-Math.exp(-14*e);let a=(t.tx-t.x)*o,n=(t.tz-t.z)*o;const i=Math.hypot(a,n);i>an*e&&(a*=an*e/i,n*=an*e/i),t.x+=a,t.z+=n}}pushers(){const e=[];for(let t=0;t<as;t++){const o=this.slots[t];o?.live?e.push({kind:o.kind,c:[o.x,bn(o.x,o.z)+o.h-o.top,o.z],q:_s(o.yaw,o.tilt,o.axis),size:o.size}):e.push({kind:0,c:[0,-3,0],q:[0,0,0,1],size:[.1,0,0,0]})}return e}}function rs(f,e){return[Math.max(-_t,Math.min(_t,f)),Math.max(-_t,Math.min(_t,e))]}class Ko{constructor(e,t){this.beat=e,this.period=t}beat;period;volume=.6;muted=!1;ctx;master;bus;last=0;get started(){return this.ctx?.state==="running"}start(){if(this.ctx){this.ctx.resume();return}this.ctx=new AudioContext,{master:this.master,bus:this.bus}=this.graph(this.ctx),this.setVolume(),this.ctx.resume()}graph(e){const t=e.createGain(),o=e.createDynamicsCompressor();o.threshold.value=-14,o.ratio.value=3,t.connect(o).connect(e.destination);const a=Math.round(e.sampleRate*3),n=e.createBuffer(2,a,e.sampleRate);for(let h=0;h<2;h++){const b=n.getChannelData(h);for(let g=0;g<a;g++)b[g]=(Math.random()*2-1)*Math.exp(-g/e.sampleRate*2.6)}const i=e.createConvolver();i.buffer=n;const c=e.createGain();c.gain.value=.32;const p=e.createGain();return p.connect(t),p.connect(i).connect(c).connect(t),{master:t,bus:p}}async renderWav(e=1,t=48e3){const o=new OfflineAudioContext(2,Math.ceil(t*(e*this.period+2.5)),t),{master:a,bus:n}=this.graph(o);a.gain.value=this.volume;for(let g=0;g<e;g++)for(const m of hn)this.play(m,o,n,m.at*this.beat+g*this.period);const i=await o.startRendering(),c=i.getChannelData(0),p=i.getChannelData(1),h=new DataView(new ArrayBuffer(44+c.length*4)),b=(g,m)=>[...m].forEach((v,y)=>h.setUint8(g+y,v.charCodeAt(0)));b(0,"RIFF"),h.setUint32(4,36+c.length*4,!0),b(8,"WAVEfmt "),h.setUint32(16,16,!0),h.setUint16(20,1,!0),h.setUint16(22,2,!0),h.setUint32(24,t,!0),h.setUint32(28,t*4,!0),h.setUint16(32,4,!0),h.setUint16(34,16,!0),b(36,"data"),h.setUint32(40,c.length*4,!0);for(let g=0;g<c.length;g++)h.setInt16(44+g*4,Math.max(-1,Math.min(1,c[g]))*32767,!0),h.setInt16(46+g*4,Math.max(-1,Math.min(1,p[g]))*32767,!0);return new Blob([h.buffer],{type:"audio/wav"})}dispose(){this.ctx?.close()}setVolume(){this.master&&(this.master.gain.value=this.muted?0:this.volume)}update(e){const t=this.last;if(this.last=e,!(!this.started||e<=t||e-t>.25))for(const o of hn){const a=o.at*this.beat,n=Math.floor((e-a)/this.period),i=a+n*this.period;i>t&&i<=e&&this.play(o,this.ctx,this.bus,this.ctx.currentTime+.005)}}play(e,t,o,a){const n=e.midi.length>1,i=e.dur*this.beat*(e.dur>=2?.95:.8),c=(p,h)=>this.voice(t,o,p,a,i,h,n);for(const p of e.midi)c(p,n?.2:.34);n&&(c(e.midi[0]-12,.22),c(e.midi[0]-24,.16))}voice(e,t,o,a,n,i,c){const p=440*2**((o-69)/12),h=c?.09:.012,b=c?1.6:.18,g=a+n+b,m=e.createGain();m.gain.setValueAtTime(0,a),m.gain.linearRampToValueAtTime(i,a+h),m.gain.setTargetAtTime(i*.62,a+h,.18),m.gain.setTargetAtTime(0,a+n,b/4);const v=e.createBiquadFilter();v.type="lowpass",v.Q.value=.8,v.frequency.setValueAtTime(Math.min(p*7,12e3),a),v.frequency.setTargetAtTime(Math.min(p*(c?2.5:3.2),9e3),a+h,.25),v.connect(m).connect(t);const y=e.createOscillator();y.frequency.value=5.4;const x=e.createGain();x.gain.setValueAtTime(0,a),x.gain.setTargetAtTime(n>.6?7:0,a+.3,.25),y.connect(x);const M=[],l=(s,S,A,C)=>{const _=e.createOscillator();_.type=s,_.frequency.value=S,_.detune.value=A,x.connect(_.detune);const R=e.createGain();R.gain.value=C,_.connect(R).connect(v),M.push(_)};l("sawtooth",p,-6,.5),l("sawtooth",p,6,.5),l("triangle",p/2,0,.22);for(const s of[...M,y])s.start(a),s.stop(g+.1)}}class is{constructor(e,t){this.url=e,this.period=t}url;period;volume=.8;muted=!1;ctx;gain;buf;src;base=0;pos0=0;rate=1;lastT=NaN;still=0;get started(){return this.ctx?.state==="running"&&!!this.buf}start(){if(this.ctx){this.ctx.resume();return}const e=new AudioContext;this.ctx=e,this.gain=e.createGain(),this.gain.connect(e.destination),this.setVolume(),e.resume(),fetch(this.url).then(t=>t.arrayBuffer()).then(t=>e.decodeAudioData(t)).then(t=>this.buf=t)}setVolume(){this.gain&&(this.gain.gain.value=this.muted?0:this.volume)}dispose(){this.ctx?.close()}stop(){this.src?.stop(),this.src?.disconnect(),this.src=void 0}play(e){this.stop();const t=this.ctx,o=t.createBufferSource();o.buffer=this.buf,o.loop=!0,o.loopStart=0,o.loopEnd=this.buf.duration,o.connect(this.gain),this.rate=1,this.base=t.currentTime+.01,this.pos0=e,o.start(this.base,e),this.src=o}update(e,t=!1){const o=e===this.lastT;if(this.lastT=e,this.still=o?this.still+1:0,!this.started||t||this.still>6){this.stop();return}const a=this.period,n=(e%a+a)%a;if(!this.src)return this.play(n);const i=this.ctx.currentTime,c=((this.pos0+Math.max(0,i-this.base)*this.rate)%a+a)%a;let p=n-c;if(p>a/2&&(p-=a),p<-a/2&&(p+=a),Math.abs(p)>.25)return this.play(n);const h=Math.min(1.08,Math.max(.92,1+p*.8));Math.abs(h-this.rate)>.003&&(this.pos0=c,this.base=i,this.rate=h,this.src.playbackRate.setValueAtTime(h,i))}}const Zo=so,{abs:Qo,attribute:Bt,cameraPosition:cs,clamp:Se,cos:be,cross:ls,dot:O,exp:rn,float:E,Fn:ie,hash:us,If:Jo,Discard:ea,int:ta,ivec2:cn,length:na,log2:sa,max:I,mix:ce,mx_fractal_noise_float:ds,normalize:le,pass:oa,pow:_e,screenCoordinate:tt,screenUV:hs,select:$,sin:fs,smoothstep:nt,sqrt:At,texture:ln,textureLoad:st,uniform:k,uniformArray:ps,varying:ot,vec2:at,vec3:D,vec4:Ge}=Zo,ve=new URLSearchParams(location.search),q=Number(ve.get("n")??320);ve.has("sub")&&(B.substeps=Number(ve.get("sub")));const it={c:{cloth:"#f1ece6",through:"#f7e0d2",deep:"#c8483e",transmit:.5,wrap:.25,sheen:.8,forward:1,key:1.7,keyColor:"#fff1e0",keyUp:30,keyTurn:170,keySpot:1,keySpotR:.7,keySpotX:-.3,keySpotY:-.4,back:.6,backColor:"#ff8c7a",backUp:-50,backTurn:300,backSpot:.6,backSpotR:1,sky:"#4a5470",skyLight:.03,hollow:9,offset:3,fade:.02,soft:40,cable:"#0b0b0c",background:"#08090a",clouds:.08,bloom:.2,vignette:1,grain:.03,exposure:1,fov:30,camUp:33.9,camTurn:44.8,dist:4,camX:.213,camY:-.184,camZ:.008,debug:0,grade:.75,ink:"#140a1c",low:"#5a1a34",mid:"#d8735e",high:"#fff2dc",white:1.25,stops:4.5,contrast:1.6,iri:0,tipColor:"#2a1650",sideColor:"#3fd0c0",rainbow:.5,bands:1.2,hue:0,tilt:1.2,fibre:.8,fibreSharp:40},d:{cloth:"#f1ece6",through:"#e8dcf0",deep:"#8a3c9a",transmit:.5,wrap:.3,sheen:.25,forward:1,key:2.2,keyColor:"#fff6ee",keyUp:26,keyTurn:170,keySpot:.7,keySpotR:1,keySpotX:-.1,keySpotY:.1,back:.35,backColor:"#ffe9dc",backUp:-50,backTurn:300,backSpot:.4,backSpotR:1.1,sky:"#5a6270",skyLight:.05,hollow:8,offset:3,fade:.02,soft:40,cable:"#a39fb8",background:"#08090a",clouds:.09,bloom:.25,vignette:1,grain:.03,exposure:1,fov:30,camUp:33.9,camTurn:44.8,dist:4,camX:.213,camY:-.184,camZ:.008,debug:0,grade:0,ink:"#120a10",low:"#6a1d2a",mid:"#e08a6a",high:"#fff4e8",white:1,stops:6,contrast:1,iri:1,tipColor:"#3a1f7a",sideColor:"#2aa89a",rainbow:.45,bands:2,hue:0,tilt:.8,fibre:.45,fibreSharp:40}},pn=ve.get("look")??"c",d={...it[pn]??it.c};function aa(f){const{device:e}=f.backend;if(!e)return;const t=e.createShaderModule.bind(e),o=(a,n,i)=>`.${n["xyzw".indexOf(i)]}`;e.createShaderModule=a=>t({...a,code:a.code.replace(/\.([xyzw]{2,4})\.([xyzw])\b/g,o)})}const un=f=>{const e=new uo(f,f);return e.format=gs,e.type=bs,e.minFilter=e.magFilter=vs,e.generateMipmaps=!1,e},ra=async({wrap:f,canvas:e,width:t,height:o,pixelRatio:a})=>{const n=new to({canvas:e,antialias:!1});n.setPixelRatio(Math.min(a,Number(ve.get("dpr")??1.5))),n.setSize(t,o),n.toneMapping=no,await n.init(),aa(n);const i=n.backend;if(!i.device)throw new Error("the cloth needs WebGPU");const c=un(q),p=un(q),h=un(q);n.initTexture(c),n.initTexture(p),n.initTexture(h);const b=Oo(q),m={...await(await fetch("face.json")).json(),data:new Uint16Array(await(await fetch("face.sdf")).arrayBuffer())},v=new zo(i.device,q,b,i.get(c).texture,i.get(p).texture,i.get(h).texture,m),y=1/60,x={t:0,f:0,frame:0,pause:!1,ms:0,warm:3,feed:0,feedFor:1.5},M=Math.round(ue/y),l=r=>{for(let u=0;u<r*60;u++)v.advance(y,on(0),!1)};l(x.warm);const s={cloth:k(new Y),through:k(new Y),deep:k(new Y),transmit:k(1),sheen:k(1),sky:k(new Y),skyLight:k(1),hollow:k(1),cable:k(new Y),bg:k(new Y),clouds:k(0),vignette:k(0),grain:k(0),frame:k(0),debug:k(0,"int"),offset:k(0),fade:k(0),soft:k(0),wrap:k(0),forward:k(0),grade:k(0),ink:k(new Y),low:k(new Y),mid:k(new Y),high:k(new Y),white:k(1),stops:k(6),contrast:k(1),iri:k(0),tipColor:k(new Y),sideColor:k(new Y),rainbow:k(0),bands:k(1),hue:k(0),tilt:k(1),fibre:k(0),fibreSharp:k(40)},S=new Hn,A=new Float32Array(q*q*2);for(let r=0;r<q;r++)for(let u=0;u<q;u++)A.set([u,r],(r*q+u)*2);const C=new Uint32Array((q-1)*(q-1)*6);let _=0;for(let r=0;r<q-1;r++)for(let u=0;u<q-1;u++){const w=r*q+u;(u+r)%2?C.set([w,w+q,w+1,w+1,w+q,w+q+1],_):C.set([w,w+q,w+q+1,w,w+q+1,w+1],_),_+=6}S.setAttribute("position",new Te(new Float32Array(q*q*3),3)),S.setAttribute("cell",new Te(A,2)),S.setIndex(new Te(C,1));const R=()=>cn(Bt("cell","vec2")),K=ie(()=>st(c,R()).xyz),Bs=ie(()=>st(p,R())),As=ie(()=>st(h,R())),lt=2048,Ue=1.75,Ot=2*Ue/lt,vn=()=>{const r=new Ct(lt,lt,{type:bs,format:gs,depthBuffer:!0});return r.texture.minFilter=r.texture.magFilter=vs,r.texture.generateMipmaps=!1,r},wn=()=>{const r={dir:k(new Ae(0,1,0)),view:k(new Kn),vp:k(new Kn),near:k(.1),far:k(12),color:k(new Y),spot:k(0),spotAt:k(new Ce),spotR:k(1)},u=new ho(-Ue,Ue,Ue,-Ue,.1,12),w=vn(),z=vn(),P=ae=>r.view.mul(Ge(ae,1)).z.negate().sub(r.near).div(r.far.sub(r.near)),T=ae=>{const V=new en({side:Wn});V.toneMapped=!1;const te=ot(K(),"vLightPos");return V.positionNode=K(),V.colorNode=ie(()=>{const X=P(te);if(ae){const ne=st(w.texture,cn(tt.xy)).x;Jo(X.lessThanEqual(ne.add(E(.003).div(r.far.sub(r.near)))),()=>{ea()})}return Ge(X,0,0,1)})(),V},j=new tn,L=new tn,N=new Mt(S,T(!1)),U=new Mt(S,T(!0));N.frustumCulled=U.frustumCulled=!1,j.add(N),L.add(U);let W=!0;return{L:r,aim:(ae,V,te,X,ne,Q,He=0,We=0)=>{const he=ae*Math.PI/180,fe=V*Math.PI/180;r.dir.value.set(Math.cos(he)*Math.cos(fe),Math.sin(he),Math.cos(he)*Math.sin(fe)).normalize(),u.position.copy(r.dir.value).multiplyScalar(6),u.up.set(0,1,0),Math.abs(r.dir.value.y)>.99&&u.up.set(0,0,1),u.lookAt(0,0,0),u.updateMatrixWorld(),u.updateProjectionMatrix(),r.view.value.copy(u.matrixWorldInverse),r.vp.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),r.near.value=u.near,r.far.value=u.far,r.color.value.set(X).multiplyScalar(te),r.spot.value=ne,r.spotR.value=Q;const pe=new Ae(He,0,We).applyMatrix4(u.matrixWorldInverse);r.spotAt.value.set(pe.x,pe.y),W=te>0},render:()=>{W&&(n.setRenderTarget(w),n.clear(),n.render(j,u),n.setRenderTarget(z),n.clear(),n.render(L,u))},shade:(ae,V,te,X)=>{const ne=r.dir,Q=O(te,ne),He=V.mul($(O(V,ne).greaterThan(0),E(1),E(-1))),We=At(I(E(1).sub(O(V,ne).pow(2)),0)),he=ae.add(He.mul(E(Ot).mul(s.offset).mul(We.add(.25)))),fe=r.vp.mul(Ge(he,1)),pe=at(fe.x.mul(.5).add(.5),fe.y.mul(-.5).add(.5)),xe=P(he),Fe=r.far.sub(r.near),bt=At(I(E(1).sub(Q.mul(Q)),0)).div(I(Qo(Q),.2)),vt=E(.004).add(E(Ot*2.5).mul(bt)).div(Fe),ke=E(0).toVar(),Xe=I(xe.sub(ln(w.texture,pe).x),0).mul(Fe),Wt=Se(Xe.mul(s.soft).add(1.5),1.5,14),wt=us(tt.x.floor().add(tt.y.floor().mul(2311))).mul(6.2832),De=vt.add(E(Ot).mul(Wt).mul(bt).div(Fe)),Me=s.fade.div(Fe),me=10;for(let kt=0;kt<me;kt++){const Fs=Math.sqrt((kt+.5)/me),jn=wt.add(kt*2.39996),Gn=pe.add(at(be(jn),fs(jn)).mul(Wt.mul(Fs/lt))),Ds=ln(w.texture,Gn).x,Os=ln(z.texture,Gn).x;ke.addAssign(nt(0,Me,xe.sub(Ds).sub(De)).add(nt(0,Me,xe.sub(Os).sub(De))))}ke.divAssign(me);const Oe=s.through.mul(s.transmit),Ye=_e(s.deep.mul(s.transmit),D(ke)),Ke=Se(Q.add(s.wrap).div(s.wrap.add(1)),0,1),Ze=Se(Q.negate().add(s.wrap).div(s.wrap.add(1)),0,1),yt=_e(I(O(X,ne.negate()),0),4).mul(s.forward).add(1),xt=s.cloth.mul(Ke),Dn=Oe.mul(Ze).mul(yt),Xt=le(ne.add(X)),Yt=At(I(E(1).sub(O(te,Xt).pow(2)),1e-4)),ze=E(.45),Rs=E(2).add(E(1).div(ze)).mul(_e(Yt,E(1).div(ze))).div(6.2832),On=I(O(te,X),.001),Kt=I(Q,0),Ns=Rs.div(E(4).mul(On.add(Kt).sub(On.mul(Kt)))).mul(Kt).mul(s.sheen),In=fe.xy.mul(Ue).sub(r.spotAt),Ls=ce(E(1),rn(O(In,In).div(r.spotR.mul(r.spotR)).negate()),r.spot);return{light:xt.add(Dn).add(Ns).mul(Ye).mul(r.color).mul(Ls),occ:ke,ndl:Q}},layer1:w,layer2:z,cam:u}},we=wn(),ut=wn(),It=new en({side:Wn}),yn=ot(K(),"vClothPos"),xn=ot(Bs(),"vClothNor"),Cs=ot(As(),"vClothNap");It.positionNode=K(),It.colorNode=ie(()=>{const r=le(xn.xyz),u=$(O(r,cs.sub(yn)).greaterThan(0),E(1),E(-1)),w=r.mul(u).toVar(),z=yn,P=le(cs.sub(z));w.assign(le(w.add(P.mul(I(O(w,P).negate().add(.05),0)))));const T=we.shade(z,r,w,P),j=ut.shade(z,r,w,P),L=I(xn.w.mul(u),0),N=rn(L.mul(s.hollow).negate()),U=w.y.mul(.5).add(.5),W=s.through.mul(s.transmit),Vt=s.sky.mul(s.skyLight).mul(s.cloth.mul(U).add(W.mul(E(1).sub(U)))).mul(N),$t=T.light.add(j.light).mul(ce(E(1),N,.5)).add(Vt),Ht=Cs.xyz,ae=Ht.sub(w.mul(O(Ht,w))),V=le(w.add(ae.mul(s.tilt))),te=Se(O(P,V),0,1),X=te.mul(s.bands).add(s.hue).mul(6.2832),ne=D(be(X),be(X.sub(2.0944)),be(X.add(2.0944))).mul(.5).add(.5),Q=ce(s.tipColor,s.sideColor,nt(.15,.95,E(1).sub(te))),He=ce(Q,Q.mul(ne).mul(2.2),s.rainbow),We=I(O(s.cloth,D(.2126,.7152,.0722)),.05),he=we.L.dir,fe=le(he.add(P)),pe=O(V,fe),xe=X.add(3.1416),Fe=ce(D(1),D(be(xe),be(xe.sub(2.0944)),be(xe.add(2.0944))).mul(.5).add(.5),s.rainbow),bt=_e(At(I(E(1).sub(pe.mul(pe)),0)),s.fibreSharp).mul(nt(-.1,.3,T.ndl)).mul(rn(T.occ.mul(-2.5))).mul(s.fibre),vt=ce($t,$t.mul(He).div(We),s.iri).add(we.L.color.mul(Fe).mul(bt).mul(s.iri)),ke=I(O(vt,D(.2126,.7152,.0722)),1e-5),Xe=Se(sa(ke.div(s.white)).div(s.stops).add(1),0,1),wt=_e(Xe,s.contrast).div(_e(Xe,s.contrast).add(_e(E(1).sub(Xe),s.contrast))).mul(3),De=Se(wt.floor(),0,2),Me=wt.sub(De),me=De.lessThan(.5),Oe=De.greaterThan(1.5),Ye=$(me,s.ink,$(Oe,s.low,s.ink)),Ke=$(me,s.ink,$(Oe,s.mid,s.low)),Ze=$(me,s.low,$(Oe,s.high,s.mid)),yt=$(me,s.mid,$(Oe,s.high,s.high)),xt=Me.mul(Me),Xt=I(Ke.mul(2).add(Ze.sub(Ye).mul(Me)).add(Ye.mul(2).sub(Ke.mul(5)).add(Ze.mul(4)).sub(yt).mul(xt)).add(Ke.mul(3).sub(Ye).sub(Ze.mul(3)).add(yt).mul(xt.mul(Me))).mul(.5),D(0)).mul(I(ke.div(s.white),1)),Yt=ce(vt,Xt,s.grade),ze=s.debug;return Ge($(ze.equal(1),D(T.occ.mul(.5)),$(ze.equal(2),D(N),$(ze.equal(3),D(T.ndl.mul(.5).add(.5)),$(ze.equal(4),D(j.occ.mul(.5)),Yt)))),1)})();const kn=new Mt(S,It);kn.frustumCulled=!1;const ye=6,Ee=new Hn,dt=[],Mn=[],zn=[],Pn=[];b.forEach((r,u)=>{const w=dt.length;for(let z=0;z<2;z++)for(let P=0;P<ye;P++)dt.push(u),Mn.push(z),zn.push(P/ye*Math.PI*2);for(let z=0;z<ye;z++){const P=w+z,T=w+(z+1)%ye;Pn.push(P,P+ye,T,T,P+ye,T+ye)}}),Ee.setAttribute("position",new Te(new Float32Array(dt.length*3),3)),Ee.setAttribute("cid",new Te(new Float32Array(dt),1)),Ee.setAttribute("ct",new Te(new Float32Array(Mn),1)),Ee.setAttribute("ca",new Te(new Float32Array(zn),1)),Ee.setIndex(Pn);const Us=ps(b.map(r=>new Xn(r.gx,r.gy,0,0))),Es=ps(b.map(r=>new Xn(...r.anchor,0))),jt=new en,Tn=ot(D(0,1,0),"vCableN");jt.positionNode=ie(()=>{const r=ta(Bt("cid","float")),u=Us.element(r),w=st(c,cn(u.xy)).xyz,z=Es.element(r).xyz,P=le(z.sub(w)),T=le(ls(P,D(.3,1,.1))),j=ls(P,T),L=Bt("ca","float"),N=T.mul(be(L)).add(j.mul(fs(L)));Tn.assign(N);const U=Bt("ct","float");return ce(w,z,U).add(N.mul(ce(E(.0035),E(.005),U)))})(),jt.colorNode=ie(()=>{const r=we.L.dir,u=I(O(le(Tn),r),0).mul(.25).add(.04);return Ge(s.cable.add(D(u.mul(.15))),1)})();const Sn=new Mt(Ee,jt);Sn.frustumCulled=!1;const Gt=new tn;Gt.add(kn,Sn),Gt.backgroundNode=ie(()=>{const r=hs,u=ds(D(r.mul(at(2.2,1.6)),.3),5,2,.55,1).mul(.5).add(.5),w=ds(D(r.mul(at(5,3.5)).add(u),1.7),4,2,.5,1).mul(.5).add(.5),z=nt(1.4,0,na(r.sub(at(.25,.05)))),P=u.mul(w).mul(z).mul(s.clouds);return s.bg.add(D(P))})();const J=new oo(d.fov,t/o,.05,50),H=new ao(J,e);H.target.set(0,.05,0),H.enableDamping=!0,H.update();const _n=new ro(n),Bn=oa(Gt,J,{samples:4}).getTextureNode("output"),An=wo(Bn,.35,.4,.75);_n.outputNode=ie(()=>{const r=Bn.add(An).toVar(),u=hs.sub(.5),w=E(1).sub(O(u,u).mul(s.vignette).mul(1.6)),z=us(tt.x.floor().add(tt.y.floor().mul(1931)).add(s.frame.mul(7919))).sub(.5).mul(s.grain);return Ge(r.rgb.mul(Se(w,0,1)).add(z),1)})();const qe=(r=!1)=>{if(we.aim(d.keyUp,d.keyTurn,d.key,d.keyColor,d.keySpot,d.keySpotR,d.keySpotX,d.keySpotY),ut.aim(d.backUp,d.backTurn,d.back,d.backColor,d.backSpot,d.backSpotR),s.cloth.value.set(d.cloth),s.through.value.set(d.through),s.deep.value.set(d.deep),s.transmit.value=d.transmit,s.sheen.value=d.sheen,s.sky.value.set(d.sky),s.skyLight.value=d.skyLight,s.hollow.value=d.hollow,s.cable.value.set(d.cable),s.bg.value.set(d.background),s.clouds.value=d.clouds,s.vignette.value=d.vignette,s.grain.value=d.grain,s.debug.value=d.debug,An.strength.value=d.bloom,n.toneMappingExposure=d.exposure,J.fov=d.fov,r){H.target.set(d.camX,d.camY,d.camZ);const u=d.camUp*Math.PI/180,w=d.camTurn*Math.PI/180;J.position.set(Math.cos(u)*Math.cos(w),Math.sin(u),Math.cos(u)*Math.sin(w)).multiplyScalar(d.dist).add(H.target),J.lookAt(H.target)}s.offset.value=d.offset,s.fade.value=d.fade,s.soft.value=d.soft,s.wrap.value=d.wrap,s.forward.value=d.forward,s.grade.value=d.grade,s.ink.value.set(d.ink),s.low.value.set(d.low),s.mid.value.set(d.mid),s.high.value.set(d.high),s.white.value=d.white,s.stops.value=d.stops,s.contrast.value=d.contrast,s.iri.value=d.iri,s.tipColor.value.set(d.tipColor),s.sideColor.value.set(d.sideColor),s.rainbow.value=d.rainbow,s.bands.value=d.bands,s.hue.value=d.hue,s.tilt.value=d.tilt,s.fibre.value=d.fibre,s.fibreSharp.value=d.fibreSharp,J.updateProjectionMatrix()};qe(!0);const de=ve.get("cam")?.split(",").map(Number);de&&de.length>=3&&de.every(Number.isFinite)&&([d.camUp,d.camTurn,d.dist]=de,de.length>=4&&(d.fov=de[3]),de.length>=7&&([d.camX,d.camY,d.camZ]=de.slice(4,7)),qe(!0));const Re=ve.has("dev"),Z=new io({title:Re?"Controls":"cloth"}),qs={look:pn in it?pn:"c"};if(Z.add(qs,"look",{"c, graded":"c","d, iridescent":"d"}).name("look").onChange(r=>{Object.assign(d,it[r]),qe(!0),Z.controllersRecursive().forEach(u=>u.updateDisplay())}),Z.add({show:G},"show",{"waltz, recording":"waltz","danube, synth":"danube","beats, silent":"beats","manual, by hand":"manual"}).onChange(r=>{const u=new URL(location.href);u.searchParams.set("show",r),location.href=u.toString()}),Re){Z.add(B,"density",.04,2,.01).name("weight kg/m²");const r=d,u=[["cloth",["cloth","through","deep","transmit","wrap","sheen","forward","hollow"]],["key light",["key","keyColor","keyUp","keyTurn","keySpot","keySpotR","keySpotX","keySpotY"]],["back light",["back","backColor","backUp","backTurn","backSpot","backSpotR"]],["grade",["grade","ink","low","mid","high","white","stops","contrast"]],["nap (iridescent)",["iri","tipColor","sideColor","rainbow","bands","hue","tilt","fibre","fibreSharp"]],["camera",["camUp","camTurn","dist","fov","camX","camY","camZ"],!0],["sky and print",["sky","skyLight","background","clouds","cable","exposure","bloom","vignette","grain"]],["layers (shadow tuning)",["offset","fade","soft","debug"]]],w={grade:[0,1,.01],white:[.1,4,.01],stops:[2,12,.1],contrast:[.5,3,.01],iri:[0,1,.01],rainbow:[0,1,.01],bands:[0,4,.01],hue:[0,1,.01],tilt:[0,3,.01],fibre:[0,3,.01],fibreSharp:[2,200,1]},z=new Set;for(const[T,j,L]of u){const N=Z.addFolder(T);(T.startsWith("layers")||T.startsWith("sky"))&&N.close();for(const U of j){if(!(U in r))continue;z.add(U);const W=w[U];(typeof r[U]=="string"?N.addColor(r,U):W?N.add(r,U,...W):N.add(r,U)).onChange(()=>qe(!!L))}}for(const T of Object.keys(d))z.has(T)||(typeof r[T]=="string"?Z.addColor(r,T):Z.add(r,T)).onChange(()=>qe());const P=Z.addFolder("physics").close();for(const T of Object.keys(B))T!=="density"&&P.add(B,T);P.add({restart:()=>(v.reset(),l(x.warm),x.t=0,x.f=0)},"restart"),P.add(x,"feed",0,400)}const ht=Re?new co:void 0;ht&&document.body.appendChild(ht.dom);const Ne=document.createElement("div");Ne.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);padding:8px 12px;border-radius:6px;background:#000c;color:#fff;font:12px/1.4 ui-monospace,monospace;white-space:pre;pointer-events:none;opacity:0;transition:opacity .3s;z-index:10",document.body.appendChild(Ne);let Cn=0;const Un=(r,u=4e3)=>{Ne.textContent=r,Ne.style.opacity="1",clearTimeout(Cn),Cn=window.setTimeout(()=>Ne.style.opacity="0",u)},En=r=>{Ve.lag=Math.round(Math.min(.8,Math.max(-.4,r))*1e3)/1e3;const u=new URL(location.href);u.searchParams.set("lag",String(Ve.lag)),history.replaceState(null,"",u),Z.controllersRecursive().forEach(w=>w.updateDisplay()),Un(`shapes ${Math.round(Ve.lag*1e3)} ms behind the sound   ([ earlier, ] later, shift x5)`,2500)},qn=r=>{if(!Re||r.metaKey||r.ctrlKey||r.altKey||r.target?.closest?.("input,textarea,select"))return;if(r.code==="BracketLeft"||r.code==="BracketRight"){G!=="beats"&&En(Ve.lag+(r.code==="BracketRight"?1:-1)*(r.shiftKey?.05:.01));return}if(r.key!=="c")return;const u=(U,W)=>Math.round(U*10**W)/10**W,w=J.position.clone().sub(H.target),z=w.length();d.camUp=u(Math.asin(w.y/z)*180/Math.PI,1),d.camTurn=u((Math.atan2(w.z,w.x)*180/Math.PI+360)%360,1),d.dist=u(z,3);const P=H.target.toArray().map(U=>u(U,3));[d.camX,d.camY,d.camZ]=P;const T=[d.camUp,d.camTurn,d.dist,d.fov,...P].join(","),j=new URL(location.href);j.searchParams.set("cam",T),history.replaceState(null,"",j);const L=`cam=${T}  (camUp ${d.camUp}, camTurn ${d.camTurn}, dist ${d.dist}, fov ${d.fov}, target ${P.join(", ")})`;console.log(`cloth camera: ${L}`),Z.controllersRecursive().forEach(U=>U.updateDisplay());const N=U=>Un(`${U?"copied":"saved (copy from the address bar)"}: ${L}`);navigator.clipboard?.writeText(L).then(()=>N(!0),()=>N(!1))??N(!1)};window.addEventListener("keydown",qn);const ee=G==="danube"?new Ko(gn,ue):G==="waltz"?new is("waltz.flac",ue):void 0,Le=document.createElement("div"),ft=()=>{ee?.start(),Le.remove()};if(ee){Le.textContent="click for sound",Le.style.cssText="position:fixed;left:50%;top:20px;transform:translateX(-50%);padding:6px 12px;border-radius:6px;background:#0008;color:#fffc;font:12px/1.4 ui-monospace,monospace;pointer-events:none;z-index:10",document.body.appendChild(Le),window.addEventListener("pointerdown",ft),window.addEventListener("keydown",ft);const r=Z.addFolder("sound");r.add(ee,"volume",0,1,.01).onChange(()=>ee.setVolume()),r.add(ee,"muted").onChange(()=>ee.setVolume()),Re&&r.add(Ve,"lag",-.4,.8,.005).name("shapes lag s ([ ])").onChange(u=>En(u)),r.open(),Re&&(Le.textContent="click for sound  ·  [ ] shapes earlier / later")}if(G==="waltz"){const r=await fetch("waltz-edits.json",{cache:"no-store"}).then(u=>u.ok?u.json():{}).catch(()=>({}));Ho(r)}const oe=G==="manual"?new Yo:void 0,Rn=new fo,Nn=(r,u)=>{const w=e.getBoundingClientRect();Rn.setFromCamera(new Ce((r.clientX-w.left)/w.width*2-1,-((r.clientY-w.top)/w.height)*2+1),J);const{origin:z,direction:P}=Rn.ray;if(P.y>-1e-4)return;let[T,j,L]=[0,0,0];for(let U=0;U<4;U++){const W=(j-z.y)/P.y;T=z.x+P.x*W,L=z.z+P.z*W,j=bn(T,L)}const N=B.size/2;return u&&(Math.abs(T)>N||Math.abs(L)>N)?void 0:[T,L]},$e=document.createElement("div"),Ln=r=>{if(r.button!==0)return;const u=Nn(r,!0);u&&(oe.press(r.pointerId,...u),$e.remove())},Fn=r=>{const u=Nn(r,!1);u&&oe.move(r.pointerId,...u)},pt=r=>oe.release(r.pointerId);oe&&(H.mouseButtons={LEFT:-1,MIDDLE:Yn.DOLLY,RIGHT:Yn.ROTATE},H.touches={ONE:-1,TWO:lo.DOLLY_ROTATE},e.addEventListener("pointerdown",Ln),window.addEventListener("pointermove",Fn),window.addEventListener("pointerup",pt),window.addEventListener("pointercancel",pt),$e.textContent="press on the sheet, drag, let go",$e.style.cssText="position:fixed;left:50%;top:20px;transform:translateX(-50%);padding:6px 12px;border-radius:6px;background:#0008;color:#fffc;font:12px/1.4 ui-monospace,monospace;pointer-events:none;z-index:10",document.body.appendChild($e));const mt=()=>{x.f++,x.t=x.f*y;const r=x.f%M,u=(M-r)*y,w=Math.min(Math.max(1-u/x.feedFor,0),1);v.feed=x.f>M?x.feed*w*w:0,oe&&oe.step(y),v.advance(y,oe?oe.pushers():on(x.t),!0,r===0)};if(Object.assign(window,{__cloth:{key:we,backLight:ut,presets:it,look:d,physics:B,state:x,sim:v,refresh:qe,tick:mt,camera:J,controls:H,renderer:n,pushersAt:on,music:ee,period:ue,waltzNotes:$o,touch:oe}}),console.log(`cloth: ${q}x${q} particles, ${B.substeps} substeps, period ${ue} s`),ve.has("loop")){const r=i.device;for(let u=0;u<M;u++)mt(),u%60===0&&await r.queue.onSubmittedWorkDone()}let gt=0;f.render=({playhead:r,recording:u,deltaTime:w})=>{if(!x.pause)if(u){let z=(Math.round(r*M)-x.f%M+M)%M;for(;z-- >0;)mt()}else gt=Math.min(gt+w/1e3,2*y),gt>=y*.99&&(gt-=y,mt());ee instanceof is?ee.update(x.t,u||x.pause):ee?.update(x.t),H.update(),s.frame.value=x.frame%1024,n.setClearColor(16777215,1),we.render(),ut.render(),n.setRenderTarget(null),n.setClearColor(0,1),_n.render(),ht?.update(),x.frame++},f.resize=({width:r,height:u})=>{J.aspect=r/u,J.updateProjectionMatrix(),n.setSize(r,u)},f.unload=()=>{n.dispose(),H.dispose(),Z.destroy(),ht?.dom.remove(),Ne.remove(),window.removeEventListener("keydown",qn),Le.remove(),window.removeEventListener("pointerdown",ft),window.removeEventListener("keydown",ft),ee?.dispose(),$e.remove(),e.removeEventListener("pointerdown",Ln),window.removeEventListener("pointermove",Fn),window.removeEventListener("pointerup",pt),window.removeEventListener("pointercancel",pt)}},ia={mode:"webgpu",pixelRatio:window.devicePixelRatio,animate:!0,duration:ue*1e3+1e3/240,exportFps:60,framesFormat:["webm"]};eo(ra,ia);
