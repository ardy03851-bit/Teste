import{a as pn,V as Z,b as fa,L as Ln,c as ba,F as ha,T as pa,R as Cn,d as Wn,e as da,M as mn,f as ua,g as Ht,C as Rt,S as mt,E as ga,h as Ce,G as In,B as Vn,i as Fn,j as vn,P as Yn,k as Kn,l as pt,m as ma,D as va,n as wa,o as ya,p as xa,q as ka,r as Fa,A as za,s as An,t as an,U as Aa,u as Sa,v as Pa,w as Da,x as Zt,y as ja,Q as ge,z as Ta,H as Ma,N as qa,I as _t,O as Ea}from"./OrbitControls-BgVxWb4S.js";import{s as Ra,a as La,S as Ga,g as Oa,f as Ba}from"./show-IqgulorF.js";import{G as Ca}from"./GLTFLoader-OHdm6szW.js";import{m as Un}from"./figure-DMyicSh8.js";const Wa=""+new URL("akella3-B1nJLO4E.glb",import.meta.url).href,Ia=5.667,Va=7.567,Ka=8.433,Ua=9.933,Ha=10.567,_a=11.233,Ja=15.1,Na=17.8,$a=18.783,Qa=19.8,Xa=24.2,Ya=26.367,Za=30.133,eo=30.233,to=33.6,no=33.967,ao=36.933,oo=35.833,ro=36.933,so=38.867,io=40.2,co={hit:Ia,look:Va,toBall:Ka,pick:Ua,grab:Ha,toSpot:_a,ack:Ja,stand:Na,toss:$a,caught:Qa,curious:Xa,toGlass0:Ya,toGlass1:Za,press:eo,leave:to,back0:no,back1:ao,glance:oo,turn2:ro,throw0:so,throw:39.2,after:io},lo=""+new URL("GV Echo-Dsi2GtMk.fbx",import.meta.url).href,fo=""+new URL("Look Over Shoulder Mixamo-2e0W8B1B.fbx",import.meta.url).href,bo=""+new URL("Looking Around Mixamo-CkgM9NNP.fbx",import.meta.url).href,ho=""+new URL("Petting Mixamo-C_DAC7Ht.fbx",import.meta.url).href,po=""+new URL("Picking Up Mixamo-DFdRrr11.fbx",import.meta.url).href,uo=""+new URL("Standard Walk-CloLHY5U.fbx",import.meta.url).href,go=""+new URL("Standing React Large Back (1)-zteXABun.fbx",import.meta.url).href,mo=""+new URL("Throw-C7kRinYz.fbx",import.meta.url).href,vo=""+new URL("Throwing-BubLB8Bv.fbx",import.meta.url).href,wo=""+new URL("Walking Turn 180-VJfYKy05.fbx",import.meta.url).href;var At=Uint8Array,cn=Uint16Array,yo=Int32Array,Zn=new At([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ea=new At([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xo=new At([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ta=function(l,e){for(var t=new cn(31),a=0;a<31;++a)t[a]=e+=1<<l[a-1];for(var n=new yo(t[30]),a=1;a<30;++a)for(var o=t[a];o<t[a+1];++o)n[o]=o-t[a]<<5|a;return{b:t,r:n}},na=ta(Zn,2),aa=na.b,ko=na.r;aa[28]=258,ko[258]=28;var Fo=ta(ea,0),zo=Fo.b,Gn=new cn(32768);for(var Ke=0;Ke<32768;++Ke){var Kt=(Ke&43690)>>1|(Ke&21845)<<1;Kt=(Kt&52428)>>2|(Kt&13107)<<2,Kt=(Kt&61680)>>4|(Kt&3855)<<4,Gn[Ke]=((Kt&65280)>>8|(Kt&255)<<8)>>1}var hn=(function(l,e,t){for(var a=l.length,n=0,o=new cn(e);n<a;++n)l[n]&&++o[l[n]-1];var s=new cn(e);for(n=1;n<e;++n)s[n]=s[n-1]+o[n-1]<<1;var c;if(t){c=new cn(1<<e);var b=15-e;for(n=0;n<a;++n)if(l[n])for(var d=n<<4|l[n],u=e-l[n],f=s[l[n]-1]++<<u,m=f|(1<<u)-1;f<=m;++f)c[Gn[f]>>b]=d}else for(c=new cn(a),n=0;n<a;++n)l[n]&&(c[n]=Gn[s[l[n]-1]++]>>15-l[n]);return c}),un=new At(288);for(var Ke=0;Ke<144;++Ke)un[Ke]=8;for(var Ke=144;Ke<256;++Ke)un[Ke]=9;for(var Ke=256;Ke<280;++Ke)un[Ke]=7;for(var Ke=280;Ke<288;++Ke)un[Ke]=8;var oa=new At(32);for(var Ke=0;Ke<32;++Ke)oa[Ke]=5;var Ao=hn(un,9,1),So=hn(oa,5,1),Sn=function(l){for(var e=l[0],t=1;t<l.length;++t)l[t]>e&&(e=l[t]);return e},Tt=function(l,e,t){var a=e/8|0;return(l[a]|l[a+1]<<8)>>(e&7)&t},Pn=function(l,e){var t=e/8|0;return(l[t]|l[t+1]<<8|l[t+2]<<16)>>(e&7)},Po=function(l){return(l+7)/8|0},Do=function(l,e,t){return(t==null||t>l.length)&&(t=l.length),new At(l.subarray(e,t))},jo=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Mt=function(l,e,t){var a=new Error(e||jo[l]);if(a.code=l,Error.captureStackTrace&&Error.captureStackTrace(a,Mt),!t)throw a;return a},To=function(l,e,t,a){var n=l.length,o=0;if(!n||e.f&&!e.l)return t||new At(0);var s=!t,c=s||e.i!=2,b=e.i;s&&(t=new At(n*3));var d=function(vt){var Je=t.length;if(vt>Je){var Gt=new At(Math.max(Je*2,vt));Gt.set(t),t=Gt}},u=e.f||0,f=e.p||0,m=e.b||0,v=e.l,A=e.d,B=e.m,I=e.n,D=n*8;do{if(!v){u=Tt(l,f,1);var j=Tt(l,f+1,3);if(f+=3,j)if(j==1)v=Ao,A=So,B=9,I=5;else if(j==2){var ie=Tt(l,f,31)+257,H=Tt(l,f+10,15)+4,T=ie+Tt(l,f+5,31)+1;f+=14;for(var h=new At(T),G=new At(19),ae=0;ae<H;++ae)G[xo[ae]]=Tt(l,f+ae*3,7);f+=H*3;for(var Ae=Sn(G),We=(1<<Ae)-1,Me=hn(G,Ae,1),ae=0;ae<T;){var we=Me[Tt(l,f,We)];f+=we&15;var q=we>>4;if(q<16)h[ae++]=q;else{var Se=0,Pe=0;for(q==16?(Pe=3+Tt(l,f,3),f+=2,Se=h[ae-1]):q==17?(Pe=3+Tt(l,f,7),f+=3):q==18&&(Pe=11+Tt(l,f,127),f+=7);Pe--;)h[ae++]=Se}}var Q=h.subarray(0,ie),ee=h.subarray(ie);B=Sn(Q),I=Sn(ee),v=hn(Q,B,1),A=hn(ee,I,1)}else Mt(1);else{var q=Po(f)+4,C=l[q-4]|l[q-3]<<8,_=q+C;if(_>n){b&&Mt(0);break}c&&d(m+C),t.set(l.subarray(q,_),m),e.b=m+=C,e.p=f=_*8,e.f=u;continue}if(f>D){b&&Mt(0);break}}c&&d(m+131072);for(var Ue=(1<<B)-1,Fe=(1<<I)-1,He=f;;He=f){var Se=v[Pn(l,f)&Ue],at=Se>>4;if(f+=Se&15,f>D){b&&Mt(0);break}if(Se||Mt(2),at<256)t[m++]=at;else if(at==256){He=f,v=null;break}else{var he=at-254;if(at>264){var ae=at-257,Qe=Zn[ae];he=Tt(l,f,(1<<Qe)-1)+aa[ae],f+=Qe}var lt=A[Pn(l,f)&Fe],Xe=lt>>4;lt||Mt(3),f+=lt&15;var ee=zo[Xe];if(Xe>3){var Qe=ea[Xe];ee+=Pn(l,f)&(1<<Qe)-1,f+=Qe}if(f>D){b&&Mt(0);break}c&&d(m+131072);var Ye=m+he;if(m<ee){var ut=o-ee,Lt=Math.min(ee,Ye);for(ut+m<0&&Mt(3);m<Lt;++m)t[m]=a[ut+m]}for(;m<Ye;++m)t[m]=t[m-ee]}}e.l=v,e.p=He,e.b=m,e.f=u,v&&(u=1,e.m=B,e.d=A,e.n=I)}while(!u);return m!=t.length&&s?Do(t,0,m):t.subarray(0,m)},Mo=new At(0),qo=function(l,e){return((l[0]&15)!=8||l[0]>>4>7||(l[0]<<8|l[1])%31)&&Mt(6,"invalid zlib data"),(l[1]>>5&1)==1&&Mt(6,"invalid zlib data: "+(l[1]&32?"need":"unexpected")+" dictionary"),(l[1]>>3&4)+2};function Eo(l,e){return To(l.subarray(qo(l),-4),{i:2},e,e)}var Ro=typeof TextDecoder<"u"&&new TextDecoder,Lo=0;try{Ro.decode(Mo,{stream:!0}),Lo=1}catch{}function ra(l,e,t){const a=t.length-l-1;if(e>=t[a])return a-1;if(e<=t[l])return l;let n=l,o=a,s=Math.floor((n+o)/2);for(;e<t[s]||e>=t[s+1];)e<t[s]?o=s:n=s,s=Math.floor((n+o)/2);return s}function Go(l,e,t,a){const n=[],o=[],s=[];n[0]=1;for(let c=1;c<=t;++c){o[c]=e-a[l+1-c],s[c]=a[l+c]-e;let b=0;for(let d=0;d<c;++d){const u=s[d+1],f=o[c-d],m=n[d]/(u+f);n[d]=b+u*m,b=f*m}n[c]=b}return n}function Oo(l,e,t,a){const n=ra(l,a,e),o=Go(n,a,l,e),s=new pn(0,0,0,0);for(let c=0;c<=l;++c){const b=t[n-l+c],d=o[c],u=b.w*d;s.x+=b.x*u,s.y+=b.y*u,s.z+=b.z*u,s.w+=b.w*d}return s}function Bo(l,e,t,a,n){const o=[];for(let f=0;f<=t;++f)o[f]=0;const s=[];for(let f=0;f<=a;++f)s[f]=o.slice(0);const c=[];for(let f=0;f<=t;++f)c[f]=o.slice(0);c[0][0]=1;const b=o.slice(0),d=o.slice(0);for(let f=1;f<=t;++f){b[f]=e-n[l+1-f],d[f]=n[l+f]-e;let m=0;for(let v=0;v<f;++v){const A=d[v+1],B=b[f-v];c[f][v]=A+B;const I=c[v][f-1]/c[f][v];c[v][f]=m+A*I,m=B*I}c[f][f]=m}for(let f=0;f<=t;++f)s[0][f]=c[f][t];for(let f=0;f<=t;++f){let m=0,v=1;const A=[];for(let B=0;B<=t;++B)A[B]=o.slice(0);A[0][0]=1;for(let B=1;B<=a;++B){let I=0;const D=f-B,j=t-B;f>=B&&(A[v][0]=A[m][0]/c[j+1][D],I=A[v][0]*c[D][j]);const q=D>=-1?1:-D,C=f-1<=j?B-1:t-f;for(let ie=q;ie<=C;++ie)A[v][ie]=(A[m][ie]-A[m][ie-1])/c[j+1][D+ie],I+=A[v][ie]*c[D+ie][j];f<=j&&(A[v][B]=-A[m][B-1]/c[j+1][f],I+=A[v][B]*c[f][j]),s[B][f]=I;const _=m;m=v,v=_}}let u=t;for(let f=1;f<=a;++f){for(let m=0;m<=t;++m)s[f][m]*=u;u*=t-f}return s}function Co(l,e,t,a,n){const o=n<l?n:l,s=[],c=ra(l,a,e),b=Bo(c,a,l,o,e),d=[];for(let u=0;u<t.length;++u){const f=t[u].clone(),m=f.w;f.x*=m,f.y*=m,f.z*=m,d[u]=f}for(let u=0;u<=o;++u){const f=d[c-l].clone().multiplyScalar(b[u][0]);for(let m=1;m<=l;++m)f.add(d[c-l+m].clone().multiplyScalar(b[u][m]));s[u]=f}for(let u=o+1;u<=n+1;++u)s[u]=new pn(0,0,0);return s}function Wo(l,e){let t=1;for(let n=2;n<=l;++n)t*=n;let a=1;for(let n=2;n<=e;++n)a*=n;for(let n=2;n<=l-e;++n)a*=n;return t/a}function Io(l){const e=l.length,t=[],a=[];for(let o=0;o<e;++o){const s=l[o];t[o]=new Z(s.x,s.y,s.z),a[o]=s.w}const n=[];for(let o=0;o<e;++o){const s=t[o].clone();for(let c=1;c<=o;++c)s.sub(n[o-c].clone().multiplyScalar(Wo(o,c)*a[c]));n[o]=s.divideScalar(a[0])}return n}function Vo(l,e,t,a,n){const o=Co(l,e,t,a,n);return Io(o)}class Ko extends fa{constructor(e,t,a,n,o){super();const s=t?t.length-1:0,c=a?a.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=n||0,this.endKnot=o||s;for(let b=0;b<c;++b){const d=a[b];this.controlPoints[b]=new pn(d.x,d.y,d.z,d.w)}}getPoint(e,t=new Z){const a=t,n=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),o=Oo(this.degree,this.knots,this.controlPoints,n);return o.w!==1&&o.divideScalar(o.w),a.set(o.x,o.y,o.z)}getTangent(e,t=new Z){const a=t,n=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),o=Vo(this.degree,this.knots,this.controlPoints,n,1);return a.copy(o[1]).normalize(),a}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>t.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){const e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new pn(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}}let ye,$e,nt;class Uo extends Ln{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,a,n){const o=this,s=o.path===""?ba.extractUrlBase(e):o.path,c=new ha(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(o.path),c.setResponseType("arraybuffer"),c.setRequestHeader(o.requestHeader),c.setWithCredentials(o.withCredentials),c.load(e,function(b){try{t(o.parse(b,s))}catch(d){n?n(d):console.error(d),o.manager.itemError(e)}},a,n)}parse(e,t){if(Qo(e))ye=new $o().parse(e);else{const n=ca(e);if(!Xo(n))throw new Error("THREE.FBXLoader: Unknown format.");if(_n(n)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+_n(n));ye=new No().parse(n)}const a=new pa(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return a.setPriority(this.priority),a.setCache(this.cache),new Ho(a,this.manager,this.trimAnimationClips).parse(ye)}}class Ho{constructor(e,t,a){this.textureLoader=e,this.manager=t,this.trimAnimationClips=a}parse(){$e=this.parseConnections();const e=this.parseImages(),t=this.parseTextures(e),a=this.parseMaterials(t),n=this.parseDeformers(),o=new _o().parse(n);return this.parseScene(n,o,a),nt}parseConnections(){const e=new Map;return"Connections"in ye&&ye.Connections.connections.forEach(function(a){const n=a[0],o=a[1],s=a[2];e.has(n)||e.set(n,{parents:[],children:[]});const c={ID:o,relationship:s};e.get(n).parents.push(c),e.has(o)||e.set(o,{parents:[],children:[]});const b={ID:n,relationship:s};e.get(o).children.push(b)}),e}parseImages(){const e={},t={};if("Video"in ye.Objects){const a=ye.Objects.Video;for(const n in a){const o=a[n],s=parseInt(n);if(e[s]=o.RelativeFilename||o.Filename,"Content"in o){const c=o.Content instanceof ArrayBuffer&&o.Content.byteLength>0,b=typeof o.Content=="string"&&o.Content!=="";if(c||b){const d=this.parseImage(a[n]);t[o.RelativeFilename||o.Filename]=d}}}}for(const a in e){const n=e[a];t[n]!==void 0?e[a]=t[n]:e[a]=e[a].split("\\").pop()}return e}parseImage(e){const t=e.Content,a=e.RelativeFilename||e.Filename,n=a.slice(a.lastIndexOf(".")+1).toLowerCase();let o;switch(n){case"bmp":o="image/bmp";break;case"jpg":case"jpeg":o="image/jpeg";break;case"png":o="image/png";break;case"tif":o="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",a),o="image/tga";break;case"webp":o="image/webp";break;default:console.warn('FBXLoader: Image type "'+n+'" is not supported.');return}if(typeof t=="string")return"data:"+o+";base64,"+t;{const s=new Uint8Array(t);return URL.createObjectURL(new Blob([s],{type:o}))}}parseTextures(e){const t=new Map;if("Texture"in ye.Objects){const a=ye.Objects.Texture;for(const n in a){const o=this.parseTexture(a[n],e);t.set(parseInt(n),o)}}return t}parseTexture(e,t){const a=this.loadTexture(e,t);a.ID=e.id,a.name=e.attrName;const n=e.WrapModeU,o=e.WrapModeV,s=n!==void 0?n.value:0,c=o!==void 0?o.value:0;if(a.wrapS=s===0?Cn:Wn,a.wrapT=c===0?Cn:Wn,"Scaling"in e){const b=e.Scaling.value;a.repeat.x=b[0],a.repeat.y=b[1]}if("Translation"in e){const b=e.Translation.value;a.offset.x=b[0],a.offset.y=b[1]}return a}loadTexture(e,t){const a=e.FileName.split(".").pop().toLowerCase();let n=this.manager.getHandler(`.${a}`);n===null&&(n=this.textureLoader);const o=n.path;o||n.setPath(this.textureLoader.path);const s=$e.get(e.id).children;let c;if(s!==void 0&&s.length>0&&t[s[0].ID]!==void 0&&(c=t[s[0].ID],(c.indexOf("blob:")===0||c.indexOf("data:")===0)&&n.setPath(void 0)),c===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new da;const b=n.load(c);return n.setPath(o),b}parseMaterials(e){const t=new Map;if("Material"in ye.Objects){const a=ye.Objects.Material;for(const n in a){const o=this.parseMaterial(a[n],e);o!==null&&t.set(parseInt(n),o)}}return t}parseMaterial(e,t){const a=e.id,n=e.attrName;let o=e.ShadingModel;if(typeof o=="object"&&(o=o.value),!$e.has(a))return null;const s=this.parseParameters(e,t,a);let c;switch(o.toLowerCase()){case"phong":c=new mn;break;case"lambert":c=new ua;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',o),c=new mn;break}return c.setValues(s),c.name=n,c}parseParameters(e,t,a){const n={};e.BumpFactor&&(n.bumpScale=e.BumpFactor.value),e.Diffuse?n.color=Ht.colorSpaceToWorking(new Rt().fromArray(e.Diffuse.value),mt):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(n.color=Ht.colorSpaceToWorking(new Rt().fromArray(e.DiffuseColor.value),mt)),e.DisplacementFactor&&(n.displacementScale=e.DisplacementFactor.value),e.Emissive?n.emissive=Ht.colorSpaceToWorking(new Rt().fromArray(e.Emissive.value),mt):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(n.emissive=Ht.colorSpaceToWorking(new Rt().fromArray(e.EmissiveColor.value),mt)),e.EmissiveFactor&&(n.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),n.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(n.opacity===1||n.opacity===0)&&(n.opacity=e.Opacity?parseFloat(e.Opacity.value):null,n.opacity===null&&(n.opacity=1)),n.opacity<1&&(n.transparent=!0),e.ReflectionFactor&&(n.reflectivity=e.ReflectionFactor.value),e.Shininess&&(n.shininess=e.Shininess.value),e.Specular?n.specular=Ht.colorSpaceToWorking(new Rt().fromArray(e.Specular.value),mt):e.SpecularColor&&e.SpecularColor.type==="Color"&&(n.specular=Ht.colorSpaceToWorking(new Rt().fromArray(e.SpecularColor.value),mt));const o=this;return $e.get(a).children.forEach(function(s){const c=s.relationship;switch(c){case"Bump":n.bumpMap=o.getTexture(t,s.ID);break;case"Maya|TEX_ao_map":n.aoMap=o.getTexture(t,s.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":n.map=o.getTexture(t,s.ID),n.map!==void 0&&(n.map.colorSpace=mt);break;case"DisplacementColor":n.displacementMap=o.getTexture(t,s.ID);break;case"EmissiveColor":n.emissiveMap=o.getTexture(t,s.ID),n.emissiveMap!==void 0&&(n.emissiveMap.colorSpace=mt);break;case"NormalMap":case"Maya|TEX_normal_map":n.normalMap=o.getTexture(t,s.ID);break;case"ReflectionColor":n.envMap=o.getTexture(t,s.ID),n.envMap!==void 0&&(n.envMap.mapping=ga,n.envMap.colorSpace=mt);break;case"SpecularColor":n.specularMap=o.getTexture(t,s.ID),n.specularMap!==void 0&&(n.specularMap.colorSpace=mt);break;case"TransparentColor":case"TransparencyFactor":n.alphaMap=o.getTexture(t,s.ID),n.transparent=!0;break;default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",c);break}}),n}getTexture(e,t){return"LayeredTexture"in ye.Objects&&t in ye.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=$e.get(t).children[0].ID),e.get(t)}parseDeformers(){const e={},t={};if("Deformer"in ye.Objects){const a=ye.Objects.Deformer;for(const n in a){const o=a[n],s=$e.get(parseInt(n));if(o.attrType==="Skin"){const c=this.parseSkeleton(s,a);c.ID=n,s.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),c.geometryID=s.parents[0].ID,e[n]=c}else if(o.attrType==="BlendShape"){const c={id:n};c.rawTargets=this.parseMorphTargets(s,a),c.id=n,s.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[n]=c}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){const a=[];return e.children.forEach(function(n){const o=t[n.ID];if(o.attrType!=="Cluster")return;const s={ID:n.ID,indices:[],weights:[],transformLink:new Ce().fromArray(o.TransformLink.a)};"Indexes"in o&&(s.indices=o.Indexes.a,s.weights=o.Weights.a),a.push(s)}),{rawBones:a,bones:[]}}parseMorphTargets(e,t){const a=[];for(let n=0;n<e.children.length;n++){const o=e.children[n],s=t[o.ID],c={name:s.attrName,initialWeight:s.DeformPercent,id:s.id,fullWeights:s.FullWeights.a};if(s.attrType!=="BlendShapeChannel")return;c.geoID=$e.get(parseInt(o.ID)).children.filter(function(b){return b.relationship===void 0})[0].ID,a.push(c)}return a}parseScene(e,t,a){nt=new In;const n=this.parseModels(e.skeletons,t,a),o=ye.Objects.Model,s=this;n.forEach(function(f){const m=o[f.ID];s.setLookAtProperties(f,m),$e.get(f.ID).parents.forEach(function(A){const B=n.get(A.ID);B!==void 0&&B.add(f)}),f.parent===null&&nt.add(f)}),this.addGlobalSceneSettings(),nt.traverse(function(f){if(f.userData.transformData){f.parent&&(f.userData.transformData.parentMatrix=f.parent.matrix,f.userData.transformData.parentMatrixWorld=f.parent.matrixWorld);const m=ia(f.userData.transformData);f.applyMatrix4(m),f.updateWorldMatrix()}});const c=this.parsePoseNodes(),b=new Set;for(const f in e.skeletons)e.skeletons[f].rawBones.forEach(function(m,v){const A=e.skeletons[f].bones[v];A&&b.add(A.ID)});const d=new Ce;nt.traverse(function(f){if(f.isBone&&f.ID!==void 0&&!b.has(f.ID)){const m=c[f.ID];m!==void 0&&(f.parent?(d.copy(f.parent.matrixWorld).invert(),d.multiply(m)):d.copy(m),d.decompose(f.position,f.quaternion,f.scale),f.updateMatrix(),f.matrixWorld.copy(m))}}),this.bindSkeleton(e.skeletons,t,n);const u=new Jo(this.trimAnimationClips).parse();nt.children.length===1&&nt.children[0].isGroup&&(nt.children[0].animations=u,Object.assign(nt.children[0].userData,nt.userData),nt=nt.children[0]),nt.animations=u,"GlobalSettings"in ye&&"UpAxis"in ye.GlobalSettings&&ye.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),nt.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,a){const n=new Map,o=ye.Objects.Model;for(const s in o){const c=parseInt(s),b=o[s],d=$e.get(c);let u=this.buildSkeleton(d,e,c,b.attrName);if(!u){switch(b.attrType){case"Camera":u=this.createCamera(d);break;case"Light":u=this.createLight(d);break;case"Mesh":u=this.createMesh(d,t,a);break;case"NurbsCurve":u=this.createCurve(d,t);break;case"LimbNode":case"Root":u=new Vn;break;default:u=new In;break}u.name=b.attrName?Fn.sanitizeNodeName(b.attrName):"",u.userData.originalName=b.attrName,u.ID=c}this.getTransformData(u,b),n.set(c,u)}return n}buildSkeleton(e,t,a,n){let o=null;return e.parents.forEach(function(s){for(const c in t){const b=t[c];b.rawBones.forEach(function(d,u){if(d.ID===s.ID){const f=o;o=new Vn,o.matrixWorld.copy(d.transformLink),o.name=n?Fn.sanitizeNodeName(n):"",o.userData.originalName=n,o.ID=a,b.bones[u]=o,f!==null&&o.add(f)}})}}),o}createCamera(e){let t,a;if(e.children.forEach(function(n){const o=ye.Objects.NodeAttribute[n.ID];o!==void 0&&(a=o)}),a===void 0)t=new vn;else{let n=0;a.CameraProjectionType!==void 0&&a.CameraProjectionType.value===1&&(n=1);let o=1;a.NearPlane!==void 0&&(o=a.NearPlane.value/1e3);let s=1e3;a.FarPlane!==void 0&&(s=a.FarPlane.value/1e3);let c=window.innerWidth,b=window.innerHeight;a.AspectWidth!==void 0&&a.AspectHeight!==void 0&&(c=a.AspectWidth.value,b=a.AspectHeight.value);const d=c/b;let u=45;a.FieldOfView!==void 0&&(u=a.FieldOfView.value);const f=a.FocalLength?a.FocalLength.value:null;switch(n){case 0:t=new Yn(u,d,o,s),f!==null&&t.setFocalLength(f);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new vn;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+n+"."),t=new vn;break}}return t}createLight(e){let t,a;if(e.children.forEach(function(n){const o=ye.Objects.NodeAttribute[n.ID];o!==void 0&&(a=o)}),a===void 0)t=new vn;else{let n;a.LightType===void 0?n=0:n=a.LightType.value;let o=16777215;a.Color!==void 0&&(o=Ht.colorSpaceToWorking(new Rt().fromArray(a.Color.value),mt));let s=a.Intensity===void 0?1:a.Intensity.value/100;a.CastLightOnObject!==void 0&&a.CastLightOnObject.value===0&&(s=0);let c=0;a.FarAttenuationEnd!==void 0&&(a.EnableFarAttenuation!==void 0&&a.EnableFarAttenuation.value===0?c=0:c=a.FarAttenuationEnd.value);const b=1;switch(n){case 0:t=new Kn(o,s,c,b);break;case 1:t=new va(o,s);break;case 2:let d=Math.PI/3,u=0;a.OuterAngle!==void 0?(d=pt.degToRad(a.OuterAngle.value),a.InnerAngle!==void 0&&(u=1-a.InnerAngle.value/a.OuterAngle.value,u=Math.max(0,u))):a.InnerAngle!==void 0&&(d=pt.degToRad(a.InnerAngle.value)),t=new ma(o,s,c,d,u,b);break;default:console.warn("THREE.FBXLoader: Unknown light type "+a.LightType.value+", defaulting to a PointLight."),t=new Kn(o,s);break}a.CastShadows!==void 0&&a.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,a){let n,o=null,s=null;const c=[];if(e.children.forEach(function(b){t.has(b.ID)&&(o=t.get(b.ID)),a.has(b.ID)&&c.push(a.get(b.ID))}),c.length>1?s=c:c.length>0?s=c[0]:(s=new mn({name:Ln.DEFAULT_MATERIAL_NAME,color:13421772}),c.push(s)),"color"in o.attributes&&c.forEach(function(b){b.vertexColors=!0}),o.groups.length>0){let b=!1;for(let d=0,u=o.groups.length;d<u;d++){const f=o.groups[d];(f.materialIndex<0||f.materialIndex>=c.length)&&(f.materialIndex=c.length,b=!0)}if(b){const d=new mn;c.push(d)}}return o.FBX_Deformer?(n=new wa(o,s),n.normalizeSkinWeights()):n=new ya(o,s),n}createCurve(e,t){const a=e.children.reduce(function(o,s){return t.has(s.ID)&&(o=t.get(s.ID)),o},null),n=new xa({name:Ln.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new ka(a,n)}getTransformData(e,t){const a={};"InheritType"in t&&(a.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?a.eulerOrder=dn(t.RotationOrder.value):a.eulerOrder=dn(0),"Lcl_Translation"in t&&(a.translation=t.Lcl_Translation.value),"PreRotation"in t&&(a.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(a.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(a.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(a.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(a.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(a.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(a.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(a.rotationPivot=t.RotationPivot.value),e.userData.transformData=a}setLookAtProperties(e,t){"LookAtProperty"in t&&$e.get(e.ID).children.forEach(function(n){if(n.relationship==="LookAtProperty"){const o=ye.Objects.Model[n.ID];if("Lcl_Translation"in o){const s=o.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(s),nt.add(e.target)):e.lookAt(new Z().fromArray(s))}}})}bindSkeleton(e,t,a){for(const n in e){const o=e[n],s=[];for(let b=0,d=o.bones.length;b<d;b++){const u=new Ce;o.bones[b]&&o.rawBones[b]&&u.copy(o.rawBones[b].transformLink).invert(),s.push(u)}$e.get(parseInt(o.ID)).parents.forEach(function(b){if(t.has(b.ID)){const d=b.ID;$e.get(d).parents.forEach(function(f){if(a.has(f.ID)){const m=a.get(f.ID);m.updateMatrixWorld(!0),m.bind(new Fa(o.bones,s),m.matrixWorld)}})}})}}parsePoseNodes(){const e={};if("Pose"in ye.Objects){const t=ye.Objects.Pose;for(const a in t)if(t[a].attrType==="BindPose"&&t[a].NbPoseNodes>0){const n=t[a].PoseNode;Array.isArray(n)?n.forEach(function(o){e[o.Node]=new Ce().fromArray(o.Matrix.a)}):e[n.Node]=new Ce().fromArray(n.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in ye){if("AmbientColor"in ye.GlobalSettings){const e=ye.GlobalSettings.AmbientColor.value,t=e[0],a=e[1],n=e[2];if(t!==0||a!==0||n!==0){const o=new Rt().setRGB(t,a,n,mt);nt.add(new za(o,1))}}"UnitScaleFactor"in ye.GlobalSettings&&(nt.userData.unitScaleFactor=ye.GlobalSettings.UnitScaleFactor.value)}}}class _o{constructor(){this.negativeMaterialIndices=!1}parse(e){const t=new Map;if("Geometry"in ye.Objects){const a=ye.Objects.Geometry;for(const n in a){const o=$e.get(parseInt(n)),s=this.parseGeometry(o,a[n],e);t.set(parseInt(n),s)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,a){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,a);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,a){const n=a.skeletons,o=[],s=e.parents.map(function(f){return ye.Objects.Model[f.ID]});if(s.length===0)return;const c=e.children.reduce(function(f,m){return n[m.ID]!==void 0&&(f=n[m.ID]),f},null);e.children.forEach(function(f){a.morphTargets[f.ID]!==void 0&&o.push(a.morphTargets[f.ID])});const b=s[0],d={};"RotationOrder"in b&&(d.eulerOrder=dn(b.RotationOrder.value)),"InheritType"in b&&(d.inheritType=parseInt(b.InheritType.value)),"GeometricTranslation"in b&&(d.translation=b.GeometricTranslation.value),"GeometricRotation"in b&&(d.rotation=b.GeometricRotation.value),"GeometricScaling"in b&&(d.scale=b.GeometricScaling.value);const u=ia(d);return this.genGeometry(t,c,o,u)}genGeometry(e,t,a,n){const o=new An;e.attrName&&(o.name=e.attrName);const s=this.parseGeoNode(e,t),c=this.genBuffers(s),b=new an(c.vertex,3);if(b.applyMatrix4(n),o.setAttribute("position",b),c.colors.length>0&&o.setAttribute("color",new an(c.colors,3)),t&&(o.setAttribute("skinIndex",new Aa(c.weightsIndices,4)),o.setAttribute("skinWeight",new an(c.vertexWeights,4)),o.FBX_Deformer=t),c.normal.length>0){const d=new Sa().getNormalMatrix(n),u=new an(c.normal,3);u.applyNormalMatrix(d),o.setAttribute("normal",u)}if(c.uvs.forEach(function(d,u){const f=u===0?"uv":`uv${u}`;o.setAttribute(f,new an(c.uvs[u],2))}),s.material&&s.material.mappingType!=="AllSame"){let d=c.materialIndex[0],u=0;if(c.materialIndex.forEach(function(f,m){f!==d&&(o.addGroup(u,m-u,d),d=f,u=m)}),o.groups.length>0){const f=o.groups[o.groups.length-1],m=f.start+f.count;m!==c.materialIndex.length&&o.addGroup(m,c.materialIndex.length-m,d)}o.groups.length===0&&o.addGroup(0,c.materialIndex.length,c.materialIndex[0])}return this.addMorphTargets(o,e,a,n),o}parseGeoNode(e,t){const a={};if(a.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],a.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&e.LayerElementColor[0].Colors&&(a.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(a.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(a.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){a.uv=[];let n=0;for(;e.LayerElementUV[n];)e.LayerElementUV[n].UV&&a.uv.push(this.parseUVs(e.LayerElementUV[n])),n++}return a.weightTable={},t!==null&&(a.skeleton=t,t.rawBones.forEach(function(n,o){n.indices.forEach(function(s,c){a.weightTable[s]===void 0&&(a.weightTable[s]=[]),a.weightTable[s].push({id:o,weight:n.weights[c]})})})),a}genBuffers(e){const t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]};let a=0,n=0,o=!1,s=[],c=[],b=[],d=[],u=[],f=[];const m=this;return e.vertexIndices.forEach(function(v,A){let B,I=!1;v<0&&(v=v^-1,I=!0);let D=[],j=[];if(s.push(v*3,v*3+1,v*3+2),e.color){const q=wn(A,a,v,e.color);b.push(q[0],q[1],q[2])}if(e.skeleton){if(e.weightTable[v]!==void 0&&e.weightTable[v].forEach(function(q){j.push(q.weight),D.push(q.id)}),j.length>4){o||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),o=!0);const q=[0,0,0,0],C=[0,0,0,0];j.forEach(function(_,ie){let H=_,T=D[ie];C.forEach(function(h,G,ae){if(H>h){ae[G]=H,H=h;const Ae=q[G];q[G]=T,T=Ae}})}),D=q,j=C}for(;j.length<4;)j.push(0),D.push(0);for(let q=0;q<4;++q)u.push(j[q]),f.push(D[q])}if(e.normal){const q=wn(A,a,v,e.normal);c.push(q[0],q[1],q[2])}e.material&&e.material.mappingType!=="AllSame"&&(B=wn(A,a,v,e.material)[0],B<0&&(m.negativeMaterialIndices=!0,B=0)),e.uv&&e.uv.forEach(function(q,C){const _=wn(A,a,v,q);d[C]===void 0&&(d[C]=[]),d[C].push(_[0]),d[C].push(_[1])}),n++,I&&(m.genFace(t,e,s,B,c,b,d,u,f,n),a++,n=0,s=[],c=[],b=[],d=[],u=[],f=[])}),t}getNormalNewell(e){const t=new Z(0,0,0);for(let a=0;a<e.length;a++){const n=e[a],o=e[(a+1)%e.length];t.x+=(n.y-o.y)*(n.z+o.z),t.y+=(n.z-o.z)*(n.x+o.x),t.z+=(n.x-o.x)*(n.y+o.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){const t=this.getNormalNewell(e),n=(Math.abs(t.z)>.5?new Z(0,1,0):new Z(0,0,1)).cross(t).normalize(),o=t.clone().cross(n).normalize();return{normal:t,tangent:n,bitangent:o}}flattenVertex(e,t,a){return new Pa(e.dot(t),e.dot(a))}genFace(e,t,a,n,o,s,c,b,d,u){let f;if(u>3){const m=[],v=t.baseVertexPositions||t.vertexPositions;for(let D=0;D<a.length;D+=3)m.push(new Z(v[a[D]],v[a[D+1]],v[a[D+2]]));const{tangent:A,bitangent:B}=this.getNormalTangentAndBitangent(m),I=[];for(const D of m)I.push(this.flattenVertex(D,A,B));f=Da.triangulateShape(I,[])}else f=[[0,1,2]];for(const[m,v,A]of f)e.vertex.push(t.vertexPositions[a[m*3]]),e.vertex.push(t.vertexPositions[a[m*3+1]]),e.vertex.push(t.vertexPositions[a[m*3+2]]),e.vertex.push(t.vertexPositions[a[v*3]]),e.vertex.push(t.vertexPositions[a[v*3+1]]),e.vertex.push(t.vertexPositions[a[v*3+2]]),e.vertex.push(t.vertexPositions[a[A*3]]),e.vertex.push(t.vertexPositions[a[A*3+1]]),e.vertex.push(t.vertexPositions[a[A*3+2]]),t.skeleton&&(e.vertexWeights.push(b[m*4]),e.vertexWeights.push(b[m*4+1]),e.vertexWeights.push(b[m*4+2]),e.vertexWeights.push(b[m*4+3]),e.vertexWeights.push(b[v*4]),e.vertexWeights.push(b[v*4+1]),e.vertexWeights.push(b[v*4+2]),e.vertexWeights.push(b[v*4+3]),e.vertexWeights.push(b[A*4]),e.vertexWeights.push(b[A*4+1]),e.vertexWeights.push(b[A*4+2]),e.vertexWeights.push(b[A*4+3]),e.weightsIndices.push(d[m*4]),e.weightsIndices.push(d[m*4+1]),e.weightsIndices.push(d[m*4+2]),e.weightsIndices.push(d[m*4+3]),e.weightsIndices.push(d[v*4]),e.weightsIndices.push(d[v*4+1]),e.weightsIndices.push(d[v*4+2]),e.weightsIndices.push(d[v*4+3]),e.weightsIndices.push(d[A*4]),e.weightsIndices.push(d[A*4+1]),e.weightsIndices.push(d[A*4+2]),e.weightsIndices.push(d[A*4+3])),t.color&&(e.colors.push(s[m*3]),e.colors.push(s[m*3+1]),e.colors.push(s[m*3+2]),e.colors.push(s[v*3]),e.colors.push(s[v*3+1]),e.colors.push(s[v*3+2]),e.colors.push(s[A*3]),e.colors.push(s[A*3+1]),e.colors.push(s[A*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(n),e.materialIndex.push(n),e.materialIndex.push(n)),t.normal&&(e.normal.push(o[m*3]),e.normal.push(o[m*3+1]),e.normal.push(o[m*3+2]),e.normal.push(o[v*3]),e.normal.push(o[v*3+1]),e.normal.push(o[v*3+2]),e.normal.push(o[A*3]),e.normal.push(o[A*3+1]),e.normal.push(o[A*3+2])),t.uv&&t.uv.forEach(function(B,I){e.uvs[I]===void 0&&(e.uvs[I]=[]),e.uvs[I].push(c[I][m*2]),e.uvs[I].push(c[I][m*2+1]),e.uvs[I].push(c[I][v*2]),e.uvs[I].push(c[I][v*2+1]),e.uvs[I].push(c[I][A*2]),e.uvs[I].push(c[I][A*2+1])})}addMorphTargets(e,t,a,n){if(a.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];const o=n.clone().setPosition(0,0,0),s=this;a.forEach(function(c){c.rawTargets.forEach(function(b){const d=ye.Objects.Geometry[b.geoID];d!==void 0&&s.genMorphGeometry(e,t,d,o,b.name)})})}genMorphGeometry(e,t,a,n,o){const s=t.Vertices!==void 0?t.Vertices.a:[],c=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],b=a.Vertices!==void 0?a.Vertices.a:[],d=a.Indexes!==void 0?a.Indexes.a:[],u=e.attributes.position.count*3,f=new Float32Array(u);for(let B=0;B<d.length;B++){const I=d[B]*3;f[I]=b[B*3],f[I+1]=b[B*3+1],f[I+2]=b[B*3+2]}const m={vertexIndices:c,vertexPositions:f,baseVertexPositions:s},v=this.genBuffers(m),A=new an(v.vertex,3);A.name=o||a.attrName,A.applyMatrix4(n),e.morphAttributes.position.push(A)}parseNormals(e){const t=e.MappingInformationType,a=e.ReferenceInformationType,n=e.Normals.a;let o=[];return a==="IndexToDirect"&&("NormalIndex"in e?o=e.NormalIndex.a:"NormalsIndex"in e&&(o=e.NormalsIndex.a)),{dataSize:3,buffer:n,indices:o,mappingType:t,referenceType:a}}parseUVs(e){const t=e.MappingInformationType,a=e.ReferenceInformationType,n=e.UV.a;let o=[];return a==="IndexToDirect"&&(o=e.UVIndex.a),{dataSize:2,buffer:n,indices:o,mappingType:t,referenceType:a}}parseVertexColors(e){const t=e.MappingInformationType,a=e.ReferenceInformationType,n=e.Colors.a;let o=[];a==="IndexToDirect"&&(o=e.ColorIndex.a);for(let s=0,c=new Rt;s<n.length;s+=4)c.fromArray(n,s),Ht.colorSpaceToWorking(c,mt),c.toArray(n,s);return{dataSize:4,buffer:n,indices:o,mappingType:t,referenceType:a}}parseMaterialIndices(e){const t=e.MappingInformationType,a=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:a};const n=e.Materials.a,o=[];for(let s=0;s<n.length;++s)o.push(s);return{dataSize:1,buffer:n,indices:o,mappingType:t,referenceType:a}}parseNurbsGeometry(e){const t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new An;const a=t-1,n=e.KnotVector.a,o=[],s=e.Points.a;for(let f=0,m=s.length;f<m;f+=4)o.push(new pn().fromArray(s,f));let c,b;if(e.Form==="Closed")o.push(o[0]);else if(e.Form==="Periodic"){c=a,b=n.length-1-c;for(let f=0;f<a;++f)o.push(o[f])}const u=new Ko(a,n,o,c,b).getPoints(o.length*12);return new An().setFromPoints(u)}}class Jo{constructor(e){this.trimAnimationClips=e}parse(){const e=[],t=this.parseClips();if(t!==void 0)for(const a in t){const n=t[a],o=this.addClip(n);e.push(o)}return e}parseClips(){if(ye.Objects.AnimationCurve===void 0)return;const e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);const t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){const e=ye.Objects.AnimationCurveNode,t=new Map;for(const a in e){const n=e[a];if(n.attrName.match(/S|R|T|DeformPercent/)!==null){const o={id:n.id,attr:n.attrName,curves:{}};t.set(o.id,o)}}return t}parseAnimationCurves(e){const t=ye.Objects.AnimationCurve;for(const a in t){const n={id:t[a].id,times:t[a].KeyTime.a.map(Dn),values:t[a].KeyValueFloat.a},o=$e.get(n.id);if(o!==void 0){const s=o.parents[0].ID,c=o.parents[0].relationship;c.match(/X/)?e.get(s).curves.x=n:c.match(/Y/)?e.get(s).curves.y=n:c.match(/Z/)?e.get(s).curves.z=n:c.match(/DeformPercent/)&&e.has(s)&&(e.get(s).curves.morph=n)}}}parseAnimationLayers(e){const t=ye.Objects.AnimationLayer,a=new Map;for(const n in t){const o=[],s=$e.get(parseInt(n));s!==void 0&&(s.children.forEach(function(b,d){if(e.has(b.ID)){const u=e.get(b.ID);if(u.curves.x!==void 0||u.curves.y!==void 0||u.curves.z!==void 0){if(o[d]===void 0){const f=$e.get(b.ID).parents.filter(function(v){return v.relationship!==void 0});if(f.length===0)return;const m=f[0].ID;if(m!==void 0){const v=ye.Objects.Model[m.toString()];if(v===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",b);return}const A={modelName:v.attrName?Fn.sanitizeNodeName(v.attrName):"",ID:v.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};nt.traverse(function(B){B.ID===v.id&&(A.transform=B.matrix,B.userData.transformData&&(A.eulerOrder=B.userData.transformData.eulerOrder,B.userData.transformData.rotation&&(A.initialRotation=B.userData.transformData.rotation)))}),A.transform||(A.transform=new Ce),"PreRotation"in v&&(A.preRotation=v.PreRotation.value),"PostRotation"in v&&(A.postRotation=v.PostRotation.value),o[d]=A}}o[d]&&(o[d][u.attr]=u)}else if(u.curves.morph!==void 0){if(o[d]===void 0){const f=$e.get(b.ID).parents.filter(function(j){return j.relationship!==void 0});if(f.length===0)return;const m=f[0].ID,v=$e.get(m).parents[0].ID,A=$e.get(v).parents[0].ID,B=$e.get(A).parents[0].ID,I=ye.Objects.Model[B],D={modelName:I.attrName?Fn.sanitizeNodeName(I.attrName):"",morphName:ye.Objects.Deformer[m].attrName};o[d]=D}o[d][u.attr]=u}}}),a.set(parseInt(n),o))}return a}parseAnimStacks(e){const t=ye.Objects.AnimationStack,a={};for(const n in t){const o=$e.get(parseInt(n)).children;o.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");const s=e.get(o[0].ID),c=t[n];a[n]={name:c.attrName,layer:s,localStart:c.LocalStart!==void 0?Dn(Number(c.LocalStart.value)):0,localStop:c.LocalStop!==void 0?Dn(Number(c.LocalStop.value)):0}}return a}addClip(e){let t=[];const a=this;return e.layer.forEach(function(n){t=t.concat(a.generateTracks(n))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new ja(e.name,-1,t)}trimTracks(e,t,a){const n=Math.fround(t),o=Math.fround(a),s=[];for(let c=0;c<e.length;c++){const b=e[c],d=b.getValueSize(),u=[],f=[];for(let m=0;m<b.times.length;m++){const v=b.times[m];if(!(v<n||v>o)){u.push(v-n);for(let A=0;A<d;A++)f.push(b.values[m*d+A])}}u.length!==0&&(b.times=new Float32Array(u),b.values=new Float32Array(f),s.push(b))}return s}generateTracks(e){const t=[];let a=new Z,n=new Z;if(e.transform&&e.transform.decompose(a,new ge,n),a=a.toArray(),n=n.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){const o=this.generateVectorTrack(e.modelName,e.T.curves,a,"position");o!==void 0&&t.push(o)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){const o=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);o!==void 0&&t.push(o)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){const o=this.generateVectorTrack(e.modelName,e.S.curves,n,"scale");o!==void 0&&t.push(o)}if(e.DeformPercent!==void 0){const o=this.generateMorphTrack(e);o!==void 0&&t.push(o)}return t}generateVectorTrack(e,t,a,n){const o=this.getTimesForAllAxes(t),s=this.getKeyframeTrackValues(o,t,a);return new Ta(e+"."+n,o,s)}generateRotationTrack(e,t,a,n,o,s){let c,b;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){const v=this.getTimesForAllAxes(t);if(v.length>0){const A=s||[0,0,0],B=this.synchronizeCurve(t.x,v,A[0]),I=this.synchronizeCurve(t.y,v,A[1]),D=this.synchronizeCurve(t.z,v,A[2]),j=this.interpolateRotations(B,I,D,o);c=j[0],b=j[1]}}const d=dn(0);a!==void 0&&(a=a.map(pt.degToRad),a.push(d),a=new Zt().fromArray(a),a=new ge().setFromEuler(a)),n!==void 0&&(n=n.map(pt.degToRad),n.push(d),n=new Zt().fromArray(n),n=new ge().setFromEuler(n).invert());const u=new ge,f=new Zt,m=[];if(!(!b||!c)){for(let v=0;v<b.length;v+=3)f.set(b[v],b[v+1],b[v+2],o),u.setFromEuler(f),a!==void 0&&u.premultiply(a),n!==void 0&&u.multiply(n),v>2&&new ge().fromArray(m,(v-3)/3*4).dot(u)<0&&u.set(-u.x,-u.y,-u.z,-u.w),u.toArray(m,v/3*4);return new Ma(e+".quaternion",c,m)}}generateMorphTrack(e){const t=e.DeformPercent.curves.morph,a=t.values.map(function(o){return o/100}),n=nt.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new qa(e.modelName+".morphTargetInfluences["+n+"]",t.times,a)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(a,n){return a-n}),t.length>1){let a=1,n=t[0];for(let o=1;o<t.length;o++){const s=t[o];s!==n&&(t[a]=s,n=s,a++)}t=t.slice(0,a)}return t}getKeyframeTrackValues(e,t,a){const n=a,o=[];let s=-1,c=-1,b=-1;return e.forEach(function(d){if(t.x&&(s=t.x.times.indexOf(d)),t.y&&(c=t.y.times.indexOf(d)),t.z&&(b=t.z.times.indexOf(d)),s!==-1){const u=t.x.values[s];o.push(u),n[0]=u}else o.push(n[0]);if(c!==-1){const u=t.y.values[c];o.push(u),n[1]=u}else o.push(n[1]);if(b!==-1){const u=t.z.values[b];o.push(u),n[2]=u}else o.push(n[2])}),o}synchronizeCurve(e,t,a){if(e===void 0)return{times:t,values:t.map(()=>a)};if(e.times.length===t.length)return e;const n=[];for(let o=0;o<t.length;o++)n.push(this.sampleCurveValue(e,t[o],a));return{times:t,values:n}}sampleCurveValue(e,t,a){const n=e.times,o=e.values;if(t<=n[0])return o[0];if(t>=n[n.length-1])return o[o.length-1];for(let s=0;s<n.length-1;s++)if(t>=n[s]&&t<=n[s+1]){if(n[s]===t)return o[s];const c=(t-n[s])/(n[s+1]-n[s]);return o[s]*(1-c)+o[s+1]*c}return a}interpolateRotations(e,t,a,n){const o=[],s=[];o.push(e.times[0]),s.push(pt.degToRad(e.values[0])),s.push(pt.degToRad(t.values[0])),s.push(pt.degToRad(a.values[0]));for(let c=1;c<e.values.length;c++){const b=[e.values[c-1],t.values[c-1],a.values[c-1]];if(isNaN(b[0])||isNaN(b[1])||isNaN(b[2]))continue;const d=b.map(pt.degToRad),u=[e.values[c],t.values[c],a.values[c]];if(isNaN(u[0])||isNaN(u[1])||isNaN(u[2]))continue;const f=u.map(pt.degToRad),m=[u[0]-b[0],u[1]-b[1],u[2]-b[2]],v=[Math.abs(m[0]),Math.abs(m[1]),Math.abs(m[2])];if(v[0]>=180||v[1]>=180||v[2]>=180){const B=Math.max(...v)/180,I=new Zt(...d,n),D=new Zt(...f,n),j=new ge().setFromEuler(I),q=new ge().setFromEuler(D);j.dot(q)<0&&q.set(-q.x,-q.y,-q.z,-q.w);const C=e.times[c-1],_=e.times[c]-C,ie=new ge,H=new Zt;for(let T=0;T<1;T+=1/B)ie.copy(j.clone().slerp(q.clone(),T)),o.push(C+T*_),H.setFromQuaternion(ie,n),s.push(H.x),s.push(H.y),s.push(H.z)}else o.push(e.times[c]),s.push(pt.degToRad(e.values[c])),s.push(pt.degToRad(t.values[c])),s.push(pt.degToRad(a.values[c]))}return[o,s]}}class No{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=new sa,this.nodeStack=[],this.currentProp=[],this.currentPropName="";const t=this,a=e.split(/[\r\n]+/);return a.forEach(function(n,o){const s=n.match(/^[\s\t]*;/),c=n.match(/^[\s\t]*$/);if(s||c)return;const b=n.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),d=n.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),u=n.match("^\\t{"+(t.currentIndent-1)+"}}");b?t.parseNodeBegin(n,b):d?t.parseNodeProperty(n,d,a[++o]):u?t.popStack():n.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(n)}),this.allNodes}parseNodeBegin(e,t){const a=t[1].trim().replace(/^"/,"").replace(/"$/,""),n=t[2].split(",").map(function(b){return b.trim().replace(/^"/,"").replace(/"$/,"")}),o={name:a},s=this.parseNodeAttr(n),c=this.getCurrentNode();this.currentIndent===0?this.allNodes.add(a,o):a in c?(a==="PoseNode"?c.PoseNode.push(o):c[a].id!==void 0&&(c[a]={},c[a][c[a].id]=c[a]),s.id!==""&&(c[a][s.id]=o)):typeof s.id=="number"?(c[a]={},c[a][s.id]=o):a!=="Properties70"&&(a==="PoseNode"?c[a]=[o]:c[a]=o),typeof s.id=="number"&&(o.id=s.id),s.name!==""&&(o.attrName=s.name),s.type!==""&&(o.attrType=s.type),this.pushStack(o)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let a="",n="";return e.length>1&&(a=e[1].replace(/^(\w+)::/,""),n=e[2]),{id:t,name:a,type:n}}parseNodeProperty(e,t,a){let n=t[1].replace(/^"/,"").replace(/"$/,"").trim(),o=t[2].replace(/^"/,"").replace(/"$/,"").trim();n==="Content"&&o===","&&(o=a.replace(/"/g,"").replace(/,$/,"").trim());const s=this.getCurrentNode();if(s.name==="Properties70"){this.parseNodeSpecialProperty(e,n,o);return}if(n==="C"){const b=o.split(",").slice(1),d=parseInt(b[0]),u=parseInt(b[1]);let f=o.split(",").slice(3);f=f.map(function(m){return m.trim().replace(/^"/,"")}),n="connections",o=[d,u],Zo(o,f),s[n]===void 0&&(s[n]=[])}n==="Node"&&(s.id=o),n in s&&Array.isArray(s[n])?s[n].push(o):n!=="a"?s[n]=o:s.a=o,this.setCurrentProp(s,n),n==="a"&&o.slice(-1)!==","&&(s.a=Tn(o))}parseNodePropertyContinued(e){const t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=Tn(t.a))}parseNodeSpecialProperty(e,t,a){const n=a.split('",').map(function(u){return u.trim().replace(/^\"/,"").replace(/\s/,"_")}),o=n[0],s=n[1],c=n[2],b=n[3];let d=n[4];switch(s){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":d=parseFloat(d);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":d=Tn(d);break}this.getPrevNode()[o]={type:s,type2:c,flag:b,value:d},this.setCurrentProp(this.getPrevNode(),o)}}class $o{parse(e){const t=new Hn(e);t.skip(23);const a=t.getUint32();if(a<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+a);const n=new sa;for(;!this.endOfContent(t);){const o=this.parseNode(t,a);o!==null&&n.add(o.name,o)}return n}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){const a={},n=t>=7500?e.getUint64():e.getUint32(),o=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();const s=e.getUint8(),c=e.getString(s);if(n===0)return null;const b=[];for(let m=0;m<o;m++)b.push(this.parseProperty(e));const d=b.length>0?b[0]:"",u=b.length>1?b[1]:"",f=b.length>2?b[2]:"";for(a.singleProperty=o===1&&e.getOffset()===n;n>e.getOffset();){const m=this.parseNode(e,t);m!==null&&this.parseSubNode(c,a,m)}return a.propertyList=b,typeof d=="number"&&(a.id=d),u!==""&&(a.attrName=u),f!==""&&(a.attrType=f),c!==""&&(a.name=c),a}parseSubNode(e,t,a){if(a.singleProperty===!0){const n=a.propertyList[0];Array.isArray(n)?(t[a.name]=a,a.a=n):t[a.name]=n}else if(e==="Connections"&&a.name==="C"){const n=[];a.propertyList.forEach(function(o,s){s!==0&&n.push(o)}),t.connections===void 0&&(t.connections=[]),t.connections.push(n)}else if(a.name==="Properties70")Object.keys(a).forEach(function(o){t[o]=a[o]});else if(e==="Properties70"&&a.name==="P"){let n=a.propertyList[0],o=a.propertyList[1];const s=a.propertyList[2],c=a.propertyList[3];let b;n.indexOf("Lcl ")===0&&(n=n.replace("Lcl ","Lcl_")),o.indexOf("Lcl ")===0&&(o=o.replace("Lcl ","Lcl_")),o==="Color"||o==="ColorRGB"||o==="Vector"||o==="Vector3D"||o.indexOf("Lcl_")===0?b=[a.propertyList[4],a.propertyList[5],a.propertyList[6]]:b=a.propertyList[4],t[n]={type:o,type2:s,flag:c,value:b}}else t[a.name]===void 0?typeof a.id=="number"?(t[a.name]={},t[a.name][a.id]=a):t[a.name]=a:a.name==="PoseNode"?(Array.isArray(t[a.name])||(t[a.name]=[t[a.name]]),t[a.name].push(a)):t[a.name][a.id]===void 0&&(t[a.name][a.id]=a)}parseProperty(e){const t=e.getString(1);let a;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return a=e.getUint32(),e.getArrayBuffer(a);case"S":return a=e.getUint32(),e.getString(a);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":const n=e.getUint32(),o=e.getUint32(),s=e.getUint32();if(o===0)switch(t){case"b":case"c":return e.getBooleanArray(n);case"d":return e.getFloat64Array(n);case"f":return e.getFloat32Array(n);case"i":return e.getInt32Array(n);case"l":return e.getInt64Array(n)}const c=Eo(new Uint8Array(e.getArrayBuffer(s))),b=new Hn(c.buffer);switch(t){case"b":case"c":return b.getBooleanArray(n);case"d":return b.getFloat64Array(n);case"f":return b.getFloat32Array(n);case"i":return b.getInt32Array(n);case"l":return b.getInt64Array(n)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}}class Hn{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){const t=[];for(let a=0;a<e;a++)t.push(this.getBoolean());return t}getUint8(){const e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){const e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){const e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){const t=[];for(let a=0;a<e;a++)t.push(this.getInt32());return t}getUint32(){const e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){const t=[];for(let a=0;a<e;a++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){const e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){const t=[];for(let a=0;a<e;a++)t.push(this.getFloat32());return t}getFloat64(){const e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){const t=[];for(let a=0;a<e;a++)t.push(this.getFloat64());return t}getArrayBuffer(e){const t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){const t=this.offset;let a=new Uint8Array(this.dv.buffer,t,e);this.skip(e);const n=a.indexOf(0);return n>=0&&(a=new Uint8Array(this.dv.buffer,t,n)),this._textDecoder.decode(a)}}class sa{add(e,t){this[e]=t}}function Qo(l){const e="Kaydara FBX Binary  \0";return l.byteLength>=e.length&&e===ca(l,0,e.length)}function Xo(l){const e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"];let t=0;function a(n){const o=l[n-1];return l=l.slice(t+n),t++,o}for(let n=0;n<e.length;++n)if(a(1)===e[n])return!1;return!0}function _n(l){const e=/FBXVersion: (\d+)/,t=l.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function Dn(l){return l/46186158e3}const Yo=[];function wn(l,e,t,a){let n;switch(a.mappingType){case"ByPolygonVertex":n=l;break;case"ByPolygon":n=e;break;case"ByVertice":n=t;break;case"AllSame":n=a.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+a.mappingType)}a.referenceType==="IndexToDirect"&&(n=a.indices[n]);const o=n*a.dataSize,s=o+a.dataSize;return er(Yo,a.buffer,o,s)}const jn=new Zt,on=new Z;function ia(l){const e=new Ce,t=new Ce,a=new Ce,n=new Ce,o=new Ce,s=new Ce,c=new Ce,b=new Ce,d=new Ce,u=new Ce,f=new Ce,m=new Ce,v=l.inheritType?l.inheritType:0;l.translation&&e.setPosition(on.fromArray(l.translation));const A=dn(0);if(l.preRotation){const ae=l.preRotation.map(pt.degToRad);ae.push(A),t.makeRotationFromEuler(jn.fromArray(ae))}if(l.rotation){const ae=l.rotation.map(pt.degToRad);ae.push(l.eulerOrder||A),a.makeRotationFromEuler(jn.fromArray(ae))}if(l.postRotation){const ae=l.postRotation.map(pt.degToRad);ae.push(A),n.makeRotationFromEuler(jn.fromArray(ae)),n.invert()}l.scale&&o.scale(on.fromArray(l.scale)),l.scalingOffset&&c.setPosition(on.fromArray(l.scalingOffset)),l.scalingPivot&&s.setPosition(on.fromArray(l.scalingPivot)),l.rotationOffset&&b.setPosition(on.fromArray(l.rotationOffset)),l.rotationPivot&&d.setPosition(on.fromArray(l.rotationPivot)),l.parentMatrixWorld&&(f.copy(l.parentMatrix),u.copy(l.parentMatrixWorld));const B=t.clone().multiply(a).multiply(n),I=new Ce;I.extractRotation(u);const D=new Ce;D.copyPosition(u);const j=D.clone().invert().multiply(u),q=I.clone().invert().multiply(j),C=o,_=new Ce;if(v===0)_.copy(I).multiply(B).multiply(q).multiply(C);else if(v===1)_.copy(I).multiply(q).multiply(B).multiply(C);else{const Ae=new Ce().scale(new Z().setFromMatrixScale(f)).clone().invert(),We=q.clone().multiply(Ae);_.copy(I).multiply(B).multiply(We).multiply(C)}const ie=d.clone().invert(),H=s.clone().invert();let T=e.clone().multiply(b).multiply(d).multiply(t).multiply(a).multiply(n).multiply(ie).multiply(c).multiply(s).multiply(o).multiply(H);const h=new Ce().copyPosition(T),G=u.clone().multiply(h);return m.copyPosition(G),T=m.clone().multiply(_),T.premultiply(u.invert()),T}function dn(l){l=l||0;const e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return l===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[l]}function Tn(l){return l.split(",").map(function(t){return parseFloat(t)})}function ca(l,e,t){return e===void 0&&(e=0),t===void 0&&(t=l.byteLength),new TextDecoder().decode(new Uint8Array(l,e,t))}function Zo(l,e){for(let t=0,a=l.length,n=e.length;t<n;t++,a++)l[a]=e[t]}function er(l,e,t,a){for(let n=t,o=0;n<a;n++,o++)l[o]=e[n];return l}var tr=(function(){var l="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),a=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?c(e):c(l),o,s=WebAssembly.instantiate(n,{}).then(function(D){o=D.instance,o.exports.__wasm_call_ctors()});function c(D){for(var j=new Uint8Array(D.length),q=0;q<D.length;++q){var C=D.charCodeAt(q);j[q]=C>96?C-97:C>64?C-39:C+4}for(var _=0,q=0;q<D.length;++q)j[_++]=j[q]<60?a[j[q]]:(j[q]-60)*64+j[++q];return j.buffer.slice(0,_)}function b(D,j,q,C,_,ie,H){var T=D.exports.sbrk,h=C+3&-4,G=T(h*_),ae=T(ie.length),Ae=new Uint8Array(D.exports.memory.buffer);Ae.set(ie,ae);var We=j(G,C,_,ae,ie.length);if(We==0&&H&&H(G,h,_),q.set(Ae.subarray(G,G+C*_)),T(G-T(0)),We!=0)throw new Error("Malformed buffer data: "+We)}var d={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],m=0;function v(D){var j={object:new Worker(D),pending:0,requests:{}};return j.object.onmessage=function(q){var C=q.data;j.pending-=C.count,j.requests[C.id][C.action](C.value),delete j.requests[C.id]},j}function A(D){for(var j="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+I.name+";"+b.toString()+I.toString(),q=new Blob([j],{type:"text/javascript"}),C=URL.createObjectURL(q),_=f.length;_<D;++_)f[_]=v(C);for(var _=D;_<f.length;++_)f[_].object.postMessage({});f.length=D,URL.revokeObjectURL(C)}function B(D,j,q,C,_){for(var ie=f[0],H=1;H<f.length;++H)f[H].pending<ie.pending&&(ie=f[H]);return new Promise(function(T,h){var G=new Uint8Array(q),ae=++m;ie.pending+=D,ie.requests[ae]={resolve:T,reject:h},ie.object.postMessage({id:ae,count:D,size:j,source:G,mode:C,filter:_},[G.buffer])})}function I(D){var j=D.data;self.ready.then(function(q){if(!j.id)return self.close();try{var C=new Uint8Array(j.count*j.size);b(q,q.exports[j.mode],C,j.count,j.size,j.source,q.exports[j.filter]),self.postMessage({id:j.id,count:j.count,action:"resolve",value:C},[C.buffer])}catch(_){self.postMessage({id:j.id,count:j.count,action:"reject",value:_})}})}return{ready:s,supported:!0,useWorkers:function(D){A(D)},decodeVertexBuffer:function(D,j,q,C,_){b(o,o.exports.meshopt_decodeVertexBuffer,D,j,q,C,o.exports[d[_]])},decodeIndexBuffer:function(D,j,q,C){b(o,o.exports.meshopt_decodeIndexBuffer,D,j,q,C)},decodeIndexSequence:function(D,j,q,C){b(o,o.exports.meshopt_decodeIndexSequence,D,j,q,C)},decodeGltfBuffer:function(D,j,q,C,_,ie){b(o,o.exports[u[_]],D,j,q,C,o.exports[d[ie]])},decodeGltfBufferAsync:function(D,j,q,C,_){return f.length>0?B(D,j,q,u[C],d[_]):s.then(function(){var ie=new Uint8Array(D*j);return b(o,o.exports[u[C]],ie,D,j,q,o.exports[d[_]]),ie})}}})();const xe=["hips","spine","spine1","spine2","neck","head","leftshoulder","leftarm","leftforearm","lefthand","rightshoulder","rightarm","rightforearm","righthand","leftupleg","leftleg","leftfoot","lefttoebase","rightupleg","rightleg","rightfoot","righttoebase"],ht=["left","right"].flatMap(l=>["thumb","index","middle","ring","pinky"].flatMap(e=>[1,2,3].map(t=>`${l}hand${e}${t}`))),ct=[...xe,...ht],Jn=["headtop_end","lefthandmiddle1","lefthandindex1","lefthandpinky1","righthandmiddle1","righthandindex1","righthandpinky1","lefttoe_end","righttoe_end"],nr=l=>l.toLowerCase().replace(/^mixamorig\d*[:_]?/,"").replace(/(_end)?(_\d+)+$/,(e,t)=>t?"_end":"").replace(/[^a-z0-9_]/g,""),Mn={pelvis:"hips",spine:"spine",spine1:"spine1",spine2:"spine2",neck:"neck",head:"head",clavicle:"shoulder",upperarm:"arm",forearm:"forearm",hand:"hand",finger1:"handindex1",finger2:"handmiddle1",finger4:"handpinky1",thigh:"upleg",calf:"leg",foot:"foot",toe0:"toebase",headnub:"headtop_end",toe0nub:"toe_end"},ar=l=>{const e=l.toLowerCase().match(/^bip\d*[-_ ]+(?:(l|r)[-_ ]+)?([a-z]+\d*?)(?:_\d+)*$/);if(!e||!Mn[e[2]])return null;const t=e[1]==="l"?"left":e[1]==="r"?"right":"";return t||!/shoulder|arm|hand|leg|foot|toe/.test(Mn[e[2]])?t+Mn[e[2]]:null},Nn=(l,e,t,a,n)=>{const o=new _t;for(let H=e;H<t;H++)o.expandByPoint(a[l[H]]);const s=o.getSize(new Z),c=s.x>s.y&&s.x>s.z?"x":s.y>s.z?"y":"z",b=()=>{const H=l.slice(e,t).sort((T,h)=>a[T][c]-a[h][c]);return l.splice(e,t-e,...H),e+t>>1},d=s[c];if(d<1e-9)return b();const u=12,f=H=>Math.min(u-1,Math.floor((a[H][c]-o.min[c])/d*u)),m=Array.from({length:u},()=>({box:new _t,n:0}));for(let H=e;H<t;H++){const T=m[f(l[H])];T.n++,T.box.union(n(l[H]))}const v=new Z,A=H=>H.isEmpty()?0:(H.getSize(v),v.x*v.y+v.y*v.z+v.z*v.x),B=[],I=[];let D=new _t,j=0;for(let H=0;H<u-1;H++)D.union(m[H].box),j+=m[H].n,B.push(A(D)),I.push(j);D=new _t,j=0;let q=1/0,C=-1;for(let H=u-1;H>=1;H--){D.union(m[H].box),j+=m[H].n;const T=B[H-1]*I[H-1]+A(D)*j;I[H-1]>0&&j>0&&T<q&&(q=T,C=H-1)}if(C<0)return b();const _=[],ie=[];for(let H=e;H<t;H++)(f(l[H])<=C?_:ie).push(l[H]);return l.splice(e,t-e,..._,...ie),e+_.length},$n=async l=>{const t=(await new Ca().setMeshoptDecoder(tr).loadAsync(l)).scene;t.updateMatrixWorld(!0);const a=[];t.traverse(r=>{const p=r;if(!p.isSkinnedMesh&&!r.isMesh)return;const g=r.material;/toon|outline/i.test(g.name??"")||a.push(p)});const n=new Map;t.traverse(r=>{if(r.isBone){const p=ar(r.name)??nr(r.name);n.has(p)||n.set(p,r)}});const o=(r,p,g)=>{if(n.has(r)||!n.has(p))return;const x=n.get(p),y=new x.constructor;y.name=r,x.add(y),x.updateMatrixWorld(!0);const S=g(x.getWorldPosition(new Z),x.parent.getWorldPosition(new Z));y.position.copy(x.worldToLocal(S)),y.updateMatrixWorld(!0),n.set(r,y)};if(n.has("hips")&&n.has("neck")){const r=[];for(let p=n.get("neck").parent;p&&p!==n.get("hips");p=p.parent)r.unshift(p);r.length>=3&&["spine","spine1","spine2"].forEach((p,g)=>n.set(p,r[Math.round(g*(r.length-1)/2)]))}!n.has("headtop_end")&&n.has("head_end")&&n.set("headtop_end",n.get("head_end"));const s=xe.map(r=>n.get(r)?.getWorldQuaternion(new ge)??new ge);o("headtop_end","head",(r,p)=>r.clone().addScaledVector(r.clone().sub(p),1.8));for(const r of["left","right"])o(`${r}toe_end`,`${r}toebase`,(p,g)=>p.clone().addScaledVector(p.clone().sub(g).setY(0),.7));if(n.has("leftupleg")&&n.has("rightupleg")){const r=g=>n.get(g).getWorldPosition(new Z),p=r("leftupleg").sub(r("rightupleg")).cross(new Z(0,1,0)).normalize();for(const g of["left","right"]){const x=(y,S)=>y.clone().sub(S);o(`${g}handmiddle1`,`${g}hand`,(y,S)=>y.clone().addScaledVector(x(y,S),.4)),o(`${g}handindex1`,`${g}hand`,(y,S)=>y.clone().addScaledVector(x(y,S),.38).addScaledVector(p,x(y,S).length()*.12)),o(`${g}handpinky1`,`${g}hand`,(y,S)=>y.clone().addScaledVector(x(y,S),.33).addScaledVector(p,-x(y,S).length()*.12))}}for(const r of[...xe,...Jn])if(!n.has(r))throw new Error(`the rig has no bone like "${r}" (has ${[...n.keys()].slice(0,40).join(", ")} ...)`);const c=new Map,b=xe.map(r=>n.get(r));for(let r=a.length-1;r>=0;r--){const p=a[r];p.isSkinnedMesh&&!p.skeleton.bones.some(g=>b.includes(g)||b.some(x=>g.parent&&x===g.parent))&&(console.log(`echo: left out ${p.name} (not bound to the body)`),a.splice(r,1))}const d=r=>{if(c.has(r))return c.get(r);let p=r;for(;p&&!b.includes(p);)p=p.parent;const g=p?b.indexOf(p):0;return c.set(r,g),g},u=ht.map(r=>n.get(r)??null),f=u.every(Boolean);f&&console.log("echo: the rig has fingers");const m=new Map,v=r=>{if(m.has(r))return m.get(r);let p=r;for(;p&&!(f&&u.includes(p))&&!b.includes(p);)p=p.parent;const g=p?b.includes(p)?b.indexOf(p):xe.length+u.indexOf(p):0;return m.set(r,g),g},A=r=>n.get(r).getWorldPosition(new Z),B=A("leftupleg").distanceTo(A("leftleg"))+A("leftleg").distanceTo(A("leftfoot")),I=B>.6&&B<1.1?1:.9/B;console.log(`echo: legs ${B.toFixed(3)} m in the file, ${I===1?"kept at that size":`scaled by ${I.toFixed(3)}`}`);const D=[],j=[],q=[],C=new Map,_=new _t;a.forEach((r,p)=>{const g=r.geometry,x=g.getAttribute("position"),y=g.getAttribute("normal"),S=g.getAttribute("uv"),w=g.getAttribute("skinIndex"),L=g.getAttribute("skinWeight"),X=new Ce().copy(r.matrixWorld),de=[];for(let fe=0;fe<x.count;fe++){const ue=new Z().fromBufferAttribute(x,fe);r.isSkinnedMesh&&r.applyBoneTransform(fe,ue),ue.applyMatrix4(r.matrixWorld).multiplyScalar(I),_.expandByPoint(ue);const be=new Z().fromBufferAttribute(y,fe).transformDirection(X),Ie=new Array(xe.length).fill(0),qe=new Array(ct.length).fill(0);if(r.isSkinnedMesh&&w)for(let Oe=0;Oe<4;Oe++){const Be=L.getComponent(fe,Oe);if(Be<=0)continue;const tt=r.skeleton.bones[w.getComponent(fe,Oe)];Ie[d(tt)]+=Be,qe[v(tt)]+=Be}else Ie[d(r.parent??b[0])]=1,qe[d(r.parent??b[0])]=1;de.push({p:ue,n:be,uv:S?[S.getX(fe),S.getY(fe)]:[0,0],w:Ie,wf:qe})}D.push(de);const J=r.material;if(!C.has(J)){C.set(J,q.length);const fe=J.map?.image??null;q.push({color:J.color.toArray(),image:fe})}const V=g.getIndex(),ve=V?V.count:x.count;for(let fe=0;fe<ve;fe+=3){const ue=[0,1,2].map(be=>V?V.getX(fe+be):fe+be);j.push({v:ue,mesh:p,mat:C.get(J)})}});const ie=_.min.y;for(const r of D)for(const p of r)p.p.y-=ie;const H=new Map;for(const r of[...xe,...Jn,...f?ht:[]])H.set(r,A(r).multiplyScalar(I).setY(A(r).y*I-ie));const T=r=>H.get(r),h=T("hips"),G={thigh:T("leftupleg").distanceTo(T("leftleg")),shin:T("leftleg").distanceTo(T("leftfoot")),ankle:(T("leftfoot").y+T("rightfoot").y)/2,hipHalf:T("leftupleg").distanceTo(T("rightupleg"))/2,hipDrop:h.y-(T("leftupleg").y+T("rightupleg").y)/2,upperArm:T("leftarm").distanceTo(T("leftforearm")),foreArm:T("leftforearm").distanceTo(T("lefthand")),shoulderHalf:T("leftarm").distanceTo(T("rightarm"))/2,shoulderUp:(T("leftarm").y+T("rightarm").y)/2-h.y,chestUp:T("spine2").y-h.y,neckUp:T("neck").y-h.y,neckTopUp:T("head").y-h.y,headUp:(T("headtop_end").y-T("head").y)*.45,toe:Math.hypot(T("lefttoe_end").x-T("leftfoot").x,T("lefttoe_end").z-T("leftfoot").z),heel:.06,palm:T("lefthand").distanceTo(T("lefthandmiddle1"))*.75},ae=xe.map((r,p)=>p?d(b[p].parent):-1),Ae=new Set(["spine","spine1","spine2","neck","head"].map(r=>xe.indexOf(r))),We=(r,p,g)=>{const x=r.slice();for(let S=xe.length-1;S>0;S--)x[ae[S]]+=x[S];let y=0;for(;;){const S=xe.findIndex((w,L)=>ae[L]===y&&x[L]>p*.5);if(S<0)break;g&&x[y]-x[S]>p*.35&&g.add(y),y=S}return g&&xe.forEach((S,w)=>ae[w]===y&&Ae.has(w)&&x[w]>p*.3&&g.add(w)),y},Me=xe.map(()=>[]);j.forEach((r,p)=>{const g=r.v.map(S=>D[r.mesh][S]),x=new Array(xe.length).fill(0);for(const S of g)S.w.forEach((w,L)=>x[L]+=w);const y=new Set([We(x,3)]);for(const S of g)y.add(We(S.w,1,y));y.forEach(S=>Me[S].push(p))});const we=[],Se=[],Pe=[],Q=[],ee=(r,p)=>D[j[r].mesh][j[r].v[p]],Ue=r=>new _t().setFromPoints([ee(r,0).p,ee(r,1).p,ee(r,2).p]);Me.forEach((r,p)=>{if(!r.length)return;const g=r.map(w=>[0,1,2].reduce((L,X)=>L.add(ee(w,X).p),new Z).divideScalar(3)),x=r.map((w,L)=>L),y=we.length/8,S=(w,L)=>{const X=we.length/8;we.push(0,0,0,0,0,0,0,0);const de=new _t;for(let ue=w;ue<L;ue++)for(let be=0;be<3;be++)de.expandByPoint(ee(r[x[ue]],be).p);const J=(ue,be)=>{we.splice(X*8,8,de.min.x,de.min.y,de.min.z,ue,de.max.x,de.max.y,de.max.z,be)};if(L-w<=4){const ue=Se.length/12;for(let be=w;be<L;be++){const Ie=r[x[be]],[qe,Oe,Be]=[0,1,2].map(zt=>ee(Ie,zt)),tt=Oe.p.clone().sub(qe.p),rt=Be.p.clone().sub(qe.p);Se.push(qe.p.x,qe.p.y,qe.p.z,0,tt.x,tt.y,tt.z,0,rt.x,rt.y,rt.z,0),Pe.push(qe.n.x,qe.n.y,qe.n.z,qe.uv[0],Oe.n.x,Oe.n.y,Oe.n.z,Oe.uv[0],Be.n.x,Be.n.y,Be.n.z,Be.uv[0],qe.uv[1],Oe.uv[1],Be.uv[1],j[Ie].mat)}return J(ue,L-w|2147483648),X}const V=Nn(x,w,L,g,ue=>Ue(r[ue])),ve=S(w,V),fe=S(V,L);return J(ve,fe),X};S(0,r.length),Q.push({bone:p,root:y,count:r.length})});const Fe=new Float32Array(we),He=new Uint32Array(Fe.buffer);for(let r=0;r<we.length;r+=8)He[r+3]=we[r+3],He[r+7]=we[r+7]>>>0;const at=[];let he=0;for(const r of D)at.push(he),he+=r.length;const Qe=new Float32Array(he*16);D.forEach((r,p)=>r.forEach((g,x)=>{const y=g.wf.map((w,L)=>[w,L]).sort((w,L)=>L[0]-w[0]).slice(0,4),S=y.reduce((w,[L])=>w+L,0)||1;Qe.set([g.p.x,g.p.y,g.p.z,g.uv[0],g.n.x,g.n.y,g.n.z,g.uv[1],...y.map(([w])=>w/S),...y.map(([,w])=>w)],(at[p]+x)*16)}));const lt=[],Xe=[],Ye=[];{const r=j.map((x,y)=>y),p=r.map(x=>[0,1,2].reduce((y,S)=>y.add(ee(x,S).p),new Z).divideScalar(3)),g=(x,y,S)=>{const w=Xe.length/8;Xe.push(0,0,0,0,0,0,0,0),Ye.push(S);const L=new _t;for(let J=x;J<y;J++)for(let V=0;V<3;V++)L.expandByPoint(ee(r[J],V).p);const X=(J,V)=>Xe.splice(w*8,8,L.min.x,L.min.y,L.min.z,J,L.max.x,L.max.y,L.max.z,V);if(y-x<=4){const J=lt.length/4;for(let V=x;V<y;V++){const ve=j[r[V]];lt.push(...ve.v.map(fe=>at[ve.mesh]+fe),ve.mat)}return X(J,y-x|2147483648),w}const de=Nn(r,x,y,p,Ue);return X(g(x,de,S+1),g(de,y,S+1)),w};g(0,r.length,0)}const ut=new Float32Array(Xe);{const r=new Uint32Array(ut.buffer);for(let p=0;p<Xe.length;p+=8)r[p+3]=Xe[p+3],r[p+7]=Xe[p+7]>>>0}const Lt=Math.max(...Ye);console.log(`echo: skinned BVH ${Ye.length} nodes, ${Lt+1} levels`);const vt=[],Je=[];for(let r=Lt;r>=0;r--){const p=vt.length;Ye.forEach((g,x)=>g===r&&vt.push(x)),Je.push([p,vt.length-p])}const Gt={verts:Qe,count:he,tris:new Uint32Array(lt),nodes:ut,order:new Uint32Array(vt),levels:Je},Ee=r=>new Z(r[0],r[1],r[2]),Le=(r,p)=>{const g=r.clone().normalize(),x=p.clone().sub(g.clone().multiplyScalar(p.dot(g))).normalize();return new Ce().makeBasis(g,x,g.clone().cross(x))},_e=(r,p,g,x)=>new ge().setFromRotationMatrix(Le(r,p).multiply(Le(g,x).transpose())),ot=T("leftupleg").clone().sub(T("rightupleg")).normalize(),It=new Z(0,1,0),gt=ot.clone().cross(It).normalize(),st={hipD:It,hipH:ot,chestD:T("neck").clone().sub(T("spine2")).normalize(),chestH:T("leftarm").clone().sub(T("rightarm")).normalize(),headD:T("headtop_end").clone().sub(T("head")).normalize(),headH:ot},St=xe.map(r=>{let p=n.get(r).parent;for(;p&&!b.includes(p);)p=p.parent;return p?b.indexOf(p):-1}),wt=(r,p,g)=>{const x=Math.min(1,Math.max(0,(g-r)/(p-r)));return x*x*(3-2*x)},Nt=(r,p,g,x,y,S)=>{const w=p.clone().applyQuaternion(r),L=w.clone().addScaledVector(g,-w.dot(g)).normalize(),X=g.clone().cross(L).normalize(),de=y.clone().addScaledVector(g,-y.dot(g)),J=wt(.03,.12,de.length()/S),V=new ge().setFromUnitVectors(g,x);return[X.multiplyScalar(1-J).addScaledVector(de.normalize(),J).normalize().applyQuaternion(V),w.applyQuaternion(V)]},Ot=(r,p,g)=>{const x=g.clone().addScaledVector(r,-g.dot(r)).normalize(),y=r.clone().cross(p),S=wt(.05,.25,y.length());return y.normalize(),y.dot(x)<0&&y.negate(),x.multiplyScalar(1-S).addScaledVector(y,S).normalize()},ft=(r,p,g,x,y)=>{const S=p.clone().sub(r),w=Math.min(Math.max(S.length(),.001),g+x-1e-4),L=S.normalize(),X=(g*g-x*x+w*w)/(2*w),de=Math.sqrt(Math.max(g*g-X*X,0)),J=y.clone().sub(L.clone().multiplyScalar(y.dot(L))).normalize();return[r.clone().addScaledVector(L,X).addScaledVector(J,de),r.clone().addScaledVector(L,w)]},et=(r,p)=>{const[g,x,y]=r.map(T),S=x.clone().sub(g).normalize(),w=y.clone().sub(x).normalize(),L=S.clone().cross(p).normalize();return{u0:S,f0:w,hinge0:L,l1:g.distanceTo(x),l2:x.distanceTo(y)}},yt=et(["leftarm","leftforearm","lefthand"],gt),dt=et(["rightarm","rightforearm","righthand"],gt),it=et(["leftupleg","leftleg","leftfoot"],gt.clone().negate()),Pt=et(["rightupleg","rightleg","rightfoot"],gt.clone().negate()),Dt=r=>{const p=T(`${r}handmiddle1`).clone().sub(T(`${r}hand`)).normalize();let g=p.clone().cross(T(`${r}handindex1`).clone().sub(T(`${r}handpinky1`))).normalize();return g.y>0&&g.negate(),{d:p,face:g}},xt=Dt("left"),kt=Dt("right"),Bt=r=>T(`${r}toe_end`).clone().sub(T(`${r}foot`)).normalize(),Vt=Bt("left"),Ft=Bt("right"),Y=xe.reduce((r,p,g)=>(r[p]=g,r),{}),W=xe.map(r=>T(r)),z=xe.map(()=>new ge),K=xe.map(()=>new Z),U=ht.length,oe=ht.map(()=>new ge),te=ht.map(r=>Y[r.startsWith("left")?"lefthand":"righthand"]),pe=ht.map((r,p)=>f?T(r):W[te[p]]),ce=ht.map((r,p)=>r.endsWith("1")?-1:p-1),se=ht.map(()=>new ge),me=ht.map(()=>new Z),De=new Ce,R=r=>{const p=St[r];K[r].copy(W[r]).sub(W[p]).applyQuaternion(z[p]).add(K[p])},le=(r,p,g,x)=>{const y=_e(Ee(r.hipY).lerp(Ee(r.chestY),.3),Ee(r.hipX),st.hipD,st.hipH),S=_e(Ee(r.chestY),Ee(r.chestX),st.chestD,st.chestH),w=Ee(r.look),L=Ee(r.hup),X=_e(L,L.clone().cross(w),st.headD,st.headH);z[Y.hips].copy(y),K[Y.hips].copy(Ee(r.pelvis)),z[Y.spine].slerpQuaternions(y,S,1/3),z[Y.spine1].slerpQuaternions(y,S,2/3),z[Y.spine2].copy(S),z[Y.neck].slerpQuaternions(S,X,.5),z[Y.head].copy(X),z[Y.leftshoulder].copy(S),z[Y.rightshoulder].copy(S);for(const V of["spine","spine1","spine2","neck","head","leftshoulder","rightshoulder","leftarm","rightarm","leftupleg","rightupleg"])R(Y[V]);const de=(V,ve,fe,ue,be,Ie,qe)=>{const Oe=K[Y[`${V}arm`]],[Be,tt]=ft(Oe,Ee(fe),ve.l1,ve.l2,Ee(ue)),rt=Be.clone().sub(Oe).normalize(),zt=tt.clone().sub(Be).normalize();let bt=rt.clone().cross(zt);bt.length()<.05&&(bt=rt.clone().cross(Ee(ue).negate())),bt.normalize(),z[Y[`${V}arm`]].copy(_e(rt,bt,ve.u0,ve.hinge0)),z[Y[`${V}forearm`]].copy(_e(zt,bt,ve.f0,ve.hinge0)),R(Y[`${V}forearm`]),R(Y[`${V}hand`]),z[Y[`${V}hand`]].copy(_e(Ee(be),Ee(Ie),qe.d,qe.face))};de("left",yt,r.wR,r.poleR,r.handDirR,r.palmR,xt),de("right",dt,r.wL,r.poleL,r.handDirL,r.palmL,kt);const J=(V,ve,fe,ue,be,Ie,qe)=>{const Oe=K[Y[`${V}upleg`]],[Be,tt]=ft(Oe,Ee(fe),ve.l1,ve.l2,Ee(be)),rt=Be.clone().sub(Oe).normalize(),zt=tt.clone().sub(Be).normalize();let bt=rt.clone().cross(zt);bt.length()<.05&&(bt=rt.clone().cross(Ee(be).negate())),bt.normalize(),z[Y[`${V}upleg`]].copy(_e(rt,bt,ve.u0,ve.hinge0)),z[Y[`${V}leg`]].copy(_e(zt,bt,ve.f0,ve.hinge0)),R(Y[`${V}leg`]),R(Y[`${V}foot`]);const nn=Ee(ue).sub(tt).normalize(),fn=new Z(0,1,0).cross(Ee(Ie)).normalize(),Qt=_e(nn,fn,qe,ot);z[Y[`${V}foot`]].copy(Qt),z[Y[`${V}toebase`]].copy(Qt),R(Y[`${V}toebase`])};J("left",it,r.aR,r.toeR,r.kpR,r.footR,Vt),J("right",Pt,r.aL,r.toeL,r.kpL,r.footL,Ft),oe.forEach(V=>V.identity()),je(p,g,x)},Re=(r,p,g,x,y,S)=>{De.makeRotationFromQuaternion(r).transpose();const w=g.clone().sub(p.clone().applyMatrix4(De)),L=De.elements,X=x?-1:1;y.set([L[0],L[4],L[8]*X,w.x,L[1],L[5],L[9]*X,w.y,L[2],L[6],L[10]*X,w.z],S)},Te=()=>{ht.forEach((r,p)=>{const g=te[p];if(!f){se[p].copy(z[g]),me[p].copy(K[g]);return}se[p].copy(z[g]).multiply($t[g]).multiply(oe[p]).multiply(Ge[g]);const x=ce[p],[y,S,w]=x<0?[z[g],K[g],W[g]]:[se[x],me[x],pe[x]];me[p].copy(pe[p]).sub(w).applyQuaternion(y).add(S)})},je=(r,p,g)=>{xe.forEach((x,y)=>Re(z[y],K[y],W[y],r,p,g+y*12)),Te(),ht.forEach((x,y)=>Re(se[y],me[y],pe[y],r,p,g+(xe.length+y)*12))},ne=new ge().setFromAxisAngle(new Z(0,1,0),-Math.atan2(-ot.z,ot.x)),Ge=xe.map(()=>ne.clone());{const r=new Z(0,-1,0),p=w=>new Z(w==="left"?1:-1,0,0);for(const w of["left","right"]){const L=[[`${w}arm`,`${w}forearm`,p(w)],[`${w}forearm`,`${w}hand`,p(w)],[`${w}hand`,`${w}handmiddle1`,p(w)],[`${w}upleg`,`${w}leg`,r],[`${w}leg`,`${w}foot`,r]];for(const[X,de,J]of L){const V=new ge().setFromUnitVectors(T(de).clone().sub(T(X)).normalize().applyQuaternion(ne),J).multiply(ne);if(Ge[Y[X]].copy(V),X.endsWith("leg")&&!X.endsWith("upleg"))for(const ve of[Y[`${w}foot`],Y[`${w}toebase`]])Ge[ve].copy(V)}}const g=new Z(0,1,0),x=new ge().setFromUnitVectors(T("head").clone().sub(T("neck")).normalize().applyQuaternion(ne),g).multiply(ne),y=new ge().setFromUnitVectors(T("headtop_end").clone().sub(T("head")).normalize().applyQuaternion(ne),g).multiply(ne);Ge[Y.neck].copy(x),Ge[Y.head].copy(y);const S=Math.max(...Ge.map(w=>2*Math.acos(Math.min(1,Math.abs(w.w)))*180/Math.PI));S>10&&console.log(`echo: the rig rests ${S.toFixed(0)} degrees off a T at most; turned into one`)}const $t=Ge.map(r=>r.clone().invert()),Ze=(r,p)=>{for(let g=0;g<xe.length;g++)z[g].copy(r[g]).multiply(Ge[g]);for(let g=0;g<U;g++)oe[g].copy(r[xe.length+g]??new ge);K[Y.hips].copy(p);for(let g=1;g<xe.length;g++)R(g)},Ct=()=>{for(let r=1;r<xe.length;r++)R(r)},jt=xe.map((r,p)=>xe.map((g,x)=>x).filter(g=>{let x=g;for(;x>=0&&x!==p;)x=St[x];return x===p})),i=(r,p)=>{for(const g of jt[r])z[g].premultiply(p)},k=(r,p,g=1.3)=>{if(p<=0)return;const x=K[Y.head].clone().add(new Z(0,.08,0)),y=gt.clone().applyQuaternion(z[Y.head]),S=r.clone().sub(x).normalize(),w=new ge().setFromUnitVectors(y,S),L=2*Math.acos(Math.min(1,Math.abs(w.w)));L>g&&w.slerp(new ge,1-g/L);for(const[X,de]of[["spine2",.25],["neck",.3],["head",.45]])i(Y[X],new ge().slerp(w,de*p));Ct()},F=r=>{const p=r==="left"?xt:kt;return{centre:re(`${r}hand`).lerp(re(`${r}handmiddle1`),.6),face:p.face.clone().applyQuaternion(z[Y[`${r}hand`]]),dir:p.d.clone().applyQuaternion(z[Y[`${r}hand`]])}},P=(r,p,g,x)=>{if(g<=0)return;const y=r==="left"?yt:dt,S=r==="left"?xt:kt,[w,L,X]=[Y[`${r}arm`],Y[`${r}forearm`],Y[`${r}hand`]],de=F(r),J=x?x.dir.clone().normalize():de.dir,V=x?x.face.clone().normalize():de.face,ve=p.clone().addScaledVector(V,-.018).addScaledVector(J,-G.palm/.75*.6),fe=K[w].clone(),ue=ve.clone().sub(fe).normalize(),[be,Ie]=Nt(z[L],y.hinge0,K[X].clone().sub(fe).normalize(),ue,K[L].clone().sub(fe),y.l1+y.l2),[qe,Oe]=ft(fe,ve,y.l1,y.l2,be),Be=qe.clone().sub(fe).normalize(),tt=Oe.clone().sub(qe).normalize(),rt=Ot(Be,tt,Ie),zt=z[L].clone(),bt=_e(Be,rt,y.u0,y.hinge0),nn=_e(tt,rt,y.f0,y.hinge0),fn=x?_e(J,V,S.d,S.face):nn.clone().multiply(zt.clone().invert()).multiply(z[X]);z[w].slerp(bt,g),z[L].slerp(nn,g),z[X].slerp(fn,g);for(const Qt of jt[X])Qt!==X&&z[Qt].copy(z[X]);Ct()},M=ht.map((r,p)=>{const x=(r.startsWith("left")?"left":"right")==="left"?xt:kt,y=p-p%3;return(p%3===2?pe[p].clone().add(pe[p].clone().sub(pe[p-1])):pe[p+1]).clone().sub(pe[y]).normalize().cross(x.face).normalize().applyQuaternion(Ge[te[p]])}),O=(r,p,g,x=0)=>{if(p<=0||!f)return;const y=new ge;ht.forEach((S,w)=>{if(!S.startsWith(r))return;const L=S.includes("thumb"),X=w%3+1;if(y.setFromAxisAngle(M[w],(L?.5:1)*g*X),x&&!L){const de=["index","middle","ring","pinky"].findIndex(V=>S.includes(V)),J=r==="left"?xt:kt;y.premultiply(new ge().setFromAxisAngle(J.face.clone().applyQuaternion(Ge[te[w]]),x*(de-1.5)*(r==="left"?1:-1)))}oe[w].slerp(y,p)})},N=(r,p,g)=>{if(g<=0)return;const x=r==="left"?it:Pt,[y,S,w]=[Y[`${r}upleg`],Y[`${r}leg`],Y[`${r}foot`]],L=K[y].clone(),X=K[w].clone().lerp(p,g),de=X.clone().sub(L).normalize(),[J,V]=Nt(z[S],x.hinge0,K[w].clone().sub(L).normalize(),de,K[S].clone().sub(L),x.l1+x.l2),[ve,fe]=ft(L,X,x.l1,x.l2,J),ue=ve.clone().sub(L).normalize(),be=fe.clone().sub(ve).normalize(),Ie=Ot(ue,be,V),qe=z[S].clone();z[y].copy(_e(ue,Ie,x.u0,x.hinge0)),z[S].copy(_e(be,Ie,x.f0,x.hinge0));const Oe=z[S].clone().multiply(qe.invert()),Be=be.dot(new Z(Oe.x,Oe.y,Oe.z)),tt=new ge(be.x*Be,be.y*Be,be.z*Be,Oe.w).normalize();z[w].premultiply(tt),z[Y[`${r}toebase`]].premultiply(tt),Ct()},ke={headtop_end:"head",lefttoe_end:"lefttoebase",righttoe_end:"righttoebase",lefthandmiddle1:"lefthand",righthandmiddle1:"righthand"},re=r=>{const p=ke[r];return p?T(r).clone().sub(W[Y[p]]).applyQuaternion(z[Y[p]]).add(K[Y[p]]):K[Y[r]].clone()},ze=()=>{const r=x=>re(x).toArray(),p=(x,y,S=.5)=>re(x).lerp(re(y),S).toArray(),g=x=>p(`${x}hand`,`${x}handmiddle1`,.6);return[[p("head","headtop_end",.35),p("head","headtop_end",.65),.1],[r("neck"),r("head"),.05],[r("spine"),r("spine2"),.13],[r("leftarm"),r("rightarm"),.07],[r("leftupleg"),r("rightupleg"),.11],[r("leftarm"),r("leftforearm"),.05],[r("leftforearm"),r("lefthand"),.042],[g("left"),g("left"),.05],[r("rightarm"),r("rightforearm"),.05],[r("rightforearm"),r("righthand"),.042],[g("right"),g("right"),.05],[r("leftupleg"),r("leftleg"),.08],[r("leftleg"),r("leftfoot"),.055],[r("leftfoot"),r("lefttoe_end"),.045],[r("rightupleg"),r("rightleg"),.08],[r("rightleg"),r("rightfoot"),.055],[r("rightfoot"),r("righttoe_end"),.045]]};return{pieces:Q,nodes:Fe,tris:new Float32Array(Se),attrs:new Float32Array(Pe),materials:q,dims:G,pose:le,poseDelta:Ze,write:je,at:re,caps:ze,lookAt:k,palmOf:F,reachPalm:P,reachFoot:N,fwd0:gt,deltas:()=>[...z.map((r,p)=>r.clone().multiply($t[p])),...oe.map(r=>r.clone())],fingers:O,hasFingers:f,hipsAt:()=>K[Y.hips].clone(),restHips:T("hips").y,triangles:j.length,height:_.max.y-_.min.y,skin:Gt,restQ:s,tFix:Ge}},or=(l,e=1024)=>{const a=new OffscreenCanvas(e,e).getContext("2d",{willReadFrequently:!0});return l.materials.map(o=>{a.fillStyle="#fff",a.fillRect(0,0,e,e),o.image&&a.drawImage(o.image,0,0,e,e);const[s,c,b]=o.color.map(d=>Math.round(255*Math.pow(Math.min(1,d),1/2.2)));return(s<255||c<255||b<255)&&(a.globalCompositeOperation="multiply",a.fillStyle=`rgb(${s},${c},${b})`,a.fillRect(0,0,e,e),a.globalCompositeOperation="source-over"),a.getImageData(0,0,e,e)})},qn=l=>l.toLowerCase().replace(/^mixamorig\d*[:_]?/,"").replace(/(_end)?(_\d+)+$/,(e,t)=>t?"_end":"").replace(/[^a-z0-9_]/g,""),la=Object.assign({"/motion/GV Echo.fbx":lo,"/motion/Look Over Shoulder Mixamo.fbx":fo,"/motion/Looking Around Mixamo.fbx":bo,"/motion/Petting Mixamo.fbx":ho,"/motion/Picking Up Mixamo.fbx":po,"/motion/Standard Walk.fbx":uo,"/motion/Standing React Large Back (1).fbx":go,"/motion/Throw.fbx":mo,"/motion/Throwing.fbx":vo,"/motion/Walking Turn 180.fbx":wo}),En=Object.keys(la).map(l=>l.replace(/^\/motion\/|\.fbx$/g,"")),Rn=async l=>{const e=await new Uo().loadAsync(la[`/motion/${l}.fbx`]),t=e.animations[0],a=[];e.traverse(G=>G.isBone&&a.push(G));const n=new Map(a.map(G=>[qn(G.name),G]));for(const G of xe)if(!n.has(G))throw new Error(`${l}: no bone like ${G}`);e.updateMatrixWorld(!0);const o=new Map(a.map(G=>[G,G.getWorldQuaternion(new ge)])),s=n.get("hips"),c=s.getWorldPosition(new Z),b=c.y>5?1/100:1,d=new Map;for(const G of t.tracks){const[ae,Ae]=G.name.split(".");d.set(`${qn(ae)}.${Ae}`,{times:G.times,values:G.values,kind:Ae})}const u=30,f=Math.max(2,Math.round(t.duration*u)+1),m=ct.length,v=new Float32Array(f*m*4),A=new Float32Array(f*3),B=new Map(a.map(G=>[G,G.quaternion.clone()])),I=(G,ae,Ae,We)=>{const Me=G.times;let we=0;for(;we<Me.length-2&&Me[we+1]<=ae;)we++;const Se=Math.min(1,Math.max(0,(ae-Me[we])/Math.max(1e-6,Me[we+1]-Me[we])));for(let Pe=0;Pe<Ae;Pe++)We[Pe]=G.values[we*Ae+Pe]*(1-Se)+G.values[(we+1)*Ae+Pe]*Se},D=[0,0,0,0],j=new Map,q=(s.parent??e).getWorldQuaternion(new ge),C=(s.parent??e).matrixWorld;for(let G=0;G<f;G++){const ae=Math.min(t.duration,G/u);for(const we of a){const Se=d.get(`${qn(we.name)}.quaternion`);Se&&(I(Se,ae,4,D),Math.hypot(D[0],D[1],D[2],D[3])>1e-6&&B.get(we).set(D[0],D[1],D[2],D[3]).normalize())}j.clear();const Ae=we=>{if(j.has(we))return j.get(we);const Se=we.parent,Q=(Se&&Se.isBone?Ae(Se):q).clone().multiply(B.get(we));return j.set(we,Q),Q};xe.forEach((we,Se)=>{const Pe=n.get(we);let Q=Ae(Pe).clone().multiply(o.get(Pe).clone().invert());if(![Q.x,Q.y,Q.z,Q.w].every(Number.isFinite)){const ee=(G*m+Math.max(0,Se-1))*4;Q=new ge(v[ee],v[ee+1],v[ee+2],v[ee+3])}v.set([Q.x,Q.y,Q.z,Q.w],(G*m+Se)*4)}),ht.forEach((we,Se)=>{const Pe=n.get(we),Q=n.get(we.startsWith("left")?"lefthand":"righthand");let ee=new ge;Pe&&(ee=Ae(Q).clone().multiply(o.get(Q).clone().invert()).invert().multiply(Ae(Pe).clone().multiply(o.get(Pe).clone().invert())),[ee.x,ee.y,ee.z,ee.w].every(Number.isFinite)||ee.identity()),v.set([ee.x,ee.y,ee.z,ee.w],(G*m+xe.length+Se)*4)});const We=d.get("hips.position"),Me=new Z;We?(I(We,ae,3,D),Me.set(D[0],D[1],D[2]).applyMatrix4(C)):Me.copy(c),A.set([(Me.x-c.x)*b,Me.y*b,(Me.z-c.z)*b],G*3)}const _=new ge(v[0],v[1],v[2],v[3]),ie=new Z(0,0,1).applyQuaternion(_),H=new ge().setFromAxisAngle(new Z(0,1,0),-Math.atan2(ie.x,ie.z)),T=new ge,h=new Z;for(let G=0;G<f;G++){for(let ae=0;ae<xe.length;ae++){const Ae=(G*m+ae)*4;T.set(v[Ae],v[Ae+1],v[Ae+2],v[Ae+3]).premultiply(H),v.set([T.x,T.y,T.z,T.w],Ae)}h.set(A[G*3],A[G*3+1],A[G*3+2]).applyQuaternion(H),A.set([h.x,h.y,h.z],G*3)}return{name:l,duration:t.duration,frames:f,fps:u,delta:v,hips:A,restHips:c.y*b,restQ:xe.map(G=>o.get(n.get(G)).clone())}},ln=(l,e,t,a)=>{const n=Math.min(l.frames-1.001,Math.max(0,e*l.fps)),o=Math.floor(n),s=n-o,c=l.delta,b=new ge,d=new ge;for(let f=0;f<ct.length;f++){const m=(o*ct.length+f)*4,v=m+ct.length*4;b.set(c[m],c[m+1],c[m+2],c[m+3]),d.set(c[v],c[v+1],c[v+2],c[v+3]),t[f].slerpQuaternions(b,d,s)}const u=l.hips;a.set(u[o*3]*(1-s)+u[o*3+3]*s,u[o*3+1]*(1-s)+u[o*3+4]*s,u[o*3+2]*(1-s)+u[o*3+5]*s)},en=new Z(0,1,0),rn=l=>new ge().setFromAxisAngle(en,l),Et=l=>{const e=new Z(0,0,1).applyQuaternion(l);return Math.atan2(e.x,e.z)},tn=(l,e=0,t=1)=>Math.min(t,Math.max(e,l)),Ve=(l,e,t)=>{const a=tn((t-l)/(e-l));return a*a*(3-2*a)},sn=(l,e,t,a=.3)=>Ve(e-a,e,l)*(1-Ve(t,t+a,l)),$=(l,e,t)=>new Z(l,e,t),yn=(l,e)=>l+Math.atan2(Math.sin(e-l),Math.cos(e-l)),Qn=ct.map(l=>ct.indexOf(l.startsWith("left")?l.replace("left","right"):l.startsWith("right")?l.replace("right","left"):l)),bn=xe.length,rr=.6,sr=(l,e)=>{const t=d=>2*Math.acos(Math.min(1,Math.abs(d.w)));if(!["hips","spine","spine1","spine2","neck","head"].map(d=>xe.indexOf(d)).every(d=>t(l.restQ[d].clone().multiply(e.restQ[d].clone().invert()))<.03))return l;const n=xe.map((d,u)=>l.restQ[u].clone().multiply(e.restQ[u].clone().invert()).multiply(e.tFix[u].clone().invert())),o=l.delta.slice(),s=ct.length,c=new ge;for(let d=0;d<l.frames;d++)for(let u=0;u<xe.length;u++){const f=(d*s+u)*4;c.set(o[f],o[f+1],o[f+2],o[f+3]).multiply(n[u]),o.set([c.x,c.y,c.z,c.w],f)}const b=Math.max(...n.map(t));return console.log(`echo: ${l.name} was made on this rig: played from its own rest (up to ${(b*180/Math.PI).toFixed(1)} deg off the T)`),{...l,delta:o}},ir=(l,e,t)=>{const a=l.apothem,n=t.perf&&t.events?{clip:sr(t.perf,e),ev:t.events}:null;let o=l.delay;const s=l.ball,c=l.lane,b=l.gravity,d=e.restHips/(n?n.clip:t.walk).restHips,u=a-l.spot,f=a-.5,m=i=>$(i.x,i.y,2*a-i.z),v=.3,A=(i,k)=>{const F=ct.map(()=>new ge),P=new Z;return ln(i,k,F,P),{q:F,h:P.multiplyScalar(d)}},B=A(t.walk,0).h,I=A(t.walk,t.walk.duration).h,D=Math.hypot(I.x-B.x,I.z-B.z),j=D/t.walk.duration,q=["left","right"].map(i=>{const k=t.walk.frames-1,F=[];for(let M=0;M<=k;M++){const O=A(t.walk,M/t.walk.fps);e.poseDelta(O.q,O.h),F.push(e.at(`${i}foot`))}const P=Math.min(...F.map(M=>M.y));return F.slice(0,k).map((M,O)=>{const N=F[O+1],ke=Math.hypot(N.x-M.x,N.z-M.z)*t.walk.fps;return M.y<P+.03&&ke<.45})}),C=t.walk.duration/2,_=.45,ie=(()=>{const i=q[0];let k=[0,0];for(let F=0;F<i.length;F++){if(!i[F]||F>0&&i[F-1])continue;let P=F;for(;P+1<i.length&&i[P+1];)P++;P-F>k[1]-k[0]&&(k=[F,P])}return(k[0]+k[1])/2/t.walk.fps})(),H=1.75,T=2.2,h={hit:0,look:1,toBall:2.2,pick:4,grab:0,toSpot:0,stand:0,toss:0,caught:0,echoToss:0,curious:0,toGlass0:0,toGlass1:0,press:0,leave:0,back0:0,back1:0,glance:0,turn2:0,throw0:0,throw:0,after:0,ack:-1},G={c0:.6,c1:5.8,down:.85,up:1.1,look:.9},ae=G.down+G.up+G.look;h.grab=h.pick+G.down,h.toSpot=h.pick+ae;const Ae=1.7;h.stand=h.toSpot+Ae,h.toss=h.stand+.5,h.caught=h.toss+l.air,h.echoToss=h.toss+o,h.curious=h.echoToss+l.air+.2,h.toGlass0=h.curious+.3;const We=Math.max(2,Math.round((f-u)/(D/2))),Me=We*C+_,we=Math.max(1.2,(f-u)/j+.3);h.toGlass1=h.toGlass0+Me,h.press=h.toGlass1+.45,h.leave=h.press+o-.3,h.back0=h.leave+.85,h.back1=h.back0+we,h.glance=h.back0,h.turn2=h.back1,h.throw0=h.turn2+.95;const Se=.9;h.throw=h.throw0+(H-Se),h.after=h.throw0+(2.7-Se);let Pe=l.air;if(n){const i=n.ev,k=i.hit??0;for(const[F,P]of Object.entries(i))F!=="hit"&&F!=="delay"&&F in h&&P!==void 0&&(h[F]=P-k);h.hit=0,o=i.delay??h.leave-h.press+.3,i.caught!==void 0&&i.toss!==void 0?Pe=h.caught-h.toss:h.caught=h.toss+Pe,h.echoToss=h.toss+o,i.curious===void 0&&(h.curious=h.echoToss+Pe+.2),i.glance===void 0&&(h.glance=h.back0),i.after===void 0&&(h.after=h.throw+1),console.log(`echo: performance ${n.clip.name}: ${n.clip.duration.toFixed(2)} s, delay ${o.toFixed(2)} s, ball up ${Pe.toFixed(2)} s, beats ${JSON.stringify(h,(F,P)=>typeof P=="number"?+P.toFixed(2):P)}`)}const Q=Math.min(l.flight,o-(h.throw-h.back1)-.4),ee=h.throw+Q,Ue=ee-o,Fe=[],He=$(c,0,u),at=$(c,0,f),he=i=>Fe.push({yaw0:0,yaw1:0,turn:.4,roam:1,...i}),Qe=(i,k)=>{const F=i.t1-i.t0,P=tn((k-i.t0)/F),M=Math.min(.5,i.walk.easeIn/F),O=Math.min(.5,i.walk.easeOut/F),N=(ze,r)=>r>0?r*((ze/r)**3-(ze/r)**4/2):0,ke=1-(M+O)/2;return(P<M?N(P,M):P<=1-O?M/2+(P-M):ke-N(1-P,O))/ke},lt=i=>i.steps??Math.max(1,Math.round(i.walk.to.distanceTo(i.walk.from)/(D/2))),Xe=(i,k)=>(i.walk.easeIn>0?ie:0)+Qe(i,k)*lt(i)*C,Ye=(i,k)=>{const F=B.clone().lerp(I,i/t.walk.duration);return $(k.x-F.x,0,k.z-F.z)},ut=i=>tn(i.walk.to.distanceTo(i.walk.from)/lt(i)/(D/2),.35,1.3),Lt=(i,k)=>{const F=i.walk.to.clone().sub(i.walk.from).setY(0).normalize(),P=Ve(i.t0,i.t0+(i.blend??v),k)*(1-Ve(i.t1-.25,i.t1,k)),M=1+(ut(i)-1)*P,O=e.at("hips");for(const N of["left","right"]){const ke=e.at(`${N}foot`);e.reachFoot(N,ke.clone().addScaledVector(F,(M-1)*ke.clone().sub(O).dot(F)),1)}},vt=(i,k)=>{const F=i.walk,P=ct.map(()=>new ge),M=new Z,O=F.to.clone().sub(F.from),N=Math.atan2(O.x,O.z),ke=Qe(i,k),re=Xe(i,i.t0)%t.walk.duration,ze=Xe(i,k)%t.walk.duration;ln(t.walk,re,P,M);const r=Ye(re,M.multiplyScalar(d));ln(t.walk,ze,P,M),M.multiplyScalar(d);const p=Ye(ze,M).addScaledVector(r,ke-1).applyAxisAngle(en,N),g=F.from.clone().addScaledVector(O,ke).add(p);let x=N;if(F.yawFrom!==void 0){const S=yn(F.yawFrom,N);x=F.yawFrom+(S-F.yawFrom)*Ve(i.t0,i.t0+Math.min(1,.6*(i.t1-i.t0)),k)}const y=rn(x);return P.forEach((S,w)=>w<bn&&S.premultiply(y)),{q:P,hips:$(g.x,M.y,g.z)}},Je=(i,k)=>{tn((k-i.t0)/(i.t1-i.t0));const F=ct.map(()=>new ge),P=new Z;if(i.walk)return vt(i,k);const M=Math.max(0,(k-i.t0)/(i.t1-i.t0));let O=i.c0+(i.c1-i.c0)*(i.ease?1-(1-Math.min(1,M))**2:M);if(i.warp){let r=0;for(;r<i.warp.length-2&&M>i.warp[r+1][0];)r++;const[[p,g],[x,y]]=[i.warp[r],i.warp[r+1]];O=g+(y-g)*Math.max(0,(M-p)/(x-p))}if(i.pingpong&&k>i.t1){const r=i.c1-i.c0,p=(k-i.t1)*(r/(i.t1-i.t0))%(2*r);O=i.c1-(p<r?p:2*r-p)}ln(i.clip,O,F,P);const N=A(i.clip,i.c0).h;i.mirror&&(Qn.map(p=>new ge(F[p].x,-F[p].y,-F[p].z,F[p].w)).forEach((p,g)=>F[g].copy(p)),P.x=-P.x,N.x=-N.x),P.multiplyScalar(d);const ke=i.yaw0+(i.yaw1-i.yaw0)*Ve(i.t0,i.t0+i.turn,k),re=rn(ke);F.forEach((r,p)=>p<bn&&r.premultiply(re));const ze=$((P.x-N.x)*i.roam,0,(P.z-N.z)*i.roam).applyAxisAngle(en,ke);return i.perf&&ze.add(Nt(k)),{q:F,hips:$(i.at.x+ze.x,P.y,i.at.z+ze.z)}},Gt=i=>{let k=0;for(;k<Fe.length-1&&i>=Fe[k+1].t0;)k++;return k},Ee=i=>{const k=Je(i,i.t1);return{at:$(k.hips.x,0,k.hips.z),facing:Et(k.q[0])}},Le=(i,k,F)=>yn(0,F-Et(A(i,k).q[0])),_e=i=>{const k=Gt(i),F=Je(Fe[k],i),P=Fe[k].blend??v;if(k===0||i-Fe[k].t0>P)return F;const M=Je(Fe[k-1],i),O=Ve(0,P,i-Fe[k].t0);return{q:F.q.map((N,ke)=>M.q[ke].clone().slerp(N,O)),hips:M.hips.clone().lerp(F.hips,O)}},ot=(i,k,F,P,M,O=1,N)=>he({t0:i,t1:k,clip:t.idle,c0:M,c1:M+(k-i)*O,at:F,yaw0:Le(t.idle,M,P),yaw1:Le(t.idle,M,N??P),turn:.6,pingpong:!0}),It=(()=>{if(!t.touch)return!1;const i=A(t.touch,2.5);return e.poseDelta(i.q,$(0,i.h.y,0)),e.palmOf("right").centre.z>e.palmOf("left").centre.z})(),gt=()=>{if(ot(h.stand,h.toGlass0,He,0,.2,.8),he({t0:h.toGlass0,t1:h.toGlass1,clip:t.walk,c0:0,c1:0,at:He,walk:{from:He,to:at,yawFrom:0,easeIn:_,easeOut:_},steps:We,blend:.45}),t.touch){const P=t.touch;he({t0:h.toGlass1,t1:h.leave,clip:P,c0:.3,c1:5,at,yaw0:Le(P,.3,0),yaw1:Le(P,.3,0),mirror:It,roam:.3,blend:.45})}else ot(h.toGlass1,h.leave,at,0,1.8,.6);he({t0:h.leave,t1:h.back0,clip:t.turn,c0:.15,c1:1,at,yaw0:Le(t.turn,.15,0),yaw1:Le(t.turn,.15,0),roam:.3});const i=Ee(Fe[Fe.length-1]);he({t0:h.back0,t1:h.back1,clip:t.walk,c0:0,c1:0,at:i.at,walk:{from:i.at,to:He,yawFrom:i.facing,easeIn:0,easeOut:0}}),he({t0:h.turn2,t1:h.throw0,clip:t.turn,c0:.05,c1:1,at:He,yaw0:Le(t.turn,.05,Math.PI),yaw1:Le(t.turn,.05,Math.PI),roam:.5});const k=Ee(Fe[Fe.length-1]);he({t0:h.throw0,t1:h.after,clip:t.throw,c0:Se,c1:2.7,at:k.at,yaw0:Le(t.throw,Se,k.facing),yaw1:Le(t.throw,Se,.25),turn:.6});const F=Ee(Fe[Fe.length-1]);ot(h.after,1e4,F.at,F.facing,0,.7,0)},st={side:"left",at:$(0,0,0)};let St=l.spot,wt=$(0,0,0),Nt=i=>$(0,0,0);n?(()=>{const i=n.clip,k=n.ev.hit??0,F=A(i,k+h.stand).h,P=A(i,k+h.press).h,M=yn(0,-Math.atan2(P.x-F.x,P.z-F.z)),O=A(i,k+h.press+.3),N=-Et(O.q[0].clone().premultiply(rn(M))),ke=J=>{const V=be=>be.clone().setY(0).applyAxisAngle(en,J);e.poseDelta(O.q.map((be,Ie)=>Ie<bn?be.clone().premultiply(rn(J)):be.clone()),V(O.h).setY(O.h.y));const ve=a-e.palmOf("left").centre.z,[fe,ue]=[V(A(i,k).h),V(A(i,k+Ue).h)];return Math.hypot(ue.x-fe.x,-(ue.z+ve)-(fe.z+ve))};let re=M+N;for(let J=-30;J<=30;J++){const V=M+N+J*Math.PI/180;ke(V)<ke(re)&&(re=V)}const ze=i.duration-k;he({t0:0,t1:ze,clip:i,c0:k,c1:i.duration,at:$(0,0,0),yaw0:re,yaw1:re,roam:1,perf:!0});const r=Fe[Fe.length-1],p=J=>Je(r,J).hips,g=Je(r,h.press+.3);e.poseDelta(g.q,g.hips);const x=e.palmOf("left").centre;r.at.set(c+.19-x.x,0,a-.004-x.z),st.at=$(c+.19,x.y,a-.004),St=a-p(h.stand).z;const y=.5,S=J=>{const[V,ve]=[Je(r,J),Je(r,J+.03333333333333333)];return V.q.slice(0,bn).reduce((fe,ue,be)=>fe+2*Math.acos(Math.min(1,Math.abs(ue.dot(ve.q[be])))),0)+4*V.hips.distanceTo(ve.hips)};let w=h.after+y;for(let J=h.after+y;J<=ze-1/30;J+=1/30)S(J)<S(w)&&(w=J);const L=Je(r,w-y).hips;he({t0:w-y,t1:w+y,clip:i,c0:k+w-y,c1:k+w,at:$(L.x,0,L.z),yaw0:re,yaw1:re,roam:1,ease:!0,blend:.01}),console.log(`echo: performance comes to rest at ${w.toFixed(2)} s of it, held from ${(w+y).toFixed(2)} s on`),Nt=J=>wt.clone().multiplyScalar(1-Ve(0,Math.max(.3,h.toBall),J));const X=J=>J.toArray().map(V=>V.toFixed(2)),de=J=>(J*180/Math.PI).toFixed(0);console.log(`echo: performance faces ${de(Et(Je(r,h.press+.3).q[0]))} deg off square at the press (chest ${de(Et(Je(r,h.press+.3).q[xe.indexOf("spine2")]))}), walks to the glass ${de(re-M)} deg off square`),console.log(`echo: performance turned ${(re*180/Math.PI).toFixed(1)} deg, palm on the glass at ${X(st.at)}; stands ${St.toFixed(2)} m from the glass`)})():gt(),Fe.sort((i,k)=>i.t0-k.t0);const ft=(i,k,F)=>$(-.16,0,.32).applyAxisAngle(en,F).add($(k.x,1.08,k.z));let et=$(0,s,0),yt=i=>$(0,-50,0).addScaledVector($(0,0,0),i);const dt=b*Pe/2;let it=null;const Pt=()=>it?it[0].clone():ft(h.toss,$(c,0,u),0).add($(0,.12,0)),Dt=i=>{const k=tn(i-h.toss,0,Pe);if(it){const[P,M]=it,O=M.clone().sub(P).addScaledVector($(0,-b,0),-.5*Pe*Pe).divideScalar(Pe);return P.clone().addScaledVector(O,k).add($(0,-.5*b*k*k,0))}const F=i<h.toss?.12*Ve(h.toss-.35,h.toss,i)-.12:i>h.caught?-.12*Ve(h.caught,h.caught+.35,i):0;return Pt().add($(0,dt*k-.5*b*k*k+F,0))},xt=i=>{const k=_e(Math.max(0,i-o)).hips;return m($(k.x,1.6,k.z))};let kt=()=>et.clone(),Bt=$(c,1.3,a+2);const Vt=$(0,1,0),Ft=[[0,.1],[.9,.72],[1.1,2.15],[2.05,3.5]],Y=A(t.look,Ft[0][1]).q,W=xe.map(i=>i==="hips"?.35:/leg|foot|toe/.test(i)?0:1),z=Ft[Ft.length-1][0],K=i=>Ve(0,.15,i-h.glance)*(1-Ve(z-.15,z,i-h.glance)),U=(i,k)=>{if(n)return;const F=k-h.glance,P=z;if(F<=0||F>=P)return;let M=0;for(;M<Ft.length-2&&F>Ft[M+1][0];)M++;const[[O,N],[ke,re]]=[Ft[M],Ft[M+1]],ze=A(t.look,N+(re-N)*tn((F-O)/(ke-O))).q,r=K(k),p=rn(Et(i.q[0])-Et(Y[0])),g=p.clone().invert(),x=ze.map((y,S)=>{const w=y.clone().multiply(Y[S].clone().invert());return p.clone().multiply(w).multiply(g)});i.q.forEach((y,S)=>{const w=W[S]*r;w>0&&y.premultiply(new ge().slerp(x[S],w))})},oe=(i,k)=>{let F=_e(i);if(k){const w=Ve(0,.25,i);F={q:F.q.map((L,X)=>k.q[X].clone().slerp(L,w)),hips:k.hips.clone().lerp(F.hips,w)}}U(F,i);const P=Et(F.q[0]),M=Gt(i),O=Fe[M],N=["left","right"].map((w,L)=>{if(!O.walk||k)return null;const X=Xe(O,i),de=q[L],J=de.length,V=t.walk.fps,ve=X%t.walk.duration*V,fe=Math.round(ve),ue=de[fe%J],be=(Wt,qt,gn)=>{let Xt=0;for(;Xt<J&&de[((Wt+qt*(Xt+1))%J+J)%J]===gn;)Xt++;return Xt},Ie=Wt=>{let qt=O.t0,gn=i;if(Xe(O,qt)>=Wt)return qt;for(let Xt=0;Xt<18;Xt++){const zn=(qt+gn)/2;Xe(O,zn)<Wt?qt=zn:gn=zn}return qt},qe=Wt=>{const qt=_e(Wt);return e.poseDelta(qt.q,qt.hips),Lt(O,Wt),e.at(`${w}foot`)},Oe=1-Ve(O.t1-.25,O.t1,i);if(ue){const Wt=be(fe,-1,!0);return{side:w,at:qe(Ie(X-(ve-(fe-Wt-.5))/V)),w:Oe,offset:!1}}const Be=be(fe,-1,!1),tt=be(fe,1,!1),rt=fe-Be-.5,zt=X-(ve-rt)/V,bt=be(fe-Be-1,-1,!0)+1,nn=qe(Ie(zt-bt/V)),fn=qe(Ie(zt)),Qt=nn.sub(fn).multiplyScalar(1-Ve(0,1,(ve-rt)/(Be+tt+1)));return{side:w,at:Qt,w:Oe,offset:!0}}),ke=()=>{O.walk&&!k&&Lt(O,i),N.forEach(w=>w&&e.reachFoot(w.side,w.offset?e.at(`${w.side}foot`).add(w.at):w.at,w.w))},re=$(Math.sin(P),0,Math.cos(P)),ze=i>=h.grab&&i<h.throw,r=i>h.toss-.35&&i<h.caught+.35,p=()=>{const w=Ve(h.grab-.7,h.grab,i)*(1-Ve(h.grab+.1,h.grab+.55,i));w>0&&e.reachPalm("right",et.clone().add($(0,s+.004,0)),w,{dir:re.clone().add($(0,-.9,0)),face:$(0,-1,0)});const L=Math.max(0,...Fe.map(ue=>ue.walk?Ve(ue.t0,ue.t0+.6,i)*(1-Ve(ue.t1,ue.t1+.4,i)):0)),X=ze?Math.max(L*.75,sn(i,h.stand-.2,h.toGlass0+.2,.4),sn(i,h.toGlass1,h.leave,.4))*(1-Ve(h.turn2,h.throw0,i)):0;if(r&&!n){const ue=sn(i,h.toss+.12,h.caught-.22,.12),be=Dt(i).sub($(0,s,0)).lerp(Pt().sub($(0,s+.1,0)),ue);e.reachPalm("right",be,1,{dir:re.clone().add($(0,.25,0)),face:Vt})}else if(X>0&&!n){const ue=sn(i,h.toGlass1+.2,h.leave,.4),be=Et(F.q[xe.indexOf("spine2")]),Ie=P+(yn(P,be)-P)*.8*K(i),qe=ft(i,F.hips,Ie).lerp($(c-.3,1.38,a-.14-s),ue).sub($(0,s,0));e.reachPalm("right",qe,X,{dir:re.clone().add($(0,.25+ue,0)),face:Vt.clone().lerp(re,ue*.3)})}const de=i-h.glance,J=n?0:.6*Ve(.3,.75,de)*(1-Ve(1.15,1.7,de));if(J>0){const be=$(re.z,0,-re.x).multiplyScalar(1),Ie=F.hips.clone().addScaledVector(be,.4).addScaledVector(re,.14).add($(0,.02,0));e.reachPalm("left",Ie,J,{dir:be.clone().multiplyScalar(.8).add($(0,-.55,0)).addScaledVector(re,.25),face:$(0,-1,0).addScaledVector(be,.3).addScaledVector(re,-.2)})}const V=sn(i,h.press,h.leave+.1,.45),ve=n?st.side:"left";V>0&&e.reachPalm(ve,n?st.at.clone():$(c+.19,1.47,a-.004),V,{dir:$(-.12,1,.04),face:$(0,0,1)}),e.fingers(ve,V,-.04,.06);const fe=ze?Ve(h.grab-.1,h.grab+.25,i)*(1-Ve(h.throw-.15,h.throw,i))*(1-sn(i,h.toss-.05,h.caught-.05,.12)):0;e.fingers("right",w*(1-fe),-.05,.05),e.fingers("right",fe,Math.min(.55,.028/s))},g=()=>{if(i<h.grab)return kt(i);if(r&&i>h.toss&&i<h.caught)return Dt(i);if(ze){const w=e.palmOf("right");return w.centre.clone().addScaledVector(w.face,s+.012)}return yt(i-h.throw)};e.poseDelta(F.q,F.hips),ke(),p();const x=g(),y=[[h.toBall,.7,()=>et.clone(),.8],[h.grab+.3,.5,()=>x??et.clone()],[h.toSpot+.15,.6,()=>xt(i),1.1],[h.toss-.4,.9,()=>Dt(i)],[h.caught+.1,.9,()=>m(i-o>h.toss&&i-o<h.caught?Dt(i-o):Pt())],[h.curious,.8,()=>xt(i)],[h.leave,.3,()=>F.hips.clone().addScaledVector(re,3).setY(1.3)],[h.glance-.1,0,()=>F.hips.clone().addScaledVector(re,3).setY(1.3),.3],[h.glance+1.9,.3,()=>F.hips.clone().addScaledVector(re,3).setY(1.3),.5],[h.turn2+.2,.8,()=>Bt.clone()],[h.throw+.1,.8,()=>yt(i-h.throw)],[ee-.2,.8,()=>Bt.clone()],[ee+3,.5,()=>$(c,1.5,a+4)]];n&&h.ack>0&&(y.push([h.ack-1.2,0,()=>xt(i),.5],[h.ack+1.1,.6,()=>xt(i),.9]),y.sort((w,L)=>w[0]-L[0]));let S=-1;for(let w=0;w<y.length;w++)i>=y[w][0]&&(S=w);if(S>=0){const[w,L,X]=y[S],de=Ve(w,w+(y[S][3]??(i>h.glance-.2&&i<h.glance+1.6?.7:.45)),i),J=S>0&&i>=y[S-1][0]?y[S-1][2]().lerp(X(),de):X(),V=S>0?y[S-1][1]:0,ve=(V+(L-V)*de)*(i<h.toBall?0:1)*(n?rr:1);e.poseDelta(F.q,F.hips),ke(),e.lookAt(J,ve,i>h.glance-.2&&i<h.glance+1.6?1.5:1.2),p()}return{pose:{q:e.deltas(),hips:e.hipsAt()},ball:g()}},te=i=>{const k=rn(Math.PI);return{q:Qn.map((F,P)=>{const M=new ge(i.q[F].x,-i.q[F].y,-i.q[F].z,i.q[F].w);return P<bn?M.premultiply(k):M}),hips:$(i.hips.x,i.hips.y,-i.hips.z)}},pe=oe(Ue),ce=te(pe.pose);if(n){const i=Je(Fe.find(N=>N.perf),0);wt=$(ce.hips.x-i.hips.x,0,ce.hips.z-i.hips.z);const k=Fe.find(N=>N.perf),[F,P]=[a-Je(k,Ue).hips.z,a-i.hips.z];console.log(`echo: performance: its start moved ${wt.length().toFixed(2)} m onto the loop (faded out by ${h.toBall.toFixed(2)} s). A loop later (${Ue.toFixed(2)} s, ${(h.throw-Ue).toFixed(2)} s before the release) he is ${F.toFixed(2)} m from the glass, so the hit belongs ${(2*a-F).toFixed(2)} m from it on the same line (acted at ${P.toFixed(2)} m, ${wt.x.toFixed(2)} m to the side); the ball flies ${Q.toFixed(2)} s`);const M=N=>{const ke=_e(N);e.poseDelta(ke.q,ke.hips);const re=e.palmOf("right");return re.centre.clone().addScaledVector(re.face,s+.012)};it=[M(h.toss),M(h.caught)];const O=N=>{const ke=oe(N);e.poseDelta(ke.pose.q,ke.pose.hips);const re=e.palmOf("right");return re.centre.clone().addScaledVector(re.face,s+.012)};it=[O(h.toss),O(h.caught)],console.log(`echo: performance toss ${it.map(N=>N.toArray().map(ke=>ke.toFixed(2)))} (up ${(it[0].y+((it[1].y-it[0].y)/Pe+.5*b*Pe)**2/(2*b)-it[0].y).toFixed(2)} m)`)}e.poseDelta(ce.q,ce.hips);const se=Et(ce.q[0]),me=$(-Math.sin(se),0,-Math.cos(se)),De=e.at("spine1").lerp(e.at("spine2"),.6).addScaledVector(me,.16+.85*s);Bt=De.clone().add($(0,-.05,2*a));const R=(()=>{const i=oe(h.throw-.001);e.poseDelta(i.pose.q,i.pose.hips);const k=e.palmOf("right");return k.centre.clone().addScaledVector(k.face,s+.012)})(),le=De.clone().add($(0,0,2*a)),Re=$(0,-b,0),Te=le.clone().sub(R).addScaledVector(Re,-.5*Q*Q).divideScalar(Q);yt=i=>R.clone().addScaledVector(Te,i).addScaledVector(Re,.5*i*i);{const k=[];let F=De.clone(),P=$(-.45,.55,1.4),M=!1;if(n){const O=_e(h.grab);e.poseDelta(O.q,O.hips);const N=e.palmOf("right").centre.setY(s),ke=re=>{let ze=De.clone(),r=re.clone(),p=!1;for(let g=0;g<=(h.grab+1)*240;g++){if(!p)r.addScaledVector(Re,1/240),ze.addScaledVector(r,1/240),ze.y<s&&(ze.y=s,Math.abs(r.y)<.5?(p=!0,r.y=0):r=$(r.x*.75,-r.y*.4,r.z*.75));else{const x=Math.hypot(r.x,r.z),y=Math.max(0,x-1.8/240);x>0&&r.multiplyScalar(y/x),ze.addScaledVector(r,1/240)}if(g/240>=h.grab)break}return ze};for(let re=0;re<24;re++){const ze=ke(P),r=Math.atan2(ze.x-De.x,ze.z-De.z),p=Math.atan2(N.x-De.x,N.z-De.z),g=Math.hypot(ze.x-De.x,ze.z-De.z),x=Math.hypot(N.x-De.x,N.z-De.z),y=$(P.x,0,P.z).applyAxisAngle(en,p-r).multiplyScalar(tn(Math.sqrt(x/Math.max(g,.001)),.7,1.4));P=$(y.x,P.y,y.z)}console.log(`echo: performance ball: rests ${ke(P).distanceTo(N).toFixed(3)} m from the hand at the grab`)}for(let O=0;O<=(h.grab+1)*240;O++)if(k.push(F.clone()),!M)P.addScaledVector(Re,1/240),F.addScaledVector(P,1/240),F.y<s&&(F.y=s,Math.abs(P.y)<.5?(M=!0,P.y=0):P=$(P.x*.75,-P.y*.4,P.z*.75));else{const N=Math.hypot(P.x,P.z),ke=Math.max(0,N-1.8/240);N>0&&P.multiplyScalar(ke/N),F.addScaledVector(P,1/240)}kt=O=>k[Math.min(k.length-1,Math.max(0,Math.round(O*240)))].clone(),et=kt(h.grab)}if(!n){const i=$(ce.hips.x,0,ce.hips.z),k=-.55;he({t0:0,t1:h.look,clip:t.hit,c0:0,c1:1,at:i,yaw0:Le(t.hit,0,se)+k,yaw1:Le(t.hit,0,se)+k});const F=Ee(Fe[Fe.length-1]),P={t0:h.look,t1:h.toBall,clip:t.look,c0:.1,c1:1.5,at:F.at,yaw0:Le(t.look,.1,F.facing),yaw1:Le(t.look,.1,F.facing),blend:.5};he(P);const M=Ee(Fe[Fe.length-1]),O=A(t.pick,T);e.poseDelta(O.q,$(0,O.h.y,0));const N=e.palmOf("right").centre,ke=A(t.pick,G.c0).h;let re=Math.atan2(et.x-M.at.x,et.z-M.at.z),ze=et.clone();for(let w=0;w<3;w++){const L=Le(t.pick,G.c0,re),X=$(N.x-ke.x,0,N.z-ke.z).applyAxisAngle(en,L);ze=$(et.x-X.x,0,et.z-X.z),ze.distanceTo(M.at)>.2&&(re=Math.atan2(ze.x-M.at.x,ze.z-M.at.z))}const r=Math.max(2,Math.ceil(ze.distanceTo(M.at)/(D/2)-.15));h.toBall=Math.max(h.look+.8,h.pick-(r*C+_));const p=Fe[Fe.length-1];p.t1=h.toBall,p.c1=Math.min(t.look.duration,p.c0+(h.toBall-h.look)*.9),he({t0:h.toBall,t1:h.pick,clip:t.walk,c0:0,c1:0,at:M.at,walk:{from:M.at,to:ze,yawFrom:M.facing,easeIn:_,easeOut:_},steps:r,blend:.45});const g=G.down/ae,x=(G.down+G.up)/ae;he({t0:h.pick,t1:h.toSpot,clip:t.pick,c0:G.c0,c1:G.c1,at:ze,yaw0:Le(t.pick,G.c0,re),yaw1:Le(t.pick,G.c0,re),roam:.6,warp:[[0,G.c0],[g,T],[x,4.6],[1,G.c1]]});const y=Ee(Fe[Fe.length-1]),S=Math.max(2,Math.round((Ae-_)/C));he({t0:h.toSpot,t1:h.stand,clip:t.walk,c0:0,c1:0,at:y.at,walk:{from:y.at,to:He,yawFrom:y.facing,easeIn:_,easeOut:_},steps:S,blend:.5}),console.log(`echo: walks: to the ball ${ze.distanceTo(M.at).toFixed(2)} m in ${r}, to the spot ${y.at.distanceTo(He).toFixed(2)} m in ${S} (clip step ${(D/2).toFixed(2)} m)`),Fe.sort((w,L)=>w.t0-L.t0)}const je=i=>Math.abs(i.z)<=a+s,ne=new Map,Ge=i=>{const k=Math.round(i*1e4);let F=ne.get(k);return F||(F=i<.25?oe(i,te(Ge(Ue+i).pose)):oe(i),ne.size>3e4&&ne.clear(),ne.set(k,F)),F},$t=i=>{if(i>=0){const P=Ge(i),M=[];if(P.ball&&je(P.ball)&&M.push({p:P.ball.toArray(),r:s,glow:1}),i<.2){const O=i/.2,N=Ge(Ue+i).ball;N&&M.push({p:[N.x,N.y,-N.z],r:s*Math.sqrt(1-O),glow:1+5*(1-O)})}return{pose:P.pose,mirrored:!1,balls:M}}const k=$t(i+ee-o),F=k.balls.map(P=>({...P,p:[P.p[0],P.p[1],-P.p[2]]}));if(i+ee>=h.throw){const P=yt(i+ee-h.throw).sub($(0,0,2*a));je(P)&&F.push({p:P.toArray(),r:s,glow:1})}return{pose:k.pose,mirrored:!k.mirrored,balls:F}},Ze={t:h.throw+(a-R.z)/Te.z,at:[0,0,0]};Ze.at=yt(Ze.t-h.throw).toArray();const Ct=()=>{const i=[{wall:0,t:h.press,x:n?st.at.x:c+.19,y:n?st.at.y:1.47,hold:h.leave-h.press,kind:1},{wall:0,t:Ze.t,x:Ze.at[0],y:Ze.at[1],hold:0,kind:2},{wall:4,t:Ze.t-ee,x:Ze.at[0],y:Ze.at[1],hold:0,kind:2}],k=[...i];let F=i;for(let M=0;M<3;M++)F=F.filter(O=>O.t<Ue).map(O=>({...O,wall:4-O.wall,t:O.t-(ee-o)})),k.push(...F);const P=[];for(const M of k){const O=M.wall===0?M.t:M.t+ee;P.some(N=>Math.abs(N.t-O)<.001&&N.kind===M.kind)||P.push({...M,t:O})}for(const M of P.filter(O=>O.kind===1&&O.t>0))P.some(O=>Math.abs(O.t-(M.t-ee))<.001&&O.kind===1)||P.push({...M,t:M.t-ee});return P.sort((M,O)=>Math.abs(M.t-ee/2)-Math.abs(O.t-ee/2))},jt=2*(ee-o);return{T:ee,L:Ue,P:jt,W0:-2*jt,W1:3*ee,flight:Q,crossing:Ze,glassEvents:Ct,scene:$t,times:{...h,echoToss:h.echoToss,glance:h.glance},hit:De.toArray(),rest:et.toArray(),segments:Fe.length,spot:n?St:void 0}},cr=`// Echo, the story with a person (a rigged mesh, see ../person/model.ts) in a lighter room: a room of eight arched glasses. The six round the sides are mirrors, each showing the room late
// by its own delay. The two the story is about, in front of him (z = a) and behind (z = -a), are not mirrors at all:
// through them is the next room, which is this one a whole loop of the story late (or, behind, a loop early). It
// looks like a mirror because of how his past is written (see figure.ts). So a ray that meets one of those goes
// straight on, moved back into this room by 2a and its time moved by a loop; a ray that meets a side mirror
// bounces and drops that mirror's delay. Everything is looked up in a table of the room over its time W.
// Traced exactly: capsules, spheres, planes; no marching.

struct Uni {
  view: vec4f, // width, height, time W of the eye, loop T
  eye: vec4f,
  right: vec4f, // half the width of the view
  up: vec4f, // half its height
  fore: vec4f,
  delayA: vec4f, // seconds each side mirror is late, 0..3 (0 is the glass in front, unused)
  delayB: vec4f, // 4..7 (4 is the glass behind, unused)
  room: vec4f, // apothem, side mirror tint, ceiling height, bounces
  arch: vec4f, // glass half width, height where the arch starts, frame width, tint of the two glasses
  light: vec4f, // ball power, sky power, ambient, floor polish
  ballTone: vec4f, // rgb, glow of the ball itself
  skyTone: vec4f, // rgb, radius of the skylight
  body: vec4f, // body colour, sheen
  misc: vec4f, // frame, samples a side, how deep the rings on the glass, bronze
  table: vec4f, // W of its first pose, poses a second, below this W it repeats, every this long
  print: vec4f, // how white a palm print is, how long it takes to fade, how big, light through the glass
  wave: vec4f, // how fast the rings run out, their wavelength, how long they last, how wide a ring is
  events: array<vec4f, 12>, // on the glass in front, in its own time: x, y, when, kind (1 a palm, 2 a ripple, 0 none)
  holds: array<vec4f, 12>, // how long a palm stays, how strong a ripple
  stone: vec4f, // walls rgb, how bright the ceiling is
  marbleA: vec4f, // the floor: ground rgb, how much its veins show
  marbleB: vec4f, // its veins rgb, how fine
  mesh: vec4f, // pieces, use the mesh (1) or the mannequin (0), sheen, how deep a reflection still gets the mesh
  skinned: vec4f, // corners, nodes, skinned up close (1) or rigid pieces everywhere (0), how much of a ball's light the floor sends back up
  dark: vec4f, // how much the walls are veined, how golden (metal) the veins are, the skylight's shaft, how much the skylight keeps to its shaft
  metal: vec4f, // the frames' gold rgb, how much they mirror
  shine: vec4f, // how much the walls mirror, how dusty the shaft, how streaked, how hazy the air is for the balls' light
};
@group(0) @binding(0) var<uniform> u: Uni;
@group(0) @binding(1) var<storage, read> poses: array<vec4f>;
@group(0) @binding(2) var<storage, read> mats: array<vec4f>; // each pose: 22 bones x 3 rows, world to rest
@group(0) @binding(3) var<storage, read> nodes: array<vec4f>;
@group(0) @binding(4) var<storage, read> tris: array<vec4f>;
@group(0) @binding(5) var<storage, read> attrs: array<vec4f>;
@group(0) @binding(6) var<storage, read> pieces: array<vec4u>; // bone, root node, triangles
@group(0) @binding(7) var skin: texture_2d_array<f32>;
@group(0) @binding(8) var smp: sampler;
// the mesh skinned at the eye's time and through each glass once (skin.wgsl): corners, BVH boxes, triangles
@group(0) @binding(9) var<storage, read> posed: array<vec4f>;
@group(0) @binding(10) var<storage, read> sboxes: array<vec4f>;
@group(0) @binding(11) var<storage, read> stris: array<vec4u>;
// the marble's veins (veins.wgsl): broad and fine, the floor's, and each wall's
@group(0) @binding(12) var floorVeins: texture_2d<f32>;
@group(0) @binding(13) var wallVeins: texture_2d_array<f32>;
const BONES = 22u; // the bones with rigid pieces (the major ones)
const STRIDE = 52u; // bones a pose has in mats (the fingers after them, for skin.wgsl)

const CAPS = 19u;
const BALL = 17u; // two balls
const PI = 3.14159265;

struct Cap {
  a: vec3f,
  b: vec3f,
  r: f32,
  glow: f32,
};
// (the capsules are read from the table where they are used, at the moment the ray is at: every pixel of a group
// reads the same few, so that is nearly free, where a copy of them all in each pixel's own memory was not)
var<private> wanted: f32 = 0.0;
var<private> coreTime: f32 = -1e9;
var<private> capAt: vec2u; // the two table moments about the ray's time, and how far between
var<private> capM: f32;

fn tableAt(time: f32, n: u32) -> f32 {
  var w = time;
  let P = u.table.w;
  let low = u.table.z - P;
  if (w < u.table.z) { w = low + (w - low) - P * floor((w - low) / P); }
  return clamp((w - u.table.x) * u.table.y, 0.0, f32(n - 1u) - 0.001);
}
fn readCap(k: u32, time: f32) -> Cap {
  let n = arrayLength(&poses) / (CAPS * 2u);
  let f = tableAt(time, n);
  let i0 = u32(f);
  let i1 = min(i0 + 1u, n - 1u);
  var m = f - f32(i0);
  let a0 = poses[(i0 * CAPS + k) * 2u];
  let a1 = poses[(i1 * CAPS + k) * 2u];
  if (k >= BALL && min(a0.w, a1.w) < 1e-4) { m = select(0.0, 1.0, m > 0.5); }
  let a = mix(a0, a1, m);
  let b = mix(poses[(i0 * CAPS + k) * 2u + 1u], poses[(i1 * CAPS + k) * 2u + 1u], m);
  return Cap(a.xyz, b.xyz, a.w, b.w);
}
// capsule k at the ray's time (see loadPose)
fn cap(k: u32) -> Cap {
  let i0 = capAt.x;
  let i1 = capAt.y;
  var m = capM;
  let a0 = poses[(i0 * CAPS + k) * 2u];
  let a1 = poses[(i1 * CAPS + k) * 2u];
  if (k >= BALL && min(a0.w, a1.w) < 1e-4) { m = select(0.0, 1.0, m > 0.5); }
  let a = mix(a0, a1, m);
  let b = mix(poses[(i0 * CAPS + k) * 2u + 1u], poses[(i1 * CAPS + k) * 2u + 1u], m);
  return Cap(a.xyz, b.xyz, a.w, b.w);
}
fn loadPose(time: f32) {
  wanted = time;
  if (coreTime == time) { return; }
  coreTime = time;
  let n = arrayLength(&poses) / (CAPS * 2u);
  let f = tableAt(time, n);
  capAt = vec2u(u32(f), min(u32(f) + 1u, n - 1u));
  capM = f - floor(f);
}
// the balls in the rooms through the two glasses, as they are seen from here: j 0, 1 the room in front (a loop
// late), 2, 3 the one behind
fn beyond(j: u32) -> Cap {
  let back = j >= 2u;
  var c = readCap(BALL + (j & 1u), wanted + select(-u.view.w, u.view.w, back));
  c.a += vec3f(0.0, 0.0, select(2.0, -2.0, back) * u.room.x);
  return c;
}
// the mesh's bones at the time the ray is at (read where used, as the capsules are)
var<private> boneTime: f32 = -1e9;
var<private> boneAt: vec2u;
var<private> boneM: f32;
fn bone(k: u32) -> vec4f {
  return mix(mats[boneAt.x * STRIDE * 3u + k], mats[boneAt.y * STRIDE * 3u + k], boneM);
}
fn loadMesh() {
  if (boneTime == wanted) { return; }
  boneTime = wanted;
  let n = arrayLength(&mats) / (STRIDE * 3u);
  let f = tableAt(wanted, n);
  let i0 = u32(f);
  let i1 = min(i0 + 1u, n - 1u);
  var m = f - f32(i0);
  // the past is mirrored, the present not: never blend across (it would squash him flat)
  let a0 = mats[i0 * STRIDE * 3u];
  let a1 = mats[i0 * STRIDE * 3u + 1u];
  let a2 = mats[i0 * STRIDE * 3u + 2u];
  let b0 = mats[i1 * STRIDE * 3u];
  let b1 = mats[i1 * STRIDE * 3u + 1u];
  let b2 = mats[i1 * STRIDE * 3u + 2u];
  if (dot(a0.xyz, cross(a1.xyz, a2.xyz)) * dot(b0.xyz, cross(b1.xyz, b2.xyz)) < 0.0) { m = select(0.0, 1.0, m > 0.5); }
  boneAt = vec2u(i0, i1);
  boneM = m;
}

fn bodyMid() -> vec3f {
  let c = cap(4u);
  return c.a * 0.5 + c.b * 0.5 + vec3f(0.0, -0.1, 0.0);
}

// ---- exact hits

fn sphereHit(ro: vec3f, rd: vec3f, c: vec3f, r: f32) -> f32 {
  let oc = ro - c;
  let b = dot(oc, rd);
  let h = b * b - (dot(oc, oc) - r * r);
  if (h < 0.0) { return -1.0; }
  return -b - sqrt(h);
}
// (Inigo Quilez's)
fn capsuleHit(ro: vec3f, rd: vec3f, pa: vec3f, pb: vec3f, r: f32) -> f32 {
  let ba = pb - pa;
  let baba = dot(ba, ba);
  if (baba < 1e-8) { return sphereHit(ro, rd, pa, r); }
  let oa = ro - pa;
  let bard = dot(ba, rd);
  let baoa = dot(ba, oa);
  let rdoa = dot(rd, oa);
  let oaoa = dot(oa, oa);
  let a = max(baba - bard * bard, 1e-9);
  let b = baba * rdoa - baoa * bard;
  let c = baba * oaoa - baoa * baoa - r * r * baba;
  let h = b * b - a * c;
  if (h < 0.0) { return -1.0; }
  let t = (-b - sqrt(h)) / a;
  let y = baoa + t * bard;
  if (y > 0.0 && y < baba) { return t; }
  return sphereHit(ro, rd, select(pb, pa, y <= 0.0), r);
}
fn capsuleNormal(p: vec3f, c: Cap) -> vec3f {
  let ba = c.b - c.a;
  let h = clamp(dot(p - c.a, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
  return normalize(p - c.a - ba * h);
}

// a ray against the mesh, piece by piece, each in its bone's rest frame: (t, triangle, u, v), and which piece
var<private> hitPiece: u32 = 0u;
fn boxHit(o: vec3f, inv: vec3f, lo: vec3f, hi: vec3f, tmax: f32) -> bool {
  let a = (lo - o) * inv;
  let b = (hi - o) * inv;
  let t0 = max(max(min(a.x, b.x), min(a.y, b.y)), min(a.z, b.z));
  let t1 = min(min(max(a.x, b.x), max(a.y, b.y)), max(a.z, b.z));
  return t1 >= max(t0, 0.0) && t0 < tmax;
}
// where a ray enters a box (1e30: it misses, or only beyond tmax)
fn boxT(o: vec3f, inv: vec3f, lo: vec3f, hi: vec3f, tmax: f32) -> f32 {
  let a = (lo - o) * inv;
  let b = (hi - o) * inv;
  let t0 = max(max(min(a.x, b.x), min(a.y, b.y)), min(a.z, b.z));
  let t1 = min(min(max(a.x, b.x), max(a.y, b.y)), max(a.z, b.z));
  return select(1e30, max(t0, 0.0), t1 >= max(t0, 0.0) && t0 < tmax);
}
fn meshHit(ro: vec3f, rd: vec3f, tmax: f32) -> vec4f {
  var best = vec4f(tmax, -1.0, 0.0, 0.0);
  var stack: array<u32, 32>;
  let count = u32(u.mesh.x);
  for (var pi = 0u; pi < count; pi++) {
    let pc = pieces[pi];
    let b = pc.x * 3u;
    let r0 = bone(b);
    let r1 = bone(b + 1u);
    let r2 = bone(b + 2u);
    let o = vec3f(dot(r0.xyz, ro) + r0.w, dot(r1.xyz, ro) + r1.w, dot(r2.xyz, ro) + r2.w);
    let d = vec3f(dot(r0.xyz, rd), dot(r1.xyz, rd), dot(r2.xyz, rd));
    let inv = 1.0 / select(d, vec3f(1e-12), abs(d) < vec3f(1e-12));
    var sp = 1u;
    stack[0] = pc.y;
    while (sp > 0u) {
      sp--;
      let ni = stack[sp];
      let n0 = nodes[ni * 2u];
      let n1 = nodes[ni * 2u + 1u];
      if (!boxHit(o, inv, n0.xyz, n1.xyz, best.x)) { continue; }
      let a = bitcast<u32>(n0.w);
      let c = bitcast<u32>(n1.w);
      if ((c & 0x80000000u) != 0u) {
        let k = c & 0x7fffffffu;
        for (var j = a; j < a + k; j++) {
          let v0 = tris[j * 3u].xyz;
          let e1 = tris[j * 3u + 1u].xyz;
          let e2 = tris[j * 3u + 2u].xyz;
          let pv = cross(d, e2);
          let det = dot(e1, pv);
          if (abs(det) < 1e-14) { continue; }
          let id = 1.0 / det;
          let tv = o - v0;
          let uu = dot(tv, pv) * id;
          if (uu < 0.0 || uu > 1.0) { continue; }
          let qv = cross(tv, e1);
          let vv = dot(d, qv) * id;
          if (vv < 0.0 || uu + vv > 1.0) { continue; }
          let t = dot(e2, qv) * id;
          if (t > 1e-4 && t < best.x) {
            best = vec4f(t, f32(j), uu, vv);
            hitPiece = pc.x;
          }
        }
      } else if (sp < 31u) {
        stack[sp] = a;
        stack[sp + 1u] = c;
        sp += 2u;
      }
    }
  }
  return best;
}
// a ray against the skinned mesh of a slot (in the world as it is: no frames to move into)
var<private> hitSlot: i32 = -1;
fn skinHit(ro: vec3f, rd: vec3f, tmax: f32, slot: u32) -> vec4f {
  var best = vec4f(tmax, -1.0, 0.0, 0.0);
  // nearer child first, the other kept for after (and dropped if by then something nearer was hit)
  var stack: array<u32, 24>;
  let inv = 1.0 / select(rd, vec3f(1e-12), abs(rd) < vec3f(1e-12));
  let nb = slot * u32(u.skinned.y);
  let vb = slot * u32(u.skinned.x);
  if (boxT(ro, inv, sboxes[nb * 2u].xyz, sboxes[nb * 2u + 1u].xyz, best.x) > 1e29) { return best; }
  var sp = 0u;
  var ni = 0u;
  loop {
    let n0 = sboxes[(nb + ni) * 2u];
    let n1 = sboxes[(nb + ni) * 2u + 1u];
    let a = bitcast<u32>(n0.w);
    let c = bitcast<u32>(n1.w);
    var next = 0xffffffffu;
    if ((c & 0x80000000u) != 0u) {
      for (var j = a; j < a + (c & 0x7fffffffu); j++) {
        let tr = stris[j];
        let v0 = posed[(vb + tr.x) * 2u].xyz;
        let e1 = posed[(vb + tr.y) * 2u].xyz - v0;
        let e2 = posed[(vb + tr.z) * 2u].xyz - v0;
        let pv = cross(rd, e2);
        let det = dot(e1, pv);
        if (abs(det) < 1e-14) { continue; }
        let id = 1.0 / det;
        let tv = ro - v0;
        let uu = dot(tv, pv) * id;
        if (uu < 0.0 || uu > 1.0) { continue; }
        let qv = cross(tv, e1);
        let vv = dot(rd, qv) * id;
        if (vv < 0.0 || uu + vv > 1.0) { continue; }
        let t = dot(e2, qv) * id;
        if (t > 1e-4 && t < best.x) { best = vec4f(t, f32(j), uu, vv); }
      }
    } else {
      let ta = boxT(ro, inv, sboxes[(nb + a) * 2u].xyz, sboxes[(nb + a) * 2u + 1u].xyz, best.x);
      let tc = boxT(ro, inv, sboxes[(nb + c) * 2u].xyz, sboxes[(nb + c) * 2u + 1u].xyz, best.x);
      if (ta < 1e29 && tc < 1e29) {
        if (sp < 24u) {
          stack[sp] = select(a, c, ta <= tc);
          sp++;
        }
        next = select(c, a, ta <= tc);
      } else if (ta < 1e29) {
        next = a;
      } else if (tc < 1e29) {
        next = c;
      }
    }
    if (next == 0xffffffffu) {
      loop {
        if (sp == 0u) { break; }
        sp--;
        let k = stack[sp];
        if (boxT(ro, inv, sboxes[(nb + k) * 2u].xyz, sboxes[(nb + k) * 2u + 1u].xyz, best.x) < 1e29) {
          next = k;
          break;
        }
      }
      if (next == 0xffffffffu) { break; }
    }
    ni = next;
  }
  return best;
}

// a smoothed normal made to face the eye: on the side of the triangle the ray came from (so the inside of a sleeve
// or collar is lit as an inside), then, where it still leans away (a silhouette, where smoothing bends it past the
// edge), tipped just enough toward the eye; turned about wholesale, it caught lights from behind him (white specks)
fn facing(n0: vec3f, ng0: vec3f, rd: vec3f) -> vec3f {
  let ng = select(ng0, -ng0, dot(ng0, rd) > 0.0);
  var n = select(n0, -n0, dot(n0, ng) < 0.0);
  let d = dot(n, -rd);
  if (d < 0.15) { n = normalize(n - rd * (0.15 - d)); }
  return n;
}
// the surface of the mesh where it was hit: normal (world) and colour
fn meshSurface(h: vec4f, rd: vec3f, lod: f32) -> array<vec3f, 2> {
  let j = u32(h.y);
  if (hitSlot >= 0) {
    let tr = stris[j];
    let vb = u32(hitSlot) * u32(u.skinned.x);
    let w = vec3f(1.0 - h.z - h.w, h.z, h.w);
    let p0 = posed[(vb + tr.x) * 2u];
    let p1 = posed[(vb + tr.y) * 2u];
    let p2 = posed[(vb + tr.z) * 2u];
    let q0 = posed[(vb + tr.x) * 2u + 1u];
    let q1 = posed[(vb + tr.y) * 2u + 1u];
    let q2 = posed[(vb + tr.z) * 2u + 1u];
    let n = facing(normalize(q0.xyz * w.x + q1.xyz * w.y + q2.xyz * w.z), normalize(cross(p1.xyz - p0.xyz, p2.xyz - p0.xyz)), rd);
    let uv = vec2f(p0.w * w.x + p1.w * w.y + p2.w * w.z, q0.w * w.x + q1.w * w.y + q2.w * w.z);
    let col = textureSampleLevel(skin, smp, fract(uv), i32(tr.w), lod).rgb;
    return array<vec3f, 2>(n, col);
  }
  let a0 = attrs[j * 4u];
  let a1 = attrs[j * 4u + 1u];
  let a2 = attrs[j * 4u + 2u];
  let a3 = attrs[j * 4u + 3u];
  let w = vec3f(1.0 - h.z - h.w, h.z, h.w);
  let nl = a0.xyz * w.x + a1.xyz * w.y + a2.xyz * w.z;
  let b = hitPiece * 3u;
  let r0 = bone(b).xyz;
  let r1 = bone(b + 1u).xyz;
  let r2 = bone(b + 2u).xyz;
  let e1 = tris[j * 3u + 1u].xyz;
  let e2 = tris[j * 3u + 2u].xyz;
  let ng = cross(r0 * e1.x + r1 * e1.y + r2 * e1.z, r0 * e2.x + r1 * e2.y + r2 * e2.z);
  let n = facing(normalize(r0 * nl.x + r1 * nl.y + r2 * nl.z), normalize(ng), rd);
  let uv = vec2f(a0.w * w.x + a1.w * w.y + a2.w * w.z, a3.x * w.x + a3.y * w.y + a3.z * w.z);
  let col = textureSampleLevel(skin, smp, fract(uv), i32(a3.w), lod).rgb;
  return array<vec3f, 2>(n, col);
}

// the nearest of the figure and the balls before tmax: (t, which); 100 the mesh
var<private> meshAt: vec4f;
var<private> deep: i32 = 0; // how many glasses the ray has been through or off
var<private> firstGlass: i32 = 0; // the first of them
fn figureHit(ro: vec3f, rd: vec3f, tmax: f32) -> vec2f {
  var best = vec2f(tmax, -1.0);
  for (var k = BALL; k < CAPS; k++) {
    let c = cap(k);
    if (c.r < 1e-3) { continue; }
    let tb = sphereHit(ro, rd, c.a, c.r);
    if (tb > 1e-4 && tb < best.x) { best = vec2f(tb, f32(k)); }
  }
  let oc = ro - bodyMid();
  let b = dot(oc, rd);
  if (b * b - (dot(oc, oc) - 1.3 * 1.3) < 0.0 || -b + 1.3 < 0.0) { return best; }
  if (u.mesh.y > 0.5 && f32(deep) <= u.mesh.w) {
    // up close (as it is, or through one glass) it is skinned; deeper in, rigid pieces
    if (u.skinned.z > 0.5 && deep <= 1) {
      let slot = select(0u, u32(1 + firstGlass), deep == 1);
      let h = skinHit(ro, rd, best.x, slot);
      if (h.y >= 0.0) {
        meshAt = h;
        hitSlot = i32(slot);
        best = vec2f(h.x, 100.0);
      }
      return best;
    }
    hitSlot = -1;
    loadMesh();
    let h = meshHit(ro, rd, best.x);
    if (h.y >= 0.0) {
      meshAt = h;
      best = vec2f(h.x, 100.0);
    }
    return best;
  }
  for (var k = 0u; k < BALL; k++) {
    let c = cap(k);
    let t = capsuleHit(ro, rd, c.a, c.b, c.r);
    if (t > 1e-4 && t < best.x) { best = vec2f(t, f32(k)); }
  }
  return best;
}

// ---- light

// closest points of two segments: returns (distance, how far along the first)
fn segments(p0: vec3f, p1: vec3f, q0: vec3f, q1: vec3f) -> vec2f {
  let d1 = p1 - p0;
  let d2 = q1 - q0;
  let r = p0 - q0;
  let a = dot(d1, d1);
  let e = dot(d2, d2);
  let f = dot(d2, r);
  var s = 0.0;
  var t = 0.0;
  if (e < 1e-8) {
    s = clamp(-dot(d1, r) / a, 0.0, 1.0);
  } else {
    let c = dot(d1, r);
    let b = dot(d1, d2);
    let den = a * e - b * b;
    if (den > 1e-8) { s = clamp((b * f - c * e) / den, 0.0, 1.0); }
    t = (b * s + f) / e;
    if (t < 0.0) {
      t = 0.0;
      s = clamp(-c / a, 0.0, 1.0);
    } else if (t > 1.0) {
      t = 1.0;
      s = clamp((b - c) / a, 0.0, 1.0);
    }
  }
  return vec2f(length(p0 + d1 * s - q0 - d2 * t), s);
}
// how much of a round light of radius lr at l the body lets through to p
// (which capsules: all of him; or, for the shaft's soft shadow, the trunk, head and legs without the thin arms)
const ALL_OF_HIM = 0x1ffffu;
const TRUNK_AND_LEGS = 0xd81fu;
fn shadow(p: vec3f, l: vec3f, lr: f32) -> f32 {
  return shadowOf(p, l, lr, ALL_OF_HIM);
}
// (none far in through the glasses, where he is small, nor in what a gold frame or polished wall shows)
var<private> glossy = false;
// (shading his own skin: a capsule round the point is the stand-in for that very surface, and is left out; the trunk's,
// round joints that lie near his back, stands out of the shirt there and laid a dark band down it)
var<private> onBody = false;
// (a print on the glass is mist, lit from all round: his body passing between it and a ball does not shadow it, or it
// goes bright and dim as he walks away)
var<private> misty = false;
fn ownCap(p: vec3f, c: Cap) -> bool {
  if (!onBody) { return false; }
  let ba = c.b - c.a;
  let h = clamp(dot(p - c.a, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
  return length(c.a + ba * h - p) < c.r + 0.02;
}
fn shadowOf(p: vec3f, l: vec3f, lr: f32, which: u32) -> f32 {
  if (deep >= 4 || glossy || misty) { return 1.0; }
  let D = length(l - p);
  // nowhere near the body: the whole light
  let m = bodyMid();
  let along = clamp(dot(m - p, l - p) / (D * D), 0.0, 1.0);
  if (length(p + (l - p) * along - m) > 1.3 + lr * along) { return 1.0; }
  var lit = 1.0;
  for (var k = 0u; k < BALL; k++) {
    if (((which >> k) & 1u) == 0u) { continue; }
    let c = cap(k);
    if (ownCap(p, c)) { continue; }
    let q = segments(p, l, c.a, c.b);
    let s = q.y * D;
    let wide = lr * s / D + 0.004;
    lit = min(lit, clamp(0.5 + (q.x - c.r) / (2.0 * wide), 0.0, 1.0));
  }
  return lit * lit * (3.0 - 2.0 * lit);
}
// how much of the sky the body hides from p (spheres seen from p)
fn hidden(p: vec3f, n: vec3f) -> f32 {
  var ao = 1.0;
  if (deep >= 4 || glossy || length(p - bodyMid()) > 2.6) { return 1.0; }
  for (var k = 0u; k < BALL; k++) {
    let c = cap(k);
    if (ownCap(p, c)) { continue; }
    let ba = c.b - c.a;
    let h = clamp(dot(p - c.a, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
    let d = c.a + ba * h - p;
    let l = length(d);
    let o = max(dot(n, d / l), 0.0) * (c.r * c.r) / (l * l);
    ao *= 1.0 - clamp(o * 1.4, 0.0, 1.0);
  }
  return ao;
}

fn skyAt() -> vec3f {
  return vec3f(0.0, u.room.z, 0.0);
}
fn halfSide() -> f32 {
  return u.room.x * tan(PI / 8.0);
}
// the arch in a panel's own plane: < 0 inside the glass
fn archDist(x: f32, y: f32) -> f32 {
  let hw = u.arch.x;
  let hs = u.arch.y;
  let foot = 0.18;
  if (y < hs) { return max(abs(x) - hw, foot - y); }
  return length(vec2f(x, y - hs)) - hw;
}
fn archGrad(x: f32, y: f32) -> vec2f {
  let e = 0.002;
  return normalize(vec2f(archDist(x + e, y) - archDist(x - e, y), archDist(x, y + e) - archDist(x, y - e)) + 1e-6);
}

// does light from l reach p through the glass at z = side * a (in its arch)?
fn throughGlass(p: vec3f, l: vec3f, side: f32) -> bool {
  let z = side * u.room.x;
  // (a point on the glass itself, a print: where it is; the division would flip from pixel to pixel)
  var q = p;
  if (abs(z - p.z) > 1e-3) {
    let s = (z - p.z) / (l.z - p.z);
    if (s < 0.0 || s > 1.0) { return false; }
    q = p + (l - p) * s;
  }
  return archDist(q.x, q.y) < 0.0 && halfSide() - abs(q.x) > u.arch.z;
}
// a ball is a round light, not a point: close to it, it is wide in the sky of a surface, so its light comes round a
// curve (the cosine over a sphere of angular radius asin(s): Karis' fit), and it falls off as a ball's does, only a
// little softened (it is a glow, not a hard sphere)
const BALL_SOFT = 0.12;
const MESH_BALL = 0.4; // (the ball's light on him, of what it gives the room: a white shirt next to it would be far past white)
var<private> ballScale = 1.0;
fn ballLight(p: vec3f, n: vec3f, view: vec3f, gloss: f32, spec: f32, c: Cap, k: f32, shaded: bool) -> vec3f {
  let lv = c.a - p;
  let d2 = max(dot(lv, lv), 0.01);
  let l = lv * inverseSqrt(d2);
  let ball = u.ballTone.rgb * u.light.x * c.glow * k * ballScale / (d2 + BALL_SOFT) * select(1.0, shadow(p, c.a, c.r), shaded);
  let s = min(c.r * inverseSqrt(d2), 0.95);
  let nl = dot(n, l);
  let wide = select(select(0.0, (nl + s) * (nl + s) / (4.0 * s), nl > -s), nl, nl >= s);
  let hb = normalize(l + view);
  return ball * (wide + spec * pow(max(dot(n, hb), 0.0), gloss) * (gloss + 8.0) / 25.0);
}
// the light of the balls (here, and through the glasses) and of the skylight on a surface
fn lights(p: vec3f, n: vec3f, view: vec3f, gloss: f32, spec: f32) -> vec3f {
  var col = vec3f(0.0);
  for (var k = BALL; k < CAPS; k++) {
    let c = cap(k);
    if (c.r < 1e-3) { continue; }
    col += ballLight(p, n, view, gloss, spec, c, 1.0, true);
    // and as the polished floor gives it back: from the ball's mirror image under it (from below: a warm fill under
    // the chin and the arms, up the walls)
    if (u.skinned.w > 0.0 && p.y > 0.002) {
      var m = c;
      m.a.y = -c.a.y;
      m.b.y = -c.b.y;
      col += ballLight(p, n, view, gloss, spec, m, u.skinned.w, true);
    }
  }
  for (var j = 0u; j < 4u; j++) {
    let c = beyond(j);
    if (c.r < 1e-3) { continue; }
    if (!throughGlass(p, c.a, select(-1.0, 1.0, j < 2u))) { continue; }
    // (no shadow of his for the light from the next rooms: faint, a loop away)
    col += ballLight(p, n, view, gloss, spec, c, u.arch.w, false);
  }
  let sv = skyAt() - p;
  let sl = normalize(sv);
  let ao = hidden(p, n);
  let held = mix(1.0, 0.08 + 0.92 * (1.0 - smoothstep(0.8, 1.25, length(p.xz) / u.skyTone.w)), u.dark.w);
  let sky = u.skyTone.rgb * u.light.y * shadow(p, skyAt(), u.skyTone.w) * 6.0 / dot(sv, sv) * held;
  col += sky * (max(dot(n, sl), 0.0) + spec * 0.5 * pow(max(dot(n, normalize(sl + view)), 0.0), gloss));
  col += u.light.z * ao * (0.6 + 0.4 * n.y) * (u.skyTone.rgb * 0.5 + 0.5);
  return col;
}

// ---- the room

fn hash2(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453);
}
fn noise2(p: vec2f) -> f32 {
  let i = floor(p);
  let f = p - i;
  let w = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2f(1, 0)), w.x), mix(hash2(i + vec2f(0, 1)), hash2(i + vec2f(1, 1)), w.x), w.y);
}
// how much of a vein there is (0..1), from the broad and fine veins as the textures have them
fn veinMix(r: vec2f) -> f32 {
  return clamp((r.x * 0.6 + r.y * 0.25 * u.marbleB.w) * u.marbleA.w, 0.0, 1.0);
}
fn floorVein(p: vec3f) -> f32 {
  let q = vec2f(p.x, abs(p.z)) * 0.6;
  return veinMix(textureSampleLevel(floorVeins, smp, vec2f((q.x + 3.0) / 6.0, q.y / 3.0), 0.0).rg);
}
fn wallVein(x: f32, y: f32, wall: i32) -> f32 {
  return veinMix(textureSampleLevel(wallVeins, smp, vec2f((x + 2.2) / 4.4, y / 8.0), wall, 0.0).rg);
}

fn delayOf(k: i32) -> f32 {
  if (k < 4) { return u.delayA[k]; }
  return u.delayB[k - 4];
}
fn wallNormal(k: i32) -> vec3f {
  let a = f32(k) * PI / 4.0;
  return vec3f(sin(a), 0.0, cos(a));
}

// the skylight's shaft: light the air scatters along a segment of a ray, where it crosses the column under the
// skylight; streaked as if through a grille (fixed in the room, so the loop holds), and his shadow cut out of it
var<private> jitter: f32 = 0.5;
// the balls' light in the room's haze, scattered toward the eye along a ray (one scattering, the same every way): the
// sum of 1 / (h^2 + (s - a)^2) along it is an arctangent, so no samples (h: how far the ray passes from the ball,
// softened by its size; a: where along the ray it passes nearest)
fn ballAir(ro: vec3f, rd: vec3f, tmax: f32) -> vec3f {
  if (u.shine.w <= 0.0 || deep >= 4) { return vec3f(0.0); }
  var sum = vec3f(0.0);
  for (var k = BALL; k < CAPS; k++) {
    let c = cap(k);
    if (c.r < 1e-3) { continue; }
    let w = c.a - ro;
    let a = dot(w, rd);
    let h = sqrt(max(dot(w, w) - a * a, 0.0) + c.r * c.r);
    sum += u.ballTone.rgb * c.glow * (atan((min(tmax, 60.0) - a) / h) + atan(a / h)) / h;
  }
  return sum * u.light.x * u.shine.w;
}
fn shaft(ro: vec3f, rd: vec3f, tmax: f32) -> vec3f {
  if (u.dark.z <= 0.0) { return vec3f(0.0); }
  let R = u.skyTone.w;
  let H = u.room.z;
  let a = rd.x * rd.x + rd.z * rd.z;
  let b = ro.x * rd.x + ro.z * rd.z;
  let c = ro.x * ro.x + ro.z * ro.z - R * R;
  var t0 = 0.0;
  var t1 = tmax;
  if (a > 1e-7) {
    let h = b * b - a * c;
    if (h < 0.0) { return vec3f(0.0); }
    let sq = sqrt(h);
    t0 = max((-b - sq) / a, 0.0);
    t1 = min((-b + sq) / a, tmax);
  } else if (c > 0.0) { return vec3f(0.0); }
  if (t1 <= t0) { return vec3f(0.0); }
  // (fewer samples, and no shadow, deeper in the glasses, where it is dim and small)
  if (deep > 4) { return vec3f(0.0); }
  let N = select(1, 4, deep == 0);
  var sum = 0.0;
  for (var i = 0; i < N; i++) {
    let q = ro + rd * mix(t0, t1, (f32(i) + select(0.5, jitter, deep == 0)) / f32(N));
    if (q.y < 0.0 || q.y > H) { continue; }
    let r = length(q.xz) / R;
    // streaks run down from the skylight, spreading as they go
    let g = q.xz / (H - q.y + 2.5) * 9.0;
    let streak = mix(1.0, smoothstep(0.25, 0.85, noise2(g) * 0.7 + noise2(g * 2.7 + 3.1) * 0.5), u.shine.z);
    let edge = 1.0 - smoothstep(0.55, 1.0, r);
    let high = 0.3 + 0.7 * smoothstep(0.0, H, q.y);
    let dust = 1.0 + select(0.0, u.shine.y, deep == 0) * (smoothstep(0.82, 1.0, noise2(q.xy * 23.0 + q.z * 7.0)) * 6.0);
    sum += edge * high * streak * dust * select(1.0, shadowOf(q, skyAt(), R, TRUNK_AND_LEGS), deep == 0);
  }
  return u.skyTone.rgb * u.light.y * u.dark.z * sum * (t1 - t0) / f32(N);
}


// the glass in front at its own time g (the one behind is it a loop later): rings where things went through or
// pressed, as a slope in (x, y); and the fog a palm leaves
fn height(r: f32, age: f32) -> f32 {
  let front = u.wave.x * age;
  let k = 2.0 * PI / u.wave.y;
  let d = r - front;
  return exp(-age / (u.wave.z * 0.35)) * exp(-(d / u.wave.w) * (d / u.wave.w)) * sin(k * d) / (1.0 + 3.0 * r);
}
fn ripple(x: f32, y: f32, g: f32) -> vec2f {
  var s = vec2f(0.0);
  for (var i = 0; i < 12; i++) {
    let e = u.events[i];
    if (e.w < 0.5) { continue; }
    let age = g - e.z;
    if (age > 0.0 && age < u.wave.z) {
      let at = vec2f(x, y) - e.xy;
      let r = length(at);
      let h = 0.002;
      let slope = (height(r + h, age) - height(max(r - h, 0.0), age)) / (2.0 * h);
      s += at / max(r, 1e-4) * slope * u.holds[i].y;
    }
  }
  return s * u.misc.z;
}
fn segDist(p: vec2f, a: vec2f, b: vec2f) -> f32 {
  let ba = b - a;
  let h = clamp(dot(p - a, ba) / dot(ba, ba), 0.0, 1.0);
  return length(p - a - ba * h);
}
fn fog(x: f32, y: f32, g: f32) -> f32 {
  var m = 0.0;
  for (var i = 0; i < 12; i++) {
    let e = u.events[i];
    if (e.w < 0.5 || e.w > 1.5) { continue; }
    let age = g - e.z;
    if (age < 0.0) { continue; }
    let hold = u.holds[i].x;
    // (once the hand is off, it mists away over print.y seconds, slowly at first)
    let left = 1.0 - smoothstep(hold, hold + u.print.y, age);
    if (left <= 0.0) { continue; }
    let grow = smoothstep(0.0, 0.25, age);
    // a left hand, fingers up, in units of half the palm's width (print.z, ~4 cm): the palm, four fingers fanned a
    // little (index, middle, ring, little: 7.4, 8.2, 7.6, 5.9 cm at 4.2), the thumb out to the side toward his middle
    let q = (vec2f(x, y) - e.xy) / u.print.z;
    var d = length(q * vec2f(1.0, 0.82)) - 1.0;
    for (var f = 0; f < 4; f++) {
      let ff = f32(f);
      let base = vec2f(-0.66 + 0.44 * ff, 0.95 - 0.08 * abs(ff - 1.2));
      let lean = (ff - 1.2) * 0.1;
      let long = select(select(select(1.4, 1.8, f == 2), 1.95, f == 1), 1.75, f == 0);
      d = min(d, segDist(q, base, base + vec2f(sin(lean), cos(lean)) * long) - 0.2);
    }
    d = min(d, segDist(q, vec2f(-0.75, -0.45), vec2f(-1.6, 0.45)) - 0.25);
    let speck = 0.55 + 0.45 * noise2(vec2f(x, y) * 90.0);
    m = max(m, left * grow * (1.0 - smoothstep(-0.1, 0.12, d)) * speck);
  }
  return m * u.print.x;
}

fn trace(ro0: vec3f, rd0: vec3f, time0: f32) -> vec3f {
  var ro = ro0;
  var rd = rd0;
  var time = time0;
  var through = vec3f(1.0);
  var col = vec3f(0.0);
  let A = u.room.x;
  let H = u.room.z;
  let hw = halfSide();
  let bounces = i32(u.room.w);
  var travelled = 0.0;
  deep = 0;
  glossy = false;
  loadPose(time);
  var limit = bounces;
  for (var bounce = 0; bounce <= limit; bounce++) {
    if (max(through.x, max(through.y, through.z)) < 0.015) { break; }
    var t = 1e9;
    var wall = -1;
    for (var k = 0; k < 8; k++) {
      let n = wallNormal(k);
      let dn = dot(rd, n);
      if (dn > 1e-5) {
        let tk = (A - dot(ro, n)) / dn;
        if (tk < t) { t = tk; wall = k; }
      }
    }
    var kind = 0; // wall
    if (rd.y < 0.0 && -ro.y / rd.y < t) { t = -ro.y / rd.y; kind = 1; }
    if (rd.y > 0.0 && (H - ro.y) / rd.y < t) { t = (H - ro.y) / rd.y; kind = 2; }
    let fh = figureHit(ro, rd, t);
    if (fh.y >= 0.0) { t = fh.x; kind = 3; }
    let p = ro + rd * t;
    let view = -rd;
    travelled += t;
    if (max(through.x, max(through.y, through.z)) > 0.04) { col += through * (shaft(ro, rd, t) + ballAir(ro, rd, t)); }

    if (kind == 3 && fh.y > 99.0) {
      let s = meshSurface(meshAt, rd, clamp(log2(travelled / 2.0), 0.0, 8.0));
      let n = s[0];
      let alb = s[1];
      // a soft, painted look: light wrapped round a little, and the skylight's fill
      onBody = true;
      ballScale = MESH_BALL;
      var c = lights(p, n, view, 20.0, u.mesh.z) * alb;
      onBody = false;
      ballScale = 1.0;
      c += alb * u.light.z * 2.0 * (0.6 + 0.4 * n.y);
      for (var j = BALL; j < CAPS; j++) {
        let cj = cap(j);
        if (cj.r < 1e-3) { continue; }
        let l = cj.a - p;
        c += alb * u.ballTone.rgb * u.light.x * cj.glow * 0.03 * pow(max(dot(-n, normalize(l)) * 0.5 + 0.5, 0.0), 3.0) / max(dot(l, l), 0.2);
      }
      col += through * c;
      break;
    }
    if (kind == 3) {
      let k = u32(fh.y);
      if (k >= BALL) {
        let ck = cap(k);
        let n = normalize(p - ck.a);
        let rim = pow(1.0 - max(dot(n, view), 0.0), 2.0);
        col += through * u.ballTone.rgb * u.ballTone.w * ck.glow * (1.0 - 0.45 * rim);
        break;
      }
      let n = capsuleNormal(p, cap(k));
      var c = lights(p, n, view, 24.0, u.body.w) * u.body.rgb;
      for (var j = BALL; j < CAPS; j++) {
        let cj = cap(j);
        if (cj.r < 1e-3) { continue; }
        let toBall = normalize(cj.a - p);
        c += u.body.rgb * u.ballTone.rgb * u.light.x * cj.glow * 0.02 * pow(max(dot(-n, toBall) * 0.5 + 0.5, 0.0), 3.0) / max(dot(cj.a - p, cj.a - p), 0.2);
      }
      c += u.body.rgb * 0.02 * max(-n.y, 0.0) * u.light.x;
      col += through * c;
      break;
    }
    if (kind == 1) {
      let n = vec3f(0.0, 1.0, 0.0);
      // bookmatched about the middle, so the room through each glass meets this one as a reflection would
      let vein = floorVein(p);
      var base = mix(u.marbleA.rgb, u.marbleB.rgb, vein);
      let ring = abs(length(p.xz) - A * 0.82);
      let inlay = 1.0 - smoothstep(0.012, 0.02, ring);
      // veins of gold (metal: no colour of their own, a gold mirror)
      let gold = max(inlay, vein * u.dark.y);
      base = mix(base, u.metal.rgb * 0.5, inlay) * (1.0 - vein * u.dark.y * 0.8);
      let fres = pow(1.0 - max(dot(n, view), 0.0), 5.0);
      let refl = mix(mix(u.light.w * 0.35, 1.0, fres), 0.8, gold);
      col += through * (1.0 - refl) * base * lights(p, n, view, 300.0, 0.0);
      col += through * gold * u.metal.rgb * lights(p, n, view, 120.0, 1.0) * 0.15;
      through *= refl * mix(vec3f(1.0), u.metal.rgb, gold);
      ro = p + n * 1e-3;
      rd = reflect(rd, n);
      continue;
    }
    if (kind == 2) {
      let r = length(p.xz);
      let R = u.skyTone.w;
      if (r < R) {
        let k = r / R;
        let sky = mix(u.skyTone.rgb, vec3f(0.55, 0.42, 0.62) * u.skyTone.rgb, k * k) * u.light.y * 1.2;
        col += through * sky;
      } else {
        let rim = 1.0 - smoothstep(0.03, 0.08, r - R);
        let n = vec3f(0.0, -1.0, 0.0);
        var c = lights(p, n, view, 40.0, 0.2) * mix(u.stone.rgb * u.stone.w, u.metal.rgb * 0.6, rim);
        // the light the pale floor throws back up
        c += u.stone.rgb * u.stone.w * u.skyTone.rgb * u.light.y * 0.13 * (1.0 - 0.5 * smoothstep(0.0, A, r));
        col += through * c;
      }
      break;
    }
    if (wall < 0) { break; }
    let n = wallNormal(wall);
    let tang = vec3f(n.z, 0.0, -n.x);
    let x = dot(p, tang);
    let y = p.y;
    let d = archDist(x, y);
    let pillar = hw - abs(x);
    if (d < 0.0 && pillar > u.arch.z) {
      if (wall == 0 || wall == 4) {
        // the window into the next room: the glass's own time, its rings and prints, then straight on
        let side = select(-1.0, 1.0, wall == 0);
        let g = time + select(u.view.w, 0.0, wall == 0);
        if (u.misc.z > 0.0) {
          let s = ripple(p.x, p.y, g);
          rd = normalize(rd + vec3f(s.x, s.y, 0.0) * 2.0);
        }
        let m = fog(p.x, p.y, g);
        if (m > 0.0) {
          misty = true;
          col += through * m * vec3f(0.85, 0.88, 0.9) * lights(p, -n, view, 8.0, 0.2) * 0.5;
          misty = false;
          through *= 1.0 - 0.6 * m;
        }
        through *= vec3f(u.arch.w) * vec3f(0.97, 1.0, 0.985);
        ro = p + rd * 1e-3 - vec3f(0.0, 0.0, side * 2.0 * A);
        time -= side * u.view.w;
        if (deep == 0) { firstGlass = wall; }
        deep++;
        loadPose(time);
        continue;
      }
      through *= vec3f(u.room.y) * vec3f(1.0, 0.985, 0.96);
      time -= delayOf(wall);
      if (deep == 0) { firstGlass = wall; }
      deep++;
      loadPose(time);
      ro = p - n * 1e-3;
      rd = reflect(rd, n);
      continue;
    }
    var nn = -n;
    // (each wall's veins its own: the walls are moved along a long way apart in the marble)
    let wv = wallVein(x, y, wall) * u.dark.x;
    var mat = mix(u.stone.rgb, u.marbleB.rgb, wv * (1.0 - u.dark.y * 0.6));
    var gloss = 30.0;
    var spec = 0.2;
    var mirror = u.shine.x * mix(1.0, 3.0, wv * u.dark.y);
    var tint = mix(vec3f(1.0), u.metal.rgb, wv * u.dark.y);
    if (d < u.arch.z) {
      let g = archGrad(x, y);
      let k = d / u.arch.z;
      nn = normalize(-n + (tang * g.x + vec3f(0.0, g.y, 0.0)) * cos(k * PI) * 0.9);
      mat = u.metal.rgb * u.misc.w;
      gloss = 90.0;
      spec = 1.0;
      mirror = u.metal.w;
      tint = u.metal.rgb;
    } else if (pillar < 0.12) {
      let k = pillar / 0.12;
      nn = normalize(-n + tang * sign(x) * cos(k * PI) * 0.9);
      mat = u.metal.rgb * u.misc.w * 0.8;
      gloss = 70.0;
      spec = 1.0;
      mirror = u.metal.w * 0.8;
      tint = u.metal.rgb;
    }
    mirror = min(mirror, 0.95);
    let lit = lights(p, nn, view, gloss, spec);
    col += through * (1.0 - mirror) * mat * lit;
    // polished: the rest of it a (gold, where it is gold) mirror of the room at this same time
    if (mirror < 0.01) { break; }
    // (rooms away through the glasses, where it is small and dim, a likeness of what it would show: the light here)
    if (deep >= 2) {
      col += through * mirror * tint * lit * 0.12;
      break;
    }
    through *= mirror * tint;
    // a gloss on metal or stone: what it shows needs no long way through the glasses
    limit = min(limit, bounce + 1 + select(0, 1, deep == 0));
    glossy = true;
    ro = p + nn * 1e-3;
    rd = reflect(rd, nn);
  }
  return col;
}

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let n = i32(u.misc.y);
  var col = vec3f(0.0);
  for (var i = 0; i < n * n; i++) {
    let o = (vec2f(f32(i % n), f32(i / n)) + 0.5) / f32(n) - 0.5;
    var ndc = (at.xy + o) / u.view.xy * 2.0 - 1.0;
    ndc.y = -ndc.y;
    let rd = normalize(u.fore.xyz + u.right.xyz * ndc.x + u.up.xyz * ndc.y);
    coreTime = -1e9;
    boneTime = -1e9;
    jitter = fract(sin(dot(at.xy + f32(i) * 7.1 + u.misc.x * 0.618, vec2f(12.9898, 78.233))) * 43758.5453);
    col += trace(u.eye.xyz, rd, u.view.z);
  }
  return vec4f(col / f32(n * n), 1.0);
}
`,lr=`// The character skinned properly (each corner moved by its four bones' blend), for the few moments a frame sees it
// up close: as it is, and through each of the eight glasses once (slot 0 is the eye's own time, slot 1 + k the time
// through glass k). The rigid pieces (person.wgsl) still serve the reflections deeper in, where nobody can see a
// crack. Then the BVH built over the mesh at rest has its boxes refitted to each pose, a level at a time from the
// leaves up.

struct Skin {
  times: array<vec4f, 3>, // the slots' times
  table: vec4f, // W of its first pose, poses a second, below this W it repeats, every this long
  sizes: vec4u, // corners, nodes, slots
};
@group(0) @binding(0) var<uniform> s: Skin;
@group(0) @binding(1) var<storage, read> mats: array<vec4f>; // each pose: 52 bones x 3 rows, world to rest
@group(0) @binding(2) var<storage, read> verts: array<vec4f>; // 4 a corner: rest position + u, normal + v, weights, bones
@group(0) @binding(3) var<storage, read_write> posed: array<vec4f>; // slot, corner: position + u, normal + v
@group(0) @binding(4) var<storage, read> tris: array<vec4u>;
@group(0) @binding(5) var<storage, read> rest: array<vec4f>; // the nodes at rest (for which is which)
@group(0) @binding(6) var<storage, read_write> boxes: array<vec4f>; // slot, node
@group(0) @binding(7) var<storage, read> order: array<u32>;
@group(0) @binding(8) var<uniform> level: vec4u; // where in order this level starts, how many
const BONES = 52u; // a pose: 22 major bones, then 30 finger bones (see POSE in model.ts)

fn tableAt(time: f32, n: u32) -> f32 {
  var w = time;
  let P = s.table.w;
  let low = s.table.z - P;
  if (w < s.table.z) { w = low + (w - low) - P * floor((w - low) / P); }
  return clamp((w - s.table.x) * s.table.y, 0.0, f32(n - 1u) - 0.001);
}

@compute @workgroup_size(64)
fn skin(@builtin(global_invocation_id) g: vec3u) {
  let v = g.x;
  let slot = g.y;
  if (v >= s.sizes.x) { return; }
  let n = arrayLength(&mats) / (BONES * 3u);
  let f = tableAt(s.times[slot / 4u][slot % 4u], n);
  let i0 = u32(f) * BONES * 3u;
  let i1 = min(u32(f) + 1u, n - 1u) * BONES * 3u;
  var m = f - floor(f);
  // the past is mirrored, the present not: never blend across
  let d0 = dot(mats[i0].xyz, cross(mats[i0 + 1u].xyz, mats[i0 + 2u].xyz));
  let d1 = dot(mats[i1].xyz, cross(mats[i1 + 1u].xyz, mats[i1 + 2u].xyz));
  if (d0 * d1 < 0.0) { m = select(0.0, 1.0, m > 0.5); }
  let p = verts[v * 4u];
  let nr = verts[v * 4u + 1u];
  let w = verts[v * 4u + 2u];
  let b = verts[v * 4u + 3u];
  var P = vec3f(0.0);
  var N = vec3f(0.0);
  for (var k = 0u; k < 4u; k++) {
    if (w[k] <= 0.0) { continue; }
    let j = u32(b[k]) * 3u;
    let r0 = mix(mats[i0 + j], mats[i1 + j], m);
    let r1 = mix(mats[i0 + j + 1u], mats[i1 + j + 1u], m);
    let r2 = mix(mats[i0 + j + 2u], mats[i1 + j + 2u], m);
    // the rows take the world to rest (a rotation, maybe mirrored, so the transpose takes rest back to the world)
    let q = p.xyz - vec3f(r0.w, r1.w, r2.w);
    P += w[k] * (r0.xyz * q.x + r1.xyz * q.y + r2.xyz * q.z);
    N += w[k] * (r0.xyz * nr.x + r1.xyz * nr.y + r2.xyz * nr.z);
  }
  let o = (slot * s.sizes.x + v) * 2u;
  posed[o] = vec4f(P, p.w);
  posed[o + 1u] = vec4f(normalize(N + vec3f(0.0, 1e-9, 0.0)), nr.w);
}

@compute @workgroup_size(64)
fn refit(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= level.y) { return; }
  let slot = g.y;
  let node = order[level.x + g.x];
  let n0 = rest[node * 2u];
  let n1 = rest[node * 2u + 1u];
  let a = bitcast<u32>(n0.w);
  let c = bitcast<u32>(n1.w);
  let base = slot * s.sizes.y;
  var lo = vec3f(1e9);
  var hi = vec3f(-1e9);
  if ((c & 0x80000000u) != 0u) {
    let vb = slot * s.sizes.x;
    for (var j = a; j < a + (c & 0x7fffffffu); j++) {
      let t = tris[j];
      for (var q = 0u; q < 3u; q++) {
        let p = posed[(vb + t[q]) * 2u].xyz;
        lo = min(lo, p);
        hi = max(hi, p);
      }
    }
  } else {
    lo = min(boxes[(base + a) * 2u].xyz, boxes[(base + c) * 2u].xyz);
    hi = max(boxes[(base + a) * 2u + 1u].xyz, boxes[(base + c) * 2u + 1u].xyz);
  }
  boxes[(base + node) * 2u] = vec4f(lo, n0.w);
  boxes[(base + node) * 2u + 1u] = vec4f(hi, n1.w);
}
`,fr=`// The marble's veins, worked out once into textures (the tracer looked them up as noise at every floor and wall hit,
// 16 noises each): two channels, the broad veins and the fine ones, mixed by the look's values where they are used.
// Layer 0 is the floor (q = (x, |z|) 0.6 over -3..3 by 0..3), layers 1..8 the walls (x along the wall -2.2..2.2, y up
// 0..8, q = (x + 9.7 wall, y) 0.55), as person.wgsl reads them.

@group(0) @binding(0) var<uniform> layer: vec4f; // which, width, height

fn hash2(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453);
}
fn noise2(p: vec2f) -> f32 {
  let i = floor(p);
  let f = p - i;
  let w = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2f(1, 0)), w.x), mix(hash2(i + vec2f(0, 1)), hash2(i + vec2f(1, 1)), w.x), w.y);
}
fn fbm2(p0: vec2f) -> f32 {
  var p = p0;
  var s = 0.0;
  var a = 0.5;
  for (var i = 0; i < 4; i++) {
    s += a * noise2(p);
    p = mat2x2f(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.5;
  }
  return s;
}

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = at.xy / layer.yz;
  var q: vec2f;
  if (layer.x < 0.5) {
    q = vec2f(mix(-3.0, 3.0, uv.x), 3.0 * uv.y);
  } else {
    q = vec2f(mix(-2.2, 2.2, uv.x) + (layer.x - 1.0) * 9.7, 8.0 * uv.y) * 0.55;
  }
  let w = vec2f(fbm2(q * 0.7), fbm2(q * 0.7 + 5.2));
  let v = fbm2(q * 0.9 + w * 2.5);
  let vein = 1.0 - smoothstep(0.0, 0.035, abs(v - 0.5));
  let fine = 1.0 - smoothstep(0.0, 0.012, abs(fbm2(q * 2.3 + w * 3.0) - 0.5));
  return vec4f(vein, fine, 0.0, 1.0);
}
`,Xn=7,On=Object.assign({"/akella3.glb":Wa}),Bn=Object.keys(On).map(l=>l.replace(/^\/|\.glb$/g,"")),E={model:[new URLSearchParams(location.search).get("model"),"akella3","akella2","swimsuit","person"].find(l=>l&&Bn.includes(l))??Bn[0],preview:"",previewYaw:90,acted:!0,performance:!0,actDelay:3.2,actFlight:1,mesh:!0,meshDepth:8,skinSheen:.15,skinned:!0,delay:2.5,flight:1.3,gravity:5,ball:.1,air:1.3,spot:3,lane:-.1,tint:.9,sideTint:.78,sideStep:1.7,bounces:12,ripple:.0016,rippleSpeed:1.1,rippleWave:.2,rippleLife:1.8,rippleWidth:.3,printWhite:1.1,printFade:5,printSize:.035,apothem:4,ceiling:6.5,archWidth:1.35,archFoot:2.8,frame:.07,bronze:.9,ballPower:1.6,ballGlow:9,airGlow:!1,ballAir:.003,ballBounce:.25,ballTone:"#ffd9a8",sky:5.5,skyTone:"#f3e7d8",skyWide:2.4,ambient:.1,polish:.35,bodyTone:"#e9e4dc",sheen:.35,stone:"#8a8178",ceilingLight:.8,marble:"#cfc8bd",veins:"#7d7670",veinsShow:.7,wallVeins:0,veinGold:0,shaft:0,shaftDust:0,shaftStreaks:0,skyHeld:0,metal:"#f2a15f",frameMirror:0,wallMirror:0,travel:!0,fov:46,exposure:1,bloom:.05,spread:.85,colour:1,grain:.02,vignette:.45,detail:.85,samples:1},br=Object.fromEntries(["tint","sideTint","bronze","ballPower","ballGlow","ballTone","sky","skyTone","skyWide","ambient","polish","stone","ceilingLight","marble","veins","veinsShow","wallVeins","veinGold","shaft","shaftDust","shaftStreaks","skyHeld","metal","frameMirror","wallMirror","exposure","bloom","vignette"].map(l=>[l,E[l]])),hr={tint:.88,sideTint:.74,bronze:1.25,ballPower:2.6,ballGlow:16,ballTone:"#ffd4a0",sky:3.2,skyTone:"#ffd9a6",skyWide:1,ambient:.012,polish:.75,stone:"#17120f",ceilingLight:.35,marble:"#0b0908",veins:"#a37a45",veinsShow:1,wallVeins:1,veinGold:.7,shaft:.04,shaftDust:.35,shaftStreaks:.9,skyHeld:.9,metal:"#e8b66c",frameMirror:.5,wallMirror:.12,exposure:1,bloom:.1,vignette:.6},xn={dark:hr,light:br},kn={room:new URLSearchParams(location.search).get("room")==="light"?"light":"dark"};Object.assign(E,xn[kn.room]);const Jt={delay:[1.5,4,.05],flight:[.6,2.5,.01],gravity:[1,12,.1],ball:[.04,.2,.005],air:[.6,2,.01],spot:[1.5,3.5,.01],lane:[-1,1,.01],tint:[.5,1,.005],sideTint:[0,1,.005],sideStep:[0,4,.05],bounces:[0,24,1],ripple:[0,.01,1e-4],rippleSpeed:[.2,4,.01],rippleWave:[.02,.5,.005],rippleLife:[.2,5,.05],rippleWidth:[.05,1.5,.01],printWhite:[0,2,.01],printFade:[.2,10,.1],printSize:[.02,.12,.001],apothem:[3,6,.05],ceiling:[3,12,.1],archWidth:[.4,2,.01],archFoot:[.5,5,.05],frame:[0,.3,.005],bronze:[0,2,.01],ballPower:[0,10,.01],ballGlow:[0,60,.1],ballAir:[0,.2,.001],ballBounce:[0,.6,.01],sky:[0,4,.01],skyWide:[.3,3,.01],ambient:[0,.2,.001],polish:[0,1,.01],sheen:[0,2,.01],fov:[20,100,1],exposure:[.1,6,.01],bloom:[0,.6,.005],spread:[.3,1.2,.01],colour:[0,2,.01],grain:[0,.1,.005],vignette:[0,1.5,.01],detail:[.1,4,.1],samples:[1,4,1]},pr=new Set(["delay","flight","gravity","ball","air","spot","lane","apothem","acted","performance","actDelay","actFlight"]);Jt.actDelay=[2.5,5,.05];Jt.actFlight=[.6,2,.01];Jt.meshDepth=[0,12,1];Jt.skinSheen=[0,1,.01];Jt.ceilingLight=[0,3,.01];Jt.veinsShow=[0,1.5,.01];Object.assign(Jt,{wallVeins:[0,1,.01],veinGold:[0,1,.01],shaft:[0,.4,.001],shaftDust:[0,1,.01],shaftStreaks:[0,1,.01],skyHeld:[0,1,.01],frameMirror:[0,.95,.01],wallMirror:[0,.6,.01]});const Ut=60,Yt=(l,e=1)=>new Rt(l).toArray().map(t=>t*e),Ne=(l,e,t)=>new Z(l,e,t),dr=async({wrap:l,canvas:e})=>{const t=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!t){const W=document.getElementById("loaderNote");throw W&&(W.textContent="this needs WebGPU: Chrome, Edge or Safari 26"),new Error("WebGPU is not available")}const a=W=>W in t.limits?{[W]:t.limits[W]}:{},n=await t.requestDevice({requiredLimits:{...a("maxStorageBuffersPerShaderStage"),...a("maxStorageBuffersInFragmentStage")}}),o=e.getContext("webgpu"),s=navigator.gpu.getPreferredCanvasFormat();o.configure({device:n,format:s,alphaMode:"opaque"});const c="rgba16float",b=n.createShaderModule({code:cr}),d=n.createShaderModule({code:La}),u={color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}},f=(W,z,K,U=!1)=>n.createRenderPipeline({layout:"auto",vertex:{module:W,entryPoint:"vert"},fragment:{module:W,entryPoint:z,targets:[{format:K,blend:U?u:void 0}]}}),m=f(b,"frag",c),v=f(d,"down",c),A=f(d,"up",c,!0),B=f(d,"frag",s),I=f(d,"fxaa",c),D=n.createShaderModule({code:lr}),j=n.createComputePipeline({layout:"auto",compute:{module:D,entryPoint:"skin"}}),q=n.createComputePipeline({layout:"auto",compute:{module:D,entryPoint:"refit"}}),C=9,_=n.createTexture({size:[2048,1024],format:"rg8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),ie=n.createTexture({size:[1024,2048,8],format:"rg8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});{const W=n.createShaderModule({code:fr}),z=n.createRenderPipeline({layout:"auto",vertex:{module:W,entryPoint:"vert"},fragment:{module:W,entryPoint:"frag",targets:[{format:"rg8unorm"}]}}),K=n.createCommandEncoder();for(let U=0;U<9;U++){const[oe,te]=U?[1024,2048]:[2048,1024],pe=n.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});new Float32Array(pe.getMappedRange()).set([U,oe,te,0]),pe.unmap();const ce=U?ie.createView({dimension:"2d",baseArrayLayer:U-1,arrayLayerCount:1}):_.createView(),se=K.beginRenderPass({colorAttachments:[{view:ce,loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});se.setPipeline(z),se.setBindGroup(0,n.createBindGroup({layout:z.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:pe}}]})),se.draw(3),se.end()}n.queue.submit([K.finish()])}const H=n.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),T=new Float32Array(196),h=n.createBuffer({size:T.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),G=n.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),ae=n.createBuffer({size:16,usage:GPUBufferUsage.STORAGE}),Ae=n.createSampler({magFilter:"linear",minFilter:"linear"}),We=(W,z)=>n.createBindGroup({layout:W.getBindGroupLayout(0),entries:Object.entries(z).map(([K,U])=>({binding:+K,resource:U instanceof GPUBuffer?{buffer:U}:U}))}),Me={frame:0,hold:null,time:0,made:0,loop:0,film:!1};let we,Se,Pe=null,Q=await $n(On[`/${E.model}.glb`]),ee=null,Ue=null,Fe=null;const He=W=>{const z=n.createBuffer({size:Math.max(16,W.byteLength),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return n.queue.writeBuffer(z,0,W),z},at=()=>{ee&&Object.values(ee).forEach(te=>te.destroy());const W=1024,z=Math.log2(W)+1,K=n.createTexture({size:[W,W,Q.materials.length],format:"rgba8unorm-srgb",mipLevelCount:z,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});for(let te=0;te<z;te++){const pe=W>>te;or(Q,pe).forEach((ce,se)=>{n.queue.writeTexture({texture:K,mipLevel:te,origin:[0,0,se]},ce.data,{bytesPerRow:pe*4},[pe,pe,1])})}ee={nodes:He(Q.nodes),tris:He(Q.tris),attrs:He(Q.attrs),pieces:He(new Uint32Array(Q.pieces.flatMap(te=>[te.bone,te.root,te.count,0]))),skin:K},Ue&&[...Object.values(Ue).filter(te=>te instanceof GPUBuffer),...Ue.levels].forEach(te=>te.destroy());const U=Q.skin,oe=te=>n.createBuffer({size:te,usage:GPUBufferUsage.STORAGE});Ue={verts:He(U.verts),posed:oe(C*U.count*32),tris:He(U.tris),rest:He(U.nodes),boxes:oe(C*U.nodes.byteLength),order:He(U.order),levels:U.levels.map(([te,pe])=>{const ce=n.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return n.queue.writeBuffer(ce,0,new Uint32Array([te,pe,0,0])),ce})},console.log(`echo: ${E.model}: ${Q.triangles} triangles in ${Q.pieces.length} pieces, ${Q.height.toFixed(2)} m, dims ${JSON.stringify(Q.dims,(te,pe)=>typeof pe=="number"?+pe.toFixed(3):pe)}`)};at();let he=Un({...E,rate:Ut,dims:Q.dims}),Qe=null;const lt={hit:"Standing React Large Back (1)",look:"Look Over Shoulder Mixamo",walk:"Standard Walk",pick:"Picking Up Mixamo",idle:"Looking Around Mixamo",turn:"Walking Turn 180",throw:"Throwing"};En.includes("Petting Mixamo")&&(lt.touch="Petting Mixamo");const Xe=Object.assign({"/motion/GV Echo.events.json":co});En.includes("GV Echo")&&Xe["/motion/GV Echo.events.json"]&&(lt.perf="GV Echo");let Ye=null,ut=null;const Lt=!!lt.perf;let vt=!1;const Je=async()=>{const W=!(E.performance&&Lt);if(!(Ye&&(vt||!W)))try{const z=Object.entries(lt).filter(([oe])=>W?!(oe==="perf"&&Ye?.perf):oe==="perf"),K=Object.fromEntries(await Promise.all(z.map(async([oe,te])=>[oe,await Rn(te)]))),U=K.perf??Ye?.perf;Ye=W?{...K,perf:U}:{hit:U,look:U,walk:U,pick:U,idle:U,turn:U,throw:U,perf:U},Ye.perf&&(Ye.events=Xe["/motion/GV Echo.events.json"]),vt=W}catch(z){console.warn("echo: no clips, acting by hand",z)}};await Je();const Gt=n.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"repeat",addressModeV:"repeat"});let Ee=[],Le=0;const _e=()=>{const W=E.apothem,z=he.times,K=W-E.spot,U=he.hit[2],oe=he.rest,te=ut?.spot!==void 0,pe=R=>te?ut.scene(R).pose.hips.x:E.lane,ce=R=>te?ut.scene(R).pose.hips.z:K,se=R=>{const le=W-.3;R.x=Math.max(-le,Math.min(le,R.x)),R.z=Math.max(-le,Math.min(le,R.z));const Re=W*Math.SQRT2-.45,Te=(Math.abs(R.x)+Math.abs(R.z)-Re)/2;return Te>0&&([R.x,R.z]=[R.x-Math.sign(R.x)*Te,R.z-Math.sign(R.z)*Te]),R},me=(R,le,Re)=>{const[Te,je]=[pe(R),ce(R)];return{t:R,p:se(le(Te,je)),q:Re(Te,je)}};Ee=[me(0,R=>Ne(R+.9,1.55,Math.max(-W+.25,U-2.2)),R=>Ne(R,1.2,U+1.5)),me(1,R=>Ne(R+1.9,1.45,Math.max(-W+.4,U-1.8)),R=>Ne(R+.3,1,U+1.5)),{t:z.grab,p:se(Ne(oe[0]+2,1.35,oe[2]-2)),q:Ne(oe[0]-.3,.75,oe[2]+.3)},me(z.toss+.5,(R,le)=>Ne(R+2.4,1.45,le-2.5),R=>Ne(R-.3,1.8,W)),me(z.echoToss+.7,(R,le)=>Ne(R+2.1,1.55,le-1.7),R=>Ne(R-.25,1.9,W+.8)),me(z.press+.4,R=>Ne(R+2,1.55,W-2.6),R=>Ne(R-.35,1.45,W+.3)),me(z.leave,R=>Ne(R+1.9,1.55,W-2.4),R=>Ne(R-.25,1.45,W+.4)),me(z.glance+.2,(R,le)=>Ne(R+2.2,1.6,le-1.7),R=>Ne(R,1.35,W)),me(z.throw-.15,(R,le)=>Ne(R+1.3,1.75,le-2.9),R=>Ne(R,1.5,W+2.2)),me(z.throw+.6,(R,le)=>Ne(R+.9,1.75,le-.6),R=>Ne(R,1.4,W+3.5))],Le=0;for(let R=0;R<=2e3;R++){const le=R/2e3*he.T;if(It(le).p.z>W){Le=le;break}}},ot=W=>{const z=Ee.length,K=Math.floor(W/z),U=Ee[(W%z+z)%z],oe=Ne(0,0,2*E.apothem*K);return{t:U.t+K*he.T,p:U.p.clone().add(oe),q:U.q.clone().add(oe)}},It=W=>{let z=0;for(;ot(z+1).t<=W;)z++;for(;ot(z).t>W;)z--;const[K,U,oe,te]=[ot(z),ot(z+1),ot(z-1),ot(z+2)],pe=U.t-K.t,ce=(W-K.t)/pe,se=(De,R,le,Re)=>{const[Te,je]=[ce*ce,ce*ce*ce];return De.clone().multiplyScalar(2*je-3*Te+1).addScaledVector(le,pe*(je-2*Te+ce)).addScaledVector(R,-2*je+3*Te).addScaledVector(Re,pe*(je-Te))},me=(De,R,le)=>R[le].clone().sub(De[le]).divideScalar(R.t-De.t);return{p:se(K.p,U.p,me(oe,U,"p"),me(K,te,"p")),q:se(K.q,U.q,me(oe,U,"q"),me(K,te,"q"))}};let gt=null,st=null;const St=()=>{he=Un({...E,rate:Ut,dims:Q.dims});const W=performance.now(),z=E.acted&&Ye?ir({...E,delay:E.actDelay,flight:E.actFlight},Q,E.performance?Ye:{...Ye,perf:void 0}):null;ut=z,z?.spot!==void 0?(gt??=E.spot,E.spot=z.spot):gt!==null&&(E.spot=gt,gt=null),z&&(he={...he,T:z.T,L:z.L,P:z.P,W0:z.W0,W1:z.W1,times:{...he.times,...z.times},hit:z.hit,rest:z.rest,glassEvents:z.glassEvents,crossing:z.crossing});const K=z?new Float32Array((Math.ceil((z.W1-z.W0)*Ut)+1)*19*8):he.table();we?.destroy(),we=n.createBuffer({size:K.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),n.queue.writeBuffer(we,0,K);const U=K.length/152,oe=new Float32Array(U*ct.length*12);if(Qe){const ce=new ge().setFromAxisAngle(new Z(0,1,0),E.previewYaw*Math.PI/180),se=ct.map(()=>new ge),me=new Z,De=Q.restHips/Qe.restHips;for(let R=0;R<U;R++){ln(Qe,he.W0+R/Ut,se,me),se.forEach((le,Re)=>Re<xe.length&&le.premultiply(ce)),me.set(me.x*De,me.y*De,me.z*De).applyAxisAngle(new Z(0,1,0),E.previewYaw*Math.PI/180),Q.poseDelta(se,me),Q.write(!1,oe,R*ct.length*12),Q.caps().forEach(([le,Re,Te],je)=>K.set([...le,Te,...Re,0],(R*19+je)*8));for(const le of[17,18])K.set([0,-50,0,0,0,-50,0,0],(R*19+le)*8)}n.queue.writeBuffer(we,0,K)}else if(z){const ce=[new Z(0,-50,0),new Z(0,-50,0)];for(let se=0;se<U;se++){const me=z.scene(z.W0+se/Ut);Q.poseDelta(me.pose.q,me.pose.hips),Q.write(me.mirrored,oe,se*ct.length*12);const De=me.mirrored?-1:1;Q.caps().forEach(([Te,je,ne],Ge)=>K.set([Te[0],Te[1],Te[2]*De,ne,je[0],je[1],je[2]*De,0],(se*19+Ge)*8));const R=me.balls.map(Te=>({...Te,v:new Z(...Te.p)})),le=(Te,je)=>R[Te].v.distanceTo(ce[je]);let Re=[null,null];R.length>=2?Re=le(0,0)+le(1,1)<=le(1,0)+le(0,1)?[0,1]:[1,0]:R.length===1&&(Re=le(0,0)<=le(0,1)?[0,null]:[null,0]),Re.forEach((Te,je)=>{const ne=Te===null?null:R[Te],Ge=ne?ne.v:ce[je];K.set([Ge.x,Ge.y,Ge.z,ne?ne.r:0,Ge.x,Ge.y,Ge.z,ne?ne.glow:0],(se*19+17+je)*8),ce[je]=Ge.clone()})}n.queue.writeBuffer(we,0,K)}else for(let ce=0;ce<U;ce++){const se=he.scene(he.W0+ce/Ut);Q.pose(se.mirrored?he.mirrorJoints(se.J):se.J,se.mirrored,oe,ce*ct.length*12)}console.log(`echo: posed ${U} moments in ${(performance.now()-W).toFixed(0)} ms`),st={table:K,bones:oe},Se?.destroy(),Se=He(oe);const te=ee;Pe=n.createBindGroup({layout:m.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:h}},{binding:1,resource:{buffer:we}},{binding:2,resource:{buffer:Se}},{binding:3,resource:{buffer:te.nodes}},{binding:4,resource:{buffer:te.tris}},{binding:5,resource:{buffer:te.attrs}},{binding:6,resource:{buffer:te.pieces}},{binding:7,resource:te.skin.createView({dimension:"2d-array"})},{binding:8,resource:Gt},{binding:9,resource:{buffer:Ue.posed}},{binding:10,resource:{buffer:Ue.boxes}},{binding:11,resource:{buffer:Ue.tris}},{binding:12,resource:_.createView()},{binding:13,resource:ie.createView({dimension:"2d-array"})}]});const pe=Ue;Fe={skin:We(j,{0:H,1:Se,2:pe.verts,3:pe.posed}),refit:pe.levels.map(ce=>We(q,{0:H,3:pe.posed,4:pe.tris,5:pe.rest,6:pe.boxes,7:pe.order,8:ce}))},Me.made++,_e(),Me.loop=he.T};St();let wt=null;const Nt=(W,z,K)=>{wt?.all.forEach(se=>se.destroy());const U=[],oe=(se,me)=>{const De=n.createTexture({size:[Math.max(1,se),Math.max(1,me)],format:c,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});return U.push(De),De.createView()},te=oe(z,K),pe=oe(z,K),ce=Array.from({length:Xn},(se,me)=>oe(z>>me+1,K>>me+1));wt={key:W,traced:te,smoothed:pe,smooth:We(I,{1:te,2:Ae}),glows:ce,all:U,down:ce.map((se,me)=>We(v,{1:me?ce[me-1]:te,2:Ae})),up:ce.slice(1).map(se=>We(A,{0:G,1:se,2:Ae})),show:We(B,{0:G,1:pe,2:Ae,3:ce[0],4:ae})}},Ot=new Yn(E.fov,1,.1,200),ft=new Ea(Ot,e);ft.enableDamping=!0;const et=()=>{Ot.position.set(2.2,1.5,-2.5),ft.target.set(-.2,1.4,2.5),ft.update()};et();const yt=new Ga;document.body.append(yt.dom);const dt=new Oa,it={character:["acted","performance","actDelay","actFlight","mesh","skinned","meshDepth","skinSheen"],story:["delay","flight","gravity","ball","air","spot","lane"],glass:["tint","sideTint","sideStep","bounces","ripple","rippleSpeed","rippleWave","rippleLife","rippleWidth","printWhite","printFade","printSize"],room:["apothem","ceiling","archWidth","archFoot","frame","bronze"],light:["ballPower","ballGlow","ballTone","airGlow","ballAir","ballBounce","sky","skyTone","skyWide","skyHeld","shaft","shaftDust","shaftStreaks","ambient","polish","bodyTone","sheen"],stone:["stone","ceilingLight","marble","veins","veinsShow","wallVeins","veinGold","metal","frameMirror","wallMirror"],eye:["travel","fov"],picture:["exposure","bloom","spread","colour","grain","vignette","detail","samples"]},Pt=async W=>{(W==="preview"||W==="previewYaw")&&(Me.made=0,Qe=E.preview?await Rn(E.preview):null,Qe&&console.log(`echo: ${Qe.name}: ${Qe.duration.toFixed(2)} s, hips rest ${Qe.restHips.toFixed(2)} m`),St()),W==="model"&&(Q=await $n(On[`/${E.model}.glb`]),at(),St()),W==="performance"&&await Je(),pr.has(W)&&St()};dt.add(E,"model",Bn).onChange(()=>Pt("model")),dt.add(E,"preview",["",...En]).onChange(()=>Pt("preview")),dt.add(kn,"room",Object.keys(xn)).onChange(()=>{Object.assign(E,xn[kn.room]),dt.controllersRecursive().forEach(W=>W.updateDisplay())});for(const[W,z]of Object.entries(it)){const K=dt.addFolder(W).close();for(const U of z){const oe=E;(typeof E[U]=="string"?K.addColor(oe,U):typeof E[U]=="boolean"?K.add(oe,U):K.add(oe,U,...Jt[U]??[])).onChange(()=>Pt(U))}}const Dt={pause:!1,eye:et};dt.add(Dt,"pause"),dt.add(Dt,"eye"),dt.close();const xt=Ba(60);let kt=0,Bt=performance.now();const[Vt,Ft,Y]=[new Z,new Z,new Z];l.render=()=>{if(Me.hold===null&&!xt())return;const W=performance.now();Dt.pause||(kt+=Math.min(.1,(W-Bt)/1e3)),Bt=W;const z=he.T,K=E.apothem,U=((Me.hold??kt)%z+z)%z;Me.time=U;const[oe,te]=[e.width,e.height],pe=Math.min(1,Math.sqrt(E.detail*1e6/(oe*te))),[ce,se]=[Math.max(16,Math.round(oe*pe)),Math.max(16,Math.round(te*pe))],me=`${ce} ${se} ${oe} ${te}`;wt?.key!==me&&Nt(me,ce,se),ft.update();const De=oe/te,R=Math.tan(E.fov*Math.PI/360)*Math.max(1,1.4/De),le=Ot.position.clone();let Re=U,Te=1;if(E.travel){const i=It(U);for(le.copy(i.p),Y.copy(i.q).sub(i.p).normalize(),Te=1+(1/E.tint-1)*Math.min(1,Math.max(0,(U-(Le-1.4))/1.4))*(U<Le?1:0);le.z>K;)le.z-=2*K,Re-=z;for(;le.z<-K;)le.z+=2*K,Re+=z}else Y.copy(ft.target).sub(Ot.position).normalize();Vt.crossVectors(Y,new Z(0,1,0)).normalize(),Ft.crossVectors(Vt,Y);const je=i=>E.sideStep*[0,3.5,2.5,1.5,0,1,2,3][i],ne=(i,...k)=>T.set(k,i*4);ne(0,ce,se,Re,z),ne(1,...le.toArray(),0),ne(2,...Vt.clone().multiplyScalar(R*De).toArray(),0),ne(3,...Ft.clone().multiplyScalar(R).toArray(),0),ne(4,...Y.toArray(),0),ne(5,je(0),je(1),je(2),je(3)),ne(6,je(4),je(5),je(6),je(7)),ne(7,K,E.sideTint,E.ceiling,E.bounces),ne(8,E.archWidth,E.archFoot,E.frame,E.tint),ne(9,E.ballPower,E.sky,E.ambient,E.polish),ne(10,...Yt(E.ballTone),E.ballGlow),ne(11,...Yt(E.skyTone),E.skyWide),ne(12,...Yt(E.bodyTone),E.sheen),ne(13,Me.frame,E.samples,E.ripple,E.bronze),ne(14,he.W0,Ut,-he.P,he.P),ne(15,E.printWhite,E.printFade,E.printSize,0),ne(16,E.rippleSpeed,E.rippleWave,E.rippleLife,E.rippleWidth),ne(41,...Yt(E.stone),E.ceilingLight),ne(42,...Yt(E.marble),E.veinsShow),ne(43,...Yt(E.veins),1),ne(44,Q.pieces.length,E.mesh?1:0,E.skinSheen,E.meshDepth),ne(46,E.wallVeins,E.veinGold,E.shaft,E.skyHeld),ne(47,...Yt(E.metal),E.frameMirror),ne(48,E.wallMirror,E.shaftDust,E.shaftStreaks,E.airGlow?E.ballAir:0),ne(45,Q.skin.count,Q.skin.nodes.length/8,E.skinned?1:0,E.ballBounce);const Ge=[Re,...Array.from({length:8},(i,k)=>k===0?Re-z:k===4?Re+z:Re-je(k))];n.queue.writeBuffer(H,0,new Float32Array([...Ge,0,0,0,he.W0,Ut,-he.P,he.P])),n.queue.writeBuffer(H,64,new Uint32Array([Q.skin.count,Q.skin.nodes.length/8,C,0]));const $t=he.glassEvents().slice(0,11);for(let i=0;i<12;i++){const k=$t[i];if(i===11&&E.travel){const F=It(Le).p;ne(17+i,F.x,F.y,Le,2),ne(29+i,0,.35,0,0)}else k?(ne(17+i,k.x,k.y,k.t,k.kind),ne(29+i,k.hold,k.kind===2?.75:.25,0,0)):(ne(17+i,0,0,0,0),ne(29+i,0,0,0,0))}n.queue.writeBuffer(h,0,T),n.queue.writeBuffer(G,0,new Float32Array([oe,te,E.exposure*Te,E.grain,Me.hold===null||Me.film?Me.frame%64:0,E.vignette,E.bloom,E.spread,0,0,0,1,0,1,0,E.colour]));const Ze=wt,Ct=n.createCommandEncoder(),jt=(i,k,F,P=!1)=>{const M=Ct.beginRenderPass({colorAttachments:[{view:i,loadOp:P?"load":"clear",storeOp:"store"}]});M.setPipeline(k),M.setBindGroup(0,F),M.draw(3),M.end()};if(E.skinned&&E.mesh){const i=Ct.beginComputePass();i.setPipeline(j),i.setBindGroup(0,Fe.skin),i.dispatchWorkgroups(Math.ceil(Q.skin.count/64),C),i.setPipeline(q),Q.skin.levels.forEach(([,k],F)=>{i.setBindGroup(0,Fe.refit[F]),i.dispatchWorkgroups(Math.ceil(k/64),C)}),i.end()}jt(Ze.traced,m,Pe),jt(Ze.smoothed,I,Ze.smooth),Ze.down.forEach((i,k)=>jt(Ze.glows[k],v,i));for(let i=Xn-2;i>=0;i--)jt(Ze.glows[i],A,Ze.up[i],!0);jt(o.getCurrentTexture().createView(),B,Ze.show),n.queue.submit([Ct.finish()]),Me.frame++,yt.update(),Me.frame===1&&n.queue.onSubmittedWorkDone().then(()=>{const i=document.getElementById("loader");i?.classList.add("done"),setTimeout(()=>i?.remove(),1600)})},l.resize=()=>{},l.unload=()=>{dt.destroy(),yt.dom.remove(),ft.dispose(),n.destroy()},Object.assign(window,{__echo:{look:E,room:kn,ROOMS:xn,state:Me,changed:Pt,device:n,camera:Ot,controls:ft,story:()=>he,model:()=>Q,act:()=>ut,posed:()=>st,clips:{loadClip:Rn,sampleClip:ln,MAJOR:xe,Quaternion:ge,Vector3:Z},render:()=>l.render({})}})},ur={mode:"webgpu",pixelRatio:Math.min(window.devicePixelRatio,2),animate:!0,duration:18e3,exportFps:60,framesFormat:["webm"]};Ra(dr,ur);
