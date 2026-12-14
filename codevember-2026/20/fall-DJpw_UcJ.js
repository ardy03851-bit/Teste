const xt=`// The threads: held at the top, turned with the cocoon below (less and less above), rocking with it at the neck.
struct Cord { first: u32, count: u32, out: u32, rest: u32, spin: vec4f, sway: mat3x4f, rock: mat3x4f }
@group(0) @binding(0) var<uniform> cord: Cord;
@group(0) @binding(1) var<storage, read_write> points: array<vec4f>;
fn by(m: mat3x4f, p: vec3f) -> vec3f { return vec3f(dot(m[0].xyz, p) + m[0].w, dot(m[1].xyz, p) + m[1].w, dot(m[2].xyz, p) + m[2].w); }

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= cord.count) { return; }
  let q = points[cord.first + id.x];
  let neck = cord.spin.y;
  let top = cord.spin.z;
  let f = clamp((top - q.y) / (top - neck), 0.0, 1.0);
  let a = cord.spin.x * f;
  let c = cos(a);
  let s = sin(a);
  var p = vec3f(c * q.x + s * q.z, q.y, c * q.z - s * q.x);
  p = mix(p, by(cord.rock, p), 1.0 - smoothstep(neck - 0.35, neck + 0.5, q.y));
  points[cord.out + id.x] = vec4f(by(cord.sway, p), q.w);
}
`,wt=`// The web's strands (tear.ts), each a few times over: the chain between its moments and its nodes, and the frizz the
// chain is too coarse for, more of it where the silk is slack.
struct Weave { n: u32, copies: u32, frames: u32, nodes: u32, points: u32, out: u32, data: u32, upper: u32, when: vec4f, look: vec4f, above: mat3x4f, below: mat3x4f }
fn by(m: mat3x4f, p: vec3f) -> vec3f { return vec3f(dot(m[0].xyz, p) + m[0].w, dot(m[1].xyz, p) + m[1].w, dot(m[2].xyz, p) + m[2].w); }
@group(0) @binding(0) var<uniform> w: Weave;
@group(0) @binding(1) var<storage, read> motion: array<vec2u>;
@group(0) @binding(2) var<storage, read> length_: array<f32>;
@group(0) @binding(3) var<storage, read_write> points: array<vec4f>;

fn node(s: u32, f: i32, k: i32) -> vec3f {
  let m = u32(clamp(f, 0, i32(w.frames) - 1));
  let q = motion[w.data + (s * w.frames + m) * w.nodes + u32(clamp(k, 0, i32(w.nodes) - 1))];
  return vec3f(f32(extractBits(i32(q.x), 0u, 16u)), f32(extractBits(i32(q.x), 16u, 16u)), f32(extractBits(i32(q.y), 0u, 16u))) * w.look.x;
}
fn moment(s: u32, at: f32, k: i32) -> vec3f {
  let f = floor(at);
  return mix(node(s, i32(f), k), node(s, i32(f) + 1, k), at - f);
}
fn hash(x: u32) -> f32 {
  var h = x * 0x8da6b343u;
  h ^= h >> 16u; h *= 0x7feb352du; h ^= h >> 15u; h *= 0x846ca68bu; h ^= h >> 16u;
  return f32(h) / 4294967296.0;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let at = id.x;
  if (at >= w.n * w.copies * w.points) { return; }
  let i = at / w.points;
  let j = at - i * w.points;
  let copy = i / w.n;
  let s = i - copy * w.n;
  let when = w.when.x;
  let u = f32(j) / f32(w.points - 1u);
  let x = u * f32(w.nodes - 1u);
  let k = min(i32(x), i32(w.nodes) - 2);
  let t = x - f32(k);
  let b = moment(s, when, k); let c = moment(s, when, k + 1);
  var a = moment(s, when, k - 1); var d = moment(s, when, k + 2);
  if (k == 0) { a = 2.0 * b - c; }
  if (k == i32(w.nodes) - 2) { d = 2.0 * c - b; }
  var p = b + 0.5 * t * (c - a + t * (2.0 * a - 5.0 * b + 4.0 * c - d + t * (3.0 * (b - c) + d - a)));
  // how stretched it is here
  let seg = length_[s] / f32(w.nodes - 1u);
  let r = mix(mix(length(b - a), length(c - b), min(t + 0.5, 1.0)), length(d - c), max(t - 0.5, 0.0)) / seg;
  let slack = clamp((1.16 - r) * 2.6, 0.06, 1.35) * w.look.y;
  let arc = u * length_[s];
  var fr = vec3f(0.0);
  for (var o = 0u; o < 4u; o++) {
    let amp = vec4f(0.016, 0.011, 0.0065, 0.003)[o];
    let wl = vec4f(0.46, 0.24, 0.135, 0.10)[o];
    for (var e = 0u; e < 3u; e++) {
      let h = hash((s * 8u + copy) * 64u + o * 4u + e);
      fr[e] += amp * sin(6.2831853 * (arc / (wl * (0.7 + 0.6 * h)) + 17.0 * fract(h * 91.7)));
    }
  }
  fr *= 0.5 + 1.6 * hash((s * 8u + copy) * 64u + 63u);
  p += fr * slack * sqrt(max(sin(3.14159265 * u), 0.0));
  // its copies: not quite the same way
  let mine = s * 4u + copy + 7919u;
  let away = vec3f(hash(mine) - 0.5, hash(mine + 4001u) - 0.5, hash(mine + 8009u) - 0.5) * w.look.w;
  p += away * sin(3.14159265 * u);
  if (s < w.upper) { p = by(w.above, p); } else { p = by(w.below, p); }
  // its ends are tied, or torn: those fray to nothing
  points[w.out + at] = vec4f(p, w.look.z * (1.0 - 0.7 * smoothstep(0.75, 1.0, u)));
}
`,K="colours: array<vec4f, 3>, glow: array<vec4f, 6>, tint: vec4f }",Q=`
fn fromOthers(here: vec3f, normal: vec3f) -> f32 {
  var sum = 0.0;
  for (var k = 0u; k < 8u; k++) {
    let j = body.lit[k >> 2u][k & 3u];
    if (j > 23u) { break; }
    let bright = shadow.glow[j >> 2u][j & 3u];
    let o = shadow.now[j];
    let q = vec3f(dot(o.x.xyz, here) + o.x.w, dot(o.y.xyz, here) + o.y.w, dot(o.z.xyz, here) + o.z.w);
    let r2 = max(dot(q, q), 1.0);
    if (r2 > 60.0) { continue; }
    var facing = 0.55;
    if (dot(normal, normal) > 0.5) { facing = max(dot(normal, -normalize(o.x.xyz * q.x + o.y.xyz * q.y + o.z.xyz * q.z)) * 0.8 + 0.2, 0.0); }
    sum += bright / r2 * facing * (1.0 - smoothstep(30.0, 60.0, r2));
  }
  return sum;
}
`,X=`
fn warmed(f: f32) -> vec3f { let g = max(f, 0.0); return g * vec3f(1.0, pow(g + 0.02, 0.17), pow(g + 0.02, 0.42)); }
`,Z=t=>t.replace("colours: array<vec4f, 3> }",K)+Q+X,tt=t=>t.replace("vec2f(v.z, 0.0)","vec2f(v.z, fromOthers(place(p), select(vec3f(0.0), swing(normalize(p)), kind.cull > 0u) ))"),nt=t=>t.replace("@group(1) @binding(6)",`fn othersAt(i: u32, t: f32) -> f32 {
  let x = t * f32(kind.veils - 1u);
  let j = min(u32(x), kind.veils - 2u);
  return mix(unpack2x16float(veils[kind.veil + i * kind.veils + j].y).y, unpack2x16float(veils[kind.veil + i * kind.veils + j + 1u].y).y, x - f32(j));
}
@group(1) @binding(6)`),vt=5,et=t=>t.replace(/let c = (shaded\(run_on.*);/,"let c = $1 + emberAt(i, t) * warmed(field.a) + shadow.tint.rgb * othersAt(i, t);"),ot=(t,n)=>{const e=n.slice(0,n.indexOf("  var x: array<vec4f, 12>;"));return t.replace("if (at >= kind.count) { return; }","if (at >= kind.n * 5u) { return; }").replace("let i = at / kind.points;","let i = at / 5u;").replace("let j = at - i * kind.points;","let j = at - i * 5u;").replace("let q = pointOf(j);","let q = (j * (kind.full - 1u)) / 4u;").replace(/let tangent = .*;/,"let tangent = normalize(points[row + min(q + 1u, kind.full - 1u)].xyz - points[row + max(q, 1u) - 1u].xyz);").replace("lit[kind.lit + at]","lit[kind.rest + at]").replace("SHADE",`${e}  var g: array<vec4f, 7>;
  for (var l = 0u; l < 2u; l++) { g[l] = textureSampleLevel(coarseTex, around, uv, 16u + n * 2u + l, 0.0) * 2.0 - 1.0; }
  g[2] = vec4f(d, view.x);
  g[3] = vec4f(view.yz, tangent.xy);
  g[4] = vec4f(tangent.z, normal);
  g[5] = vec4f(k.zw, dot(normal, tangent), dot(d, view));
  g[6] = vec4f(dot(tangent, view), t * 2.0 - 1.0, clamp(off * 12.0, -1.0, 3.0), 0.0);
  let c = run_glowOn(&g);`)},st=t=>t.replace("fn othersAt(",`@group(1) @binding(11) var<storage, read> embers: array<vec2u>;
fn emberAt(i: u32, t: f32) -> vec3f {
  let x = t * 4.0;
  let j = min(u32(x), 3u);
  let a = embers[kind.rest + i * 5u + j];
  let b = embers[kind.rest + i * 5u + j + 1u];
  return mix(vec3f(unpack2x16float(a.x), unpack2x16float(a.y).x), vec3f(unpack2x16float(b.x), unpack2x16float(b.y).x), x - f32(j));
}
fn othersAt(`),at=t=>t.replace(/let c = (shaded\(run_strand.*);/,"let c = $1 + shadow.tint.rgb * othersAt(i, t);"),rt=t=>t.replace(/let c = (shaded\(run_free.*);/,"let c = $1 + shadow.tint.rgb * (othersAt(i, t) + 0.05 * shadow.glow[body.id.y >> 2u][body.id.y & 3u] / max(dot(p, p), 0.6));"),it=t=>t.replace("var<workgroup> corner: array<vec3f, 4>;",`var<workgroup> corner: array<vec3f, 4>;
var<workgroup> others: array<f32, 4>;`).replace("corner[k0] = veil(o * radial(shapes[body.id.x], o));",`corner[k0] = veil(o * radial(shapes[body.id.x], o));
    others[k0] = fromOthers(place(o * radial(shapes[body.id.x], o)), swing(o));`).replace("  textureStore(lightTex",`  var g: array<vec4f, 6>;
  for (var l = 0u; l < 2u; l++) { g[l] = textureSampleLevel(coarseTex, around, uv, 16u + n * 2u + l, 0.0) * 2.0 - 1.0; }
  g[2] = x[6];
  g[3] = x[7];
  g[4] = x[8];
  g[5] = x[9];
  // the creases as the light inside finds them
  let lin = normalize(body.lamp.xyz - p);
  let crease = mix(1.0, clamp((dot(-normal, lin) + 0.3) / (dot(-d, lin) + 0.3), 0.35, 1.9), 0.75 * smoothstep(-0.2, 0.2, dot(-d, lin)));
  let glow = run_glowShell(&g) * warmed(field.a * crease) + shadow.tint.rgb * mix(mix(others[0], others[1], f.x), mix(others[2], others[3], f.x), f.y);
  textureStore(lightTex`).replace("min(shaded(run_shell(&x), shade * field.rgb), vec3f(200.0))","min(shaded(run_shell(&x), shade * field.rgb) + glow, vec3f(200.0))"),gt={common:Z,veil:tt,shade:nt,on:et,ember:ot,withEmbers:st,strand:at,free:rt,glaze:it},yt=(t,n,e,o,i)=>{const a=s=>{const h=t*s+o*37,c=p=>{const m=Math.sin(p*127.1+o*311.7)*43758.5453;return m-Math.floor(m)},r=Math.floor(h),l=h-r;return c(r)+(c(r+1)-c(r))*l*l*(3-2*l)},f=.88+.12*Math.sin(t*1.7+o*6),x=Math.max(.05,1-Math.min(1,Math.max(0,n-.15)*1.3)*(.25+.65*a(9)*a(23)*1.4)),d=1+i*(f*x-1),w=e>0?Math.exp(-e*2.1)*(1+i*(.6+.4*a(26)-1)):1;return Math.max(.03,d)*w},Mt=(t,n,e,o)=>{const i=g=>[0,1,2].map(E=>t[E]*g[0]+t[3+E]*g[1]+t[6+E]*g[2]),a=i([0,0,1]),f=i([0,-1,0]),x=.5*Math.sin(e*2.4),[d,w]=[Math.cos(x),Math.sin(x)],s=[0,a[1]*d-a[2]*w+f[1]*1.1,a[1]*w+a[2]*d+f[2]*1.1],h=Math.hypot(s[1],s[2])||1,[c,r]=[s[1]/h,s[2]/h],l=Math.max(0,Math.sin(n*.95+e*2.1))**6,p=.05+.16*l*Math.sin(n*7.5+e),m=-.05+.13*f[0]+.015*l*Math.sin(n*15),v=.585-.27*o,b=.65*Math.sin(n*.41+e*1.9),[y,k]=[-(c*Math.cos(b)-r*Math.sin(b)),-(c*Math.sin(b)+r*Math.cos(b))],z=Math.sin(n*.6+e*2.3),M=.34-.16*z*z;return{lamp:[.64*z,y*M,k*M],pupa:[m,c*v,r*v,o],spine:[p,c,r]}},ct=([t,n,e,o])=>[1-2*(e*e+o*o),2*(n*e-t*o),2*(n*o+t*e),2*(n*e+t*o),1-2*(n*n+o*o),2*(e*o-t*n),2*(n*o-t*e),2*(e*o+t*n),1-2*(n*n+e*e)],N=22,lt=1.15,B=24,D=.82,R=2.15,S=5,ht=12,ut=[0,-1,0,1,0,0,0,0,1],bt=[{seed:10,lopsided:.9,tire:.7},{seed:107,lopsided:.9,tire:.7},{seed:212,lopsided:.7,tire:1.5},{seed:304,lopsided:.7,tire:.7}].map(t=>({...t,seconds:ht,over:R,wide:0,standing:ut,kin:.3,thread:{length:S,stiff:62,drag:1.5}})),P=t=>()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},ft=Math.tan(14*Math.PI/180),dt=13,q=t=>(dt-t)*ft,pt=(t,n,e)=>{const o=q(t.z)+1.35,i=(o-t.low*q(t.z))/n,a=o-i*Math.min(e,n);return e>n?a-i*(e-n)-4.2*(e-n)**2:a},G=(t,n)=>n[t.id].last/D+t.wait,kt=(t,n)=>{const e=P(11),o=Math.min(2,Math.max(.7,t)),i=Math.min(N,Math.round(8+8*o)),a=[],f=72,x=s=>Array.from({length:f},(h,c)=>((c/f+s.phase)%1+1)%1*B),d=[],w=s=>{const h=G(s,n),c=x(s),r=c.map(l=>pt(s,h,l));return{y:r,there:r.map(l=>l>-q(s.z)-1.5),line:c.map(l=>l<h+2.5)}};for(let s=0;s<N;s++){const h={id:s%4,phase:(s*.6180339+.1)%1,face:e()*Math.PI*2,low:0-.92*((s*.7548777+.2)%1),wait:3.2+4.3*((s*.5698403+.6)%1),swing:[.006+.006*e(),e()*6.28,.006+.006*e(),e()*6.28]};let c,r,l=-1/0;for(let p=0;p<(s<i?260:0);p++){const m=s%6===5?-2.4-2.8*e():lt*(2*e()-1),v={...h,x:(2*e()-1)*(q(m)*o*.98),z:m},b=w(v);let y=3;for(let k=0;k<a.length;k++){const z=a[k],M=Math.hypot(z.x-v.x,z.z-v.z);if(y=Math.min(y,(M-.86)*1.2),!(M>2.6))for(let g=0;g<f;g++)!b.there[g]||!d[k].there[g]||(y=Math.min(y,Math.hypot(M,(b.y[g]-d[k].y[g])*.72)-1.55))}y>l&&(l=y,c=v,r=b)}c&&r?(a.push({...c,room:l}),d.push(r)):a.push({...h,x:0,z:0,away:!0})}return a},mt=t=>{const n=Math.min(1,Math.max(0,t));return n*n*n*(n*(n*6-15)+10)},H=(t,n)=>{const e=[];for(let o=0;o<3;o++)for(let i=0;i<3;i++)e.push(t[o*3]*n[i]+t[o*3+1]*n[3+i]+t[o*3+2]*n[6+i]);return e},V=(t,n)=>[0,1,2].map(e=>t[e*3]*n[0]+t[e*3+1]*n[1]+t[e*3+2]*n[2]),O=(t,n)=>({R:H(t.R,n.R),t:V(t.R,n.t).map((e,o)=>e+t.t[o])}),zt=(t,n,e,o)=>{const i=n[t.id],a=((e+t.phase)%1+1)%1*B,f=G(t,n),x=q(t.z)+1.35,d=(x-t.low*q(t.z))/f,w=t.away?1e3:x-d*a,s=Math.max(0,a-f),h=x-d*f,c=B-.1-f,r=(q(t.z)-h+1.2+d*c)*mt((s-.15)/(c-.2)),l=Math.min(Math.max(0,(a-t.wait)*D*i.fps),i.frames-1.001),p=Math.floor(l),m=l-p,v=i.body,b=[0,1,2].map(u=>v[p*7+u]*(1-m)+v[p*7+7+u]*m),y=[3,4,5,6].map(u=>v[p*7+u]),k=[3,4,5,6].map(u=>v[p*7+7+u]),z=y.reduce((u,j,J)=>u+j*k[J],0)<0?-1:1;let M=y.map((u,j)=>u*(1-m)+z*k[j]*m);const g=Math.hypot(...M);M=M.map(u=>u/g);const E=[0,1,2].map(u=>i.end[p*3+u]*(1-m)+i.end[p*3+3+u]*m),T=Math.PI*2,[_,A]=[o*t.swing[0]*Math.sin(T*3*e+t.swing[1]),o*t.swing[2]*Math.sin(T*2*e+t.swing[3])],$=H([1,0,0,0,Math.cos(_),-Math.sin(_),0,Math.sin(_),Math.cos(_)],[Math.cos(A),-Math.sin(A),0,Math.sin(A),Math.cos(A),0,0,0,1]),I=[0,9,0],W={R:$,t:V($,I).map((u,j)=>I[j]-u)},U=[Math.cos(t.face),0,Math.sin(t.face),0,1,0,-Math.sin(t.face),0,Math.cos(t.face)],L=u=>O({R:[1,0,0,0,1,0,0,0,1],t:[t.x,w+u,t.z]},O(W,{R:U,t:[0,0,0]})),C=L(0),F=L(r),Y=O(F,{R:[1,-E[0]/S,0,0,1-E[1]/S,0,0,-E[2]/S,1],t:E.map(u=>u*(R+S)/S)});return{body:O(C,{R:ct(M),t:b}),above:F,below:C,cord:Y,frame:l,y:w,gone:s,age:a}},Et=t=>{const o=P(99),i=new Float32Array(2860*4);for(let a=0;a<26;a++){const f=o()*6.283,x=.003+.014*Math.sqrt(o()),d=R-.1+.8*o()**2,w=[o()-.5,o()-.5];for(let s=0;s<110;s++){const h=R+10+(d-R-10)*(s/109),c=f+h*4.4,r=Math.exp(-Math.max(0,h-R)*2.2),l=x*(1+.25*Math.sin(h*5+f))*(1+1.2*r);i.set([Math.cos(c)*l+.012*Math.sin(h*1.9)*(1-r)+w[0]*.07*r*r,h,Math.sin(c)*l+.01*Math.sin(h*2.3)*(1-r)+w[1]*.07*r*r,t*1.5*(1-.35*(s/109)**4)],(a*110+s)*4)}}return{n:26,points:110,data:i}};export{N as C,vt as E,dt as F,S as G,B as L,R as O,bt as T,xt as a,yt as b,Et as c,kt as d,zt as e,Mt as i,gt as l,ct as m,wt as w};
