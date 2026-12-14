import{s as Pt,n as St,b as At,P as Ot,W as Tt,O as It,S as Bt,g as _t,f as Ut,M as Ct,D as Gt,d as Ft,V as st,p as Lt}from"./shade-free-D7Zeq-ID.js";import{l as Et,K as it}from"./load-CxwXObnv.js";const Pe=`struct Frame {
  viewProj: mat4x4f,
  eye: vec4f,            // in the world
  size: vec4f,           // pixels, and how many pixels a unit is at distance 1
  spin: vec4f,           // how far the cluster has turned; the thread turns less and less above: from y, to y; fibre width
  misc: vec4f,           // the loop's angle; the lens: how wide it opens, what it is focused on
}
struct Shape { centre: vec4f, x: vec4f, y: vec4f, z: vec4f, abp: vec4f }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<uniform> shapes: array<Shape, 4>;

// the thread is held at the top and turns with the cluster at the bottom
fn angleAt(y: f32) -> f32 { return frame.spin.x * smoothstep(frame.spin.y, frame.spin.z, y); }
fn turn(p: vec3f, a: f32) -> vec3f { let c = cos(a); let s = sin(a); return vec3f(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }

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

// the blur's radius in pixels at depth w: nearer than the focus negative
fn blurAt(w: f32) -> f32 { return clamp(frame.misc.y * frame.size.z * (1.0 / frame.misc.z - 1.0 / w), -frame.misc.w, frame.misc.w); }
`,Rt=`// every stretch between two control points is a ribbon turned to the eye, never drawn thinner than a
// pixel: a thinner fibre is drawn a pixel wide and that much fainter
struct Kind { first: u32, n: u32, points: u32, knots: u32, codeFirst: u32, own: u32, count: u32, perCocoon: u32 }
@group(1) @binding(0) var<uniform> kind: Kind;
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
  let g = kind.first + i * kind.points + j;
  var o: Out;
  if (kind.perCocoon > 0u) {
    // on the far side of its cocoon
    let c = shapes[i / kind.perCocoon].centre.xyz;
    let m = points[kind.first + i * kind.points + kind.points / 2u].xyz;
    if (dot(normalize(m - c), normalize(turn(frame.eye.xyz, -angleAt(m.y)) - m)) < -0.34) {
      o.clip = vec4f(0.0, 0.0, -1.0, 1.0);
      return o;
    }
  }
  // a smooth curve through the control points, the one Cycles draws
  let b = points[g];
  let c = points[g + 1u];
  let a = points[g - select(0u, 1u, j > 0u)].xyz;
  let d = points[g + select(1u, 2u, j + 2u < kind.points)].xyz;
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
  let angle = angleAt(p.y);
  let clip = frame.viewProj * vec4f(turn(p, angle), 1.0);
  let along = frame.viewProj * vec4f(turn(w, angle), 0.0);
  let way = (along.xy * clip.w - clip.xy * along.w) * frame.size.xy;
  let across = normalize(vec2f(-way.y, way.x) + vec2f(1e-12, 0.0));
  o.wide = 2.0 * mix(b.w, c.w, t) * frame.spin.w * frame.size.z / clip.w;
  o.blur = blurAt(clip.w);
  let half = max(o.wide, 1.0) * 0.5 + 0.5;
  o.across = side * half;
  o.clip = vec4f(clip.xy + across * side * half * 2.0 / frame.size.xy * clip.w, clip.zw);
  let l = lit[g];
  let m = lit[g + 1u];
  o.light = mix(vec3f(unpack2x16float(l.x), unpack2x16float(l.y).x), vec3f(unpack2x16float(m.x), unpack2x16float(m.y).x), t);
  return o;
}

struct Ink { @location(0) light: vec4f, @location(1) soft: vec4f }

@fragment
fn fragment(o: Out) -> Ink {
  let a = clamp(max(o.wide, 1.0) * 0.5 + 0.5 - abs(o.across), 0.0, 1.0) * min(o.wide, 1.0);
  return Ink(vec4f(o.light * a, a), vec4f(o.blur * a, a, 0.0, a));
}
`,w=64,G=32,Z=Math.PI*2,L=(r,i,l)=>{const o=Math.min(1,Math.max(0,(l-r)/(i-r)));return o*o*(3-2*o)},Le=(r,i,l)=>{let o=Math.imul(r,2376512323)^Math.imul(i,3625334849)^Math.imul(l,3407524639)|0;return o^=o>>>15,o=Math.imul(o,2221713035),o^=o>>>16,(o>>>0)/4294967296},fe=(r,i,l,o,f,m=1e6)=>{const[t,x,p]=[Math.floor(r),Math.floor(i),Math.floor(l)],a=z=>z*z*(3-2*z),[u,d,y]=[a(r-t),a(i-x),a(l-p)],P=(z,B)=>(z%B+B)%B;let I=0;for(let z=0;z<8;z++){const[B,X,j]=[z&1,z>>1&1,z>>2];I+=Le(P(t+B,o),P(x+X,m),P(p+j,f))*(B?u:1-u)*(X?d:1-d)*(j?y:1-y)}return I},jt=r=>(r+.5)/w*Z,Dt=r=>(.5-(r+.5)/G)*Math.PI,ye=(r,i)=>[Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)],be=(r,i)=>{for(let l=0;l<G;l++)for(let o=0;o<w;o++)r.set(i(jt(o),Dt(l),o,l),(l*w+o)*4)},qt=(r,i)=>{const l=[];for(let o=0;o<G;o+=4){const f=(.5-(o+2)/G)*Math.PI;if(!(f<-.62))for(let m=0;m<w;m+=4){const t=[0,0,0];for(let p=0;p<4;p++)for(let a=0;a<4;a++)for(let u=0;u<3;u++)t[u]+=r[((o+p)*w+m+a)*4+u]/16;const x=i*Math.cos(f)*(4/w)*Z*(4/G)*Math.PI;t[0]+t[1]+t[2]>1e-4&&l.push({dir:ye((m+2)/w*Z,f),colour:[t[0]*x,t[1]*x,t[2]*x]})}}return l},Nt=()=>{const r={day:1,path:1};return{duration:24,look:{motion:"to and fro",sway:9,air:.018,bloom:.05,exposure:1.15,lens:.05},gain:{light:.22,seen:.5},at:(i,l)=>{const o=i%1*1.42-.2,f=(-11+60*Math.sin(Math.PI*Math.min(1,Math.max(0,o))))*(Math.PI/180)*(o<0||o>1,1)-.5*(o<0?-o:o>1?o-1:0),m=(196+150*L(.05,1,o)*1*r.path)*(Math.PI/180),t=L(-.16,.1,f)*L(0,.05,i%1)*(1-L(.95,1,i%1)),x=L(0,.6,f),p=ye(m,f),a=[1,.36+.5*x,.1+.72*x],u=r.day*t*(.95+.35*x)*(1-.35*L(.4,.7,o)),d=L(-.3,0,f)*L(0,.05,i%1)*(1-L(.95,1,i%1));be(l,(I,z)=>{const B=ye(I,z),X=Math.max(0,B[0]*p[0]+B[1]*p[1]+B[2]*p[2]),j=Math.exp(-((z/.22)**2)),ce=L(-.15,.5,z),le=.006+.16*x*t,me=d*(.9*X**26+.25*X**5*j+.1*j*X),he=L(-.5,-.05,z);return[he*(le*.45*ce+a[0]*me+.02*d*j),he*(le*.65*ce+a[1]*me+.013*d*j),he*(le*ce*1.1+a[2]*me+.016*d*j+.006),1]});const y=[];for(let I=0;I<7;I++){const[z,B]=I===6?[0,0]:[Math.cos(I/6*Z)*.05,Math.sin(I/6*Z)*.05],X=Math.max(f+B,-.5);y.push({dir:ye(m+z,X),colour:a.map(j=>j*u/7)})}const P=.16*(1-.85*t);return y.push({dir:ye(2.45,.75),colour:[.62*P,.78*P,P]}),y},gui:i=>{i.add(r,"day",0,3).name("sun")}}},ct={fire:(r,i)=>be(i,(l,o,f,m)=>{const t=.75+.25*fe(0,0,r*60,1,60)+.2*fe(3,1,r*140,8,140),x=.18+.55*fe(f/w*10,4,r*22,10,22)**1.6*(.6+.4*Math.max(0,-Math.cos(l))),p=fe(f/w*20,m*.25+r*96,r*24,20,24,96),a=(o+.5)/(x+.25),u=o<-.55?0:Math.max(0,1.25-a*.95)*(.35+1.1*p)*t,d=Math.max(0,Math.cos(l-1.15))**2*1.5+Math.max(0,Math.cos(l-3.75))**3*1.2,y=.05*L(0,1,o)*Math.max(0,Math.cos(l+1.1));return[2.8*d*u**1.3+y*.45,.85*d*u**2.1+y*.6,.14*d*u**3.4+y,1]}),city:(r,i)=>{be(i,(o,f)=>[.006,.008,.014+.01*Math.exp(-((f/.3)**2)),1]);for(let o=0;o<15;o++){const f=o%2?1:-1,m=1+(o%3===0?1:0),t=((Le(o,1,0)+f*m*r)%1+1)%1*w,x=G*(.56+.07*Le(o,2,0));for(let p=-5;p<=5;p++)for(let a=-2;a<=2;a++){const u=Math.floor(t)+p,d=Math.hypot((u+.5-t)/1.7,(Math.floor(x)+a+.5-x)/.9),y=Math.exp(-d*d)*(f>0?9:4.5),P=((Math.floor(x)+a)*w+(u%w+w)%w)*4;(f>0?[1,.93,.8]:[1,.06,.03]).forEach((I,z)=>i[P+z]+=I*y)}}[[.18,.36,5,2,[.1,.75,1]],[.36,.28,4,5,[1,.12,.5]],[.63,.32,6,3,[1,.55,.12]],[.82,.38,4,4,[.35,1,.45]],[.5,.2,3,3,[.55,.3,1]]].forEach(([o,f,m,t,x],p)=>{const a=L(.45,.6,fe(p*3,2,r*(7+p),99,7+p))*(.8+.2*Math.sign(Math.sin(r*Z*(40+8*p))));for(let u=0;u<t;u++)for(let d=0;d<m;d++)x.forEach((y,P)=>i[((Math.floor(f*G)+u)*w+(Math.floor(o*w)+d)%w)*4+P]+=y*a*4.5)})},aurora:(r,i)=>be(i,(l,o,f)=>{let[m,t,x]=[.004,.008,.016];for(let a=0;a<3;a++){const u=.15+.28*a+.22*Math.sin(l*(2+a)+Z*r*(a%2?1:-1)+a*2)+.12*Math.sin(l*(3+2*a)-Z*r*2+a),d=o-u,y=.35+.9*fe(f/w*(16+8*a),a,r*18,16+8*a,18),P=(d>0?Math.exp(-d*3.2):Math.exp(d*16))*y*.8,I=L(.15,.7,d);m+=P*(.08+.5*I),t+=P*(1-.75*I),x+=P*(.35+.45*I)}const p=.06+1.25*Math.max(0,-Math.cos(l-.5))**1.5;return o<-.2?[0,.002,.004,1]:[m*p*1.5,t*p,x*p*1.2,1]}),sea:(r,i)=>be(i,(l,o)=>{const f=Math.cos(o)/(Math.sin(Math.max(o,.05))+.25),[m,t]=[Math.sin(l)*f*2.6,Math.cos(l)*f*2.6];let x=0;for(let u=0;u<3;u++)x+=Math.abs(Math.sin(m*(1.3+u*.7)+Math.sin(t*1.7+Z*r*(2+u))*1.2+Z*r*(u+1)));const p=Math.max(0,1-x/1.7)**2*26*L(.1,.75,o)*(.15+Math.max(0,-Math.cos(l+.9))),a=.03+.22*L(-.4,1.3,o);return o<-.55?[0,.01,.02,1]:[.05*a+.75*p,.42*a+p,.8*a+.95*p,1]})},Vt=()=>{const r={film:"fire",webcam:()=>{},file:()=>{},light:1,behind:1},i={light:.42,seen:.32},l=document.createElement("video");Object.assign(l,{muted:!0,loop:!0,playsInline:!0});const o=new OffscreenCanvas(w,G).getContext("2d",{willReadFrequently:!0});let f=!1;return r.webcam=async()=>{l.srcObject=await navigator.mediaDevices.getUserMedia({video:{width:320,height:180}}),await l.play(),f=!0},r.file=()=>{const m=Object.assign(document.createElement("input"),{type:"file",accept:"video/*"});m.onchange=async()=>{m.files?.[0]&&(l.srcObject=null,l.src=URL.createObjectURL(m.files[0]),await l.play(),f=!0)},m.click()},{duration:12,look:{motion:"to and fro",sway:12,air:.016,bloom:.04,exposure:1.15,lens:.05},gain:i,at:(m,t)=>{if(i.light=.42*r.light,i.seen=.32*r.behind,f&&l.readyState>=2){o.drawImage(l,0,G*.08,w,G*.66);const{data:x}=o.getImageData(0,0,w,G);for(let p=0;p<w*G*4;p++)t[p]=1.6*(x[p]/255)**2.2}else ct[r.film]((m%1+1)%1,t);return[]},gui:m=>{m.add(r,"film",Object.keys(ct)).onChange(()=>f=!1),m.add(r,"webcam").name("your camera"),m.add(r,"file").name("a video file"),m.add(r,"light",0,3),m.add(r,"behind",0,3).name("seen behind"),Object.assign(window,{__film:r})}}},Wt={sun:Nt,film:Vt},Ht=`// What lies off the focus is spread over a disc, each half-size pixel by its own amount. The blur of a pixel
// is that of the silk in it, not of the black behind: \`soft\` holds blur x cover and cover.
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

fn blurOf(s: vec2f) -> f32 { return s.x / max(s.y, 1e-3); }

// colour, and the blur's radius in half-size pixels (nearer than the focus: negative)
@fragment
fn half_(o: Out) -> @location(0) vec4f {
  let own = textureSampleLevel(soft, smp, o.uv, 0.0).xy;
  // black beside a hair takes the hair's, so that averaging the two later doesn't make the hair sharper
  let t = 1.0 / vec2f(textureDimensions(soft));
  var round = own * 2.0;
  for (var i = 0; i < 4; i++) {
    let s = vec2f(f32(i & 1) * 2.0 - 1.0, f32(i >> 1) * 2.0 - 1.0);
    round += textureSampleLevel(soft, smp, o.uv + s * t * 2.0, 0.0).xy + 0.5 * textureSampleLevel(soft, smp, o.uv + s * t * 5.0, 0.0).xy;
  }
  let b = select(0.0, mix(blurOf(round), blurOf(own), smoothstep(0.2, 0.9, own.y)), round.y > 1e-3);
  return vec4f(textureSampleLevel(sharp, smp, o.uv, 0.0).rgb, b * 0.5);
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
  let gap = 64.0 * (1.0 - smoothstep(0.2, 0.9, textureSampleLevel(soft, smp, o.uv, 0.0).y));
  var sum = vec3f(0.0);
  var cover = 0.0;
  var all = 0.0;
  for (var i = 0; i < COUNT; i++) {
    let t = (f32(i) + 0.5) / f32(COUNT);
    let r = pow(t, INWARD) * most;
    let area = 2.0 * r * most * INWARD * pow(t, INWARD - 1.0) / f32(COUNT);
    let a = f32(i) * 2.39996323;
    // from a copy as coarse as the taps are far apart, or a hair would come out as many
    let c = textureSampleLevel(sharp, smp, o.uv + vec2f(cos(a), sin(a)) * r / lens.size.xy, log2(max(1.0, 1.5 * sqrt(area))));
    var b = abs(c.w);
    // what is behind doesn't spill over what is sharp in front
    if (c.w > mid.w) { b = min(b, abs(mid.w) * 2.0 + gap); }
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
  let b = abs(blurOf(textureSampleLevel(soft, smp, o.uv, 0.0).xy)) * 0.5;
  // a wide tent: half-size pixels don't show
  let t = 1.0 / vec2f(textureDimensions(spread));
  var s = vec4f(0.0);
  for (var i = 0; i < 4; i++) { s += 0.25 * textureSampleLevel(spread, smp, o.uv + (vec2f(f32(i & 1), f32(i >> 1)) - 0.5) * t, 0.0); }
  return vec4f(c * (1.0 - s.a) * (1.0 - smoothstep(0.35, 0.8, b)) + s.rgb, 1.0);
}
`,Kt=`  let n = i / kind.perCocoon;
  let s = shapes[n];
  let v = p - s.centre.xyz;
  let r = length(v);
  let d = v / r;
  if (dot(d, view) < -0.4) { return; }                 // the far side of its cocoon: hidden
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
  let c = run_on(&x);
`,lt=`// the light at every control point of every fibre of a kind, seen from the eye
struct Kind { first: u32, n: u32, points: u32, knots: u32, codeFirst: u32, own: u32, count: u32, perCocoon: u32 }
@group(1) @binding(0) var<uniform> kind: Kind;
@group(1) @binding(1) var<storage, read> points: array<vec4f>;
@group(1) @binding(2) var<storage, read> codes: array<u32>;
@group(1) @binding(3) var<storage, read_write> lit: array<vec2u>;
@group(1) @binding(4) var coarseTex: texture_2d_array<f32>;
@group(1) @binding(5) var fineTex: texture_2d_array<f32>;
@group(1) @binding(6) var around: sampler;
@group(1) @binding(7) var detailTex: texture_2d_array<f32>;

fn code(i: u32, j: u32, k: u32) -> vec4f { return unpack4x8unorm(codes[kind.codeFirst + (i * kind.knots + j) * kind.own + k]); }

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
  let g = kind.first + at;
  let p = points[g].xyz;
  let eye = turn(frame.eye.xyz, -angleAt(p.y));
  let toEye = eye - p;
  let view = normalize(toEye);
  let t = f32(j) / f32(kind.points - 1u);
  let tangent = normalize(points[g + select(0u, 1u, j + 1u < kind.points)].xyz - points[g - select(0u, 1u, j > 0u)].xyz);
  SHADE
  lit[g] = vec2u(pack2x16float(min(c.rg, vec2f(200.0))), pack2x16float(vec2f(min(c.b, 200.0), 0.0)));
}
`,Yt=`@group(1) @binding(0) var<storage, read> relief: array<u32>;
@group(1) @binding(1) var coarseTex: texture_2d_array<f32>;
@group(1) @binding(2) var fineTex: texture_2d_array<f32>;
@group(1) @binding(3) var around: sampler;
@group(1) @binding(5) var detailTex: texture_2d_array<f32>;
struct Grid { u: u32, v: u32, lo: f32, hi: f32 }
@group(1) @binding(4) var<uniform> grid: Grid;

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
  o.clip = frame.viewProj * vec4f(turn(o.body, angleAt(o.body.y)), 1.0);
  return o;
}

struct Ink { @location(0) light: vec4f, @location(1) soft: vec4f }

@fragment
fn fragment(o: Out) -> Ink {
  let s = shapes[o.n];
  let d = normalize(o.body - s.centre.xyz);
  let own = vec3f(dot(s.x.xyz, d), dot(s.y.xyz, d), dot(s.z.xyz, d));
  let uv = vec2f(atan2(own.z, own.y) / 6.28318530718, acos(clamp(own.x, -1.0, 1.0)) / 3.14159265359);
  // atan2 jumps once round the cocoon: take the derivatives of the direction instead
  let dx = dpdx(own);
  let dy = dpdy(own);
  let rr = max(own.y * own.y + own.z * own.z, 1e-5);
  let gx = vec2f((own.y * dx.z - own.z * dx.y) / rr / 6.28318530718, -dx.x / sqrt(rr) / 3.14159265359);
  let gy = vec2f((own.y * dy.z - own.z * dy.y) / rr / 6.28318530718, -dy.x / sqrt(rr) / 3.14159265359);
  let view = normalize(turn(frame.eye.xyz, -angleAt(o.body.y)) - o.body);
  let k = textureSampleGrad(detailTex, around, uv, o.n, gx, gy) * 2.0 - 1.0;
  let normal = crinkled(s, own, k);
  var x: array<vec4f, 10>;
  for (var l = 0u; l < 4u; l++) { x[l] = textureSampleLevel(coarseTex, around, uv, o.n * 4u + l, 0.0) * 2.0 - 1.0; }
  for (var l = 0u; l < 2u; l++) { x[4u + l] = textureSampleGrad(fineTex, around, uv, o.n * 2u + l, gx, gy) * 2.0 - 1.0; }
  x[6] = vec4f(d, view.x);
  x[7] = vec4f(view.yz, normal.xy);
  x[8] = vec4f(normal.z, k.zw, dot(d, view));
  x[9] = vec4f(dot(normal, view), 0.0, 0.0, 0.0);
  return Ink(vec4f(run_shell(&x), 1.0), vec4f(blurAt(1.0 / o.clip.w), 1.0, 0.0, 1.0));
}
`,$=Wt[document.documentElement.dataset.page??""]?.(),ft=$?.duration??20,pe=4,ut=6,Xt={wound:0,fuzz:.22,floss:1,thread:.7},dt=new DataView(new ArrayBuffer(4)),Qt=r=>(dt.setFloat32(0,r),dt.getUint32(0)),g={exposure:1.2,gamma:1,bloom:.03,spread:.95,fibre:1,crisp:.9,lens:.12,focus:.75,air:.014,motion:"round",sway:70,shells:!0,wound:!0,fuzz:!0,floss:!0,thread:!0};$&&Object.assign(g,$.look);const Fe={key:{azimuth:-80,elevation:42,power:.42,colour:"#fff5e8"},back:{azimuth:152,elevation:4,power:.9,colour:"#ffdcb2"},rim:{azimuth:-150,elevation:12,power:.55,colour:"#ffe8ce"}},$t=r=>[1,3,5].map(i=>(parseInt(r.slice(i,i+2),16)/255)**2.2),Jt=async({wrap:r,canvas:i,width:l,height:o})=>{const f=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!f){document.querySelector("#loader")?.classList.add("failed");return}const m=f.features.has("timestamp-query"),t=await f.requestDevice({requiredFeatures:["timestamp-query","shader-f16"].filter(e=>f.features.has(e))}),x=i.getContext("webgpu"),p=navigator.gpu.getPreferredCanvasFormat();x.configure({device:t,format:p,alphaMode:"opaque"});const a=await Et("./"),{head:u}=a,d=(e,n)=>{const c=typeof e=="number"?e:e.byteLength,h=t.createBuffer({size:Math.ceil(c/4)*4,usage:n|GPUBufferUsage.COPY_DST});return typeof e!="number"&&t.queue.writeBuffer(h,0,e.buffer,e.byteOffset,e.byteLength),h},{UNIFORM:y,STORAGE:P,INDEX:I}=GPUBufferUsage,z=e=>{const n=new Uint8Array(Math.ceil(e.length/4)*4);return n.set(e),n},B=d(128,y),X=new Float32Array(80);u.cocoons.forEach((e,n)=>{X.set([...e.c,0,...e.M[0],0,...e.M[1],0,...e.M[2],0,e.A,e.B,e.p,0],n*20)});const j=d(X,y),ce=d(a.points,P),le=d(a.points.length/4*8,P),me=d(z(a.codes),P),he=d(z(a.section("relief")),P),Se=(e,n)=>{const{u:c,v:h,layers:M}=u[e],_=n?5:1,H=t.createTexture({size:[c,h,M],format:"rgba8unorm",mipLevelCount:_,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),J=e==="coarse"?a.section(e):a[e];for(let q=0;q<M;q++){let E=J.subarray(q*c*h*4,(q+1)*c*h*4),[S,U]=[c,h];for(let K=0;K<_;K++){t.queue.writeTexture({texture:H,mipLevel:K,origin:[0,0,q]},E,{bytesPerRow:S*4},[S,U]);const C=new Uint8Array(S/2*(U/2)*4);for(let V=0;V<U/2;V++)for(let Q=0;Q<S/2;Q++)for(let R=0;R<4;R++){const s=(V*2*S+Q*2)*4+R;C[(V*S/2+Q)*4+R]=E[s]+E[s+4]+E[s+S*4]+E[s+S*4+4]+2>>2}E=C,S/=2,U/=2}}return H.createView({dimension:"2d-array"})},Ee=Se("coarse",!1),Re=Se("fine",!0),je=Se("detail",!0),De=t.createSampler({addressModeU:"repeat",addressModeV:"clamp-to-edge",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:4}),ae=t.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),qe=["shell","on","free"],ue=Object.fromEntries(qe.map(e=>{const n=St(e,u.nets[e],2,0,t.features.has("shader-f16"));return[e,{...n,headBuffer:d(n.head*16,y)}]})),se=e=>t.createShaderModule({code:e.includes("mat4x4h")?`enable f16;
`+e:e}),ee=(e,n,c)=>t.createBindGroup({layout:e.getBindGroupLayout(n),entries:c.map((h,M)=>({binding:M,resource:h}))}),k=e=>({buffer:e}),W="rgba16float",ve="rg16float",Ne={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},Ae=e=>({format:"depth24plus",depthWriteEnabled:e,depthCompare:"less"}),Ve={on:se(Pe+ue.on.code+lt.replace("SHADE",Kt)),free:se(Pe+ue.free.code+lt.replace("SHADE",At).replace(/@group\(1\) @binding\([4567]\).*\n/g,""))},We={on:await t.createComputePipelineAsync({layout:"auto",compute:{module:Ve.on,entryPoint:"main"}}),free:await t.createComputePipelineAsync({layout:"auto",compute:{module:Ve.free,entryPoint:"main"}})},He=se(Pe+ue.shell.code+Yt),Me=await t.createRenderPipelineAsync({layout:"auto",vertex:{module:He},fragment:{module:He,targets:[{format:W},{format:ve}]},primitive:{cullMode:"back"},depthStencil:Ae(!0),multisample:{count:pe}}),Ke=se(Pe+Rt),Oe=await t.createRenderPipelineAsync({layout:"auto",vertex:{module:Ke},fragment:{module:Ke,targets:[{format:W,blend:Ne},{format:ve,blend:Ne}]},primitive:{topology:"triangle-strip"},depthStencil:Ae(!1),multisample:{count:pe}}),Ye=it.map(e=>{const n=u.kinds[e],c=new Uint32Array([a.first[e],n.n,n.points,n.knots,a.codeFirst[e]/4,n.own/4,n.n*n.points,n.on?n.n/4:0]),h=d(c,y),M=n.on?We.on:We.free,_=ue[n.on?"on":"free"],H=[k(h),k(ce),k(me),k(le)],J=d(16,y);let q=0;for(let E=0;E<400;E++){const S=(a.first[e]+Math.floor(E/400*n.n)*n.points+3)*4;q+=Math.hypot(...[0,1,2].map(U=>a.points[S+U]-a.points[S+4+U]))/400}return{name:e,pipe:M,groups:[ee(M,0,n.on?[k(B),k(j)]:[k(B)]),ee(M,1,n.on?[...H,Ee,Re,De,je]:H),ee(M,2,[k(_.headBuffer)])],dispatch:Math.ceil(n.n*n.points/64),draw:[ee(Oe,0,[k(B),k(j)]),ee(Oe,1,[k(h),k(ce),k(le),k(J)])],stretches:n.n*(n.points-1),step:q,splitBuffer:J}}),{u:te,v:Te,lo:pt,hi:mt}=u.relief,xe=new DataView(new ArrayBuffer(16));xe.setUint32(0,te,!0),xe.setUint32(4,Te,!0),xe.setFloat32(8,pt,!0),xe.setFloat32(12,mt,!0);const Ie=new Uint32Array(te*Te/4*6);for(let e=0,n=0;e<Te;e+=2)for(let c=0;c<te;c+=2){const[h,M,_,H]=[e*te+c,e*te+(c+2)%te,(e+2)*te+c,(e+2)*te+(c+2)%te];Ie.set([h,_,M,M,_,H],n),n+=6}const ht=d(Ie,I),vt=[ee(Me,0,[k(B),k(j)]),ee(Me,1,[k(he),Ee,Re,De,k(d(new Uint8Array(xe.buffer),y)),je]),ee(Me,2,[k(ue.shell.headBuffer)])],Be=new Float32Array(w*G*4),ge=$&&(()=>{const e=se(`
      struct View { x: vec4f, y: vec4f, z: vec4f, size: vec4f }
      @group(0) @binding(0) var<uniform> view: View;
      @group(0) @binding(1) var sky: texture_2d<f32>;
      @group(0) @binding(2) var smp: sampler;
      @vertex fn screen(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 1.0, 1.0); }
      struct Ink { @location(0) light: vec4f, @location(1) soft: vec4f }
      @fragment fn wash(@builtin(position) p: vec4f) -> Ink {
        let q = (p.xy / view.size.xy * 2.0 - 1.0) * vec2f(1.0, -1.0);
        let d = normalize(view.x.xyz * q.x * view.x.w + view.y.xyz * q.y * view.y.w + view.z.xyz);
        let uv = vec2f(atan2(d.x, d.z) / 6.2831853 + 1.0, 0.5 - asin(clamp(d.y, -1.0, 1.0)) / 3.14159265);
        // smooth between its few places: a cubic B-spline, by four taps
        let size = vec2f(${w}.0, ${G}.0);
        let x = uv * size - 0.5;
        let f = fract(x);
        let i = floor(x);
        let w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
        let w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
        let w3 = f * f * f / 6.0;
        let w2 = 1.0 - w0 - w1 - w3;
        let g0 = w0 + w1;
        let g1 = w2 + w3;
        let h0 = (i - 0.5 + w1 / g0) / size + 0.0;
        let h1 = (i + 1.5 + w3 / g1) / size;
        let c = g0.y * (g0.x * textureSampleLevel(sky, smp, vec2f(h0.x, h0.y), 0.0).rgb + g1.x * textureSampleLevel(sky, smp, vec2f(h1.x, h0.y), 0.0).rgb)
              + g1.y * (g0.x * textureSampleLevel(sky, smp, vec2f(h0.x, h1.y), 0.0).rgb + g1.x * textureSampleLevel(sky, smp, vec2f(h1.x, h1.y), 0.0).rgb);
        let seen = c * view.z.w;
        return Ink(vec4f(seen / (1.0 + 1.6 * max(seen.r, max(seen.g, seen.b))), 1.0), vec4f(0.0));
      }`),n=t.createTexture({size:[w,G],format:W,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),c=d(64,y),h=t.createRenderPipeline({layout:"auto",vertex:{module:e},fragment:{module:e,targets:[{format:W},{format:ve}]},depthStencil:{...Ae(!1),depthCompare:"always"},multisample:{count:pe}}),M=ee(h,0,[k(c),n.createView(),t.createSampler({addressModeU:"repeat",magFilter:"linear",minFilter:"linear"})]);return{texture:n,buffer:c,pipe:h,group:M}})(),Xe=se(Lt),_e=d(64,y),Ue=(e,n,c)=>t.createRenderPipeline({layout:"auto",vertex:{module:Xe,entryPoint:"screen"},fragment:{module:Xe,entryPoint:e,targets:[{format:n,blend:c}]}}),xt={color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}},Qe=Ue("down",W),$e=Ue("up",W,xt),Je=Ue("final_",p),Ze=se(Ht),et=d(16,y),ze=e=>t.createRenderPipeline({layout:"auto",vertex:{module:Ze,entryPoint:"screen"},fragment:{module:Ze,entryPoint:e,targets:[{format:W}]}}),tt=ze("half_"),nt=ze("small"),Ce=ze("gather"),ot=ze("lay"),gt=(e,n)=>{const{RENDER_ATTACHMENT:c,TEXTURE_BINDING:h,TRANSIENT_ATTACHMENT:M}=GPUTextureUsage,_=c|(M??0),H=t.createTexture({size:[e,n],format:W,sampleCount:pe,usage:_}),J=t.createTexture({size:[e,n],format:"depth24plus",sampleCount:pe,usage:_}),q=t.createTexture({size:[e,n],format:ve,sampleCount:pe,usage:_}),[E,S]=[W,ve].map(T=>t.createTexture({size:[e,n],format:T,usage:c|h})),U=4,[K,C]=[U,1].map(T=>t.createTexture({size:[Math.max(8,e>>1),Math.max(8,n>>1)],mipLevelCount:T,format:W,usage:c|h})),V=Array.from({length:U},(T,Y)=>K.createView({baseMipLevel:Y,mipLevelCount:1})),[Q,R,s,v]=[E,S,K,C].map(T=>T.createView()),b=(T,Y)=>t.createBindGroup({layout:T.getBindGroupLayout(0),entries:Y.map(([zt,kt])=>({binding:zt,resource:kt}))}),A=t.createTexture({size:[e,n],format:W,usage:c|h}),oe=Array.from({length:ut},(T,Y)=>t.createTexture({size:[Math.max(1,e>>Y+1),Math.max(1,n>>Y+1)],format:W,usage:c|h})),O=[A,...oe].map(T=>T.createView());return{w:e,h:n,color:H.createView(),soft:q.createView(),sharp:Q,blurs:R,lens:[{view:V[0],pipe:tt,group:b(tt,[[1,Q],[2,ae],[3,R]])},...V.slice(1).map((T,Y)=>({view:T,pipe:nt,group:b(nt,[[1,V[Y]],[2,ae]])})),{view:v,pipe:Ce,group:b(Ce,[[0,k(et)],[1,s],[2,ae],[3,R]])},{view:O[0],pipe:ot,group:b(ot,[[1,Q],[2,ae],[3,R],[4,v]])}],deep:J.createView(),views:O,down:oe.map((T,Y)=>t.createBindGroup({layout:Qe.getBindGroupLayout(0),entries:[{binding:1,resource:O[Y]},{binding:2,resource:ae}]})),up:oe.slice(1).map((T,Y)=>t.createBindGroup({layout:$e.getBindGroupLayout(0),entries:[{binding:0,resource:k(_e)},{binding:1,resource:O[Y+2]},{binding:2,resource:ae}]})),final:t.createBindGroup({layout:Je.getBindGroupLayout(0),entries:[{binding:0,resource:k(_e)},{binding:1,resource:O[0]},{binding:2,resource:ae},{binding:3,resource:O[1]}]}),drop:()=>[H,q,E,S,K,C,J,A,...oe].forEach(T=>T.destroy())}};let F;const D=new Ot(u.fov,l/o,.3,60);D.coordinateSystem=Tt;const N=new It(D,i);N.enableDamping=!0,N.minDistance=2.2,N.maxDistance=20,N.minPolarAngle=Math.PI/2-36*Math.PI/180,N.maxPolarAngle=Math.PI/2+28*Math.PI/180;const rt=(e=0,n=2,c=15.6,h=[0,.62,0])=>{const[M,_]=[e*Math.PI/180,n*Math.PI/180];N.target.set(...h),D.position.set(Math.sin(M)*Math.cos(_),Math.sin(_),Math.cos(M)*Math.cos(_)).multiplyScalar(c).add(N.target),N.update()};rt();const ke=new Bt;ke.dom.id="stats",document.body.appendChild(ke.dom);const we=new _t({title:"cocoon"});$&&$.gui?.(we.addFolder("light"));const ne=we.addFolder("picture");ne.add(g,"exposure",.1,4),ne.add(g,"gamma",.6,1.6),ne.add(g,"bloom",0,.4),ne.add(g,"fibre",.3,3).name("fibre width"),ne.add(g,"crisp",0,3),ne.add(g,"lens",0,.6),ne.add(g,"focus",-1.5,2),ne.add(g,"air",0,.06),ne.add(g,"motion",["round","to and fro","still"]);for(const[e,n]of $?[]:Object.entries(Fe)){const c=we.addFolder(`${e} light`);c.add(n,"azimuth",-180,180),c.add(n,"elevation",-36,80),c.add(n,"power",0,6),c.addColor(n,"colour")}const wt=we.addFolder("parts").close();for(const e of["shells",...it])wt.add(g,e);const ie=m?{set:t.createQuerySet({type:"timestamp",count:6}),raw:t.createBuffer({size:48,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC})}:void 0,Ge=e=>ie&&re.time?{querySet:ie.set,beginningOfPassWriteIndex:e*2,endOfPassWriteIndex:e*2+1}:void 0,re={hold:void 0,frame:0,ms:0,exact:void 0,time:void 0},yt=Ut(),de=new Float32Array(32),at=new Ct,bt=new st,Mt=new st;r.render=({playhead:e})=>{if(re.hold===void 0&&!yt())return;const n=re.hold??e;N.update(),ke.update();const[c,h]=[i.width,i.height];(!F||F.w!==c||F.h!==h)&&(F?.drop(),F=gt(c,h)),D.updateMatrixWorld(),at.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse);const M=g.motion==="round"?n*Math.PI*2:g.motion==="to and fro"?Math.sin(n*Math.PI*2)*g.sway*Math.PI/180:0,_=h/2/Math.tan(u.fov*Math.PI/360),H=Math.max(1,D.position.distanceTo(N.target)-.8);de.set(at.elements,0),de.set([...D.position.toArray(),1],16),de.set([c,h,_,0],20),de.set([M,g.motion==="round"?1e6:5.2,g.motion==="round"?999999:3.2,g.fibre],24);const J=h*.022,q=D.position.distanceTo(N.target),E=Math.max(.5,q-g.focus);de.set([n*Math.PI*2,g.lens*(q/15.6)**.75,E,J],28),t.queue.writeBuffer(et,0,new Float32Array([c/2,h/2,J/2,0])),t.queue.writeBuffer(B,0,de);const S=re.exact??Object.values(Fe).map(s=>{const[v,b]=[s.azimuth*Math.PI/180-M,s.elevation*Math.PI/180];return{dir:[Math.sin(v)*Math.cos(b),Math.sin(b),Math.cos(v)*Math.cos(b)],colour:$t(s.colour).map(A=>A*s.power)}});if($&&!re.exact){S.length=0,S.push(...$.at(n,Be),...qt(Be,$.gain.light));const[s,v]=[Math.cos(-M),Math.sin(-M)];for(const O of S)O.dir=[s*O.dir[0]+v*O.dir[2],O.dir[1],s*O.dir[2]-v*O.dir[0]];const b=new Uint16Array(w*G*4);Be.forEach((O,T)=>b[T]=Gt.toHalfFloat(Math.min(O,100))),t.queue.writeTexture({texture:ge.texture},b,{bytesPerRow:w*8},[w,G]);const A=D.matrixWorld.elements,oe=Math.tan(u.fov*Math.PI/360);t.queue.writeBuffer(ge.buffer,0,new Float32Array([A[0],A[1],A[2],oe*(c/h),A[4],A[5],A[6],oe,-A[8],-A[9],-A[10],$.gain.seen,c,h,0,0]))}for(const s of qe)t.queue.writeBuffer(ue[s].headBuffer,0,Ft(u,s,S));t.queue.writeBuffer(_e,0,new Float32Array([c,h,Math.max(3,h/200),g.crisp,g.exposure,g.gamma,0,0,g.bloom,g.spread,0,0,1,1,1,1]));const U=t.createCommandEncoder(),K=U.beginComputePass({timestampWrites:Ge(0)});for(const s of Ye)g[s.name]&&(K.setPipeline(s.pipe),s.groups.forEach((v,b)=>K.setBindGroup(b,v)),K.dispatchWorkgroups(Math.min(s.dispatch,65535),Math.ceil(s.dispatch/65535)));K.end();const C=U.beginRenderPass({timestampWrites:Ge(1),colorAttachments:[{view:F.color,resolveTarget:F.sharp,loadOp:"clear",storeOp:"discard",clearValue:[0,0,0,1]},{view:F.soft,resolveTarget:F.blurs,loadOp:"clear",storeOp:"discard",clearValue:[0,0,0,0]}],depthStencilAttachment:{view:F.deep,depthLoadOp:"clear",depthStoreOp:"discard",depthClearValue:1}});if(ge&&(C.setPipeline(ge.pipe),C.setBindGroup(0,ge.group),C.draw(3)),g.shells){C.setPipeline(Me),vt.forEach((v,b)=>C.setBindGroup(b,v)),C.setIndexBuffer(ht,"uint32");const s=u.cocoons.map((v,b)=>{const A=Mt.set(v.c[0],v.c[1],v.c[2]).applyAxisAngle(bt.set(0,1,0),M);return[b,A.distanceTo(D.position)]});s.sort((v,b)=>v[1]-b[1]);for(const[v]of s)C.drawIndexed(Ie.length,1,0,0,v)}C.setPipeline(Oe);for(const s of Ye){if(!g[s.name])continue;const v=Math.max(1,Math.min(6,Math.round(s.step*_/H/8)));t.queue.writeBuffer(s.splitBuffer,0,new Uint32Array([v,Qt(g.air*Xt[s.name]),0,0])),s.draw.forEach((b,A)=>C.setBindGroup(A,b)),C.draw(4,s.stretches*v)}C.end();const V=(s,v,b,A=!1,oe)=>{const O=U.beginRenderPass({colorAttachments:[{view:s,loadOp:A?"load":"clear",storeOp:"store",clearValue:[0,0,0,1]}],timestampWrites:oe});O.setPipeline(v),O.setBindGroup(0,b),O.draw(3),O.end()};for(const s of F.lens)V(s.view,s.pipe,s.group,!1,s.pipe===Ce?Ge(2):void 0);F.down.forEach((s,v)=>V(F.views[v+1],Qe,s));for(let s=ut-2;s>=0;s--)V(F.views[s+1],$e,F.up[s],!0);V(x.getCurrentTexture().createView(),Je,F.final);const{time:Q}=re,R=Q&&ie?t.createBuffer({size:48,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}):void 0;R&&ie&&(U.resolveQuerySet(ie.set,0,6,ie.raw,0),U.copyBufferToBuffer(ie.raw,0,R,0,48)),t.queue.submit([U.finish()]),R?.mapAsync(GPUMapMode.READ).then(()=>{const s=new BigUint64Array(R.getMappedRange()),v=b=>Number(s[b*2+1]-s[b*2])/1e6;Q?.({shade:v(0),draw:v(1),lens:v(2)}),R.destroy()}),re.frame++===2&&t.queue.onSubmittedWorkDone().then(()=>document.querySelector("#loader")?.classList.add("done"))},Object.assign(window,{__cocoon:{look:g,lamps:Fe,state:re,home:rt,camera:D,controls:N,device:t,DURATION:ft}}),r.resize=({width:e,height:n})=>{D.aspect=e/n,D.updateProjectionMatrix()},r.unload=()=>{we.destroy(),N.dispose(),ke.dom.remove(),t.destroy()}},Zt={mode:"webgpu",pixelRatio:Math.min(window.devicePixelRatio,2),animate:!0,duration:ft*1e3,exportFps:60,framesFormat:["webm"]};Pt(Jt,Zt);
