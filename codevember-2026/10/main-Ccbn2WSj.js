import{s as Na,g as _a,S as Ca,f as Ia}from"./cap-CmnSi4Zn.js";import{P as Va,V as Be}from"./three.module-CcsU50Dm.js";const Da=`// halves a picture: for the mip chains of the sand's maps and of the caustics

@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var smp: sampler;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs(@builtin(vertex_index) i: u32) -> VOut {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  var o: VOut;
  o.pos = vec4f(p * 2.0 - 1.0, 0.0, 1.0);
  o.uv = vec2f(p.x, 1.0 - p.y);
  return o;
}

@fragment
fn fs(in: VOut) -> @location(0) vec4f { return textureSampleLevel(src, smp, in.uv, 0.0); }

/** halves a picture more softly, each texel a tent over four each way (1 3 3 1): a plain halving's squares show
 * when its smaller copies are looked at close, as the shafts of light look at the caustic map's */
@fragment
fn fsHalfSoft(in: VOut) -> @location(0) vec4f {
  let t = 0.75 / vec2f(textureDimensions(src));
  return 0.25 * (textureSampleLevel(src, smp, in.uv + vec2f(-t.x, -t.y), 0.0) + textureSampleLevel(src, smp, in.uv + vec2f(t.x, -t.y), 0.0) +
    textureSampleLevel(src, smp, in.uv + vec2f(-t.x, t.y), 0.0) + textureSampleLevel(src, smp, in.uv + vec2f(t.x, t.y), 0.0));
}

/** a small tent over three texels each way: the caustic map's fold edges are drawn hard, and show as steps close up */
@fragment
fn fsSoft(in: VOut) -> @location(0) vec4f {
  let t = 0.5 / vec2f(textureDimensions(src));
  return 0.25 * (textureSampleLevel(src, smp, in.uv + vec2f(-t.x, -t.y), 0.0) + textureSampleLevel(src, smp, in.uv + vec2f(t.x, -t.y), 0.0) +
    textureSampleLevel(src, smp, in.uv + vec2f(-t.x, t.y), 0.0) + textureSampleLevel(src, smp, in.uv + vec2f(t.x, t.y), 0.0));
}

/** a wide soft blur, one way then the other: the sand as the light mesh sees it, without ripples or sharp rocks */
fn gauss(uv: vec2f, way: vec2f) -> vec4f {
  let t = way / vec2f(textureDimensions(src));
  var sum = vec4f(0.0);
  var total = 0.0;
  for (var k = -10; k <= 10; k++) {
    let w = exp(-f32(k * k) / 32.0);
    sum += w * textureSampleLevel(src, smp, uv + f32(k) * t, 0.0);
    total += w;
  }
  return sum / total;
}
@fragment
fn fsGaussX(in: VOut) -> @location(0) vec4f { return gauss(in.uv, vec2f(1.0, 0.0)); }
@fragment
fn fsGaussY(in: VOut) -> @location(0) vec4f { return gauss(in.uv, vec2f(0.0, 1.0)); }

/** a wider tent, three texels each way: the shafts of light, drawn small and grainy, laid softly over the picture */
@fragment
fn fsWide(in: VOut) -> @location(0) vec4f {
  let t = 1.0 / vec2f(textureDimensions(src));
  var sum = vec4f(0.0);
  for (var j = -1; j <= 1; j++) {
    for (var i = -1; i <= 1; i++) {
      sum += f32((2 - abs(i)) * (2 - abs(j))) * textureSampleLevel(src, smp, in.uv + vec2f(f32(i), f32(j)) * t, 0.0);
    }
  }
  return sum / 16.0;
}
`,Je=`// shared by every pass of the tunnel: the settings, hashes, the tunnel's winding path

struct Uniforms {
  vp: mat4x4f,
  cam: vec4f, // where the eye is, the time
  tile: vec4f, // the tunnel's length before it repeats, its radius, the height map's width and height
  light: vec4f, // how far above the sand the rippling sheet of light is, the light's lean along the tunnel, the waves' strength, the colours' spread
  win: vec4f, // the light mesh: where it starts along the tunnel, its row step, its columns and rows
  sandA: vec4f, // ripples in the tunnel's length, their height, their lean, how loose their phases are
  sandB: vec4f, // how far the ripples wander, how much their spacing varies, the dunes' height, dunes in the tunnel's length
  sandC: vec4f, // the bore's own swell, how many rocks, their size, the seed
  lookA: vec4f, // fog, the caustics' strength, the light from all round, the direct light
  lookB: vec4f, // the water's colour, the sand's sparkle
  lookC: vec4f, // the sand's colour, the wave clock
  mesh: vec4f, // the wall mesh: where it starts, its finest row step, columns, rows in a band
  path: vec4f, // how far the tunnel winds: side to side, a finer wiggle, up and down; the light mesh's margin in columns
  misc: vec4f, // the caustic map's width and height, the specks, the picture's height
  light2: vec4f, // how many waves, how many colours are traced apart (1 or 3), the brightest a fold may be, the rocks' own roughness
  right: vec4f, // the eye's right; the sun's warmth
  up: vec4f, // the eye's up; how dark a shadow is
  misc2: vec4f, // the picture's width over its height, how far ahead the caustics are traced, how much a fold is widened (in cells of the light mesh), how far off the haze begins
  deep: vec4f, // the water's colour far off, deeper and bluer; how much sooner the reds are lost than the blues
  grass: vec4f, // how much the eelgrass sways, how much it leans with the current, pixels a unit wide at a unit's distance, how many shadows are plants
  shaft: vec4f, // the shafts of light in the water: how strong, how soft (a level of the caustic map), how far up from the sand they show, how much the specks light up in them
  lens: vec4f, // the nearest and the farthest the eye sees; a turn of an angle in the loop being recorded, as a rate (none: no loop); one spare
  waves: array<vec4f, 64>, // each wave: turns round the tunnel, turns per unit along, turns per second, phase; then its slope along each way
};
@group(0) @binding(0) var<uniform> U: Uniforms;

const PI = 3.14159265;
const TAU = 6.2831853;

fn hashu(x0: u32) -> u32 {
  var x = x0;
  x ^= x >> 16u;
  x *= 0x7feb352du;
  x ^= x >> 15u;
  x *= 0x846ca68bu;
  x ^= x >> 16u;
  return x;
}
fn h01(x: u32) -> f32 { return f32(hashu(x) >> 8u) / 16777216.0; }
fn hash2(a: i32, b: i32, salt: u32) -> u32 { return hashu((bitcast<u32>(a) * 0x8da6b343u) ^ hashu(bitcast<u32>(b) * 0xd8163841u + salt)); }

/** the middle of the tunnel at a distance along it: it winds, and comes back to where it was after one length */
fn centre(z: f32) -> vec3f {
  let k = TAU / U.tile.x;
  return vec3f(U.path.x * sin(k * z) + U.path.y * sin(3.0 * k * z + 1.7), U.path.z * sin(2.0 * k * z + 0.6), z);
}
fn heading(z: f32) -> vec3f {
  let k = TAU / U.tile.x;
  return normalize(vec3f(U.path.x * k * cos(k * z) + U.path.y * 3.0 * k * cos(3.0 * k * z + 1.7), U.path.z * 2.0 * k * cos(2.0 * k * z + 0.6), 1.0));
}
/** the ring's two axes at a distance along the tunnel, square to its heading */
fn ringAxes(z: f32) -> mat3x3f {
  let t = heading(z);
  let a = normalize(cross(vec3f(0.0, 1.0, 0.0), t));
  return mat3x3f(a, cross(t, a), t);
}

fn toClip(p: vec3f) -> vec4f {
  var c = U.vp * vec4f(p, 1.0);
  // three's projection maps depth to [-1, 1]; WebGPU keeps [0, 1]
  c.z = (c.z + c.w) * 0.5;
  return c;
}

/** a place on the wall: an angle round the tunnel, a distance along it, a height above the bare wall */
struct Spot {
  p: vec3f,
  up: vec3f, // toward the middle of the tunnel: up, to whatever sits on the sand
  round: vec3f,
  along: vec3f,
};
fn spot(a: f32, z: f32, lift: f32) -> Spot {
  let ax = ringAxes(z);
  let er = ax[0] * cos(a) + ax[1] * sin(a);
  var o: Spot;
  o.p = centre(z) + (U.tile.y - lift) * er;
  o.up = -er;
  o.round = -ax[0] * sin(a) + ax[1] * cos(a);
  o.along = ax[2];
  return o;
}

/** what the water does to light over a distance: reds go first */
fn through(dist: f32) -> vec3f {
  // (clear up to a little way off, then hazing: what is close keeps its own colour)
  let far = dist - U.misc2.w * (1.0 - exp(-dist / max(U.misc2.w, 1e-3)));
  return exp(-far * U.lookA.x * mix(vec3f(1.0), vec3f(1.9, 0.85, 0.6), U.deep.w));
}

/** a colour seen through that much water: dimmed, and the water's own colour in its place, deeper the farther */
fn hazed(c: vec3f, dist: f32) -> vec3f {
  let t = through(dist);
  let water = mix(U.lookB.rgb, U.deep.rgb, 1.0 - exp(-dist * U.lookA.x * 0.8));
  return c * t + water * (1.0 - t.g);
}


/**
 * How bright the light is part of the way down from the sheet to the sand (\`down\`: 0 at the sheet, 1 on the sand),
 * given how bright it is where it lands: even at the sheet, all of what the caustic map holds at the sand, and
 * between them a share of each. (A share, and not the lens's own law, one over one less the way down times its
 * power: read straight above where it lands, that law's average falls short of one, and the water went dark.)
 */
fn gathered(landed: f32, down: f32) -> f32 { return 1.0 + (landed - 1.0) * pow(clamp(down, 0.0, 1.0), U.shaft.z); }

/** a rate (of an angle, a second), brought to a whole number of turns in the loop when one is being recorded, so
 * that whatever sways at it is back where it began when the loop comes round */
fn beat(rate: f32) -> f32 {
  if (U.lens.z <= 0.0) { return rate; }
  return max(round(rate / U.lens.z), 1.0) * U.lens.z;
}
`,Qe=9,K=8,Ne=(h,a)=>[h[0]-a[0],h[1]-a[1],h[2]-a[2]],kt=(h,a)=>[h[1]*a[2]-h[2]*a[1],h[2]*a[0]-h[0]*a[2],h[0]*a[1]-h[1]*a[0]],we=(h,a)=>h[0]*a[0]+h[1]*a[1]+h[2]*a[2],et=h=>{const a=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/a,h[1]/a,h[2]/a]},la=(h,a,E)=>{const e=Math.min(1,Math.max(0,(E-h)/(a-h)));return e*e*(3-2*e)},ca=(h,a,E)=>{const e=h.length,s=h[0].length,v=[],y=[];for(let r=0;r<e;r++)for(let d=0;d<=s;d++){const U=d%s,M=h[Math.min(r+1,e-1)][U],u=h[Math.max(r-1,0)][U],L=h[r][(U+1)%s],f=h[r][(U+s-1)%s];let c=et(kt(Ne(M,u),Ne(L,f)));we(c,Ne(h[r][U],a[r]))<0&&(c=[-c[0],-c[1],-c[2]]),v.push(...h[r][U],...c,...E(r,d))}for(let r=0;r<e-1;r++)for(let d=0;d<s;d++){const U=r*(s+1)+d,M=(r+1)*(s+1)+d;y.push(U,M,U+1,U+1,M,M+1)}return{verts:v,idx:y}},Fa=async h=>{const a=await(await fetch(h)).arrayBuffer(),E=new DataView(a),e=E.getUint32(12,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(a,20,e))),v=20+e+8,y=s.meshes[0].primitives[0],r=(H,X)=>{const ae=s.accessors[H],ye=s.bufferViews[ae.bufferView],Pe=v+(ye.byteOffset??0)+(ae.byteOffset??0),Ae=ye.byteStride??X*4;return Array.from({length:ae.count},(He,_e)=>Array.from({length:X},(tt,Ce)=>E.getFloat32(Pe+_e*Ae+Ce*4,!0)))},d=([H,X,ae])=>[H,ae,-X],U=r(y.attributes.POSITION,3).map(d),M=r(y.attributes.NORMAL,3).map(d),u=r(y.attributes.TEXCOORD_0,2),L=s.accessors[y.indices],f=s.bufferViews[L.bufferView],c=v+(f.byteOffset??0)+(L.byteOffset??0),p=Uint32Array.from({length:L.count},(H,X)=>L.componentType===5125?E.getUint32(c+X*4,!0):E.getUint16(c+X*2,!0)),l=et([-.6829,.0257,.7302]),i=[.302,.953,.011],t=we(i,l),w=et([-(i[0]-l[0]*t),-(i[1]-l[1]*t),-(i[2]-l[2]*t)]),B=kt([-l[0],-l[1],-l[2]],w);let R=-1e9,T=-1e9,G=1e9;for(const H of U)R=Math.max(R,we(H,l)),T=Math.max(T,we(H,w)),G=Math.min(G,we(H,w));const P=T-G,_=.04*P,C=new Float32Array(U.length*Qe);U.forEach((H,X)=>{const ae=M[X];C.set([(we(H,w)-(T+G)/2)/P,(R-we(H,l)-_)/P,we(H,B)/P,we(ae,w),-we(ae,l),we(ae,B),u[X][0],u[X][1],0],X*Qe)});const q=s.images[s.textures[s.materials[y.material].pbrMetallicRoughness.baseColorTexture.index].source],J=s.bufferViews[q.bufferView],ee=new Blob([new Uint8Array(a,v+(J.byteOffset??0),J.byteLength)],{type:q.mimeType}),W=await createImageBitmap(ee),$=[W];for(let H=W.width>>1,X=W.height>>1;H>=4&&X>=4;H>>=1,X>>=1)$.push(await createImageBitmap(ee,{resizeWidth:H,resizeHeight:X,resizeQuality:"high"}));return{verts:C,idx:p,pictures:$}},wt=h=>{const a=.088*(h<.36?Math.pow(h/.36,.55):1-.68*Math.pow(la(.36,1,h),1.15)),E=.057*(h<.22?Math.pow(h/.22,.6):1-.88*Math.pow((h-.22)/.78,1.2));return[a,E]},qa=()=>{const s=[],v=[];for(let c=0;c<=30;c++){const p=Math.max(c/30,.004),[l,i]=wt(p),t=.48-.85*p,w=[];for(let B=0;B<16;B++){const R=B/16*Math.PI*2,T=Math.cos(R),G=Math.sin(R),P=Math.pow(Math.pow(Math.abs(T),2.4)+Math.pow(Math.abs(G),2.4),-1/2.4);w.push([t,l*G*P*(G>0?.9:1.05),i*T*P])}s.push(w),v.push([t,0,0])}const y=ca(s,v,(c,p)=>[c/30,p/16,0]),r=y.verts,d=y.idx,U=(c,p)=>{const l=et(kt(Ne(c[1],c[0]),Ne(c[2],c[0]))),i=r.length/Qe;for(const t of c)r.push(...t,...l,(.48-t[0])/.85,0,p);for(let t=1;t<c.length-1;t++)d.push(i,i+t,i+t+1)},M=c=>wt((.48-c)/.85)[0]*.9,u=c=>-wt((.48-c)/.85)[0]*1.05,L=c=>wt((.48-c)/.85)[1],f=.48-.85+.012;U([[f,.034,0],[-.45,.075,0],[-.53,.125,0],[-.455,0,0],[f,0,0]],2),U([[f,-.034,0],[f,0,0],[-.455,0,0],[-.53,-.125,0],[-.45,-.075,0]],2),U([[.1,M(.1)-.006,0],[.075,M(.08)+.062,0],[.03,M(.03)+.03,0],[0,M(0)-.006,0]],1),U([[-.11,M(-.11)-.005,0],[-.14,M(-.14)+.058,0],[-.2,M(-.2)+.022,0],[-.215,M(-.215)-.005,0]],1),U([[-.1,u(-.1)+.005,0],[-.215,u(-.215)+.005,0],[-.2,u(-.2)-.022,0],[-.135,u(-.135)-.055,0]],1);for(const c of[-1,1])U([[.275,.022,c*L(.275)*.96],[.25,-.012,c*L(.25)*.98],[.15,0,c*(L(.15)+.045)],[.16,.04,c*(L(.16)+.035)]],1),U([[.12,u(.12)+.012,c*.02],[.05,u(.05)+.012,c*.02],[.03,u(.03)-.035,c*.05]],1);return{verts:new Float32Array(r),idx:new Uint32Array(d)}},zt=h=>()=>{let a=h+=1831565813;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296},Wa=(h,a,E)=>{const e=zt(a*31+5),s=new Float32Array(h*K);for(let v=0;v<h;v++)s.set([e()*Math.PI*2,e()*E,.085+.06*e(),e()*Math.PI*2,0,e(),0,0],v*K);return s},Q=(h,a,E=!1)=>{if(!(a>0))return h;const e=2*Math.PI/a,s=Math.round(Math.abs(h)/e);return(h<0?-1:1)*(E?s:Math.max(s,1))*e},Ha=(h,a,E,e=0)=>{const s=zt(a*53+11),v=[];let y=0;for(let r=0;r<h;r++){const d=s()<.7,U=[],M=s()<.5?4:5;for(let f=0;f<M;f++)U.push({back:f*(.13+.1*s()),side:(f===0?0:(f%2?1:-1)*(.07+.1*s()))+.03*(s()-.5),lift:.075+.08*s(),phase:s()*6.28,size:.27+.1*s(),sway:s()*6.28,was:0,wasAt:0,nose:0,beat:0,w:[]});let u=d?.36+.5*s():-(.2+.3*s()),L=(r+s()*.7)/h*E;if(e>0){const f=d?r%3===2?2:1:-1;u=E/e*f,f===1&&(L=1.1+1.25*y++)}v.push({z0:L,a0:s()*Math.PI*2,vz:u,va:Q((s()<.5?-1:1)*(.1+.3*s()),e),p1:s()*6.28,p2:s()*6.28,w:[.11,.37,.19].map(f=>Q(f,e)),fish:U});for(const f of U)f.beat=Q((7+11*Math.abs(u))*(.9+.2*s()),e),f.w=[Q(.5,e),Q(.33,e),Q(.13*f.beat,e)]}return v},re=12,Xa=(h,a,E,e,s,v,y,r,d,U)=>{let M=0;const u=(p,l)=>[p.a0+p.va*l+.4*Math.sin(p.w[0]*l+p.p2)+.12*Math.sin(p.w[1]*l+p.p1),p.z0+p.vz*l+.45*Math.sin(p.w[2]*l+p.p1)],L=(p,l)=>{const i=u(p,l-.06),t=u(p,l+.06);return{psi:Math.atan2(s*(t[0]-i[0]),t[1]-i[1]),speed:Math.hypot(s*(t[0]-i[0]),t[1]-i[1])/.12}},f=6.5,c=(p,l,i)=>{const t=L(p,i).psi,w=l.side*Math.cos(t)/s,B=-l.side*Math.sin(t);let R=0,T=0;for(let G=-68;G<=120;G++){const[P,_]=u(p,i+G*.025),C=Math.pow(Math.cos(Math.PI*(G-26)/192),2);R+=C*Math.exp(f*y(P+w,_+B)),T+=C}return Math.log(R/T)/f};for(const p of h)for(const l of p.fish){if((M+1)*re>r.length)return M;const i=L(p,a),t=a-l.back/Math.max(i.speed,.15),w=L(p,t),B=L(p,t+.25).psi-L(p,t-.25).psi,R=l.side*(1+.25*Math.sin(l.w[0]*a+l.sway)),[T,G]=u(p,t),P=T+R*Math.cos(w.psi)/s;let _=G-R*Math.sin(w.psi);_=E-3+((_-E+3)%e+e)%e;const C=l.lift*(1+.2*Math.sin(l.w[1]*a+l.sway*1.7)),q=c(p,l,t),J=q+C,ee=t-l.wasAt,W=ee>1e-4&&ee<.2?Math.atan2(q-l.was,ee*Math.max(w.speed,.15)):l.nose;l.nose+=(W-l.nose)*.2,l.was=q,l.wasAt=t,r.set([P,_,w.psi,l.size,J,l.phase+t*l.beat,Math.max(-1,Math.min(1,B*1.6)),l.sway,.7*l.nose,l.w[2]*t+6*l.sway,0,0],M*re),d.set([P,_+v*C,w.psi,.55*l.size*(1+C),.15*l.size*(1+3*C),.95/(1+2.5*C),0,0],(U+M)*K),M++}return M},Ya=(h,a,E,e,s,v)=>{const y=zt(a*97+3),r=5,d=15,U=Float32Array.from({length:r*d},()=>y()),M=(c,p)=>{const l=c/(Math.PI*2)*r,i=p/E*d,t=Math.floor(l),w=Math.floor(i),B=l-t,R=i-w,T=B*B*(3-2*B),G=R*R*(3-2*R),P=(_,C)=>U[(_%r+r)%r+(C%d+d)%d*r];return(P(t,w)*(1-T)+P(t+1,w)*T)*(1-G)+(P(t,w+1)*(1-T)+P(t+1,w+1)*T)*G},u=[],L=[];let f=0;for(let c=0;f<h&&c<h*30;c++){const p=y()*Math.PI*2,l=y()*E,i=M(p,l);if(i<.6&&y()>.03)continue;f++;const t=s*(.55+.6*y())*(.75+.9*Math.max(i-.5,0)),w=(y()-.5)*.8,B=5+Math.floor(y()*5);for(let R=0;R<B;R++)u.push(p+(y()-.5)*.012/e,l+(y()-.5)*.012,t*(.6+.4*y()),w+(y()-.5)*.25,.0042+.003*y(),y()*10,.45+.7*y(),y());L.push(p,l+v*.3*t+.25*t*Math.cos(w),w,.42*t,.05+.12*t,.42,0,1)}return{leaves:new Float32Array(u),shadows:new Float32Array(L),plants:f}},ja=()=>{const s=c=>.074*(c<.3?Math.pow(c/.3,.6):1-.8*Math.pow(la(.3,1,c),1.1)),v=c=>.046*(c<.25?Math.pow(c/.25,.65):1-.9*Math.pow((c-.25)/.75,1.15)),y=[],r=[];for(let c=0;c<=11;c++){const p=Math.max(c/11,.01),l=.5-.84*p,i=[];for(let t=0;t<8;t++){const w=t/8*Math.PI*2;i.push([l,s(p)*Math.sin(w),v(p)*Math.cos(w)])}y.push(i),r.push([l,0,0])}const d=ca(y,r,(c,p)=>[c/11,p/8,0]),U=d.verts,M=d.idx,u=(c,p)=>{const l=et(kt(Ne(c[1],c[0]),Ne(c[2],c[0]))),i=U.length/Qe;for(const t of c)U.push(...t,...l,(.5-t[0])/.84,0,p);for(let t=1;t<c.length-1;t++)M.push(i,i+t,i+t+1)},L=.5-.84+.01;u([[L,.016,0],[-.43,.06,0],[-.5,.115,0],[-.415,0,0],[L,0,0]],2),u([[L,-.016,0],[L,0,0],[-.415,0,0],[-.5,-.115,0],[-.43,-.06,0]],2);const f=c=>s((.5-c)/.84);return u([[.03,f(.03)-.004,0],[-.01,f(-.01)+.05,0],[-.07,f(-.07)+.012,0],[-.08,f(-.08)-.004,0]],1),{verts:new Float32Array(U),idx:new Uint32Array(M)}},Ka=(h,a,E,e,s=0)=>{const v=zt(E*71+29),y=[];for(let r=0;r<h;r++){const d=[];for(let f=0;f<a;f++)d.push({lag:2.4*Math.pow(v(),1.5),r:Math.sqrt(v())*(.55+.45*v()),turn:v()*Math.PI*2,spin:Q((v()-.5)*.5,s,!0),along:(v()-.5)*.3,phase:v()*6.28,size:.066+.024*v(),own:v(),aside:0,asideAt:-1,beat:0,w:[Q(.7,s),Q(1.3,s)]});const U=5+4*v(),M=s>0?Math.max(1,Math.round(s/U)):0,u=(r+.3+v()*.4)/h*e;y.push({z0:s>0?1.1+1.9*r:u,a0:v()*Math.PI*2,vz:s>0?e/s:.66+.2*v(),va:Q((v()<.5?-1:1)*(.06+.16*v()),s),slosh:0,rate:Q(.13+.06*v(),s),every:M?s/M:U,starts:M,salt:Math.floor(v()*1e6),p:Array.from({length:6},()=>v()*6.28),w:[.13,.41,.17,.53].map(f=>Q(f,s)),fish:d});const L=y[r];L.slosh=(L.vz-.28)*(.75+.25*v())/L.rate;for(const f of d)f.beat=Q((16+22*L.vz)*(.9+.2*v()),s),f.w.push(Q(.05*f.beat,s))}return y},nn=h=>{let a=Math.imul(h^h>>>16,2146121005);return a=Math.imul(a^a>>>15,2221713035),((a^a>>>16)>>>0)/4294967296},Ja=(h,a,E,e,s,v,y,r,d,U,M)=>{let u=0;const L=(i,t)=>{const w=i.a0+i.va*t+.8*Math.sin(i.w[0]*t+i.p[0])+.25*Math.sin(i.w[1]*t+i.p[1]),B=v*(.36+.2*Math.sin(i.w[2]*t+i.p[2])+.07*Math.sin(i.w[3]*t+i.p[3]));let R=B*Math.cos(w),T=B*Math.sin(w);const G=Math.floor(t/i.every);for(let _=G-1;_<=G;_++){const C=i.starts?(_%i.starts+i.starts)%i.starts:_,q=(t-(_+.7*nn(C*2+i.salt))*i.every)/.35;if(q<=0)continue;const J=.14*.25*q*q*Math.exp(2-q)*(.5+nn(C*2+1+i.salt)),ee=nn(C*2+7+i.salt)*Math.PI*2;R+=J*Math.cos(ee),T+=J*Math.sin(ee)}const P=i.vz+i.slosh*i.rate*Math.cos(i.rate*t+i.p[4]);return[R,T,i.z0+i.vz*t+i.slosh*Math.sin(i.rate*t+i.p[4]),P]},f=(i,t,w)=>{const[B,R,T,G]=L(i,w-t.lag),P=.2*Math.min(1.5,Math.max(.65,Math.sqrt(i.vz/Math.max(G,.15)))),_=t.turn+t.spin*w,C=t.r*P*(1+.2*Math.sin(t.w[0]*w+t.phase));return[B+C*Math.cos(_),R+C*Math.sin(_),T+t.along*P*2+.03*Math.sin(t.w[1]*w+t.phase*2)]},c=i=>{const t=((i[2]-E[2]+s/2)%s+s)%s-s/2;if(Math.abs(t)>=1)return;const w=e(E[2]+t);return[i[0]+w[0]-E[0],i[1]+w[1]-E[1],.5*t]},p=(i,t,w,B=f(i,t,w))=>{let[R,T]=B;const G=c(B);if(G){const q=Math.hypot(G[0],G[1],G[2]);if(q<.42){const J=.2*(1-q/.42)*(1-q/.42);R+=J*Math.cos(t.aside),T+=J*Math.sin(t.aside)}}const P=Math.hypot(R,T),_=v-r(Math.atan2(T,R),B[2])-.09,C=.12;if(P>_-C){const q=_-C*Math.exp(-(P-(_-C))/C);R*=q/P,T*=q/P}return[R,T,B[2]]},l=.06;for(const i of h)for(const t of i.fish){if((u+1)*re>d.length)return u;const w=f(i,t,a),B=c(w),R=B?Math.atan2(B[1],B[0]):t.aside,T=a-t.asideAt;if(!B||t.asideAt<0||T<0||T>.5)t.aside=R;else{let Xe=R-t.aside;Xe-=Math.PI*2*Math.round(Xe/(Math.PI*2)),t.aside+=Math.max(-2.5*T,Math.min(2.5*T,Xe))}t.asideAt=a;const G=p(i,t,a-l),P=p(i,t,a,w),_=p(i,t,a+l),C=Math.atan2(P[1],P[0]),q=Math.hypot(P[0],P[1]),J=Math.cos(C),ee=Math.sin(C),W=[(_[0]-G[0])/(2*l),(_[1]-G[1])/(2*l),(_[2]-G[2])/(2*l)],$=W[2],H=-W[0]*ee+W[1]*J,X=-(W[0]*J+W[1]*ee),ae=Math.hypot($,H),ye=Math.hypot(ae,X),Pe=Math.atan2(H,$),Ae=[(_[0]-2*P[0]+G[0])/(l*l),(_[1]-2*P[1]+G[1])/(l*l),(_[2]-2*P[2]+G[2])/(l*l)],He=-Ae[0]*ee+Ae[1]*J,_e=-Ae[2]*Math.sin(Pe)+He*Math.cos(Pe),tt=Math.max(-1,Math.min(1,1.1*_e/Math.max(ye,.2))),Ce=v-q,Ie=E[2]-3+((P[2]-E[2]+3)%s+s)%s;d.set([C,Ie,Pe,t.size,Ce,t.phase+a*t.beat,tt,t.own,Math.max(-.9,Math.min(.9,Math.atan2(X,Math.max(ae,.001)))),t.w[2]*a+40*t.own,0,0],u*re);const Ve=Math.max(Ce-r(C,P[2]),0);U.set([C,Ie+y*Ve,Pe,.6*t.size*(1+1.2*Ve),.22*t.size*(1+3*Ve),.3/(1+3*Ve),0,0],(M+u)*K),u++}return u},$a=`// what lives in the tunnel: rapana shells on the sand, grey mullet over it, and their shadows. The wall is "down"
// all the way round, so each is placed by an angle round the tunnel and a distance along it.

@group(0) @binding(1) var heightTex: texture_2d<f32>;
@group(0) @binding(2) var auxTex: texture_2d<f32>;
@group(0) @binding(3) var causticTex: texture_2d<f32>;
@group(0) @binding(4) var smp: sampler;

struct VIn {
  @location(0) pos: vec3f,
  @location(1) nrm: vec3f,
  @location(2) uvk: vec3f,
  @location(3) a: vec4f,
  @location(4) b: vec4f,
};
struct LifeOut {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) n: vec3f,
  // where on the wall's map the light that reaches this point would have landed
  @location(2) uv: vec2f,
  @location(3) uvk: vec3f,
  @location(4) model: vec3f,
  @location(5) mn: vec3f,
  @location(6) @interpolate(flat) own: f32,
  // how far short of the sand it is, as a part of the way down from the sheet of light: the light has gathered
  // that much less there (nothing, for what lies on the sand or keeps close over it)
  @location(7) high: f32,
};

/** light as the wall has it: the caustic map and the baked shadows read where this point's light was going */
/** the caustic and the baked shadow where a point's light was going (read before any branch) */
fn lightAt(uv: vec2f) -> vec2f { return vec2f(textureSample(causticTex, smp, uv).x, textureSample(auxTex, smp, uv).x); }

/** \`mirror\` is how much of a thing is silver: that much of it shows \`seen\`, what lies round it, in place of its own colour */
fn lightOn(world: vec3f, n: vec3f, uv: vec2f, albedo: vec3f, gloss: f32, lightHere: vec2f) -> vec3f { return lightWith(world, n, uv, albedo, gloss, lightHere, 0.0, vec3f(0.0)); }

/** (\`scale\` tips the normal a little, each scale of a fish its own way: where one catches the sun it sparkles) */
fn lightWith(world: vec3f, n: vec3f, uv: vec2f, albedo: vec3f, gloss: f32, lightHere: vec2f, mirror: f32, scale: vec3f) -> vec3f {
  let z = uv.y * U.tile.x;
  let a = uv.x * TAU;
  let ax = ringAxes(z);
  let er = ax[0] * cos(a) + ax[1] * sin(a);
  let lean = U.light.y;
  let toLight = -normalize(er + lean * ax[2]);
  let traced = 1.0 - smoothstep(U.misc2.y - 2.0, U.misc2.y - 0.4, z - U.cam.z);
  let web = max(1.0 + (lightHere.x - 1.0) * U.lookA.y * traced, 0.0);
  let shade = mix(1.0 - U.up.w, 1.0, lightHere.y);
  let sun = U.lookA.w * mix(vec3f(1.0), vec3f(1.12, 0.96, 0.7), U.right.w);
  let direct = max(mix(dot(n, toLight) * sqrt(1.0 + lean * lean), 1.0, 0.25), 0.0);
  let around = U.lookA.z * mix(U.lookB.rgb * 1.6, vec3f(1.0), 0.45) * (0.65 + 0.35 * dot(n, -er));
  let view = normalize(U.cam.xyz - world);
  let flash = pow(max(dot(reflect(-toLight, n), view), 0.0), 30.0);
  // (and a little of the water itself, seen in anything smooth at a glancing angle)
  let sheen = gloss * 0.35 * pow(1.0 - abs(dot(n, view)), 3.0) * U.lookB.rgb;
  var c = albedo * (sun * web * direct * shade + around) + gloss * flash * sun * web * shade + sheen;
  if (mirror > 0.0) {
    // what a silver side shows: lit sand, all round and flickering with the caustics here; the water's haze up and
    // down the tunnel; brighter toward the middle, where the light comes from
    let r = reflect(-view, n);
    let sand = U.lookC.rgb * (sun * min(web, 2.5) * shade + around);
    var seen = mix(sand, mix(U.lookB.rgb, vec3f(1.0), 0.45) * 1.2, 0.55 * smoothstep(0.5, 0.95, abs(dot(r, ax[2]))));
    seen *= 0.85 + 0.8 * max(dot(r, -er), 0.0);
    c = mix(c, albedo * seen * 1.15, mirror);
    // and the light itself in the silver. It comes from the whole middle of the tunnel, a line of light, so a
    // rounded side shows it as a bright streak down its length that slides round as the fish rolls and turns; with
    // a hard core, and single scales sparkling beside it; all of it flaring as a caustic passes over
    let sunny = sun * min(web, 4.0) * shade * mirror;
    let rnd = -ax[0] * sin(a) + ax[1] * cos(a);
    let toward = vec2f(dot(r, -er), dot(r, rnd));
    let rl = max(toward.x, 0.0) / max(length(toward), 1e-4) * smoothstep(0.1, 0.45, length(toward));
    let r2 = reflect(-view, normalize(n + scale));
    let t2 = vec2f(dot(r2, -er), dot(r2, rnd));
    let rs = max(t2.x, 0.0) / max(length(t2), 1e-4) * smoothstep(0.1, 0.45, length(t2));
    c += sunny * (0.5 * pow(rl, 6.0) + 3.5 * pow(rl, 60.0) + 9.0 * pow(rs, 300.0) * step(1e-4, dot(scale, scale)));
  }
  return hazed(c, length(world - U.cam.xyz));
}

// ---------------------------------------------------------------- rapana

@group(0) @binding(6) var shellTex: texture_2d<f32>;

/** a scanned shell, laid mouth to the sand as a living one goes, headed its own way */
@vertex
fn vsShell(in: VIn) -> LifeOut {
  let at = vec2f(in.a.x / TAU, in.a.y / U.tile.x);
  let ground = textureSampleLevel(heightTex, smp, at, 2.0).r;
  let c = cos(in.a.w);
  let s = sin(in.a.w);
  let p = vec3f(in.pos.x * c - in.pos.z * s, in.pos.y, in.pos.x * s + in.pos.z * c) * in.a.z;
  let n = vec3f(in.nrm.x * c - in.nrm.z * s, in.nrm.y, in.nrm.x * s + in.nrm.z * c);
  let sp = spot(in.a.x, in.a.y, ground + p.y);
  var o: LifeOut;
  o.world = sp.p + sp.along * p.x + sp.round * p.z;
  o.n = sp.along * n.x + sp.up * n.y + sp.round * n.z;
  o.uv = at + vec2f(p.z / (TAU * (U.tile.y - ground)), (p.x + U.light.y * p.y) / U.tile.x);
  o.uvk = in.uvk;
  o.model = in.pos;
  o.mn = in.nrm;
  o.own = in.b.y;
  o.pos = toClip(o.world);
  // none on a rock
  if (textureSampleLevel(heightTex, smp, at, 3.0).a > 0.1) { o.pos = vec4f(0.0, 0.0, 2.0, 1.0); }
  return o;
}

@fragment
fn fsShell(in: LifeOut) -> @location(0) vec4f {
  let here = lightAt(in.uv);
  var albedo = textureSample(shellTex, smp, in.uvk.xy).rgb;
  let n = normalize(in.n);
  // silt settled on what faces up
  let ax = ringAxes(in.uv.y * U.tile.x);
  let up = -(ax[0] * cos(in.uv.x * TAU) + ax[1] * sin(in.uv.x * TAU));
  albedo = mix(albedo, U.lookC.rgb * 0.7, 0.22 * pow(max(dot(n, up), 0.0), 2.0));
  return vec4f(lightOn(in.world, n, in.uv, albedo, 0.2, here), 1.0);
}

// ---------------------------------------------------------------- grey mullet

struct FIn {
  @location(0) pos: vec3f,
  @location(1) nrm: vec3f,
  @location(2) uvk: vec3f,
  @location(3) a: vec4f,
  @location(4) b: vec4f,
  @location(5) c: vec4f,
};

@vertex
fn vsFish(in: FIn) -> LifeOut {
  let at = vec2f(in.a.x / TAU, in.a.y / U.tile.x);
  let c = cos(in.a.z);
  let s = sin(in.a.z);
  // how high it swims and how its nose points come worked out along its path (life.ts), so it rises before a
  // stone and comes down after it in one easy line
  let lift = in.b.x;
  let pitch = in.c.x;
  var p = in.pos;
  var n = in.nrm;
  // the swim: a wave down the body that grows toward the tail, and the bend of a turn
  let tail = 0.5 - p.x;
  let amp = 0.01 + 0.075 * tail * tail;
  let ph = 6.5 * tail - in.b.y;
  p.z += amp * sin(ph) + 0.13 * in.b.z * tail * tail;
  let sl = -(0.15 * tail * sin(ph) + amp * 6.5 * cos(ph) + 0.26 * in.b.z * tail);
  n = normalize(vec3f(n.x - n.z * sl, n.y, n.z + n.x * sl));
  // it rolls a little as it goes and banks into its turns, so a flank comes round to the light and flashes
  let roll = 0.6 * in.b.z + 0.38 * sin(in.c.y);
  let cr = cos(roll);
  let sr = sin(roll);
  p = vec3f(p.x, p.y * cr - p.z * sr, p.y * sr + p.z * cr);
  n = vec3f(n.x, n.y * cr - n.z * sr, n.y * sr + n.z * cr);
  let cp = cos(pitch);
  let spn = sin(pitch);
  p = vec3f(p.x * cp - p.y * spn, p.x * spn + p.y * cp, p.z);
  n = vec3f(n.x * cp - n.y * spn, n.x * spn + n.y * cp, n.z);
  p *= in.a.w;
  let sp = spot(in.a.x, in.a.y, lift + p.y);
  let fwd = sp.along * c + sp.round * s;
  let side = -sp.along * s + sp.round * c;
  var o: LifeOut;
  o.world = sp.p + fwd * p.x + side * p.z;
  o.n = fwd * n.x + sp.up * n.y + side * n.z;
  o.uv = at + vec2f((p.x * s + p.z * c) / (TAU * (U.tile.y - lift)), (p.x * c - p.z * s + U.light.y * (lift + p.y)) / U.tile.x);
  o.uvk = in.uvk;
  o.model = in.pos;
  o.mn = in.nrm;
  o.own = in.b.w;
  o.pos = toClip(o.world);
  return o;
}

@fragment
fn fsFish(in: LifeOut) -> @location(0) vec4f {
  var n = normalize(in.n);
  let here = lightAt(in.uv);
  let view = normalize(U.cam.xyz - in.world);
  let dist = length(U.cam.xyz - in.world);
  if (in.uvk.z > 0.5) {
    // fins: thin, pale grey-blue, rayed, lit from either side
    if (dot(n, view) < 0.0) { n = -n; }
    let ray = 0.8 + 0.2 * sin(in.model.y * 420.0 + in.model.x * 160.0);
    return vec4f(lightWith(in.world, n, in.uv, vec3f(0.5, 0.56, 0.62) * ray, 0.3, here, 0.25, vec3f(0.0)), 1.0);
  }
  // silver: bright mirror flanks and belly, a grey-green back that is still half mirror
  let lat = normalize(in.mn).y;
  let back = smoothstep(0.15, 0.8, lat);
  var albedo = mix(vec3f(0.95, 0.96, 0.97), vec3f(0.3, 0.35, 0.34), back);
  // scales: a net of dark edges in diamonds, each scale catching the light a little differently; rows of them read
  // as faint lines along the body. Left out far off, where they would only shimmer.
  let fine = (1.0 - smoothstep(1.5, 4.0, dist)) * smoothstep(0.1, 0.2, in.uvk.x) * (1.0 - smoothstep(0.93, 1.0, in.uvk.x));
  let sc = vec2f(in.uvk.x * 62.0, in.uvk.y * 40.0);
  let d1 = sc.x + sc.y;
  let d2 = sc.x - sc.y;
  let e1 = abs(fract(d1) - 0.5);
  let e2 = abs(fract(d2) - 0.5);
  let edge = 1.0 - smoothstep(0.3, 0.5, max(e1, e2));
  let each = h01(hash2(i32(floor(d1)), i32(floor(d2)), 91u));
  albedo *= mix(1.0, (0.84 + 0.16 * edge) * (0.84 + 0.32 * each), fine);
  let rows = (0.5 + 0.5 * cos(in.uvk.y * TAU * 15.0)) * smoothstep(-0.3, 0.0, lat) * (1.0 - smoothstep(0.5, 0.8, lat));
  albedo *= 1.0 - 0.14 * rows * smoothstep(0.15, 0.3, in.uvk.x);
  // an eye each side, well round on the side: a dark pupil in a yellow ring
  let eye = length(in.model.xy - vec2f(0.412, 0.008));
  let onSide = smoothstep(0.6, 0.8, abs(normalize(in.mn).z));
  let ring = onSide * (1.0 - smoothstep(0.012, 0.015, eye));
  let pupil = onSide * (1.0 - smoothstep(0.006, 0.008, eye));
  albedo = mix(albedo, vec3f(0.85, 0.7, 0.2), ring);
  albedo = mix(albedo, vec3f(0.01), pupil);
  let mirror = mix(0.92, 0.5, back) * (1.0 - ring);
  let tip = fine * 0.3 * (vec3f(each, h01(hash2(i32(floor(d1)), i32(floor(d2)), 17u)), h01(hash2(i32(floor(d1)), i32(floor(d2)), 53u))) - 0.5);
  return vec4f(lightWith(in.world, n, in.uv, albedo, 0.9, here, mirror, tip), 1.0);
}

// ---------------------------------------------------------------- hamsa

/** a hamsa, as the mullet is placed, but out in the open water: its tail beats quicker and wider for its size, it
 * banks hard into its turns, and the light on it is as far gathered as the water is where it swims */
@vertex
fn vsSmall(in: FIn) -> LifeOut {
  let at = vec2f(in.a.x / TAU, in.a.y / U.tile.x);
  let c = cos(in.a.z);
  let s = sin(in.a.z);
  let lift = in.b.x;
  var p = in.pos;
  var n = in.nrm;
  let tail = 0.5 - p.x;
  let amp = 0.012 + 0.1 * tail * tail;
  let ph = 7.0 * tail - in.b.y;
  p.z += amp * sin(ph) + 0.22 * in.b.z * tail * tail;
  let sl = -(0.2 * tail * sin(ph) + amp * 7.0 * cos(ph) + 0.44 * in.b.z * tail);
  n = normalize(vec3f(n.x - n.z * sl, n.y, n.z + n.x * sl));
  // (hard over in a turn: its silver side comes right up to the light, and the school flashes where it swerves)
  let roll = 1.35 * in.b.z + 0.2 * sin(in.c.y);
  let cr = cos(roll);
  let sr = sin(roll);
  p = vec3f(p.x, p.y * cr - p.z * sr, p.y * sr + p.z * cr);
  n = vec3f(n.x, n.y * cr - n.z * sr, n.y * sr + n.z * cr);
  let cp = cos(in.c.x);
  let spn = sin(in.c.x);
  p = vec3f(p.x * cp - p.y * spn, p.x * spn + p.y * cp, p.z);
  n = vec3f(n.x * cp - n.y * spn, n.x * spn + n.y * cp, n.z);
  p *= in.a.w;
  let sp = spot(in.a.x, in.a.y, lift + p.y);
  let fwd = sp.along * c + sp.round * s;
  let side = -sp.along * s + sp.round * c;
  let ground = textureSampleLevel(heightTex, smp, at, 3.0).r;
  var o: LifeOut;
  o.world = sp.p + fwd * p.x + side * p.z;
  o.n = fwd * n.x + sp.up * n.y + side * n.z;
  o.uv = at + vec2f((p.x * s + p.z * c) / (TAU * max(U.tile.y - lift, 0.1)), (p.x * c - p.z * s + U.light.y * max(lift + p.y - ground, 0.0)) / U.tile.x);
  o.uvk = in.uvk;
  o.model = in.pos;
  o.mn = in.nrm;
  o.own = in.b.w;
  o.high = 1.0 - clamp((U.light.x - lift) / max(U.light.x - ground, 0.05), 0.0, 1.0);
  o.pos = toClip(o.world);
  return o;
}

@fragment
fn fsSmall(in: LifeOut) -> @location(0) vec4f {
  var n = normalize(in.n);
  var here = lightAt(in.uv);
  here.x = gathered(here.x, 1.0 - in.high);
  let view = normalize(U.cam.xyz - in.world);
  if (in.uvk.z > 0.5) {
    if (dot(n, view) < 0.0) { n = -n; }
    return vec4f(lightWith(in.world, n, in.uv, vec3f(0.55, 0.62, 0.66), 0.3, here, 0.2, vec3f(0.0)), 1.0);
  }
  // a blue-green back, a flank and belly of bright silver, the brightest of it in a band along the side
  let lat = normalize(in.mn).y;
  let back = smoothstep(0.25, 0.75, lat);
  var albedo = mix(vec3f(0.95, 0.97, 0.98), vec3f(0.1, 0.27, 0.32), back);
  albedo *= 1.0 + 0.12 * (1.0 - smoothstep(0.0, 0.3, abs(lat - 0.12)));
  // a big dark eye close behind the snout
  let eye = length(in.model.xy - vec2f(0.385, 0.012));
  let onSide = smoothstep(0.5, 0.75, abs(normalize(in.mn).z));
  let pupil = onSide * (1.0 - smoothstep(0.014, 0.02, eye));
  albedo = mix(albedo, vec3f(0.02), pupil);
  // (each a little its own shade)
  albedo *= 0.9 + 0.2 * fract(in.own * 17.3);
  let mirror = mix(0.93, 0.45, back) * (1.0 - pupil);
  return vec4f(lightWith(in.world, n, in.uv, albedo, 0.9, here, mirror, vec3f(0.0)), 1.0);
}

// ---------------------------------------------------------------- eelgrass

struct GOut {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) n: vec3f,
  @location(2) uv: vec2f,
  // how far up the leaf, how far across it
  @location(3) st: vec2f,
  // its own tint; how much of a pixel it really covers (far leaves are drawn a pixel wide and thinned instead)
  @location(4) @interpolate(flat) own: vec2f,
};

/**
 * A leaf of eelgrass (Zostera marina): a ribbon bent over in an arc toward the way the water runs, leaning out
 * from its plant a little, twisting along its length. The current gusts in waves that travel along the tunnel,
 * so a meadow bows and rises in bands; each leaf wavers on its own besides. Drawn as a strip of ten pairs.
 */
@vertex
fn vsGrass(@builtin(vertex_index) vi: u32, @location(3) a: vec4f, @location(4) b: vec4f) -> GOut {
  let s = f32(vi / 2u) / 9.0;
  let edge = f32(vi & 1u) * 2.0 - 1.0;
  // kept within a length of tunnel of the eye
  let rel = a.y - U.cam.z + 3.0;
  let z = U.cam.z - 3.0 + rel - U.tile.x * floor(rel / U.tile.x);
  let at = vec2f(a.x / TAU, z / U.tile.x);
  let ground = textureSampleLevel(heightTex, smp, at, 2.0).r;
  let sp = spot(a.x, z, ground - 0.006);
  let flow = sp.along * cos(a.w) + sp.round * sin(a.w);
  let athwart = -sp.along * sin(a.w) + sp.round * cos(a.w);
  let t = U.cam.w;
  let gust = 1.0 + U.grass.x * (0.38 * sin(beat(0.9) * t - 1.4 * z - 2.0 * a.x + 0.5 * b.y) + 0.16 * sin(beat(2.1) * t - 3.1 * z + 2.0 * b.y));
  let bend = max(b.z * U.grass.y * gust, 0.05);
  let ang = bend * s;
  let fwd = a.z * (1.0 - cos(ang)) / bend;
  let rise = a.z * sin(ang) / bend;
  // each leaf leans out from its plant its own way
  let turn = fract(b.y * 7.31) * TAU;
  let lean = 0.04 + 0.22 * fract(b.y * 3.73);
  let outward = flow * cos(turn) + athwart * sin(turn);
  let waver = U.grass.x * 0.05 * a.z * s * s * sin(beat(1.7) * t - 5.0 * s + 9.0 * b.y);
  var p = sp.p + sp.up * (rise * cos(lean)) + flow * fwd + outward * (rise * sin(lean)) + athwart * waver;
  let tangent = normalize(sp.up * (cos(ang) * cos(lean)) + flow * sin(ang) + outward * (cos(ang) * sin(lean)));
  // the ribbon lies across the bend, and twists
  let twist = 3.0 * b.y + 1.6 * s + 0.35 * sin(beat(0.8) * t + 5.0 * b.y);
  let across = normalize(athwart - tangent * dot(athwart, tangent));
  let face = cross(tangent, across);
  let wide = across * cos(twist) + face * sin(twist);
  var width = b.x * (1.0 - 0.85 * s * s * s) * smoothstep(0.0, 0.08, s + 0.03);
  let dist = length(p - U.cam.xyz);
  // never thinner than a pixel and a bit: thinned in coverage instead, or far meadows would crawl
  let grow = max(1.0, 1.4 * dist / max(b.x * U.grass.z, 1e-4));
  p += wide * (edge * 0.5 * width * grow);
  var o: GOut;
  o.world = p;
  o.n = cross(tangent, wide);
  o.uv = at + vec2f((fwd * sin(a.w)) / (TAU * U.tile.y), (fwd * cos(a.w) + U.light.y * rise) / U.tile.x);
  o.st = vec2f(s, edge);
  o.own = vec2f(b.w, 1.0 / grow);
  o.pos = toClip(p);
  // none on a rock
  if (textureSampleLevel(heightTex, smp, at, 3.0).a > 0.1) { o.pos = vec4f(0.0, 0.0, 2.0, 1.0); }
  return o;
}

@fragment
fn fsGrass(in: GOut) -> @location(0) vec4f {
  let here = lightAt(in.uv);
  var n = normalize(in.n);
  let view = normalize(U.cam.xyz - in.world);
  if (dot(n, view) < 0.0) { n = -n; }
  let s = in.st.x;
  // dark at the foot, where the plant shades itself; green up the leaf; a yellower tip; some leaves old and brown
  var leaf = mix(vec3f(0.05, 0.1, 0.015), vec3f(0.24, 0.36, 0.045), smoothstep(0.0, 0.5, s));
  leaf = mix(leaf, vec3f(0.55, 0.52, 0.1), smoothstep(0.5, 1.0, s) * 0.6);
  leaf = mix(leaf, vec3f(0.3, 0.24, 0.08), smoothstep(0.82, 1.0, in.own.x) * 0.7);
  leaf *= (0.8 + 0.4 * fract(in.own.x * 13.7)) * (0.88 + 0.12 * abs(in.st.y));
  // light comes through a leaf as well as onto it
  let c = lightOn(in.world, n, in.uv, leaf * (1.1 + 0.35 * min(here.x, 3.0) * smoothstep(0.2, 0.8, s)), 0.25, here);
  return vec4f(c, in.own.y);
}

// ---------------------------------------------------------------- their shadows, onto a map of the wall

struct BOut {
  @builtin(position) pos: vec4f,
  @location(0) q: vec2f,
  @location(1) @interpolate(flat) dark: f32,
};

@vertex
fn vsBlob(@builtin(vertex_index) vi: u32, @location(3) a: vec4f, @location(4) b: vec4f) -> BOut {
  let k = vi % 6u;
  let q = vec2f(f32(k == 1u || k == 2u || k == 4u), f32(k == 2u || k == 4u || k == 5u)) * 2.0 - 1.0;
  let centre = fract(vec2f(a.x / TAU, a.y / U.tile.x));
  // the map wraps both ways: each shadow is drawn again past the nearer edge, round and along
  let copy = vi / 6u;
  let wrapped = vec2f(f32(copy & 1u) * select(-1.0, 1.0, centre.x < 0.5), f32(copy >> 1u) * select(-1.0, 1.0, centre.y < 0.5));
  let c = cos(a.z);
  let s = sin(a.z);
  let off = vec2f(q.x * a.w * s + q.y * b.x * c, q.x * a.w * c - q.y * b.x * s);
  let uv = centre + wrapped + off / vec2f(TAU * U.tile.y, U.tile.x);
  var o: BOut;
  o.pos = vec4f(uv.x * 2.0 - 1.0, 1.0 - 2.0 * uv.y, 0.0, 1.0);
  o.q = q;
  o.dark = b.y;
  // a shell that is not there (it fell on a rock) casts none
  if (b.w > 0.5 && textureSampleLevel(heightTex, smp, centre, 3.0).a > 0.1) { o.pos = vec4f(0.0, 0.0, 2.0, 1.0); }
  return o;
}

@fragment
fn fsBlob(in: BOut) -> @location(0) vec4f {
  // dark through the middle, soft at the edge
  return vec4f(in.dark * smoothstep(0.0, 0.6, 1.0 - dot(in.q, in.q)));
}
`,Za=`// the caustics: a fine grid of light on a rippling sheet a little above the sand, each point sent down its own
// bent way and landed on the sand's real height. Where the grid bunches up the light is bright: every piece adds
// its own area over the area it lands on. Drawn straight into a map of the tunnel's unrolled wall.

@group(0) @binding(1) var heightTex: texture_2d<f32>;
@group(0) @binding(2) var smp: sampler;

@group(0) @binding(3) var sheetOut: texture_storage_2d<rgba16float, write>;
@group(0) @binding(4) var sheetTex: texture_2d<f32>;
@group(0) @binding(5) var landOut: texture_storage_2d<rgba32float, write>;
@group(0) @binding(6) var landTex: texture_2d<f32>;
@group(0) @binding(7) var curveOut: texture_storage_2d<rgba16float, write>;
@group(0) @binding(8) var curveTex: texture_2d<f32>;

/** the sheet's slopes and how they change (its curvature, three numbers) over the stretch the light mesh covers,
 * at half the mesh's fineness: the waves are smooth, and summing them for every point of the mesh was most of a frame */
@compute @workgroup_size(8, 8)
fn sheet(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(sheetOut);
  if (id.x >= size.x || id.y >= size.y) { return; }
  let a = vec2f((f32(id.x) + 0.5) / f32(size.x) * TAU, U.win.x + f32(id.y) * 2.0 * U.win.y);
  var g = vec2f(0.0);
  var curve = vec3f(0.0);
  let n = i32(U.light2.x);
  for (var i = 0; i < n; i++) {
    let w = U.waves[2 * i];
    let dir = U.waves[2 * i + 1].xy;
    let ph = w.x * a.x + w.y * a.y - w.z * U.lookC.w + w.w;
    g += dir * cos(ph);
    // per unit of length round the wall and along it
    let k = vec2f(w.x / U.tile.y, w.y);
    curve -= vec3f(dir.x * k.x, 0.5 * (dir.x * k.y + dir.y * k.x), dir.y * k.y) * sin(ph);
  }
  textureStore(sheetOut, vec2i(id.xy), vec4f(g, 0.0, 0.0));
  textureStore(curveOut, vec2i(id.xy), vec4f(curve, 0.0));
}

/** how far the ray from a point of the sheet has overshot the sand when it has gone \`lam\` down */
fn short(s: vec2f, way: vec2f, lam: f32) -> f32 {
  let h = textureSampleLevel(heightTex, smp, (s + lam * way) / vec2f(TAU * U.tile.y, U.tile.x), 0.0).r;
  return lam - (U.light.x - h);
}

/**
 * Where each point of the light mesh lands, and how bright. The sand it lands on is a blurred copy (no ripples,
 * rocks as mounds): on the true heights no solve settles on a rock's steep side, and the light there flickered.
 * The brightness is one over how much a patch of the sheet is stretched on landing, and that is worked out
 * exactly, from the sheet's curvature and the sand's slope where it lands (measured off neighbouring points or
 * off each triangle it was noisy just where a fold is brightest, and the folds sparkled).
 */
@compute @workgroup_size(8, 8)
fn land(@builtin(global_invocation_id) id: vec3u) {
  let cols = u32(U.win.z);
  let rows = u32(U.win.w);
  if (id.x > cols || id.y > rows) { return; }
  let margin = U.path.w;
  let around = (f32(id.x) - margin) / (f32(cols) - 2.0 * margin);
  let z = U.win.x + f32(id.y) * U.win.y;
  let span = vec2f(TAU * U.tile.y, U.tile.x);
  let s = vec2f(around * span.x, z);
  let at = vec2f(around, (f32(id.y) * 0.5 + 0.5) / f32(textureDimensions(sheetTex).y));
  let g = textureSampleLevel(sheetTex, smp, at, 0.0).xy;
  let c = textureSampleLevel(curveTex, smp, at, 0.0).xyz * U.light.z;
  let way = vec2f(0.0, U.light.y) + U.light.z * g;
  var l0 = U.light.x;
  var f0 = short(s, way, l0);
  var l1 = l0 - f0;
  var f1 = short(s, way, l1);
  for (var k = 0; k < 3; k++) {
    let d = f1 - f0;
    if (abs(d) < 1e-7) { break; }
    let l2 = l1 - f1 * (l1 - l0) / d;
    l0 = l1;
    f0 = f1;
    l1 = l2;
    f1 = short(s, way, l1);
  }
  // a patch of the sheet lands stretched by det(1 + depth * curvature), over (1 + the sand's slope along the ray)
  let slope = textureSampleLevel(heightTex, smp, (s + l1 * way) / span, 0.0).yz;
  let tilt = max(1.0 + dot(slope, way), 0.2);
  let stretch = ((1.0 + l1 * c.x) * (1.0 + l1 * c.z) - l1 * l1 * c.y * c.y) / tilt;
  // a fold (stretch 0) is far thinner than the mesh is fine, and some points would catch its core and others miss
  // it: beads along every line. So it is widened by as much as the stretch changes over one cell of the mesh.
  let cell = vec2f(1.0 / (f32(cols) - 2.0 * margin), 0.5 / f32(textureDimensions(sheetTex).y));
  let cx = textureSampleLevel(curveTex, smp, at + vec2f(cell.x, 0.0), 0.0).xyz * U.light.z;
  let cy = textureSampleLevel(curveTex, smp, at + vec2f(0.0, cell.y), 0.0).xyz * U.light.z;
  let sx = ((1.0 + l1 * cx.x) * (1.0 + l1 * cx.z) - l1 * l1 * cx.y * cx.y) / tilt;
  let sy = ((1.0 + l1 * cy.x) * (1.0 + l1 * cy.z) - l1 * l1 * cy.y * cy.y) / tilt;
  let soft = max(1.0 / U.light2.z, U.misc2.z * length(vec2f(sx - stretch, sy - stretch)));
  textureStore(landOut, vec2i(id.xy), vec4f(l1 * way, l1, 1.0 / sqrt(stretch * stretch + soft * soft)));
}

struct LOut {
  @builtin(position) pos: vec4f,
  @location(0) light: f32,
  @location(1) bent: vec2f,
};

@vertex
fn vsLight(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> LOut {
  let cols = i32(U.win.z);
  let margin = U.path.w;
  let col = i32(vi) % (cols + 1);
  let row = i32(vi) / (cols + 1);
  let around = (f32(col) - margin) / (f32(cols) - 2.0 * margin);
  let z = U.win.x + f32(row) * U.win.y;
  let lap = f32(ii);
  let span = vec2f(TAU * U.tile.y, U.tile.x);
  let me = textureLoad(landTex, vec2i(col, row), 0);
  let uv = (vec2f(around * span.x, z) + me.xy) / span - vec2f(0.0, lap - 1.0);
  var o: LOut;
  o.pos = vec4f(uv.x * 2.0 - 1.0, 1.0 - 2.0 * uv.y, 0.0, 1.0);
  o.light = me.w;
  // how far the waves alone threw it: the colours part along this
  o.bent = (me.xy - me.z * vec2f(0.0, U.light.y)) / span;
  return o;
}

/** the light, and with it which way it was bent, so the wall can part its colours */
@fragment
fn fsLight(in: LOut) -> @location(0) vec4f { return vec4f(in.light, in.light * in.bent, 1.0); }
`,Qa=`// bloom (a chain of halvings) and the picture to the screen

struct Post {
  exposure: f32,
  bloom: f32,
  frame: f32,
  // only light above this blooms (taken off in the first halving, the one read straight from the picture)
  threshold: f32,
  width: f32,
  vignette: f32,
  pad0: f32,
  pad1: f32,
};
@group(0) @binding(0) var<uniform> P: Post;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var smp: sampler;
@group(0) @binding(3) var dst: texture_storage_2d<rgba16float, write>;

@compute @workgroup_size(8, 8)
fn down(@builtin(global_invocation_id) id: vec3u) {
  let size = vec2f(textureDimensions(dst));
  if (f32(id.x) >= size.x || f32(id.y) >= size.y) { return; }
  let uv = (vec2f(id.xy) + 0.5) / size;
  let ts = 1.0 / vec2f(textureDimensions(src));
  var c = textureSampleLevel(src, smp, uv, 0.0).rgb * 0.5;
  c += textureSampleLevel(src, smp, uv + vec2f(-ts.x, -ts.y), 0.0).rgb * 0.125;
  c += textureSampleLevel(src, smp, uv + vec2f(ts.x, -ts.y), 0.0).rgb * 0.125;
  c += textureSampleLevel(src, smp, uv + vec2f(-ts.x, ts.y), 0.0).rgb * 0.125;
  c += textureSampleLevel(src, smp, uv + vec2f(ts.x, ts.y), 0.0).rgb * 0.125;
  if (f32(textureDimensions(src).x) == P.width) { c = max(c - P.threshold, vec3f(0.0)); }
  textureStore(dst, vec2i(id.xy), vec4f(c, 1.0));
}

@group(0) @binding(4) var b0: texture_2d<f32>;
@group(0) @binding(5) var b1: texture_2d<f32>;
@group(0) @binding(6) var b2: texture_2d<f32>;
@group(0) @binding(7) var b3: texture_2d<f32>;
@group(0) @binding(8) var b4: texture_2d<f32>;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs(@builtin(vertex_index) i: u32) -> VOut {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  var o: VOut;
  o.pos = vec4f(p * 2.0 - 1.0, 0.0, 1.0);
  o.uv = vec2f(p.x, 1.0 - p.y);
  return o;
}

fn aces(x: vec3f) -> vec3f {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), vec3f(0.0), vec3f(1.0));
}

fn hashu(x0: u32) -> u32 {
  var x = x0;
  x ^= x >> 16u;
  x *= 0x7feb352du;
  x ^= x >> 15u;
  x *= 0x846ca68bu;
  x ^= x >> 16u;
  return x;
}

@fragment
fn fs(in: VOut) -> @location(0) vec4f {
  var c = textureSampleLevel(src, smp, in.uv, 0.0).rgb;
  let bl = textureSampleLevel(b0, smp, in.uv, 0.0).rgb * 0.4 + textureSampleLevel(b1, smp, in.uv, 0.0).rgb * 0.3 + textureSampleLevel(b2, smp, in.uv, 0.0).rgb * 0.16 +
    textureSampleLevel(b3, smp, in.uv, 0.0).rgb * 0.08 + textureSampleLevel(b4, smp, in.uv, 0.0).rgb * 0.05;
  // (the shafts of light take a little away between them: never below nothing)
  c = aces(max(c + bl * P.bloom, vec3f(0.0)) * P.exposure);
  c *= 1.0 - P.vignette * pow(length((in.uv - 0.5) * vec2f(1.0, 0.8)) * 1.35, 2.2);
  let g = f32(hashu(u32(in.pos.x) * 1973u + u32(in.pos.y) * 9277u + u32(P.frame) * 26699u) >> 8u) / 16777216.0 - 0.5;
  return vec4f(pow(c, vec3f(1.0 / 2.2)) + g * 0.012, 1.0);
}
`,es=`// the tunnel's wall, drawn from the inside: a tube of rings pushed in by the sand's height, finest near the eye;
// lit by the caustic map, hazed by the water; and specks adrift in it

@group(0) @binding(1) var heightTex: texture_2d<f32>;
@group(0) @binding(2) var auxTex: texture_2d<f32>;
@group(0) @binding(3) var causticTex: texture_2d<f32>;
@group(0) @binding(4) var smp: sampler;
@group(0) @binding(5) var blobTex: texture_2d<f32>;

// a coarse band behind the eye (seen only when looking round), then finest at the eye and twice as coarse each band on
const BANDS = 5u;
const STEP = array<u32, 5>(4u, 1u, 2u, 4u, 8u);
const BACK = 64u;

struct WOut {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) uv: vec2f,
};

@vertex
fn vsWall(@builtin(vertex_index) vi: u32) -> WOut {
  let cols = u32(U.mesh.z);
  let per = u32(U.mesh.w);
  let col = vi % (cols + 1u);
  var left = vi / (cols + 1u);
  // every ring on its own band's grid, so none ever moves as the eye goes on
  var z = U.mesh.x;
  var lod = 0.0;
  for (var b = 0u; b < BANDS; b++) {
    let n = min(left, select(per, BACK, b == 0u));
    z += f32(n) * U.mesh.y * f32(STEP[b]);
    left -= n;
    if (n > 0u) { lod = log2(f32(STEP[b])); }
  }
  let u = f32(col) / f32(cols);
  let uv = vec2f(u, z / U.tile.x);
  let h = textureSampleLevel(heightTex, smp, uv, lod).r;
  let ax = ringAxes(z);
  let a = u * TAU;
  var o: WOut;
  o.world = centre(z) + (U.tile.y - h) * (ax[0] * cos(a) + ax[1] * sin(a));
  o.pos = toClip(o.world);
  o.uv = uv;
  return o;
}

fn wrapi(a: i32, n: i32) -> i32 { return ((a % n) + n) % n; }
/** smooth value noise, 0..1, repeating every \`per\` cells */
fn pnoise(p: vec2f, per: vec2i, salt: u32) -> f32 {
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let x0 = wrapi(i.x, per.x);
  let x1 = wrapi(i.x + 1, per.x);
  let y0 = wrapi(i.y, per.y);
  let y1 = wrapi(i.y + 1, per.y);
  return mix(mix(h01(hash2(x0, y0, salt)), h01(hash2(x1, y0, salt)), u.x), mix(h01(hash2(x0, y1, salt)), h01(hash2(x1, y1, salt)), u.x), u.y);
}


@fragment
fn fsWall(in: WOut) -> @location(0) vec4f {
  let hg = textureSample(heightTex, smp, in.uv);
  let aux = textureSample(auxTex, smp, in.uv);
  // the caustic map holds the light and which way it was bent: red is bent a little less, blue a little more
  let lightHere = textureSample(causticTex, smp, in.uv);
  let part = U.light.w * lightHere.yz / max(lightHere.x, 0.05) * select(0.0, 1.0, U.light2.y > 1.5);
  let caustic = vec3f(textureSample(causticTex, smp, in.uv + part).x, lightHere.x, textureSample(causticTex, smp, in.uv - part).x);
  let turns = U.tile.x / (TAU * U.tile.y);
  let rock = hg.a;

  // the rocks' own roughness, finer than the map holds: a noise on the wall, its slope added to the map's
  var grad = hg.yz;
  let cells = vec2i(160, i32(round(160.0 * turns)));
  let np = in.uv * vec2f(cells);
  let e = 0.35;
  let n0 = pnoise(np, cells, 5u) + 0.5 * pnoise(np * 2.0, cells * 2, 6u);
  let nx = pnoise(np + vec2f(e, 0.0), cells, 5u) + 0.5 * pnoise(np * 2.0 + vec2f(2.0 * e, 0.0), cells * 2, 6u);
  let ny = pnoise(np + vec2f(0.0, e), cells, 5u) + 0.5 * pnoise(np * 2.0 + vec2f(0.0, 2.0 * e), cells * 2, 6u);
  // (it fades with distance, where it would only shimmer)
  let dist = length(in.world - U.cam.xyz);
  let close = 1.0 - smoothstep(2.0, 6.0, dist);
  grad += rock * U.light2.w * close * vec2f(nx - n0, ny - n0) / e;

  let z = in.uv.y * U.tile.x;
  let a = in.uv.x * TAU;
  let ax = ringAxes(z);
  let er = ax[0] * cos(a) + ax[1] * sin(a);
  let et = -ax[0] * sin(a) + ax[1] * cos(a);
  let r = U.tile.y - hg.x;
  let n = -normalize(er + grad.x * (U.tile.y / r) * et + grad.y * ax[2]);

  // the light comes out from the middle, leaning along the tunnel
  let lean = U.light.y;
  let toLight = -normalize(er + lean * ax[2]);
  // (what the map holds is light per patch of wall as the bare tunnel has it; a slope takes more or less of it)
  let facing = dot(n, toLight) * sqrt(1.0 + lean * lean);
  let direct = max(mix(facing, 1.0, 0.18), 0.0);
  // (past where the caustics are traced the light is left even: it is deep in the haze by then)
  let traced = 1.0 - smoothstep(U.misc2.y - 2.0, U.misc2.y - 0.4, in.uv.y * U.tile.x - U.cam.z);
  let web = max(vec3f(1.0) + (caustic - 1.0) * U.lookA.y * traced, vec3f(0.0));
  let sun = U.lookA.w * mix(vec3f(1.0), vec3f(1.12, 0.96, 0.7), U.right.w);

  // sand: paler on the crests, darker where the fines settle; rocks grey, each its own
  let mottle = pnoise(in.uv * vec2f(24.0, 24.0 * turns), vec2i(24, i32(round(24.0 * turns))), 21u);
  let sand = U.lookC.rgb * (0.78 + 0.3 * aux.z) * (0.92 + 0.16 * mottle);
  let stone = mix(vec3f(0.13, 0.13, 0.125), vec3f(0.3, 0.27, 0.22), aux.w) * (0.6 + 0.8 * n0 / 1.5);
  let albedo = mix(sand, stone, rock);

  let around = U.lookA.z * mix(U.lookB.rgb * 1.6, vec3f(1.0), 0.45) * aux.y * (0.75 + 0.25 * dot(n, -er));
  // the water scatters light into every shadow: none is black
  // (and the shadows of whatever lives here, drawn each frame into a map of the wall)
  let shadows = textureSampleLevel(blobTex, smp, in.uv, 0.0).r;
  let shade = mix(1.0 - U.up.w, 1.0, aux.x) * (1.0 - shadows);
  var c = albedo * (sun * web * direct * shade + around * (1.0 - 0.35 * shadows));

  // grains that catch the light, near the eye
  let gp = vec2i(floor(in.uv * vec2f(U.tile.zw) * 6.0));
  let view = normalize(U.cam.xyz - in.world);
  let glint = h01(hash2(gp.x, gp.y, 77u));
  let flash = pow(max(dot(reflect(-toLight, n), view), 0.0), 6.0);
  c += (1.0 - rock) * U.lookB.w * close * step(0.992 - 0.02 * flash, glint) * sun * web * shade * (0.25 + flash);

  return vec4f(hazed(c, dist), 1.0);
}

// ---------------------------------------------------------------- specks adrift

struct SOut {
  @builtin(position) pos: vec4f,
  @location(0) q: vec2f,
  @location(1) light: vec3f,
};

@vertex
fn vsSpeck(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> SOut {
  let corner = vec2f(f32(vi & 1u), f32((vi >> 1u) & 1u)) * 2.0 - 1.0;
  let ha = hashu(ii * 3u + 1u);
  let hb = hashu(ii * 3u + 2u);
  let hc = hashu(ii * 3u + 3u);
  // each keeps its place in a stretch of water that goes along with the eye
  // (half the tunnel's length, so that when the eye's distance along starts again from nothing each speck is
  // where it was; and in a loop being recorded they do not drift, only waver)
  let reach = 0.5 * U.tile.x;
  let t = U.cam.w;
  let adrift = select(1.0, 0.0, U.lens.z > 0.0);
  let z = U.cam.z - 0.5 + fract(h01(ha) - U.cam.z / reach + adrift * 0.01 * t * (h01(hc) - 0.5)) * reach;
  let a = TAU * h01(hb) + adrift * 0.05 * t * (h01(ha + 9u) - 0.5);
  let rad = 0.78 * U.tile.y * sqrt(h01(hc));
  let ax = ringAxes(z);
  let p = centre(z) + rad * (ax[0] * cos(a) + ax[1] * sin(a)) + 0.03 * vec3f(sin(t * beat(0.3) + f32(ii)), sin(t * beat(0.23) + 1.7 * f32(ii)), 0.0);
  let dist = length(p - U.cam.xyz);
  // a pixel or two wide; softer and wider up close, as if out of focus
  let px = (1.2 + 2.5 * h01(ha + 5u)) * (1.0 + 1.5 / (0.3 + dist)) * U.misc.w / 900.0;
  var o: SOut;
  o.pos = toClip(p);
  o.pos = vec4f(o.pos.xy + corner * 2.0 * px * o.pos.w / vec2f(U.misc.w * U.misc2.x, U.misc.w), o.pos.zw);
  o.q = corner;
  let fade = smoothstep(0.0, 0.6, z - U.cam.z + 0.5) * (1.0 - smoothstep(reach - 2.5, reach - 0.5, z - U.cam.z + 0.5));
  // a speck in a shaft of light is lit by it: what the light there is on its way to being, where it lands
  let at = vec2f(a / TAU, z / U.tile.x);
  let ground = textureSampleLevel(heightTex, smp, at, 3.0).r;
  let down = (rad - (U.tile.y - U.light.x)) / max(U.light.x - ground, 0.05);
  let landed = textureSampleLevel(causticTex, smp, at + vec2f(0.0, U.light.y * max(U.tile.y - rad - ground, 0.0) / U.tile.x), 1.0).x;
  let lit = mix(1.0, min(gathered(landed, down), 6.0), U.shaft.w * step(0.0, down));
  o.light = U.misc.z * fade * lit * through(dist) * vec3f(0.9, 1.0, 1.0) * (0.25 + 0.75 * h01(hb + 3u)) / (1.0 + 1.5 / (0.3 + dist));
  return o;
}

@fragment
fn fsSpeck(in: SOut) -> @location(0) vec4f {
  let d = dot(in.q, in.q);
  if (d > 1.0) { discard; }
  return vec4f(in.light * (1.0 - d) * (1.0 - d), 0.0);
}
`,ts=`// shafts of light in the water. The light that makes the caustics crosses the water on its way to the sand, and the
// water scatters a little of it to the eye: brighter where a bundle is gathering toward a bright line, dimmer where
// it is spreading, dark behind a rock. Each pixel's line of sight is walked out to whatever it hits; at every step
// the caustic map is read where that step's light is going to land. Only the unevenness is kept: the even part is
// the haze the water has already. Drawn at half size or less and added to the picture.

@group(0) @binding(1) var heightTex: texture_2d<f32>;
@group(0) @binding(2) var auxTex: texture_2d<f32>;
@group(0) @binding(3) var causticTex: texture_2d<f32>;
@group(0) @binding(4) var smp: sampler;
@group(0) @binding(5) var depthTex: DEPTH_KIND;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs(@builtin(vertex_index) i: u32) -> VOut {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  var o: VOut;
  o.pos = vec4f(p * 2.0 - 1.0, 0.0, 1.0);
  o.uv = vec2f(p.x, 1.0 - p.y);
  return o;
}

const STEPS = 24;

/** the caustic map much blurred, read smoothly (a cubic over its fifth halving, in four reads): read plainly, that
 * small picture's own texels showed in the water as straight bars */
fn roundAbout(uv: vec2f) -> f32 {
  let size = vec2f(textureDimensions(causticTex, 5));
  let st = uv * size - 0.5;
  let i = floor(st);
  let f = st - i;
  let w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
  let w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  let w3 = f * f * f / 6.0;
  let w2 = 1.0 - w0 - w1 - w3;
  let g0 = w0 + w1;
  let g1 = w2 + w3;
  let h0 = (i + w1 / g0 - 0.5) / size;
  let h1 = (i + w3 / g1 + 1.5) / size;
  return g0.y * (g0.x * textureSampleLevel(causticTex, smp, vec2f(h0.x, h0.y), 5.0).x + g1.x * textureSampleLevel(causticTex, smp, vec2f(h1.x, h0.y), 5.0).x) +
    g1.y * (g0.x * textureSampleLevel(causticTex, smp, vec2f(h0.x, h1.y), 5.0).x + g1.x * textureSampleLevel(causticTex, smp, vec2f(h1.x, h1.y), 5.0).x);
}

@fragment
fn fs(in: VOut) -> @location(0) vec4f {
  // how far off the picture is here
  let full = vec2i(textureDimensions(depthTex));
  let px = clamp(vec2i(in.uv * vec2f(full)), vec2i(0), full - 1);
  let d = textureLoad(depthTex, px, 0);
  let ahead = U.lens.x * U.lens.y / (U.lens.y - d * (U.lens.y - U.lens.x));
  let fwd = cross(U.up.xyz, U.right.xyz);
  let tanHalf = U.misc.w / (2.0 * U.grass.z);
  let ray = fwd + U.right.xyz * ((in.uv.x * 2.0 - 1.0) * tanHalf * U.misc2.x) + U.up.xyz * ((1.0 - 2.0 * in.uv.y) * tanHalf);
  let len = length(ray);
  let dir = ray / len;
  let reach = min(ahead * len, U.misc2.y);

  // every pixel starts its steps a different part of a step in, so the steps never show as bands
  let jitter = fract(52.9829189 * fract(dot(floor(in.pos.xy), vec2f(0.06711056, 0.00583715))));
  let sheetAt = U.tile.y - U.light.x;
  let lean = U.light.y;
  var sum = vec3f(0.0);
  for (var i = 0; i < STEPS; i++) {
    // closer together near the eye, where the water between hides least
    let e0 = pow(f32(i) / f32(STEPS), 1.4);
    let e1 = pow(f32(i + 1) / f32(STEPS), 1.4);
    let t = reach * mix(e0, e1, jitter);
    let p = U.cam.xyz + dir * t;
    // where that is in the tunnel: how far along, how far out from the middle, which way round
    let h0 = heading(p.z);
    let z = p.z + dot(p - centre(p.z), h0) * h0.z;
    let q = p - centre(z);
    let a0 = normalize(cross(vec3f(0.0, 1.0, 0.0), h0));
    let uv = vec2f(dot(q, a0), dot(q, cross(h0, a0)));
    let rho = length(uv);
    // nothing to see above the sheet: the light is even there
    if (rho <= sheetAt) { continue; }
    let at = vec2f(atan2(uv.y, uv.x) / TAU, z / U.tile.x);
    let ground = textureSampleLevel(heightTex, smp, at, 3.0).r;
    let above = max(U.tile.y - rho - ground, 0.0);
    let down = (rho - sheetAt) / max(U.light.x - ground, 0.05);
    let lands = at + vec2f(0.0, lean * above / U.tile.x);
    // (a bundle is wider the higher up it is: the map is read the more blurred)
    // (and against the light round about, much blurred: the map's own average is short of one, its brightest
    // folds being held down, and what is wanted is only brighter or dimmer than the water near by)
    let landed = textureSampleLevel(causticTex, smp, lands, U.shaft.y + 1.5 * (1.0 - clamp(down, 0.0, 1.0))).x / max(roundAbout(lands), 0.15);
    // (the baked light is about 0.3 on open sand, its soft edge reaching that far, and less in a ripple's lee:
    // read at its smallest, where the ripples are averaged away, only a rock's shadow is dark enough to count)
    let shade = mix(1.0 - U.up.w, 1.0, smoothstep(0.04, 0.16, textureSampleLevel(auxTex, smp, lands, 4.0).x));
    // (only as far along the tunnel as the caustics are traced; and the gaps between shafts only a little darker
    // than the water, or they read as dark rays of their own)
    let off = z - U.cam.z;
    let traced = smoothstep(-1.5, -0.9, off) * (1.0 - smoothstep(U.misc2.y - 2.0, U.misc2.y - 0.4, off));
    sum += through(t) * (max(gathered(landed, down) * shade - 1.0, -0.3) * traced * reach * (e1 - e0));
  }
  let glow = U.lookA.w * mix(vec3f(1.0), vec3f(1.12, 0.96, 0.7), U.right.w) * mix(U.lookB.rgb * 1.6, vec3f(1.0), 0.45);
  return vec4f(U.shaft.x * U.lookA.x * 1.5 * glow * sum, 1.0);
}
`,ns=`// the sand, made once: ripples and dunes as phasor noise (many small wave packets summed as complex numbers, and
// only the phase kept, so every ripple is as tall as the next and they fork and end as real ones do), the bore's
// own swell, rocks half buried with a scoured moat. Then its slopes, its shadows and its hollows.

@group(0) @binding(1) var rawOut: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var rawIn: texture_2d<f32>;
@group(0) @binding(3) var smp: sampler;
@group(0) @binding(4) var heightOut: texture_storage_2d<rgba16float, write>;
@group(0) @binding(5) var auxOut: texture_storage_2d<rgba16float, write>;

fn wrapi(a: i32, n: i32) -> i32 { return ((a % n) + n) % n; }

/** smooth value noise, 0..1, that repeats every \`per\` cells each way */
fn pnoise(p: vec2f, per: vec2i, salt: u32) -> f32 {
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let x0 = wrapi(i.x, per.x);
  let x1 = wrapi(i.x + 1, per.x);
  let y0 = wrapi(i.y, per.y);
  let y1 = wrapi(i.y + 1, per.y);
  let a = h01(hash2(x0, y0, salt));
  let b = h01(hash2(x1, y0, salt));
  let c = h01(hash2(x0, y1, salt));
  let d = h01(hash2(x1, y1, salt));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
fn pfbm(p: vec2f, per: vec2i, salt: u32) -> f32 { return (pnoise(p, per, salt) + 0.5 * pnoise(p * 2.0, per * 2, salt ^ 0x5bd1u)) / 1.5; }

/**
 * Phasor noise: wave packets scattered over a grid of cells that wraps round the tunnel and along it. Left alone
 * the packets all agree and the crests are perfect rings. Three things undo that: the whole field is read through
 * a slow warp, so crests meander and bunch without breaking; each cell's packets are a little out of step (more in
 * some patches than others), and where they cancel a crest forks or ends; each cell has its own spacing, so a fork
 * has to make up the count. f0 is turns per unit along the tunnel, a whole number in its length.
 */
fn phasor(x0: vec2f, cells: vec2i, f0: f32, count: i32, wander: f32, grain: f32, vary: f32, loose: f32, salt: u32) -> vec2f {
  let span = vec2f(TAU * U.tile.y, U.tile.x);
  let turns = U.tile.x / (TAU * U.tile.y);
  let wp = x0 / span * vec2f(grain, grain * turns);
  let wper = vec2i(i32(grain), i32(round(grain * turns)));
  let x = x0 + wander * 2.0 * (vec2f(pfbm(wp, wper, salt ^ 0x77u), pfbm(wp + 0.5, wper, salt ^ 0x3311u)) - 0.5);
  let size = span / vec2f(cells);
  let ic = vec2i(floor(x / size));
  let rho = 0.7 * min(size.x, size.y);
  var sum = vec2f(0.0);
  for (var j = -1; j <= 1; j++) {
    for (var i = -1; i <= 1; i++) {
      let c = ic + vec2i(i, j);
      let cw = vec2i(wrapi(c.x, cells.x), wrapi(c.y, cells.y));
      let mid = (vec2f(cw) + 0.5) / vec2f(cells);
      let fi = f0 * (1.0 + vary * (pfbm(mid * vec2f(4.0, 4.0 * turns), vec2i(4, i32(round(4.0 * turns))), salt ^ 0x1234u) * 2.0 - 1.0) * 1.6);
      let slack = loose * (0.2 + 1.6 * pnoise(mid * vec2f(3.0, 3.0 * turns) + 0.31, vec2i(3, i32(round(3.0 * turns))), salt ^ 0x999u));
      for (var k = 0; k < count; k++) {
        let h1 = hash2(cw.x, cw.y, salt + u32(k) * 7919u);
        let h2 = hashu(h1 + 0x9e3779b9u);
        let h3 = hashu(h2 + 0x9e3779b9u);
        let pos = (vec2f(c) + vec2f(h01(h1), h01(h2))) * size;
        let d = x - pos;
        let w = exp(-PI * dot(d, d) / (rho * rho));
        let ph = TAU * (fi * d.y + fract(f0 * pos.y) + slack * (h01(h3) - 0.5));
        sum += w * vec2f(cos(ph), sin(ph));
      }
    }
  }
  // as if every packet agreed: then the sum is about 1
  return sum / (f32(count) * 0.49);
}

/** the lesser of two, rounded where they meet over a width k */
fn soft(a: f32, b: f32, k: f32) -> f32 {
  let h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

/** a leaning wave from a phase: 0 in the trough to 1 at the crest, steeper on one side */
fn leaning(ph: f32, lean: f32) -> f32 { return 0.5 + 0.5 * sin(ph + lean * sin(ph)); }

struct Rocks {
  top: f32, // the tallest rock here, above the sand's own level (below 0: none)
  moat: f32, // how far the sand is scoured away round them
  calm: f32, // 1 where the ripples run free, 0 against a rock
  tone: f32,
};

fn rocks(x: vec2f) -> Rocks {
  var o = Rocks(-1.0, 0.0, 1.0, 0.0);
  let cells = vec2i(5, i32(round(U.tile.x / (TAU * U.tile.y) * 5.0)));
  let size = vec2f(TAU * U.tile.y, U.tile.x) / vec2f(cells);
  let ic = vec2i(floor(x / size));
  let salt = u32(U.sandC.w) * 0x2545f491u + 0x51u;
  for (var j = -1; j <= 1; j++) {
    for (var i = -1; i <= 1; i++) {
      let c = ic + vec2i(i, j);
      let cw = vec2i(wrapi(c.x, cells.x), wrapi(c.y, cells.y));
      let h0 = hash2(cw.x, cw.y, salt);
      if (h01(h0) >= U.sandC.y) { continue; }
      let ha = hashu(h0 + 1u);
      let hb = hashu(h0 + 2u);
      let hc = hashu(h0 + 3u);
      let home = (vec2f(c) + 0.2 + 0.6 * vec2f(h01(ha), h01(hb))) * size;
      let big = U.sandC.z * (0.45 + 0.8 * h01(hc) * h01(hc));
      // the big one, and a few smaller beside it
      for (var k = 0u; k < 4u; k++) {
        let hk = hashu(h0 + 17u * (k + 1u));
        var pos = home;
        var r = big;
        if (k > 0u) {
          if (h01(hk) > 0.6) { continue; }
          let a = TAU * h01(hk + 5u);
          r = big * (0.22 + 0.3 * h01(hk + 6u));
          pos = home + (big * (0.9 + 0.9 * h01(hk + 7u)) + r) * vec2f(cos(a), sin(a));
        }
        let turn = TAU * h01(hk + 8u);
        let d = x - pos;
        let q = vec2f(d.x * cos(turn) - d.y * sin(turn), d.x * sin(turn) + d.y * cos(turn)) / (r * vec2f(1.0, 0.62 + 0.38 * h01(hk + 9u)));
        let off = vec2f(f32(hk & 255u), f32((hk >> 8u) & 255u));
        let wide = vec2i(1 << 20);
        let t = length(q) * (1.0 + 0.3 * (pnoise(q * 1.6 + off, wide, 3u) - 0.5));
        let tall = r * (0.5 + 0.5 * h01(hk + 10u));
        let lumps = 0.78 + 0.44 * pnoise(q * 3.1 + off, wide, 9u);
        let dome = pow(max(1.0 - pow(t, 2.6), 0.0), 0.55);
        // worn faces: the stone is what is left under a handful of leaning planes, but each cut is rounded into
        // the next (cut hard, with flat faces and sharp creases, a stone looked like a low-poly model), and the
        // whole is pitted and lumped at finer scales
        var faces = 2.0;
        for (var f = 0u; f < 6u; f++) {
          let hf = hashu(hk + 101u * (f + 1u));
          let fa = TAU * (f32(f) + h01(hf)) / 6.0;
          faces = soft(faces, 0.8 + 0.5 * h01(hf + 1u) - (0.45 + 0.9 * h01(hf + 2u)) * dot(vec2f(cos(fa), sin(fa)), q), 0.22);
        }
        let worn = 0.11 * (pnoise(q * 6.3 + off, wide, 31u) - 0.5) + 0.06 * (pnoise(q * 13.0 + off, wide, 37u) - 0.5) + 0.03 * (pnoise(q * 27.0 + off, wide, 41u) - 0.5);
        let top = tall * (soft(dome * lumps * 1.15, faces, 0.12) + worn * smoothstep(0.0, 0.25, dome) - 0.3);
        if (top > o.top) {
          o.top = top;
          o.tone = h01(hk + 11u);
        }
        o.moat += 0.3 * tall * exp(-(t - 1.0) * (t - 1.0) / 0.2);
        o.calm = min(o.calm, smoothstep(0.9, 1.9, t));
      }
    }
  }
  return o;
}

@compute @workgroup_size(8, 8)
fn heights(@builtin(global_invocation_id) id: vec3u) {
  let W = u32(U.tile.z);
  let H = u32(U.tile.w);
  if (id.x >= W || id.y >= H) { return; }
  let uv = (vec2f(id.xy) + 0.5) / vec2f(f32(W), f32(H));
  let x = uv * vec2f(TAU * U.tile.y, U.tile.x);
  let seed = u32(U.sandC.w) * 0x9e3779b9u;
  let turns = U.tile.x / (TAU * U.tile.y);

  // the bore swells and narrows
  let swell = U.sandC.x * (pfbm(uv * vec2f(3.0, 3.0 * turns), vec2i(3, i32(round(3.0 * turns))), seed ^ 0xa1u) * 2.0 - 1.0);

  // dunes: long leaning ridges across the tunnel, in some stretches and not in others
  let dn = vec2i(3, i32(round(3.0 * turns)));
  let dp = phasor(x, dn, round(U.sandB.w) / U.tile.x, 6, 0.6, 2.0, 0.12, 0.9, seed ^ 0xd00eu);
  let stretch = smoothstep(0.38, 0.62, pfbm(uv * vec2f(2.0, 2.0 * turns) + 0.37, vec2i(2, i32(round(2.0 * turns))), seed ^ 0xbeefu));
  let dune = U.sandB.z * pow(leaning(atan2(dp.y, dp.x), 0.75), 1.3) * smoothstep(0.0, 0.45, length(dp)) * stretch;

  let rk = rocks(x);

  // ripples: finer, and they keep clear of the rocks
  // (cells about three ripples across, however fine the ripples)
  let across = clamp(i32(round(U.sandA.x / turns / 3.1)), 6, 48);
  let rn = vec2i(across, i32(round(f32(across) * turns)));
  let rp = phasor(x, rn, round(U.sandA.x) / U.tile.x, 10, U.sandB.x, 6.0, U.sandB.y, U.sandA.w, seed ^ 0x51ffu);
  let crest = pow(leaning(atan2(rp.y, rp.x), U.sandA.z), 1.1);
  let rough = 0.65 + 0.7 * pfbm(uv * vec2f(5.0, 5.0 * turns), vec2i(5, i32(round(5.0 * turns))), seed ^ 0x33u);
  let ripple = U.sandA.y * (crest * 2.0 - 1.0) * smoothstep(0.0, 0.4, length(rp)) * rough * rk.calm;

  let sand = swell + dune + ripple - rk.moat;
  let rock = swell + dune + rk.top;
  let h = max(sand, rock);
  let isRock = smoothstep(-0.003, 0.003, rock - sand);
  textureStore(rawOut, vec2i(id.xy), vec4f(h, isRock, crest * rk.calm, rk.tone));
}

/** the slopes (per unit round the wall and along it), the shadow of whatever stands toward the light, the hollows */
@compute @workgroup_size(8, 8)
fn bake(@builtin(global_invocation_id) id: vec3u) {
  let W = i32(U.tile.z);
  let H = i32(U.tile.w);
  if (i32(id.x) >= W || i32(id.y) >= H) { return; }
  let p = vec2i(id.xy);
  let texel = vec2f(TAU * U.tile.y / f32(W), U.tile.x / f32(H));
  let me = textureLoad(rawIn, p, 0);
  let hl = textureLoad(rawIn, vec2i(wrapi(p.x - 1, W), p.y), 0).r;
  let hr = textureLoad(rawIn, vec2i(wrapi(p.x + 1, W), p.y), 0).r;
  let hd = textureLoad(rawIn, vec2i(p.x, wrapi(p.y - 1, H)), 0).r;
  let hu = textureLoad(rawIn, vec2i(p.x, wrapi(p.y + 1, H)), 0).r;
  let grad = vec2f(hr - hl, hu - hd) / (2.0 * texel);
  textureStore(heightOut, p, vec4f(me.r, grad, me.g));

  let uv = (vec2f(p) + 0.5) / vec2f(f32(W), f32(H));
  // the light leans along the tunnel: walk toward where it comes from, and see whether anything stands above the ray
  let lean = U.light.y;
  var lit = 1.0;
  if (abs(lean) > 0.02) {
    let reach = min(0.7 * abs(lean), 1.5);
    for (var k = 1; k <= 48; k++) {
      let t = reach * f32(k) / 48.0;
      let q = uv - vec2f(0.0, sign(lean) * t / U.tile.x);
      let hq = textureSampleLevel(rawIn, smp, q, 0.0).r;
      let ray = me.r + 0.004 + t / abs(lean);
      lit = min(lit, clamp((ray - hq) / ((0.03 + 0.45 * t) / abs(lean)), 0.0, 1.0));
    }
  }
  // hollows: how much of what lies round about stands higher
  var over = 0.0;
  for (var k = 0; k < 16; k++) {
    let a = TAU * (f32(k) + 0.5) / 8.0;
    let rad = select(0.035, 0.1, k >= 8);
    let q = uv + rad * vec2f(cos(a), sin(a)) / vec2f(TAU * U.tile.y, U.tile.x);
    over += max(textureSampleLevel(rawIn, smp, q, 0.0).r - me.r, 0.0) / rad;
  }
  let open = 1.0 / (1.0 + 1.4 * over / 16.0);
  textureStore(auxOut, p, vec4f(lit, open, me.b, me.a));
}
`,Se=1,ln=3,D=2*Math.PI*Se*ln,xe=1024,ue=xe*ln,Ut=1536,an=Ut*ln,Re=5,aa=6,sa=1024,oa=4,ra=256,ia=64,xt=1024,sn=56,$e=Math.ceil(15/(D/ue)),on=32,V={ripples:215,height:.0095,lean:-.65,loose:.55,wander:.14,vary:.05,dunes:.26,duneCount:9,swell:.09,rocks:.3,rockSize:.24,seed:1},S={depth:.55,lean:.55,waves:.055,waveSize:.4,count:24,speed:1,spread:.06,colours:!0,strength:1,brightest:40,soften:.8,reach:11,seed:2},x={exposure:1,bloom:.5,threshold:1.1,vignette:.35,fog:.36,hazeFrom:1.1,water:[.13,.5,.66],deep:[.02,.2,.46],redLoss:1,sand:[.84,.68,.46],around:.24,sun:.85,shade:.75,warmth:.6,sparkle:.6,rockRough:1.2,specks:.3,speckLit:0,shafts:0,shaftSoft:1.5,shaftUp:.7,msaa:!0},b={along:0,speed:.6,hold:!1,fov:64,sway:1,windX:.8,windFine:.2,windY:.45,loop:Math.max(0,+(new URLSearchParams(location.search).get("loop")??0)||0)},A={shells:14,crawl:.004,schools:8,hamsa:3,hamsaEach:260,grass:3500,grassTall:.34,sway:1,current:1,seed:4},rn=9e3,as=rn*9,Ze=64,yt=64,bt=2400,de={yaw:0,pitch:0},Te={waves:!1,land:!1,light:!1,wall:!1,life:!1,shafts:!1,bloom:!1},ss=async({wrap:h,canvas:a})=>{const E=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!E)throw new Error("this needs WebGPU");const e=await E.requestDevice();e.addEventListener("uncapturederror",n=>console.error("gpu:",n.error.message));const s=a.getContext("webgpu"),v=navigator.gpu.getPreferredCanvasFormat();s.configure({device:e,format:v,alphaMode:"opaque"});const y=(n,o)=>{const m=e.createShaderModule({code:n,label:o});return m.getCompilationInfo().then(k=>{for(const N of k.messages)N.type==="error"&&console.error(`${o} wgsl ${N.lineNum}:${N.linePos} ${N.message}`)}),m},r="rgba16float",d=GPUTextureUsage,U=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,M={color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}},u=new Float32Array(100+on*8),L=e.createBuffer({size:u.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),f={binding:0,resource:{buffer:L}},c=e.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"repeat",addressModeV:"repeat",maxAnisotropy:8}),p=e.createSampler({magFilter:"linear",minFilter:"linear"}),l=e.createTexture({size:[xe,ue],format:r,usage:d.STORAGE_BINDING|d.TEXTURE_BINDING}),i=d.STORAGE_BINDING|d.TEXTURE_BINDING|d.RENDER_ATTACHMENT,t=e.createTexture({size:[xe,ue],format:r,mipLevelCount:Re,usage:i|d.COPY_SRC}),w=e.createTexture({size:[xe,ue],format:r,mipLevelCount:Re,usage:i}),B=e.createTexture({size:[Ut,an],format:r,mipLevelCount:aa,usage:d.TEXTURE_BINDING|d.RENDER_ATTACHMENT}),R=e.createTexture({size:[Ut,an],format:r,usage:d.TEXTURE_BINDING|d.RENDER_ATTACHMENT}),T=(n,o)=>n.createView({baseMipLevel:o,mipLevelCount:1}),G=y(Je+ns,"terrain"),P=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.COMPUTE,storageTexture:{format:r,access:"write-only"}}]}),_=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:2,visibility:GPUShaderStage.COMPUTE,texture:{}},{binding:3,visibility:GPUShaderStage.COMPUTE,sampler:{}},{binding:4,visibility:GPUShaderStage.COMPUTE,storageTexture:{format:r,access:"write-only"}},{binding:5,visibility:GPUShaderStage.COMPUTE,storageTexture:{format:r,access:"write-only"}}]}),C=e.createComputePipeline({layout:e.createPipelineLayout({bindGroupLayouts:[P]}),compute:{module:G,entryPoint:"heights"}}),q=e.createComputePipeline({layout:e.createPipelineLayout({bindGroupLayouts:[_]}),compute:{module:G,entryPoint:"bake"}}),J=e.createBindGroup({layout:P,entries:[f,{binding:1,resource:l.createView()}]}),ee=e.createBindGroup({layout:_,entries:[f,{binding:2,resource:l.createView()},{binding:3,resource:c},{binding:4,resource:T(t,0)},{binding:5,resource:T(w,0)}]}),W=y(Da,"blit"),$=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),H=e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[$]}),vertex:{module:W,entryPoint:"vs"},fragment:{module:W,entryPoint:"fs",targets:[{format:r}]}}),X=e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[$]}),vertex:{module:W,entryPoint:"vs"},fragment:{module:W,entryPoint:"fsSoft",targets:[{format:r}]}}),ae=e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[$]}),vertex:{module:W,entryPoint:"vs"},fragment:{module:W,entryPoint:"fsHalfSoft",targets:[{format:r}]}}),ye=e.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"repeat",addressModeV:"repeat"}),Pe=e.createBindGroup({layout:$,entries:[{binding:0,resource:R.createView()},{binding:1,resource:ye}]}),Ae=e.createTexture({size:[xe/2,ue/2],format:r,usage:d.TEXTURE_BINDING|d.RENDER_ATTACHMENT}),He=e.createTexture({size:[xe/2,ue/2],format:r,usage:d.TEXTURE_BINDING|d.RENDER_ATTACHMENT}),_e=n=>e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[$]}),vertex:{module:W,entryPoint:"vs"},fragment:{module:W,entryPoint:n,targets:[{format:r}]}}),tt=_e("fsGaussX"),Ce=_e("fsGaussY"),Ie=(n,o,m=p)=>Array.from({length:o-1},(k,N)=>({to:T(n,N+1),from:e.createBindGroup({layout:$,entries:[{binding:0,resource:T(n,N)},{binding:1,resource:m}]})})),Ve=Ie(t,Re),Xe=[{pipe:tt,to:He.createView(),from:e.createBindGroup({layout:$,entries:[{binding:0,resource:T(t,1)},{binding:1,resource:ye}]})},{pipe:Ce,to:Ae.createView(),from:e.createBindGroup({layout:$,entries:[{binding:0,resource:He.createView()},{binding:1,resource:ye}]})}],ha=Ie(w,Re),da=Ie(B,aa,ye),Mt=(n,o,m=H)=>{for(const k of o){const N=n.beginRenderPass({colorAttachments:[{view:k.to,loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});N.setPipeline(m),N.setBindGroup(0,k.from),N.draw(3),N.end()}},cn=(n,o)=>{const m=2*(n+1)+1,k=new Uint32Array(o*m);for(let I=0,Y=0;I<o;I++){for(let F=0;F<=n;F++)k[Y++]=I*(n+1)+F,k[Y++]=(I+1)*(n+1)+F;k[Y++]=4294967295}const N=e.createBuffer({size:k.byteLength,usage:GPUBufferUsage.INDEX,mappedAtCreation:!0});return new Uint32Array(N.getMappedRange()).set(k),N.unmap(),{buf:N,per:m}},Tt=xt+2*sn,St=cn(Tt,$e),hn=ia+oa*ra,dn=cn(sa,hn),un=e.createBindGroupLayout({entries:[{binding:0,visibility:U,buffer:{type:"uniform"}},{binding:6,visibility:GPUShaderStage.VERTEX,texture:{sampleType:"unfilterable-float"}}]}),fn=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.COMPUTE,texture:{}},{binding:2,visibility:GPUShaderStage.COMPUTE,sampler:{}},{binding:4,visibility:GPUShaderStage.COMPUTE,texture:{}},{binding:5,visibility:GPUShaderStage.COMPUTE,storageTexture:{format:"rgba32float",access:"write-only"}},{binding:8,visibility:GPUShaderStage.COMPUTE,texture:{}}]}),pn=e.createTexture({size:[xt+2*sn+1,$e+1],format:"rgba32float",usage:d.STORAGE_BINDING|d.TEXTURE_BINDING}),mn=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:3,visibility:GPUShaderStage.COMPUTE,storageTexture:{format:r,access:"write-only"}},{binding:7,visibility:GPUShaderStage.COMPUTE,storageTexture:{format:r,access:"write-only"}}]}),gn=e.createTexture({size:[xt/2,Math.ceil($e/2)+2],format:r,usage:d.STORAGE_BINDING|d.TEXTURE_BINDING}),Pt=e.createTexture({size:[xt/2,Math.ceil($e/2)+2],format:r,usage:d.STORAGE_BINDING|d.TEXTURE_BINDING}),nt=y(Je+Za,"light"),ua=e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[un]}),vertex:{module:nt,entryPoint:"vsLight"},fragment:{module:nt,entryPoint:"fsLight",targets:[{format:r,blend:M}]},primitive:{topology:"triangle-strip",stripIndexFormat:"uint32",cullMode:"none"}}),fa=e.createComputePipeline({layout:e.createPipelineLayout({bindGroupLayouts:[mn]}),compute:{module:nt,entryPoint:"sheet"}}),pa=e.createBindGroup({layout:mn,entries:[f,{binding:3,resource:Pt.createView()},{binding:7,resource:gn.createView()}]}),ma=e.createComputePipeline({layout:e.createPipelineLayout({bindGroupLayouts:[fn]}),compute:{module:nt,entryPoint:"land"}}),ga=e.createBindGroup({layout:fn,entries:[f,{binding:1,resource:Ae.createView()},{binding:2,resource:ye},{binding:4,resource:Pt.createView()},{binding:5,resource:pn.createView()},{binding:8,resource:gn.createView()}]}),va=e.createBindGroup({layout:un,entries:[f,{binding:6,resource:pn.createView()}]}),De=y(Je+$a,"life"),At=n=>{const o=e.createBuffer({size:n.verts.byteLength,usage:GPUBufferUsage.VERTEX,mappedAtCreation:!0});new Float32Array(o.getMappedRange()).set(n.verts),o.unmap();const m=e.createBuffer({size:n.idx.byteLength,usage:GPUBufferUsage.INDEX,mappedAtCreation:!0});return new Uint32Array(m.getMappedRange()).set(n.idx),m.unmap(),{vb:o,ib:m,count:n.idx.length}},Ye=await Fa("./rapan.glb"),Lt=At(Ye),vn=e.createTexture({size:[Ye.pictures[0].width,Ye.pictures[0].height],format:"rgba8unorm-srgb",mipLevelCount:Ye.pictures.length,usage:d.TEXTURE_BINDING|d.COPY_DST|d.RENDER_ATTACHMENT});Ye.pictures.forEach((n,o)=>e.queue.copyExternalImageToTexture({source:n},{texture:vn,mipLevel:o},[n.width,n.height]));const Gt=At(qa()),Et=At(ja()),Ot=n=>e.createBuffer({size:n*K*4,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),wn=Ot(Ze),xn=e.createBuffer({size:yt*re*4,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),yn=e.createBuffer({size:bt*re*4,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),Bt=new Float32Array(bt*re),Rt=Ot(rn+Ze+yt+bt),bn=Ot(as),Nt=new Float32Array(Ze*K),at=new Float32Array(yt*re),st=new Float32Array((Ze+yt+bt)*K),_t={arrayStride:K*4,stepMode:"instance",attributes:[{shaderLocation:3,offset:0,format:"float32x4"},{shaderLocation:4,offset:16,format:"float32x4"}]},Un=[{arrayStride:Qe*4,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x3"}]},_t],wa=[Un[0],{arrayStride:re*4,stepMode:"instance",attributes:[{shaderLocation:3,offset:0,format:"float32x4"},{shaderLocation:4,offset:16,format:"float32x4"},{shaderLocation:5,offset:32,format:"float32x4"}]}],kn=e.createTexture({size:[xe,ue],format:"rgba8unorm",usage:d.TEXTURE_BINDING|d.RENDER_ATTACHMENT}),zn=e.createBindGroupLayout({entries:[{binding:0,visibility:U,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.VERTEX,texture:{}},{binding:4,visibility:GPUShaderStage.VERTEX,sampler:{}}]}),xa=e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[zn]}),vertex:{module:De,entryPoint:"vsBlob",buffers:[_t]},fragment:{module:De,entryPoint:"fsBlob",targets:[{format:"rgba8unorm",blend:M}]}}),ya=e.createBindGroup({layout:zn,entries:[f,{binding:1,resource:t.createView()},{binding:4,resource:c}]}),Mn=e.createBindGroupLayout({entries:[{binding:0,visibility:U,buffer:{type:"uniform"}},{binding:1,visibility:U,texture:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:3,visibility:U,texture:{}},{binding:4,visibility:U,sampler:{}},{binding:5,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:6,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),ot=e.createPipelineLayout({bindGroupLayouts:[Mn]}),rt=y(Je+es,"scene"),ba=e.createBindGroup({layout:Mn,entries:[f,{binding:1,resource:t.createView()},{binding:2,resource:w.createView()},{binding:3,resource:B.createView()},{binding:4,resource:c},{binding:5,resource:kn.createView()},{binding:6,resource:vn.createView()}]}),Tn=new Map,Ua=n=>{let o=Tn.get(n);if(!o){const m=(k,N)=>e.createRenderPipeline({layout:ot,vertex:{module:De,entryPoint:k,buffers:k==="vsShell"?Un:wa},fragment:{module:De,entryPoint:N,targets:[{format:r}]},primitive:{topology:"triangle-list",cullMode:"none"},depthStencil:{format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"},multisample:{count:n}});o={grass:e.createRenderPipeline({layout:ot,vertex:{module:De,entryPoint:"vsGrass",buffers:[_t]},fragment:{module:De,entryPoint:"fsGrass",targets:[{format:r}]},primitive:{topology:"triangle-strip",cullMode:"none"},depthStencil:{format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"},multisample:{count:n,alphaToCoverageEnabled:n>1}}),shell:m("vsShell","fsShell"),fish:m("vsFish","fsFish"),small:m("vsSmall","fsSmall"),wall:e.createRenderPipeline({layout:ot,vertex:{module:rt,entryPoint:"vsWall"},fragment:{module:rt,entryPoint:"fsWall",targets:[{format:r}]},primitive:{topology:"triangle-strip",stripIndexFormat:"uint32",cullMode:"none"},depthStencil:{format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"},multisample:{count:n}}),speck:e.createRenderPipeline({layout:ot,vertex:{module:rt,entryPoint:"vsSpeck"},fragment:{module:rt,entryPoint:"fsSpeck",targets:[{format:r,blend:M}]},primitive:{topology:"triangle-strip"},depthStencil:{format:"depth24plus",depthWriteEnabled:!1,depthCompare:"less"},multisample:{count:n}})},Tn.set(n,o)}return o},Sn=new Map,Pn=n=>{let o=Sn.get(n);if(!o){const m=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:4,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:5,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth",multisampled:n>1}}]}),k=y(Je+ts.replace("DEPTH_KIND",n>1?"texture_depth_multisampled_2d":"texture_depth_2d"),"shaft"),N=e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[m]}),vertex:{module:k,entryPoint:"vs"},fragment:{module:k,entryPoint:"fs",targets:[{format:r}]}});o={layout:m,pipe:N},Sn.set(n,o)}return o},ka=e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[$]}),vertex:{module:W,entryPoint:"vs"},fragment:{module:W,entryPoint:"fsWide",targets:[{format:r,blend:M}]}}),Ct=y(Qa,"post"),An=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.COMPUTE,texture:{}},{binding:2,visibility:GPUShaderStage.COMPUTE,sampler:{}},{binding:3,visibility:GPUShaderStage.COMPUTE,storageTexture:{format:r,access:"write-only"}}]}),Ln=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,sampler:{}},...[4,5,6,7,8].map(n=>({binding:n,visibility:GPUShaderStage.FRAGMENT,texture:{}}))]}),za=e.createComputePipeline({layout:e.createPipelineLayout({bindGroupLayouts:[An]}),compute:{module:Ct,entryPoint:"down"}}),Ma=e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[Ln]}),vertex:{module:Ct,entryPoint:"vs"},fragment:{module:Ct,entryPoint:"fs",targets:[{format:v}]}}),Gn=new Float32Array(8),En=e.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let fe;const Ta=(n,o,m)=>{const k=e.createTexture({size:[n,o],format:r,usage:d.RENDER_ATTACHMENT|d.TEXTURE_BINDING}),N=m>1?e.createTexture({size:[n,o],format:r,sampleCount:m,usage:d.RENDER_ATTACHMENT}):void 0,I=e.createTexture({size:[n,o],format:"depth24plus",sampleCount:m,usage:d.RENDER_ATTACHMENT|d.TEXTURE_BINDING}),Y=Math.max(2,Math.ceil(n/800)),F=e.createTexture({size:[Math.ceil(n/Y),Math.ceil(o/Y)],format:r,usage:d.RENDER_ATTACHMENT|d.TEXTURE_BINDING}),ne=e.createBindGroup({layout:Pn(m).layout,entries:[f,{binding:1,resource:t.createView()},{binding:2,resource:w.createView()},{binding:3,resource:B.createView()},{binding:4,resource:c},{binding:5,resource:I.createView()}]}),oe=e.createBindGroup({layout:$,entries:[{binding:0,resource:F.createView()},{binding:1,resource:p}]}),j=[];let ze=n,Me=o;for(let Oe=0;Oe<5;Oe++)ze=Math.max(1,ze>>1),Me=Math.max(1,Me>>1),j.push(e.createTexture({size:[ze,Me],format:r,usage:d.STORAGE_BINDING|d.TEXTURE_BINDING}));const ve={binding:0,resource:{buffer:En}},dt=j.map((Oe,We)=>e.createBindGroup({layout:An,entries:[ve,{binding:1,resource:(We?j[We-1]:k).createView()},{binding:2,resource:p},{binding:3,resource:Oe.createView()}]})),Kt=e.createBindGroup({layout:Ln,entries:[ve,{binding:1,resource:k.createView()},{binding:2,resource:p},...j.map((Oe,We)=>({binding:4+We,resource:Oe.createView()}))]});return{w:n,h:o,samples:m,ms:N,hdr:k,depth:I,shaft:F,shaftGroup:ne,shaftAdd:oe,mips:j,downs:dt,comp:Kt}},Sa=n=>()=>{let o=n+=1831565813;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296};let On="",Bn=0;const Pa=()=>{const n=Sa(S.seed*977+13);let o=0,m=0;const k=[];for(let I=0;o<Math.min(S.count,on)&&I<400;I++){const Y=S.waveSize*Math.pow(.2,n()),F=n()*Math.PI*2,ne=2*Math.PI/Y,oe=Math.round(ne*Math.cos(F)*Se),j=2*Math.PI/D*Math.round(ne*Math.sin(F)*D/(2*Math.PI)),ze=Math.hypot(oe/Se,j);if(ze<.001)continue;const Me=Q(.4*Math.sqrt(ze)*(.8+.4*n())*(n()<.5?-1:1),b.loop*Math.max(S.speed,.001)),ve=Math.pow(Y/S.waveSize,.35);m+=ve*ve/2,k.push([oe,j,Me,n()*Math.PI*2,ve*oe/Se/ze,ve*j/ze,0,0]),o++}const N=1/Math.sqrt(m||1);k.forEach((I,Y)=>{I[4]*=N,I[5]*=N,u.set(I,100+Y*8)}),Bn=o},Le=new _a({title:"tunnel"}),It=new Ca;document.body.appendChild(It.dom);const ie=Le.addFolder("sand");ie.add(V,"ripples",40,400,1).name("ripples in the length"),ie.add(V,"height",0,.04,5e-4).name("ripple height"),ie.add(V,"lean",-1,1,.01).name("ripple lean"),ie.add(V,"wander",0,.6,.005).name("crests meander"),ie.add(V,"vary",0,.3,.005).name("spacing varies"),ie.add(V,"loose",0,1.5,.01).name("forks"),ie.add(V,"dunes",0,.45,.005).name("dune height"),ie.add(V,"duneCount",3,24,1).name("dunes in the length"),ie.add(V,"swell",0,.2,.005).name("bore swells"),ie.add(V,"rocks",0,1,.01).name("rocks"),ie.add(V,"rockSize",.08,.45,.005).name("rock size"),ie.add(V,"seed",0,50,1);const le=Le.addFolder("light");le.add(S,"depth",.1,.9,.005).name("sheet above the sand"),le.add(S,"waves",0,.3,.002).name("waves"),le.add(S,"waveSize",.2,2,.01).name("longest wave"),le.add(S,"count",4,on,1).name("how many waves"),le.add(S,"speed",0,4,.01).name("wave speed"),le.add(S,"lean",-1.5,1.5,.01).name("light leans along"),le.add(S,"strength",0,2,.01).name("caustic strength"),le.add(S,"colours").name("colours split"),le.add(S,"spread",0,.12,.001).name("colour spread"),le.add(S,"brightest",4,200,1).name("brightest fold"),le.add(S,"soften",0,3,.01).name("folds widened"),le.add(S,"seed",0,50,1);const ce=Le.addFolder("look");ce.add(x,"exposure",.2,3,.01),ce.add(x,"sun",0,4,.01).name("direct light"),ce.add(x,"around",0,2,.01).name("light from all round"),ce.add(x,"shade",0,1,.01).name("shadows' depth"),ce.add(x,"warmth",0,1,.01).name("sun's warmth"),ce.addColor(x,"sand"),ce.add(x,"sparkle",0,3,.01).name("grains sparkle"),ce.add(x,"rockRough",0,3,.01).name("rock roughness"),ce.add(x,"bloom",0,2,.01),ce.add(x,"threshold",0,3,.01).name("bloom above"),ce.add(x,"vignette",0,1,.01),ce.add(x,"msaa").name("4x multisampling");const pe=Le.addFolder("water");pe.add(x,"fog",0,1.2,.005).name("haze"),pe.add(x,"hazeFrom",0,4,.01).name("clear this far"),pe.addColor(x,"water").name("colour, near"),pe.addColor(x,"deep").name("colour, far"),pe.add(x,"redLoss",0,2,.01).name("reds lost first"),pe.add(x,"specks",0,3,.01),pe.add(x,"speckLit",0,2,.01).name("specks catch the shafts"),pe.add(x,"shafts",0,4,.01).name("shafts of light"),pe.add(x,"shaftSoft",0,3,.05).name("shafts soft"),pe.add(x,"shaftUp",.2,2,.01).name("shafts gather late");const me=Le.addFolder("life");me.add(A,"shells",0,Ze,1).name("rapana"),me.add(A,"crawl",0,.05,.001).name("rapana crawl"),me.add(A,"schools",0,12,1).name("schools of mullet"),me.add(A,"hamsa",0,6,1).name("schools of hamsa"),me.add(A,"hamsaEach",20,400,10).name("hamsa in a school"),me.add(A,"grass",0,rn,50).name("eelgrass plants"),me.add(A,"grassTall",.1,.6,.005).name("eelgrass height"),me.add(A,"sway",0,3,.01).name("eelgrass sways"),me.add(A,"current",0,2,.01).name("current bends it"),me.add(A,"seed",0,50,1);const be=Le.addFolder("flight");be.add(b,"along",0,D,.01).name("distance along").listen(),be.add(b,"speed",-3,3,.01).listen(),be.add(b,"hold").name("stop (space)").listen(),be.add(b,"fov",30,100,.5),be.add(b,"sway",0,3,.01),be.add(b,"windX",0,1.6,.01).name("winds sideways"),be.add(b,"windFine",0,.5,.01).name("finer winding"),be.add(b,"windY",0,1.2,.01).name("winds up and down"),be.add(b,"loop",0,60,1).name("loop, seconds (0: none)");for(const n of[ie,le,ce,pe,me,be])n.close();Le.close();let Vt=!1;const Rn=n=>{Vt=!0,a.setPointerCapture(n.pointerId)},Nn=n=>{Vt&&(de.yaw=Math.max(-1.45,Math.min(1.45,de.yaw-n.movementX*.004)),de.pitch=Math.max(-1.1,Math.min(1.1,de.pitch-n.movementY*.004)))},it=()=>Vt=!1,_n=()=>{de.yaw=0,de.pitch=0},Cn=n=>{n.preventDefault(),b.speed=Math.max(-3,Math.min(3,b.speed-n.deltaY*.001))},In=n=>{n.code==="Space"&&(b.hold=!b.hold,n.preventDefault())};a.addEventListener("pointerdown",Rn),a.addEventListener("pointermove",Nn),a.addEventListener("pointerup",it),a.addEventListener("pointercancel",it),a.addEventListener("dblclick",_n),a.addEventListener("wheel",Cn,{passive:!1}),window.addEventListener("keydown",In);const he=2*Math.PI/D,Dt=n=>new Be(b.windX*Math.sin(he*n)+b.windFine*Math.sin(3*he*n+1.7),b.windY*Math.sin(2*he*n+.6),n),Aa=n=>new Be(b.windX*he*Math.cos(he*n)+b.windFine*3*he*Math.cos(3*he*n+1.7),b.windY*2*he*Math.cos(2*he*n+.6),1).normalize(),La=n=>{const o=Aa(n),m=new Be(0,1,0).cross(o).normalize();return{a:m,b:o.clone().cross(m),t:o}},te=new Va;let ge=0,Vn=0,lt=0;const Ue=xe>>Re-1,Ge=ue>>Re-1,ct=e.createBuffer({size:Ue*Ge*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});let Ft,qt=!1,Wt=!1;const Dn=n=>{const o=n>>10&31,m=n&1023,k=o===0?m*2**-24:(1+m/1024)*2**(o-15);return n&32768?-k:k},Ga=()=>{if(!qt||Wt)return;qt=!1,Wt=!0;const n=e.createCommandEncoder();n.copyTextureToBuffer({texture:t,mipLevel:Re-1},{buffer:ct,bytesPerRow:Ue*8},[Ue,Ge]),e.queue.submit([n.finish()]),ct.mapAsync(GPUMapMode.READ).then(()=>{const o=new Uint16Array(ct.getMappedRange()),m=new Float32Array(Ue*Ge);for(let k=0;k<Ue*Ge;k++)m[k]=Dn(o[k*4])+.3*Dn(o[k*4+3]);ct.unmap(),Ft=m,Wt=!1})},Fn=(n,o)=>{if(!Ft)return 0;const m=n/(Math.PI*2)*Ue-.5,k=o/D*Ge-.5,N=Math.floor(m),I=Math.floor(k),Y=m-N,F=k-I,ne=(oe,j)=>Ft[(oe%Ue+Ue)%Ue+(j%Ge+Ge)%Ge*Ue];return(ne(N,I)*(1-Y)+ne(N+1,I)*Y)*(1-F)+(ne(N,I+1)*(1-Y)+ne(N+1,I+1)*Y)*F};let qn="",Wn="",Fe=0,ht=0,se=new Float32Array(0),Hn=[],Ee=0,Xn="",Yn=[],qe=0,Ht="",jn="";const Xt={paused:!1},ke=D/ue,Yt=n=>{ge+=n,Vn+=n*S.speed,b.loop>0&&(b.speed=D/b.loop),b.hold||(b.along=((b.along+n*b.speed)%D+D)%D);const o=b.along,m=a.width,k=a.height,N=x.msaa?4:1;(!fe||fe.w!==m||fe.h!==k||fe.samples!==N)&&(fe?.hdr.destroy(),fe?.ms?.destroy(),fe?.depth.destroy(),fe?.shaft.destroy(),fe?.mips.forEach(g=>g.destroy()),fe=Ta(m,k,N));const I=fe,Y=JSON.stringify([S.count,S.waveSize,S.seed,b.loop,S.speed]);Y!==On&&(On=Y,Pa());const F=La(o),ne=.16*b.sway,oe=[.31,.23,.17,.19].map(g=>Q(g,b.loop)),j=Dt(o).addScaledVector(F.a,ne*Math.sin(ge*oe[0])).addScaledVector(F.b,ne*.7*Math.sin(ge*oe[1]+1)),Me=Dt(o+1.8).addScaledVector(F.a,.5*ne*Math.sin(ge*oe[2]+2)).sub(j).normalize(),ve=new Be(0,1,0).cross(Me).normalize(),dt=Me.clone().cross(ve),Kt=Me.clone().multiplyScalar(Math.cos(de.yaw)*Math.cos(de.pitch)).addScaledVector(ve,Math.sin(de.yaw)*Math.cos(de.pitch)).addScaledVector(dt,Math.sin(de.pitch));te.fov=b.fov,te.aspect=m/k,te.near=.02,te.far=60,te.position.copy(j);const Oe=.05*b.sway*Math.sin(ge*oe[3]);te.up.copy(dt).addScaledVector(ve,Oe).normalize(),te.lookAt(j.clone().add(Kt)),te.updateProjectionMatrix(),te.updateMatrixWorld();const We=te.projectionMatrix.clone().multiply(te.matrixWorldInverse),Jt=new Be;te.getWorldDirection(Jt);const ut=new Be().crossVectors(Jt,te.up).normalize(),$t=new Be().crossVectors(ut,Jt),Zt=S.depth*S.lean,Qt=Math.floor((o-1.75-Math.max(Zt,0)-.2)/(2*ke))*2*ke,ft=Math.min($e,Math.ceil((S.reach+2.35+Math.abs(Zt))/ke)),Kn=ke*(1<<oa-1),Oa=Math.floor((o-.1)/Kn)*Kn-ia*4*ke,Jn=JSON.stringify([A.shells,A.schools,A.seed,b.loop]);Jn!==qn&&(qn=Jn,se=Wa(A.shells,A.seed,D),Hn=Ha(A.schools,A.seed,D,b.loop));const $n=JSON.stringify([A.hamsa,A.hamsaEach,A.seed,b.loop]);$n!==Xn&&(Xn=$n,Yn=Ka(A.hamsa,A.hamsaEach,A.seed,D,b.loop));const Zn=JSON.stringify([A.grass,A.grassTall,A.seed,S.lean]);if(Zn!==Wn){Wn=Zn;const g=Ya(A.grass,A.seed,D,Se,A.grassTall,S.lean);Fe=g.plants,ht=g.leaves.length/K,ht&&e.queue.writeBuffer(bn,0,g.leaves),Fe&&e.queue.writeBuffer(Rt,0,g.shadows)}const Ba=g=>o-3+((g-o+3)%D+D)%D,Qn=b.loop>0?0:A.crawl;for(let g=0;g<A.shells;g++){const O=g*K;se[O]+=n*Qn*Math.sin(se[O+3])/Se,se[O+1]=((se[O+1]+n*Qn*Math.cos(se[O+3]))%D+D)%D,Nt.set(se.subarray(O,O+K),O),Nt[O+1]=Ba(se[O+1]);const z=se[O+2];st.set([se[O],se[O+1]+S.lean*.3*z,se[O+3],.6*z,.45*z,.8,0,1],O)}Ee=Xa(Hn,ge,o,D,Se,S.lean,Fn,at,st,A.shells),e.queue.writeBuffer(wn,0,Nt,0,Math.max(A.shells,1)*K),e.queue.writeBuffer(xn,0,at,0,Math.max(Ee,1)*re);const ea=Dt(o),Ra=g=>{const O=b.windX*Math.sin(he*g)+b.windFine*Math.sin(3*he*g+1.7)-ea.x,z=b.windY*Math.sin(2*he*g+.6)-ea.y,je=g-o;return[O*F.a.x+z*F.a.y+je*F.a.z,O*F.b.x+z*F.b.y+je*F.b.z]};qe=Ja(Yn,ge,[ne*Math.sin(ge*oe[0]),ne*.7*Math.sin(ge*oe[1]+1),o],Ra,D,Se,S.lean,Fn,Bt,st,A.shells+Ee),e.queue.writeBuffer(yn,0,Bt,0,Math.max(qe,1)*re);const en=A.shells+Ee+qe;e.queue.writeBuffer(Rt,Fe*K*4,st,0,Math.max(en,1)*K),u.set(We.elements,0),u.set([j.x,j.y,j.z,ge],16),u.set([D,Se,xe,ue],20),u.set([S.depth,S.lean,S.waves,S.spread],24),u.set([Qt,ke,Tt,ft],28),u.set([V.ripples,V.height,V.lean,V.loose],32),u.set([V.wander,V.vary,V.dunes,V.duneCount],36),u.set([V.swell,V.rocks,V.rockSize,V.seed],40),u.set([x.fog,S.strength,x.around,x.sun],44),u.set([...x.water,x.sparkle],48),u.set([...x.sand,Vn],52),u.set([Oa,ke,sa,ra],56),u.set([b.windX,b.windFine,b.windY,sn],60),u.set([Ut,an,x.specks,k],64),u.set([Bn,S.colours?3:1,S.brightest,x.rockRough],68),u.set([ut.x,ut.y,ut.z,x.warmth],72),u.set([$t.x,$t.y,$t.z,x.shade],76),u.set([m/k,S.reach,S.soften,x.hazeFrom],80),u.set([...x.deep,x.redLoss],84),u.set([A.sway,A.current,k/(2*Math.tan(b.fov*Math.PI/360)),Fe],88),u.set([x.shafts,x.shaftSoft,x.shaftUp,x.speckLit],92),u.set([te.near,te.far,b.loop>0?2*Math.PI/b.loop:0,0],96),e.queue.writeBuffer(L,0,u),Gn.set([x.exposure,x.bloom,lt,x.threshold,m,x.vignette,0,0]),e.queue.writeBuffer(En,0,Gn);const Z=e.createCommandEncoder(),pt=JSON.stringify(V),ta=pt+S.lean;if(pt!==Ht||ta!==jn){const g=Z.beginComputePass();pt!==Ht&&(g.setPipeline(C),g.setBindGroup(0,J),g.dispatchWorkgroups(Math.ceil(xe/8),Math.ceil(ue/8))),g.setPipeline(q),g.setBindGroup(0,ee),g.dispatchWorkgroups(Math.ceil(xe/8),Math.ceil(ue/8)),g.end(),Mt(Z,Ve),Mt(Z,ha);for(const O of Xe){const z=Z.beginRenderPass({colorAttachments:[{view:O.to,loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});z.setPipeline(O.pipe),z.setBindGroup(0,O.from),z.draw(3),z.end()}Ht=pt,jn=ta,qt=!0}{const g=Z.beginComputePass();g.setPipeline(fa),g.setBindGroup(0,pa),Te.waves||g.dispatchWorkgroups(Math.ceil(Pt.width/8),Math.ceil((ft/2+2)/8)),g.end();const O=Z.beginComputePass();O.setPipeline(ma),O.setBindGroup(0,ga),Te.land||O.dispatchWorkgroups(Math.ceil((Tt+1)/8),Math.ceil((ft+1)/8)),O.end();const z=Z.beginRenderPass({colorAttachments:[{view:R.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});z.setPipeline(ua),z.setBindGroup(0,va),z.setIndexBuffer(St.buf,"uint32");const je=Math.ceil((.35+Math.abs(Zt))/ke);for(let Ke=-1;Ke<=1;Ke++){const tn=Math.max(0,Math.floor((Ke*D-Qt)/ke)-je),na=Math.min(ft,Math.ceil(((Ke+1)*D-Qt)/ke)+je);na<=tn||Te.light||z.drawIndexed((na-tn)*St.per,1,tn*St.per,0,Ke+1)}z.end();const vt=Z.beginRenderPass({colorAttachments:[{view:T(B,0),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});vt.setPipeline(X),vt.setBindGroup(0,Pe),vt.draw(3),vt.end(),Mt(Z,da,ae)}{const g=Z.beginRenderPass({colorAttachments:[{view:kn.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});Fe+en>0&&!Te.life&&(g.setPipeline(xa),g.setBindGroup(0,ya),g.setVertexBuffer(0,Rt),g.draw(24,Fe+en)),g.end()}{const g=Ua(N),O=[x.deep[0],x.deep[1],x.deep[2],1],z=Z.beginRenderPass({colorAttachments:[I.ms?{view:I.ms.createView(),resolveTarget:I.hdr.createView(),loadOp:"clear",storeOp:"discard",clearValue:O}:{view:I.hdr.createView(),loadOp:"clear",storeOp:"store",clearValue:O}],depthStencilAttachment:{view:I.depth.createView(),depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:1}});z.setBindGroup(0,ba),z.setPipeline(g.wall),z.setIndexBuffer(dn.buf,"uint32"),Te.wall||z.drawIndexed(hn*dn.per),Te.life||(ht>0&&(z.setPipeline(g.grass),z.setVertexBuffer(0,bn),z.draw(20,ht)),A.shells>0&&(z.setPipeline(g.shell),z.setVertexBuffer(0,Lt.vb),z.setVertexBuffer(1,wn),z.setIndexBuffer(Lt.ib,"uint32"),z.drawIndexed(Lt.count,A.shells)),Ee>0&&(z.setPipeline(g.fish),z.setVertexBuffer(0,Gt.vb),z.setVertexBuffer(1,xn),z.setIndexBuffer(Gt.ib,"uint32"),z.drawIndexed(Gt.count,Ee)),qe>0&&(z.setPipeline(g.small),z.setVertexBuffer(0,Et.vb),z.setVertexBuffer(1,yn),z.setIndexBuffer(Et.ib,"uint32"),z.drawIndexed(Et.count,qe))),x.specks>0&&(z.setPipeline(g.speck),z.draw(4,1200)),z.end()}if(x.shafts>0&&!Te.shafts){const g=Z.beginRenderPass({colorAttachments:[{view:I.shaft.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});g.setPipeline(Pn(N).pipe),g.setBindGroup(0,I.shaftGroup),g.draw(3),g.end();const O=Z.beginRenderPass({colorAttachments:[{view:I.hdr.createView(),loadOp:"load",storeOp:"store"}]});O.setPipeline(ka),O.setBindGroup(0,I.shaftAdd),O.draw(3),O.end()}const mt=Z.beginComputePass();mt.setPipeline(za),I.mips.forEach((g,O)=>{Te.bloom||(mt.setBindGroup(0,I.downs[O]),mt.dispatchWorkgroups(Math.ceil(g.width/8),Math.ceil(g.height/8)))}),mt.end();const gt=Z.beginRenderPass({colorAttachments:[{view:s.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});gt.setPipeline(Ma),gt.setBindGroup(0,I.comp),gt.draw(3),gt.end(),e.queue.submit([Z.finish()]),Ga(),lt++};window.__tunnel={sand:V,light:S,look:x,view:b,pose:de,clock:Xt,skip:Te,life:A,get fish(){return Array.from({length:Ee*K},(n,o)=>at[Math.floor(o/K)*re+o%K])},get fishAll(){return Array.from(at.subarray(0,Ee*re))},get small(){return Array.from(Bt.subarray(0,qe*re))},get shellsAt(){return Array.from(se)},get shellsRaw(){return se},get frame(){return lt},get time(){return ge},get ready(){return lt>1},reseed:()=>{},advance:async n=>{Xt.paused=!0;const o=Math.round(n*60);for(let m=0;m<o;m++)Yt(1/60),m%4===3&&await e.queue.onSubmittedWorkDone();await e.queue.onSubmittedWorkDone()},bench:async(n=30)=>{await e.queue.onSubmittedWorkDone();const o=performance.now();for(let m=0;m<n;m++)Yt(1/60),await e.queue.onSubmittedWorkDone();return(performance.now()-o)/n}};const Ea=Ia(60);let jt=performance.now();h.render=()=>{const n=performance.now();if(Xt.paused||!Ea()){jt=n;return}const o=Math.min((n-jt)/1e3,1/30);jt=n,Yt(o),It.update()},h.resize=()=>{},h.unload=()=>{Le.destroy(),It.dom.remove(),a.removeEventListener("pointerdown",Rn),a.removeEventListener("pointermove",Nn),a.removeEventListener("pointerup",it),a.removeEventListener("pointercancel",it),a.removeEventListener("dblclick",_n),a.removeEventListener("wheel",Cn),window.removeEventListener("keydown",In),e.destroy()}},os={mode:"webgpu",pixelRatio:window.devicePixelRatio,animate:!0,duration:6e4,exportFps:60,framesFormat:["webm"]};Na(ss,os);
