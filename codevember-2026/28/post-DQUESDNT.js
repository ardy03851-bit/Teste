const xe=`// The grain of the flesh: for every cell of a coarser volume, where it is in the frame of the nearest strand
// (build.ts, axis): x and y across it, in the strand's own turning frame, z how far along it, all in metres;
// w how much the flesh here takes that grain (all of it on the strand, none far from it, and none where two
// strands are as near as each other: there the frames disagree, and the flesh is knotted instead).
// Noise looked up at (x, y, a little of z) is then drawn out along the strand and turns with it.
struct FU {
  boxMin: vec3f, period: f32,
  boxSize: vec3f, slabVox: u32,
  dims: vec3u, zBase: u32,
}
struct Axis { a: vec4f, b: vec4f, ea: vec4f, eb: vec4f, c: vec4f }
@group(0) @binding(0) var<uniform> G: FU;
@group(0) @binding(1) var<storage, read> axes: array<Axis>;
@group(0) @binding(2) var<storage, read> slabStart: array<u32>;
@group(0) @binding(3) var<storage, read> slabList: array<u32>;
@group(0) @binding(4) var outTex: texture_storage_3d<rgba16float, write>;

@compute @workgroup_size(4, 4, 4)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let id = vec3u(gid.xy, gid.z + G.zBase);
  if (any(id >= G.dims)) { return; }
  let p = G.boxMin + (vec3f(id) + 0.5) / vec3f(G.dims) * G.boxSize;
  var d1 = 1e9;
  var d2 = 1e9;
  var who = -1.0;
  var reach = 0.1;
  var at = vec3f(0.0);
  let slab = id.z / G.slabVox;
  for (var j = slabStart[slab]; j < slabStart[slab + 1u]; j++) {
    let ax = axes[slabList[j]];
    var q = p;
    q.z -= G.period * round((p.z - 0.5 * (ax.a.z + ax.b.z)) / G.period);
    let pa = q - ax.a.xyz;
    let ba = ax.b.xyz - ax.a.xyz;
    let h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
    let o = pa - ba * h;
    let d = length(o) - mix(ax.ea.w, ax.eb.w, h);
    if (ax.c.x != who && d < d1) { d2 = d1; }
    if (d < d1) {
      d1 = d;
      who = ax.c.x;
      reach = ax.c.y;
      let e = mix(ax.ea.xyz, ax.eb.xyz, h);
      at = vec3f(dot(o, e), dot(o, cross(normalize(ba), e)), mix(ax.a.w, ax.b.w, h));
    } else if (ax.c.x != who && d < d2) {
      d2 = d;
    }
  }
  let w = (1.0 - smoothstep(0.03, reach, d1)) * smoothstep(0.02, 0.16, d2 - d1);
  textureStore(outTex, id, vec4f(at, w));
}
`,we=32,dt=[192,128,448],ut=32/dt[2],Et=[-dt[0]*ut/2,-1.6,0],ee=[dt[0]*ut,dt[1]*ut,32],ne=8,fe=1.5,ft={cell:2,far:7,n:[Math.ceil(dt[0]*ut/2),Math.ceil(dt[1]*ut/2),32/2]},ue=1,de=.6,ge=.35,xt=Math.PI*2/32,y=(i,l)=>[i[0]+l[0],i[1]+l[1],i[2]+l[2]],O=(i,l)=>[i[0]-l[0],i[1]-l[1],i[2]-l[2]],d=(i,l)=>[i[0]*l,i[1]*l,i[2]*l],Mt=(i,l)=>i[0]*l[0]+i[1]*l[1]+i[2]*l[2],mt=i=>Math.hypot(i[0],i[1],i[2]),S=i=>d(i,1/(mt(i)||1)),$=(i,l)=>[i[1]*l[2]-i[2]*l[1],i[2]*l[0]-i[0]*l[2],i[0]*l[1]-i[1]*l[0]],Gt=(i,l,x)=>i+(l-i)*x,re=i=>i-32*Math.round(i/32),St=(i,l)=>[l[0]-i[0],l[1]-i[1],re(l[2]-i[2])],Rt=i=>1.1*Math.sin(xt*i)+.5*Math.sin(2*xt*i+1.3),Pt=i=>[.55*Rt(i),1.62,i],oe=(i,l,x)=>{const M=Math.max(x-Math.abs(i-l),0)/x;return Math.min(i,l)-M*M*x*.25},ve=(i,l,x)=>.25*Math.sin(.9*i+2*xt*x+1)*Math.sin(.8*l+2)+.18*Math.sin(1.7*l+3*xt*x+4)*Math.sin(1.3*i-.5)+.1*Math.sin(2.3*i+5*xt*x+.7)*Math.sin(2.1*l+1.1),pe=(i,l)=>-.08+.13*Math.sin(.9*i+2*xt*l+.3)+.09*Math.sin(1.7*i-3*xt*l+2.1)+.06*Math.sin(2.9*i+5*xt*l+4);function be(i=1,l={}){const x={windows:22,tendons:30,hangers:16,clusters:6,waves:2,grubs:!0,drips:0,...l};let M=i*2654435761>>>0;const e=(t=0,n=1)=>{M=M+1831565813>>>0;let r=Math.imul(M^M>>>15,1|M);return r=r+Math.imul(r^r>>>7,61|r)^r,t+((r^r>>>14)>>>0)/4294967296*(n-t)},R=()=>{for(;;){const t=[e(-1,1),e(-1,1),e(-1,1)];if(Mt(t,t)<1&&Mt(t,t)>.01)return t}},F=ee[0]/2,U=Et[1]+ee[1],D=[],N=(t,n,r,o)=>{o=Math.min(o,F-.55-Math.abs(t),U-.6-n),D.push(t,n,(r%32+32)%32,o)};for(let t=0;t<16;t++){const n=t*2+e(-.5,.5);N(Rt(n)+e(-.7,.7),1.9+e(-.3,.9),n,3+e(0,.9)+(e()<.2?.5:0))}for(let t=0;t<6;t++){const n=e(0,32),r=e()<.5?-1:1;N(Rt(n)+r*e(2.8,3.8),e(.8,2.6),n,e(1.4,2.1))}const it=D.length/4,G=t=>{let n=1e9;for(let r=0;r<it;r++){const o=re(t[2]-D[r*4+2]);n=oe(n,Math.hypot(t[0]-D[r*4],t[1]-D[r*4+1],o)-D[r*4+3],ue)}return oe(-n+ve(t[0],t[1],t[2]),t[1]-pe(t[0],t[2]),de)},Z=t=>S([G([t[0]+.02,t[1],t[2]])-G([t[0]-.02,t[1],t[2]]),G([t[0],t[1]+.02,t[2]])-G([t[0],t[1]-.02,t[2]]),G([t[0],t[1],t[2]+.02])-G([t[0],t[1],t[2]-.02])]),A=(t,n,r=14)=>{let o=0;for(let c=0;c<200&&o<r;c++){const f=y(t,d(n,o)),u=G(f);if(u<.008)return{at:f,n:Z(f),t:o};o+=u*.7}return null},m=[];let E=0;const K=(t,n,r,o=.4)=>{for(let c=0;c+1<t.length;c++)m.push(...t[c],n[c],...t[c+1],n[c+1],E,r,0,0);E++,o>0&&Y(t,n,o)},B=[];let g=0;const Y=(t,n,r,o)=>{const c=t.length,f=e(-1.6,1.6);let u=null,v=0;const h=[];for(let s=0;s<c;s++){const a=S(O(t[Math.min(s+1,c-1)],t[Math.max(s-1,0)]));if(o)h.push(o[s]);else{u=u??$(a,R()),u=S(O(u,d(a,Mt(u,a))));const p=s?f*mt(O(t[s],t[s-1])):0;u=y(d(u,Math.cos(p)),d($(a,u),Math.sin(p))),h.push(u)}}for(let s=0;s+1<c;s++){const a=mt(O(t[s+1],t[s]));B.push(...t[s],v,...t[s+1],v+a,...h[s],n[s],...h[s+1],n[s+1],g,r,0,0),v+=a}g++},w=(t,n,r,o)=>y(y(d(t,(1-o)*(1-o)),d(n,2*o*(1-o))),d(r,o*o)),C=[],T=[],L=[],V=t=>(x.waves*t/32%1+1)%1,k=(t,n,r)=>{const o=A(t,n);if(!o)return!1;const c=O(o.at,d(o.n,.35*r));if(Math.abs(c[0])+r>F-.3||c[1]+r>U-.3||o.at[1]-.6*r<.35||G(O(c,d(o.n,r)))>-.35)return!1;for(const f of L)if(mt(St(c,f.a))<r+f.R+.1)return!1;return L.push({hit:o.at,a:c,n:o.n,R:r,o:t}),!0},tt=t=>[Rt(t),1.8,t],Dt=()=>{const t=e(.1,.9)*Math.PI;return S([Math.cos(t),Math.sin(t)*e(.5,1),e(-.45,.45)])},At=Math.round(x.windows*.3);for(let t=0;t<300&&L.length<At;t++)k(tt(e(0,32)),Dt(),e(1,1.5));for(let t=0;t<900&&L.length<x.windows;t++){const n=e(.4,.85);if(L.length&&e()<.8){const r=L[Math.floor(e()*Math.min(L.length,At+4))],o=S($(r.n,R())),c=y(r.hit,d(o,.94*(r.R+n)+e(.14,.3)));k(r.o,S(St(r.o,c)),n)}else k(tt(e(0,32)),Dt(),n)}for(const t of L){const n=e(.04,.12)*t.R;C.push(...t.a,t.R,...t.n,n),T.push(...O(t.a,d(t.n,.2*t.R)),.3*t.R,t.R*t.R,V(t.a[2]),0,0);const r=.94*t.R,o=[],c=Math.round(1.5+t.R*3.2);for(let h=0;h<60&&o.length<c;h++){const s=Math.sqrt(e())*.82,a=e(0,Math.PI*2),p=[s*Math.cos(a),s*Math.sin(a)];o.every(_=>Math.hypot(_[0]-p[0],_[1]-p[1])>.55)&&o.push(p)}const f=S($(t.n,Math.abs(t.n[1])<.9?[0,1,0]:[1,0,0])),u=$(t.n,f),v=(h,s)=>{let a=y(t.hit,y(d(f,h*r),d(u,s*r)));for(let p=0;p<3;p++)a=O(a,d(Z(a),G(a)));return y(a,d(t.n,n*Math.max(0,1-h*h-s*s)))};for(let h=0;h<o.length;h++)for(let s=h+1;s<o.length;s++){const a=[(o[h][0]+o[s][0])/2,(o[h][1]+o[s][1])/2],p=o[s][0]-o[h][0],_=o[s][1]-o[h][1],I=Math.hypot(p,_),b=[-_/I,p/I];let q=-3,j=3;for(let H=0;H<o.length&&q<j;H++){if(H===h||H===s)continue;const vt=o[H][0]-o[h][0],z=o[H][1]-o[h][1],W=((o[H][0]+o[h][0])/2-a[0])*vt+((o[H][1]+o[h][1])/2-a[1])*z,P=b[0]*vt+b[1]*z;Math.abs(P)<1e-6?W<0&&(q=j):P>0?j=Math.min(j,W/P):q=Math.max(q,W/P)}const ot=a[0]*b[0]+a[1]*b[1],ct=a[0]*a[0]+a[1]*a[1]-1.06*1.06,lt=ot*ot-ct;if(lt<=0||(q=Math.max(q,-ot-Math.sqrt(lt)),j=Math.min(j,-ot+Math.sqrt(lt)),j-q<.08))continue;const zt=Math.max(2,Math.ceil((j-q)*r/.3)),kt=[],yt=[],qt=.04+.022*t.R;for(let H=0;H<=zt;H++){const vt=Gt(q,j,H/zt),z=a[0]+vt*b[0],W=a[1]+vt*b[1];kt.push(v(z,W)),yt.push(qt*(.8+.9*Math.pow(Math.min(1,Math.hypot(z,W)),3)))}K(kt,yt,.07,.15)}}const J=(t,n=.25)=>L.some(r=>mt(St(t,r.hit))<.94*r.R+n),st=(t,n,r,o,c,f,u,v,h,s=()=>!1)=>{let a=t,p=n;const _=[],I=[];for(let b=0;b<=r;b++){const q=b/r,j=Gt(c,f,q);for(let ct=0;ct<2;ct++)a=O(a,d(Z(a),G(a)-j*.25));if(b>1&&s(a,b))break;_.push(a),I.push(j);const ot=Z(a);p=y(p,d(R(),u)),p=S(O(p,d(ot,Mt(p,ot)))),a=y(a,d(p,o))}return _.length>2&&K(_,I,v,h),_};for(const t of L){const n=S($(t.n,Math.abs(t.n[1])<.9?[0,1,0]:[1,0,0])),r=$(t.n,n),o=.97*t.R,c=[],f=[],u=Math.max(10,Math.round(t.R*14)),v=.05+.035*t.R,h=e(0,6.28);for(let s=0;s<=u;s++){const a=h+s/u*Math.PI*2;let p=y(t.hit,y(d(n,o*Math.cos(a)),d(r,o*Math.sin(a))));for(let _=0;_<3;_++)p=O(p,d(Z(p),G(p)-v*.2));c.push(p),f.push(v*(.8+.4*Math.sin(a*3+h)))}K(c,f,.1)}for(let t=0,n=Math.round(32/2.3);t<n;t++){const r=(t+e(.15,.85))*32/n,o=e()<.5?-1:1,c=A([Rt(r),.7,r],S([o,-.15,0]));if(!c)continue;let f=$(c.n,[0,0,1]);f[1]<0&&(f=d(f,-1));const u=e(.09,.17);st(c.at,S(f),64,.26,u*.9,u*.9,.06,.28,.9,(v,h)=>h>14&&v[1]<.25||J(v,-.05))}const Lt=(t,n)=>{const r=Pt(t[2]);return t[1]>3.1||Math.hypot(t[0]-r[0],t[1]-r[1])>n};let nt=0;for(let t=0;t<900&&nt<x.tendons;t++){const n=e(0,32),r=[Rt(n),2,n],o=e(-.2,1.2)*Math.PI,c=o+e(.3,.85)*Math.PI*(e()<.5?-1:1),f=z=>S([Math.cos(z),Math.sin(z),e(-.55,.55)]),u=A(r,f(o)),v=A(r,f(c));if(!u||!v||J(u.at)||J(v.at))continue;const h=O(v.at,u.at),s=mt(h);if(s<1.6||s>8.5)continue;const a=e()<.22,p=y(y(d(y(u.at,v.at),.5),d(R(),.1*s)),[0,-.07*s,0]),_=e(.16,.28)*(a?1.7:1),I=e(.045,.08)*(a?2.4:1),b=z=>w(u.at,p,v.at,z),q=Array.from({length:Math.round(e(1,3.4))},()=>[e(.18,.82),e(.25,.6),e(.02,.05)]),j=z=>(I+(_-I)*Math.pow(Math.abs(2*z-1),2.6))*(1+q.reduce((W,P)=>W+P[1]*Math.exp(-(((z-P[0])/P[2])**2)),0));let ot=G(b(.5))>.35;for(let z=1;z<12&&ot;z++)ot=Lt(b(z/12),1.05+I+(a?.5:0));if(!ot)continue;const ct=.35/s,lt=a?4:I>.065?3:1,zt=e(.6,1.6)*Math.PI*(e()<.5?-1:1),kt=e(0,6.28),yt=S($(O(v.at,u.at),R()));for(let z=0;z<lt;z++){const W=[],P=[];for(let Q=0;Q<=14;Q++){const rt=Gt(-ct,1+ct,Q/14),et=Math.min(1,Math.max(0,rt)),pt=S(O(b(et+.02),b(et-.02))),jt=S(O(yt,d(pt,Mt(yt,pt)))),_t=$(pt,jt),at=kt+z/lt*Math.PI*2+zt*et,Bt=j(et),Ct=lt>1?Bt*.5+_*.9*Math.pow(Math.abs(2*et-1),5):0;W.push(y(b(rt),y(d(jt,Ct*Math.cos(at)),d(_t,Ct*Math.sin(at))))),P.push(Bt*(lt>2?.62:1))}K(W,P,.045,0)}const qt=[],H=[],vt=[];for(let z=0;z<=14;z++){const W=Gt(-ct,1+ct,z/14),P=Math.min(1,Math.max(0,W)),Q=S(O(b(P+.02),b(P-.02))),rt=S(O(yt,d(Q,Mt(yt,Q)))),et=$(Q,rt);qt.push(b(W)),H.push(lt>1?j(P)*1.12+_*.9*Math.pow(Math.abs(2*P-1),5):j(P)),vt.push(y(d(rt,Math.cos(kt+zt*P)),d(et,Math.sin(kt+zt*P))))}Y(qt,H,.4,vt),nt++;for(const z of[0,1]){const W=a?3:e()<.7?2:1;for(let Q=0;Q<W;Q++){const rt=e(.1,.26),et=z?1-rt:rt,pt=b(et),jt=z?v.at:u.at,_t=S(y(S(O(jt,pt)),d(R(),.75))),at=A(pt,_t,3.2);if(!at||at.t<.3||J(at.at,.1))continue;const Bt=y(y(pt,d(_t,at.t*.5)),d(R(),.12*at.t)),Ct=y(at.at,d(_t,.3)),Qt=j(et)*.85,Kt=_*e(.45,.7),$t=[],te=[];for(let ht=0;ht<=5;ht++)$t.push(w(pt,Bt,Ct,ht/5)),te.push(Gt(Qt*.75,Kt,Math.pow(ht/5,2))+(ht===0?Qt*.25:0));K($t,te,.2);const Wt=st(at.at,_t,Math.round(e(6,13)),.2,Kt*.75,.025,.3,.12,.5,ht=>J(ht,0));Wt.length>5&&e()<.7&&st(Wt[3],S(y(O(Wt[3],Wt[2]),d(R(),.9))),Math.round(e(5,9)),.2,Kt*.5,.02,.3,.1,.4,ht=>J(ht,0))}const P=z?v:u;for(let Q=0;Q<3;Q++){const rt=S(O(d(R(),1),d(P.n,0)));st(P.at,S(O(rt,d(P.n,Mt(rt,P.n)))),Math.round(e(5,10)),.2,_*.5,.025,.28,.14,.5,et=>J(et,0))}}}const X=[],gt=[],It=(t,n,r,o,c)=>{const f=e(0,Math.PI*2),u=Math.cos(f),v=Math.sin(f);X.push(...t,n,r,o,.09*n,f),gt.push({c:t,r:Math.max(n,r)});const h=(s,a,p)=>[t[0]+(s*u-p*v)*n,t[1]+a*r,t[2]+(s*v+p*u)*n];x.grubs||K([h(-.3,-.5,.05),h(.05,-.36,.12),h(.3,-.1,0),h(.2,.14,-.14)],[.3*n,.27*n,.2*n,.17*n],.1,0),T.push(...y(t,[0,.22*r,0]),.24*n,c*(n/.35)**2,V(t[2]),1,0)},Ot=(t,n)=>gt.every(r=>mt(St(t,r.c))>n+r.r+.25);let Nt=0;for(let t=0;t<600&&Nt<x.hangers;t++){const n=e(0,32),r=e()<.5?-1:1,o=A([Pt(n)[0]+r*e(.95,3.1),2,n],S([e(-.15,.15),1,e(-.15,.15)]));if(!o||J(o.at,.1))continue;const c=e(.24,.44),f=c*e(1.25,1.6),u=e(.3,.55),v=Math.min(3.7,o.at[1]-f-u-.7);if(v<1.3)continue;const h=[o.at[0]+e(-.2,.2),e(1.15,v),o.at[2]+e(-.2,.2)];if(G(h)<c+.3||Math.abs(h[0]-Pt(h[2])[0])<c+.8||!Ot(h,f))continue;It(h,c,f,u,1),Nt++;const s=[h[0],h[1]+f+u*.8,h[2]],a=y(o.at,[0,.35,0]),p=y(d(y(s,a),.5),[e(-.12,.12),0,e(-.12,.12)]),_=[],I=[];for(let b=0;b<=7;b++){const q=b/7;_.push(w(a,p,s,q)),I.push(.045+.1*Math.pow(1-q,3)+.02*Math.pow(q,3))}K(_,I,.16,.3)}for(let t=0,n=0;n<200&&t<x.clusters;n++){const r=e(0,32),o=e()<.5?-1:1,c=A([Pt(r)[0]+o*1.2,1.4,r],S([o*e(.7,1),-e(.3,.75),e(-.4,.4)]));if(!c||J(c.at,.4))continue;const f=S($(c.n,[.3,.2,1])),u=$(c.n,f),v=Math.round(e(3,6));let h=0;for(let s=0;s<v;s++){const a=e(.2,.4),p=s*2.4+e(0,.5),_=.36*Math.sqrt(s)+(s?.12:0);let I=y(c.at,y(d(f,_*Math.cos(p)),d(u,_*Math.sin(p))));for(let b=0;b<3;b++)I=O(I,d(Z(I),G(I)-.5*a));Math.abs(I[0]-Pt(I[2])[0])<a+.85||!gt.every(b=>mt(St(I,b.c))>(a+b.r)*.82)||(It(I,a,a*e(1,1.25),0,.55),h++)}h&&t++}const wt=dt[2]/ne,Xt=ne*ut,Zt=(t,n)=>{const r=Array.from({length:wt},()=>[]);for(let f=0;f<t;f++){const[u,v]=n(f),h=Math.floor(u/Xt),s=Math.floor(v/Xt);for(let a=h;a<=s&&a<h+wt;a++)r[(a%wt+wt)%wt].push(f)}const o=new Uint32Array(wt+1);r.forEach((f,u)=>o[u+1]=o[u]+f.length);const c=new Uint32Array(Math.max(1,o[wt]));return r.forEach((f,u)=>c.set(f,o[u])),{start:o,list:c}},Vt=m.length/12,ie=B.length/20,{start:ae,list:se}=Zt(Vt,t=>{const n=Math.max(m[t*12+3],m[t*12+7])+fe+ge;return[Math.min(m[t*12+2],m[t*12+6])-n,Math.max(m[t*12+2],m[t*12+6])+n]}),Yt=Zt(ie,t=>{const n=Math.max(B[t*20+11],B[t*20+15])+B[t*20+17]+.3;return[Math.min(B[t*20+2],B[t*20+6])-n,Math.max(B[t*20+2],B[t*20+6])+n]}),[ce,le,he]=ft.n,Ft=[];for(let t=0;t<he;t++)for(let n=0;n<le;n++)for(let r=0;r<ce;r++){const o=[Et[0]+r*ft.cell,Et[1]+n*ft.cell,t*ft.cell],c=[];for(let f=0;f<T.length/8;f++){const v=St(y(o,[ft.cell/2,ft.cell/2,ft.cell/2]),[T[f*8],T[f*8+1],T[f*8+2]]).map(h=>Math.max(0,Math.abs(h)-ft.cell/2));Math.hypot(v[0],v[1],v[2])<ft.far&&c.push(f)}Ft.push(c)}const Ut=new Uint32Array(Ft.length+1+Math.max(1,Ft.reduce((t,n)=>t+n.length,0)));Ft.forEach((t,n)=>(Ut[n+1]=Ut[n]+t.length,Ut.set(t,Ft.length+1+Ut[n])));const Ht=[],Jt=(t,n,r,o)=>G([t,.04,r])<.25||n<.5?!1:(Ht.push(t,n,(r%32+32)%32,e(),Math.floor(e(2,4.999)),o,0,0),!0);if(x.drips>0){for(let t=0;t<X.length;t+=8)X[t+5]>0&&Jt(X[t],X[t+1]-X[t+4]-.01,X[t+2],e(1,1.5));for(let t=0,n=0;t<40*x.drips&&n<x.drips;t++){const r=e(0,32),o=Pt(r)[0]+e(-2.6,2.6),c=A([o,1.2,r],[0,1,0]);!c||c.at[1]<1.6||J(c.at,.2)||Jt(o,c.at[1]-.02,r,e(.7,1.2))&&n++}}const bt=(t,n)=>new Float32Array(t.length?t:new Array(n).fill(0));return{spheres:bt(D,4),nSph:it,caps:bt(m,12),nCap:Vt,pods:bt(X,8),nPod:X.length/8,windows:bt(C,8),nWin:C.length/8,drips:bt(Ht,8),nDrip:Ht.length/8,emitters:bt(T,8),nEmit:T.length/8,slabStart:ae,slabList:se,glints:Ut,axes:bt(B,20),grainStart:Yt.start,grainList:Yt.list,counts:{windows:L.length,tendons:nt,hangers:Nt,sacs:gt.length,strands:E,capsules:Vt}}}const Tt=new Float32Array(65536);for(let i=0;i<65536;i++){const l=i>>10&31,x=i&1023,M=l===0?x*2**-24:l===31?x?NaN:1/0:(1+x/1024)*2**(l-15);Tt[i]=i&32768?-M:M}const me=i=>{const l=1.55*i.wrinkle;return{flesh:l/(1+l/.2)+.025,skin:.065}};async function ye(i,l,x){const[M,e,R]=dt,F=64,U=me(x),D=new Float32Array(M*e*R),N=i.createBuffer({size:M*e*F*8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});for(let it=0;it<R;it+=F){const G=i.createCommandEncoder();G.copyTextureToBuffer({texture:l,origin:[0,0,it]},{buffer:N,bytesPerRow:M*8,rowsPerImage:e},[M,e,F]),i.queue.submit([G.finish()]),await N.mapAsync(GPUMapMode.READ);const Z=new Uint16Array(N.getMappedRange());for(let A=0,m=0,E=it*M*e;A<M*e*F;A++,m+=4,E++){const K=.6*Math.abs(Tt[Z[m+3]])*x.breathe,B=Tt[Z[m]]-K-U.flesh,g=Math.max(Math.abs(Tt[Z[m+1]])-x.skinTh-K,Tt[Z[m+2]])-U.skin;D[E]=Math.min(B,g)}N.unmap()}return N.destroy(),D}function Me(i){const[l,x,M]=dt,e=l,R=l*x,F=new Uint8Array(i.length);for(let g=0;g<i.length;g++)F[g]=i[g]<0?1:0;const U=new Int32Array(R*(M+1)).fill(-1);let D=new Float32Array(3<<18),N=0;const it=(g,Y,w)=>{if(N*3+3>D.length){const C=new Float32Array(D.length*2);C.set(D),D=C}return D[N*3]=g,D[N*3+1]=Y,D[N*3+2]=w,N++},G=[0,2,4,6,0,1,4,5,0,1,2,3],Z=[1,3,5,7,2,3,6,7,4,5,6,7],A=new Float32Array(8);for(let g=0;g<M;g++){const Y=(g+1)%M;for(let w=0;w<x-1;w++){const C=g*R+w*e,T=Y*R+w*e;for(let L=0;L<l-1;L++){const V=C+L,k=T+L,tt=F[V]+F[V+1]+F[V+e]+F[V+e+1]+F[k]+F[k+1]+F[k+e]+F[k+e+1];if(tt===0||tt===8)continue;A[0]=i[V],A[1]=i[V+1],A[2]=i[V+e],A[3]=i[V+e+1],A[4]=i[k],A[5]=i[k+1],A[6]=i[k+e],A[7]=i[k+e+1];let Dt=0,At=0,J=0,st=0;for(let Lt=0;Lt<12;Lt++){const nt=G[Lt],X=Z[Lt],gt=A[nt],It=A[X];if(gt<0==It<0)continue;const Ot=gt/(gt-It);Dt+=(nt&1)+Ot*((X&1)-(nt&1)),At+=(nt>>1&1)+Ot*((X>>1&1)-(nt>>1&1)),J+=(nt>>2)+Ot*((X>>2)-(nt>>2)),st++}U[g*R+w*e+L]=it(Et[0]+(L+.5+Dt/st)*ut,Et[1]+(w+.5+At/st)*ut,Et[2]+(g+.5+J/st)*ut)}}}for(let g=0,Y=M*R;g<R;g++){const w=U[g];w>=0&&(U[Y+g]=it(D[w*3],D[w*3+1],D[w*3+2]+32))}let m=new Uint32Array(6<<18),E=0;const K=(g,Y,w,C,T)=>{if(E+6>m.length){const L=new Uint32Array(m.length*2);L.set(m),m=L}T?(m[E++]=g,m[E++]=Y,m[E++]=w,m[E++]=g,m[E++]=w,m[E++]=C):(m[E++]=g,m[E++]=w,m[E++]=Y,m[E++]=g,m[E++]=C,m[E++]=w)},B=new Uint32Array(M+2);for(let g=0;g<=M;g++){B[g]=E;const Y=g%M*R,w=g*R,C=w-R;for(let T=0;T<x-1;T++)for(let L=0;L<l-1;L++){const V=Y+T*e+L,k=T*e+L,tt=F[V];g>0&&T>0&&tt!==F[V+1]&&K(U[C+k-e],U[C+k],U[w+k],U[w+k-e],tt),g>0&&L>0&&tt!==F[V+e]&&K(U[C+k-1],U[w+k-1],U[w+k],U[C+k],tt),g<M&&L>0&&T>0&&tt!==F[(g+1)%M*R+T*e+L]&&K(U[w+k-e-1],U[w+k-e],U[w+k],U[w+k-1],tt)}}return B[M+1]=E,{positions:D.subarray(0,N*3),indices:m.subarray(0,E),slices:B}}const Le=`// The hive's light, worked out once: for every cell of a coarser volume, what reaches it from every sac and
// window, the flesh in the way casting soft shadows (the skins are not in the way: they are what glows).
// Kept as how much (x) and from where (yzw: the sum of the light's directions, weighted), which is enough to
// shade a surface facing any way and to say where a highlight sits. Four volumes, one for each quarter of the
// pulse's phase: a light belongs to the two nearest its own phase, so the picture at any moment is a mix of the
// four with four weights, and a wave of light can run down the tunnel for nothing.
struct LU {
  boxMin: vec3f, period: f32,
  boxSize: vec3f, nEmit: u32,
  dims: vec3u, zBase: u32,
  winLight: f32, podLight: f32, keep: f32, feed: f32,
}
struct Emit { pos: vec3f, rs: f32, power: f32, phase: f32, kind: f32, pad: f32 }
@group(0) @binding(0) var<uniform> L: LU;
@group(0) @binding(1) var vol: texture_3d<f32>;
@group(0) @binding(2) var samp: sampler;

fn sd(p: vec3f) -> f32 {
  return textureSampleLevel(vol, samp, (p - L.boxMin) / L.boxSize, 0.0).x;
}

#ifdef GATHER
@group(0) @binding(3) var<storage, read> emit: array<Emit>;
@group(0) @binding(4) var out0: texture_storage_3d<rgba16float, write>;
@group(0) @binding(5) var out1: texture_storage_3d<rgba16float, write>;
@group(0) @binding(6) var out2: texture_storage_3d<rgba16float, write>;
@group(0) @binding(7) var out3: texture_storage_3d<rgba16float, write>;

@compute @workgroup_size(4, 4, 4)
fn gather(@builtin(global_invocation_id) gid: vec3u) {
  let id = vec3u(gid.xy, gid.z + L.zBase);
  if (any(id >= L.dims)) { return; }
  var x = L.boxMin + (vec3f(id) + 0.5) / vec3f(L.dims) * L.boxSize;
  // a cell in the flesh is read by the surface next to it: give it the light of the nearest place in the air
  let d = sd(x);
  if (d < 0.1) {
    let e = vec2f(0.07, 0.0);
    let g = vec3f(sd(x + e.xyy) - sd(x - e.xyy), sd(x + e.yxy) - sd(x - e.yxy), sd(x + e.yyx) - sd(x - e.yyx));
    x += normalize(g + vec3f(1e-6)) * min(0.1 - d, 0.5);
  }
  var acc: array<vec4f, 4>;
  for (var i = 0u; i < L.nEmit; i++) {
    let em = emit[i];
    let power = em.power * select(L.winLight, L.podLight, em.kind > 0.5);
    for (var im = -1; im <= 1; im++) {
      let v = em.pos + vec3f(0.0, 0.0, f32(im) * L.period) - x;
      let r2 = dot(v, v);
      let irr = power / (r2 + em.rs * em.rs);
      if (irr < 0.004) { continue; }
      let r = sqrt(r2);
      let l = v / max(r, 1e-4);
      let hard = clamp(r / em.rs, 2.0, 20.0);
      var vis = 1.0;
      var t = 0.09;
      for (var k = 0; k < 40; k++) {
        if (t >= r) { break; }
        let h = sd(x + l * t);
        vis = min(vis, hard * h / t);
        if (h < 0.004) { vis = 0.0; break; }
        t += clamp(h, 0.05, 0.6);
      }
      vis = clamp(vis, 0.0, 1.0);
      vis = vis * vis * (3.0 - 2.0 * vis);
      let c = vec4f(1.0, l) * irr * vis;
      let ph = em.phase * 4.0;
      let g0 = u32(floor(ph)) % 4u;
      let f = fract(ph);
      acc[g0] += c * (1.0 - f);
      acc[(g0 + 1u) % 4u] += c * f;
    }
  }
  textureStore(out0, id, acc[0]);
  textureStore(out1, id, acc[1]);
  textureStore(out2, id, acc[2]);
  textureStore(out3, id, acc[3]);
}
#endif

#ifdef SIGHT
// Which lights each cell can see, kept as a bit for each light (128 of them): the gather above finds this out
// for every light and throws it away. The picture's wet highlights want it: for each one, "is anything between
// here and that sac". With this they read eight cells and blend, instead of marching to the light and back for
// every pixel (march.wgsl, fn wet). Only lights near enough to show as a highlight are tried.
// (GLINT_FAR is written in front of this by index.ts)
@group(0) @binding(3) var<storage, read> emit: array<Emit>;
@group(0) @binding(4) var outSight: texture_storage_3d<rgba32uint, write>;

@compute @workgroup_size(4, 4, 4)
fn sight(@builtin(global_invocation_id) gid: vec3u) {
  let id = vec3u(gid.xy, gid.z + L.zBase);
  if (any(id >= L.dims)) { return; }
  var x = L.boxMin + (vec3f(id) + 0.5) / vec3f(L.dims) * L.boxSize;
  // (as in the gather: a cell in the flesh answers for the nearest place in the air)
  let d = sd(x);
  if (d < 0.1) {
    let e = vec2f(0.07, 0.0);
    let g = vec3f(sd(x + e.xyy) - sd(x - e.xyy), sd(x + e.yxy) - sd(x - e.yxy), sd(x + e.yyx) - sd(x - e.yyx));
    x += normalize(g + vec3f(1e-6)) * min(0.1 - d, 0.5);
  }
  var bits = vec4u(0u);
  for (var i = 0u; i < min(L.nEmit, 128u); i++) {
    let em = emit[i];
    var v = em.pos - x;
    v.z -= L.period * round(v.z / L.period);
    let r = length(v);
    if (r > GLINT_FAR + 0.3) { continue; }
    let l = v / max(r, 1e-4);
    let hard = clamp(r / em.rs, 2.0, 16.0);
    var vis = 1.0;
    var t = 0.06;
    for (var k = 0; k < 48; k++) {
      if (t >= r - em.rs) { break; }
      let h = sd(x + l * t);
      vis = min(vis, hard * h / t);
      if (h < 0.004) { vis = 0.0; break; }
      t += clamp(h, 0.04, 0.6);
    }
    if (vis > 0.3) { bits[i >> 5u] |= 1u << (i & 31u); }
  }
  textureStore(outSight, id, bits);
}
#endif

#ifdef SMALL
// The distances again, a quarter the size each way: for looks a long way off a surface (how shut in it is,
// march.wgsl), which have no use for centimetres
@group(0) @binding(4) var outSmall: texture_storage_3d<rgba16float, write>;

@compute @workgroup_size(4, 4, 4)
fn small(@builtin(global_invocation_id) gid: vec3u) {
  let dims = textureDimensions(outSmall);
  if (any(gid >= dims)) { return; }
  textureStore(outSmall, gid, vec4f(textureSampleLevel(vol, samp, (vec3f(gid) + 0.5) / vec3f(dims), 0.0).x, 0.0, 0.0, 0.0));
}
#endif

#ifdef WIDE
// For a pixel's first look (march.wgsl, fn wet): the lights seen from a cell or from any of the seven after it,
// which are the eight a place between them reads. One look at this says which lights there are to try at all;
// most pixels then have no highlight, and never read the eight. And the lights that all eight see: a highlight
// from one of those is wholly seen, with nothing to blend, so the eight are read only on the edge of a shadow.
@group(0) @binding(3) var seenBy: texture_3d<u32>;
@group(0) @binding(4) var outWide: texture_storage_3d<rgba32uint, write>;
@group(0) @binding(5) var outAll: texture_storage_3d<rgba32uint, write>;

@compute @workgroup_size(4, 4, 4)
fn wide(@builtin(global_invocation_id) gid: vec3u) {
  if (any(gid >= L.dims)) { return; }
  let dims = vec3i(L.dims);
  var bits = vec4u(0u);
  var all = vec4u(0xffffffffu);
  for (var k = 0; k < 8; k++) {
    let id = vec3i(gid) + vec3i(k & 1, (k >> 1) & 1, k >> 2);
    let m = textureLoad(seenBy, vec3i(min(id.x, dims.x - 1), min(id.y, dims.y - 1), id.z % dims.z), 0);
    bits |= m;
    all &= m;
  }
  textureStore(outWide, gid, bits);
  textureStore(outAll, gid, all);
}
#endif

#ifdef SPREAD
// light that has already hit something and gone on: let what arrived seep through the air from cell to cell,
// a little lost at every step, none of it through flesh. One number for each of the four volumes.
@group(0) @binding(3) var in0: texture_3d<f32>;
@group(0) @binding(4) var in1: texture_3d<f32>;
@group(0) @binding(5) var in2: texture_3d<f32>;
@group(0) @binding(6) var in3: texture_3d<f32>;
@group(0) @binding(7) var prev: texture_3d<f32>;
@group(0) @binding(8) var next: texture_storage_3d<rgba16float, write>;

fn open(id: vec3i) -> f32 {
  let x = L.boxMin + (vec3f(id) + 0.5) / vec3f(L.dims) * L.boxSize;
  return step(-0.04, sd(x));
}
@compute @workgroup_size(4, 4, 4)
fn spread(@builtin(global_invocation_id) gid: vec3u) {
  if (any(gid >= L.dims)) { return; }
  let id = vec3i(gid);
  let n = vec3i(L.dims);
  if (open(id) < 0.5) { textureStore(next, id, vec4f(0.0)); return; }
  let here = textureLoad(prev, id, 0);
  var sum = vec4f(0.0);
  let steps = array<vec3i, 6>(vec3i(1, 0, 0), vec3i(-1, 0, 0), vec3i(0, 1, 0), vec3i(0, -1, 0), vec3i(0, 0, 1), vec3i(0, 0, -1));
  for (var k = 0; k < 6; k++) {
    var j = id + steps[k];
    j.z = (j.z + n.z) % n.z;
    if (j.x < 0 || j.y < 0 || j.x >= n.x || j.y >= n.y || open(j) < 0.5) {
      sum += here * 0.6; // off a wall: some of it comes back
    } else {
      sum += textureLoad(prev, j, 0);
    }
  }
  let direct = vec4f(textureLoad(in0, id, 0).x, textureLoad(in1, id, 0).x, textureLoad(in2, id, 0).x, textureLoad(in3, id, 0).x);
  textureStore(next, id, sum / 6.0 * L.keep + direct * L.feed);
}
#endif

#ifdef MIX
// every frame: the four volumes and what seeped, weighted by where the pulse is, into the one the picture reads
struct MU { w: vec4f, bounce: f32, ambient: f32, p0: f32, p1: f32 }
@group(1) @binding(0) var<uniform> M: MU;
@group(0) @binding(3) var in0: texture_3d<f32>;
@group(0) @binding(4) var in1: texture_3d<f32>;
@group(0) @binding(5) var in2: texture_3d<f32>;
@group(0) @binding(6) var in3: texture_3d<f32>;
@group(0) @binding(7) var seep: texture_3d<f32>;
@group(0) @binding(8) var next: texture_storage_3d<rgba16float, write>;

@compute @workgroup_size(4, 4, 4)
fn blend(@builtin(global_invocation_id) gid: vec3u) {
  if (any(gid >= L.dims)) { return; }
  let id = vec3i(gid);
  var o = textureLoad(in0, id, 0) * M.w.x + textureLoad(in1, id, 0) * M.w.y + textureLoad(in2, id, 0) * M.w.z + textureLoad(in3, id, 0) * M.w.w;
  o.x += dot(textureLoad(seep, id, 0), M.w) * M.bounce + M.ambient;
  textureStore(next, id, o);
}
#endif
`,ze=`// Drips: a bead swells under a sac or on the roof, lets go, falls, and where it meets the water rings go out.
// Two small pictures, neither of them the march's business:
//   rings  every ring that is out now, drawn from above into a map of the whole water (x across, z along, the
//          tunnel's length once): the water's slope there, two ways. The water's shading reads it with one look
//          (march.wgsl, fn waterN) instead of going through the drips for every pixel.
//   drops  the bead and the falling drop, a streak added to the picture after the march with the motes: lit by
//          the light of where it is, hidden by the hull's own picture of how far the nearest thing may be.
// Each place drips a whole number of times a loop, so the loop is as exact as it was.
// (struct Look and its U, the C_ colours and LOOP_S, the loop's seconds, are written in front of this by index.ts)
struct Frame {
  ro: vec3f, time: f32,
  fw: vec3f, tanFov: f32,
  rt: vec3f, aspect: f32,
  up: vec3f, frame: f32,
  res: vec2f, period: f32, beat: f32,
  boxMin: vec3f, pix: f32,
  boxSize: vec3f, tmax: f32,
  nEmit: f32, e0: f32, e1: f32, e2: f32,
  gridN: vec4f,
}
struct Drip { p: vec4f, e: vec4f } // where it lets go (x, how high, z) and when in the loop; how many a loop, how big, 0, 0
@group(0) @binding(0) var<uniform> F: Frame;
@group(0) @binding(3) var lvt: texture_3d<f32>;
@group(0) @binding(4) var<storage, read> drips: array<Drip>;
@group(0) @binding(5) var sVol: sampler;
@group(0) @binding(11) var hull: texture_2d<f32>;

const TAU = 6.2831853;
const SPEED = 0.3; // how fast a ring goes out, m/s
const WAVE = 0.075; // from crest to crest, m

// where in its turn a drip is: x seconds since it let go, y the seconds of a turn, z the seconds it falls
fn clock(d: Drip) -> vec3f {
  let turn = LOOP_S / d.e.x;
  return vec3f(fract(d.e.x * F.time + d.p.w) * turn, turn, sqrt(2.0 * d.p.y / U.dripG));
}

struct RingOut {
  @builtin(position) pos: vec4f,
  @location(0) at: vec2f, // metres from where it fell
  @location(1) age: f32,
  @location(2) life: f32,
}
@vertex
fn vsRing(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> RingOut {
  var out: RingOut;
  out.pos = vec4f(2.0, 2.0, 2.0, 1.0);
  let d = drips[ii / 3u];
  let c = clock(d);
  let age = c.x - c.z;
  let life = min(4.0, c.y - c.z - 0.1);
  if (age <= 0.0 || age >= life) { return out; }
  let corner = vec2f(f32(vi & 1u), f32((vi >> 1u) & 1u)) * 2.0 - 1.0;
  let reach = SPEED * age + 2.5 * (0.05 + 0.07 * age);
  out.at = corner * reach;
  out.age = age;
  out.life = life;
  // (three times, a tunnel's length apart: a ring near the seam is on both sides of it)
  let z = d.p.z + (f32(ii % 3u) - 1.0) * F.period + out.at.y;
  let x = d.p.x + out.at.x;
  out.pos = vec4f((x - F.boxMin.x) / F.boxSize.x * 2.0 - 1.0, 1.0 - z / F.period * 2.0, 0.0, 1.0);
  return out;
}
@fragment
fn fsRing(in: RingOut) -> @location(0) vec4f {
  let r = length(in.at);
  let width = 0.05 + 0.07 * in.age;
  let x = r - SPEED * in.age;
  let swell = smoothstep(0.0, 0.1, in.age) * (1.0 - smoothstep(0.55 * in.life, in.life, in.age)) / (1.0 + 2.5 * r);
  let slope = -sin(TAU * x / WAVE) * exp(-x * x / (width * width)) * swell;
  return vec4f(in.at / max(r, 1e-4) * slope, 0.0, 0.0);
}

struct DropOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
  @location(1) col: vec3f,
  @location(2) far: f32,
  @location(3) cap: f32, // (how long it is, in widths: the ends are round)
}
@vertex
fn vsDrop(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> DropOut {
  var out: DropOut;
  out.pos = vec4f(2.0, 2.0, 2.0, 1.0);
  let d = drips[ii];
  let c = clock(d);
  let grow = min(1.6, 0.35 * c.y);
  var size = U.dripSize * d.e.y;
  var y = d.p.y;
  var long = size;
  if (c.x < c.z) {
    // falling: as long as it goes in the time the eye's shutter is open
    y -= 0.5 * U.dripG * c.x * c.x;
    long = size + U.dripG * c.x / 50.0;
  } else if (c.x > c.y - grow) {
    // swelling where it hangs, a little longer than wide as it fills
    let a = (c.x - (c.y - grow)) / grow;
    size *= sqrt(a);
    long = size * (1.0 + 0.8 * a);
    y -= 0.5 * long;
  } else { return out; }
  var p = vec3f(d.p.x, y - 0.5 * long, d.p.z);
  let back = F.ro.z - 1.0;
  let along = fract((p.z - back) / F.period);
  p.z = back + along * F.period;
  let rel = p - F.ro;
  let zc = dot(rel, F.fw);
  if (zc < 0.15) { return out; }
  let mid = vec2f(dot(rel, F.rt) / (zc * F.tanFov * F.aspect), dot(rel, F.up) / (zc * F.tanFov));
  if (abs(mid.x) > 1.1 || abs(mid.y) > 1.3) { return out; }
  // a streak along the way it falls as the picture has it, never thinner than a pixel and dimmer for that instead
  let px = vec2f(0.5 * F.res.x, 0.5 * F.res.y);
  var way = vec2f(dot(vec3f(0.0, 1.0, 0.0), F.rt) / (F.tanFov * F.aspect), dot(vec3f(0.0, 1.0, 0.0), F.up) / F.tanFov) * px;
  way = way / max(length(way), 1e-4);
  let wide = 0.5 * size / (zc * F.pix);
  let R = max(wide, 1.1);
  let half = 0.5 * long / (zc * F.pix) + R;
  let corner = vec2f(f32(vi & 1u), f32((vi >> 1u) & 1u)) * 2.0 - 1.0;
  let off = way * (corner.y * half) + vec2f(way.y, -way.x) * (corner.x * R);
  let L = textureSampleLevel(lvt, sVol, (p - F.boxMin) / F.boxSize, 0.0);
  let far = length(rel);
  let air = exp(-U.fog * far * mix(vec3f(1.0), vec3f(0.55, 1.1, 1.7), U.fogRed));
  // (water: what it shows is the lights themselves, bent through it. So the lights' own colour, by the light that
  // comes from somewhere and a little of the rest; the red of the walls on it came out pink)
  let fade = smoothstep(0.15, 0.4, zc) * (1.0 - smoothstep(0.75, 0.97, along));
  out.col = U.dripGain * (length(L.yzw) + 0.25 * L.x) * C_light() * air * (fade * wide / R);
  out.uv = vec2f(corner.x, corner.y * half / R);
  out.cap = half / R;
  out.far = far;
  out.pos = vec4f(mid + off / px, 0.0, 1.0);
  return out;
}
@fragment
fn fsDrop(in: DropOut) -> @location(0) vec4f {
  let end = max(abs(in.uv.y) - (in.cap - 1.0), 0.0);
  let k = max(1.0 - in.uv.x * in.uv.x - end * end, 0.0);
  let h = textureLoad(hull, vec2i(in.pos.xy), 0).r;
  var seen = 1.0;
  if (h > 0.0) { seen = clamp((h + 0.08 - in.far) / 0.08, 0.0, 1.0); }
  return vec4f(in.col * (k * k * seen), 0.0);
}
`,ke=`// After the march: a glow round what is bright (the picture halved five times and added back), a film curve,
// darker corners, grain.
struct PU {
  res: vec2f, texel: vec2f, // of what is drawn into; of what is read
  thr: f32, bloom: f32, exposure: f32, grain: f32,
  vignette: f32, time: f32, first: f32, p0: f32,
}
@group(0) @binding(0) var<uniform> P: PU;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var smp: sampler;

@vertex
fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(vec2f(f32((i << 1u) & 2u), f32(i & 2u)) * 2.0 - 1.0, 0.0, 1.0);
}

@fragment
fn down(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / P.res;
  let o = P.texel;
  var c = textureSampleLevel(src, smp, uv + vec2f(-o.x, -o.y), 0.0).rgb + textureSampleLevel(src, smp, uv + vec2f(o.x, -o.y), 0.0).rgb
        + textureSampleLevel(src, smp, uv + vec2f(-o.x, o.y), 0.0).rgb + textureSampleLevel(src, smp, uv + vec2f(o.x, o.y), 0.0).rgb;
  c *= 0.25;
  if (P.first > 0.5) {
    c = min(c, vec3f(40.0));
    let l = max(c.r, max(c.g, c.b));
    c *= smoothstep(P.thr * 0.5, P.thr * 1.5, l);
  }
  return vec4f(c, 1.0);
}

@fragment
fn up(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / P.res;
  let o = P.texel;
  var c = textureSampleLevel(src, smp, uv, 0.0).rgb * 4.0;
  c += (textureSampleLevel(src, smp, uv + vec2f(o.x, 0.0), 0.0).rgb + textureSampleLevel(src, smp, uv - vec2f(o.x, 0.0), 0.0).rgb
      + textureSampleLevel(src, smp, uv + vec2f(0.0, o.y), 0.0).rgb + textureSampleLevel(src, smp, uv - vec2f(0.0, o.y), 0.0).rgb) * 2.0;
  c += textureSampleLevel(src, smp, uv + o, 0.0).rgb + textureSampleLevel(src, smp, uv - o, 0.0).rgb
     + textureSampleLevel(src, smp, uv + vec2f(o.x, -o.y), 0.0).rgb + textureSampleLevel(src, smp, uv + vec2f(-o.x, o.y), 0.0).rgb;
  return vec4f(c / 16.0, 1.0);
}

#ifdef FINAL
@group(0) @binding(3) var glowTex: texture_2d<f32>;

fn film(x: vec3f) -> vec3f {
  return clamp(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), vec3f(0.0), vec3f(1.0));
}
@fragment
fn last(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / P.res;
  var c = textureSampleLevel(src, smp, uv, 0.0).rgb + textureSampleLevel(glowTex, smp, uv, 0.0).rgb * P.bloom;
  let q = uv - 0.5;
  c *= P.exposure * (1.0 - P.vignette * dot(q, q) * 1.6);
  c = film(c);
  c = pow(c, vec3f(1.0 / 2.2));
  let g = fract(sin(dot(pos.xy + P.time * 61.0, vec2f(12.9898, 78.233))) * 43758.5453) - 0.5;
  return vec4f(c + g * P.grain, 1.0);
}
#endif
`;export{Et as B,dt as D,ft as G,Tt as H,ue as K,we as P,fe as R,ne as S,ut as V,ee as a,be as b,de as c,ze as d,ge as e,xe as f,Pt as g,ye as h,Le as l,ke as p,Me as s};
