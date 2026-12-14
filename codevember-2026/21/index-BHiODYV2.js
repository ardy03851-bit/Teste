const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three-house-B6SqE2-d.js","./cap-CGR2T8kQ.js","./OrbitControls-CqYvzNB1.js","./arrange-tuF6cJ3_.js"])))=>i.map(i=>d[i]);
import{T as _o,h as Zn,i as Ts,L as Eo,j as Bt,F as Ps,k as Pe,m as zs,C as Ge,n as Ie,o as Ft,q as Oo,u as Io,D as No,M as rn,I as Co,V as ie,Q as As,v as ns,w as Ms,O as Ss,x as Bo,y as Uo,z as Hn,A as Fo,E as Do,G as Ls,N as Go,H as Ho,J as jo,K as Qn,R as Rs,U as Jn,W as qo,X as Ko,Y as Vo,Z as jn,_ as Wo,$ as _s,a0 as Xo,a1 as Ct,a2 as Yo,a3 as Zo,a4 as Qo,a5 as Jo,a6 as $o,a7 as ea,a8 as ta,a9 as qn,P as Es,aa as na,ab as ra,ac as sa,ad as oa,ae as aa,af as ia,ag as Os,ah as rs,ai as ss,aj as os,ak as as,al as is,am as la,an as ca,ao as ua,ap as fa,s as ha,aq as da,S as pa,g as ma,f as ga,r as Et,a as wa}from"./cap-CGR2T8kQ.js";import{O as ya}from"./OrbitControls-CqYvzNB1.js";import{T as ls,D as Kn}from"./arrange-tuF6cJ3_.js";function cs(g,e){if(e===_o)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),g;if(e===Zn||e===Ts){let t=g.getIndex();if(t===null){const n=[],l=g.getAttribute("position");if(l!==void 0){for(let u=0;u<l.count;u++)n.push(u);g.setIndex(n),t=g.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),g}const r=t.count-2,s=[];if(e===Zn)for(let n=1;n<=r;n++)s.push(t.getX(0)),s.push(t.getX(n)),s.push(t.getX(n+1));else for(let n=0;n<r;n++)n%2===0?(s.push(t.getX(n)),s.push(t.getX(n+1)),s.push(t.getX(n+2))):(s.push(t.getX(n+2)),s.push(t.getX(n+1)),s.push(t.getX(n)));return s.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),g.setIndex(s),g.clearGroups(),g}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),g}function xa(g){const e=new Map,t=new Map,r=g.clone();return Is(g,r,function(s,n){e.set(n,s),t.set(s,n)}),r.traverse(function(s){if(!s.isSkinnedMesh)return;const n=s,l=e.get(s),u=l.skeleton.bones;n.skeleton=l.skeleton.clone(),n.bindMatrix.copy(l.bindMatrix),n.skeleton.bones=u.map(function(i){return t.get(i)}),n.bind(n.skeleton,n.bindMatrix)}),r}function Is(g,e,t){t(g,e);for(let r=0;r<g.children.length;r++)Is(g.children[r],e.children[r],t)}class va extends Eo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new za(t)}),this.register(function(t){return new Aa(t)}),this.register(function(t){return new Ma(t)}),this.register(function(t){return new Ca(t)}),this.register(function(t){return new Ba(t)}),this.register(function(t){return new Ua(t)}),this.register(function(t){return new La(t)}),this.register(function(t){return new Ra(t)}),this.register(function(t){return new _a(t)}),this.register(function(t){return new Ea(t)}),this.register(function(t){return new Pa(t)}),this.register(function(t){return new Oa(t)}),this.register(function(t){return new Sa(t)}),this.register(function(t){return new Na(t)}),this.register(function(t){return new Ia(t)}),this.register(function(t){return new ka(t)}),this.register(function(t){return new us(t,F.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new us(t,F.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fa(t)})}load(e,t,r,s){const n=this;let l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){const d=Bt.extractUrlBase(e);l=Bt.resolveURL(d,this.path)}else l=Bt.extractUrlBase(e);this.manager.itemStart(e);const u=function(d){s?s(d):console.error(d),n.manager.itemError(e),n.manager.itemEnd(e)},i=new Ps(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType("arraybuffer"),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,function(d){try{n.parse(d,l,function(p){t(p),n.manager.itemEnd(e)},u)}catch(p){u(p)}},r,u)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,r,s){let n;const l={},u={},i=new TextDecoder;if(typeof e=="string")n=JSON.parse(e);else if(e instanceof ArrayBuffer)if(i.decode(new Uint8Array(e,0,4))===Ns){try{l[F.KHR_BINARY_GLTF]=new Da(e)}catch(m){s&&s(m);return}n=JSON.parse(l[F.KHR_BINARY_GLTF].content)}else n=JSON.parse(i.decode(e));else n=e;if(n.asset===void 0||n.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new $a(n,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const m=this.pluginCallbacks[p](d);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[m.name]=m,l[m.name]=!0}if(n.extensionsUsed)for(let p=0;p<n.extensionsUsed.length;++p){const m=n.extensionsUsed[p],y=n.extensionsRequired||[];switch(m){case F.KHR_MATERIALS_UNLIT:l[m]=new Ta;break;case F.KHR_DRACO_MESH_COMPRESSION:l[m]=new Ga(n,this.dracoLoader);break;case F.KHR_TEXTURE_TRANSFORM:l[m]=new Ha;break;case F.KHR_MESH_QUANTIZATION:l[m]=new ja;break;default:y.indexOf(m)>=0&&u[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}d.setExtensions(l),d.setPlugins(u),d.parse(r,s)}parseAsync(e,t){const r=this;return new Promise(function(s,n){r.parse(e,t,s,n)})}}function ba(){let g={};return{get:function(e){return g[e]},add:function(e,t){g[e]=t},remove:function(e){delete g[e]},removeAll:function(){g={}}}}function $(g,e,t){const r=g.json.materials[e];return r.extensions&&r.extensions[t]?r.extensions[t]:null}const F={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ka{constructor(e){this.parser=e,this.name=F.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let r=0,s=t.length;r<s;r++){const n=t[r];n.extensions&&n.extensions[this.name]&&n.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,n.extensions[this.name].light)}}_loadLight(e){const t=this.parser,r="light:"+e;let s=t.cache.get(r);if(s)return s;const n=t.json,i=((n.extensions&&n.extensions[this.name]||{}).lights||[])[e];let d;const p=new Ge(16777215);i.color!==void 0&&p.setRGB(i.color[0],i.color[1],i.color[2],Ie);const m=i.range!==void 0?i.range:0;switch(i.type){case"directional":d=new No(p),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new Io(p),d.distance=m;break;case"spot":d=new Oo(p),d.distance=m,i.spot=i.spot||{},i.spot.innerConeAngle=i.spot.innerConeAngle!==void 0?i.spot.innerConeAngle:0,i.spot.outerConeAngle=i.spot.outerConeAngle!==void 0?i.spot.outerConeAngle:Math.PI/4,d.angle=i.spot.outerConeAngle,d.penumbra=1-i.spot.innerConeAngle/i.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+i.type)}return d.position.set(0,0,0),Le(d,i),i.intensity!==void 0&&(d.intensity=i.intensity),d.name=t.createUniqueName(i.name||"light_"+e),s=Promise.resolve(d),t.cache.add(r,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,r=this.parser,n=r.json.nodes[e],u=(n.extensions&&n.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(i){return r._getNodeRef(t.cache,u,i)})}}class Ta{constructor(){this.name=F.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,r){const s=[];e.color=new Ge(1,1,1),e.opacity=1;const n=t.pbrMetallicRoughness;if(n){if(Array.isArray(n.baseColorFactor)){const l=n.baseColorFactor;e.color.setRGB(l[0],l[1],l[2],Ie),e.opacity=l[3]}n.baseColorTexture!==void 0&&s.push(r.assignTexture(e,"map",n.baseColorTexture,Ft))}return Promise.all(s)}}class Pa{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);return r===null||r.emissiveStrength!==void 0&&(t.emissiveIntensity=r.emissiveStrength),Promise.resolve()}}class za{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const n=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new zs(n,n)}return Promise.all(s)}}class Aa{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return t.diffuseRoughness=r.diffuseRoughnessFactor!==void 0?r.diffuseRoughnessFactor:0,r.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",r.diffuseRoughnessTexture)),Promise.all(s)}}class Ma{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);return r===null||(t.dispersion=r.dispersion!==void 0?r.dispersion:0),Promise.resolve()}}class Sa{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class La{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_SHEEN}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,r.sheenColorFactor!==void 0){const n=r.sheenColorFactor;t.sheenColor.setRGB(n[0],n[1],n[2],Ie)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Ft)),r.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class Ra{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class _a{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_VOLUME}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const n=r.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(n[0],n[1],n[2],Ie),Promise.all(s)}}class Ea{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_IOR}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);return r===null||(t.ior=r.ior!==void 0?r.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Oa{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",r.specularTexture));const n=r.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(n[0],n[1],n[2],Ie),r.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",r.specularColorTexture,Ft)),Promise.all(s)}}class Ia{constructor(e){this.parser=e,this.name=F.EXT_MATERIALS_BUMP}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class Na{constructor(e){this.parser=e,this.name=F.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $(this.parser,e,this.name)!==null?Pe:null}extendMaterialParams(e,t){const r=$(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class Ca{constructor(e){this.parser=e,this.name=F.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,r=t.json,s=r.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const n=s.extensions[this.name],l=t.options.ktx2Loader;if(!l){if(r.extensionsRequired&&r.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,n.source,l)}}class Ba{constructor(e){this.parser=e,this.name=F.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,r=this.parser,s=r.json,n=s.textures[e];if(!n.extensions||!n.extensions[t])return null;const l=n.extensions[t],u=s.images[l.source];let i=r.textureLoader;if(u.uri){const d=r.options.manager.getHandler(u.uri);d!==null&&(i=d)}return r.loadTextureImage(e,l.source,i)}}class Ua{constructor(e){this.parser=e,this.name=F.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,r=this.parser,s=r.json,n=s.textures[e];if(!n.extensions||!n.extensions[t])return null;const l=n.extensions[t],u=s.images[l.source];let i=r.textureLoader;if(u.uri){const d=r.options.manager.getHandler(u.uri);d!==null&&(i=d)}return r.loadTextureImage(e,l.source,i)}}class us{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,r=t.bufferViews[e];if(r.extensions&&r.extensions[this.name]){const s=r.extensions[this.name],n=this.parser.getDependency("buffer",s.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return n.then(function(u){const i=s.byteOffset||0,d=s.byteLength||0,p=s.count,m=s.byteStride,y=new Uint8Array(u,i,d);return l.decodeGltfBufferAsync?l.decodeGltfBufferAsync(p,m,y,s.mode,s.filter).then(function(b){return b.buffer}):l.ready.then(function(){const b=new ArrayBuffer(p*m);return l.decodeGltfBuffer(new Uint8Array(b),p,m,y,s.mode,s.filter),b})})}else return null}}class Fa{constructor(e){this.name=F.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,r=t.nodes[e];if(!r.extensions||!r.extensions[this.name]||r.mesh===void 0)return null;const s=t.meshes[r.mesh];for(const d of s.primitives)if(d.mode!==ge.TRIANGLES&&d.mode!==ge.TRIANGLE_STRIP&&d.mode!==ge.TRIANGLE_FAN&&d.mode!==void 0)return null;const l=r.extensions[this.name].attributes,u=[],i={};for(const d in l)u.push(this.parser.getDependency("accessor",l[d]).then(p=>(i[d]=p,i[d])));return u.length<1?null:(u.push(this.parser.createNodeMesh(e)),Promise.all(u).then(d=>{const p=d.pop(),m=p.isGroup?p.children:[p],y=d[0].count,b=[];for(const I of m){const N=new rn,B=new ie,j=new As,Z=new ie(1,1,1),D=new Co(I.geometry,I.material,y);for(let W=0;W<y;W++)i.TRANSLATION&&B.fromBufferAttribute(i.TRANSLATION,W),i.ROTATION&&j.fromBufferAttribute(i.ROTATION,W),i.SCALE&&Z.fromBufferAttribute(i.SCALE,W),D.setMatrixAt(W,N.compose(B,j,Z));let G=null;for(const W in i)if(W==="_COLOR_0"){const ee=i[W];D.instanceColor=new ns(ee.array,ee.itemSize,ee.normalized)}else if(W!=="TRANSLATION"&&W!=="ROTATION"&&W!=="SCALE"){if(G===null){const q=D.geometry;G=new Ms,G.name=q.name;for(const X in q.attributes)G.setAttribute(X,q.attributes[X]);for(const X in q.morphAttributes)G.morphAttributes[X]=q.morphAttributes[X];q.index!==null&&G.setIndex(q.index),G.morphTargetsRelative=q.morphTargetsRelative;for(const X of q.groups)G.addGroup(X.start,X.count,X.materialIndex);q.boundingBox!==null&&(G.boundingBox=q.boundingBox.clone()),q.boundingSphere!==null&&(G.boundingSphere=q.boundingSphere.clone()),G.drawRange.start=q.drawRange.start,G.drawRange.count=q.drawRange.count,G.userData=Object.assign({},q.userData),D.geometry=G}const ee=i[W];G.setAttribute(W,new ns(ee.array,ee.itemSize,ee.normalized))}Ss.prototype.copy.call(D,I),this.parser.assignFinalMaterial(D),b.push(D)}return p.isGroup?(p.clear(),p.add(...b),p):b[0]}))}}const Ns="glTF",Ot=12,fs={JSON:1313821514,BIN:5130562};class Da{constructor(e){this.name=F.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ot),r=new TextDecoder;if(this.header={magic:r.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ns)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ot,n=new DataView(e,Ot);let l=0;for(;l<s;){const u=n.getUint32(l,!0);l+=4;const i=n.getUint32(l,!0);if(l+=4,i===fs.JSON){const d=new Uint8Array(e,Ot+l,u);this.content=r.decode(d)}else if(i===fs.BIN){const d=Ot+l;this.body=e.slice(d,d+u)}l+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ga{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=F.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const r=this.json,s=this.dracoLoader,n=e.extensions[this.name].bufferView,l=e.extensions[this.name].attributes,u={},i={},d={};for(const p in l){const m=$n[p]||p.toLowerCase();u[m]=l[p]}for(const p in e.attributes){const m=$n[p]||p.toLowerCase();if(l[p]!==void 0){const y=r.accessors[e.attributes[p]],b=gt[y.componentType];d[m]=b.name,i[m]=y.normalized===!0}}return t.getDependency("bufferView",n).then(function(p){return new Promise(function(m,y){s.decodeDracoFile(p,function(b){for(const I in b.attributes){const N=b.attributes[I],B=i[I];B!==void 0&&(N.normalized=B)}m(b)},u,d,Ie,y)})})}}class Ha{constructor(){this.name=F.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const r=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*r,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*r,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class ja{constructor(){this.name=F.KHR_MESH_QUANTIZATION}}class Cs extends ca{constructor(e,t,r,s){super(e,t,r,s)}copySampleValue_(e){const t=this.resultBuffer,r=this.sampleValues,s=this.valueSize,n=e*s*3+s;for(let l=0;l!==s;l++)t[l]=r[n+l];return t}interpolate_(e,t,r,s){const n=this.resultBuffer,l=this.sampleValues,u=this.valueSize,i=u*2,d=u*3,p=s-t,m=(r-t)/p,y=m*m,b=y*m,I=e*d,N=I-d,B=-2*b+3*y,j=b-y,Z=1-B,D=j-y+m;for(let G=0;G!==u;G++){const W=l[N+G+u],ee=l[N+G+i]*p,q=l[I+G+u],X=l[I+G]*p;n[G]=Z*W+D*ee+B*q+j*X}return n}}const qa=new As;class Ka extends Cs{interpolate_(e,t,r,s){const n=super.interpolate_(e,t,r,s);return qa.fromArray(n).normalize().toArray(n),n}}const ge={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},gt={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hs={9728:Rs,9729:Qn,9984:jo,9985:Ho,9986:Go,9987:Ls},ds={33071:Ko,33648:qo,10497:Jn},Vn={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$n={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fe={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Va={CUBICSPLINE:void 0,LINEAR:Os,STEP:ia},Wn={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wa(g){return g.DefaultMaterial===void 0&&(g.DefaultMaterial=new _s({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:la})),g.DefaultMaterial}function Je(g,e,t){for(const r in t.extensions)g[r]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[r]=t.extensions[r])}function Le(g,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(g.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xa(g,e,t){let r=!1,s=!1,n=!1;for(let d=0,p=e.length;d<p;d++){const m=e[d];if(m.POSITION!==void 0&&(r=!0),m.NORMAL!==void 0&&(s=!0),m.COLOR_0!==void 0&&(n=!0),r&&s&&n)break}if(!r&&!s&&!n)return Promise.resolve(g);const l=[],u=[],i=[];for(let d=0,p=e.length;d<p;d++){const m=e[d];if(r){const y=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):g.attributes.position;l.push(y)}if(s){const y=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):g.attributes.normal;u.push(y)}if(n){const y=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):g.attributes.color;i.push(y)}}return Promise.all([Promise.all(l),Promise.all(u),Promise.all(i)]).then(function(d){const p=d[0],m=d[1],y=d[2];return r&&(g.morphAttributes.position=p),s&&(g.morphAttributes.normal=m),n&&(g.morphAttributes.color=y),g.morphTargetsRelative=!0,g})}function Ya(g,e){if(g.updateMorphTargets(),e.weights!==void 0)for(let t=0,r=e.weights.length;t<r;t++)g.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(g.morphTargetInfluences.length===t.length){g.morphTargetDictionary={};for(let r=0,s=t.length;r<s;r++)g.morphTargetDictionary[t[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Za(g){let e;const t=g.extensions&&g.extensions[F.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xn(t.attributes):e=g.indices+":"+Xn(g.attributes)+":"+g.mode,g.targets!==void 0)for(let r=0,s=g.targets.length;r<s;r++)e+=":"+Xn(g.targets[r]);return e}function Xn(g){let e="";const t=Object.keys(g).sort();for(let r=0,s=t.length;r<s;r++)e+=t[r]+":"+g[t[r]]+";";return e}function er(g){switch(g){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qa(g){return g.search(/\.jpe?g($|\?)/i)>0||g.search(/^data\:image\/jpeg/)===0?"image/jpeg":g.search(/\.webp($|\?)/i)>0||g.search(/^data\:image\/webp/)===0?"image/webp":g.search(/\.ktx2($|\?)/i)>0||g.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ja=new rn;class $a{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ba,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let r=!1,s=-1,n=!1,l=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const u=navigator.userAgent;r=/^((?!chrome|android).)*safari/i.test(u)===!0;const i=u.match(/Version\/(\d+)/);s=r&&i?parseInt(i[1],10):-1,n=u.indexOf("Firefox")>-1,l=n?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||r&&s<17||n&&l<98?(this.textureLoader=new Bo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Uo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ps(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const r=this,s=this.json,n=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([r.getDependencies("scene"),r.getDependencies("animation"),r.getDependencies("camera")])}).then(function(l){const u={scene:l[0][s.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:s.asset,parser:r,userData:{}};return Je(n,u,s),Le(u,s),Promise.all(r._invokeAll(function(i){return i.afterRoot&&i.afterRoot(u)})).then(function(){for(const i of u.scenes)i.updateMatrixWorld();e(u)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],r=this.json.meshes||[];for(let s=0,n=t.length;s<n;s++){const l=t[s].joints;for(let u=0,i=l.length;u<i;u++)e[l[u]].isBone=!0}for(let s=0,n=e.length;s<n;s++){const l=e[s];l.mesh!==void 0&&(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0&&(r[l.mesh].isSkinnedMesh=!0)),l.camera!==void 0&&this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,r){if(e.refs[t]<=1)return r;const s=r.clone(),n=(l,u)=>{const i=this.associations.get(l);i!=null&&this.associations.set(u,i);for(const[d,p]of l.children.entries())n(p,u.children[d])};return n(r,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let r=0;r<t.length;r++){const s=e(t[r]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const r=[];for(let s=0;s<t.length;s++){const n=e(t[s]);n&&r.push(n)}return r}getDependency(e,t){const r=e+":"+t;let s=this.cache.get(r);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(n){return n.loadNode&&n.loadNode(t)});break;case"mesh":s=this._invokeOne(function(n){return n.loadMesh&&n.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(n){return n.loadBufferView&&n.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(n){return n.loadMaterial&&n.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(n){return n.loadTexture&&n.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(n){return n.loadAnimation&&n.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(r,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const r=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(n,l){return r.getDependency(e,l)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],r=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[F.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(n,l){r.load(Bt.resolveURL(t.uri,s.path),n,void 0,function(){l(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(r){const s=t.byteLength||0,n=t.byteOffset||0;return r.slice(n,n+s)})}loadAccessor(e){const t=this,r=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const l=Vn[s.type],u=gt[s.componentType],i=s.normalized===!0,d=new u(s.count*l);return Promise.resolve(new Hn(d,l,i))}const n=[];return s.bufferView!==void 0?n.push(this.getDependency("bufferView",s.bufferView)):n.push(null),s.sparse!==void 0&&(n.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),n.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(n).then(function(l){const u=l[0],i=Vn[s.type],d=gt[s.componentType],p=d.BYTES_PER_ELEMENT,m=p*i,y=s.byteOffset||0,b=s.bufferView!==void 0?r.bufferViews[s.bufferView].byteStride:void 0,I=s.normalized===!0;let N,B;if(b&&b!==m){const j=Math.floor(y/b),Z="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+j+":"+s.count;let D=t.cache.get(Z);D||(N=new d(u,j*b,s.count*b/p),D=new Fo(N,b/p),t.cache.add(Z,D)),B=new Do(D,i,y%b/p,I)}else u===null?N=new d(s.count*i):N=new d(u,y,s.count*i),B=new Hn(N,i,I);if(s.sparse!==void 0){const j=Vn.SCALAR,Z=gt[s.sparse.indices.componentType],D=s.sparse.indices.byteOffset||0,G=s.sparse.values.byteOffset||0,W=new Z(l[1],D,s.sparse.count*j),ee=new d(l[2],G,s.sparse.count*i);u!==null&&(B=new Hn(B.array.slice(),B.itemSize,B.normalized)),B.normalized=!1;for(let q=0,X=W.length;q<X;q++){const ze=W[q];if(B.setX(ze,ee[q*i]),i>=2&&B.setY(ze,ee[q*i+1]),i>=3&&B.setZ(ze,ee[q*i+2]),i>=4&&B.setW(ze,ee[q*i+3]),i>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}B.normalized=I}return B})}loadTexture(e){const t=this.json,r=this.options,n=t.textures[e].source,l=t.images[n];let u=this.textureLoader;if(l.uri){const i=r.manager.getHandler(l.uri);i!==null&&(u=i)}return this.loadTextureImage(e,n,u)}loadTextureImage(e,t,r){const s=this,n=this.json,l=n.textures[e],u=n.images[t],i=(u.uri||u.bufferView)+":"+l.sampler;if(this.textureCache[i])return this.textureCache[i];const d=this.loadImageSource(t,r).then(function(p){p.flipY=!1,p.name=l.name||u.name||"",p.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(p.name=u.uri);const y=(n.samplers||{})[l.sampler]||{};return p.magFilter=hs[y.magFilter]||Qn,p.minFilter=hs[y.minFilter]||Ls,p.wrapS=ds[y.wrapS]||Jn,p.wrapT=ds[y.wrapT]||Jn,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==Rs&&p.minFilter!==Qn,s.associations.set(p,{textures:e}),p}).catch(function(){return null});return this.textureCache[i]=d,d}loadImageSource(e,t){const r=this,s=this.json,n=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(y=>y.clone());const l=s.images[e],u=self.URL||self.webkitURL;let i=l.uri||"",d=!1,p;if(t.isKTX2Loader===!0&&l.bufferView!==void 0)p=r.getDependency("bufferView",l.bufferView).then(function(y){return new Promise(function(b,I){t.parse(y,b,I)})});else{if(l.bufferView!==void 0)i=r.getDependency("bufferView",l.bufferView).then(function(y){d=!0;const b=new Blob([y],{type:l.mimeType});return i=u.createObjectURL(b),i});else if(l.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");p=Promise.resolve(i).then(function(y){return new Promise(function(b,I){let N=b;t.isImageBitmapLoader===!0&&(N=function(B){const j=new rs(B);j.needsUpdate=!0,b(j)}),t.load(Bt.resolveURL(y,n.path),N,void 0,I)})})}const m=p.then(function(y){return d===!0&&u.revokeObjectURL(i),Le(y,l),y.userData.mimeType=l.mimeType||Qa(l.uri),y}).catch(function(y){throw console.error("THREE.GLTFLoader: Couldn't load texture",i),y});return this.sourceCache[e]=m,m}assignTexture(e,t,r,s){const n=this;return this.getDependency("texture",r.index).then(function(l){if(!l)return null;if(r.texCoord!==void 0&&r.texCoord>0&&(l=l.clone(),l.channel=r.texCoord),n.extensions[F.KHR_TEXTURE_TRANSFORM]){const u=r.extensions!==void 0?r.extensions[F.KHR_TEXTURE_TRANSFORM]:void 0;if(u){const i=n.associations.get(l);l=n.extensions[F.KHR_TEXTURE_TRANSFORM].extendTexture(l,u),n.associations.set(l,i)}}return s!==void 0&&(l.colorSpace=s),e[t]=l,l})}assignFinalMaterial(e){const t=e.geometry;let r=e.material;const s=t.attributes.tangent===void 0,n=t.attributes.color!==void 0,l=t.attributes.normal===void 0;if(e.isPoints){const u="PointsMaterial:"+r.uuid;let i=this.cache.get(u);i||(i=new Vo,jn.prototype.copy.call(i,r),i.color.copy(r.color),i.map=r.map,i.sizeAttenuation=!1,this.cache.add(u,i)),r=i}else if(e.isLine){const u="LineBasicMaterial:"+r.uuid;let i=this.cache.get(u);i||(i=new Wo,jn.prototype.copy.call(i,r),i.color.copy(r.color),i.map=r.map,this.cache.add(u,i)),r=i}if(s||n||l){let u="ClonedMaterial:"+r.uuid+":";s&&(u+="derivative-tangents:"),n&&(u+="vertex-colors:"),l&&(u+="flat-shading:");let i=this.cache.get(u);i||(i=r.clone(),n&&(i.vertexColors=!0),l&&(i.flatShading=!0),s&&(i.normalScale&&(i.normalScale.y*=-1),i.clearcoatNormalScale&&(i.clearcoatNormalScale.y*=-1)),this.cache.add(u,i),this.associations.set(i,this.associations.get(r))),r=i}e.material=r}getMaterialType(){return _s}loadMaterial(e){const t=this,r=this.json,s=this.extensions,n=r.materials[e];let l;const u={},i=n.extensions||{},d=[];if(i[F.KHR_MATERIALS_UNLIT]){const m=s[F.KHR_MATERIALS_UNLIT];l=m.getMaterialType(),d.push(m.extendParams(u,n,t))}else{const m=n.pbrMetallicRoughness||{};if(u.color=new Ge(1,1,1),u.opacity=1,Array.isArray(m.baseColorFactor)){const y=m.baseColorFactor;u.color.setRGB(y[0],y[1],y[2],Ie),u.opacity=y[3]}m.baseColorTexture!==void 0&&d.push(t.assignTexture(u,"map",m.baseColorTexture,Ft)),u.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,u.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(d.push(t.assignTexture(u,"metalnessMap",m.metallicRoughnessTexture)),d.push(t.assignTexture(u,"roughnessMap",m.metallicRoughnessTexture))),l=this._invokeOne(function(y){return y.getMaterialType&&y.getMaterialType(e)}),d.push(Promise.all(this._invokeAll(function(y){return y.extendMaterialParams&&y.extendMaterialParams(e,u)})))}n.doubleSided===!0&&(u.side=Xo);const p=n.alphaMode||Wn.OPAQUE;if(p===Wn.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,p===Wn.MASK&&(u.alphaTest=n.alphaCutoff!==void 0?n.alphaCutoff:.5)),n.normalTexture!==void 0&&l!==Ct&&(d.push(t.assignTexture(u,"normalMap",n.normalTexture)),u.normalScale=new zs(1,1),n.normalTexture.scale!==void 0)){const m=n.normalTexture.scale;u.normalScale.set(m,m)}if(n.occlusionTexture!==void 0&&l!==Ct&&(d.push(t.assignTexture(u,"aoMap",n.occlusionTexture)),n.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=n.occlusionTexture.strength)),n.emissiveFactor!==void 0&&l!==Ct){const m=n.emissiveFactor;u.emissive=new Ge().setRGB(m[0],m[1],m[2],Ie)}return n.emissiveTexture!==void 0&&l!==Ct&&d.push(t.assignTexture(u,"emissiveMap",n.emissiveTexture,Ft)),Promise.all(d).then(function(){const m=new l(u);return n.name&&(m.name=n.name),Le(m,n),t.associations.set(m,{materials:e}),n.extensions&&Je(s,m,n),m})}createUniqueName(e){const t=Yo.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,r=this.extensions,s=this.primitiveCache;function n(u){return r[F.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,t).then(function(i){return ps(i,u,t)})}const l=[];for(let u=0,i=e.length;u<i;u++){const d=e[u],p=Za(d),m=s[p];if(m)l.push(m.promise);else{let y;d.extensions&&d.extensions[F.KHR_DRACO_MESH_COMPRESSION]?y=n(d):y=ps(new Ms,d,t),d.mode===ge.TRIANGLE_STRIP?y=y.then(b=>cs(b,Ts)):d.mode===ge.TRIANGLE_FAN&&(y=y.then(b=>cs(b,Zn))),s[p]={primitive:d,promise:y},l.push(y)}}return Promise.all(l)}loadMesh(e){const t=this,r=this.json,s=this.extensions,n=r.meshes[e],l=n.primitives,u=[];for(let i=0,d=l.length;i<d;i++){const p=l[i].material===void 0?Wa(this.cache):this.getDependency("material",l[i].material);u.push(p)}return u.push(t.loadGeometries(l)),Promise.all(u).then(async function(i){const d=i.slice(0,i.length-1),p=i[i.length-1],m=[];for(let b=0,I=p.length;b<I;b++){const N=p[b],B=l[b];let j;const Z=d[b];if(B.mode===ge.TRIANGLES||B.mode===ge.TRIANGLE_STRIP||B.mode===ge.TRIANGLE_FAN||B.mode===void 0){const D=n.isSkinnedMesh===!0,G=N.hasAttribute("skinIndex")&&N.hasAttribute("skinWeight");D&&G===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),j=D&&G?new Zo(N,Z):new Qo(N,Z),j.isSkinnedMesh===!0&&j.normalizeSkinWeights()}else if(B.mode===ge.LINES)j=new Jo(N,Z);else if(B.mode===ge.LINE_STRIP)j=new $o(N,Z);else if(B.mode===ge.LINE_LOOP)j=new ea(N,Z);else if(B.mode===ge.POINTS)j=new ta(N,Z);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+B.mode);Object.keys(j.geometry.morphAttributes).length>0&&Ya(j,n),j.name=t.createUniqueName(n.name||"mesh_"+e),Le(j,n),B.extensions&&Je(s,j,B),t.assignFinalMaterial(j),m.push(j)}for(let b=0,I=m.length;b<I;b++)t.associations.set(m[b],{meshes:e,primitives:b});if(m.length===1)return n.extensions&&Je(s,m[0],n),m[0];const y=new qn;n.extensions&&Je(s,y,n),t.associations.set(y,{meshes:e});for(let b=0,I=m.length;b<I;b++)y.add(m[b]);return y})}loadCamera(e){let t;const r=this.json.cameras[e],s=r[r.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return r.type==="perspective"?t=new Es(na.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):r.type==="orthographic"&&(t=new ra(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),r.name&&(t.name=this.createUniqueName(r.name)),Le(t,r),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],r=[];for(let s=0,n=t.joints.length;s<n;s++)r.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?r.push(this.getDependency("accessor",t.inverseBindMatrices)):r.push(null),Promise.all(r).then(function(s){const n=s.pop(),l=s,u=[],i=[];for(let d=0,p=l.length;d<p;d++){const m=l[d];if(m){u.push(m);const y=new rn;n!==null&&y.fromArray(n.array,d*16),i.push(y)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[d])}return new sa(u,i)})}loadAnimation(e){const t=this.json,r=this,s=t.animations[e],n=s.name?s.name:"animation_"+e,l=[],u=[],i=[],d=[],p=[];for(let m=0,y=s.channels.length;m<y;m++){const b=s.channels[m],I=s.samplers[b.sampler],N=b.target,B=N.node,j=s.parameters!==void 0?s.parameters[I.input]:I.input,Z=s.parameters!==void 0?s.parameters[I.output]:I.output;N.node!==void 0&&(l.push(this.getDependency("node",B)),u.push(this.getDependency("accessor",j)),i.push(this.getDependency("accessor",Z)),d.push(I),p.push(N))}return Promise.all([Promise.all(l),Promise.all(u),Promise.all(i),Promise.all(d),Promise.all(p)]).then(function(m){const y=m[0],b=m[1],I=m[2],N=m[3],B=m[4],j=[];for(let D=0,G=y.length;D<G;D++){const W=y[D],ee=b[D],q=I[D],X=N[D],ze=B[D];if(W===void 0)continue;W.updateMatrix&&W.updateMatrix();const He=r._createAnimationTracks(W,ee,q,X,ze);if(He)for(let je=0;je<He.length;je++)j.push(He[je])}const Z=new oa(n,void 0,j);return Le(Z,s),Z})}createNodeMesh(e){const t=this.json,r=this,s=t.nodes[e];return s.mesh===void 0?null:r.getDependency("mesh",s.mesh).then(function(n){const l=r._getNodeRef(r.meshCache,s.mesh,n);return s.weights!==void 0&&l.traverse(function(u){if(u.isMesh)for(let i=0,d=s.weights.length;i<d;i++)u.morphTargetInfluences[i]=s.weights[i]}),l})}loadNode(e){const t=this.json,r=this,s=t.nodes[e],n=r._loadNodeShallow(e),l=[],u=s.children||[];for(let d=0,p=u.length;d<p;d++)l.push(r.getDependency("node",u[d]));const i=s.skin===void 0?Promise.resolve(null):r.getDependency("skin",s.skin);return Promise.all([n,Promise.all(l),i]).then(function(d){const p=d[0],m=d[1],y=d[2];y!==null&&p.traverse(function(b){b.isSkinnedMesh&&b.bind(y,Ja)});for(let b=0,I=m.length;b<I;b++)p.add(m[b]);if(p.userData.pivot!==void 0&&m.length>0){const b=p.userData.pivot,I=m[0];p.pivot=new ie().fromArray(b),p.position.x-=b[0],p.position.y-=b[1],p.position.z-=b[2],I.position.set(0,0,0),delete p.userData.pivot}return p})}_loadNodeShallow(e){const t=this.json,r=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const n=t.nodes[e],l=n.name?s.createUniqueName(n.name):"",u=[],i=s._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(e)});return i&&u.push(i),n.camera!==void 0&&u.push(s.getDependency("camera",n.camera).then(function(d){return s._getNodeRef(s.cameraCache,n.camera,d)})),s._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(e)}).forEach(function(d){u.push(d)}),this.nodeCache[e]=Promise.all(u).then(function(d){let p;if(n.isBone===!0?p=new aa:d.length>1?p=new qn:d.length===1?p=d[0]:p=new Ss,p!==d[0])for(let m=0,y=d.length;m<y;m++)p.add(d[m]);if(n.name&&(p.userData.name=n.name,p.name=l),Le(p,n),n.extensions&&Je(r,p,n),n.matrix!==void 0){const m=new rn;m.fromArray(n.matrix),p.applyMatrix4(m)}else n.translation!==void 0&&p.position.fromArray(n.translation),n.rotation!==void 0&&p.quaternion.fromArray(n.rotation),n.scale!==void 0&&p.scale.fromArray(n.scale);if(!s.associations.has(p))s.associations.set(p,{});else if(n.mesh!==void 0&&s.meshCache.refs[n.mesh]>1){const m=s.associations.get(p);s.associations.set(p,{...m})}return s.associations.get(p).nodes=e,p}),this.nodeCache[e]}loadScene(e){const t=this.extensions,r=this.json.scenes[e],s=this,n=new qn;r.name&&(n.name=s.createUniqueName(r.name)),Le(n,r),r.extensions&&Je(t,n,r);const l=r.nodes||[],u=[];for(let i=0,d=l.length;i<d;i++)u.push(s.getDependency("node",l[i]));return Promise.all(u).then(function(i){for(let p=0,m=i.length;p<m;p++){const y=i[p];y.parent!==null?n.add(xa(y)):n.add(y)}const d=p=>{const m=new Map;for(const[y,b]of s.associations)(y instanceof jn||y instanceof rs)&&m.set(y,b);return p.traverse(y=>{const b=s.associations.get(y);b!=null&&m.set(y,b)}),m};return s.associations=d(n),n})}_createAnimationTracks(e,t,r,s,n){const l=[],u=e.name?e.name:e.uuid,i=[];function d(b){b.morphTargetInfluences&&i.push(b.name?b.name:b.uuid)}Fe[n.path]===Fe.weights?(d(e),e.isGroup&&e.children.forEach(d)):i.push(u);let p;switch(Fe[n.path]){case Fe.weights:p=os;break;case Fe.rotation:p=as;break;case Fe.translation:case Fe.scale:p=ss;break;default:r.itemSize===1?p=os:p=ss;break}const m=s.interpolation!==void 0?Va[s.interpolation]:Os,y=this._getArrayFromAccessor(r);for(let b=0,I=i.length;b<I;b++){const N=new p(i[b]+"."+Fe[n.path],t.array,y,m);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(N),l.push(N)}return l}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const r=er(t.constructor),s=new Float32Array(t.length);for(let n=0,l=t.length;n<l;n++)s[n]=t[n]*r;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(r){const s=this instanceof as?Ka:Cs;return new s(this.times,this.values,this.getValueSize()/3,r)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ei(g,e,t){const r=e.attributes,s=new ua;if(r.POSITION!==void 0){const u=t.json.accessors[r.POSITION],i=u.min,d=u.max;if(i!==void 0&&d!==void 0){if(s.set(new ie(i[0],i[1],i[2]),new ie(d[0],d[1],d[2])),u.normalized){const p=er(gt[u.componentType]);s.min.multiplyScalar(p),s.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const n=e.targets;if(n!==void 0){const u=new ie,i=new ie;for(let d=0,p=n.length;d<p;d++){const m=n[d];if(m.POSITION!==void 0){const y=t.json.accessors[m.POSITION],b=y.min,I=y.max;if(b!==void 0&&I!==void 0){if(i.setX(Math.max(Math.abs(b[0]),Math.abs(I[0]))),i.setY(Math.max(Math.abs(b[1]),Math.abs(I[1]))),i.setZ(Math.max(Math.abs(b[2]),Math.abs(I[2]))),y.normalized){const N=er(gt[y.componentType]);i.multiplyScalar(N)}u.max(i)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(u)}g.boundingBox=s;const l=new fa;s.getCenter(l.center),l.radius=s.min.distanceTo(s.max)/2,g.boundingSphere=l}function ps(g,e,t){const r=e.attributes,s=[];function n(l,u){return t.getDependency("accessor",l).then(function(i){g.setAttribute(u,i)})}for(const l in r){const u=$n[l]||l.toLowerCase();u in g.attributes||s.push(n(r[l],u))}if(e.indices!==void 0&&!g.index){const l=t.getDependency("accessor",e.indices).then(function(u){g.setIndex(u)});s.push(l)}return is.workingColorSpace!==Ie&&"COLOR_0"in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${is.workingColorSpace}" not supported.`),Le(g,e),ei(g,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Xa(g,e.targets,t):g})}const ti=`// Clouds going by on the wind that, for a while, from here, are a head; bolts through them, over the sea. As collage.wgsl,
// but nothing is stamped into a block: each cloud is looked up in its own VDB where it is now (an atlas of all ten),
// and only the light is worked out in a block, which goes with the wind, from a coarse copy made every frame.

struct Params {
  size: vec4f, // of the picture marched, radians a pixel, time
  eye: vec4f,
  right: vec4f,
  up: vec4f,
  fore: vec4f,
  box: vec4f, // half the cloud's box, and a voxel
  thick: vec4f, // extinction at density 1; how much of that turns light aside; a step; how deep the picked-out detail is
  fray: vec4f, // how much finer stuff eats the edges, its size, how far it has drifted; how much fine shade
  moon: vec4f, // the way to it
  moonTone: vec4f,
  skyTone: vec4f,
  wire: vec4f, // how wide a bolt is, how bright its branches, its halo's width, how bright its core
  more: vec4f, // the picture's size, full, radians a pixel; how bright the halo
  hot: vec4f, // how white the core is; the finest level there is
  sea: vec4f, // how high the water is, how rough, the time, how much of what is above it gives back
  seaMore: vec4f, // its own colour; 1 if it is there
  drift: vec4f, // how far the wind has taken the block the light is in; how many clouds there are
  flare: array<vec4f, 18>, // each bolt seen from further off: a line from a to b; its colour, how bright
  reach: vec4f, // how far that light goes before it is a half; how bright all of them are
  lamp: vec4f, // the lighthouse's lamp: where; which way its beam is turned
  house: vec4f, // how bright the lamp is, its beam in the air, how narrow that is (1 - cos); how much the bolts light the house
  place: vec4f, // where the house stands, and its size (it is in metres)
  houseMore: vec4f, // 1 if it is there; how much the beam lights the clouds; how much a strike lights the sky
  rain: vec4f, // how much; how high it falls from; how many times its streaks fall through in a loop; how slanted by the wind
  haze: vec4f, // how thick the air is; from how far off it shows
  far: array<vec4f, 4>, // strikes far off, below the horizon: which way across (radians), how high their glow goes, how bright
  farTone: vec4f,
  cut: vec4f, // how little light gets through for a ray to stop; how much longer the steps are in the water's picture
  opt: vec4f, // 1: only the clouds a ray is in are looked in at a step; 1: the rain's cover from its map; 1: the bolts' cover worked out once a piece
};
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var lin: sampler;
@group(0) @binding(2) var coarse: texture_3d<f32>; // all of them, coarsely, in the light's block
@group(0) @binding(3) var atlas: texture_3d<f32>; // the ten clouds, side by side
@group(0) @binding(6) var atlasMost: texture_3d<f32>; // the most in each 8 voxels of it, and round them
@group(0) @binding(11) var atlasMean: texture_3d<f32>; // the mean of each 4
struct Lump {
  m0: vec4f, // from the world straight to where in the atlas
  m1: vec4f,
  m2: vec4f,
  lo: vec4f, // its part of the atlas; how strong it is (with the most its picture means)
  hi: vec4f, // and how worn its base is
  x: vec4f, // its own axes, as the world's
  y: vec4f,
  z: vec4f,
  at: vec4f, // its middle, and how large
  half: vec4f, // half of it at size 1
};
@group(0) @binding(12) var<storage, read> lumps: array<Lump>;
@group(0) @binding(4) var still: texture_3d<f32>; // the moon's light, the sky's
@group(0) @binding(5) var glow: texture_3d<f32>; // the light of the bolts, and how much that is
@group(0) @binding(7) var grain: texture_3d<f32>;
@group(0) @binding(8) var rep: sampler;

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}
fn place(p: vec3f) -> vec3f { return p / P.box.xyz * 0.5 + 0.5; }
// (p of the world, in the block the light is in)
fn local(p: vec3f) -> vec3f { return p - P.drift.xyz; }
fn inBlock(p: vec3f) -> f32 { let e = P.box.xyz - abs(p); return smoothstep(0.0, 0.6, min(e.x, e.z)) * smoothstep(0.0, 0.25, e.y); } // (a wide blend to the light out of it, or a cloud going over the edge seems to change)
// coarsely, of a point in the light's block
fn density(p: vec3f) -> f32 {
  let v = textureSampleLevel(coarse, lin, place(p), 0.0).r;
  return v * v;
}

// which clouds a ray goes through, and from where to where
var<private> mask: vec2u; // (one bit a cloud: 64 of them)
// (mask: all it goes through from there on; act: those it is in, there; next: how far on that changes)
struct Hits { mask: vec2u, act: vec2u, near: f32, far: f32, next: f32 };
// (counting the work, when asked: what each pixel of the march did, added up over the picture)
@group(0) @binding(42) var<storage, read_write> counts: array<atomic<u32>, 16>;
var<private> cnt: array<u32, 16>;
var<private> cphase: u32; // (0: the march, 1: in the water, 2: the fine shade)
// (which may be met at all: for a ray from the eye, those that can be seen in its tile of the picture; else all)
var<private> pool: vec2u;
@group(0) @binding(41) var<storage, read> tiles: array<vec2u>;
fn everyLump() -> vec2u {
  let n = u32(P.drift.w);
  return vec2u(select((1u << min(n, 31u)) - 1u, 0xffffffffu, n >= 32u), select(0u, (1u << (n - 32u)) - 1u, n > 32u) | select(0u, 0xffffffffu, n >= 64u));
}
fn hits(o: vec3f, d: vec3f, past: f32) -> Hits {
  var out = Hits(vec2u(0u), vec2u(0u), 1e9, 0.0, 1e9);
  var m = pool;
  loop {
    var i = 0u;
    if (m.x != 0u) {
      i = firstTrailingBit(m.x);
      m.x &= m.x - 1u;
    } else if (m.y != 0u) {
      i = 32u + firstTrailingBit(m.y);
      m.y &= m.y - 1u;
    } else { break; }
    let L = lumps[i];
    cnt[13] += 1u;
    let r = L.half.xyz * L.at.w;
    let q = o - L.at.xyz;
    let a = vec3f(dot(q, L.x.xyz), dot(q, L.y.xyz), dot(q, L.z.xyz)) / r;
    let b = vec3f(dot(d, L.x.xyz), dot(d, L.y.xyz), dot(d, L.z.xyz)) / r;
    let inv = 1.0 / select(b, vec3f(1e-6), abs(b) < vec3f(1e-6));
    let lo = min((-1.0 - a) * inv, (1.0 - a) * inv);
    let hi = max((-1.0 - a) * inv, (1.0 - a) * inv);
    let enter = max(lo.x, max(lo.y, lo.z));
    let t0 = max(enter, past);
    let t1 = min(hi.x, min(hi.y, hi.z));
    if (t1 > t0) {
      let bit = select(vec2u(0u, 1u << (i & 31u)), vec2u(1u << i, 0u), i < 32u);
      out.mask |= bit;
      out.near = min(out.near, t0);
      out.far = max(out.far, t1);
      if (enter <= past) {
        out.act |= bit;
        out.next = min(out.next, t1);
      } else {
        out.next = min(out.next, enter);
      }
    }
  }
  return out;
}
// where in the atlas a point is, of a cloud
fn inAtlas(L: Lump, p: vec3f) -> vec3f {
  let q = vec4f(p, 1.0);
  return vec3f(dot(L.m0, q), dot(L.m1, q), dot(L.m2, q));
}
fn inside(L: Lump, a: vec3f) -> bool { return all(a >= L.lo.xyz) && all(a <= L.hi.xyz); }
// the most of the clouds the ray goes through, here: (how dense, whether any may be near, whether p is in any box)
var<private> which: u32; // (the densest there, last asked)
// how far it is, at the least, from where last asked to any cloud that is there (worked out once, at load: atlasFar)
@group(0) @binding(43) var atlasFar: texture_3d<f32>; // (in twos of voxels each way: how many twos away the nearest cloud is)
const SOURCE = 0.02; // (a voxel of the clouds at size 1)
var<private> gap: f32;
fn sampleAt(p: vec3f, ragged: bool) -> vec3f {
  var out = vec3f(0.0);
  gap = 1e3;
  var m = mask;
  loop {
    var i = 0u;
    if (m.x != 0u) {
      i = firstTrailingBit(m.x);
      m.x &= m.x - 1u;
    } else if (m.y != 0u) {
      i = 32u + firstTrailingBit(m.y);
      m.y &= m.y - 1u;
    } else { break; }
    let L = lumps[i];
    let a = inAtlas(L, p);
    if (!inside(L, a)) {
      // (not in its box yet, or no longer: it is at least this far)
      let o = max(max(L.lo.xyz - a, a - L.hi.xyz), vec3f(0.0)) * vec3f(textureDimensions(atlas));
      gap = min(gap, max(o.x, max(o.y, o.z)) * SOURCE * L.at.w);
      continue;
    }
    out.z = 1.0;
    // (how far the nearest of it is: two cells or more, and nothing here can be seen)
    let far = textureLoad(atlasFar, vec3i(a * vec3f(textureDimensions(atlasFar))), 0).r * 255.0;
    cnt[15] += 1u;
    if (far >= 2.0 && P.cut.w >= 0.0) { // (jump -1: as if there were none, to compare)
      gap = min(gap, (far - 1.0) * 2.0 * SOURCE * L.at.w);
      continue;
    }
    gap = 0.0;
    let most = textureSampleLevel(atlasMost, lin, a, 0.0).r * L.lo.w;
    cnt[6u + cphase * 2u] += 1u;
    if (most < 0.004 || most <= out.x) { continue; } // (none there, or none that can be denser than what is found)
    out.y = max(out.y, most);
    let v = textureSampleLevel(atlas, lin, a, 0.0).r;
    cnt[7u + cphase * 2u] += 1u;
    var d = v * v * L.lo.w;
    let u = (a - L.lo.xyz) / (L.hi.xyz - L.lo.xyz);
    if (ragged && L.hi.w > 0.0 && u.y < L.hi.w * 1.5) {
      // (its flat base worn ragged, by billows coming up from below)
      let n = textureSampleLevel(grain, rep, u * L.half.xyz * 2.0 * L.at.w * 1.3 + L.half.w * 0.37, 0.0);
      d *= smoothstep(0.0, 0.25, u.y - L.hi.w * (1.4 * n.x + 0.6 * n.y - 0.75));
    }
    if (ragged && d >= 0.002) {
      // (its edges eaten into, by noise that is its own: it goes and turns with it, not with the block the light is in)
      let q = p - L.at.xyz;
      d = frayed(d, vec3f(dot(q, L.x.xyz), dot(q, L.y.xyz), dot(q, L.z.xyz)) + L.half.w * 1.7);
    }
    if (d > out.x) {
      out.x = d;
      which = i;
    }
  }
  return out;
}
fn sharp(p: vec3f) -> f32 { return sampleAt(p, true).x; }
// with its edges eaten into by finer stuff than the voxels hold (it goes with the wind)
fn fine(p: vec3f) -> f32 { return sharp(p); } // (sampleAt frays each cloud in its own way)
fn frayed(d: f32, w: vec3f) -> f32 {
  if (d < 0.002) { return 0.0; }
  // (both scales of it from one look: the coarse in x, the fine in y)
  let g = textureSampleLevel(grain, rep, w * P.fray.y + vec3f(P.fray.z * 0.5, -P.fray.z, P.fray.z * 0.5), 0.0);
  let n = g.x;
  let m = g.y;
  let eat = P.fray.x * (0.65 * n + 0.35 * m) * exp(-d * 9.0);
  return max(d - eat * 0.16, 0.0) * 1.15;
}
fn span(o: vec3f, d: vec3f) -> vec2f {
  let inv = 1.0 / select(d, vec3f(1e-6), abs(d) < vec3f(1e-6));
  let a = (-P.box.xyz - o) * inv;
  let b = (P.box.xyz - o) * inv;
  let lo = min(a, b);
  let hi = max(a, b);
  return vec2f(max(max(lo.x, max(lo.y, lo.z)), 0.0), min(hi.x, min(hi.y, hi.z)));
}
fn sky(d: vec3f) -> vec3f {
  let up = d.y + 0.12 * (1.0 - P.seaMore.w); // (over the water the haze sits on its horizon)
  var c = P.skyTone.rgb * (0.16 + 0.5 * exp(-abs(up) * 5.0));
  // strikes far off over the horizon: a glow low in the sky that way, flickering
  if (P.farTone.w > 0.0) {
    let across = atan2(d.x, -d.z);
    for (var k = 0u; k < 4u; k++) {
      let f = P.far[k];
      if (f.w <= 0.0) { continue; }
      var a = across - f.x;
      a = a - 6.2831853 * round(a / 6.2831853);
      let low = exp(-max(up, 0.0) / f.y) * smoothstep(-0.02, 0.0, up);
      c += P.farTone.rgb * f.w * exp(-a * a / 0.02) * low * (0.5 + 0.5 * exp(-a * a / 0.002));
    }
  }
  // a strike lights the air round it, the sky most where it is, and all of it a little
  if (P.reach.y > 0.0 && P.houseMore.z > 0.0) {
    for (var k = 0u; k < 6u; k++) {
      let f = P.flare[k * 3u + 2u];
      if (f.w <= 0.0) { continue; }
      let mid = (P.flare[k * 3u].xyz + P.flare[k * 3u + 1u].xyz) * 0.5 + P.drift.xyz;
      let toward = max(dot(d, normalize(mid - P.eye.xyz)), 0.0);
      c += f.rgb * f.w * P.houseMore.z * (0.0006 + 0.12 * pow(toward, 400.0) + 0.025 * pow(toward, 60.0)) * (0.5 + exp(-abs(up) * 3.0));
    }
  }
  return c;
}

// ---- the water ----

// its slope (dh/dx, dh/dz) where it is; waves smaller than a pixel there are left out, or the far water would glitter
fn waves(p: vec2f, foot: f32) -> vec2f {
  var g = vec2f(0.0);
  for (var i = 0; i < 10; i++) {
    let f = f32(i);
    let a = 0.55 * sin(f * 2.39 + 0.4); // (mostly coming at you: the glitter runs down the picture)
    let dir = vec2f(sin(a), cos(a));
    let len = 1.6 * pow(0.72, f);
    let k = 6.2831853 / len;
    let w = max(1.0, round(sqrt(k) * 1.3 * 40.0 / 6.2831853)) * 6.2831853 / 40.0; // (a whole number of times round in the loop of 40 s)
    let fade = smoothstep(3.0, 10.0, len / max(foot, 1e-4)); // (well before a pixel: else each one sees a different glint)
    g += dir * cos(dot(dir, p) * k - w * P.sea.z + f * 1.7) * 0.075 * P.sea.y * fade;
  }
  return g;
}
fn fresnel(d: vec3f, n: vec3f) -> f32 { return 0.02 + 0.98 * pow(1.0 - max(dot(-d, n), 0.0), 5.0); }
// where the eye's ray meets the water, how large a pixel is there, and how the water turns it
struct Wet { at: vec3f, n: vec3f, r: vec3f, f: f32 };
fn wet(o: vec3f, d: vec3f, perPixel: f32) -> Wet {
  var out: Wet;
  let t = (P.sea.x - o.y) / d.y;
  out.at = o + d * t;
  let g = waves(out.at.xz, t * perPixel / max(-d.y, 0.04));
  out.n = normalize(vec3f(-g.x, 1.0, -g.y));
  out.r = reflect(d, out.n);
  out.r.y = abs(out.r.y);
  out.f = fresnel(d, out.n);
  return out;
}

// ---- the clouds, seen ----

// (cheap, for what the water gives back: longer steps, no fine shade)
// ---- the lighthouse ----
const LAMP = vec3f(1.0, 0.8, 0.52);
// (the depth the house and the bolts are drawn with; with three.js: as it draws the house, with its near 0.1 and far 100)
fn depthOf(z: f32) -> f32 {
  if (P.opt.w > 0.5) { return clamp(100.0 / 99.9 * (1.0 - 0.1 / max(z, 0.1)), 0.0, 1.0); }
  return clamp(z / 200.0, 0.0, 1.0);
}
// (two beams, back to back, turning; how much of them goes this way from the lamp)
fn beamAt(u: vec3f) -> f32 {
  let b = normalize(vec3f(cos(P.lamp.w), 0.03, sin(P.lamp.w)));
  let b2 = vec3f(-b.x, b.y, -b.z);
  return exp((max(dot(u, b), dot(u, b2)) - 1.0) / P.house.z);
}
fn beamOnCloud(p: vec3f) -> vec3f {
  if (P.houseMore.x == 0.0) { return vec3f(0.0); }
  let v = p - P.lamp.xyz;
  let r2 = dot(v, v);
  return LAMP * P.houseMore.y * beamAt(v * inverseSqrt(r2)) / (1.0 + r2);
}
// rain: falling streaks under cloud, in sheets, slanted by the wind (w: in the light's block). It starts where the
// cloud above it ends, so it has no top of its own; and thins out to the sides
@group(0) @binding(45) var rainMap: texture_2d<f32>;
fn rainAt(w: vec3f) -> f32 {
  if (w.y > P.rain.y) { return 0.0; }
  let src = vec3f(w.x - (P.rain.y - w.y) * P.rain.w, w.y, w.z); // (back up the way it fell)
  let edge = min(P.box.x - abs(src.x), P.box.z - abs(src.z));
  if (edge <= 0.0) { return 0.0; }
  var under = 0.0;
  if (P.opt.y > 0.5) {
    // (from the map of where there is cloud above, worked out once a frame or so)
    let at = src.xz / (2.0 * P.box.xz) + 0.5;
    under = textureSampleLevel(rainMap, lin, vec2f(at.x, at.y), 0.0).r;
  } else {
    var above = 0.0;
    for (var k = 1; k <= 4; k++) {
      let up = 0.08 + 0.4 * f32(k * k) * 0.25;
      above = max(above, density(vec3f(src.x - up * P.rain.w, w.y + up, src.z)));
    }
    under = smoothstep(0.003, 0.06, above);
  }
  let cover = under * smoothstep(0.0, 0.9, edge) * smoothstep(0.0, 0.5, P.rain.y - w.y);
  if (cover <= 0.0) { return 0.0; }
  let fall = P.rain.z * P.sea.z / 40.0; // (a whole number of times through in a loop)
  let streak = textureSampleLevel(grain, rep, vec3f(src.x * 1.6, w.y * 0.09 + fall, src.z * 1.6), 0.0).y; // (a few pixels wide, long)
  let sheet = textureSampleLevel(grain, rep, vec3f(src.x * 0.55 + 0.3, fall * 0.25, src.z * 0.55), 0.0).x;
  let sea = smoothstep(0.0, 0.03, w.y - P.sea.x);
  return cover * sea * (0.08 + 0.92 * smoothstep(0.5, 0.85, streak)) * smoothstep(0.42, 0.72, sheet); // (in shafts, with air between them)
}
// the bolts' light on clouds out of the light's block: each as a line, falling off with distance
struct Flare { light: vec3f, to: vec3f };
fn flareAt(w: vec3f) -> Flare {
  var f = Flare(vec3f(0.0), vec3f(0.0));
  let r2 = P.reach.x * P.reach.x;
  for (var k = 0u; k < 6u; k++) {
    let c = P.flare[k * 3u + 2u];
    if (c.w <= 0.0) { continue; }
    let a = P.flare[k * 3u].xyz;
    let ab = P.flare[k * 3u + 1u].xyz - a;
    let dv = a + ab * clamp(dot(w - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0) - w;
    let d2 = dot(dv, dv);
    let e = c.w * r2 / (d2 + r2);
    f.light += c.rgb * e;
    f.to += dv * inverseSqrt(max(d2, 1e-6)) * e;
  }
  return f;
}
var<private> firstT: f32; // (how far the ray went before it first met cloud)
fn cloud(o: vec3f, d: vec3f, jump: f32, cheap: bool) -> vec4f {
  firstT = 1e9;
  let h = hits(o, d, 0.0);
  let ahead = h.mask; // (all it goes through: for looking off the ray, in the fine shade)
  let keep = pool;
  pool = ahead; // (and when which it is in is worked out again, only those are tried)
  var col = vec3f(0.0);
  var left = 1.0;
  if (any(h.mask != vec2u(0u))) {
    let step = P.thick.z * select(1.0, P.cut.y, cheap);
    var t = h.near + step * jump;
    // (at each step, only those it is in there are looked in; which those are is worked out again where that changes)
    var next = -1.0;
    for (var i = 0; i < 700 && t < h.far; i++) {
      if (t >= next) {
        let now = hits(o, d, t);
        cnt[3] += 1u;
        if (all(now.mask == vec2u(0u))) { break; }
        mask = select(now.mask, now.act, P.opt.x > 0.5);
        next = select(now.far, now.next, P.opt.x > 0.5);
        if (all(now.act == vec2u(0u))) {
          // (between them: on to the next it comes into)
          t = now.near + step * jump;
          continue;
        }
      }
      let p = o + d * t;
      cnt[select(1u, 4u, cheap)] += 1u;
      let m = sampleAt(p, !cheap);
      if (m.z == 0.0) {
        t += step;
        continue;
      }
      if (m.y < 0.004) {
        // (nothing here: on by as far as it is to the nearest cloud, or a little way at least, but not past where the
        // clouds it is in change)
        let leap = max(P.box.w * 6.0, gap * max(P.cut.w, 0.0));
        t += min(leap, max(next - t, step));
        continue;
      }
      // (the clouds further back, not hers nor its, are soft and far: a longer step through them)
      let dt = step * select(1.0, lumps[which].x.w, m.x > 0.0); // (each cloud's own: longer through the far ones, and the dragon's if asked)
      let v = select(m.x, m.x * 1.1, cheap);
      if (v > 0.001) {
        cnt[select(2u, 5u, cheap)] += 1u;
        if (lumps[which].half.w >= 100.0) { cnt[14] += 1u; }
        firstT = min(firstT, t);
        let ext = v * P.thick.x;
        let w = local(p);
        let q = place(w);
        let there = inBlock(w) * P.reach.w; // (and not at all as the block goes over to the other shape: see \`handing\`)
        let g = textureSampleLevel(glow, lin, q, 0.0) * there;
        var lit = 1.0;
        var l = textureSampleLevel(still, lin, q, 0.0);
        if (there < 0.999 && cheap) {
          l = mix(vec4f(0.3, 0.5, 0.0, 0.0), l, there);
        } else if (there < 0.999) {
          // (outside the light's block: the moon's shade and the sky's, from a few steps their way through the clouds)
          // (in its own coarse copy only: far off, the shade of others on it is not missed)
          let L = lumps[which];
          var toMoon = 0.0;
          var toSky = 0.0;
          var at = 0.0;
          for (var k = 0; k < 3; k++) {
            let ds = 0.06 * pow(2.4, f32(k));
            at += ds;
            let am = inAtlas(L, p + P.moon.xyz * at);
            if (inside(L, am)) { let v = textureSampleLevel(atlasMean, lin, am, 0.0).r; toMoon += v * v * L.lo.w * ds; }
            if (k < 2) {
              let au = inAtlas(L, p + vec3f(0.0, at, 0.0));
              if (inside(L, au)) { let v = textureSampleLevel(atlasMean, lin, au, 0.0).r; toSky += v * v * L.lo.w * ds; }
            }
          }
          let tm = toMoon * P.thick.x;
          let ts = toSky * P.thick.x;
          let far = vec4f(0.55 * exp(-tm) + 0.3 * exp(-tm * 0.35) + 0.15 * exp(-tm * 0.1), 0.25 + 0.75 * exp(-ts * 0.3), 0.0, 0.0);
          l = mix(far, l, there);
        }
        if (P.fray.w > 0.0 && g.a > 0.01 && !cheap) {
          cnt[12] += 1u;
          cphase = 2u;
          // the fine shade: the way the light comes from, and what stands that way close by
          var to = vec3f(0.0, 1.0, 0.0);
          if (P.haze.w > 0.0) {
            // (toward where the bolts are, as lines: the same way all over a cloud, so its detail stays put)
            let f = flareAt(w).to;
            to = f / max(length(f), 1e-5);
          } else {
            let e = 1.0 / vec3f(textureDimensions(glow));
            let up = vec3f(
              textureSampleLevel(glow, lin, q + vec3f(e.x, 0.0, 0.0), 0.0).a,
              textureSampleLevel(glow, lin, q + vec3f(0.0, e.y, 0.0), 0.0).a,
              textureSampleLevel(glow, lin, q + vec3f(0.0, 0.0, e.z), 0.0).a) - g.a;
            to = up / max(length(up), 1e-5);
          }
          let s = P.thick.w;
          // (close by, in the cloud it is in only; further, in all of them, coarsely)
          let L = lumps[which];
          // (one look that way, in all the clouds there: in only the densest, it flips as they slide over each other)
          let these = mask;
          mask = ahead;
          let close = fine(p + to * s * 0.7) * 1.25;
          mask = these;
          let dark = (close + density(w + to * s * 2.2) * 1.2) * s * P.thick.x;
          lit = mix(1.0, 0.13 + 1.9 * exp(-dark * 0.5), P.fray.w);
          cphase = select(0u, 1u, cheap);
        }
        var source = g.rgb * lit + P.moonTone.rgb * l.x + P.skyTone.rgb * l.y + beamOnCloud(p);
        if (P.reach.y > 0.0 && there < 0.999) {
          // (out of the light's block: lit by the bolts all the same, through a few steps of its own cloud their way)
          let F = flareAt(w);
          var through = 0.6;
          if (!cheap && dot(F.to, F.to) > 1e-8) {
            let to = normalize(F.to);
            let L = lumps[which];
            var deep = 0.0;
            var at = 0.0;
            for (var k = 0; k < 3; k++) {
              let ds = 0.06 * pow(2.4, f32(k));
              at += ds;
              let a = inAtlas(L, p + to * at);
              if (inside(L, a)) { let v = textureSampleLevel(atlasMean, lin, a, 0.0).r; deep += v * v * L.lo.w * ds; }
            }
            let tb = deep * P.thick.x;
            through = 0.6 * exp(-tb) + 0.4 * exp(-tb * 0.2);
          }
          source += F.light * through * (1.0 - there);
        }
        let through = exp(-ext * dt);
        col += left * (1.0 - through) * source;
        left *= through;
        if (left < P.cut.x) { left = 0.0; break; }
      }
      t += dt;
    }
  }
  pool = keep;
  return vec4f(col, left);
}
@fragment
fn march(@builtin(position) at: vec4f) -> @location(0) vec4f {
  if (P.houseMore.w == 1.0) { return vec4f(0.0, 0.0, 0.0, 1.0); } // (to time the pass without its work)
  let uv = (at.xy / P.size.xy * 2.0 - 1.0) * vec2f(1.0, -1.0);
  let o = P.eye.xyz;
  let d = normalize(P.fore.xyz + P.right.xyz * uv.x + P.up.xyz * uv.y);
  let jump = fract(52.9829189 * fract(dot(floor(at.xy), vec2f(0.06711056, 0.00583715))));
  let tx = (u32(P.size.x) + 15u) / 16u;
  pool = tiles[(u32(at.y) / 16u) * tx + u32(at.x) / 16u];
  var c = cloud(o, d, jump, false);
  pool = everyLump();
  if (P.seaMore.w > 0.0 && d.y < 0.0 && c.a > 0.004) {
    // the water: what is above it, by its waves, and its own dark (the bolts in it are added at full size, in over)
    let w = wet(o, d, P.size.z);
    var back = vec4f(0.0, 0.0, 0.0, 1.0);
    cphase = 1u;
    if (P.sea.w > 0.0) { back = cloud(w.at, w.r, jump, true); }
    cphase = 0u;
    c = vec4f(c.rgb + c.a * (w.f * P.sea.w * (back.rgb + back.a * sky(w.r)) + P.seaMore.rgb), c.a);
  }
  let hitT = firstT;
  var seaT = 1e9;
  if (P.seaMore.w > 0.0 && d.y < 0.0) { seaT = (P.sea.x - o.y) / d.y; }
  // the air between: what is far off goes toward the colour of the sky (before the rain, which is near: the water
  // behind it may be far, and the rain in front of it would go with it, dark under the horizon and lit above)
  if (P.haze.x > 0.0) {
    let far = min(hitT, seaT);
    if (far < 1e8) {
      let seen = exp(-max(far - P.haze.y, 0.0) * P.haze.x);
      let covers = select(1.0 - c.a, 1.0, seaT < hitT);
      c = vec4f(seen * c.rgb + (1.0 - seen) * covers * sky(d), select(c.a, c.a * seen, seaT < hitT));
    }
  }
  // rain, under the clouds whose time it is, in front of what is behind it
  if (P.rain.x > 0.0) {
    let lo = vec3f(P.drift.x - P.box.x, P.sea.x, -P.box.z);
    let hi = vec3f(P.drift.x + P.box.x, P.rain.y, P.box.z);
    let inv = 1.0 / select(d, vec3f(1e-6), abs(d) < vec3f(1e-6));
    let a = (lo - o) * inv;
    let b = (hi - o) * inv;
    let t0 = max(max(min(a.x, b.x), max(min(a.y, b.y), min(a.z, b.z))), 0.0);
    let t1 = min(min(max(a.x, b.x), min(max(a.y, b.y), max(a.z, b.z))), min(hitT, seaT));
    if (t1 > t0) {
      let N = 24;
      let dt = (t1 - t0) / f32(N);
      var flash = vec3f(0.0);
      for (var k = 0u; k < 6u; k++) { let f = P.flare[k * 3u + 2u]; flash += f.rgb * max(f.w, 0.0); }
      var light = vec3f(0.0);
      var through = 1.0;
      for (var i = 0; i < N; i++) {
        let p = o + d * (t0 + (f32(i) + jump) * dt);
        let r = rainAt(local(p));
        if (r <= 0.0) { continue; }
        // (dark but for a strike: lit by each bolt close by, and a little by all of them, as the air is)
        let lit = flareAt(local(p)).light * 0.6 + flash * 0.015 + P.moonTone.rgb * 0.06 + P.skyTone.rgb * 0.12 + beamOnCloud(p) * 0.6;
        let k = 1.0 - exp(-r * P.rain.x * dt * 5.0);
        light += through * k * lit;
        through *= 1.0 - k;
      }
      c = vec4f(light + through * c.rgb, c.a * through);
    }
  }
  // (the lighthouse's beam in the air: here, at the size the clouds are marched at, as it is soft)
  if (P.houseMore.x > 0.0) {
    var far = 40.0;
    if (d.y < 0.0) { far = min(far, (P.sea.x - o.y) / d.y); }
    c = vec4f(c.rgb + beamFor(o, d, far, jump), c.a);
  }
  // (the sky behind, here and not when it is brought up to the screen's size: a pixel at the horizon made from marched
  // ones on both sides of it would else be left without the water's colour, or the sky's: a dark line)
  if (d.y >= 0.0 || P.seaMore.w == 0.0) { c = vec4f(c.rgb + c.a * sky(d), c.a); }
  if (P.cut.z > 0.5) {
    cnt[0] = 1u;
    for (var k = 0u; k < 16u; k++) { if (cnt[k] > 0u) { atomicAdd(&counts[k], cnt[k]); } }
  }
  return c;
}

// ---- the bolts ----

struct Piece { a: vec4f, b: vec4f };
@group(0) @binding(9) var<storage, read> pieces: array<Piece>;
struct Wire { glow: vec4f, tone: vec4f }; // how far up it has come, how bright; its colour
@group(0) @binding(10) var<uniform> W: array<Wire, 6>;
struct Ribbon {
  @builtin(position) at: vec4f,
  @location(0) side: vec2f, // across, and the core's share of the width
  @location(1) bright: vec2f, // core, halo
  @location(2) @interpolate(flat) tone: vec3f,
};
@vertex
fn ribbon(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Ribbon { return ribbonOf(v, i, false); }
// as seen in still water: drawn as though it hung upside down under it, and looked at through the water by over
@vertex
fn ribbonSea(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Ribbon { return ribbonOf(v, i, true); }
// how much of a bolt gets through the cloud before it, from a place on it (in the water: on its way down to the water
// and up to the eye, as straight as from the eye's own image under the water)
fn coverOf(p: vec3f, sea: bool) -> f32 {
  let eye = select(P.eye.xyz, vec3f(P.eye.x, 2.0 * P.sea.x - P.eye.y, P.eye.z), sea);
  let d = normalize(eye - p);
  var deep = 0.0;
  let n = 64;
  pool = everyLump();
  let h = hits(p, d, 0.0);
  mask = h.mask;
  let far = min(h.far, length(eye - p));
  if (all(h.mask == vec2u(0u)) || far <= 0.0) { return 1.0; }
  for (var s = 0; s < n; s++) {
    let x = (f32(s) + 0.5) / f32(n);
    deep += fine(p + d * far * x * x) * 2.0 * x;
  }
  return exp(-deep * far / f32(n) * P.thick.x);
}
// (worked out once for each end of each piece of the bolts that are lit, not at each of its six corners, twice over)
struct Ranges { r: array<vec4u, 6> }; // each bolt's first piece, how many, 1 if it is lit
@group(0) @binding(46) var<uniform> RG: Ranges;
@group(0) @binding(47) var<storage, read_write> coverOut: array<vec4f>; // from a, from b; and in the water
@group(0) @binding(48) var<storage, read> covered: array<vec4f>;
@compute @workgroup_size(64)
fn cover(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= arrayLength(&coverOut)) { return; }
  var k = 6u;
  for (var j = 0u; j < 6u; j++) {
    let r = RG.r[j];
    if (r.z > 0u && i >= r.x && i < r.x + r.y) { k = j; }
  }
  if (k == 6u) { return; }
  let shift = vec3f(W[k].glow.z, 0.0, 0.0);
  let a = pieces[i].a.xyz + shift;
  let b = pieces[i].b.xyz + shift;
  var out = vec4f(coverOf(a, false), coverOf(b, false), 1.0, 1.0);
  if (P.seaMore.w > 0.0) {
    out.z = coverOf(a, true);
    out.w = coverOf(b, true);
  }
  coverOut[i] = out;
}
fn ribbonOf(v: u32, i: u32, sea: bool) -> Ribbon {
  var out: Ribbon;
  let c = v % 10u;
  let k = v / 10u; // (which of them: told by the first vertex drawn)
  let w = W[k];
  var A = pieces[i].a;
  var Z = pieces[i].b;
  // (where the wind had taken the clouds when it struck: it stays there)
  A = vec4f(A.xyz + vec3f(w.glow.z, 0.0, 0.0), A.w);
  Z = vec4f(Z.xyz + vec3f(w.glow.z, 0.0, 0.0), Z.w);
  let real = mat2x3f(A.xyz, Z.xyz);
  if (sea) {
    A.y = 2.0 * P.sea.x - A.y;
    Z.y = 2.0 * P.sea.x - Z.y;
  }
  let lum = abs(A.w);
  let main = A.w > 0.0;
  var fire = w.glow.y * smoothstep(w.glow.x - 0.04, w.glow.x + 0.02, Z.w) * select(P.wire.y * lum, 1.0, main);
  out.at = vec4f(2.0, 2.0, 2.0, 1.0);
  if (fire < 0.0015) { return out; }
  let end = (c == 1u || c == 2u || c == 4u);
  let side = select(-1.0, 1.0, c == 2u || c == 4u || c == 5u);
  let source = A.xyz - P.eye.xyz;
  let to = Z.xyz - P.eye.xyz;
  let view = vec3f(dot(P.right.xyz, P.right.xyz), dot(P.up.xyz, P.up.xyz), 0.0);
  let pa = vec3f(dot(source, P.right.xyz) / view.x, dot(source, P.up.xyz) / view.y, dot(source, P.fore.xyz));
  let pb = vec3f(dot(to, P.right.xyz) / view.x, dot(to, P.up.xyz) / view.y, dot(to, P.fore.xyz));
  if (pa.z < 0.05 || pb.z < 0.05) { return out; }
  let half = P.more.xy * 0.5;
  let a = pa.xy / pa.z * half;
  let b = pb.xy / pb.z * half;
  let along = normalize(b - a + vec2f(1e-4, 0.0));
  let r = P.wire.x * select(0.25 + 0.6 * sqrt(lum), 1.0, main);
  let z = mix(pa.z, pb.z, f32(end));
  let px = P.more.z;
  let wane = pow(min(fire, 1.0), 0.7); // (its middle goes out before its light does)
  let core = sqrt(r * r / (z * z * px * px) + 0.3); // in pixels
  let wide = core * 2.2 + P.wire.z * r / (z * px) * 3.0 + 1.0;
  let pt = mix(a, b, f32(end)) + (vec2f(-along.y, along.x) * side + along * select(-0.25, 0.25, end)) * wide;
  // how much of it gets through the cloud before it
  let p = mix(real[0], real[1], f32(end));
  let eye = select(P.eye.xyz, vec3f(P.eye.x, 2.0 * P.sea.x - P.eye.y, P.eye.z), sea);
  fire *= smoothstep(0.05, 0.4, length(eye - p)); // (not in one's face)
  var through = 1.0;
  if (P.opt.z > 0.5) {
    let cv = covered[i];
    through = select(select(cv.x, cv.y, end), select(cv.z, cv.w, end), sea);
  } else {
    through = coverOf(p, sea);
  }
  out.at = vec4f(pt / half, depthOf(z), 1.0);
  out.side = vec2f(side * wide, core);
  out.bright = vec2f(fire * wane * through * min(1.0, r / (z * px) / core), fire * through * sqrt(lum));
  out.tone = w.tone.rgb;
  return out;
}
@fragment
fn spark(in: Ribbon) -> @location(0) vec4f {
  let x = in.side.x / in.side.y;
  let skin = exp(-abs(in.side.x) / (in.side.y * P.wire.z)) * 0.06;
  return vec4f(mix(in.tone, vec3f(1.0), P.hot.x) * P.wire.w * in.bright.x * exp(-x * x) + in.tone * P.more.w * in.bright.y * skin, 1.0);
}

// ---- the atlas's coarse copies, once; the coarse block, every frame ----

@group(0) @binding(13) var atlasIn: texture_3d<f32>;
@group(0) @binding(14) var coarseOut: texture_storage_3d<rgba8unorm, write>;
struct Shrink { by: vec4u }; // how many to a texel; how far round it to look, in texels
@group(0) @binding(15) var<uniform> SH: Shrink;
@compute @workgroup_size(4, 4, 4)
fn mostOf(@builtin(global_invocation_id) id: vec3u) {
  let n = vec3i(textureDimensions(atlasIn));
  let k = i32(SH.by.x);
  let r = i32(SH.by.y) * k;
  let c = vec3i(id) * k;
  if (any(c >= n)) { return; }
  var most = 0.0;
  for (var z = -r; z < k + r; z += 2) { for (var y = -r; y < k + r; y += 2) { for (var x = -r; x < k + r; x += 2) {
    most = max(most, textureLoad(atlasIn, clamp(c + vec3i(x, y, z), vec3i(0), n - 1), 0).r);
  } } }
  textureStore(coarseOut, id, vec4f(min(1.0, most * 1.3), 0.0, 0.0, 1.0));
}
@compute @workgroup_size(4, 4, 4)
fn meanOf(@builtin(global_invocation_id) id: vec3u) {
  let n = vec3i(textureDimensions(atlasIn));
  let k = i32(SH.by.x);
  let c = vec3i(id) * k;
  if (any(c >= n)) { return; }
  var sum = 0.0;
  for (var z = 0; z < k; z++) { for (var y = 0; y < k; y++) { for (var x = 0; x < k; x++) {
    let v = textureLoad(atlasIn, min(c + vec3i(x, y, z), n - 1), 0).r;
    sum += v * v;
  } } }
  textureStore(coarseOut, id, vec4f(sqrt(sum / f32(k * k * k)), 0.0, 0.0, 1.0));
}
@compute @workgroup_size(4, 4, 4)
fn makeCoarse(@builtin(global_invocation_id) gid: vec3u) {
  let n = textureDimensions(coarseOut);
  let id = gid + vec3u(0u, 0u, SH.by.z); // (half of it a frame, from SH.by.z up)
  if (any(id >= n)) { return; }
  let p = ((vec3f(id) + 0.5) / vec3f(n) * 2.0 - 1.0) * P.box.xyz + P.drift.xyz;
  var most = 0.0;
  let count = u32(P.drift.w);
  for (var i = 0u; i < count; i++) {
    let L = lumps[i];
    let a = inAtlas(L, p);
    if (!inside(L, a)) { continue; }
    let v = textureSampleLevel(atlasMean, lin, a, 0.0).r;
    most = max(most, v * v * L.lo.w);
  }
  textureStore(coarseOut, id, vec4f(sqrt(clamp(most, 0.0, 1.0)), 0.0, 0.0, 1.0));
}

// ---- finer stuff: billows and, finer, again (repeats) ----

@group(0) @binding(17) var grainOut: texture_storage_3d<rgba8unorm, write>;
fn scramble(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
fn unit01(v: u32) -> f32 { return f32(v >> 8u) / 16777216.0; }
fn worley(p: vec3f, cells: i32) -> f32 {
  let i = vec3i(floor(p));
  var best = 9.0;
  for (var z = -1; z < 2; z++) { for (var y = -1; y < 2; y++) { for (var x = -1; x < 2; x++) {
    let c = i + vec3i(x, y, z);
    let w = ((c % cells) + cells) % cells;
    let h = scramble(u32(w.x) + 137u * u32(w.y) + 7919u * u32(w.z) + u32(cells) * 31337u);
    let h2 = scramble(h);
    let q = vec3f(c) + vec3f(unit01(h), unit01(h2), unit01(scramble(h2))) - p;
    best = min(best, dot(q, q));
  } } }
  return clamp(sqrt(best), 0.0, 1.0);
}
@compute @workgroup_size(4, 4, 4)
fn makeGrain(@builtin(global_invocation_id) id: vec3u) {
  let u = (vec3f(id) + 0.5) / 96.0;
  let a = 0.6 * worley(u * 6.0, 6) + 0.4 * worley(u * 12.0, 12);
  let b = 0.6 * worley(u * 18.0, 18) + 0.4 * worley(u * 30.0, 30);
  textureStore(grainOut, id, vec4f(a, b, 0.0, 1.0));
}

// ---- the light in the clouds, worked out once ----

struct Bake { first: u32, many: u32, turn: u32, pad: u32, worth: f32, mean: f32, pad1: f32, pad2: f32, size: vec4u };
@group(0) @binding(18) var<uniform> K: Bake;
@group(0) @binding(19) var<storage, read_write> tallied: array<atomic<u32>>;
@group(0) @binding(20) var<storage, read> done: array<u32>;
@group(0) @binding(21) var made: texture_storage_3d<rgba16float, write>;
@group(0) @binding(34) var before: texture_3d<f32>;

var<private> seed: u32;
fn rnd() -> f32 {
  seed = scramble(seed);
  return unit01(seed);
}
fn anyway() -> vec3f {
  let z = rnd() * 2.0 - 1.0;
  let a = rnd() * 6.2831853;
  let r = sqrt(max(1.0 - z * z, 0.0));
  return vec3f(r * cos(a), z, r * sin(a));
}
@compute @workgroup_size(64)
fn photons(@builtin(global_invocation_id) id: vec3u) {
  let index = id.x + K.turn * 8192u; // (a few thousand a frame, every frame: none heavier than another)
  // (the same photons each time it is worked out again: only what changes in the clouds changes the light, and no
  // new noise is put in each time; one bolt's not the same as another's)
  seed = scramble(index ^ 0x5bd1e995u ^ (K.first * 0x9e3779b9u));
  let k = min(u32(unit01(scramble(index * 3679390609u)) * f32(K.many)), K.many - 1u) + K.first;
  let A = pieces[k].a;
  let Z = pieces[k].b;
  var p = mix(A.xyz, Z.xyz, rnd()) + vec3f(bitcast<f32>(K.size.w), 0.0, 0.0); // (where it is: it stays where it struck)
  let channel = min(u32(Z.w * 4.0), 3u);
  let worth = length(Z.xyz - A.xyz) / K.mean * 64.0;
  var d = anyway();
  var want = -log(max(rnd(), 1e-6));
  if (any(abs(p) > P.box.xyz)) { // (from outside: it starts where it comes in)
    let s = span(p, d);
    if (s.y <= s.x) { return; }
    p += d * s.x;
  }
  let size = vec3f(K.size.xyz);
  let step = K.pad1;
  for (var i = 0; i < 520; i++) {
    p += d * step;
    if (any(abs(p) >= P.box.xyz)) { return; }
    let c = min(vec3u(place(p) * size), K.size.xyz - 1u);
    atomicAdd(&tallied[((c.z * K.size.y + c.y) * K.size.x + c.x) * 4u + channel], u32(worth));
    let ext = density(p) * P.thick.x * P.thick.y;
    want -= ext * step;
    if (want < 0.0) {
      d = anyway();
      want = -log(max(rnd(), 1e-6));
    }
  }
}
// (and mixed into what was worked out before, so the light changes with the cloud and its grain does not flicker)
@compute @workgroup_size(4, 4, 4)
fn settle(@builtin(global_invocation_id) id: vec3u) {
  let n = vec3i(K.size.xyz);
  let p = vec3i(id);
  if (any(p >= n)) { return; }
  var sum = vec4f(0.0);
  var area = 0.0;
  for (var r = 0; r <= 2; r++) {
    for (var z = -r; z <= r; z++) { for (var y = -r; y <= r; y++) { for (var x = -r; x <= r; x++) {
      if (max(abs(x), max(abs(y), abs(z))) != r) { continue; }
      let q = p + vec3i(x, y, z);
      if (any(q < vec3i(0)) || any(q >= n)) { continue; }
      let i = u32((q.z * n.y + q.y) * n.x + q.x) * 4u;
      let w = exp(-f32(x * x + y * y + z * z) * 0.5);
      sum += w * vec4f(f32(done[i]), f32(done[i + 1u]), f32(done[i + 2u]), f32(done[i + 3u]));
      area += w;
    } } }
    if (r > 0 && dot(sum, vec4f(1.0)) > 64.0 * 900.0) { break; }
  }
  textureStore(made, p, mix(textureLoad(before, p, 0), sum / area * K.worth, K.pad2));
}
@compute @workgroup_size(4, 4, 4)
fn moonlight(@builtin(global_invocation_id) id: vec3u) {
  let n = vec3i(K.size.xyz);
  let c = vec3i(id) + vec3i(0, 0, i32(K.pad)); // (a few slices of it a frame, from K.pad up)
  if (any(c >= n)) { return; }
  let p = ((vec3f(c) + 0.5) / vec3f(n) * 2.0 - 1.0) * P.box.xyz;
  var out = vec4f(0.0, 0.0, 0.0, 1.0);
  for (var k = 0; k < 7; k++) {
    var d = P.moon.xyz;
    if (k > 0) {
      let a = f32(k) * 2.399963;
      let y = 1.0 - (f32(k) - 0.5) / 6.0 * 1.15;
      d = vec3f(cos(a) * sqrt(max(1.0 - y * y, 0.0)), y, sin(a) * sqrt(max(1.0 - y * y, 0.0)));
    }
    let far = span(p, d).y;
    var deep = 0.0;
    for (var i = 0; i < 40; i++) {
      let x = (f32(i) + 0.5) / 40.0;
      deep += density(p + d * far * x * x) * 2.0 * x;
    }
    deep *= far / 40.0 * P.thick.x;
    // what is turned aside is not lost: some of it comes all the same
    let t = 0.55 * exp(-deep) + 0.3 * exp(-deep * 0.35) + 0.15 * exp(-deep * 0.1);
    if (k == 0) { out.x = t; } else { out.y += t / 6.0; }
  }
  textureStore(made, c, out);
}

// ---- the light of all the bolts, a frame's ----

struct Gather { shine: array<vec4f, 6>, tone: array<vec4f, 6>, near: vec4f, shift: array<vec4f, 6> }; // how bright each quarter of each is; its colour; how white the light is close by; how far behind the clouds it is (of the block)
@group(0) @binding(25) var<uniform> G: Gather;
@group(0) @binding(26) var glow0: texture_3d<f32>;
@group(0) @binding(27) var glow1: texture_3d<f32>;
@group(0) @binding(28) var glow2: texture_3d<f32>;
@group(0) @binding(29) var glow3: texture_3d<f32>;
@group(0) @binding(30) var glow4: texture_3d<f32>;
@group(0) @binding(31) var glow5: texture_3d<f32>;
fn glowAt(k: u32, c: vec3u) -> vec4f {
  switch k {
    case 0u: { return textureLoad(glow0, c, 0); }
    case 1u: { return textureLoad(glow1, c, 0); }
    case 2u: { return textureLoad(glow2, c, 0); }
    case 3u: { return textureLoad(glow3, c, 0); }
    case 4u: { return textureLoad(glow4, c, 0); }
    default: { return textureLoad(glow5, c, 0); }
  }
}
@compute @workgroup_size(4, 4, 4)
fn gather(@builtin(global_invocation_id) id: vec3u) {
  var out = vec4f(0.0);
  for (var k = 0u; k < 6u; k++) {
    if (G.tone[k].w == 0.0) { continue; }
    // (its light was worked out where it is in the clouds; it struck a while ago, so it is that far behind them now)
    // (to the nearest voxel: the light is soft enough not to show it)
    let n = vec3i(textureDimensions(made));
    let c = vec3i(id) - vec3i(round(G.shift[k].xyz * vec3f(n)));
    if (any(c < vec3i(0)) || any(c >= n)) { continue; }
    let lit = dot(glowAt(k, vec3u(c)), G.shine[k]);
    out += lit * vec4f(mix(G.tone[k].rgb, vec3f(1.0), G.near.x * lit / (lit + G.near.y)), 1.0);
  }
  textureStore(made, id, out);
}

// ---- the clouds over the sky, at full size ----

@group(0) @binding(22) var marched: texture_2d<f32>;
@group(0) @binding(38) var mirrored: texture_2d<f32>; // the bolts, upside down under the water
// (the clouds marched at a smaller size, brought up sharply: Catmull-Rom, in nine taps of the linear filter)
fn sharpUp(uv: vec2f) -> vec4f {
  let size = vec2f(textureDimensions(marched));
  let sp = uv * size;
  let tc = floor(sp - 0.5) + 0.5;
  let f = sp - tc;
  let w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  let w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  let w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  let w3 = f * f * (-0.5 + 0.5 * f);
  let w12 = w1 + w2;
  let t0 = (tc - 1.0) / size;
  let t3 = (tc + 2.0) / size;
  let t12 = (tc + w2 / w12) / size;
  var c = textureSampleLevel(marched, lin, vec2f(t0.x, t0.y), 0.0) * w0.x * w0.y;
  c += textureSampleLevel(marched, lin, vec2f(t12.x, t0.y), 0.0) * w12.x * w0.y;
  c += textureSampleLevel(marched, lin, vec2f(t3.x, t0.y), 0.0) * w3.x * w0.y;
  c += textureSampleLevel(marched, lin, vec2f(t0.x, t12.y), 0.0) * w0.x * w12.y;
  c += textureSampleLevel(marched, lin, vec2f(t12.x, t12.y), 0.0) * w12.x * w12.y;
  c += textureSampleLevel(marched, lin, vec2f(t3.x, t12.y), 0.0) * w3.x * w12.y;
  c += textureSampleLevel(marched, lin, vec2f(t0.x, t3.y), 0.0) * w0.x * w3.y;
  c += textureSampleLevel(marched, lin, vec2f(t12.x, t3.y), 0.0) * w12.x * w3.y;
  c += textureSampleLevel(marched, lin, vec2f(t3.x, t3.y), 0.0) * w3.x * w3.y;
  return vec4f(max(c.rgb, vec3f(0.0)), clamp(c.a, 0.0, 1.0));
}
@fragment
fn over(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = at.xy / P.more.xy;
  let h = 0.5 / vec2f(textureDimensions(marched));
  var c = vec4f(0.0);
  if (P.haze.z > 0.0) {
    c = sharpUp(uv);
  } else {
    for (var i = 0; i < 4; i++) { c += 0.25 * textureSampleLevel(marched, lin, uv + h * vec2f(f32(i & 1) * 2.0 - 1.0, f32(i >> 1) * 2.0 - 1.0), 0.0); }
  }
  let q = (uv * 2.0 - 1.0) * vec2f(1.0, -1.0);
  let d = normalize(P.fore.xyz + P.right.xyz * q.x + P.up.xyz * q.y);
  if (P.seaMore.w > 0.0 && d.y < 0.0) {
    // the bolts in the water: where in the picture of them, upside down, this way off the water looks
    let w = wet(P.eye.xyz, d, P.more.z);
    let m = vec3f(w.r.x, -w.r.y, w.r.z); // (the same way, in the picture drawn from above)
    let z = dot(m, P.fore.xyz);
    if (z > 0.01) {
      let s = vec2f(dot(m, P.right.xyz) / dot(P.right.xyz, P.right.xyz), dot(m, P.up.xyz) / dot(P.up.xyz, P.up.xyz)) / z;
      let at2 = (s * vec2f(1.0, -1.0)) * 0.5 + 0.5;
      // (a little blurred, most of all down the picture, as the streaks go)
      let h2 = 1.0 / vec2f(textureDimensions(mirrored));
      var b = vec3f(0.0);
      for (var i = -2; i <= 2; i++) {
        let w2 = 1.0 - abs(f32(i)) * 0.3;
        b += w2 * (textureSampleLevel(mirrored, lin, at2 + h2 * vec2f(0.5 * f32(i & 1) - 0.25, 1.5 * f32(i)), 0.0).rgb);
      }
      b /= 3.8;
      return vec4f(c.rgb + c.a * w.f * P.sea.w * b, 1.0);
    }
    return vec4f(c.rgb, 1.0);
  }
  return vec4f(c.rgb, 1.0); // (the sky is in it already)
}

// ---- the lighthouse on its rock: lit by each bolt from where that is, by the moon a little, by its own lamp close by ----
struct HouseOut { @builtin(position) at: vec4f, @location(0) p: vec3f, @location(1) n: vec3f, @location(2) c: vec4f };
fn project(p: vec3f) -> vec4f {
  let v = p - P.eye.xyz;
  let z = dot(v, P.fore.xyz);
  let s = vec2f(dot(v, P.right.xyz) / dot(P.right.xyz, P.right.xyz), dot(v, P.up.xyz) / dot(P.up.xyz, P.up.xyz));
  return vec4f(s, depthOf(z) * z, z);
}
fn placed(pos: vec3f, nor: vec3f, col: vec4f) -> HouseOut {
  var o: HouseOut;
  o.p = P.place.xyz + pos * P.place.w;
  o.n = nor;
  o.c = col;
  o.at = project(o.p);
  return o;
}
@vertex
fn house(@location(0) pos: vec3f, @location(1) nor: vec3f, @location(2) col: vec4f) -> HouseOut { return placed(pos, nor, col); }
@vertex
fn houseSea(@location(0) pos: vec3f, @location(1) nor: vec3f, @location(2) col: vec4f) -> HouseOut {
  var o = placed(pos, nor, col);
  o.at = project(vec3f(o.p.x, 2.0 * P.sea.x - o.p.y, o.p.z)); // (its image under the water, from the eye)
  return o;
}
@fragment
fn houseLit(in: HouseOut) -> @location(0) vec4f {
  if (in.p.y < P.sea.x) { discard; }
  var n = normalize(in.n);
  let toEye = normalize(P.eye.xyz - in.p);
  if (dot(n, toEye) < -0.2) { n = -n; }
  var light = vec3f(0.0);
  // each bolt, as the line it is from further off: from its side only, and a little all round (the sky is lit)
  let w = in.p - P.drift.xyz;
  let r2 = P.reach.x * P.reach.x;
  for (var k = 0u; k < 6u; k++) {
    let c = P.flare[k * 3u + 2u];
    if (c.w <= 0.0) { continue; }
    let a = P.flare[k * 3u].xyz;
    let ab = P.flare[k * 3u + 1u].xyz - a;
    let dv = a + ab * clamp(dot(w - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0) - w;
    let d2 = dot(dv, dv);
    let e = c.w * P.house.w * r2 / (d2 + r2);
    // (from its side; and the sky it lights, from above, a little)
    light += c.rgb * e * (max(dot(n, dv * inverseSqrt(d2)), 0.0) + 0.07 * (0.6 + 0.4 * n.y));
  }
  // the moon and the sky: hardly anything
  light += P.moonTone.rgb * max(dot(n, P.moon.xyz), 0.0) * 0.25 + P.skyTone.rgb * (0.6 + 0.4 * n.y) * 0.12;
  // its own lamp, on the gallery and the roof
  let lv = P.lamp.xyz - in.p;
  let ld2 = dot(lv, lv) / (P.place.w * P.place.w); // (in metres)
  light += LAMP * P.house.x * 0.6 / (1.0 + ld2) * (max(dot(n, lv * inverseSqrt(dot(lv, lv))), 0.0) * 0.8 + 0.2);
  var col = in.c.rgb * light;
  // wet rock, and the paint, shine back each bolt; at the water, foam
  let wet = select(select(0.0, 0.12, in.c.a > 0.97), select(0.5, 1.0, in.c.a < 0.875), in.c.a > 0.8 && in.c.a < 0.95);
  if (wet > 0.0) {
    for (var k = 0u; k < 6u; k++) {
      let c = P.flare[k * 3u + 2u];
      if (c.w <= 0.0) { continue; }
      let a = P.flare[k * 3u].xyz;
      let ab = P.flare[k * 3u + 1u].xyz - a;
      let dv = a + ab * clamp(dot(w - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0) - w;
      let d2 = dot(dv, dv);
      let h = normalize(dv * inverseSqrt(d2) + toEye);
      col += c.rgb * c.w * P.house.w * r2 / (d2 + r2) * wet * pow(max(dot(n, h), 0.0), select(24.0, 60.0, in.c.a < 0.95)) * 1.5;
    }
  }
  if (in.c.a > 0.8 && in.c.a < 0.95) {
    let above = (in.p.y - P.sea.x) / P.place.w; // (metres)
    let turn = 6.2831853 * P.sea.z / 40.0;
    let q = in.p.xz / P.place.w * 1.3 + vec2f(cos(turn), sin(turn)) * 2.0;
    let froth = smoothstep(0.35, 0.75, 0.5 + 0.5 * sin(q.x * 2.1 + sin(q.y * 1.7 + turn * 3.0) * 2.0) * sin(q.y * 2.6 - turn * 2.0));
    let foam = smoothstep(0.9, 0.0, above) * (0.4 + 0.6 * froth);
    col = mix(col, vec3f(0.75) * light, foam);
  }
  if (in.c.a < 0.4) {
    col += in.c.rgb * 0.5; // (a lit window)
  } else if (in.c.a < 0.75) {
    // the lantern: and brighter as a beam comes round to the eye
    col += LAMP * P.house.x * (0.5 + 30.0 * beamAt(normalize(P.eye.xyz - P.lamp.xyz)));
  }
  return vec4f(col, 1.0);
}

// the beam in the air: light scattered toward the eye along a ray, sampled by angle about the lamp (equiangular)
fn hg(c: f32, g: f32) -> f32 { return (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * c, 1.5)); }
fn beamFor(o: vec3f, d: vec3f, far: f32, jitter: f32) -> vec3f {
  let L = P.lamp.xyz;
  let tc = dot(L - o, d);
  let D = max(length(o + d * tc - L), 1e-4);
  let a0 = atan2(-tc, D);
  let a1 = atan2(far - tc, D);
  var sum = 0.0;
  let N = 24;
  for (var i = 0; i < N; i++) {
    let a = mix(a0, a1, (f32(i) + jitter) / f32(N));
    let u = normalize(o + d * (tc + D * tan(a)) - L);
    sum += beamAt(u) * hg(dot(u, -d), 0.55);
  }
  return LAMP * P.house.y * sum * (a1 - a0) / (f32(N) * D);
}

// where there is cloud above the rain's top, for it to fall from: across the light's block, looking up the way it falls
@group(0) @binding(44) var rainOut: texture_storage_2d<rgba8unorm, write>;
@compute @workgroup_size(8, 8)
fn rainCover(@builtin(global_invocation_id) id: vec3u) {
  let n = textureDimensions(rainOut);
  if (any(id.xy >= n)) { return; }
  let src = ((vec2f(id.xy) + 0.5) / vec2f(n) * 2.0 - 1.0) * P.box.xz;
  var above = 0.0;
  for (var k = 0; k < 10; k++) {
    let up = -0.45 + f32(k) * 0.13; // (from a little below its top to a little above, as close as the rain looked before)
    above = max(above, density(vec3f(src.x - up * P.rain.w, P.rain.y + up, src.y)));
  }
  textureStore(rainOut, id.xy, vec4f(smoothstep(0.003, 0.06, above), 0.0, 0.0, 1.0));
}

`,ni={'{"pieces":12,"seed":3,"smallest":0.2,"largest":0.5,"eyes":0.85,"loose":1,"deep":0.2,"soft":40,"half":[1.7408,1.4144,1.5232],"steps":60000,"far":7.5,"tilt":0.4363323129985824,"shape":"suzanne","eyeY":-1.2}':[{cloud:0,turn:6,mirror:!0,size:.3711,x:-.5335,y:.1086,z:.1909,jitter:.994,roll:-.1401},{cloud:7,turn:11,mirror:!1,size:.3503,x:.7524,y:.192,z:-.1816,jitter:-.8755,roll:.397},{cloud:7,turn:11,mirror:!0,size:.4006,x:.0672,y:.6677,z:-.0013,jitter:.6018,roll:-.1218},{cloud:0,turn:0,mirror:!1,size:.2444,x:-.8886,y:.2153,z:-.0492,jitter:.6466,roll:-.3408},{cloud:7,turn:9,mirror:!0,size:.3327,x:-.0248,y:-.5316,z:.1631,jitter:-.636,roll:.4363},{cloud:7,turn:3,mirror:!0,size:.2233,x:-.0078,y:.322,z:.021,jitter:-.045,roll:-.4363},{cloud:1,turn:7,mirror:!0,size:.2963,x:.3377,y:.0155,z:-.1751,jitter:-.9333,roll:.2555},{cloud:2,turn:0,mirror:!0,size:.3277,x:.1638,y:-.1802,z:.2174,jitter:.9279,roll:.1813},{cloud:9,turn:3,mirror:!1,size:.3394,x:-.5961,y:.6025,z:-.1653,jitter:-.2815,roll:.4363},{cloud:6,turn:2,mirror:!1,size:.2481,x:.0598,y:-.751,z:.2666,jitter:-.3753,roll:.1015},{cloud:4,turn:3,mirror:!0,size:.3859,x:.1442,y:.7285,z:-.1363,jitter:-.1098,roll:.1103},{cloud:5,turn:11,mirror:!0,size:.2417,x:.482,y:.5355,z:.0389,jitter:-.0659,roll:-.4363}],'{"pieces":23,"seed":1,"smallest":0.12,"largest":0.5,"eyes":0.85,"loose":1,"deep":0.2,"soft":40,"half":[2.3,1.62,1.5232],"steps":90000,"far":7.5,"tilt":0.5235987755982988,"shape":"dragon","eyeY":-1.2}':[{cloud:1,turn:2,mirror:!0,size:.3999,x:1.0535,y:-1.1083,z:.0492,jitter:.6892,roll:-.0554},{cloud:2,turn:3,mirror:!1,size:.3387,x:-.5387,y:.8405,z:-.0885,jitter:.5674,roll:-.0607},{cloud:4,turn:4,mirror:!0,size:.4809,x:.8042,y:.3064,z:-.0685,jitter:.9782,roll:-.1669},{cloud:2,turn:4,mirror:!0,size:.4839,x:-.2164,y:-.3983,z:-.3823,jitter:-.8537,roll:.4729},{cloud:7,turn:2,mirror:!0,size:.2497,x:-1.6096,y:.4367,z:.0187,jitter:-.6491,roll:.005},{cloud:0,turn:7,mirror:!1,size:.4226,x:-.7706,y:-1.0435,z:-.2042,jitter:-.8813,roll:-.0303},{cloud:0,turn:0,mirror:!1,size:.355,x:1.0519,y:-.854,z:-.0179,jitter:.9344,roll:.2572},{cloud:4,turn:4,mirror:!0,size:.4438,x:-.759,y:-1.0757,z:.1245,jitter:.815,roll:-.039},{cloud:1,turn:2,mirror:!0,size:.1932,x:1.6604,y:.1299,z:.069,jitter:.6309,roll:.108},{cloud:2,turn:6,mirror:!0,size:.4231,x:-.9524,y:.4709,z:-.1696,jitter:-.2572,roll:-.1292},{cloud:5,turn:9,mirror:!1,size:.4418,x:-.934,y:-.093,z:-.0124,jitter:.5308,roll:.5236},{cloud:4,turn:9,mirror:!0,size:.3509,x:-1.1105,y:-.3922,z:-.1863,jitter:-.746,roll:.1598},{cloud:7,turn:5,mirror:!0,size:.3093,x:1.4205,y:.2402,z:-.0678,jitter:-.3159,roll:.4084},{cloud:7,turn:11,mirror:!0,size:.4066,x:.9932,y:-.428,z:-.0652,jitter:.1155,roll:.5236},{cloud:1,turn:0,mirror:!1,size:.2122,x:-.5827,y:1.2021,z:-.1605,jitter:-.1987,roll:.2857},{cloud:7,turn:0,mirror:!1,size:.4979,x:.2929,y:.232,z:-.2136,jitter:.2948,roll:.5236},{cloud:4,turn:9,mirror:!0,size:.4039,x:-.3752,y:-.6908,z:-.3045,jitter:-.7545,roll:-.0578},{cloud:3,turn:0,mirror:!1,size:.387,x:-1.0211,y:.7611,z:.0329,jitter:.6652,roll:-.3219},{cloud:4,turn:1,mirror:!1,size:.3563,x:.3031,y:.4076,z:-.2013,jitter:.0025,roll:.519},{cloud:5,turn:4,mirror:!1,size:.3206,x:-1.3004,y:.8504,z:.1144,jitter:.4569,roll:.0346},{cloud:1,turn:7,mirror:!1,size:.2463,x:1.5061,y:-.4096,z:-.137,jitter:-.9859,roll:-.5236},{cloud:2,turn:1,mirror:!1,size:.4153,x:.9191,y:-.2328,z:-.1181,jitter:.2586,roll:.1151},{cloud:4,turn:2,mirror:!0,size:.3452,x:-1.2141,y:-.7468,z:-.0955,jitter:-.0813,roll:.4428}],'{"pieces":18,"seed":1,"smallest":0.18,"largest":0.5,"eyes":0.85,"loose":1,"deep":0.2,"soft":40,"half":[2.3,1.62,1.5232],"steps":90000,"far":7.5,"tilt":0.5235987755982988,"shape":"dragon","eyeY":-1.2}':[{cloud:4,turn:1,mirror:!1,size:.3815,x:1.031,y:-1.1391,z:-.1238,jitter:-.222,roll:-.0079},{cloud:4,turn:7,mirror:!0,size:.383,x:1.1198,y:-.174,z:-.1993,jitter:-.0106,roll:.5236},{cloud:9,turn:7,mirror:!1,size:.4943,x:-.6154,y:-1.0704,z:-.1327,jitter:-.3443,roll:-.0118},{cloud:2,turn:7,mirror:!0,size:.3928,x:-.2354,y:-.3942,z:-.3368,jitter:-.8537,roll:.5236},{cloud:1,turn:3,mirror:!0,size:.3946,x:-.8153,y:1.0768,z:-.3625,jitter:-.6491,roll:-.0216},{cloud:5,turn:5,mirror:!1,size:.3269,x:1.3162,y:-.3004,z:-.1203,jitter:-.0708,roll:-.5236},{cloud:0,turn:11,mirror:!1,size:.3769,x:1.0263,y:-.8419,z:-.0288,jitter:.9344,roll:.1586},{cloud:4,turn:2,mirror:!0,size:.5,x:.3994,y:.2977,z:-.1874,jitter:.3861,roll:.5236},{cloud:3,turn:4,mirror:!0,size:.3067,x:.4835,y:.6428,z:-.3759,jitter:-.9048,roll:.2372},{cloud:7,turn:4,mirror:!1,size:.438,x:-.5141,y:.1639,z:-.2581,jitter:-.2572,roll:-.0306},{cloud:9,turn:11,mirror:!1,size:.3549,x:.9394,y:-.511,z:.0015,jitter:.1354,roll:.5236},{cloud:5,turn:1,mirror:!0,size:.3396,x:-.4501,y:-.8633,z:.0672,jitter:.7182,roll:.5034},{cloud:3,turn:6,mirror:!1,size:.4868,x:-.7998,y:-.393,z:-.1827,jitter:-.1184,roll:-.5022},{cloud:9,turn:5,mirror:!1,size:.404,x:-.9544,y:.8173,z:-.1664,jitter:-.1987,roll:-.2449},{cloud:1,turn:11,mirror:!0,size:.4727,x:.8425,y:.3421,z:-.1921,jitter:.2948,roll:-.0098},{cloud:1,turn:8,mirror:!0,size:.4259,x:-.977,y:-.7409,z:.0339,jitter:.5423,roll:-.0537},{cloud:8,turn:0,mirror:!0,size:.4109,x:-1.0196,y:.6231,z:-.2247,jitter:.2016,roll:.0303},{cloud:6,turn:2,mirror:!1,size:.2885,x:-.4546,y:.7939,z:-.0825,jitter:.4569,roll:-.5236}]},ri=`// The traced picture put together: the floor's mirror picture blurred as rough stone would, then glow, and the
// whole brought into the range a screen has.

struct Shown {
  size: vec4f, // of the screen, then exposure and grain
  more: vec4f, // frame, vignette, how much glow, how far it spreads
  eye: vec4f, // radians a pixel, how much the floor blurs, colour, how high the eye is
  grade: vec4f, // 1: AgX (0: the old curve); how punchy; how much the dark goes blue and the light warm; contrast
  lens: vec4f, // a red fringe to the glow (halation); a streak across the brightest; colour fringes to the edges; how bright for a streak
};
@group(0) @binding(0) var<uniform> S: Shown;
@group(0) @binding(1) var pic: texture_2d<f32>;
@group(0) @binding(2) var soft: sampler;
@group(0) @binding(3) var mirrored: texture_2d<f32>;
@group(0) @binding(4) var aux: texture_2d<f32>;

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

// half the size, (colour and cover together, so what is not floor does not darken what is)
@fragment
fn halve(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(pic));
  return textureSampleLevel(pic, soft, at.xy * 2.0 * texel, 0.0);
}

@fragment
fn join(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let p = vec2i(at.xy);
  var col = textureLoad(pic, p, 0).rgb;
  var a = textureLoad(aux, p, 0);
  // how far off what it mirrors is, taken over a little patch, or neighbours blur by different amounts and show it
  // (the mirror picture is one pixel in four)
  if (a.y > 0.0) {
    var far = vec2f(0.0);
    for (var k = 0; k < 25; k++) {
      let q = (p + (vec2i(k % 5, k / 5) - 2) * vec2i(6, 8)) & vec2i(-2);
      let b = textureLoad(aux, clamp(q, vec2i(0), vec2i(textureDimensions(aux)) - 2), 0);
      if (b.y > 0.0 && b.x > 0.0) { far += vec2f(b.x, 1.0); }
    }
    a.x = far.x / max(far.y, 1.0);
  }
  if (a.y > 0.0) {
    let size = vec2f(textureDimensions(pic));
    let tall = 2.0 * a.z * S.eye.y * a.x / (a.x + a.w) / S.eye.x;
    let grazing = clamp(S.eye.w / a.w, 0.05, 1.0); // how steeply the floor is seen: the eye's height over the distance
    let wide = tall * grazing;
    let n = 24;
    let gap = tall * 4.0 / f32(n);
    let level = max(log2(max(wide, gap)), 1.0);
    var sum = vec4f(0.0);
    for (var i = 0; i < n; i++) {
      let x = (f32(i) + 0.5) / f32(n) * 2.0 - 1.0;
      // (long in the tail, as polished stone is)
      let w = 1.0 / pow(1.0 + 9.0 * x * x, 1.6);
      let uv = (at.xy + vec2f(0.0, x * tall * 2.0)) / size;
      if (uv.y > 1.0 || uv.y < 0.0) { continue; }
      sum += w * textureSampleLevel(mirrored, soft, uv, level);
    }
    col += sum.rgb / max(sum.a, 1e-4) * a.y;
  }
  return vec4f(col, 1.0);
}

fn tame(c: vec3f) -> vec3f {
  let b = bitcast<vec3u>(c) & vec3u(0x7f800000u);
  return select(max(c, vec3f(0.0)), vec3f(0.0), b == vec3u(0x7f800000u));
}
@fragment
fn down(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(pic));
  let uv = at.xy * 2.0 * texel;
  var sum = tame(textureSampleLevel(pic, soft, uv, 0.0).rgb) * 4.0;
  sum += tame(textureSampleLevel(pic, soft, uv + vec2f(-1.0, -1.0) * texel, 0.0).rgb);
  sum += tame(textureSampleLevel(pic, soft, uv + vec2f(1.0, -1.0) * texel, 0.0).rgb);
  sum += tame(textureSampleLevel(pic, soft, uv + vec2f(-1.0, 1.0) * texel, 0.0).rgb);
  sum += tame(textureSampleLevel(pic, soft, uv + vec2f(1.0, 1.0) * texel, 0.0).rgb);
  return vec4f(sum / 8.0, 1.0);
}
@fragment
fn up(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(pic));
  let uv = at.xy * 0.5 * texel;
  var sum = vec3f(0.0);
  for (var k = 0; k < 4; k++) {
    let o = vec2f(f32(k & 1), f32(k >> 1)) * 2.0 - 1.0;
    sum += textureSampleLevel(pic, soft, uv + o * texel, 0.0).rgb * 2.0;
    sum += textureSampleLevel(pic, soft, uv + vec2f(o.x * f32(k >> 1), o.y * f32(1 - (k >> 1))) * 2.0 * texel, 0.0).rgb;
  }
  return vec4f(sum / 12.0 * S.more.w, 1.0);
}

// a shoulder that lets a hue go to white as it gets bright
// AgX (Sobotka; the polynomial fit of it by Wrensch): bright colours go to white as film does, not to a harsher hue
fn agxCurve(x: vec3f) -> vec3f {
  let x2 = x * x;
  let x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
fn agx(c: vec3f) -> vec3f {
  let into = mat3x3f(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  let out = mat3x3f(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  let lo = -12.47393;
  let hi = 4.026069;
  var v = clamp(log2(max(into * c, vec3f(1e-10))), vec3f(lo), vec3f(hi));
  v = agxCurve((v - lo) / (hi - lo));
  // (its "punchy" look, by how much)
  let punchy = pow(max(v, vec3f(0.0)), vec3f(1.35));
  let grey = dot(punchy, vec3f(0.2126, 0.7152, 0.0722));
  v = mix(v, mix(vec3f(grey), punchy, 1.4), S.grade.y);
  return max(out * v, vec3f(0.0)); // (as shown: no gamma after)
}
fn curve(x: vec3f) -> vec3f {
  let a = x * (x * 2.51 + 0.03);
  let b = x * (x * 2.43 + 0.59) + 0.14;
  return clamp(a / b, vec3f(0.0), vec3f(1.0));
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = at.xy / S.size.xy;
  var col = tame(textureSampleLevel(pic, soft, uv, 0.0).rgb);
  if (S.lens.z > 0.0) {
    // (red and blue a little apart toward the edges, as a lens does)
    let off = (uv - 0.5) * S.lens.z * 0.006;
    col = vec3f(tame(textureSampleLevel(pic, soft, uv + off, 0.0).rgb).r, col.g, tame(textureSampleLevel(pic, soft, uv - off, 0.0).rgb).b);
  }
  var glow = textureSampleLevel(mirrored, soft, uv, 0.0).rgb;
  // halation: what glows spreads red in the film
  glow *= mix(vec3f(1.0), vec3f(1.3, 0.78, 0.55), S.lens.x);
  col = mix(col, glow, S.more.z);
  if (S.lens.y > 0.0) {
    // a streak across the brightest lights, as an anamorphic lens draws them
    // (from a much softer copy of the glow, close taps, and only what is brighter than streakFrom)
    var streak = vec3f(0.0);
    for (var i = -10; i <= 10; i++) {
      let a = textureSampleLevel(aux, soft, uv + vec2f(f32(i) * 0.009, 0.0), 0.0).rgb;
      let l = max(a.r, max(a.g, a.b));
      streak += exp(-abs(f32(i)) * 0.22) * a * max(l - S.lens.w, 0.0) / max(l, 1e-4);
    }
    col += streak * S.lens.y * 0.05;
  }
  col *= S.size.z;
  let away = uv - 0.5;
  col *= 1.0 - S.more.y * dot(away, away) * 1.6;
  // bright amber runs to yellow, then white
  let m = max(col.r, max(col.g, col.b));
  col = mix(col, vec3f(m), 0.12 * smoothstep(0.8, 6.0, m));
  if (S.grade.x > 0.5) {
    col = agx(col);
  } else {
    col = pow(max(curve(col), vec3f(0.0)), vec3f(1.0 / 2.2));
  }
  let grey = dot(col, vec3f(0.2126, 0.7152, 0.0722));
  col = mix(vec3f(grey), col, S.eye.z);
  // the grade: the dark a little blue, the light a little warm; and a little more contrast about the middle
  let l = dot(col, vec3f(0.2126, 0.7152, 0.0722));
  col *= mix(vec3f(1.0), mix(vec3f(0.9, 0.98, 1.12), vec3f(1.07, 1.0, 0.9), smoothstep(0.04, 0.5, l)), S.grade.z);
  col = mix(col, col * col * (3.0 - 2.0 * col), S.grade.w);
  let n = fract(52.9829189 * fract(dot(at.xy + S.more.x * vec2f(5.3, 9.1), vec2f(0.06711056, 0.00583715))));
  col += (n - 0.5) * S.size.w;
  return vec4f(col, 1.0);
}
`,tt=["dragon","pair"].includes(document.body.dataset.shape??"")?document.body.dataset.shape:"suzanne",me=tt==="pair"?["suzanne","dragon"]:[tt],fe=tt==="pair",ms=document.body.dataset.renderer==="three",Ut={suzanne:[0,0,0],dragon:[0,0,0]},O=40,De=fe?{suzanne:O/4,dragon:3*O/4}:{suzanne:O/2,dragon:O/2},sn=g=>Math.abs(((g+O/2)%O+O)%O-O/2),It=g=>fe&&sn(g-De.dragon)<sn(g-De.suzanne)?1:0,$e=g=>fe?g<3?0:1:0,ue=6,gs=7,si=.0068,ws=.02,oi={suzanne:[1.7408,1.4144,1.5232],dragon:[2.3,1.62,1.5232]},et=[2.6,1.8,2],Te=[128,88,96],tn=[192,128,144],ys=2*et[0]/Te[0],nn=64,on=7.5,xs=-1.2,tr={suzanne:Math.atan2(-0,on),dragon:Math.atan2(-0,on)},vs=(g,[e,t,r])=>{const[s,n]=[Math.cos(tr[g]),Math.sin(tr[g])];return[Ut[g][0]+e*s+r*n,Ut[g][1]+t,Ut[g][2]-e*n+r*s]},ai=tt==="suzanne"?-1:-.7,ii=["01","02","03","04","05","06","07","08","09","10"],li=["off","sea","sockets","crawl","through","eyes","ears","mouth","down","frame","behind","breath","coils","spine","tail"],ci=new Set(["breath","coils","spine","tail"]),a={rate:1.4,restrikes:3,tail:.4,hum:0,flicker:.5,only:"all",freeze:!1,moment:2,bolt1:"sockets",bolt2:"through",bolt3:"behind",bolt4:"ears",bolt5:"sockets",bolt6:"sea",seed:4,depth:.03,weave:.14,stray:.06,bends:7,cell:.024,eta:4.5,forks:3,sparks:18,core:.0022,hot:24,white:.75,halo:2,haloWide:5,branches:.6,flash:.42,around:1,reach:1.2,farStep:1,cut:.008,seaStep:5,coverBake:!0,shortlist:!0,rainMap:!0,handover:!0,jump:1,house:!1,lamp:3,beam:.1,beamWide:.0015,beamClouds:1.1,litBy:18,skyFlash:0,rain:0,rainFrom:-.75,rainFalls:20,rainSlant:.25,farFlash:0,farTone:"#ffd2b8",dolly:0,crane:0,halation:0,streak:0,streakFrom:1.5,fringe:0,haze:0,hazeFrom:5,every:8,houseX:-1.15,houseZ:3.3,toneA:"#98a8ff",toneB:"#98a8ff",near:.5,shade:1,shadeToBolts:!0,shadeDeep:.045,moon:.05,moonTone:"#8aa6d8",moonTurn:140,moonHigh:38,skyLight:.008,skyTone:"#33415f",lots:3,bakes:2,blend:.5,thick:800,aside:.55,fray:.3,fraySize:1.1,boil:1,step:.007,pieces:12,dragonPieces:23,dragonArrange:1,dragonSmallest:.12,dragonTilt:30,dragonStep:1,fewer:!1,fewerPieces:18,fewerSmallest:.18,fewerArrange:1,arrange:3,smallest:.2,largest:.5,eyesOpen:.85,loose:1,deep:.2,cover:.05,power:1,tilt:25,ragged:.2,backdrop:0,backZ:-.85,socket:-.45,span:18,lull:0,pin:!1,shear:.05,scatter:.05,gather:.7,spin:1.5,extra:12,sky:1,focus:2,water:!0,waterAt:-1.6,rough:.35,shine:1,seaTone:"#010204",fov:34,sway:.06,exposure:1,agx:!1,punch:.5,split:0,contrast:0,bloom:.075,spread:.85,colour:1.05,grain:.025,vignette:.5,steadyAt:.86,steady:!1,detail:1.2,sharp:!1};tt==="dragon"&&Object.assign(a,{pieces:23,smallest:.12,largest:.5,arrange:1,extra:9,tilt:30,waterAt:-1.85,fov:38,bolt1:"breath",bolt2:"coils",bolt3:"spine",bolt4:"tail",bolt5:"breath",bolt6:"sea"});fe&&Object.assign(a,{waterAt:-1.85,fov:38,span:17,extra:8,house:!0,toneA:"#ffb45c",toneB:"#ff8a3c",near:.45,skyTone:"#2a2f3c",agx:!0,split:.7,contrast:.2,skyFlash:1,rain:1,haze:.07,farFlash:.8,lull:.5,detail:.8,sharp:!0,steady:!0,step:.0115,farStep:2,cut:.03,bakes:1,halation:.5,fringe:.4,sway:0,bolt1:"sockets",bolt2:"ears",bolt3:"sea",bolt4:"breath",bolt5:"coils",bolt6:"spine"});const Yn={...a},ui={rate:[0,8,.1],restrikes:[0,8,1],tail:[.05,2,.01],hum:[0,2,.01],flicker:[0,1,.01],moment:[0,O,.01],seed:[1,99,1],depth:[-.3,.4,.005],weave:[0,.5,.005],stray:[0,.4,.005],bends:[3,16,1],cell:[.012,.08,.001],eta:[2.5,10,.1],forks:[0,12,1],sparks:[0,160,1],core:[5e-4,.02,1e-4],hot:[0,100,.5],white:[0,1,.01],halo:[0,30,.1],haloWide:[1,20,.1],branches:[0,2,.05],flash:[0,4,.01],around:[0,4,.01],reach:[.2,4,.01],farStep:[1,4,.05],cut:[.001,.1,.001],jump:[-1,1,.01],seaStep:[1,16,.5],lamp:[0,20,.05],beam:[0,1,.005],beamWide:[2e-4,.02,1e-4],beamClouds:[0,10,.05],litBy:[0,60,.5],skyFlash:[0,4,.01],rain:[0,4,.01],rainFrom:[-1.8,-.5,.01],rainFalls:[0,80,1],rainSlant:[-1,1,.01],haze:[0,.3,.001],farFlash:[0,6,.01],dolly:[-3,3,.01],crane:[-1,1,.01],halation:[0,1,.01],streak:[0,4,.01],streakFrom:[0,4,.01],fringe:[0,3,.01],hazeFrom:[0,15,.1],houseX:[-3,3,.01],houseZ:[0,6,.01],near:[0,1,.01],shade:[0,1,.01],shadeDeep:[.005,.2,.001],moon:[0,1.5,.005],moonTurn:[-180,180,1],moonHigh:[0,90,1],skyLight:[0,.4,.002],lots:[1,32,1],bakes:[1,16,1],blend:[.05,1,.01],span:[10,40,.5],lull:[0,.95,.01],shear:[0,.3,.005],scatter:[0,.3,.005],gather:[0,3,.01],spin:[0,10,.1],extra:[0,28,1],sky:[1,99,1],focus:[0,8,.1],thick:[5,1200,1],aside:[.05,1,.01],fray:[0,3,.05],fraySize:[.2,6,.05],boil:[0,6,1],step:[.003,.03,5e-4],pieces:[3,40,1],arrange:[1,99,1],smallest:[.08,.6,.01],dragonPieces:[3,40,1],dragonArrange:[1,99,1],dragonSmallest:[.08,.6,.01],dragonTilt:[0,90,1],dragonStep:[1,2.5,.05],fewerPieces:[6,30,1],fewerSmallest:[.08,.6,.01],fewerArrange:[1,99,1],largest:[.15,1,.01],eyesOpen:[0,2.5,.05],loose:[.5,4,.05],deep:[0,.8,.01],cover:[.005,.5,.005],power:[.2,3,.05],tilt:[0,90,1],ragged:[0,.6,.01],backdrop:[0,1,.01],backZ:[-1.4,0,.01],socket:[-1.3,.4,.01],waterAt:[-3,-1.45,.01],rough:[0,4,.01],shine:[0,3,.01],fov:[12,80,1],sway:[0,1.5,.01],exposure:[.1,4,.01],steadyAt:[.4,1,.01],punch:[0,1,.01],split:[0,1.5,.01],contrast:[0,1,.01],bloom:[0,.6,.005],spread:[.3,1.2,.01],colour:[0,2,.01],grain:[0,.1,.005],vignette:[0,1.5,.01],detail:[.2,6,.1]},fi={when:["rate","restrikes","tail","hum","flicker","only","freeze","moment"],"where the bolts go":["socket","bolt1","bolt2","bolt3","bolt4","bolt5","bolt6","seed","depth","weave","stray","bends"],"the bolts":["cell","eta","forks","sparks","branches","core","hot","white","halo","haloWide"],air:["rain","rainFrom","rainFalls","rainSlant","haze","hazeFrom","farFlash","farTone"],light:["shadeToBolts","flash","skyFlash","around","reach","toneA","toneB","near","shade","shadeDeep","moon","moonTone","moonTurn","moonHigh","skyLight","skyTone","lots","bakes","blend"],cloud:["coverBake","shortlist","rainMap","handover","jump","farStep","cut","seaStep","thick","aside","fray","fraySize","boil","step"],...tt!=="suzanne"?{"the dragon, lighter":["dragonStep","fewer","fewerPieces","fewerSmallest","fewerArrange"]}:{},"the clouds":[...fe?["dragonPieces","dragonArrange","dragonSmallest","dragonTilt"]:[],"pieces","arrange","smallest","largest","eyesOpen","loose","deep","cover","power","tilt","ragged"],"the wind":["span","lull","pin","shear","scatter","gather","spin","extra","sky","focus"],"the sea":["water","waterAt","rough","shine","seaTone"],...fe?{"the lighthouse":["house","lamp","beam","beamWide","beamClouds","litBy","every","houseX","houseZ"]}:{},eye:["fov","sway","dolly","crane"],picture:["agx","punch","split","contrast","halation","streak","streakFrom","fringe","exposure","bloom","spread","colour","grain","vignette","detail","sharp","steady","steadyAt"]},bs={rate:"strikes a second; 0: only the hum, and B",restrikes:"how many times each strike flickers again",tail:"how long a strike's light lasts, seconds",hum:"how bright the bolts are all the while",only:"one bolt alone",freeze:"stop at `moment`",depth:"how far under her skin the crawling bolts run (below 0: outside)",weave:"how far in and out of it they go",stray:"how far off its route a bolt is",bends:"how many points a crawling bolt goes by",cell:"how fine a bolt's kinks are",eta:"low: bushy, high: straight",white:"how white a bolt's middle is",toneA:"bolts 1, 3, 5",toneB:"bolts 2, 4, 6",near:"how white the light is close to a bolt",around:"how much the bolts light the other clouds, further off",reach:"how far that light goes",lamp:"how bright the lighthouse's lamp is",beam:"how much its beam shows in the air",beamWide:"how wide its beam is",beamClouds:"how much the beam lights the clouds",litBy:"how much the bolts light the lighthouse",every:"seconds the lamp takes to go round",shade:"picked-out detail",shadeDeep:"how deep that looks",lots:"quarter millions of photons for each bolt: fewer is quicker and noisier",thick:"low: you see into her",aside:"low: the light goes deep, high: it stays by the bolt",boil:"how many times over the edges drift in a loop",pieces:"how many clouds make her",dragonPieces:"how many clouds make the dragon",dragonArrange:"another way of putting them there",dragonSmallest:"the size of its smallest cloud",dragonTilt:"how far over its clouds may lean, degrees",arrange:"another way of putting them there",smallest:"the size of the smallest cloud",largest:"and of the largest",eyesOpen:"how wide the gaps for her eyes are",loose:"high: only roughly her (coarser likeness)",deep:"how far in and out they are",cover:"how thin a cloud may be and still count as covering",power:"how dense the clouds are",tilt:"how far over a cloud may lean, degrees",ragged:"how worn the flat bases of the clouds are",backdrop:"a cloud behind her face, seen through her eyes (0: none)",backZ:"how far back it is",socket:"how far back the bolts behind her eyes run",span:"how far the clouds go round in a loop: the wind's speed",shear:"how much faster the higher clouds go",scatter:"how much each cloud goes its own way",gather:"how far apart they are away from the moment she is there",spin:"how much each cloud turns, degrees a second",extra:"how many other clouds there are, further back",sky:"another sky of them",focus:"how much more it strikes while she is there",blend:"how much of the light is the newest: low is smoother, high follows the clouds",step:"smaller: finer and slower",detail:"millions of pixels marched"},hi=new Set(["socket","water","waterAt","bolt1","bolt2","bolt3","bolt4","bolt5","bolt6","seed","depth","weave","stray","bends","cell","eta","forks","sparks"]),di=new Set(["fewer","fewerPieces","fewerSmallest","fewerArrange","dragonPieces","dragonArrange","dragonSmallest","dragonTilt","pieces","arrange","smallest","largest","eyesOpen","loose","deep","cover","tilt"]),ks={storm:{},"daylight, for the shape":{rate:0,hum:0,farFlash:0,beam:.03,moon:.9,moonTone:"#ffe9cf",moonTurn:55,moonHigh:40,skyLight:.06,skyTone:"#5c7cb0"},amber:{toneA:"#ffb45c",toneB:"#ff8a3c",near:.45,skyTone:"#2a2f3c"},"cold white":{toneA:"#98a8ff",toneB:"#98a8ff",near:.5,skyTone:"#33415f"},"two colours":{toneA:"#5c8cff",toneB:"#ff5ca8",hum:.06,near:.15},"teal, over the sea":{toneA:"#5ad8ff",toneB:"#3ab4ff",near:.4,skyTone:"#0b1c27",seaTone:"#000305",bolt3:"sea",rate:1.1},"lit from inside":{bolt1:"sockets",bolt2:"sockets",bolt3:"off",bolt4:"off",bolt5:"off",bolt6:"off",hum:.15,rate:2,moon:.02},"thin, see the bolts":{thick:160,hum:.12,aside:.8},"calm air":{shear:.02,scatter:.02,gather:.35,spin:.5},gusty:{shear:.12,scatter:.1,gather:1.4,spin:4}},Nt=(g,e=1)=>new Ge(g).toArray().map(t=>t*e),pi=(g,e=0,t=1)=>Math.min(t,Math.max(e,g)),mi=async({wrap:g,canvas:e})=>{const t=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!t)throw new Error("WebGPU is not available");const r=t.features.has("timestamp-query")&&!new URLSearchParams(location.search).has("noclock"),s=new URLSearchParams(location.search).has("profile")&&r,n=await t.requestDevice(r?{requiredFeatures:["timestamp-query"]}:void 0),l=24,u=s?n.createQuerySet({type:"timestamp",count:l*2}):null,i=s?n.createBuffer({size:l*16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}):null,d=s?n.createBuffer({size:l*16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}):null;let p=0,m=[],y=!1;const b={};let I=0;const N=o=>{if(!u||p>=l)return;m[p]=o;const f=p++*2;return{querySet:u,beginningOfPassWriteIndex:f,endOfPassWriteIndex:f+1}},B=()=>{if(!u||!p)return;const o=n.createCommandEncoder();if(o.resolveQuerySet(u,0,p*2,i,0),y||o.copyBufferToBuffer(i,0,d,0,p*16),n.queue.submit([o.finish()]),!y){y=!0;const f=m.slice(0,p);d.mapAsync(GPUMapMode.READ).then(()=>{const c=new BigInt64Array(d.getMappedRange().slice(0));d.unmap(),y=!1;let h=c[0];if(f.forEach((w,T)=>{const P=c[T*2+1]>h?c[T*2+1]:h;b[w]=(b[w]??0)+Number(P-h)/1e6,h=P}),++I===5){console.log("bolt: profile ms "+JSON.stringify(Object.fromEntries(Object.entries(b).map(([w,T])=>[w,+(T/I).toFixed(2)]))));for(const w in b)delete b[w];I=0}})}p=0,m=[]},j=e.getContext("webgpu"),Z=navigator.gpu.getPreferredCanvasFormat();j.configure({device:n,format:Z,alphaMode:"opaque"});const D="rgba16float",G=n.createShaderModule({code:ti}),W=n.createShaderModule({code:ri}),ee={color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}},q=(o,f,c,h=!1,w="vert")=>n.createRenderPipeline({layout:"auto",vertex:{module:o,entryPoint:w},fragment:{module:o,entryPoint:f,targets:[{format:c,blend:h?ee:void 0}]}}),X=o=>n.createComputePipeline({layout:"auto",compute:{module:G,entryPoint:o}}),ze=q(G,"march",D),He=q(G,"over",D),je="depth32float",Bs={format:je,depthWriteEnabled:!1,depthCompare:"less"},nr=o=>n.createRenderPipeline({layout:"auto",vertex:{module:G,entryPoint:o},fragment:{module:G,entryPoint:"spark",targets:[{format:D,blend:ee}]},depthStencil:Bs}),rr=nr("ribbon"),sr=nr("ribbonSea"),Us={arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x4"}]},or=o=>n.createRenderPipeline({layout:"auto",vertex:{module:G,entryPoint:o,buffers:[Us]},fragment:{module:G,entryPoint:"houseLit",targets:[{format:D}]},primitive:{topology:"triangle-list",cullMode:"none"},depthStencil:{format:je,depthWriteEnabled:!0,depthCompare:"less"}}),ar=or("house"),ir=or("houseSea"),Fs=X("makeGrain"),Ds=X("mostOf"),Gs=X("meanOf"),lr=X("makeCoarse"),cr=X("photons"),Hs=X("settle"),ur=X("moonlight"),fr=X("gather"),hr=q(W,"down",D),dr=q(W,"up",D,!0),pr=q(W,"frag",Z),qe=o=>n.createBuffer({size:o,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Dt=new Float32Array(196),he=qe(Dt.byteLength),Gt=qe(192),mr=qe(304),an=qe(80),Ht=qe(16),nt=n.createBuffer({size:nn*160,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),rt=qe(48),gr={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"},de=n.createSampler(gr),jt=n.createSampler({...gr,addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),Re=(o,f,c,h=1)=>n.createTexture({size:o,dimension:"3d",format:f,mipLevelCount:h,usage:GPUTextureUsage.TEXTURE_BINDING|c}),re=(o,f)=>n.createBindGroup({layout:o.getBindGroupLayout(0),entries:Object.entries(f).map(([c,h])=>({binding:+c,resource:h instanceof GPUBuffer?{buffer:h}:h instanceof GPUTexture?h.createView():h}))}),st={grow:!0,arrange:!1},S={frame:0,hold:null,time:0,scale:1,skies:1,busy:1,pieces:0,baked:0,loaded:0,grown:0,fared:0,chunks:0,film:!1,work:0,gpu:0,ease:0,easeFixed:null,arranged:0,arranging:0,lumps:0},js=performance.now(),Ae=await Promise.all(ii.map(async o=>{const f=await fetch(`./clouds/small/${o}.vol`),c=await new Response(f.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[h,w,T,P]=new Float32Array(c,0,4);return{half:[h,w,T].map(k=>k*ws/2),most:P,dims:[h,w,T],bytes:new Uint8Array(c,16),source:ws}})),wr=await Promise.all(me.map(async o=>{const f=await new Response((await fetch(`./clouds/${o}.bin`)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[c,h,w,T,P,k]=new Float32Array(f,0,7);return{nx:c,ny:h,nz:w,half:[T,P,k],distances:new Int8Array(f,28,c*h*w)}})),{nx:ln,ny:cn,nz:yr,half:[qs,Ks,Vs],distances:Ws}=wr[0],xr=.0273,vr=15.27,we=fe&&ms?await(await da(async()=>{const{makeHouse:o}=await import("./three-house-B6SqE2-d.js");return{makeHouse:o}},__vite__mapDeps([0,1,2,3]),import.meta.url)).makeHouse(e,n,"./lighthouse.glb",xr,vr):null;we&&j.configure({device:n,format:Z,alphaMode:"opaque"});const wt=fe&&!ms?await new va().loadAsync("./lighthouse.glb").then(o=>{o.scene.updateMatrixWorld(!0);const f=[],c=[];o.scene.traverse(T=>{const P=T;if(!P.isMesh)return;const k=P.geometry,[M,H,v]=[k.getAttribute("position"),k.getAttribute("normal"),k.getAttribute("color")],L=f.length/10,A=new ie,E=new ie;for(let z=0;z<M.count;z++)A.fromBufferAttribute(M,z).applyMatrix4(P.matrixWorld),E.fromBufferAttribute(H,z).transformDirection(P.matrixWorld),f.push(A.x,A.y,A.z,E.x,E.y,E.z,v?v.getX(z):.5,v?v.getY(z):.5,v?v.getZ(z):.5,v&&v.itemSize>3?v.getW(z):1);const _=k.getIndex();if(_)for(let z=0;z<_.count;z++)c.push(L+_.getX(z));else for(let z=0;z<M.count;z++)c.push(L+z)});const h=n.createBuffer({size:f.length*4,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});n.queue.writeBuffer(h,0,new Float32Array(f));const w=n.createBuffer({size:c.length*4,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});return n.queue.writeBuffer(w,0,new Uint32Array(c)),{vb:h,ib:w,count:c.length}}):null;S.loaded=performance.now()-js;const un=o=>Math.ceil(o/8)*8,br=Math.max(...Ae.map(o=>o.dims[0]))+2,fn=[0,0],hn=Ae.map((o,f)=>{const c=f%2,h=[c*br+1,1,fn[c]+1];return fn[c]+=o.dims[2]+2,h}),Ke=[un(br*2),un(Math.max(...Ae.map(o=>o.dims[1]))+2),un(Math.max(...fn))],qt=GPUTextureUsage.STORAGE_BINDING,ot=Re(Ke,"r8unorm",GPUTextureUsage.COPY_DST);Ae.forEach((o,f)=>n.queue.writeTexture({texture:ot,origin:hn[f]},o.bytes,{bytesPerRow:o.dims[0],rowsPerImage:o.dims[1]},o.dims));const Xs=Ae.map((o,f)=>({off:hn[f].map((c,h)=>c/Ke[h]),of:o.dims.map((c,h)=>c/Ke[h])})),yt=Re(Ke.map(o=>o/8),"rgba8unorm",qt),dn=Re(Ke.map(o=>o/4),"rgba8unorm",qt),Kt=2,pn=Ke.map(o=>o/Kt),xt=Re(pn,"r8unorm",GPUTextureUsage.COPY_DST);let kr=-1;const Tr=()=>{if(kr===a.power)return;kr=a.power;const o=performance.now(),[f,c,h]=pn,w=new Uint8Array(f*c*h).fill(255),T=new Int32Array(f*c*h);let P=0;Ae.forEach((k,M)=>{const[H,v,L]=k.dims,A=hn[M],E=Math.floor(255*Math.sqrt(7e-4/(a.power*k.most)));for(let _=0;_<L;_++)for(let z=0;z<v;z++){const R=(_*v+z)*H,C=((A[2]+_)/Kt|0)*c*f+((A[1]+z)/Kt|0)*f;for(let U=0;U<H;U++){if(k.bytes[R+U]<=E)continue;const Q=C+((A[0]+U)/Kt|0);w[Q]&&(w[Q]=0,T[P++]=Q)}}});for(let k=0;k<P;k++){const M=T[k],H=M%f,v=Math.floor(M/f)%c,L=Math.floor(M/(f*c)),A=w[M]+1;if(!(A>250))for(let E=-1;E<=1;E++)for(let _=-1;_<=1;_++)for(let z=-1;z<=1;z++){const R=H+z,C=v+_,U=L+E;if(R<0||C<0||U<0||R>=f||C>=c||U>=h)continue;const Q=(U*c+C)*f+R;w[Q]>A&&(w[Q]=A,T[P++]=Q)}}n.queue.writeTexture({texture:xt},w,{bytesPerRow:f,rowsPerImage:c},pn),S.fared=performance.now()-o};Tr();const vt=Re(tn,"rgba8unorm",qt),mn=me.map(()=>null),at=me.map(()=>null),gn=me.map(()=>""),wn=me.map(()=>null),Ys=o=>{if(mn[o])return mn[o];const f=new Worker(new URL(""+new URL("worker-xPk5CWax.js",import.meta.url).href,import.meta.url),{type:"module"}),c=wr[o];return f.postMessage({clouds:Ae.map(h=>({dims:h.dims,most:h.most,bytes:h.bytes.slice(),source:h.source})),her:{nx:c.nx,ny:c.ny,nz:c.nz,half:c.half,distances:c.distances.slice()}}),f.onmessage=h=>{h.data.key===gn[o]&&(at[o]={pieces:h.data.pieces,key:h.data.key,ms:h.data.ms},S.arranged=Math.max(S.arranged,h.data.ms),S.arranging=Math.max(0,S.arranging-1),wn[o]?.(),wn[o]=null)},mn[o]=f},Zs=o=>{const f=fe&&o==="dragon",c=o==="dragon"&&a.fewer,h=c?a.fewerSmallest:f?a.dragonSmallest:a.smallest;return{pieces:c?a.fewerPieces:f?a.dragonPieces:a.pieces,seed:c?a.fewerArrange:f?a.dragonArrange:a.arrange,smallest:h,largest:Math.max(h,a.largest),eyes:a.eyesOpen,loose:a.loose,deep:a.deep,soft:a.cover*800,half:oi[o],steps:o==="dragon"?9e4:6e4,far:Math.hypot(on,Ut[o][0]),tilt:(f?a.dragonTilt:a.tilt)*Math.PI/180,shape:o,eyeY:xs-Ut[o][1]}},Pr=ni,zr=()=>Promise.all(me.map((o,f)=>{const c=Zs(o),h=JSON.stringify(c);if(h!==gn[f]){if(gn[f]=h,Pr[h]){at[f]={pieces:Pr[h],key:h,ms:0};return}return S.arranging++,Ys(f).postMessage({key:h,ask:c}),new Promise(w=>wn[f]=w)}}));await zr();const Qs=GPUTextureUsage.RENDER_ATTACHMENT,bt=Re([96,96,96],"rgba8unorm",GPUTextureUsage.STORAGE_BINDING),Ar=Re(Te,D,GPUTextureUsage.STORAGE_BINDING),yn=Array.from({length:ue},()=>[0,1].map(()=>Re(Te,D,qt))),kt=new Array(ue).fill(0),Mr=Re(Te,D,GPUTextureUsage.STORAGE_BINDING),xn=n.createBuffer({size:Te[0]*Te[1]*Te[2]*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),V=(o,...f)=>Dt.set(f,o*4),vn=1e3/60,Ve=r&&!s?n.createQuerySet({type:"timestamp",count:2}):null,Sr=Ve?n.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}):null,Vt=Ve?n.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}):null;let Wt=!1,bn=0,Tt=!1,Lr=0,kn=!1;const Js=()=>{if(kn||(kn=!0,Lr=performance.now(),n.queue.onSubmittedWorkDone().then(()=>{kn=!1;const o=performance.now()-Lr;S.work+=(Math.min(o,100)-S.work)*(S.work?.12:1)})),S.easeFixed!==null)S.ease=S.easeFixed;else if(!a.steady||S.hold!==null)S.ease=0;else if(Rt&&S.gpu){const o=S.gpu/(vn*a.steadyAt)-1;o>.04?S.ease=Math.min(1,S.ease+Math.min(.03,o*.1)):o<-.12&&(S.ease=Math.max(0,S.ease-.003))}else if(Rt){const o=performance.now();S.work>vn*2.2&&o-bn>400?(S.ease=Math.min(1,S.ease+.15),bn=o):S.work<vn*1.3&&o-bn>8e3&&(S.ease=Math.max(0,S.ease-.0015))}},$s=()=>{V(5,...et,si),V(6,a.thick,a.aside,a.step*(1+.5*S.ease),a.shadeDeep);const[o,f]=[a.moonTurn*Math.PI/180,a.moonHigh*Math.PI/180];V(8,Math.sin(o)*Math.cos(f),Math.sin(f),Math.cos(o)*Math.cos(f))},Tn=(o,f,c)=>{const h=n.createCommandEncoder(),w=h.beginComputePass();w.setPipeline(o),w.setBindGroup(0,re(o,f)),w.dispatchWorkgroups(...c),w.end(),n.queue.submit([h.finish()])};Tn(Fs,{17:bt},[24,24,24]);for(const[o,f,c]of[[Ds,yt,[8,1]],[Gs,dn,[4,0]]]){n.queue.writeBuffer(Ht,0,new Uint32Array([...c,0,0]));const h=Ke.map(w=>w/c[0]/4);Tn(o,{13:ot,14:f,15:Ht},[Math.ceil(h[0]),Math.ceil(h[1]),Math.ceil(h[2])])}let Pt=[],Rr="";const Pn=o=>((o+a.span/2)%a.span+a.span)%a.span-a.span/2,zn=o=>-(a.span/O)*(o-O/2),zt=o=>{const f=fe?2:1,c=fe?De.suzanne:O/2,h=a.span/O,w=2*Math.PI*f*(o-c)/O;return h*(o-O/2)-h*O*(a.lull*Math.sin(w)+a.lull*.6*(1-Math.cos(w))+a.lull*.2*Math.sin(3*w))/(2*Math.PI*f)},eo=o=>(zt(o+.01)-zt(o-.01))/.02/(a.span/O),to=()=>{const o=[a.extra,a.sky,a.span,a.waterAt].join();if(o===Rr)return;Rr=o;const f=Et(a.sky*7717+3);Pt=[];for(let c=0;Pt.length<a.extra&&c<2e3;c++){const h=.28+.4*f(),w=(f()-.5)*a.span,T=a.waterAt+1.1+f()*2.6,P=-1.6-f()*2.4;me.some(k=>Math.abs(Pn(w-zn(De[k])))<(k==="dragon"?3.9:3.2))&&T>-1.3||Pt.some(k=>Math.abs(k.x-w)<1.6&&Math.abs(k.y-T)<.6)||Pt.push({cloud:Math.floor(f()*Ae.length),turn:f()*ls,mirror:f()<.5,roll:(f()-.5)*.4,size:h,x:w,y:T,z:P,r:[f(),f(),f(),f(),f(),f()]})}},_r=new Float32Array(nn*40),At=new Float32Array(nn*4),no=o=>{to();const f=zt(o),c=(v=O/2)=>{const L=2*Math.PI*(o-v)/O;return[Math.sin(L)*O/(2*Math.PI),(1-Math.cos(L))/2]},h=me.flatMap((v,L)=>(at[L]?.pieces??[]).map(A=>{const[E,_,z]=vs(v,[A.x,A.y,A.z]);return{...A,x:E,y:_,z,yaw:tr[v],meet:De[v],who:v}})).map((v,L)=>{const A=Et(L*131+7);return{...v,roll:v.roll,r:[A(),A(),A(),A(),A(),A()]}}),w=v=>{const[L,A,E,_,z]=v.r.map(Q=>Q*2-1),[R,C]=c(v.meet),U=a.shear*(v.y+.4)+a.scatter*L;return[Pn(v.x+zn(v.meet??O/2)+f+U*R+a.gather*1.2*A*C),v.y+a.gather*.3*E*C+a.scatter*.25*_*R,v.z+a.gather*1.3*z*C]},T=Pn(f+zn(De[me[It(o)]??me[0]])),[P,k]=[Ee.length(),Ne.length()],M=v=>{const[L,A,E]=w(v),_=Math.hypot(...Ae[v.cloud].half)*v.size;return Math.abs(L-T)<et[0]+_&&Math.abs(A)<et[1]+_&&Math.abs(E)<et[2]+_||!P?!0:[A,2*a.waterAt-A].some(z=>{const R=new ie(L,z,E).sub(ye),C=R.dot(Me);return C<-_?!1:Math.abs(R.dot(Ee)/P)-_*Math.hypot(1,P)<C*P&&Math.abs(R.dot(Ne)/k)-_*Math.hypot(1,k)<C*k})},H=[...h,...Pt].slice(0,nn).map((v,L)=>({...v,id:L<h.length?L:100+L})).filter(M);return H.forEach((v,L)=>{const A=v.r[5]*2-1,[E]=c(v.meet),[_,z,R]=w(v),C=2*Math.PI*v.turn/ls+a.spin*Math.PI/180*A*E,U=v.mirror?-1:1,Q=Ae[v.cloud],[oe,Se]=[Math.cos(v.roll),Math.sin(v.roll)],ae=(ve,te,be)=>[ve*oe-te*Se,ve*Se+te*oe,be],[Ce,dt]=[Math.cos(v.yaw??0),Math.sin(v.yaw??0)],pt=([ve,te,be])=>[ve*Ce+be*dt,te,-ve*dt+be*Ce],xe=[ae(U*Math.cos(C),0,-Math.sin(C)),ae(0,1,0),ae(U*Math.sin(C),0,Math.cos(C))].map(pt),{off:J,of:se}=Xs[v.cloud],_t=xe.map((ve,te)=>{const be=se[te]/(2*Q.half[te]*v.size),Be=ve.map(en=>en*be);return[...Be,J[te]+se[te]*.5-(Be[0]*_+Be[1]*z+Be[2]*R)]});At.set([_,z,R,Math.hypot(...Q.half)*v.size],L*4),_r.set([..._t.flat(),...J,a.power*Q.most,...J.map((ve,te)=>ve+se[te]),a.ragged,...xe[0],v.id>=100?a.farStep:v.who==="dragon"?a.dragonStep:1,...xe[1],0,...xe[2],0,_,z,R,v.size,...Q.half,v.id],L*40)}),S.lumps=H.length,n.queue.writeBuffer(nt,0,_r,0,H.length*40),{drift:T,count:H.length}},ro=o=>{const f=o.map((c,h)=>pi(Math.floor((c/[qs,Ks,Vs][h]+1)*.5*[ln,cn,yr][h]),0,[ln,cn,yr][h]-1));return Ws[(f[2]*cn+f[1])*ln+f[0]]/127*.4},so=o=>{let f=.3;for(let c=.3;c<1.7;c+=.02)ro(o.map(h=>h*c))<0&&(f=c);return f},oo=(o,f)=>{const c=ci.has(o)?"dragon":"suzanne";return ao(o,f).map(h=>vs(c,h))},ao=(o,f)=>{const c=(k=1)=>(f()-.5)*2*k,h=f()<.5?-1:1,w=[],T=k=>k.map(([M,H,v])=>[M*h,H,v]),P=k=>k.map(([M,H,v])=>[M*Kn,H*Kn,v*Kn]);switch(o){case"crawl":{const k=f()*2*Math.PI,M=k+Math.PI+c(.9),[H,v]=[c(.55),c(.5)],L=a.bends;for(let A=0;A<L;A++){const E=A/(L-1),_=Math.sin(Math.PI*E),z=[Math.cos(k)*(1-E)+Math.cos(M)*E+H*_,Math.sin(k)*(1-E)+Math.sin(M)*E+v*_,_*1.1-.15],R=Math.hypot(...z)||1,C=z.map(oe=>oe/R),U=A===0||A===L-1,Q=so(C)+.06-(U?-.25:a.depth+a.weave*(A%2?-1:1)*(.5+.5*f()));w.push(C.map(oe=>oe*Q))}return w}case"through":{const k=f()*2*Math.PI,M=[Math.cos(k),.35+.65*Math.sin(k),c(.5)];return[1.75,1.05,.5,0,-.5,-1.05,-1.75].map(H=>M.map((v,L)=>v*H+(Math.abs(H)<1.5?c(.2):0)+(L===2?.2:0)))}case"eyes":return T([[1.75,1.35,.3],[1,.95,.85],[.42,.3,1],[.3,.2,.6],[0,.3,.4],[-.3,.22,.6],[-.4,.22,1.02],[-.95,-.15,.95],[-1.6,-.8,.8]]);case"ears":return T([[1.85,.75,-.1],[1.25,.25,-.1],[.7,.15,.1],[.2,.3,.35],[-.3,.1,.2],[-.75,.2,0],[-1.25,.2,-.1],[-1.85,-.35,.1]]);case"mouth":return T([[.5,1.75,-.2],[.3,1,.1],[.1,.4,.3],[-.12,-.1,.45],[.15,-.55,.62],[-.1,-.72,.95],[.05,-1.3,1.1]]);case"down":return T([[-.35,1.8,.1],[.1,1.05,.3],[-.25,.6,.75],[.1,.2,.65],[-.15,-.3,.75],[.1,-.75,.6],[-.1,-1.4,.4]]);case"frame":return T([[-.75,-1.4,.7],[-1.1,-.75,.65],[-1.4,0,.6],[-1.1,.7,.65],[-.5,1.02,.7],[.4,1.04,.65],[1.05,.75,.7],[1.42,.1,.6],[1.15,-.7,.75],[.75,-1.4,.8]]);case"sockets":{const k=a.socket;return T([[-1.7,-.5+c(.3),k-.3],[-.95,.1+c(.1),k-.1],[-.37+c(.06),.25+c(.05),k],[c(.08),.12+c(.06),k-.12],[.37+c(.06),.25+c(.05),k],[.95,.45+c(.1),k-.1],[1.7,.9+c(.3),k-.3]])}case"sea":{const k=a.waterAt,M=c(.35);return[[M*.3,-.35,.15],[M*.5+c(.1),-.85,.25],[M*.7+c(.15),(-.85+k)/2,.35],[M+c(.12),k+.25,.45],[M,k-.05,.5]]}case"breath":{const k=a.waterAt;return[...P([[-.45,.62+c(.05),-.15],[-.95,.53+c(.03),0],[-1.45,.5+c(.03),.1],[-1.95+c(.1),.38+c(.12),.2],[-2.35+c(.15),-.05+c(.2),.3]]),[-3.05+c(.2),(k-.1)/2,.35],[-3.2+c(.25),k-.05,.4]]}case"coils":return P([[-1.25,-.95,-.65],[-.4+c(.04),-.22+c(.05),-.45],[0,-.3+c(.1),-.5],[.31+c(.04),-.55+c(.08),-.45],[.65,-.45+c(.1),-.5],[1+c(.04),-.44+c(.06),-.45],[1.75,-1,-.65]]);case"spine":return P([[-.35+c(.1),1.15,-.25],[-.3,.55+c(.08),-.2],[.05,.3+c(.1),-.25],[.42,.42+c(.08),-.2],[.85,.2+c(.1),-.25],[1.3,.2+c(.08),-.2],[1.75,.55+c(.15),-.1]]);case"tail":return P([[1.1,0,-.1],[1.45,.3+c(.08),0],[1.7+c(.1),.85+c(.15),.05],[2.05+c(.2),1.5+c(.2),0],[2.4+c(.3),2.2,-.1]]);case"behind":return T([[1.75,1.5,-1],[1,.9,-1.05],[.3,.45,-1.2],[-.6,.6,-1.1],[-1.2,-.1,-1],[-1.75,-.9,-1.1]])}return w};let le=[],We;const Xe=new Set,Er=new Array(ue).fill(-1e9);let ne=null;const An=new Float32Array(ue),Or=new Float32Array(ue),Mt=[],io=()=>{const o=performance.now(),f=[];le=[];for(let c=0;c<ue;c++){const h=a[`bolt${c+1}`],w=h==="crawl"?[a.depth,a.weave,a.bends]:[],T=[h,a.seed,a.stray,a.cell,a.eta,a.forks,a.sparks,...w].join();if(Mt[c]?.key!==T){const v=Et(a.seed*101+c*17),L=oo(h,v).map(C=>C.map(U=>U+(v()-.5)*2*a.stray)),A=L.length?wa(L,a.seed*31+c,{cell:a.cell,eta:a.eta,rho:2,forks:a.forks,sparks:a.sparks,floor:a.water?a.waterAt:-99}):{pieces:[]},E=A.pieces.filter(C=>C.main),_=E.reduce((C,U)=>C+Math.hypot(U.a[0]-U.b[0],U.a[1]-U.b[1],U.a[2]-U.b[2]),0),z=E[0]?.a??[0,-99,0],R=E.reduce((C,U)=>Math.hypot(...U.b.map((Q,oe)=>Q-z[oe]))>Math.hypot(...C.map((Q,oe)=>Q-z[oe]))?U.b:C,z);Mt[c]={key:T,main:E,rest:A.pieces.filter(C=>!C.main),run:_,line:[z,R]},Xe.add(c),ne?.take===c&&(ne=null)}const{main:P,rest:k,run:M}=Mt[c],H=P.some(v=>Math.min(v.a[1],v.b[1])<a.waterAt+.15);le.push({first:f.length/8,count:P.length+k.length,main:P.length,mean:M/Math.max(1,P.length),run:M,sea:H});for(const v of[...P,...k])f.push(...v.a,v.lum*(v.main?1:-1),...v.b,v.s)}We?.destroy(),We=n.createBuffer({size:Math.max(32,f.length*4),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),n.queue.writeBuffer(We,0,new Float32Array(f)),S.pieces=f.length/8,Mn=Ln=_n=Sn=null,it?.destroy(),it=n.createBuffer({size:Math.max(16,f.length/8*16),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),n.queue.writeBuffer(it,0,new Float32Array(Math.max(4,f.length/8*4)).fill(1)),S.grown=performance.now()-o};let Mn=null,Sn=null,it;const Ir=X("cover"),Nr=qe(96);let Ln=null;const lt=Te.map(o=>o/4),lo=re(ur,{0:he,1:de,2:vt,18:rt,21:Ar}),co=re(lr,{0:he,1:de,11:dn,12:nt,14:vt,15:Ht}),Cr=X("rainCover"),Br=n.createTexture({size:[160,128],format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),uo=re(Cr,{0:he,1:de,2:vt,44:Br}),fo=(o,f)=>{const c=lt[2]/8,h=f?0:S.frame%8*c;n.queue.writeBuffer(rt,12,new Uint32Array([h*4])),n.queue.writeBuffer(rt,32,new Uint32Array([...Te,0]));const w=o.beginComputePass({timestampWrites:N("moon")});return w.setPipeline(ur),w.setBindGroup(0,lo),w.dispatchWorkgroups(lt[0],lt[1],f?lt[2]:c),w.end(),h*4},Ur=65536,Fr=8192;let Rn=0;const ho=Te.reduce((o,f,c)=>o*(2*et[c]/f),1),ct=new Float32Array(ue);let _n=null;const po=()=>{const o=le.flatMap((w,T)=>w.main&&$e(T)===Ye?[T]:[]);if(!o.length)return-1;const f=o.filter(w=>Xe.has(w));if(f.length)return f.sort((w,T)=>ct[T]+ce[T]-(ct[w]+ce[w]))[0];let c=-1,h=-1;for(const w of o){const T=(S.frame-Er[w])*(1+4*ct[w]+2*(ce[w]>0?1:0));T>h&&([c,h]=[w,T])}return c};let Ye=0;const Dr=(o,f,c)=>{const h=le[ne.take],w=new ArrayBuffer(48);new Uint32Array(w).set([h.first,h.main,o,c]),new Float32Array(w).set([ys*h.run/(a.lots*Ur*64*ho),h.mean,ys,f],4),new Uint32Array(w).set([...Te,0],8),new Float32Array(w).set([ne.pin],11),n.queue.writeBuffer(rt,0,w)},mo=(o,f,c)=>{const h=a.lots*Ur/Fr;if(!ne){const P=po();if(P<0)return!1;ne={take:P,lot:0,pin:An[P]},f.clearBuffer(xn)}if(ne.lot>=h)return!0;_n??=re(cr,{0:he,1:de,2:vt,9:We,18:rt,19:xn});const w=Math.min(o,h-ne.lot);Dr(ne.lot,0,c);const T=f.beginComputePass({timestampWrites:N("photons")});return T.setPipeline(cr),T.setBindGroup(0,_n),T.dispatchWorkgroups(w*Fr/64),T.end(),ne.lot+=w,!1},go=()=>{const o=ne.take;Dr(0,Xe.has(o)?1:a.blend,0),Tn(Hs,{18:rt,20:xn,21:yn[o][1-kt[o]],34:yn[o][kt[o]]},lt),kt[o]=1-kt[o],Or[o]=ne.pin,Xe.delete(o),Er[o]=S.frame,En=null,ne=null};let En=null;const ce=new Float32Array(ue),ut=16,On=3e4,Gr=n.createBuffer({size:On*8,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),In=new Uint32Array(On*2),wo=(o,f,c)=>{const h=Math.ceil(o/ut),w=Math.ceil(f/ut),T=Math.min(h*w,On);In.fill(0,0,T*2);const P=Ee.length(),k=Ne.length();for(let M=0;M<c;M++){const[H,v,L,A]=[At[M*4],At[M*4+1],At[M*4+2],At[M*4+3]],E=[H-ye.x,v-ye.y,L-ye.z],_=E[0]*Me.x+E[1]*Me.y+E[2]*Me.z;if(_<-A&&!Qe.tiles)continue;let[z,R,C,U]=[0,h-1,0,w-1];if(_>A*1.02&&!Qe.tiles){const Se=(xe,J)=>{const se=(xe+A)/(xe+A>0?_-A:_+A)/J;return[(xe-A)/(xe-A>0?_+A:_-A)/J,se]},[ae,Ce]=Se((E[0]*Ee.x+E[1]*Ee.y+E[2]*Ee.z)/P,P),[dt,pt]=Se((E[0]*Ne.x+E[1]*Ne.y+E[2]*Ne.z)/k,k);if(z=Math.max(0,Math.floor((ae*.5+.5)*o/ut)),R=Math.min(h-1,Math.floor((Ce*.5+.5)*o/ut)),C=Math.max(0,Math.floor((.5-pt*.5)*f/ut)),U=Math.min(w-1,Math.floor((.5-dt*.5)*f/ut)),z>R||C>U)continue}const Q=M>>5,oe=1<<(M&31)>>>0;for(let Se=C;Se<=U;Se++)for(let ae=z;ae<=R;ae++)In[(Se*h+ae)*2+Q]|=oe}n.queue.writeBuffer(Gr,0,In,0,T*2)},yo=re(ar,{0:he}),xo=re(ir,{0:he}),Nn=n.createBuffer({size:64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),Hr=re(ze,{0:he,1:de,2:vt,3:ot,4:Ar,5:Mr,6:yt,7:bt,8:jt,11:dn,12:nt,41:Gr,42:Nn,43:xt,45:Br});let Xt=null;const vo=(o,f,c,h,w)=>{Xt?.all.forEach(z=>z.destroy());const T=[],P=(z,R)=>{const C=n.createTexture({size:[Math.max(1,z),Math.max(1,R)],format:D,usage:GPUTextureUsage.TEXTURE_BINDING|Qs});return T.push(C),C.createView()},k=P(f,c),M=we?.size(h,w),H=M?M.mirror.colour.createView():P(h>>1,w>>1),v=(z,R,C)=>{const U=n.createTexture({size:[Math.max(1,z),Math.max(1,R)],format:je,usage:GPUTextureUsage.RENDER_ATTACHMENT|0});return T.push(U),U.createView()},L=M?M.full.depth.createView():v(h,w),A=M?M.mirror.depth.createView():v(h>>1,w>>1),E=M?M.full.colour.createView():P(h,w),_=Array.from({length:gs},(z,R)=>P(h>>R+1,w>>R+1));Xt={key:o,marched:k,full:E,glows:_,all:T,over:re(He,{0:he,1:de,22:k,38:H}),mirror:H,houseDepth:L,mirrorDepth:A,down:_.map((z,R)=>re(hr,{1:R?_[R-1]:E,2:de})),up:_.slice(1).map(z=>re(dr,{0:an,1:z,2:de})),show:re(pr,{0:an,1:E,2:de,3:_[0],4:_[3]})}},Yt=new Es(34,1,.1,50);Yt.position.set(0,xs,on);const _e=new ya(Yt,e);_e.enableDamping=!0,_e.target.set(0,ai,0),_e.minDistance=.4,_e.maxDistance=14;let St=[],jr="";const bo=()=>{const o=le.flatMap((P,k)=>P.main?[k]:[]),f=[a.rate,a.restrikes,a.seed,a.focus,o,a.lull,le.map(P=>P.sea)].join();if(f===jr)return;jr=f,St=[];const c=Et(a.seed*977+5),h=Math.round(a.rate*O),w=[[],[]];let T=-1;for(let P=0;P<h&&o.length;P++){let k=0;for(let R=0;R<50;R++){k=(P+.15+c()*.7)/h*O;const C=Math.exp(-((Math.min(...me.map(U=>sn(k-De[U])))/6)**2));if(c()<(1+a.focus*C)/(1+a.focus))break}if(fe){const R=O/2-k%(O/2);R<3&&(k-=3-R+P%3*.3)}const M=It(k),H=eo(k)<.45,v=o.filter(R=>$e(R)===M&&(H||!le[R].sea));if(!v.length)continue;const L=w[M];L.length||L.push(...v);for(let R=L.length-1;R>=0;R--)v.includes(L[R])||L.splice(R,1);L.length||L.push(...v);let A=Math.floor(c()*L.length);L[A]===T&&L.length>1&&(A=(A+1)%L.length);let E=T=L.splice(A,1)[0];const _=v.filter(R=>le[R].sea);H&&_.length&&!le[E].sea&&c()<.5&&(E=T=_[Math.floor(c()*_.length)]);let z=.7+.6*c();for(let R=0;R<=a.restrikes;R++)St.push({take:E,t:k%O,gain:z,fresh:R===0}),k+=.05+.16*c()**2,z*=.55+.45*c()}},Zt=[],qr=()=>{const o=le.flatMap((f,c)=>f.main&&(a.only==="all"||+a.only===c+1)?[c]:[]);o.length&&Zt.push({take:o[Math.floor(Math.random()*o.length)],at:ht}),Zt.length>8&&Zt.shift()},Kr=o=>{o.key!=="b"||o.metaKey||o.ctrlKey||o.target instanceof HTMLInputElement||qr()};window.addEventListener("keydown",Kr);const Vr=(()=>{const o=Et(911);return[0,1,2,3].map(()=>{const f=[];for(let c=0,h=0;h<3&&c<200;c++){const w=o()*O,T=Math.min(...me.map(H=>sn(w-De[H])));if(o()>T/8)continue;h++;let P=.6+.8*o();const k=(o()*2-1)*.75,M=.015+.03*o();for(let H=0,v=0;H<3+Math.floor(o()*3);H++,v+=.05+.12*o())f.push({t:(w+v)%O,gain:P,across:k,high:M}),P*=.5+.5*o()}return f})})(),ko=o=>Vr.map(f=>{let c=0,h=1e9,w=0,T=.03;for(const P of f){const k=(o-P.t+O)%O;k>=1.2||k<h&&([h,w,T]=[k,P.across,P.high])}for(const P of f){const k=(o-P.t+O)%O;k<1.2&&P.across===w&&(c+=P.gain*(.7*Math.exp(-k/.045)+.3*Math.exp(-k/.25)))}return[w,T,c]}),Wr=o=>.4*Math.exp(-o/a.tail)+.6*Math.exp(-o/(a.tail*.26)),Cn=new Float32Array(ue),ft=new Float32Array(ue),To=o=>{bo(),ce.fill(0),Cn.fill(-1),ft.fill(-1);const f=2*Math.PI*o/O,c=(h,w,T,P)=>{ce[h]+=T*Wr(w),P&&T*Wr(w)>Math.max(.01,a.hum*.5)&&(ft[h]<0||w<ft[h])&&(ft[h]=w),P&&w<.06&&(Cn[h]=1.05-1.2*(w/.06))};for(const h of St){const w=(o-h.t+O)%O;w<Math.min(O-1,a.tail*8)&&c(h.take,w,h.gain,h.fresh)}if(S.hold===null&&!a.freeze){for(const h of Zt)if(ht-h.at<4)for(const[w,T]of[[0,1.6],[.14,1],[.24,.6]])ht-h.at>=w&&c(h.take,ht-h.at-w,T,w===0)}for(let h=0;h<ue;h++){const w=.5+.5*Math.sin(f*(7+h*2)+h*2.1)*Math.sin(f*(13+h*3)+h),T=.6*Math.sin(f*(173+h*14)+h)+.4*Math.sin(f*(388-h*22)+h*3);ce[h]=ce[h]*(1+.16*a.flicker*T)+a.hum*(1+a.flicker*((w-.5)*1.6+.2*T)),(!le[h].main||ce[h]<.002||a.only!=="all"&&+a.only!==h+1||$e(h)!==It(o))&&(ce[h]=0)}},Qt=new pa;Qt.dom.id="stats",document.body.append(Qt.dom);const pe=new ma;pe.close();const Jt=(o,f=!0)=>{if(f&&hi.has(o)&&(st.grow=!0),di.has(o)){f&&(st.arrange=!0),S.hold===null&&localStorage.setItem(Bn,JSON.stringify(Un()));return}S.hold===null&&localStorage.setItem(Bn,JSON.stringify(Un()))},Bn={suzanne:"bolt-drift",dragon:"bolt-dragon",pair:"bolt-pair"}[tt],Un=()=>Object.fromEntries(Object.entries(a).filter(([o,f])=>f!==Yn[o])),Lt=o=>{const f={...a};for(const[c,h]of Object.entries({...Yn,...o}))c in a&&typeof h==typeof Yn[c]&&(a[c]=h);for(const c of Object.keys(a))a[c]!==f[c]&&Jt(c);pe.controllersRecursive().forEach(c=>c.updateDisplay())},Fn=(o,f,c)=>{o.name(f),setTimeout(()=>o.name(c),1500)},Ze={preset:"storm",strike:qr,"other bolts":()=>Lt({...a,seed:a.seed%99+1}),copy:()=>navigator.clipboard.writeText(JSON.stringify(Un(),null,1)).then(()=>Fn(Zr,"copied","copy settings"),()=>Fn(Zr,"the browser won't let me","copy settings")),paste:()=>navigator.clipboard.readText().then(o=>Lt(JSON.parse(o))).catch(()=>Fn(Po,"no settings there","paste settings")),reset:()=>Lt({})},Xr=[...document.querySelectorAll("#bar button[data-look]")],Yr=o=>{Lt(ks[o]),Ze.preset=o;for(const f of Xr)f.setAttribute("aria-pressed",String(f.dataset.look===o));pe.controllersRecursive().forEach(f=>f.updateDisplay())};for(const o of Xr)o.addEventListener("click",()=>Yr(o.dataset.look));pe.add(Ze,"preset",Object.keys(ks)).onChange(Yr),pe.add(Ze,"strike").name("strike (B)"),pe.add(Ze,"other bolts");const Zr=pe.add(Ze,"copy").name("copy settings"),Po=pe.add(Ze,"paste").name("paste settings");pe.add(Ze,"reset"),pe.add(S,"ease",0,1,.01).name("eased (when steady)").listen().disable();for(const[o,f]of Object.entries(fi)){const c=pe.addFolder(o).close();for(const h of f){const w=h.startsWith("bolt")?li:h==="only"?["all","1","2","3","4","5","6"]:h==="every"?[4,5,8,10,20,40]:null,T=w?c.add(a,h,w):typeof a[h]=="string"?c.addColor(a,h):c.add(a,h,...ui[h]??[]);T.onChange(()=>Jt(h,!1)),T.onFinishChange(()=>Jt(h)),bs[h]&&(T.domElement.title=bs[h])}}try{Lt(JSON.parse(localStorage.getItem(Bn)??"{}"))}catch{}const Qe={coarse:!1,moon:!1,bake:!1,tiles:!1,cover:!1};let Dn=document.getElementById("loader");const Qr=Number(new URLSearchParams(location.search).get("fps")??60),zo=Number(new URLSearchParams(location.search).get("bench")??1);let Jr=0,Gn=!1;const $t=n.createBuffer({size:64,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),Ao=async()=>{n.queue.writeBuffer(Nn,0,new Uint32Array(16)),Gn=!0,await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),Gn=!1,await n.queue.onSubmittedWorkDone();const o=n.createCommandEncoder();o.copyBufferToBuffer(Nn,0,$t,0,64),n.queue.submit([o.finish()]),await $t.mapAsync(GPUMapMode.READ);const f=Array.from(new Uint32Array($t.getMappedRange().slice(0)));return $t.unmap(),f},Mo=new URLSearchParams(location.search).get("what")??"march",So=Qr>0?ga(Qr):()=>!0;let ht=0,Rt=!1,$r=performance.now();const[Ee,Ne,Me,ye]=[new ie,new ie,new ie,new ie],es=new ie(0,1,0);g.render=()=>{if(S.hold===null&&!So())return;const o=performance.now();Rt&&(ht+=Math.min(.1,(o-$r)/1e3)),$r=o;const f=((S.hold??(a.freeze?a.moment:ht))%O+O)%O;if($s(),st.arrange&&zr(),st.arrange=!1,st.grow&&io(),st.grow=!1,S.time=f,It(f)!==Ye){Ye=It(f);for(let x=0;x<ue;x++)$e(x)===Ye&&Xe.add(x);Rn=0,ne&&$e(ne.take)!==Ye&&(ne=null)}const{drift:c,count:h}=no(f);V(16,c,0,0,h),ct.fill(0);for(const x of St)if(x.fresh){const K=(x.t-f+O)%O;K<1.5&&(ct[x.take]=Math.max(ct[x.take],1-K/1.5))}const[w,T]=[e.width,e.height],P=Math.min(1,Math.sqrt(a.detail*1e6/(w*T))),[k,M]=[Math.max(16,Math.round(w*P)),Math.max(16,Math.round(T*P))],H=`${k} ${M} ${w} ${T}`;Xt?.key!==H&&vo(H,k,M,w,T);const v=w/T,L=Math.tan(a.fov*Math.PI/360)*Math.max(1,1.25/v);_e.update();const A=a.sway*Math.sin(2*Math.PI*f/O);ye.copy(Yt.position).sub(_e.target).applyAxisAngle(es,A),Me.copy(ye).normalize().negate(),ye.add(_e.target);const E=Math.sin(4*Math.PI*f/O);ye.addScaledVector(Me,a.dolly*E),ye.y+=a.crane*E,Ee.crossVectors(Me,es).normalize(),Ne.crossVectors(Ee,Me),V(0,k,M,2*L/M,f),V(1,...ye.toArray(),0),V(2,...Ee.multiplyScalar(L*v).toArray(),0),V(3,...Ne.multiplyScalar(L).toArray(),0),V(4,...Me.toArray(),0),wo(k,M,h),To(f);const _=new Float32Array(48),z=new Float32Array(76);let R=0;for(let x=0;x<ue;x++){const K=Nt(x%2?a.toneB:a.toneA),[Y,Ue]=[ce[x],Cn[x]],ke=a.pin&&ft[x]>0?zt(f)-zt(f-ft[x]):0;_.set([Ue,Y,c-ke,0,...K,0],x*8),An[x]=-ke,z.set([(An[x]-Or[x])/(2*et[0]),0,0,0],52+x*4),z.set([0,1,2,3].map(Lo=>[.125,.375,.625,.875].filter(Ro=>(Lo+Ro)/4>Ue).length/4*Y*a.flash),x*4),z.set([...K,Y>0?1:0],24+x*4);const[Oe,mt]=Mt[x]?.line??[[0,-99,0],[0,-99,0]],ts=(z[x*4]+z[x*4+1]+z[x*4+2]+z[x*4+3])/4;V(17+x*3,Oe[0]-ke,Oe[1],Oe[2],0),V(18+x*3,mt[0]-ke,mt[1],mt[2],0),V(19+x*3,...K,ts*a.around),R+=ts*a.around}const C=f%(O/2),U=fe?Math.min(C/.4,O/2-C,1):1;V(35,a.reach,R,a.farStep,a.handover?U*U*(3-2*U):1);const Q=(!!wt||!!we)&&a.house,oe=xr;V(36,a.houseX,a.waterAt+vr*oe,a.houseZ,2*Math.PI*f/a.every),V(37,a.lamp,a.beam,a.beamWide,a.litBy),V(38,a.houseX,a.waterAt,a.houseZ,oe),V(39,Q?1:0,a.beamClouds,a.skyFlash,Jr),V(40,a.rain,a.rainFrom,a.rainFalls,a.rainSlant),V(41,a.haze,a.hazeFrom,a.sharp?1:0,a.shadeToBolts?1:0),ko(f).forEach((x,K)=>V(42+K,x[0],x[1],0,x[2]*a.farFlash)),V(46,...Nt(a.farTone),a.farFlash>0?1:0),Tr(),V(47,a.cut+.05*S.ease,a.seaStep*(1+S.ease),Gn?1:0,a.jump),V(48,a.shortlist?1:0,a.rainMap?1:0,a.coverBake?1:0,we?1:0),z.set([a.near,2],48),n.queue.writeBuffer(Gt,0,_),n.queue.writeBuffer(Nr,0,new Uint32Array(le.flatMap((x,K)=>[x.first,x.count,ce[K]>0?1:0,0]))),n.queue.writeBuffer(mr,0,z),V(7,a.fray,a.fraySize,a.boil*f/O,a.shade),V(9,...Nt(a.moonTone,a.moon)),V(10,...Nt(a.skyTone,a.skyLight*10)),V(11,a.core,a.branches,a.haloWide,a.hot),V(12,w,T,2*L/T,a.halo),V(13,a.white,0),V(14,a.waterAt,a.rough,f,a.shine),V(15,...Nt(a.seaTone),a.water?1:0),n.queue.writeBuffer(he,0,Dt),we?.tell(Dt,ye,Me,L,v,a.house),n.queue.writeBuffer(an,0,new Float32Array([w,T,a.exposure,a.grain,S.hold===null||S.film?S.frame%64:0,a.vignette,a.bloom,a.spread,2*L/M,1,a.colour,1,a.agx?1:0,a.punch,a.split,a.contrast,a.halation,a.streak,a.fringe,a.streakFrom]));const ae=n.createCommandEncoder(),Ce=S.frame<4||Rn<2;if(!Qe.coarse){const x=tn[2]/4,K=Ce||S.frame%2===0?0:x/2;n.queue.writeBuffer(Ht,0,new Uint32Array([0,0,K*4,0]));const Y=ae.beginComputePass({timestampWrites:N("coarse")??(Ve?{querySet:Ve,beginningOfPassWriteIndex:0}:void 0)});Tt=!!Ve,Y.setPipeline(lr),Y.setBindGroup(0,co),Y.dispatchWorkgroups(tn[0]/4,tn[1]/4,Ce?x:x/2),Y.end()}if(a.rainMap&&S.frame%2===0){const x=ae.beginComputePass({timestampWrites:N("rain")});x.setPipeline(Cr),x.setBindGroup(0,uo),x.dispatchWorkgroups(20,16),x.end()}const dt=Qe.moon?0:fo(ae,Ce);Rn++;const pt=[...Xe].some(x=>$e(x)===Ye);S.chunks=Rt?pt?Math.max(a.bakes,4):a.bakes:16;const xe=!Qe.bake&&mo(S.chunks,ae,dt);n.queue.submit([ae.finish()]),xe&&go(),pt||(Rt=!0),S.busy=[...Xe].filter(x=>$e(x)===Ye).length+(ne?1:0);const J=Xt;let se=n.createCommandEncoder();const _t=()=>{n.queue.submit([se.finish()]),se=n.createCommandEncoder()},ve=(x,K,Y,Ue="bloom")=>{const ke=se.beginRenderPass({colorAttachments:[{view:x,loadOp:K?"load":"clear",storeOp:"store"}],timestampWrites:N(Ue)});Y(ke),ke.end()},te=(x,K,Y,Ue=!1,ke="bloom")=>ve(x,Ue,Oe=>{Oe.setPipeline(K),Oe.setBindGroup(0,Y),Oe.draw(3)},ke);if(Mn??=re(rr,{0:he,1:de,3:ot,6:yt,7:bt,8:jt,9:We,10:Gt,12:nt,43:xt,48:it}),Ln??=re(sr,{0:he,1:de,3:ot,6:yt,7:bt,8:jt,9:We,10:Gt,12:nt,43:xt,48:it}),a.coverBake&&!Qe.cover&&ce.some(x=>x>0)){Sn??=re(Ir,{0:he,1:de,3:ot,6:yt,7:bt,8:jt,9:We,10:Gt,12:nt,43:xt,46:Nr,47:it});const x=se.beginComputePass({timestampWrites:N("cover")});x.setPipeline(Ir),x.setBindGroup(0,Sn),x.dispatchWorkgroups(Math.ceil(S.pieces/64)),x.end()}En??=re(fr,{21:Mr,25:mr,...Object.fromEntries(yn.map((x,K)=>[26+K,x[kt[K]]]))});const be=se.beginComputePass({timestampWrites:N("gather")});be.setPipeline(fr),be.setBindGroup(0,En),be.dispatchWorkgroups(...lt),be.end(),te(J.marched,ze,Hr,!1,"march");for(let x=1;x<zo;x++)Mo==="over"?te(J.full,He,J.over,!1,"over"):te(J.marched,ze,Hr,!1,"march");const Be=(x,K,Y,Ue,ke,Oe)=>{const mt=se.beginRenderPass({colorAttachments:[{view:x,loadOp:Y?"load":"clear",storeOp:"store"}],depthStencilAttachment:{view:K,depthLoadOp:Ue?"load":"clear",depthClearValue:1,depthStoreOp:"store"},timestampWrites:N(Oe)});ke(mt),mt.end()},en=(x,K,Y)=>{!wt||!a.house||(x.setPipeline(K),x.setBindGroup(0,Y),x.setVertexBuffer(0,wt.vb),x.setIndexBuffer(wt.ib,"uint32"),x.drawIndexed(wt.count))};we&&(_t(),we.draw("mirror")),Be(J.mirror,J.mirrorDepth,!!we,!!we,x=>{a.water&&(en(x,ir,xo),x.setPipeline(sr),x.setBindGroup(0,Ln),le.forEach((K,Y)=>ce[Y]>0&&x.draw(6,K.count,Y*10,K.first)))},"mirror"),te(J.full,He,J.over,!1,"over"),we?(_t(),we.draw("full")):Be(J.full,J.houseDepth,!0,!1,x=>en(x,ar,yo),"house"),Be(J.full,J.houseDepth,!0,!0,x=>{x.setPipeline(rr),x.setBindGroup(0,Mn),le.forEach((K,Y)=>ce[Y]>0&&x.draw(6,K.count,Y*10,K.first))},"sparks"),J.down.forEach((x,K)=>te(J.glows[K],hr,x));for(let x=gs-2;x>=0;x--)te(J.glows[x],dr,J.up[x],!0);{const x=se.beginRenderPass({colorAttachments:[{view:j.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store"}],timestampWrites:N("bloom")??(Tt?{querySet:Ve,endOfPassWriteIndex:1}:void 0)});x.setPipeline(pr),x.setBindGroup(0,J.show),x.draw(3),x.end()}if(Tt&&(se.resolveQuerySet(Ve,0,2,Sr,0),Wt||se.copyBufferToBuffer(Sr,0,Vt,0,16)),n.queue.submit([se.finish()]),Tt&&!Wt&&(Wt=!0,Vt.mapAsync(GPUMapMode.READ).then(()=>{const[x,K]=new BigInt64Array(Vt.getMappedRange().slice(0));Vt.unmap(),Wt=!1;const Y=Number(K-x)/1e6;Y>0&&Y<200&&(S.gpu+=(Y-S.gpu)*(S.gpu?.15:1))})),Tt=!1,B(),Js(),S.frame++,Dn&&S.frame>=3){const x=Dn;Dn=null,n.queue.onSubmittedWorkDone().then(()=>{x.classList.add("done"),setTimeout(()=>x.remove(),1600)})}Qt.update()},g.resize=()=>{},g.unload=()=>{pe.destroy(),Qt.dom.remove(),window.removeEventListener("keydown",Kr),_e.dispose(),n.destroy()},Object.assign(window,{__bolt:{skip:Qe,look:a,state:S,changed:Jt,device:n,camera:Yt,orbit:_e,laid:()=>at[0],laids:()=>at,worked:()=>Object.fromEntries(at.map(o=>[o.key,o.pieces])),strokes:()=>St,lines:()=>Mt.map(o=>o?.line),far:()=>Vr,debug:o=>Jr=o,counts:()=>Ao(),render:()=>g.render({})}})},gi={mode:"webgpu",pixelRatio:Math.min(window.devicePixelRatio,2),animate:!0,duration:O*1e3,exportFps:60,framesFormat:["webm"]};ha(mi,gi);export{va as G};
