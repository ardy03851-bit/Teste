import{n as H,a as W}from"./shade-free-D7Zeq-ID.js";const F=["wound","fuzz","down","floss"],S=F,N=async(t,{u:e,v:a,layers:n})=>{const s=await createImageBitmap(await(await fetch(t)).blob(),{colorSpaceConversion:"none"}),l=s.width/e,c=new OffscreenCanvas(e,a).getContext("2d",{willReadFrequently:!0}),h=new Uint8Array(e*a*4*n);for(let i=0;i<n*4;i++){c.drawImage(s,-(i%l)*e,-Math.floor(i/l)*a);const{data:o}=c.getImageData(0,0,e,a),w=(i>>2)*e*a*4+(i&3);for(let u=0;u<e*a;u++)h[w+u*4]=o[u*4]}return s.close(),h},B=async t=>{const[e,a]=await Promise.all([fetch(`${t}cocoon.json`).then(r=>r.json()),fetch(`${t}cocoon.bin`).then(r=>new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())]),[n,s]=await Promise.all([N(`${t}${e.fine.file??"fine.jpg"}`,e.fine),e.made?new Uint8Array(0):N(`${t}detail.jpg`,e.detail)]),l=r=>new Uint8Array(a,...e.sections[r]);if(e.shapes){const r=new Uint16Array(a.slice(e.sections.weights[0],e.sections.weights[0]+e.sections.weights[1]));let p=0;const d=()=>{const v=r[p++],x=v>>10&31,f=v&1023;return(v>>15?-1:1)*(x?2**(x-15)*(1+f/1024):2**-24*f)},y=Object.fromEntries(Object.entries(e.shapes).map(([v,x])=>[v,x.map(([f,m])=>({w:Array.from({length:f},()=>Array.from({length:m},d)),b:Array.from({length:f},d)}))]));e.lamp=y.lamp,e.strandLamp=y.strandLamp,e.nets=y}const c=S.reduce((r,p)=>r+e.kinds[p].n*e.kinds[p].points,0),h=new Float32Array(c*4),i={},o={},w=new Uint8Array(S.reduce((r,p)=>r+e.sections[`codes.${p}`][1],0)),{base:u,span:z}=e.points;let g=0,A=0;for(const r of S){const{n:p,points:d,radius:y}=e.kinds[r],v=l(`points.${r}`),x=p*d*3;i[r]=g;for(let f=0;f<3;f++)for(let m=0;m<p;m++){let M=0,k=0;for(let b=0;b<d;b++){const $=(f*d+b)*p+m,q=v[$]|v[x+$]<<8;if(b===0)M=q;else{const _=q&1?-(q+1)/2:q/2;k=b===1?_:k+_,M+=k}h[(g+m*d+b)*4+f]=u[f]+M/65535*z}}for(let f=0;f<p;f++)for(let m=0;m<d;m++)h[(g+f*d+m)*4+3]=y*(r==="down"?1-.75*(m/(d-1))**1.5:1-.35*Math.abs(2*m/(d-1)-1)**3);g+=p*d,o[r]=A,w.set(l(`codes.${r}`),A),A+=e.sections[`codes.${r}`][1]}return{head:e,points:h,first:i,codeFirst:o,codes:w,fine:n,detail:s,section:l}},O=t=>Math.ceil(t/4),L=24,j=t=>{const e=t.at(-1);return[...t.slice(0,-1),{w:e.w.slice(0,2*L),b:e.b.slice(0,2*L)}]},K=(t,e,a,n)=>{const s=O(e.at(-1).w[0].length),{code:l,head:c}=H(t,j(e),2,0,a,n),h=`h${e.length-2}_`,i=w=>Array.from({length:s},(u,z)=>`dot(head_${t}.v[${c+w*s+z}], vec4f(${h}${z}))`).join(" + "),o=`Lit_${t}`;return{head:c+3*s+1,code:`struct ${o} { lamps: array<vec3f, ${n}>, inner: vec3f }
`+l.replace(`array<vec4f, ${c}> }`,`array<vec4f, ${c+3*s+1}> }`).replace(`-> array<vec3f, ${n}> {`,`-> ${o} {`).replace(`  return array<vec3f, ${n}>(`,`  return ${o}(array<vec3f, ${n}>(`).replace(/\);\n}\n$/,`), max(vec3f(${i(0)}, ${i(1)}, ${i(2)}) + head_${t}.v[${c+3*s}].xyz, vec3f(0.0)));
}
`)}},G=(t,e,a,n)=>{const s=t.nets[e].at(-1),l=W({...t,nets:{...t.nets,[e]:j(t.nets[e])}},e,a),c=s.w[0].length,h=O(c),i=new Float32Array(l.length+(3*h+1)*4);i.set(l);for(let o=0;o<3;o++){const w=s.w[2*L+o];for(let u=0;u<c;u++)i[l.length+o*h*4+u]=w[u]*n[o];i[l.length+3*h*4+o]=s.b[2*L+o]*n[o]}return i},Y=`// What falls on each place of the cocoon, over a grid: how much of each lamp's light comes by the pupa inside; and what
// the light inside comes to there, as a share of what it was learnt with (a ball of light in the middle).
struct Field { w: u32, h: u32, layer: u32, inner: u32 }
@group(1) @binding(0) var fieldOut: texture_storage_2d_array<rgba16float, write>;
@group(1) @binding(1) var<uniform> field: Field;

// the pupa: blunt head up, eyes, wing cases that end in a step, ringed and tapering below; it bends its rings
fn pupa(p: vec3f) -> f32 {
  let size = body.pupa.w;
  let q = (p - body.pupa.xyz) / size;
  let side = vec3f(0.0, body.spine.yz);
  let other = cross(vec3f(1.0, 0.0, 0.0), side);
  let tail = clamp(-q.x / 0.5, 0.0, 1.2);
  let a = dot(q, side) - body.spine.x * tail * tail;
  let o = dot(q, other);
  let x = q.x / 0.56;
  var r = 0.27 * pow(max(1.0 - x * x, 0.0), 0.42) * mix(1.0, 0.60, smoothstep(0.05, -1.0, x));
  let neck = (x - 0.62) / 0.09;
  r *= 1.0 - 0.13 * exp(-neck * neck);
  r *= 1.0 + 0.09 * smoothstep(-0.15, -0.10, x);
  r *= 1.0 + 0.075 * sin(q.x * 40.0) * smoothstep(-0.10, -0.2, x);
  var d = length(vec2f(a, o)) - r;
  let cap = max(abs(x) - 1.0, 0.0) * 0.56;
  d = select(d * 0.7, length(vec2f(max(d, 0.0), cap)) * 0.7, cap > 0.0);
  // eyes; and the tail's hook
  let e = length(vec3f(q.x - 0.41, a - 0.06, abs(o) - 0.185)) - 0.055;
  let t = length(vec3f(q.x + 0.585, a - body.spine.x * 1.1, o)) - 0.022;
  return size * min(d, min(e, t) * 0.9);
}
// how clear the way is from p along d for \`far\`, softer by \`open\` the farther from p it is stopped
fn clearWay(p: vec3f, d: vec3f, far: f32, near: f32, open: f32) -> f32 {
  var least = 1.0;
  var s = 0.012;
  for (var k = 0; k < 26; k++) {
    let h = pupa(p + d * s);
    least = min(least, 0.5 + 0.5 * h / (near + open * s));
    s += max(h, 0.016);
    if (s > far || least <= 0.0) { break; }
  }
  return smoothstep(0.0, 1.0, clamp(least, 0.0, 1.0));
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= field.w || id.y >= field.h) { return; }
  let phi = (f32(id.x) + 0.5) / f32(field.w) * 6.28318530718;
  let th = (f32(id.y) + 0.5) / f32(field.h) * 3.14159265359;
  let own = vec3f(cos(th), sin(th) * cos(phi), sin(th) * sin(phi));
  let s = shapes[0];
  let p = own * radial(s, own);
  let view = normalize(body.eye.xyz - p);
  if (dot(own, view) < -0.8) { return; }
  let n = normalize(p / vec3f(s.abp.x * s.abp.x, s.abp.y * s.abp.y, s.abp.y * s.abp.y));
  // its body is in the way of what comes from behind
  var by = vec3f(1.0);
  for (var k = 0u; k < 3u; k++) {
    let l = lampDir(k);
    let through = smoothstep(0.25, -0.15, dot(n, l));
    if (through > 0.0) { by[k] = 1.0 - 0.8 * through * (1.0 - clearWay(p, l, 1.5, 0.03, 0.22)); }
  }
  let to = body.lamp.xyz - p;
  let far = length(to);
  let d = to / far;
  let falls = max(dot(-n, d), 0.0) / (far * far + 0.03);
  var inner = body.lamp.w / (far * far + 0.5) + 0.42 * falls * clearWay(p, d, far, 0.03, 0.17);
  let r0 = length(p);
  inner /= max(dot(n, p / r0), 0.3) / (r0 * r0) * 0.36;
  // the silk isn't quite closed: what is right behind it shows
  inner *= 1.0 - body.spine.w * (1.0 - clearWay(p, -view, 1.3, 0.010, 0.13));
  textureStore(fieldOut, id.xy, field.layer, vec4f(by, inner));
}
`,R=(t,e)=>{const a=[];for(let n=0;n<3;n++)for(let s=0;s<3;s++)a.push(t[n*3]*e[s]+t[n*3+1]*e[3+s]+t[n*3+2]*e[6+s]);return a},U=t=>[Math.cos(t),0,Math.sin(t),0,1,0,-Math.sin(t),0,Math.cos(t)],D=t=>[Math.cos(t),-Math.sin(t),0,Math.sin(t),Math.cos(t),0,0,0,1],E=R(D(.1),R(U(.6),D(Math.PI/2))),C=Math.PI*2,I=(t,e,a)=>{const n=Math.min(1,Math.max(0,(a-t)/(e-t)));return n*n*n*(n*(n*6-15)+10)},J=(t,e,a)=>{const n=(t%1+1)%1,s=e==="lantern"?1:e==="day"?0:I(.14,.34,n)*(1-I(.76,.94,n)),l=(c,h)=>Math.sin(C*c*n+h);return s*(1+a*(.05*l(16,0)+.035*l(37,1)+.03*l(61,2)*l(7,1)))},Q=(t,e,a)=>{const n=b=>[0,1,2].map($=>t[$]*b[0]+t[3+$]*b[1]+t[6+$]*b[2]),s=n([0,0,1]),l=n([0,-1,0]),c=Math.atan2(E[8],E[7])+.25,[h,i]=[Math.cos(c),Math.sin(c)],o=(b,$)=>Math.sin(C*b*e+$),w=Math.max(0,o(4,.4))**4+.6*Math.max(0,o(7,2.2))**8,u=.04+.02*o(3,1)+.15*w*o(36,0),z=-.03+.12*l[0]+.012*w*o(72,1),g=.1*o(2,.5)+.06*w*o(18,0),[A,r]=[h*Math.cos(g)-i*Math.sin(g),h*Math.sin(g)+i*Math.cos(g)],p=.585-.27*a,d=Math.hypot(s[1],s[2])||1,y=.6*o(3,1.9),[v,x]=[s[1]/d,s[2]/d],[f,m]=[-(v*Math.cos(y)-x*Math.sin(y)),-(v*Math.sin(y)+x*Math.cos(y))],M=o(2,2.3),k=.34-.14*M*M;return{lamp:[.6*M,f*k,m*k],pupa:[z,A*p,r*p,a],spine:[u,A,r]}},P=`@group(0) @binding(4) var spread: texture_2d<f32>;
// half-size pixels of blur: into the gather from here on
fn wider(b: f32) -> f32 { return smoothstep(1.0, 1.6, b); }
const NEAR = 28;
const REACH = 3.6;                          // full-size pixels: all the blur left to \`lay\`
@fragment
fn lay(o: Out) -> @location(0) vec4f {
  let size = vec2f(textureDimensions(sharp));
  let c = textureSampleLevel(sharp, smp, o.uv, 0.0).rgb;
  let own = textureSampleLevel(soft, smp, o.uv, 0.0).xyz;
  let ob = abs(blurOf(own));
  // what the gather spread, a wide tent: half-size pixels don't show
  let t = 1.0 / vec2f(textureDimensions(spread));
  var s = vec4f(0.0);
  for (var i = 0; i < 4; i++) { s += 0.25 * textureSampleLevel(spread, smp, o.uv + (vec2f(f32(i & 1), f32(i >> 1)) - 0.5) * t, 0.0); }
  // and the small blurs, as the gather does them: every pixel near spread over its own disc. Not where all about is sharp
  // (eight looks round it), which is most of the picture
  var most = ob;
  for (var i = 0; i < 8; i++) {
    let a = f32(i) * 0.785398 + 0.39;
    most = max(most, abs(blurOf(textureSampleLevel(soft, smp, o.uv + vec2f(cos(a), sin(a)) * (1.5 + f32(i & 1) * 1.6) / size, 0.0).xyz)));
  }
  let gap = 64.0 * (1.0 - smoothstep(0.2, 0.9, own.y));
  var sum = vec3f(0.0);
  var cover = 0.0;
  var all = 0.0;
  for (var i = 0; i < select(0, NEAR, most > 0.6); i++) {
    let u = (f32(i) + 0.5) / f32(NEAR);
    let r = pow(u, INWARD) * REACH;
    let area = 2.0 * r * REACH * INWARD * pow(u, INWARD - 1.0) / f32(NEAR);
    let a = f32(i) * 2.39996323;
    let at = o.uv + vec2f(cos(a), sin(a)) * r / size;
    let q = textureSampleLevel(soft, smp, at, 0.0).xyz;
    var b = abs(blurOf(q));
    // what is behind doesn't spill over what is sharp in front
    if (b > 0.6 && q.z > 0.0 && b > ob) { b = min(b, ob * 2.0 + gap); }
    let reach = clamp(b - r + 1.0, 0.0, 1.0);
    let w = reach * area / (b * b + b + 0.3333);
    let m = smoothstep(0.7, 1.4, b) * (1.0 - wider(b * 0.5));
    sum += textureSampleLevel(sharp, smp, at, 0.0).rgb * w * m;
    cover += w * m;
    all += w;
  }
  let k = 1.0 / max(all, 1.0);
  let n = vec4f(sum * k, min(cover * k, 1.0));
  // the two blurred layers are of blurs apart, so they add; what is left of the pixel is its own, if it is sharp
  let covered = min(s.a + n.a, 1.0);
  let blurred = smoothstep(0.7, 1.4, ob);
  return vec4f(c * (1.0 - covered) * (1.0 - blurred * smoothstep(0.05, 0.6, covered)) + n.rgb + s.rgb, 1.0);
}
`,V=t=>{const e=t.replace("let s = smoothstep(0.35, 0.8, b);","let s = wider(b);").replace(/@group\(0\) @binding\(4\) var spread[\s\S]*$/,P);if(!e.includes("fn wider")||e.includes("smoothstep(0.35, 0.8, b)"))throw new Error("near-lens: lens.wgsl has changed");return e};export{F as H,Y as a,G as f,J as g,K as h,Q as i,B as l,V as n};
