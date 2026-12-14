import{s as Cn,g as Ln,S as Dn,C as Wn,a as $n}from"./trace-DcUx426Y.js";const Pn={P:8,seed:7,rough:1.2,stairs:.55,pleats:.3,fans:.3,cubes:.15,arches:.22,flights:0,long:4,passages:.1,pairs:.8,path:1},ze=8,Le={stair:1,fan:2,cube:3},Ct=2,mn=n=>()=>{n=n+1831565813|0;let o=Math.imul(n^n>>>15,1|n);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},Nn={xyz:0,xzy:1,yxz:2,yzx:3,zxy:4,zyx:5},Ne=(n,o)=>n|Nn[o]<<3,Fn=["xyz","zyx","yzx","yzx","yxz","yxz"];function yn(n={}){const o={...Pn,...n},t=o.P,d=mn(o.seed),u=mn(o.seed^1540483477),y=(c,e)=>(e%t+t)%t*t+(c%t+t)%t,r=new Int32Array(t*t);for(let c=Math.round(o.rough*t*t*4);c>0;c--){const e=Math.floor(d()*t),s=Math.floor(d()*t),a=r[y(e,s)];d()<.5?a<=r[y(e-1,s)]&&a<=r[y(e,s-1)]&&a<2&&r[y(e,s)]++:r[y(e+1,s)]<=a&&r[y(e,s+1)]<=a&&a>-2&&r[y(e,s)]--}const M=()=>{const c=Array.from({length:4},()=>[Math.round(d()*4-2),Math.round(d()*4-2),d()*Math.PI*2]);return(e,s)=>c.reduce((a,[h,l,g])=>a+Math.cos((h*e+l*s)/t*Math.PI*2+g),0)/4},L=M(),A=M(),v=new Int8Array(t*t),I=[];for(let c=0;o.path>0&&c<400&&!I.length;c++){const e=Array(t).fill("x"),s=u()<.75?2:1;let a=!0;const h=new Set;for(let b=0;b<s&&a;b++){const q=1+Math.floor(u()*(t-3)),Z=q+2+Math.floor(u()*3);if(Z>t-1||[...h].some(ve=>ve>=q-1&&ve<=Z+1)){a=!1;break}for(let ve=q;ve<=Z;ve++)h.add(ve);const $=u()<.5?"+z":"-z",Te=$==="+z"?"-z":"+z",we=e.map((ve,_e)=>ve==="x"?_e:-1).filter(ve=>ve>=0);e.splice(we[Z],0,Te),e.splice(we[q],0,$)}if(!a)continue;const l=e.map(b=>b==="-z"?u()<.85?-1:0:u()<.42?1:0);let g=l.reduce((b,q)=>b+q,0);for(let b=0;g!==0&&b<50;b++){const q=Math.floor(u()*e.length);g>0&&l[q]===1?(l[q]=0,g--):g<0&&l[q]===-1?(l[q]=0,g++):g<0&&e[q]!=="-z"&&l[q]===0&&(l[q]=1,g++)}if(g!==0)continue;const f=Math.floor(u()*t),w=Math.floor(u()*t),m=[{i:f,k:w}];for(const b of e){const q=m[m.length-1];m.push({i:q.i+(b==="x"?1:0),k:q.k+(b==="+z"?1:b==="-z"?-1:0)})}m.pop();const p=new Int8Array(m.length).fill(1);for(let b=0;b<e.length&&a;b++){const q=(b+1)%m.length;l[b]===0&&(e[b]==="-z"?(p[b]!==1&&(a=!1),p[b]=5):(p[q]!==1&&(a=!1),p[q]=e[b]==="x"?2:4))}for(let b=0;b<m.length&&a;b++)p[b]===5&&l[(b-1+m.length)%m.length]!==1&&e[(b-1+m.length)%m.length]!=="+z"&&(a=!1);if(!a||p[0]!==1)continue;const x=Int32Array.from(r),k=new Set;let R=r[y(f,w)];if(m.forEach((b,q)=>{x[y(b.i,b.k)]=R,k.add(y(b.i,b.k)),R+=l[q]}),k.size===m.length){for(let b=0;b<60&&a;b++){let q=!1;for(let Z=0;Z<t*t&&a;Z++){const[$,Te]=[Z%t,Math.floor(Z/t)];for(const we of[y($+1,Te),y($,Te+1)])x[we]<=x[Z]+1||(k.has(we)?k.has(Z)?a=!1:x[Z]=x[we]-1:x[we]=x[Z]+1,q=!0)}if(!q)break}!a||x.some(b=>Math.abs(b)>4)||(r.set(x),m.forEach((b,q)=>{let Z=p[q];const $=y(b.i,b.k),Te=q>0?v[y(m[q-1].i,m[q-1].k)]:0;Z===2&&e[q]==="x"&&Te!==3&&r[y(b.i,b.k-1)]>=r[$]&&!k.has(y(b.i,b.k-1))&&u()<.45&&(Z=3),v[$]=Z,I.push({i:b.i,k:b.k,s:r[$]})}))}}const H=c=>v[c]!==0,O=new Int8Array(t*t),ce=(c,e,s)=>s<=r[y(c-1,e)]+1&&s<=r[y(c,e-1)]+1&&r[y(c+1,e)]<=s+1&&r[y(c,e+1)]<=s+1,D=[],ee=Math.min(3,o.long);for(let c=Math.round(o.flights*t*t);c>0;c--){const e=Math.floor(u()*t),s=Math.floor(u()*t),a=u()<.5,h=ee+Math.floor(u()*(o.long-ee+1)),l=u()<.2?2:1,g=(k,R)=>a?y(e+k,s+R):y(e+R,s+k),f=[],w=(k,R,b)=>{const q=g(k,R);if(O[q]||H(q))return!1;const[Z,$]=[q%t,Math.floor(q/t)];return f.push([q,r[q]]),r[q]=b,ce(Z,$,b)},m=k=>O[k]===1||O[k]===2,p=r[g(-1,0)];let x=0;for(;x<h&&x<t-2;){let k=!m(g(x,-1))&&!m(g(x,l));const R=f.length;for(let b=0;b<l&&k;b++)k=(b===0||x>0||r[g(-1,b)]>=p+b)&&w(x,b,p+b);if(!k){for(;f.length>R;)r[f[f.length-1][0]]=f.pop()[1];break}x++}if(x<ee){for(;f.length;)r[f[f.length-1][0]]=f.pop()[1];continue}for(let k=0;k<x;k++)for(let R=0;R<l;R++)O[g(k,R)]=a?1:2;for(let k=0;k<l;k++)O[g(-1,k)]||(O[g(-1,k)]=3);D.push(x)}const N=new Uint8Array(t*t),se=new Uint8Array(t*t),Y=Array.from({length:t*t},(c,e)=>e);for(let c=Y.length-1;c>0;c--){const e=Math.floor(u()*(c+1));[Y[c],Y[e]]=[Y[e],Y[c]]}for(const c of Y){const[e,s]=[c%t,Math.floor(c/t)],[a,h]=[y(e+1,s),y(e,s+1)],l=r[c]-r[a]+1;if(l<1||l!==r[c]-r[h]+1||O[a]===1||O[a]===2||O[h]===1||O[h]===2||H(c)||H(a)||H(h)||u()>=o.passages)continue;let g=!1;for(let f=-Ct;f<=Ct;f++)for(let w=-Ct;w<=Ct;w++)N[y(e+w,s+f)]&&(g=!0);g||(N[c]=l,se[a]=se[h]=1)}const V=new Uint32Array(t*t*ze),X=new Uint8Array(t*t),W=(c,e,s,a)=>{V[c*ze+1]=e|s<<4|a<<12,X[c]=a};for(let c=0;c<t;c++)for(let e=0;e<t;e++){const s=y(e,c);V[s*ze]=r[s]+64;const a=r[y(e-1,c)]-r[s]+1,h=r[y(e,c-1)]-r[s]+1,l=d();if(v[s]){const w=v[s];w===2&&W(s,Le.stair,Ne(0,"xyz"),1),w===3&&W(s,Le.fan,Ne(0,"xyz"),1),(w===4||w===5)&&W(s,Le.stair,Ne(0,"zyx"),1);continue}if(O[s]===1||O[s]===2){(O[s]===1?a>0:h>0)&&W(s,Le.stair,Ne(0,O[s]===1?"xyz":"zyx"),1);continue}if(a>0&&h>0&&(l<o.fans?W(s,Le.fan,Ne(0,Fn[Math.floor(d()*6)]),1):l<o.fans+o.pleats?W(s,Le.stair,Ne(0,d()<.5?"xzy":"zxy"),Math.min(a,h,3)):l<o.fans+o.pleats+o.cubes&&W(s,Le.cube,0,1)),X[s])continue;const g=a>0&&L(e,c)>.35-o.stairs,f=h>0&&A(e,c)>.35-o.stairs;g&&(!f||L(e,c)>A(e,c))?W(s,Le.stair,Ne(0,"xyz"),1):f&&W(s,Le.stair,Ne(0,"zyx"),1)}const J=2147481600,ae=2147483648,re=c=>Math.round(Math.min(1,Math.max(0,c))*31),ye=(c,e,s,a,h,l)=>(1|c<<1|e<<7|re(s)<<11|re(a)<<16|re(a+h)<<21|re(l)<<26)>>>0,le=(c,e,s)=>{const a=.13+d()*.08,h=.42+d()*.3,l=s?0:(1-h)*(.35+d()*.3);return ye(c,e,a,l,h,.3+d()*.45)},te=[{word:3,upright:Ne(1,"zyx"),flat:Ne(1,"yzx"),turn:4},{word:4,upright:Ne(4,"xyz"),flat:Ne(4,"yxz"),turn:1}];for(let c=0;c<t;c++)for(let e=0;e<t;e++){const s=y(e,c),a=!X[s]&&d()<o.arches&&!v[s];a&&(V[s*ze+2]=le(Ne(2|(d()<.5?1:0)|(d()<.5?4:0),d()<.5?"xzy":"zxy"),0,!1));const h=[y(e+1,c),y(e,c+1)],l=h.map(p=>r[s]-r[p]+1),g=[0,0];te.forEach((p,x)=>{const k=l[x]-X[h[x]];if(k<1||d()>=o.arches)return;const R=1+Math.floor(d()*k);if(R===1&&a)return;const b=R===l[x],q=d()<.6;V[s*ze+p.word]=le((q?p.upright:p.flat)|(!b&&d()<.5?q?2:p.turn:0),R,b&&q&&d()<.75),g[x]=R});let f=g[0]&&g[0]===g[1]?g[0]:0,w=V[s*ze+3]&J;if(!f&&!g[0]!=!g[1]){const p=g[0]?0:1;l[1-p]-X[h[1-p]]>=g[p]&&!(g[p]===1&&a)&&u()<o.pairs&&(f=g[p],w=V[s*ze+te[p].word]&J)}const m=Math.min(l[0]-X[h[0]],l[1]-X[h[1]]);if(!f&&!g[0]&&!g[1]&&m>=1&&u()<o.pairs*.2){const p=1+Math.floor(u()*m);if(!(p===1&&a)){const x=.42+u()*.3,k=p===l[0]&&p===l[1]&&u()<.6;f=p,w=re(.13+u()*.08)<<11|re(k?0:(1-x)*(.35+u()*.3))<<16,w|=re((w>>16&31)/31+x)<<21|re(.4)<<26}}f&&te.forEach(p=>V[s*ze+p.word]=(1|p.upright<<1|f<<7|w|ae)>>>0)}for(let c=0;c<t*t;c++){if(se[c]&&(V[c*ze+1]=0),!N[c])continue;const[e,s]=[.15+u()*.09,.5+u()*.3];te.forEach(a=>V[c*ze+a.word]=(ye(a.upright,N[c],e,0,s,0)|ae)>>>0),N[c]===1&&(V[c*ze+2]=0)}const P={stair:0,pleat:0,fan:0,cube:0,arch:0,door:0,passage:0,flights:D.sort().join(" ")};for(let c=0;c<t*t;c++){const e=V[c*ze+1],s=e>>7&7;(e&15)===Le.stair&&(s===1||s===4?P.pleat++:P.stair++),(e&15)===Le.fan&&P.fan++,(e&15)===Le.cube&&P.cube++;for(const a of[2,3,4]){const h=V[c*ze+a];h&1&&(P.arch++,a>2&&!(h>>16&31)&&P.door++)}V[c*ze+3]>>>31&&P.passage++}let E=9,B=-9;for(const c of r)E=Math.min(E,c),B=Math.max(B,c);return{P:t,data:V,g:r,low:E,high:B,count:P,path:I,onPath:v}}const wn=["xyz","xzy","yxz","yzx","zxy","zyx"],tn={x:0,y:1,z:2},tt=(n,o=1)=>[n===0?o:0,n===1?o:0,n===2?o:0],Ae=(n,o,t=1)=>[n[0]+o[0]*t,n[1]+o[1]*t,n[2]+o[2]*t],Ce=(n,o)=>[n[0]-o[0],n[1]-o[1],n[2]-o[2]],nt=(n,o)=>[n[0]*o,n[1]*o,n[2]*o],Mt=(n,o)=>n[0]*o[0]+n[1]*o[1]+n[2]*o[2],vt=n=>Math.hypot(n[0],n[1],n[2]),bt=n=>nt(n,1/(vt(n)||1)),Qn=(n,o)=>[n[1]*o[2]-n[2]*o[1],n[2]*o[0]-n[0]*o[2],n[0]*o[1]-n[1]*o[0]],Yn=n=>()=>{n=n+1831565813|0;let o=Math.imul(n^n>>>15,1|n);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296};function Xn(n,o){const{P:t,data:d,g:u}=n,y=Yn(o.seed^1374496523),r=e=>(e%t+t)%t,M=(e,s)=>r(s)*t+r(e),L=e=>e.s<u[M(e.i,e.k)],A=(e,s,a)=>({i:e.i+(s===0?a:0),k:e.k+(s===2?a:0),s:e.s+a}),v=e=>{const s=M(e.i,e.k),a=d[s*ze+1],h=a&15;if(!h||e.s<u[s]||e.s>=u[s]+Math.max(1,a>>12&15))return null;const l=wn[a>>7&7];return{kind:h,u:tn[l[0]],v:tn[l[1]],w:tn[l[2]]}},I=(e,s)=>{const a=A(e,s,-1),h=M(a.i,a.k),l=d[h*ze+(s===1?2:s===0?3:4)];return(l&1)===1&&(s===1?1:l>>7&15)===u[h]-a.s},H=(e,s)=>{if(L(e)||!L(A(e,s,-1)))return!1;const a=v(e);if(!a)return I(e,s)?"hole":null;if(v(A(e,s,1)))return!1;if(a.kind===Le.stair&&(a.u===s||a.v===s)){const h=a.u===s?a.v:a.u;return{fan:!1,B:h,W:3-s-h}}return a.kind===Le.fan&&a.v===s?{fan:!0,B:a.u,W:a.w}:!1},O=e=>`${r(e.i)},${r(e.k)},${e.s}`,ce=e=>`1:${O(e)}:floor`,D=(e,s=0,a=0)=>{const h=r(e.i)+s*t,l=r(e.k)+a*t;return[h,e.s-h-l,l]},ee=(e,s)=>[e*t,-(e+s)*t,s*t],N=(e,s,a)=>{const h=(m,p,x)=>Ae(Ae(Ae(s,tt(e.B,m)),tt(e.W,p)),tt(a,x));if(!e.fan)return Array.from({length:o.steps},(m,p)=>h((o.steps-.5-p)/o.steps,.5,(p+1)/o.steps));const l=.5*Math.PI/o.turns,g=.62,f=m=>g*Math.min(Math.sin((m+.5)*l),Math.cos((m+.5)*l))>=.11,w=Array.from({length:o.turns},(m,p)=>p).filter(f);return[h(.92,.1,1/o.turns),...w.map(m=>h(g*Math.cos((m+.5)*l),g*Math.sin((m+.5)*l),(m+1)/o.turns)),h(.1,.92,1)]},se=(e,s,a)=>{const[h,l]=[(a+1)%3,(a+2)%3];if(!e.stair)return{lo:[s[h],s[l]],hi:[s[h]+1,s[l]+1],h:s[a],stand:Ae(Ae(s,tt(h,.5)),tt(l,.5))};const g=e.stair,f=N(g,s,a),w=e.end==="low",m=g.fan?.12:1/o.steps,[p,x]=g.fan?w?[[.55,1],[0,m]]:[[0,m],[.55,1]]:w?[[1-m,1],[0,1]]:[[0,m],[0,1]],k=[0,0],R=[0,0];for(const[q,Z]of[[g.B,p],[g.W,x]]){const $=q===h?0:1;k[$]=s[q]+Z[0],R[$]=s[q]+Z[1]}const b=w?f[0]:f[f.length-1];return{lo:k,hi:R,h:b[a],stand:b}},Y=(e,s,a)=>{if(Math.abs(e.h-s.h)>.13)return null;const[h,l]=[(a+1)%3,(a+2)%3],g=1e-4;for(let f=0;f<2;f++){const w=Math.abs(e.hi[f]-s.lo[f])<g?e.hi[f]:Math.abs(e.lo[f]-s.hi[f])<g?e.lo[f]:null;if(w===null)continue;const m=1-f,p=Math.max(e.lo[m],s.lo[m]),x=Math.min(e.hi[m],s.hi[m]);if(x-p<.1)continue;const k=[0,0,0];return k[f===0?h:l]=w,k[f===0?l:h]=(p+x)/2,k[a]=Math.max(e.h,s.h),k}return null},V=[0,1,2].map(()=>new Map),X=[];for(let e=0;e<3;e++){const s=V[e],a=(h,l)=>`${e}:${O(h)}:${l}`;for(let h=0;h<t;h++)for(let l=0;l<t;l++)for(let g=u[M(l,h)]-1;g<=u[M(l,h)]+6;g++){const f={i:l,k:h,s:g},w=H(f,e);if(w===!1)continue;const m=typeof w=="object"?w:null;for(const p of w==="hole"?["hole"]:w?["low","top"]:["floor"])s.set(a(f,p),{...f,key:a(f,p),cell:O(f),end:p,stair:m,edges:[]})}for(const h of s.values()){const l=D(h),g=se(h,l,e);h.stair&&h.edges.push({to:a(h,h.end==="low"?"top":"low"),m:0,n:0,how:"stairs",mid:[0,0,0]});const[f,w]=[(e+1)%3,(e+2)%3];for(let m=-1;m<=1;m++)for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++){if(!m&&!p&&!x)continue;const k=A(A(A(h,f,m),w,p),e,x);for(const R of["floor","low","top","hole"]){const b=s.get(a(k,R));if(!b)continue;const[q,Z]=[Math.floor(k.i/t),Math.floor(k.k/t)],$=Y(g,se(b,D(b,q,Z),e),e);$&&h.edges.push({to:b.key,m:q,n:Z,how:"level",mid:Ce($,l)})}}}if(e===1)for(let h=0;h<t;h++)for(let l=0;l<t;l++){const g=M(l,h),[f,w]=[d[g*ze+3],d[g*ze+4]],m=R=>(R&1)===1&&R>>>31===1&&(R>>16&31)===0&&(R>>21&31)/31>=.55;if(!m(f)||!m(w)||(f>>7&15)!==(w>>7&15))continue;const p=u[g]-(f>>7&15),x=s.get(a({i:l+1,k:h,s:p+1},"floor")),k=s.get(a({i:l,k:h+1,s:p+1},"floor"));X.push(g),!(!x||!k)&&(x.edges.push({to:k.key,m:Math.floor((x.i-1)/t),n:Math.floor((x.k+1)/t),how:"door",mid:[-.5,0,.5]}),k.edges.push({to:x.key,m:Math.floor((k.i+1)/t),n:Math.floor((k.k-1)/t),how:"door",mid:[.5,0,-.5]}))}}const W=e=>e.edges.filter(s=>s.how==="door").length+e.edges.filter(s=>s.how==="stairs").length,J=(e,s,a,h=!1)=>{const l=new Map([[s.key,0]]),g=new Map,f=[s],w=new Set;for(;f.length;){f.sort((x,k)=>l.get(x.key)-l.get(k.key));const p=f.shift();if(!w.has(p.key)){w.add(p.key);for(const x of p.edges){if(a(p,x))continue;const k=e.get(x.to);if(k.end==="hole"&&!h||p.end==="hole"&&p.key!==s.key)continue;const R=l.get(p.key)+(x.how==="level"?1:.45)*(.5+1.5*y());R<(l.get(k.key)??1/0)&&(l.set(k.key,R),g.set(k.key,[p,x]),f.push(k))}}}return{cost:l,back:g,way:p=>{const x=[p],k=[];for(let R=p;R.key!==s.key;){const[b,q]=g.get(R.key);x.unshift(b),k.unshift(q),R=b}return{nodes:x,edges:k}}}},ae=[];for(let e=0;e<3;e++){const s=V[e],a=[...s.values()].filter(h=>h.edges.length&&h.end!=="hole");if(a.length)for(let h=0;h<60;h++){const l=a[Math.floor(y()*a.length)];if(y()<.6&&l.edges.length>=2){const g=l.edges[Math.floor(y()*l.edges.length)],f=s.get(g.to),w=J(s,f,(p,x)=>p.key===f.key&&x.to===l.key);if(!w.back.has(l.key))continue;const m=w.way(l);ae.push({a:e,nodes:[l,...m.nodes.slice(0,-1)],edges:[g,...m.edges],closed:!0})}else{const g=J(s,l,()=>!1),f=[...g.cost.keys()].map(m=>s.get(m)).filter(m=>m.key!==l.key);if(!f.length)continue;const w=g.way(f[Math.floor(y()*f.length)]);ae.push({a:e,...w,closed:!1})}}}{const e=V[1];for(let s=0;s<t;s++)for(let a=0;a<t;a++){const h=M(a,s);for(const[l,g]of[[3,0],[4,2]]){const f=d[h*ze+l],w=wn[(f>>1&63)>>3][1]==="y";if(!(f&1)||f>>>31||(f>>16&31)!==0||!w||(f>>21&31)/31<.55||X.includes(h))continue;const m={i:a,k:s,s:u[h]-(f>>7&15)},p=e.get(ce(A(m,g,1)));if(!p||p.end!=="floor")continue;const x=J(e,p,()=>!1,!0),k=[...x.cost.keys()].map(R=>e.get(R)).filter(R=>R.end==="hole");for(const R of k){const b=x.way(R);b.nodes.length>=4&&ae.push({a:1,...b,closed:!1,door:{cube:m,face:g,deep:(f>>>26&31)/31}})}}}}for(let e=0;e<3;e++){const s=V[e],a=[...s.values()].filter(h=>h.end==="hole"&&h.edges.length);for(const h of a){const l=J(s,h,()=>!1,!0),g=[...l.cost.keys()].map(f=>s.get(f)).filter(f=>f.end==="hole"&&f.key!==h.key);for(let f=0;f<3&&g.length;f++){const w=l.way(g.splice(Math.floor(y()*g.length),1)[0]);w.nodes.length>=4&&ae.push({a:e,...w,closed:!1})}}}const ye=.38*o.tall,le=e=>{const s=e.a,a=tt(s);let[h,l]=[0,0];const g=[];e.nodes.forEach((T,G)=>{g.push([h,l]);const z=e.edges[G];z&&(h+=z.m,l+=z.n)});const f=e.closed?ee(h,l):[0,0,0],w=T=>g[T],m=[],p=e.nodes.length;let x=null;if(e.door){const{cube:T,face:G,deep:z}=e.door,_=tt(G);x=Ae(Ae(Ae(D(T),tt(2-G,.5)),_,1),[0,0,0]);for(const C of[z+.55,z+.3,z,z*.5,0])m.push({p:Ae(x,_,-C),fixed:!1,corner:!1})}for(let T=0;T<p;T++){const G=e.nodes[T],z=D(G,...g[T]),_=se(G,z,s),C=e.edges[T];if(!(G.end==="hole"&&T===0)){if(G.end==="hole"){const K=m[m.length-1].p;m.push({p:Ae(K,bt(Ce(_.stand,K)),.12),fixed:!1,corner:!1});continue}}if(C?.how==="stairs"&&T>0&&e.edges[T-1]?.how==="stairs"||m.push({p:_.stand,fixed:!!G.stair,corner:!G.stair}),!!C)if(C.how==="stairs"){const K=N(G.stair,z,s),ne=G.end==="low"?K:[...K].reverse();m.push(...ne.slice(1,-1).map(de=>({p:de,fixed:!0,corner:!1})))}else if(C.how==="level"){const K=Ae(z,C.mid),ne=T+1<p?e.nodes[T+1]:e.nodes[0],de=T+1<p?g[T+1]:[g[T][0]+C.m,g[T][1]+C.n],j=se(ne,D(ne,...de),s),[ge,be]=[K,K].map((qe,Ue)=>{const xe=[...qe];return xe[s]=Ue?j.h:_.h,xe});m.push({p:ge,fixed:!1,corner:!1}),Math.abs(_.h-j.h)>1e-4&&m.push({p:be,fixed:!1,corner:!1})}else m.push({p:Ae(z,C.mid),fixed:!1,corner:!0})}const k=e.closed,R=T=>T>=m.length?Ae(m[T-m.length].p,f):T<0?Ce(m[T+m.length].p,f):m[T].p,b=[];m.forEach((T,G)=>{const z=k||G>0&&G<m.length-1;if(!T.corner||!z)return b.push(T);const _=Ce(T.p,R(G-1)),C=Ce(R(G+1),T.p);return!(Math.abs(Mt(_,a))<1e-4&&Math.abs(Mt(C,a))<1e-4)||vt(_)<.4||vt(C)<.4||Mt(bt(_),bt(C))>.85?b.push(T):b.push({p:Ce(T.p,nt(bt(_),.2)),fixed:!1,corner:!1},{p:Ae(T.p,nt(bt(C),.2)),fixed:!1,corner:!1})});const q=T=>T>=b.length?{...b[T-b.length],p:Ae(b[T-b.length].p,f)}:b[T],Z=T=>Ce(T,nt(a,Mt(T,a))),$=[],Te=k?b.length:b.length-1;let we=0;const ve=k?Math.max(0,b.findIndex(T=>T.fixed)):0;for(;we<Te;){const T=q(ve+we);(T.fixed||!k||we===0)&&$.push(T.p);let G=we+1;for(;G<Te&&!q(ve+G).fixed;)G++;const z=Array.from({length:G-we+1},(ne,de)=>q(ve+we+de).p),_=z.slice(1).map((ne,de)=>vt(Z(Ce(ne,z[de])))),C=_.reduce((ne,de)=>ne+de,0),K=Math.max(1,Math.round(C/ye));for(let ne=1;ne<K;ne++){let de=C*ne/K,j=0;for(;j<_.length-1&&de>_[j];)de-=_[j++];const ge=Ae(z[j],Ce(z[j+1],z[j]),_[j]>0?de/_[j]:0);ge[s]=z[j][s],$.push(ge)}we=G}k||$.push(q(b.length-1).p);const _e=T=>bt(Ce(T,nt(a,Mt(T,a)))),Ye=T=>k?T>=$.length?Ae($[T-$.length],f):T<0?Ce($[T+$.length],f):$[T]:$[Math.max(0,Math.min($.length-1,T))],ke=$.map((T,G)=>_e(Ce(Ye(G+1),Ye(G-1))));if(k)return{feet:$.map((T,G)=>({p:T,fore:ke[G]})),shift:f};if(e.door||e.nodes[0].end==="hole"){const T=e.nodes[p-1],G=se(T,D(T,...w(p-1)),s).stand,z=e.nodes[0],_=e.door?$.findIndex(K=>Mt(Ce(K,x),tt(e.door.face))>.01):0,C=e.door?void 0:se(z,D(z,...w(0)),s).stand;return{feet:$.map((K,ne)=>({p:K,fore:ke[ne]})),shift:f,fall:{at:G,from:_,rise:C}}}const ie=(T,G)=>Ae(nt(T,Math.cos(G)),Qn(a,T),Math.sin(G)),Pe=$.length-1,pe=$.map((T,G)=>({p:T,fore:ke[G]}));pe.push({p:$[Pe],fore:ie(ke[Pe],Math.PI/2)},{p:$[Pe],fore:nt(ke[Pe],-1)});for(let T=Pe-1;T>=1;T--)pe.push({p:$[T],fore:nt(ke[T],-1)});return pe.push({p:$[0],fore:ie(ke[0],-Math.PI/2)},{p:$[0],fore:ke[0]}),{feet:pe,shift:[0,0,0]}},te=o.loop*o.pace*1.4,P=ae.map(e=>({w:e,built:le(e)})).filter(({w:e,built:s})=>s.feet.length>=8&&s.feet.length<=te&&e.nodes.length>=(e.closed?4:3)).map(({w:e,built:s})=>{const a=vt(s.shift)>0,h=!!e.door||e.nodes[0].end==="hole",l=h?"fall":e.closed?a?"on and on":"round":"there and back",g=e.nodes.map(m=>m.cell);e.door&&g.push(O(e.door.cube),O(A(e.door.cube,e.door.face,1)));const f=e.nodes.filter(m=>m.end==="hole").map(m=>m.cell),w=W(e)*3+Math.min(e.nodes.length,16)/3+(e.closed?2:0)+y()*2+(h?8:0);return{route:{up:e.a,feet:s.feet,shift:s.shift,kind:l,special:W(e),fall:s.fall},cells:g,holes:f,score:w}}).sort((e,s)=>s.score-e.score),E=V.map(e=>{const s=new Set;let a=0,h=0;for(const w of e.values()){if(s.has(w.key))continue;a++;let m=0;const p=[w];for(s.add(w.key);p.length;){const x=p.pop();m++;for(const k of x.edges)s.has(k.to)||(s.add(k.to),p.push(e.get(k.to)))}h=Math.max(h,m)}const l=[...e.values()].reduce((w,m)=>w+m.edges.length,0)/2,g=[...e.values()].filter(w=>w.stair).length,f=[...e.values()].filter(w=>w.stair&&w.edges.length===2).length;return{places:e.size,ways:l,pieces:a,biggest:h,loops:l-e.size+a,stairs:g,through:f}});let B=null,c="";if(n.path?.length){const e=V[1],s=n.path,a=[],h=[],l=[];for(let g=0;g<s.length&&!c;g++){const f=s[g],w=n.onPath[r(f.k)*t+r(f.i)],m=[Math.floor(f.i/t),Math.floor(f.k/t)],p=w===1?["floor"]:w===5?["low","top"]:["top","low"];for(const x of p){const k=e.get(`1:${O(f)}:${x}`);if(!k){c=`no place ${x} at ${f.i},${f.k}`;break}a.push(k),l.push(m)}}for(let g=0;g<a.length&&!c;g++){const[f,w]=[a[g],a[(g+1)%a.length]],[m,p]=l[g],[x,k]=g+1<a.length?l[g+1]:[l[0][0]+1,l[0][1]],R=f.edges.find(b=>b.to===w.key&&(b.how==="stairs"?f.cell===w.cell:b.m===x-m&&b.n===k-p));R?h.push(R):c=`no step from ${f.key} to ${w.key}`}if(!c){const g={a:1,nodes:a,edges:h,closed:!0},f=le(g);if(f.feet.length%2){let w=-1,m=0;f.feet.forEach((p,x)=>{const k=f.feet[(x+1)%f.feet.length].p,R=vt(Ce(k,p.p));x+1<f.feet.length&&Math.abs(k[1]-p.p[1])<1e-4&&R>m&&(m=R,w=x)}),w>=0&&f.feet.splice(w+1,0,{p:nt(Ae(f.feet[w].p,f.feet[w+1].p),.5),fore:f.feet[w].fore})}B={route:{up:1,feet:f.feet,shift:f.shift,kind:"on and on",special:W(g)},cells:a.map(w=>w.cell),holes:[],score:99}}}return{found:P,way:B,broken:c,places:V.map(e=>e.size),layout:E}}const Tn=(n,o)=>{const t=[o&1?1-n[0]:n[0],o&2?1-n[1]:n[1],o&4?1-n[2]:n[2]],d=o>>3;return d===1?[t[0],t[2],t[1]]:d===2?[t[1],t[0],t[2]]:d===3?[t[1],t[2],t[0]]:d===4?[t[2],t[0],t[1]]:d===5?[t[2],t[1],t[0]]:t},Kn=(n,o,t)=>{const d=(t>>11&31)/31,u=(t>>16&31)/31,y=(t>>21&31)/31,r=Math.abs(n-.5),M=o>y-d?Math.hypot(r,o-(y-d))-d:r-d;return Math.max(M,u-o)},Jn=(n,o)=>{const t=Tn(n,o>>1&63),d=o>>>31?.5+(o>>11&31)/31:(o>>>26&31)/31;return Math.min(-Kn(t[0],t[1],o),d-t[2])};function An(n,o,t,d){const{P:u,data:y,g:r}=n,M=L=>(L%u+u)%u;return L=>{const A=[Math.floor(L[0]),Math.floor(L[1]),Math.floor(L[2])],v=M(A[2])*u+M(A[0]),I=A[0]+A[1]+A[2],H=[L[0]-A[0],L[1]-A[1],L[2]-A[2]];if(I<r[v]){for(const ee of[2,3,4]){const N=y[v*ze+ee];if(N&1&&I===r[v]-(ee===2?1:N>>7&15)&&Jn(H,N)>0)return 0}return 1}const O=y[v*ze+1],ce=O&15;if(!ce||I>=r[v]+Math.max(1,O>>12&15))return 0;const D=Tn(H,O>>4&63);return ce===1?D[1]<1-Math.min(o-1,Math.floor(D[0]*o))/o-.002?2:0:ce===2?D[1]<(Math.min(t-1,Math.floor(Math.atan2(D[2],D[0])/(Math.PI/2/t)))+1)/t-.002?2:0:Math.max(...D)<d-.002?3:0}}function Zn(n,o,t,d){const u=An(n,o,t,d);return y=>u(y)>0}const jn={walkers:.9,sitters:.6,tall:.5,pace:1.7},Nt=18,Dt=3,kt=Dt+Nt*2,En=96,zt=12,nn={dropped:0},Ee=0,Vn=1,Qt=2,Hn=3,Sn=4,Rn=5,i=(n,o,t=1)=>[n[0]+o[0]*t,n[1]+o[1]*t,n[2]+o[2]*t],Me=(n,o)=>[n[0]-o[0],n[1]-o[1],n[2]-o[2]],he=(n,o)=>[n[0]*o,n[1]*o,n[2]*o],ue=(n,o)=>n[0]*o[0]+n[1]*o[1]+n[2]*o[2],ct=n=>Math.hypot(n[0],n[1],n[2]),Re=n=>he(n,1/(ct(n)||1)),mt=(n,o,t)=>n+(o-n)*t,Se=n=>n*n*(3-2*n),xn=n=>()=>{n=n+1831565813|0;let o=Math.imul(n^n>>>15,1|n);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},Mn=(n,o)=>{const t=[o&1?1-n[0]:n[0],o&2?1-n[1]:n[1],o&4?1-n[2]:n[2]],d=o>>3;return d===1?[t[0],t[2],t[1]]:d===2?[t[1],t[0],t[2]]:d===3?[t[1],t[2],t[0]]:d===4?[t[2],t[0],t[1]]:d===5?[t[2],t[1],t[0]]:t},bn=(n,o)=>{const t=Mn([0,0,0],o),d=[[1,0,0],[0,1,0],[0,0,1]].map(y=>Me(Mn(y,o),t)),u=y=>[ue(d[0],y),ue(d[1],y),ue(d[2],y)];return{at:y=>i(n,u(Me(y,t))),way:u}},eo=[Math.SQRT1_2,0,-Math.SQRT1_2],to=[-1/Math.sqrt(6),2/Math.sqrt(6),-1/Math.sqrt(6)],no=[1/Math.sqrt(3),1/Math.sqrt(3),1/Math.sqrt(3)],Lt=n=>[ue(n,eo),ue(n,to),ue(n,no)],vn={size:1,swing:1,pockets:!1,texting:!1,look:0},oo={at:n=>n,way:n=>n};function so(n,o,t,d,u,y=.5){const{P:r,data:M,g:L}=n,A=xn(o.seed^625341585),v=o.tall,I=Zn(n,t,d,y),H=An(n,t,d,y),O=(P,E=0,B=!1)=>{const c={kind:"walker",frame:oo,route:P,laps:1,phase:E,suit:A(),pauses:[],style:vn};if(B){const e=A();c.style={size:.93+.14*A(),swing:.7+.6*A(),texting:e<.12,pockets:e>=.12&&e<.26,look:A()<.45?1:0};const{feet:s,up:a,fall:h}=P,l=h?.rise?Ft:0,g=p=>Math.abs(s[p].p[a]-s[p-1].p[a])<.001&&Math.abs(s[p+1].p[a]-s[p].p[a])<.001,f=p=>ue(s[p].fore,s[p-1].fore)>.95&&ct(Me(s[p].p,s[p-1].p))>.1,w=Array.from({length:s.length},(p,x)=>x).filter(p=>p>=2+(h?.from??0)&&p<s.length-3&&g(p)&&f(p)),m=[A(),A()].filter(p=>p<.55).length;for(let p=0;p<m&&w.length;p++){const x=w[Math.floor(A()*w.length)];w.splice(0,w.length,...w.filter(q=>Math.abs(q-x)>6));const k=A();let R=k<.45?"phone":k<.7?"look":k<.85?"watch":"stretch";R==="phone"&&c.style.texting&&(R="look");const b=R==="phone"?8+4*A():R==="look"?5+2*A():R==="watch"?4:4.5;c.pauses.push({at:l+x+.2,long:b,act:R})}c.pauses.sort((p,x)=>p.at-x.at),c.laps=Math.max(1,Math.round(u*o.pace/$t(c))),!P.fall&&c.laps*Pt(P)%2&&c.laps++}return c},ce=P=>{const E=O(P),B=Pt(P),c=P.fall?.rise?Ft:0;let e=0,s=0,a=!0;for(let h=0;h<B&&a;h+=.125)P.fall&&(h<c+P.fall.from||h>c+P.feet.length-1)||(s++,Bt(E,h/B,v).caps.forEach(([l,g,f],w)=>{if(w===1||f===0||(w===4||w===10)&&H(g)===2&&!I(l)&&!I(he(i(l,g),.5))||(w===5||w===11)&&H(l)===2&&!I(g)&&!I(he(i(l,g),.5)))return;const m=I(l)||I(he(i(l,g),.5))||I(g);if(m&&w<=3&&(a=!1),m&&w>3&&e++,(w===2||w===3)&&!m)for(const p of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])I(i(l,p,f*.8))&&(a=!1)}));return a&&e<=s*.15},D=[],{found:ee,way:N}=Xn(n,{seed:o.seed,steps:t,turns:d,tall:v,pace:o.pace,loop:u}),se=new Set;if(N){N.cells.forEach(E=>se.add(E));const P=o.onWay??4;for(let E=0;E<P;E++){const B=O(N.route,E/P,!0);B.pauses=[],B.laps=1,D.push(B)}}const Y=new Set,V=[];let X=0;for(const{route:P,cells:E,holes:B}of ee)V.length>=16||P.kind==="fall"&&X>=4||E.some(c=>se.has(c))||!ce(P)||(E.forEach(c=>se.add(c)),B.forEach(c=>Y.add(c)),V.push(P),P.kind==="fall"&&X++);const W=P=>P.feet.filter((E,B)=>B>0&&Math.abs(E.p[P.up]-P.feet[B-1].p[P.up])>.01).length/P.feet.length;for(const P of[0,2]){if(V.some(B=>B.up===P&&B.kind!=="fall"&&W(B)>=.3))continue;const E=ee.find(({route:B,cells:c})=>B.up===P&&B.kind!=="fall"&&W(B)>=.3&&!c.some(e=>se.has(e))&&ce(B));E&&(E.cells.forEach(B=>se.add(B)),V.push(E.route))}const J=P=>{if(P.route.fall)return!0;const E=$t(P),B=P.phase;P.phase=0;let c=0,e=0,s=!0;for(let a=0;a<E&&s;a+=.125,e++)Bt(P,a/(E*P.laps),v).caps.forEach(([h,l,g],f)=>{if(f===1||g===0)return;const w=I(h)||I(he(i(h,l),.5))||I(l);if(w&&f<=3&&(s=!1),w&&f>3&&c++,(f===2||f===3)&&!w)for(const m of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])I(i(h,m,g*.8))&&(s=!1)});return P.phase=B,s&&c<=e*.15};V.slice(0,Math.round(V.length*o.walkers)).forEach(P=>{const E=Pt(P)>60&&(P.kind==="round"||P.kind==="on and on")?2:1,B=A();for(let c=0;c<E;c++){const e=O(P,B+c/E,!0);J(e)||(e.style={...e.style,size:1},e.pauses=[],e.laps=Math.max(1,Math.round(u*o.pace/$t(e))),!P.fall&&e.laps*Pt(P)%2&&e.laps++,J(e)||(e.style={...vn})),D.push(e)}});const ae=Array.from({length:48},()=>[]);for(const P of D)if(P.kind==="walker")for(let E=0;E<48;E++)for(const[B,c,e]of Bt(P,E/48,v).caps)e>0&&ae[E].push(B,c);const re=P=>{for(let E=0;E<48;E++)for(const[B,c]of rn(P,E/48,v).caps)for(const e of[P.frame.at(B),P.frame.at(c)])for(const s of ae[E]){const a=Me(e,s),h=Math.round(a[0]/r),l=Math.round(a[2]/r);if(ct(i(a,[-h*r,(h+l)*r,-l*r]))<.12)return!1}return!0},ye=P=>{let E=0;for(let B=0;B<24;B++)for(const[c,[e,s,a]]of io(P,B/24,v).entries()){if(c===1||a===0)continue;const h=I(e)||I(he(i(e,s),.5))||I(s);if(h&&c<=3)return!1;h&&E++}return E<=48},le=xn(o.seed^1013904242),te=P=>{D.length>=En/2||re(P)&&D.push(P)};for(let P=0;P<r;P++)for(let E=0;E<r;E++){const B=P*r+E;for(const[c,e]of[[3,[E,0,P]],[4,[E,0,P]],[2,[E,0,P]]]){const s=M[B*ze+c],[a,h,l,g,f,w]=[A(),A(),A(),A(),A(),A()],m=(s>>16&31)/31,p=(s>>11&31)/31;if(!(s&1)||c!==2&&m===0)continue;const x=c!==2&&bn([0,0,0],s>>1&63).way([0,1,0])[1]>.5;if(x&&a>=o.sitters)continue;const k=c===2?1:s>>7&15,[R,b]=c===3?[E+1,P]:c===4?[E,P+1]:[E,P];if(Y.has(`${R%r},${b%r},${L[B]-k+1}`))continue;e[1]=L[B]-k-E-P;const q=bn(e,s>>1&63),Z={kind:"sitter",frame:q,lo:m,aside:(h-.5)*Math.max(0,p*2-.3*v)*.8,swings:6+Math.floor(l*8),phase:g,suit:f,phone:w<.3},$=(s>>21&31)/31,Te=s>>>31?c===4:le()<.67;if(x&&Te&&p>=.15&&$-p-m>.3*v)for(const we of[1,-1]){const ve=ie=>we>0?[ie[1],1-ie[0],ie[2]]:[1-ie[1],ie[0],ie[2]],_e=ie=>we>0?[ie[1],-ie[0],ie[2]]:[-ie[1],ie[0],ie[2]];if(Math.max(...q.way(_e([0,1,0])))<.5)continue;const Ye=m+.14*v+($-p-m-.28*v)*h,ke={...Z,frame:{at:ie=>q.at(ve(ie)),way:ie=>q.way(_e(ie))},lo:.5-p,aside:we>0?.5-Ye:Ye-.5};ye(ke)&&Object.assign(Z,ke);break}te(Z)}}return D}const Wt=(n,o)=>[n[1]*o[2]-n[2]*o[1],n[2]*o[0]-n[0]*o[2],n[0]*o[1]-n[1]*o[0]],ao=(n,o,t,d)=>{const u=Wt(d,n),y=Math.atan2(ue(o,u),ue(o,n)),r=(Math.abs(y)>Math.PI-.001?Math.PI:y)*t;return i(he(n,Math.cos(r)),u,Math.sin(r))},Tt=(n,o,t,d,u)=>{let y=Me(o,n);const r=Math.min(ct(y),(t+d)*.9995);y=Re(y);const M=(t*t-d*d+r*r)/(2*r),L=Math.sqrt(Math.max(t*t-M*M,0));let A=Me(u,he(y,ue(u,y)));return A=ct(A)>1e-4?Re(A):[0,1,0],[i(i(n,y,M),A,L),i(n,y,r)]},Yt=(n,o,t,d,u,y,r,M=0,L=0)=>{n.push([i(o,d,.03*r),i(t,d,-.07*r),.068*r,Ee]),n.push([i(i(t,d,-.035*r),y,.075*r),i(i(t,d,-.035*r),y,-.075*r),.045*r,Ee]);const A=i(he(u,Math.cos(M)),y,Math.sin(M)),v=i(he(A,Math.cos(L)),d,-Math.sin(L)),I=i(he(d,Math.cos(L)),A,Math.sin(L)),H=i(i(t,I,.1*r),v,.012*r);n.push([H,i(H,d,.001),.058*r,Vn]);const O=i(i(H,I,.014*r),v,-.016*r);return n.push([O,i(O,d,.001),.059*r,Hn]),H},an=(n,o,t,d,u,y)=>{const r=he(o.reduce((H,O)=>i(H,O),[0,0,0]),1/o.length),M=Re(Me(t,r)),L=Re(Me(d,he(M,ue(d,M)))),A=Math.max(0,Math.min(1,y)),v=i(r,d,.012*u);n.push([i(v,L,-.03*u),i(v,L,.03*u),.016*u*A,Sn]);const I=i(v,M,.01*u);n.push([i(I,L,-.022*u),i(I,L,.022*u),.01*u*A,Rn])},At=.16,Et=.14,Xt=(n,o,t,d,u=[0,0,0])=>{const y=Re(i(Re(Me(t,o)),u,.3));n.push([i(t,y,.014*d),i(t,y,.04*d),.021*d,Vn])},qn=n=>n.push([[0,0,0],[0,0,0],0,Sn],[[0,0,0],[0,0,0],0,Rn]),Un=3,Ft=3,Pt=n=>n.feet.length+(n.fall?Un+(n.fall.rise?Ft:0):0),$t=n=>Pt(n.route)+n.pauses.reduce((o,t)=>o+t.long,0);function Bt(n,o,t){const{feet:d,shift:u,fall:y}=n.route,r=n.style,M=t*r.size,L=d.length,A=n.route.up,v=[A===0?1:0,A===1?1:0,A===2?1:0],I=z=>Me(z,he(v,ue(z,v))),H=$t(n),O=(o*n.laps+n.phase)*H,ce=Math.floor(O/H);let D=O-ce*H,ee=null,N=0;for(const z of n.pauses){if(D<z.at)break;if(D<z.at+z.long){ee=z,N=(D-z.at)/z.long,D=z.at;break}D-=z.long}const se=Pt(n.route);let Y=ce*se+D;if(y){Y=D;const z=y.rise?Ft:0;if(Y<z)return kn(n,1-Y/z,M,v,!0);if(Y>z+L-.5)return kn(n,(Y-z-(L-.5))/Un,M,v,!1);Y-=z}const V=z=>{if(y)return d[Math.max(0,Math.min(L-1,z))];const _=Math.floor(z/L),C=d[z-_*L];return{p:i(C.p,u,_),fore:C.fore}},X=Y-.5,W=Math.floor(X),J=X-W,[ae,re]=[V(W),V(W+1)],ye=i(ae.p,Me(re.p,ae.p),J),le=Re(I(i(he(ae.fore,1-J),re.fore,J))),te=Wt(v,le),P=.38*t,E=z=>Math.min(1,ct(I(Me(V(z+1).p,V(z).p)))/(.5*P)),B=z=>ue(Me(V(z+1).p,V(z).p),v),c=mt(E(W),E(W+1),J),e=ue(Me(re.p,ae.p),v),s=mt(B(W),B(W+1),J),a=Math.min(1,Math.max(0,s/(.15*M))),h=.4695*M,l=.035*M,g=z=>{const _=z-.5,C=Math.floor(_),K=_-C,[ne,de]=[V(C),V(C+1)],j=Re(I(i(he(ne.fore,1-K),de.fore,K))),ge=Wt(v,j),be=mt(E(C),E(C+1),K),qe=i(i(I(i(ne.p,Me(de.p,ne.p),K)),j,.015*M*be),ge,Math.sin(Math.PI*z)*.012*M*be),Ue=-.12*Math.sin(Math.PI*(z-.5))*be;return{over:qe,hipSide:i(he(ge,Math.cos(Ue)),j,Math.sin(Ue))}},{over:f,hipSide:w}=g(Y),m=(z,_)=>{const C=z===Y?{over:f,hipSide:w}:g(z);return i(C.over,C.hipSide,_*.05*M)},p=z=>ue(z,v)+l+Math.sqrt(Math.max(h*h-ue(I(Me(z,f)),I(Me(z,f))),0)),x=z=>mt(ue(ae.p,v),ue(re.p,v),Se(Math.min(1,Math.max(0,(J-z)/(1-z)))));let R=Math.min(x(.3),x(0))+Math.max(p(ae.p)-ue(ae.p,v),p(re.p)-ue(re.p,v))+.01*M;const b=(z,_)=>{const C=V(z);return{p:i(C.p,Re(Wt(v,C.fore)),_*.05*M),fore:C.fore}},q=[[0,1],[1,-1]].map(([z,_])=>{let C=Math.floor(Y);(C%2+2)%2!==z&&C--;const K=Y-C,ne=b(C,_),de=b(C+2,_),j=ue(de.p,v)-ue(ne.p,v),ge=.22;let be=j>.01?Math.min(1,Math.max(0,(K-.8)/(.2+ge))):0,qe=ne.p,Ue=ne.fore,xe,Q;const Je=ue(ne.p,v)-ue(b(C-2,_).p,v),Ze=[];let je=null;if(K>1+ge){const Ie=(K-1-ge)/(1-ge),Fe=ue(ne.p,v);j>.01&&(be=1);const Qe=C+1+ge;Ze.push({ankle:i(ne.p,v,l+.065*M*mt(E(Math.floor(Qe-.5)),E(Math.floor(Qe-.5)+1),Qe-.5-Math.floor(Qe-.5))),at:Qe,bears:1,slack:.6*M*Ie,pushing:be});const lt=Math.max(0,1-(1-Ie)/(j<-.01?.45:.25));je={bears:lt,slack:lt>0?(1-lt)**2/lt*.25*M:1/0};const He=(Ke,yt,wt)=>Se(Math.min(1,Math.max(0,(wt-Ke)/(yt-Ke)))),Vt=Ke=>.5*Ke+.5*Se(Ke);let De,ft,ht;j>.01?(De=Vt(Ie**.7),ft=Fe+j*(.5*He(0,.24,De)+.5*He(.42,.74,De)),ht=.035*M):j<-.01?(De=Vt(Ie**.75),ft=Fe+j*(.5*He(.24,.55,De)+.5*He(.76,1,De)),ht=.035*M):(De=Vt(Ie),ft=Fe+j*De,ht=.045*M);const Xe=i(ne.p,Me(de.p,ne.p),De),Ge=Math.min(1,ct(I(Me(de.p,ne.p)))/P+.3),Kt=.065*M*c*(1-Se(Math.min(1,Ie/.35)));qe=i(Xe,v,ft-ue(Xe,v)+ht*Ge*Math.sin(Math.PI*Ie)),Ue=ao(Re(I(ne.fore)),Re(I(de.fore)),De,v);const Ot=j<-.01?.03*M*c*Se(Math.min(1,Math.max(0,(Ie-.6)/.4))):0;xe=i(qe,v,l+Kt+Ot);const dt=mt(-.85,j<-.01?-.65:.12,Se(Ie))*c;Q=i(xe,i(he(Ue,Math.cos(dt)),v,Math.sin(dt)),.07*M)}else{const Ie=K>.65?.065*M*Se(Math.min(1,(K-.65)/(.35+ge)))*c:0,Fe=K<.22?(1-K/.22)*c:0;if(Ie>0)xe=i(qe,v,l+Ie),Q=i(i(qe,Ue,.075*M),v,.012*M);else if(Je<-.01&&Fe>0)xe=i(qe,v,l+.03*M*c*Se(Fe/Math.max(c,.001))),Q=i(i(qe,Ue,.07*M),v,.012*M);else{const Qe=.3*Se(Fe);xe=i(qe,v,l),Q=i(xe,i(he(Ue,Math.cos(Qe)),v,Math.sin(Qe)-.18),.07*M)}Ze.push({ankle:xe,at:Y,bears:1,slack:0,pushing:be})}return je&&Ze.push({ankle:xe,at:Y,...je,pushing:0}),{sign:_,ankle:xe,toes:Q,holds:Ze}}),Z=-.12*Math.sin(Math.PI*(Y-.5))*c,$=i(he(te,Math.cos(-.8*Z)),le,Math.sin(-.8*Z));for(const z of q)for(const _ of z.holds){if(_.bears<=0)continue;const C=I(Me(_.ankle,m(_.at,z.sign))),K=h*(1-.02*Se(_.pushing));R=Math.min(R,ue(_.ankle,v)+Math.sqrt(Math.max(K*K-ue(C,C),0))+_.slack)}const Te=i(f,v,R),we=i(i(Te,v,.34*M),le,.016*M+.065*M*a*c),ve=Math.max(-1,Math.min(1,s/(.1*M))),_e=r.texting?.65:.05+(ve>0?.25*ve:-.4*ve),Ye=r.texting?0:.4*r.look*Math.sin(2*Math.PI*(3*D/H+n.phase))**3,ke=[],ie=Yt(ke,Te,we,v,le,$,M,Ye,_e),Pe=[];for(const{sign:z,ankle:_,toes:C}of q){const K=i(Te,w,z*.05*M),[ne,de]=Tt(K,_,.24*M,.23*M,le);ke.push([K,ne,.042*M,Ee],[ne,de,.033*M,Ee]),ke.push([de,i(de,Re(Me(C,de)),.07*M),.024*M,Qt]);const j=i(i(we,v,-.04*M),$,z*.115*M);let ge,be;if(r.texting&&z<0)[ge,be]=Tt(j,i(i(i(we,v,-.18*M),le,.13*M),te,-.02*M),At*M,Et*M,i(he(v,-1),te,-.4));else if(r.pockets)[ge,be]=Tt(j,i(i(i(Te,te,z*.085*M),le,.01*M),v,-.01*M),At*M,Et*M,he(le,-1));else{const qe=Math.abs(ve),Ue=.4*r.swing*(r.texting?.5:1)*(1-.5*qe)*c,xe=z*Ue*Math.sin(Math.PI*(Y-.5))+.05,Q=z*Ue*Math.sin(Math.PI*(Y-.62)),Je=xe+.2+.08*c+.75*Math.max(0,Q);ge=i(i(j,i(he(v,-Math.cos(xe)),le,Math.sin(xe)),At*M),te,z*.012*M),be=i(ge,Re(i(i(he(v,-Math.cos(Je)),le,Math.sin(Je)),te,-z*(.04+.25*Math.max(0,Q)))),Et*M)}r.texting&&z<0&&Pe.push(be),ke.push([j,ge,.03*M,Ee],[ge,be,.025*M,Ee]),Xt(ke,ge,be,M,le)}r.texting?an(ke,Pe,ie,v,M,1):qn(ke);const pe={caps:ke,ground:ye,up:v,riser:Math.abs(e)>.02?e>0?he(le,-1):le:null};if(!ee)return pe;const T=ro(ee,N,ye,v,le,te,M,n.phase),G=Se(Math.min(1,N*ee.long/.9))*Se(Math.min(1,(1-N)*ee.long/.9));return pe.caps=pe.caps.map(([z,_,C,K],ne)=>{const[de,j,ge]=T[ne];return C<=0?[de,j,ge*G,K]:ge<=0?[z,_,C*(1-G),K]:[i(z,Me(de,z),G),i(_,Me(j,_),G),mt(C,ge,G),K]}),pe}function ro(n,o,t,d,u,y,r,M){const L=o*n.long,A=Math.sin(L*2.4+M*6)*.004*r,v=Math.sin(L*.9+M*6)*.01*r,I=Se(Math.min(1,o/.2))*Se(Math.min(1,(1-o)/.2));let H=0,O=0,ce=0;n.act==="phone"&&(O=.7*I),n.act==="watch"&&(O=.55*Se(Math.min(1,Math.max(0,(o-.2)/.2)))*Se(Math.min(1,Math.max(0,(.8-o)/.2)))),n.act==="look"&&(H=.9*Math.sin(2*Math.PI*o)*I,O=-.15*I),n.act==="stretch"&&(O=-.45*I,ce=-.025*r*I);const D=i(i(t,d,.5045*r+A*.3),y,v),ee=i(i(D,d,.34*r+A),u,.012*r+ce),N=[],se=Yt(N,D,ee,d,u,y,r,H,O),Y=[];for(const V of[1,-1]){const X=i(D,y,V*.05*r),W=i(i(t,y,V*.06*r),y,-v*.3),[J,ae]=Tt(X,i(W,d,.035*r),.24*r,.23*r,u);N.push([X,J,.042*r,Ee],[J,ae,.033*r,Ee],[ae,i(ae,Re(i(i(u,y,V*.25),d,-.2)),.07*r),.024*r,Qt]);const re=i(i(ee,d,-.04*r),y,V*.115*r);let ye=i(i(i(re,d,-.29*r),u,.05*r),y,V*.005*r),le=i(u,y,V*.2);n.act==="phone"&&(ye=i(i(i(ee,d,-.17*r),u,.14*r),y,V*.022*r),V<0&&(ye=i(ye,d,.006*r*Math.sin(L*9))),le=i(he(d,-1),y,V*.6)),n.act==="watch"&&V>0&&(ye=i(i(i(ee,d,-.18*r),u,.12*r),y,-.01*r),le=i(he(d,-1),y,.7)),n.act==="stretch"&&(ye=i(i(ee,d,.36*r*I+(1-I)*-.29*r),y,V*.07*r),le=y.map(E=>E*V)),n.act==="look"&&V>0&&(ye=i(i(D,y,.1*r),d,.02*r));const[te,P]=Tt(re,ye,At*r,Et*r,le);n.act==="phone"&&Y.push(P),N.push([re,te,.03*r,Ee],[te,P,.025*r,Ee]),Xt(N,te,P,r,n.act==="phone"?d:u)}return n.act==="phone"?an(N,Y,se,d,r,(I-.3)/.4):qn(N),N}function kn(n,o,t,d,u){const{feet:y,fall:r}=n.route,M=u?y[0]:y[y.length-1],L=Me(u?r.rise:r.at,M.p),A=he(Re(Me(L,he(d,ue(L,d)))),u?-1:1),v=[d[1]*A[2]-d[2]*A[1],d[2]*A[0]-d[0]*A[2],d[0]*A[1]-d[1]*A[0]],I=i(M.p,L,Se(Math.min(1,o/.3))),H=o<.1?0:7*(o-.1)*(o-.1),O=i(I,d,.44*t-H),ce=i(O,d,.34*t),D=[];Yt(D,O,ce,d,A,v,t);const ee=Math.min(1,o/.25);for(const N of[1,-1]){const se=i(O,v,N*.05*t),Y=i(i(se,d,-.235*t),A,.04*t*ee),V=i(Y,d,-.23*t);D.push([se,Y,.042*t,Ee],[Y,V,.033*t,Ee],[V,i(V,A,.07*t),.024*t,Qt]);const X=i(i(ce,d,-.04*t),v,N*.115*t),W=re=>i(he(d,-Math.cos(re)),v,N*Math.sin(re)),J=i(X,Re(W(.3+2*ee)),At*t),ae=i(J,Re(W(.5+2.1*ee)),Et*t);D.push([X,J,.03*t,Ee],[J,ae,.025*t,Ee]),Xt(D,J,ae,t)}return{caps:D,ground:M.p,up:d,riser:null}}function rn(n,o,t){const d=[0,1,0],u=[0,0,-1],y=[1,0,0],r=[.5+n.aside,n.lo+.05*t,.06*t],M=Math.sin(2*Math.PI*(o*Math.max(1,n.swings>>2)+n.phase)),L=i(i(i(r,d,.33*t),u,.03*t),y,.012*t*M),A=[],v=n.phone?.6-.75*Math.max(0,Math.sin(2*Math.PI*(o*3+n.phase)))**8:0,I=Yt(A,r,L,d,u,y,t,0,v),H=[];for(const[O,ce]of[[0,1],[1,-1]]){const D=i(r,y,ce*.05*t),ee=i(i(D,u,.235*t),d,-.005*t),N=.12+.3*Math.sin(2*Math.PI*(o*n.swings+n.phase)+O*Math.PI),se=i(ee,i(he(d,-Math.cos(N)),u,Math.sin(N)),.23*t);A.push([D,ee,.042*t,Ee],[ee,se,.033*t,Ee]),A.push([se,i(se,i(he(d,-Math.cos(N+1.1)),u,Math.sin(N+1.1)),.07*t),.024*t,Qt]);const Y=i(i(L,d,-.04*t),y,ce*.115*t);let V=[r[0]+ce*.13*t,n.lo+.024*t,.03*t];n.phone&&ce<0&&(V=i(i(r,u,.15*t),d,.13*t));const[X,W]=Tt(Y,V,At*t,Et*t,[ce*.6,0,1]);n.phone&&ce<0&&H.push(W),A.push([Y,X,.03*t,Ee],[X,W,.025*t,Ee]),Xt(A,X,W,t,n.phone&&ce<0?d:u)}return n.phone&&an(A,H,I,d,t,1),{caps:A,ground:[.5+n.aside,Math.max(n.lo-.06,.01),0],up:[0,0,-1],riser:null}}const io=(n,o,t)=>(n.kind==="walker"?Bt(n,o,t):rn(n,o,t)).caps.map(([u,y,r,M])=>[n.frame.at(u),n.frame.at(y),r,M]);function co(n,o,t,d,u,y,r){const M=[t.P*Math.SQRT2,t.P*Math.sqrt(6),0];u.fill(0,0,y*r*zt),nn.dropped=0;let L=0;for(const A of n){const v=A.kind==="walker"?Bt(A,o,t.tall):rn(A,o,t.tall);if(A.kind==="walker"){const V=Math.floor(v.ground[0]/t.P),X=Math.floor(v.ground[2]/t.P),W=[-V*t.P,(V+X)*t.P,-X*t.P];v.caps=v.caps.map(([J,ae,re,ye])=>re>0?[i(J,W),i(ae,W),re,ye]:[J,ae,re,ye]),v.ground=i(v.ground,W)}const I=A.frame.way(v.up),H=v.riser?.5*(Math.max(ue(I,t.sun),0)+Math.max(ue(A.frame.way(v.riser),t.sun),0)):Math.max(ue(I,t.sun),0),O=v.caps.map(([V,X,W,J])=>[Lt(A.frame.at(V)),Lt(A.frame.at(X)),W,J]),ce=Lt(A.frame.at(v.ground)),D=Lt(I);let ee=[1e9,1e9,1e9],N=[-1e9,-1e9,-1e9];for(const[V,X,W]of O)for(const J of W>0?[V,X]:[])ee=ee.map((ae,re)=>Math.min(ae,J[re]-W)),N=N.map((ae,re)=>Math.max(ae,J[re]+W));const se=he(i(ee,N),.5),Y=ct(Me(N,ee))/2;for(const[V,X]of[[0,0],[M[0]/2,-M[1]/2]]){const W=L*kt*4;d.set([ce[0]+V,ce[1]+X,H,A.suit,se[0]+V,se[1]+X,se[2],Y,...D,0],W),O.forEach(([te,P,E,B],c)=>d.set([te[0]+V,te[1]+X,te[2],E,P[0]+V,P[1]+X,P[2],B],W+(Dt+c*2)*4));for(let te=O.length;te<Nt;te++)d.fill(0,W+(Dt+te*2)*4,W+(Dt+te*2+2)*4);const J=Y+.6,[ae,re]=[Math.floor((se[0]+V-J)/M[0]*y),Math.floor((se[0]+V+J)/M[0]*y)],[ye,le]=[Math.floor(-(se[1]+X+J)/M[1]*r),Math.floor(-(se[1]+X-J)/M[1]*r)];for(let te=ye;te<=le;te++)for(let P=ae;P<=re;P++){const E=((te%r+r)%r*y+(P%y+y)%y)*zt;let B=0;for(;B<zt&&u[E+B];)B++;B<zt?u[E+B]=L+1:nn.dropped++}L++}}return L}const lo=`// Cleaning: while the tile has only a few samples of light in it, every pixel borrows from the pixels near it
// that lie on the same face, which is to say: turned the same way, and in the same plane. Light changes slowly
// over a face and not at all like the grain does, so the grain goes and the light stays; edges are kept, because
// nothing is borrowed across them. Done twice, far apart and then close, it reaches a good way for few looks.
struct Clean {
  size: vec2f, // the tile, pixels
  period: f32,
  stride: f32, // pixels between the ones it looks at
}
@group(0) @binding(0) var<uniform> C: Clean;
@group(0) @binding(1) var noisy: texture_2d<f32>;
@group(0) @binding(2) var faces: texture_2d<f32>; // which way each pixel's face looks, and how far along the ray it is

@vertex
fn vert(@builtin(vertex_index) n: u32) -> @builtin(position) vec4f {
  return vec4f(f32(n & 1u) * 4.0 - 1.0, f32(n >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let size = vec2i(C.size);
  let here = vec2i(at.xy);
  let mine = textureLoad(faces, here, 0);
  // a pixel's step across and down the picture, and a unit's step along the ray, in the world
  let across = vec3f(1.0, 0.0, -1.0) * (C.period / C.size.x);
  let down = vec3f(1.0, -2.0, 1.0) * (C.period / C.size.y);
  let along = -vec3f(1.0) / sqrt(3.0);
  let share = array<f32, 3>(0.375, 0.25, 0.0625);
  var sum = vec4f(0.0);
  var total = 0.0;
  for (var j = -2; j <= 2; j++) {
    for (var i = -2; i <= 2; i++) {
      let off = vec2i(i, j) * i32(C.stride);
      let p = (((here + off) % size) + size) % size; // the tile repeats
      let its = textureLoad(faces, p, 0);
      var w = share[abs(i)] * share[abs(j)];
      if (mine.w < 0.0 || its.w < 0.0) {
        w *= select(0.0, 1.0, mine.w < 0.0 && its.w < 0.0);
      } else {
        let apart = f32(off.x) * across + f32(off.y) * down + along * (its.w - mine.w);
        let off_plane = dot(mine.xyz, apart) / 0.012;
        w *= exp(-(1.0 - dot(mine.xyz, its.xyz)) * 600.0 - off_plane * off_plane);
      }
      if (w > 1e-4) {
        sum += w * textureLoad(noisy, p, 0);
        total += w;
      }
    }
  }
  return sum / max(total, 1e-6);
}
`,fo=`// The tile, laid over the screen as many times as it takes, wherever the view has wandered to.
// It is shown cleaned (clean.wgsl) while it has few samples in it, and more and more as it is while they gather.
// The people (people.wgsl) are drawn over it afterwards; here they take the light off the ground about them.
struct View {
  screen: vec2f, // pixels
  tile: vec2f, // pixels
  centre: vec2f, // what is in the middle of the screen, in the world's units across and up the picture
  scale: f32, // screen pixels to a unit
  period: f32,
  exposure: f32,
  grain: f32,
  time: f32,
  raw: f32, // how much of the picture as it is: the rest is the cleaned one
  sun: vec4f, // toward the sun, in the picture's axes (across, up, toward the eye); w: how sharp its shadows are
  sunTone: vec4f, // w: how far toward the eye the rays of the tile set out from
  clay: vec4f, // w: how dark the people's shade is
  grid: vec4f, // squares across the tile and down it, figures, capsules in a figure
  copies: vec4f, // tiles across the screen and down it, and the first of them
  turn: vec4f, // how the picture is turned on the screen: the cosine and sine of the angle
}
@group(0) @binding(0) var<uniform> V: View;
@group(0) @binding(1) var picture: texture_2d<f32>;
@group(0) @binding(2) var cleaned: texture_2d<f32>;
@group(0) @binding(3) var faces: texture_2d<f32>;
@group(0) @binding(4) var<storage, read> bodies: array<vec4f>;
@group(0) @binding(5) var<storage, read> nearby: array<u32>;
@group(0) @binding(6) var shaded: texture_2d<f32>; // the people's shade, made at half the size (by \`shade\`)
@group(0) @binding(7) var smooth_: sampler;
@group(0) @binding(8) var ready: texture_2d<f32>; // the tile as shown: cleaned and gathered light mixed, made once a sample (by \`blend\`)
@group(0) @binding(9) var round_: sampler; // (repeats, as the tile does)

const HEAD = 3u;
const SLOTS = 12u;

@vertex
fn vert(@builtin(vertex_index) n: u32) -> @builtin(position) vec4f {
  return vec4f(f32(n & 1u) * 4.0 - 1.0, f32(n >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

fn texel(p: vec2i) -> vec4f {
  let size = vec2i(V.tile);
  let q = ((p % size) + size) % size;
  return mix(textureLoad(cleaned, q, 0), textureLoad(picture, q, 0), V.raw);
}

// How much of a wide sun a capsule leaves, seen from p. A thin thing far off hides only a strip of so wide a sun,
// so its shade is faint and broad; near to, it hides all of it. k: half over the tangent of the sun's half width
fn sunPast(p: vec3f, rd: vec3f, a: vec3f, b: vec3f, r: f32, k: f32) -> f32 {
  let ba = b - a;
  let oa = p - a;
  let oad = dot(oa, rd);
  let dba = dot(rd, ba);
  let baba = dot(ba, ba);
  let oaba = dot(oa, ba);
  let den = max(baba - dba * dba, 1e-7);
  let t = max((-oad * baba + dba * oaba) / den, 0.0001);
  let h = clamp((oaba - oad * dba) / den, 0.0, 1.0);
  let x = length(a + ba * h - p - rd * t) / t; // how far off the ray's line it is, as the ray sees it
  let thick = r / t;
  let wide = 0.5 / k;
  let edge = 1.0 - smoothstep(abs(thick - wide), thick + wide, x);
  return 1.0 - edge * min(1.0, 1.27 * thick / wide);
}
// and how much of the sky about n
fn skyPast(p: vec3f, n: vec3f, a: vec3f, b: vec3f, r: f32) -> f32 {
  let ba = b - a;
  let pa = p - a;
  let h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
  let d = pa - h * ba;
  let l = max(length(d), r * 0.6);
  let o = clamp(1.0 - max(0.0, dot(-d, n)) * r * r / (l * l * l), 0.0, 1.0);
  return sqrt(o * o * o);
}

// The tile as it is to be shown, once a sample: the cleaned picture and the gathered one, mixed as the samples
// say. (Showing reads this, filtered by the graphics card, and not the two of them four times each a pixel)
@fragment
fn blend(@builtin(position) at: vec4f) -> @location(0) vec4f {
  return texel(vec2i(at.xy));
}

// where a point of the screen is, in the picture's own axes (across and up it)
fn placed(px: vec2f) -> vec2f {
  // (the picture may be turned: by a third of a turn, the floors of another way up are the floors)
  let off = vec2f(px.x - 0.5 * V.screen.x, 0.5 * V.screen.y - px.y) / V.scale;
  return vec2f(off.x * V.turn.x + off.y * V.turn.y, off.y * V.turn.x - off.x * V.turn.y) + V.centre;
}

// The people's shade on the pile, at half the screen's size each way: it is soft (the sun is wide), so a
// quarter of the pixels do, smoothed back up. How much of the sun, and of the rest, each pixel keeps. Only the
// parts of a figure that cast much shade are asked: the body, the head, the legs
@fragment
fn shade(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let world = placed(at.xy * 2.0);
  let extent = V.period * vec2f(sqrt(2.0), sqrt(6.0));
  let uv = vec2f(world.x, -world.y) / extent;
  let size = vec2i(V.tile);
  let face = textureLoad(faces, ((vec2i(floor(uv * V.tile)) % size) + size) % size, 0);
  let square = vec2u(fract(uv) * V.grid.xy);
  let first = (square.y * u32(V.grid.x) + square.x) * SLOTS;
  if (nearby[first] == 0u || face.w < 0.0) { return vec4f(1.0); }
  let across = vec3f(1.0, 0.0, -1.0) / sqrt(2.0);
  let up = vec3f(-1.0, 2.0, -1.0) / sqrt(6.0);
  let eye = vec3f(1.0) / sqrt(3.0);
  let n = vec3f(dot(face.xyz, across), dot(face.xyz, up), dot(face.xyz, eye));
  let here = vec3f(world, V.sunTone.w - face.w) + n * 0.003;
  var parts = array<u32, 6>(0u, 2u, 4u, 5u, 10u, 11u); // (torso, head, thighs, shins)
  var sun = 1.0;
  var sky = 1.0;
  for (var slot = 0u; slot < SLOTS; slot++) {
    let who = nearby[first + slot];
    if (who == 0u) { break; }
    let base = (who - 1u) * (HEAD + 2u * u32(V.grid.w));
    let bound = bodies[base + 1u];
    // the nearest of the figure's likenesses, tile after tile
    let d = here.xy - bound.xy;
    let q = vec3f(bound.xy + d - round(d / extent) * extent, here.z);
    let off = distance(q, bound.xyz) / (bound.w + 0.4);
    if (off > 1.0) { continue; }
    var itsSun = 1.0;
    var itsSky = 1.0;
    for (var k = 0; k < 6; k++) {
      let m = parts[k];
      let a = bodies[base + HEAD + m * 2u];
      let b = bodies[base + HEAD + m * 2u + 1u];
      if (a.w <= 0.0) { continue; }
      itsSun *= sunPast(q, V.sun.xyz, a.xyz, b.xyz, a.w, V.sun.w);
      itsSky *= skyPast(q, n, a.xyz, b.xyz, a.w);
    }
    // (its shade is not looked for beyond a way off, and fades out before that)
    let fade = 1.0 - smoothstep(0.55, 1.0, off);
    sun *= mix(1.0, itsSun, fade);
    sky *= mix(1.0, itsSky, fade);
  }
  return vec4f(sun, sky, 1.0, 1.0);
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let world = placed(at.xy);
  let extent = V.period * vec2f(sqrt(2.0), sqrt(6.0));
  let uv = vec2f(world.x, -world.y) / extent;
  let both = textureSampleLevel(ready, round_, uv, 0.0);
  var c = both.rgb;

  // the people's shade: of the sun's own light (the picture keeps how much of it is that), and of the rest
  if (V.grid.z > 0.5 && V.turn.z > 0.5) {
    let kept = textureSampleLevel(shaded, smooth_, at.xy / V.screen, 0.0);
    let direct = min(V.clay.rgb * V.sunTone.rgb * both.a, c);
    c = (c - direct) * mix(1.0, kept.g, V.clay.w) + direct * mix(1.0, kept.r, V.clay.w);
  }

  // a soft shoulder, then the screen's curve
  c = c * V.exposure;
  c = c * (1.0 + c * 0.12) / (1.0 + c * 0.55);
  c = pow(clamp(c, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
  let grain = fract(sin(dot(at.xy + V.time * 61.0, vec2f(12.9898, 78.233))) * 43758.5453) - 0.5;
  return vec4f(c + grain * V.grain, 1.0);
}
`,ho=`// The people, drawn over the tile: every capsule of every figure as a small rectangle of the screen, in which
// each pixel finds where its ray meets the capsule. They are behind whatever of the pile is nearer the eye (the
// guide picture knows how far off the pile is), and they are lit by what the tile says of the ground they are
// on: how much of the sun reaches it, and how much other light there is about.
struct View {
  screen: vec2f,
  tile: vec2f,
  centre: vec2f,
  scale: f32,
  period: f32,
  exposure: f32,
  grain: f32,
  time: f32,
  raw: f32,
  sun: vec4f,
  sunTone: vec4f,
  clay: vec4f,
  grid: vec4f,
  copies: vec4f,
  turn: vec4f,
}
@group(0) @binding(0) var<uniform> V: View;
@group(0) @binding(1) var picture: texture_2d<f32>;
@group(0) @binding(2) var cleaned: texture_2d<f32>;
@group(0) @binding(3) var faces: texture_2d<f32>;
@group(0) @binding(4) var<storage, read> bodies: array<vec4f>;

const HEAD = 3u;

struct Drawn {
  @builtin(position) pos: vec4f,
  @location(0) @interpolate(flat) which: vec2u, // the figure's first number, and the capsule's
  @location(1) @interpolate(flat) shift: vec2f, // which likeness of the tile this one is in
  @location(2) @interpolate(flat) about: vec4f, // the light about it that is not the sun's; w: how much of the sun reaches it
}

fn texel(p: vec2i) -> vec4f {
  let size = vec2i(V.tile);
  let q = ((p % size) + size) % size;
  return mix(textureLoad(cleaned, q, 0), textureLoad(picture, q, 0), V.raw);
}

@vertex
fn vert(@builtin(vertex_index) v: u32, @builtin(instance_index) inst: u32) -> Drawn {
  var o: Drawn;
  let caps = u32(V.grid.w);
  let each = u32(V.grid.z) * caps;
  let copy = inst / each;
  let base = ((inst % each) / caps) * (HEAD + 2u * caps);
  let cap = base + HEAD + (inst % caps) * 2u;
  let a = bodies[cap];
  let b = bodies[cap + 1u];
  let extent = V.period * vec2f(sqrt(2.0), sqrt(6.0));
  let across = u32(V.copies.x);
  o.which = vec2u(base, cap);
  o.shift = (vec2f(f32(copy % across), f32(copy / across)) + V.copies.zw) * extent;
  if (a.w <= 0.0) {
    o.pos = vec4f(2.0, 2.0, 2.0, 1.0);
    return o;
  }
  let corner = vec2f(f32(v & 1u), f32((v >> 1u) & 1u));
  let pad = a.w + 1.5 / V.scale;
  let at = mix(min(a.xy, b.xy) - pad, max(a.xy, b.xy) + pad, corner) + o.shift;
  let rel = at - V.centre;
  o.pos = vec4f(vec2f(rel.x * V.turn.x - rel.y * V.turn.y, rel.x * V.turn.y + rel.y * V.turn.x) * V.scale / (0.5 * V.screen), 0.5, 1.0);

  // the light on the ground it is on: a few pixels of the tile about that spot
  let head = bodies[base];
  let spot = vec2i(floor(vec2f(head.x, -head.y) / extent * V.tile));
  var lit = vec4f(0.0);
  var taps = array<vec2i, 5>(vec2i(0, 0), vec2i(7, 3), vec2i(-7, -3), vec2i(-3, 7), vec2i(3, -7));
  for (var j = 0; j < 5; j++) {
    lit += texel(spot + taps[j]) * 0.2;
  }
  let reaches = select(0.7, clamp(lit.a / max(head.z, 1e-3), 0.0, 1.0), head.z > 0.08);
  o.about = vec4f(max(lit.rgb / V.clay.rgb - V.sunTone.rgb * lit.a, vec3f(0.0)), reaches);
  return o;
}

// where a ray straight down the eye's way meets a capsule: how far toward the eye that is (or -1e9)
fn met(p: vec2f, a: vec3f, b: vec3f, r: f32) -> f32 {
  var z = -1e9;
  // the two round ends
  let da = p - a.xy;
  let ha = r * r - dot(da, da);
  if (ha > 0.0) { z = max(z, a.z + sqrt(ha)); }
  let db = p - b.xy;
  let hb = r * r - dot(db, db);
  if (hb > 0.0) { z = max(z, b.z + sqrt(hb)); }
  // the side
  let ba = b - a;
  let baba = dot(ba, ba);
  let oa = vec3f(da, 0.0); // the ray's start, taken level with a
  let k2 = baba - ba.z * ba.z;
  if (k2 > 1e-7) {
    let baoa = dot(ba, oa);
    let k1 = baoa * ba.z; // (the ray goes along -z)
    let k0 = baba * dot(oa, oa) - baoa * baoa - r * r * baba;
    let h = k1 * k1 - k2 * k0;
    if (h > 0.0) {
      let t = (k1 + sqrt(h)) / k2; // how far toward the eye from a's level
      let y = baoa + t * ba.z;
      if (y > 0.0 && y < baba) { z = max(z, a.z + t); }
    }
  }
  return z;
}

// How much of a wide sun a capsule leaves, seen from p. A thin thing far off hides only a strip of so wide a sun,
// so its shade is faint and broad; near to, it hides all of it. k: half over the tangent of the sun's half width
fn sunPast(p: vec3f, rd: vec3f, a: vec3f, b: vec3f, r: f32, k: f32) -> f32 {
  let ba = b - a;
  let oa = p - a;
  let oad = dot(oa, rd);
  let dba = dot(rd, ba);
  let baba = dot(ba, ba);
  let oaba = dot(oa, ba);
  let den = max(baba - dba * dba, 1e-7);
  let t = max((-oad * baba + dba * oaba) / den, 0.0001);
  let h = clamp((oaba - oad * dba) / den, 0.0, 1.0);
  let x = length(a + ba * h - p - rd * t) / t; // how far off the ray's line it is, as the ray sees it
  let thick = r / t;
  let wide = 0.5 / k;
  let edge = 1.0 - smoothstep(abs(thick - wide), thick + wide, x);
  return 1.0 - edge * min(1.0, 1.27 * thick / wide);
}

struct Paint {
  @location(0) tone: vec4f,
  @builtin(frag_depth) depth: f32,
}

@fragment
fn frag(d: Drawn) -> Paint {
  let caps = u32(V.grid.w);
  let a = bodies[d.which.y];
  let b = bodies[d.which.y + 1u];
  let off = vec2f(d.pos.x - 0.5 * V.screen.x, 0.5 * V.screen.y - d.pos.y) / V.scale;
  let world = vec2f(off.x * V.turn.x + off.y * V.turn.y, off.y * V.turn.x - off.x * V.turn.y) + V.centre;
  let p = world - d.shift;
  // how much of the pixel the capsule's outline covers
  let ba = b.xy - a.xy;
  let pa = p - a.xy;
  let out = length(pa - ba * clamp(dot(pa, ba) / max(dot(ba, ba), 1e-9), 0.0, 1.0)) - a.w;
  var cover = clamp(0.5 - out * V.scale, 0.0, 1.0);
  if (cover <= 0.0) { discard; }
  let r = a.w + max(out, 0.0) + 0.25 / V.scale;
  let z = met(p, a.xyz, b.xyz, r);
  if (z < -1e8) { discard; }
  let hit = vec3f(p, z);

  // is the pile in front of it here? Asked of the four pixels of the tile about this one, so that its edge is soft
  let extent = V.period * vec2f(sqrt(2.0), sqrt(6.0));
  let q = vec2f(world.x, -world.y) / extent * V.tile - 0.5;
  let size = vec2i(V.tile);
  let f = q - floor(q);
  var clear = 0.0;
  for (var j = 0; j < 4; j++) {
    let o = vec2i(j & 1, j >> 1);
    let face = textureLoad(faces, (((vec2i(floor(q)) + o) % size) + size) % size, 0);
    let w = mix(1.0 - f.x, f.x, f32(o.x)) * mix(1.0 - f.y, f.y, f32(o.y));
    clear += w * select(0.0, 1.0, face.w < 0.0 || z > V.sunTone.w - face.w - 0.012);
  }
  cover *= clear;
  if (cover < 0.02) { discard; }

  let h = clamp(dot(hit - a.xyz, b.xyz - a.xyz) / max(dot(b.xyz - a.xyz, b.xyz - a.xyz), 1e-9), 0.0, 1.0);
  let n = normalize(hit - a.xyz - (b.xyz - a.xyz) * h);
  // the sun, where the rest of the figure leaves it
  var sun = max(dot(n, V.sun.xyz), 0.0) * d.about.w;
  if (sun > 0.0) {
    for (var m = 0u; m < caps; m++) {
      let c = d.which.x + HEAD + m * 2u;
      let ca = bodies[c];
      if (c == d.which.y || ca.w <= 0.0) { continue; }
      sun *= sunPast(hit + n * 0.002, V.sun.xyz, ca.xyz, bodies[c + 1u].xyz, ca.w, V.sun.w);
    }
  }
  let ground = bodies[d.which.x + 2u].xyz;
  let light = V.sunTone.rgb * sun + d.about.rgb * (0.72 + 0.28 * dot(n, ground));
  // what it is made of: the suit (each figure its own), skin, socks, hair
  let suit = mix(vec3f(0.13, 0.022, 0.045), vec3f(0.2, 0.04, 0.07), bodies[d.which.x].w);
  var made = suit;
  if (b.w > 3.5) { made = vec3f(0.035, 0.035, 0.04); } else if (b.w > 2.5) { made = vec3f(0.03, 0.016, 0.02); } else if (b.w > 1.5) { made = vec3f(0.8, 0.77, 0.74); } else if (b.w > 0.5) { made = vec3f(0.72, 0.5, 0.42); }
  var c = made * light * V.exposure;
  // (a phone's screen shines of itself)
  if (b.w > 4.5) { c = vec3f(0.72, 0.92, 1.0) * 1.35; }
  c = c * (1.0 + c * 0.12) / (1.0 + c * 0.55);
  c = pow(clamp(c, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
  let grain = fract(sin(dot(d.pos.xy + V.time * 61.0, vec2f(12.9898, 78.233))) * 43758.5453) - 0.5;
  var paint: Paint;
  paint.tone = vec4f(c + grain * V.grain, cover);
  paint.depth = clamp(0.5 - z / 128.0, 0.0, 1.0);
  return paint;
}
`,on=48,zn={sun:.35,sunTone:"#ff9e6e",skyHigh:"#4a5580",skyLow:"#251d3a",sky:.4,exposure:1.8,glow:.6,glowPower:14},sn=128,uo=n=>n<sn&&(n<=4||(n&n-1)===0||n%3===0&&(n/3&n/3-1)===0),U={...Pn,steps:9,turns:12,small:.5,onTop:1,onRight:.4,onLeft:0,sunWide:50,sun:2.9,sunTone:"#ffe5bd",skyHigh:"#c99fd6",skyLow:"#5a3c72",sky:.64,clay:"#e8aea6",glow:.35,glowTone:"#ffb066",glowPower:9,gold:.13,polish:1,metalTone:"#e8c27e",blur:.06,shine:3,...jn,onWay:4,shade:.85,exposure:1,grain:.02,zoom:1,drift:.5,res:2048,samples:400,smooth:!0,clean:!0,faces:!1},po={P:[4,16,2],seed:[1,999,1],rough:[0,4,.05],stairs:[0,1,.01],pleats:[0,1,.01],fans:[0,1,.01],cubes:[0,1,.01],arches:[0,1,.01],flights:[0,.5,.01],long:[2,8,1],passages:[0,1,.01],path:[0,1,1],pairs:[0,1,.01],walkers:[0,1,.01],sitters:[0,1,.01],tall:[.2,.8,.01],pace:[.5,4,.05],shade:[0,1,.01],steps:[2,24,1],turns:[2,32,1],small:[.2,.8,.01],onTop:[0,1,.01],onRight:[0,1,.01],onLeft:[0,1,.01],sunWide:[0,120,1],sun:[0,8,.05],sky:[0,3,.01],glow:[0,1,.01],glowPower:[0,12,.1],gold:[0,.5,.01],onWay:[0,8,1],polish:[0,1,.01],blur:[0,.6,.01],shine:[0,4,.05],exposure:[.2,3,.01],grain:[0,.2,.005],zoom:[.25,4,.01],drift:[-2,2,.5],res:[512,4096,256],samples:[16,2e3,16]},go=new Set(["P","seed","rough","stairs","pleats","fans","cubes","arches","flights","long","passages","pairs","path"]),mo=async({wrap:n,canvas:o})=>{const t=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!t)throw new Error("WebGPU is not available");const d=t.features.has("timestamp-query"),u=await t.requestDevice({requiredFeatures:d?["timestamp-query"]:[]}),y=o.getContext("webgpu"),r=navigator.gpu.getPreferredCanvasFormat();y.configure({device:u,format:r,alphaMode:"opaque"});const M=S=>u.createShaderModule({code:S}),L=(S,F,oe)=>u.createRenderPipeline({layout:"auto",vertex:{module:S,entryPoint:"vert"},fragment:{module:S,entryPoint:F,targets:[{format:oe}]}}),A=M($n),v=L(A,"frag","rgba32float"),I=L(A,"guide","rgba16float"),H=L(M(lo),"frag","rgba16float"),O=M(fo),ce=r,D=u.createRenderPipeline({layout:"auto",vertex:{module:O,entryPoint:"vert"},fragment:{module:O,entryPoint:"frag",targets:[{format:ce}]},multisample:{count:4},depthStencil:{format:"depth24plus",depthWriteEnabled:!1,depthCompare:"always"}}),ee=u.createRenderPipeline({layout:"auto",vertex:{module:O,entryPoint:"vert"},fragment:{module:O,entryPoint:"shade",targets:[{format:"rgba8unorm"}]}}),N=u.createSampler({magFilter:"linear",minFilter:"linear"}),se=u.createRenderPipeline({layout:"auto",vertex:{module:O,entryPoint:"vert"},fragment:{module:O,entryPoint:"blend",targets:[{format:"rgba16float"}]}}),Y=u.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"repeat",addressModeV:"repeat"});let V=null,X=[],W="";const J=(S,F)=>u.createBindGroup({layout:S.getBindGroupLayout(0),entries:Object.entries(F).map(([oe,fe])=>({binding:+oe,resource:fe instanceof GPUTexture?fe.createView():fe instanceof GPUSampler?fe:{buffer:fe}}))}),ae=M(ho),re=u.createRenderPipeline({layout:"auto",vertex:{module:ae,entryPoint:"vert"},fragment:{module:ae,entryPoint:"frag",targets:[{format:ce}]},primitive:{topology:"triangle-strip"},multisample:{count:4,alphaToCoverageEnabled:!0},depthStencil:{format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"}}),ye=S=>u.createBuffer({size:S,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),le=ye(160),te=ye(144),P=S=>u.createBuffer({size:S,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),E=new Float32Array(En*kt*4),B=new Uint32Array(7168*zt),c=P(E.byteLength),e=P(B.byteLength),s=[ye(16),ye(16)],a=d?u.createQuerySet({type:"timestamp",count:2}):null,h=u.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),l=u.createBuffer({size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),g=d?u.createQuerySet({type:"timestamp",count:2}):null,f=u.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),w=u.createBuffer({size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});let m=!1;const p=(S,...F)=>u.createBindGroup({layout:S.getBindGroupLayout(0),entries:F.map((oe,fe)=>({binding:fe,resource:oe instanceof GPUTexture?oe.createView():{buffer:oe}}))});let x=yn(U),k=null,R=[],b=null,q=null,Z=[],$=[],Te=null,we=[],ve=null,_e=[],Ye=[],ke=[],ie=null,Pe=[0,0];const pe={hold:-1,frame:0,samples:0,pause:!1,rows:0,spent:0,interval:0,people:0,dropped:0,shown:0,skip:{people:!1,shade:!1},rebuilt:0};let T=0,G="trace",z=0,_=-1,C=!0;const K={trace:1/8,first:1/8,second:1/8},ne=S=>Math.max(8,Math.round(Pe[1]*K[S])),de=()=>ke=so(x,{...U,onWay:U.onWay},U.steps,U.turns,on,U.small),j=()=>(T=0,G="trace",z=0,_=-1,C=!0,de()),ge=()=>{x=yn(U),k?.destroy(),k=u.createBuffer({size:x.data.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),u.queue.writeBuffer(k,0,x.data);const S=Math.round(U.res),F=2*Math.round(U.res*Math.sqrt(3)/2);if(S!==Pe[0]){[...R,...Z,b,q,ie?.tone,ie?.depth].forEach(fe=>fe?.destroy()),ie=null;const oe=fe=>u.createTexture({size:[S,F],format:fe,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});R=[oe("rgba32float"),oe("rgba32float")],[b,q,...Z]=[0,1,2,3].map(()=>oe("rgba16float")),Pe=[S,F],we=R.map(fe=>p(H,s[0],fe,b)),ve=p(H,s[1],q,b),_e=[],V?.destroy(),V=u.createTexture({size:[S,F],format:"rgba16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),X=[0,1,2,3].map(fe=>J(se,{0:te,1:R[fe>>1],2:Z[fe&1]})),W="",Ye=[0,1,2,3].map(fe=>p(re,te,R[fe>>1],Z[fe&1],b,c))}$=R.map((oe,fe)=>p(v,le,k,R[1-fe])),Te=p(I,le,k),j()};ge();const be=(S,F=1)=>new Wn(S).toArray().map(oe=>oe*F),qe=()=>{const S=[U.onRight,U.onTop,U.onLeft],F=Math.hypot(...S)||1;return S.map(oe=>oe/F)},Ue=()=>{const S=qe(),F=1;u.queue.writeBuffer(le,0,new Float32Array([...Pe,x.P,T,x.high,U.steps,U.turns,U.small,...S.map(oe=>oe/F),U.sunWide/2*Math.PI/180,...be(U.sunTone,U.sun),0,...be(U.skyHigh,U.sky),0,...be(U.skyLow,U.sky),0,...be(U.clay),U.faces?U.probe??1:0,...be(U.glowTone,U.glowPower),U.glow,...be(U.metalTone),U.blur,U.gold,U.polish,U.seed*2654435761%4294967296,U.shine]))},xe=[0,0],Q={angle:0,aim:0,follow:-1,zoomAim:-1,zoomBefore:1,time:performance.now()};let Je=!1,Ze=0;const je=()=>U.zoom*Pe[0]/(x.P*Math.SQRT2),Ie=(S,F)=>[S*Math.cos(Q.angle)+F*Math.sin(Q.angle),F*Math.cos(Q.angle)-S*Math.sin(Q.angle)],Fe=()=>{Q.follow>=0&&(Q.zoomAim=Q.zoomBefore),Q.follow=-1},Qe=S=>(Je=!0,Ze=0,o.style.cursor="grabbing",void 0),lt=S=>{Je&&Ze<5&&S.target===o&&Vt(S),Je=!1,o.style.cursor="grab"};let He=[0,0];const Vt=S=>{const F=o.getBoundingClientRect(),oe=o.width/o.clientWidth,[fe,Be]=Ie(((S.clientX-F.left)*oe-o.width/2)/je(),(o.height/2-(S.clientY-F.top)*oe)/je()),ut=[He[0]+fe,He[1]+Be],We=[x.P*Math.SQRT2,x.P*Math.sqrt(6)];let ot=-1,st=1/0;for(let $e=0;$e<pe.people;$e++){const pt=$e*kt*4;let at=ut[0]-E[pt+4],xt=ut[1]-E[pt+5];at-=Math.round(at/We[0])*We[0],xt-=Math.round(xt/We[1])*We[1];const rt=Math.hypot(at,xt);rt<E[pt+7]*1.4+.08&&rt<st&&(ot=$e>>1,st=rt)}if(ot<0)return Fe();Q.follow<0&&(Q.zoomBefore=U.zoom),Q.follow=ot,Q.zoomAim=Math.max(Q.zoomBefore,2.2),Xe.style.opacity="0"},De=S=>{if(!Je||(Ze+=Math.abs(S.movementX)+Math.abs(S.movementY),Ze<5))return;Fe();const F=o.width/o.clientWidth/je(),[oe,fe]=Ie(S.movementX*F,-S.movementY*F);xe[0]-=oe,xe[1]-=fe},ft=S=>{S.preventDefault(),U.zoom=Math.min(4,Math.max(.25,U.zoom*Math.exp(-S.deltaY*.0015))),Q.zoomAim=-1,Ge.controllersRecursive().forEach(F=>F.updateDisplay())};o.addEventListener("pointerdown",Qe),window.addEventListener("pointerup",lt),window.addEventListener("pointermove",De),o.addEventListener("wheel",ft,{passive:!1});const ht=S=>{S.target?.tagName!=="INPUT"&&(S.code==="KeyT"&&(Q.aim+=2*Math.PI/3,Xe.style.opacity="0"),S.code==="Escape"&&Fe())};window.addEventListener("keydown",ht);const Xe=document.createElement("div");Xe.textContent="click someone to go with them · T turns the world",Xe.style.cssText="position:fixed;left:0;right:0;bottom:max(18px, env(safe-area-inset-bottom, 0px));text-align:center;font:12px/1.4 system-ui,sans-serif;letter-spacing:0.04em;color:rgba(70,35,45,0.6);pointer-events:none;transition:opacity 1.2s",o.after(Xe),setTimeout(()=>Xe.style.opacity="0",9e3);const Ge=new Ln({title:"stairs"});Ge.close();for(const S of Object.keys(U)){const F=typeof U[S]=="boolean"?Ge.add(U,S):typeof U[S]=="string"?Ge.addColor(U,S):Ge.add(U,S,...po[S]);go.has(S)||S==="res"?F.onFinishChange(ge):["walkers","sitters","pace","tall","onWay"].includes(S)?F.onChange(de):["exposure","grain","zoom","drift","samples","smooth","clean","shade"].includes(S)||F.onChange(j)}Ge.add({another:()=>(U.seed=1+Math.floor(Math.random()*998),Ge.controllersRecursive().forEach(S=>S.updateDisplay()),ge())},"another"),Ge.add({turn:()=>Q.aim+=2*Math.PI/3},"turn");const Kt=Object.fromEntries(Object.keys(zn).map(S=>[S,U[S]])),Ot=S=>(Object.assign(U,S),Ge.controllersRecursive().forEach(F=>F.updateDisplay()),j());Ge.add({dusk:()=>Ot(zn)},"dusk"),Ge.add({day:()=>Ot(Kt)},"day");const dt=new Dn;dt.dom.style.cssText="position:fixed;top:0;left:0",o.after(dt.dom),Object.assign(window,{__stairs:{look:U,state:pe,rebuild:ge,refresh:j,world:()=>x,device:u,centre:xe,eye:Q,bodies:()=>E,people:()=>ke,view:()=>({middle:He,scale:je(),width:o.width,height:o.height,client:o.clientWidth})}});let Ke=!1,yt=!1;const wt=(S,F,oe,fe,Be,ut=!1)=>{yt=ut&&!!a&&!Ke;const We=S.beginRenderPass({colorAttachments:[{view:F.createView(),loadOp:"load",storeOp:"store"}],...yt?{timestampWrites:{querySet:a,beginningOfPassWriteIndex:0,endOfPassWriteIndex:1}}:{}});We.setPipeline(oe),We.setBindGroup(0,fe),We.setScissorRect(0,z,Pe[0],Be),We.draw(3),We.end()},cn=(S,F)=>{const oe=F?Pe[1]-z:Math.min(Pe[1]-z,ne(G));if(ln=oe===ne(G),Jt=G,G==="trace")Ue(),wt(S,R[T&1],v,$[T&1],oe,!F);else{const fe=T<8?3:T<32?2:1;u.queue.writeBuffer(s[G==="first"?0:1],0,new Float32Array([...Pe,x.P,G==="first"?fe:1])),G==="first"?wt(S,q,H,we[T-1&1],oe,!F):wt(S,Z[_<0?0:1-_],H,ve,oe,!F)}z+=oe,!(z<Pe[1])&&(z=0,G==="trace"?(T++,G=U.clean&&uo(T)?"first":"trace"):G==="first"?G="second":(_=_<0?0:1-_,G="trace"))},In=()=>.6*(T>=sn?.5:1),St=[];let Rt=0,_t=16.7,ln=!1,fn=!1,Jt="trace";const hn=(S,F)=>K[S]=Math.min(1,Math.max(.002,K[S]*F));n.render=({playhead:S})=>{if(pe.pause)return;const F=pe.hold>=0?pe.hold:S,oe=performance.now();oe-Rt<250&&(St.push(oe-Rt),St.length>60&&St.shift(),_t=Math.min(34,Math.max(6,[...St].sort((me,Ve)=>me-Ve)[Math.floor(St.length*.2)]))),!a&&fn&&oe-Rt<250&&hn(Jt,oe-Rt>_t*1.5?.8:1.01),Rt=oe;let fe=!1;yt=!1;const Be=u.createCommandEncoder();if(C){Ue(),wt(Be,b,I,Te,Pe[1]);do cn(Be,!0);while(G!=="trace");C=!1}else(G!=="trace"||T<U.samples)&&(cn(Be,!U.smooth),fe=U.smooth);const ut=F*U.drift*x.P*2,We=U.clean&&_>=0&&!U.faces?Math.min(T/sn,1):1,ot=qe(),st=[x.P*4,Math.round(x.P*4*Math.sqrt(3))],$e=U.faces?0:co(ke,F,{tall:U.tall,steps:U.steps,turns:U.turns,P:x.P,sun:ot},E,B,st[0],st[1]),pt=Math.min(.1,(oe-Q.time)/1e3);Q.time=oe;const at=[ut/Math.SQRT2,-ut*Math.sqrt(1.5)];if(Q.follow>=0&&Q.follow*2+1<$e){const me=[x.P*Math.SQRT2,x.P*Math.sqrt(6)];let Ve=[0,0],et=1/0;for(const Gn of[Q.follow*2,Q.follow*2+1]){const gn=Gn*kt*4;let Ut=E[gn+4]-(xe[0]+at[0]),It=E[gn+5]-(xe[1]+at[1]);Ut-=Math.round(Ut/me[0])*me[0],It-=Math.round(It/me[1])*me[1],Math.hypot(Ut,It)<et&&(et=Math.hypot(Ut,It),Ve=[Ut,It])}const it=1-Math.exp(-pt*4);xe[0]+=Ve[0]*it,xe[1]+=Ve[1]*it;const qt=Q.follow*2*kt*4,_n=Math.atan2(E[qt+9],E[qt+8]);let en=Math.PI/2-_n;en+=Math.round((Q.aim-en)/(2*Math.PI))*2*Math.PI,Q.aim=en}Q.angle+=(Q.aim-Q.angle)*(1-Math.exp(-pt*3.5)),Q.zoomAim>0&&(U.zoom+=(Q.zoomAim-U.zoom)*(1-Math.exp(-pt*3)),Math.abs(Q.zoomAim-U.zoom)<.002&&(Q.zoomAim=-1));const xt=[xe[0]+at[0],xe[1]+at[1]];He=xt,$e&&(u.queue.writeBuffer(c,0,E,0,$e*kt*4),u.queue.writeBuffer(e,0,B,0,st[0]*st[1]*zt)),pe.people=$e,pe.dropped=nn.dropped;const rt=[x.P*Math.SQRT2,x.P*Math.sqrt(6)],Oe={size:[o.width,o.height],middle:xt,scale:je(),grain:U.grain},Gt=[1,1].map(()=>Math.hypot(Oe.size[0],Oe.size[1])/Oe.scale),Bn=[Math.floor((Oe.middle[0]-Gt[0]/2)/rt[0])-2,Math.floor((Oe.middle[1]-Gt[1]/2)/rt[1])-1],Zt=[Math.ceil(Gt[0]/rt[0])+4,Math.ceil(Gt[1]/rt[1])+4],jt=(me,Ve)=>me[0]*Ve[0]+me[1]*Ve[1]+me[2]*Ve[2],On=Math.floor(F*on*60)%997;if(u.queue.writeBuffer(te,0,new Float32Array([...Oe.size,...Pe,...Oe.middle,Oe.scale,x.P,U.exposure,Oe.grain,On,We,jt(ot,[Math.SQRT1_2,0,-Math.SQRT1_2]),jt(ot,[-1,2,-1])/Math.sqrt(6),jt(ot,[1,1,1])/Math.sqrt(3),.5/Math.tan(Math.max(U.sunWide,4)*.5*(Math.PI/180)),...be(U.sunTone,U.sun),(x.high+3)/Math.sqrt(3),...be(U.clay),U.shade,...st,$e,Nt,...Zt,...Bn,Math.cos(Q.angle),Math.sin(Q.angle),pe.skip.shade||U.shade<=0?0:1,0])),!ie||ie.w!==Oe.size[0]||ie.h!==Oe.size[1]||!_e.length){ie?.tone.destroy(),ie?.depth.destroy(),ie?.shade.destroy();const me=et=>u.createTexture({size:Oe.size,format:et,sampleCount:4,usage:GPUTextureUsage.RENDER_ATTACHMENT}),Ve=u.createTexture({size:Oe.size.map(et=>Math.ceil(et/2)),format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});_e=[J(D,{0:te,6:Ve,7:N,8:V,9:Y})],ie={w:Oe.size[0],h:Oe.size[1],tone:me(ce),depth:me("depth24plus"),shade:Ve,groups:_e,shadeGroup:J(ee,{0:te,3:b,4:c,5:e})}}const Ht=(T+1&1)<<1|Math.max(_,0),dn=`${Ht} ${T} ${_} ${We} ${pe.rebuilt}`;if(dn!==W){W=dn;const me=Be.beginRenderPass({colorAttachments:[{view:V.createView(),loadOp:"clear",storeOp:"store"}]});me.setPipeline(se),me.setBindGroup(0,X[Ht]),me.draw(3),me.end()}if($e&&!pe.skip.shade&&U.shade>0){const me=Be.beginRenderPass({colorAttachments:[{view:ie.shade.createView(),loadOp:"clear",clearValue:[1,1,1,1],storeOp:"store"}]});me.setPipeline(ee),me.setBindGroup(0,ie.shadeGroup),me.draw(3),me.end()}const gt=Be.beginRenderPass({colorAttachments:[{view:ie.tone.createView(),resolveTarget:y.getCurrentTexture().createView(),loadOp:"clear",storeOp:"discard"}],depthStencilAttachment:{view:ie.depth.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"discard"},...g&&!m&&pe.frame%20===0?{timestampWrites:{querySet:g,beginningOfPassWriteIndex:0,endOfPassWriteIndex:1}}:{}});gt.setPipeline(D),gt.setBindGroup(0,_e[0]),gt.draw(3),$e&&!pe.skip.people&&(gt.setPipeline(re),gt.setBindGroup(0,Ye[Ht]),gt.draw(4,$e*Nt*Zt[0]*Zt[1])),gt.end();const un=!!g&&!m&&pe.frame%20===0;un&&(Be.resolveQuerySet(g,0,2,f,0),Be.copyBufferToBuffer(f,0,w,0,16));const pn=fe&&yt;if(pn&&(Be.resolveQuerySet(a,0,2,h,0),Be.copyBufferToBuffer(h,0,l,0,16)),u.queue.submit([Be.finish()]),fn=fe,un&&(m=!0,w.mapAsync(GPUMapMode.READ).then(()=>{const me=new BigInt64Array(w.getMappedRange()),Ve=Number(me[1]-me[0])/1e6;pe.shown=pe.shown?pe.shown*.85+Ve*.15:Ve,w.unmap(),m=!1},()=>m=!1)),pn){Ke=!0;const[me,Ve]=[ln,Jt];l.mapAsync(GPUMapMode.READ).then(()=>{const et=new BigInt64Array(l.getMappedRange()),it=Number(et[1]-et[0])/1e6;if(l.unmap(),Ke=!1,!(it>0)||it>500)return;pe.spent=it;const qt=_t*In();(me||it>qt)&&hn(Ve,Math.min(1.15,Math.max(.6,1+.5*(qt/it-1))))},()=>Ke=!1)}pe.interval=_t,dt.update(),pe.frame++,pe.samples=T,pe.rows=ne("trace")},n.unload=()=>{o.removeEventListener("pointerdown",Qe),window.removeEventListener("pointerup",lt),window.removeEventListener("pointermove",De),window.removeEventListener("keydown",ht),Xe.remove(),o.removeEventListener("wheel",ft),Ge.destroy(),dt.dom.remove(),u.destroy()}},yo={mode:"webgpu",pixelRatio:window.devicePixelRatio,animate:!0,duration:on*1e3,exportFps:60,framesFormat:["webm"]};Cn(mo,yo);
