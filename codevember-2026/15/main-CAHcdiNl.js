const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./export-frames-webm-5EDFJDYQ-B8_QTH_r.js","./index-s-t6qK1u.js","./export-frames-mp4-browser-66M4IHAM-CcV_vThp.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Mr="modulepreload",Er=function(n,e){return new URL(n,e).href},qn={},Vt=function(e,t,o){let r=Promise.resolve();if(t&&t.length>0){let v=function(a){return Promise.all(a.map(m=>Promise.resolve(m).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const i=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");r=v(t.map(a=>{if(a=Er(a,o),a in qn)return;qn[a]=!0;const m=a.endsWith(".css"),f=m?'[rel="stylesheet"]':"";if(o)for(let z=i.length-1;z>=0;z--){const x=i[z];if(x.href===a&&(!m||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${a}"]${f}`))return;const b=document.createElement("link");if(b.rel=m?"stylesheet":Mr,m||(b.as="script"),b.crossOrigin="",b.href=a,c&&b.setAttribute("nonce",c),document.head.appendChild(b),m)return new Promise((z,x)=>{b.addEventListener("load",z),b.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${a}`)))})}))}function s(i){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=i,window.dispatchEvent(l),!l.defaultPrevented)throw i}return r.then(i=>{for(const l of i||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};var Cr=["gif","mp4","mp4-browser","webm","png"],Hn=()=>"VideoEncoder"in window,Ve=n=>typeof n=="object"&&!Array.isArray(n)&&n!==null,Tr=n=>{let e="";for(let t=n.length-1;t>=0;t--){const o=n[t];let r=Ve(o)?o.format:o;if(!Cr.includes(r)){console.warn(`"${o}" is not supported and removed`),n.splice(t,1);continue}(o==="mp4"||o==="mp4-browser"&&!Hn()||o==="webm"&&!Hn()||o==="png")&&(e=o,n.splice(t,1)),e.length!==0&&(console.warn(`"${e}" format is not supported in the current browser or environment and removed`),e="")}return n},Xo=(n,e,t)=>{const{filename:o,prefix:r,suffix:s}=e,i=window.URL.createObjectURL(n),l=document.createElement("a");l.href=i,l.download=`${sr({filename:o,prefix:r,suffix:s})}.${t}`,l.click(),window.URL.revokeObjectURL(i)},sr=({filename:n,prefix:e="",suffix:t=""})=>n===void 0||n===""?`${e}${_r(new Date)}${t}`.trim():`${e}${n}${t}`.trim(),_r=n=>{const e=n.getTimezoneOffset();n.setMinutes(n.getMinutes()-e);const t=n.toISOString(),[,o,r,s,i,l,c]=t.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return`${o}.${r}.${s}-${i}.${l}.${c}`},Wn=(n,e)=>{if(e){const t=Math.min(parseInt(n.style.width,10),parseInt(n.style.height,10))||800;n.style.outline=`${t*.005}px solid red`,n.style.outlineOffset=`-${t*.005}px`}else n.style.outline="none",n.style.outlineOffset="0"},tn=n=>Array.isArray(n)?n:[n];const Lr=(n,e)=>{e=Nn(e),n!==void 0?(n=Nn(n),n.appendChild(e)):document.body.appendChild(e)},Nn=n=>{if(typeof n=="string"){const e=document.querySelector(n);if(!e)throw new Error(`could not find the element with the selector: ${n}`);return e}return n},Rr=n=>{if(typeof n=="string"){const e=document.querySelector(n);if(!e)throw new Error(`could not find the element with the selector: ${n}`);return e}return n};var Br=({parent:n,context:e,width:t,height:o,pixelRatio:r=1,pixelated:s=!1,scaleContext:i=!0,attributes:l})=>{const c=document.createElement("canvas");return n?Lr(n,c):c.style.display="none",St({canvas:c,context:e||"2d",width:t,height:o,pixelRatio:r,pixelated:s,scaleContext:i,attributes:l})},St=({canvas:n,context:e,width:t,height:o,pixelRatio:r=1,pixelated:s=!1,scaleContext:i=!0,attributes:l})=>{if(n.width=t*r,n.height=o*r,n.style.width=`${t}px`,n.style.height=`${o}px`,e==="2d"){const c=n.getContext("2d",l);if(!c)throw new Error(`Cannot get ${e} context`);return s&&(n.style.imageRendering="pixelated",c.imageSmoothingEnabled=!1),i&&c.scale(r,r),{canvas:n,context:c,width:t,height:o}}else if(e==="webgl"||e==="webgl2"){const c=n.getContext(e,l);if(!c)throw new Error(`Cannot get ${e} context`);return i?c.viewport(0,0,t*r,o*r):c.viewport(0,0,t,o),{canvas:n,gl:c,width:t,height:o}}else{const c=n.getContext("webgpu");if(!c)throw new Error(`Cannot get ${e} context`);return{canvas:n,context:c,width:t,height:o}}},$r=n=>{if(n.canvas!==null&&n.canvas!==void 0&&n.canvas.nodeName.toLowerCase()!=="canvas")throw new Error("Pass an HTMLCanvasElement");let[e,t]=[window.innerWidth,window.innerHeight];n.dimensions&&([e,t]=n.dimensions);const o=Math.max(n.pixelRatio,1);if(n.canvas===void 0||n.canvas===null){const r=Br({parent:n.parent,context:n.mode,width:e,height:t,pixelRatio:o,pixelated:n.pixelated,scaleContext:n.scaleContext,attributes:n.attributes});return r.canvas.id=n.id,{...r,pixelRatio:o}}else{const r=n.canvas,s=r.parentElement||document.body;e=s.clientWidth,t=s.clientHeight,n.dimensions&&([e,t]=n.dimensions);const i=St({canvas:r,context:n.mode,width:e,height:t,pixelRatio:o,pixelated:n.pixelated,scaleContext:n.scaleContext,attributes:n.attributes});return i.canvas.id=n.id,{...i,pixelRatio:o}}},ir=({userSettings:n,settings:e,props:t})=>{if(n.dimensions&&e.scaleToParent){const r=t.canvas.parentElement,s=r.clientWidth,i=r.clientHeight,l=Math.min(1,Math.min((s-100)/t.width,(i-100)/t.height));t.canvas.style.transform=`scale(${l})`}},ar=({canvas:n,states:e,settings:t,hash:o})=>{let{filename:r,prefix:s,suffix:i,frameFormat:l}=t;l.forEach(c=>{c==="jpg"&&(c="jpeg");const v=n.toDataURL(`image/${c}`),a=sr({filename:r,prefix:s,suffix:o?`${i}-${o}`:i});{const m=document.createElement("a");m.download=`${a}.${c}`,m.href=v,m.click()}}),e.savingFrame=!1,e.playMode="play"},nn={startTime:0,lastStartTime:0,pausedStartTime:0,pausedDuration:0,timestamp:0,lastTimestamp:0,frameInterval:null,firstLoopRender:!0,firstLoopRenderTime:0,frameRequested:!1,savingFrames:!1,recordState:"inactive",prevFrame:null,playhead:0,frame:0,time:0,deltaTime:0,loopCount:0,commitHash:""},re=()=>nn,ce=n=>{for(const e in n){if(nn[e]===void 0)throw new Error(`${e} is not found in global state`);nn[e]=n[e]}},Dr=(n,e)=>{e.frameInterval=n.playFps!==null?1e3/n.playFps:null},lr=n=>{n.exportFps=Math.max(Math.floor(n.exportFps),1)},cr=n=>{n.playFps!==null&&(n.playFps=Math.max(Math.floor(n.playFps),1))},rn=n=>{n.playFps!==null&&n.duration!==1/0&&(n.totalFrames=Math.floor(n.playFps*n.duration/1e3))},on=n=>{n.exportFps!==null&&n.duration!==1/0&&(n.exportTotalFrames=Math.floor(n.exportFps*n.duration*n.numLoops/1e3))},Vn=({settings:n,props:e})=>{const{duration:t}=n;e.playhead=t!==1/0?e.time/t:0},Yn=({states:n,props:e})=>{ce({prevFrame:e.frame}),n.prevFrame=e.frame},Gr=({settings:n,states:e,props:t})=>{let{duration:o,playFps:r,exportFps:s,totalFrames:i}=n;const l=re().savingFrames?s:r;re().savingFrames&&(i=Math.floor(s*o/1e3)),o!==1/0?l!==null&&(t.frame=Math.floor(t.playhead*i)):l!==null?t.frame=Math.floor(t.time*l/1e3):t.frame+=1},Or=({settings:n,props:e})=>{const t=re().prevFrame;if(n.numLoops>1){const o=e.frame===0;t!==null&&o&&(e.loopCount=(e.loopCount+1)%n.numLoops,ce({loopCount:e.loopCount}))}},jn=({states:n,props:e})=>{n.lastTimestamp=n.frameInterval?n.timestamp-n.deltaRemainder:n.timestamp},Yt=({settings:n,states:e,props:t})=>{const{playFps:o,exportFps:r}=n,s=re().savingFrames?r:o;e.startTime=e.timestamp,t.time=0,t.playhead=0,t.frame=0,e.deltaRemainder=e.frameInterval?t.deltaTime%e.frameInterval:0,e.lastTimestamp=e.startTime-(s?1e3/s:0)-e.deltaRemainder,n.numLoops>1&&(t.loopCount=(t.loopCount+1)%n.numLoops,ce({loopCount:t.loopCount})),e.timeResetted=!1},Ur=({wrap:n,settings:e,states:t,renderProp:o,resizeProp:r})=>{const{canvas:s,context:i,gl:l,width:c,height:v,pixelRatio:a}=$r(e),{exportFrame:m,exportFrames:f,togglePlay:b}=Ir({canvas:s,settings:e,states:t}),z={wrap:n,canvas:s,width:c,height:v,pixelRatio:a,playhead:0,frame:0,time:0,deltaTime:0,duration:e.duration,totalFrames:e.totalFrames,loopCount:0,numLoops:e.numLoops,playFps:e.playFps,exportFps:e.exportFps,recording:!1,exportFrame:m,exportFrames:f,togglePlay:b,render:o,resize:r,update:()=>{},data:e.data};let x;return e.mode==="2d"?x={...z,context:i}:e.mode==="webgl"?x={...z,gl:l}:e.mode==="webgl2"?x={...z,gl:l}:x={...z,context:i},x.update=Vr({canvas:s,settings:e,states:t,props:x}),x},Ir=({canvas:n,settings:e,states:t})=>({exportFrame:qr({canvas:n,settings:e,states:t}),exportFrames:Hr(),togglePlay:Wr(t)}),qr=({canvas:n,settings:e,states:t})=>()=>{t.savingFrame=!0,t.playMode="record",ar({canvas:n,settings:e,states:t})},Hr=()=>()=>{re().savingFrames?ce({recordState:"end"}):ce({savingFrames:!0,frameRequested:!0,recordState:"start"})},Wr=n=>()=>{n.paused=!n.paused,n.paused&&(n.pausedStartTime=n.timestamp)},Nr=["parent","title","dimensions","width","height","pixelRatio","pixelated","duration","playFps","exportFps","numLoops","filename","prefix","suffix"],Vr=({canvas:n,settings:e,states:t,props:o})=>r=>{let s=null;for(const i in r)if(!Nr.includes(i))throw s=i,new Error(`${s} is not updatable`);for(const i in r)if(i==="parent")if(typeof r[i]=="string"||r[i]instanceof HTMLElement)Rr(r[i]).appendChild(n);else throw new Error(`${r[i]} must be either string or Element`);else if(i==="title")document.title=r[i];else if(i==="dimensions"||i==="width"||i==="height"||i==="pixelRatio"){const{width:l,height:c}=St({canvas:n,context:e.mode,width:i==="dimensions"?r[i][0]:i==="width"?r[i]:o.width,height:i==="dimensions"?r[i][1]:i==="height"?r[i]:o.height,pixelRatio:i==="pixelRatio"?r[i]:o.pixelRatio,scaleContext:e.scaleContext,attributes:e.attributes});o.width=l,o.height=c,o.pixelRatio=i==="pixelRatio"?r[i]:o.pixelRatio,o.render()}else i==="pixelated"?r[i]===!0?(n.style.imageRendering="pixelated",e.mode==="2d"&&(o.context.imageSmoothingEnabled=!1)):(n.style.imageRendering="auto",e.mode==="2d"&&(o.context.imageSmoothingEnabled=!0)):i==="frame"||(i==="duration"?(e.duration=r[i],rn(e),on(e),o.duration=r[i],o.totalFrames=e.totalFrames):i==="playFps"?(e.playFps=r[i],cr(e),rn(e),o.playFps=e.playFps,o.totalFrames=e.totalFrames,Dr(e,t)):i==="exportFps"?(e[i]=r[i],lr(e),on(e),o.exportFps=e.exportFps):i==="numLoops"?(e[i]=r[i],ce({loopCount:0}),o.loopCount=0):i==="filename"||i==="prefix"||i==="suffix"?e[i]=r[i]:(i==="frameFormat"||i==="framesFormat")&&(e[i]=tn(r[i])))},jt=n=>({togglePlay:n,exportFrame:n,exportFrames:n,git:n}),Yr=({main:n})=>{const e={title:"",id:"ssam-canvas",parent:"body",canvas:null,dimensions:null,pixelRatio:1,scaleToParent:!0,scaleContext:!0,pixelated:!1,animate:!0,playFps:null,exportFps:60,duration:1/0,totalFrames:1/0,exportTotalFrames:1/0,numLoops:1,filename:"",prefix:"",suffix:"",frameFormat:["png"],framesFormat:[],gifOptions:{},hotkeys:jt(!0),mode:"2d",data:{}},t=Object.assign({},e,n);for(const[o,r]of Object.entries(t))r===void 0&&(t[o]=e[o]);if(Object.values(t).some(o=>o===void 0))throw new Error("settings object cannot have undefined values");if(t.title.length!==0&&(document.title=t.title),cr(t),lr(t),rn(t),on(t),t.numLoops<=0&&(console.warn("settings.numLoops cannot be 0 or less. it is now set to 1."),t.numLoops=1),t.frameFormat=tn(t.frameFormat),t.framesFormat=Tr(tn(t.framesFormat)),typeof t.hotkeys=="boolean"){const o=t.hotkeys;t.hotkeys=jt(o)}else typeof t.hotkeys=="object"&&(t.hotkeys={...jt(!0),...t.hotkeys||{}});return t},jr=({settings:n})=>({paused:!1,playMode:"play",savingFrame:!1,startTime:0,lastStartTime:0,pausedStartTime:0,pausedDuration:0,timestamp:0,lastTimestamp:0,frameInterval:n.playFps!==null?1e3/n.playFps:null,deltaRemainder:0,timeResetted:!1,firstLoopRender:!0,firstLoopRenderTime:0,timeNavOffset:0,recordedFrames:0,prevFrame:null}),Xr=({props:n,userSettings:e,settings:t,render:o,resize:r})=>{const{canvas:s}=n,i=()=>{if(e.dimensions===void 0){const v=s.parentElement||document.body;({width:n.width,height:n.height}=St({canvas:s,context:t.mode,width:v.clientWidth,height:v.clientHeight,pixelRatio:Math.max(t.pixelRatio,1),pixelated:t.pixelated,scaleContext:t.scaleContext}));try{r(n),o(n)}catch(a){return console.error("Error at resize/render",a),null}}ir({userSettings:e,settings:t,props:n})};return{add:()=>{window.addEventListener("resize",i)},remove:()=>{window.removeEventListener("resize",i)}}},Kr=({props:n,states:e})=>{let t=null;const o=i=>l=>{if(l.key===" "){if(!i.togglePlay)return;l.preventDefault(),n.togglePlay()}else if((l.metaKey||l.ctrlKey)&&!l.shiftKey&&l.key==="s"){if(!i.exportFrame)return;l.preventDefault(),n.exportFrame()}else if((l.metaKey||l.ctrlKey)&&l.shiftKey&&l.key==="s"){if(!i.exportFrames)return;l.preventDefault(),n.exportFrames()}else if((l.metaKey||l.ctrlKey)&&!l.shiftKey&&l.key==="k"){if(!i.git)return}else if((l.metaKey||l.ctrlKey)&&l.shiftKey&&l.key==="k"){if(!i.git)return}else(l.key==="ArrowRight"||l.key==="ArrowLeft")&&e.paused};return{add:i=>{t&&window.removeEventListener("keydown",t),t=o(i),window.addEventListener("keydown",t)},remove:()=>{t&&(window.removeEventListener("keydown",t),t=null)}}},Zr=({settings:n,props:e,hash:t})=>{{console.warn("mp4 export is only availabe in dev environment");return}},Jr=async({canvas:n})=>{},Qr=async()=>{},eo=({settings:n,hash:e})=>{{console.warn("png sequence recording is only availabe in dev environment");return}},to=async(n,e)=>{const t=new no;try{return await t.setup(n,e),t.run(),t}catch(o){console.error(o);return}},no=class{userSettings;settings;states;props;removeResize;removeKeydown;unload;raf;globalState;count;loop;preExport;postExport;setupGifAnimRecord;encodeGifAnim;endGifAnimRecord;setupWebMRecord;encodeWebM;endWebMRecord;setupMp4BrowserRecord;encodeMp4Browser;endMp4BrowserRecord;gitCb;ssamGitSuccessCallback(n){n.format==="mp4"&&(re().savingFrames||ce({savingFrames:!0,frameRequested:!0,recordState:"start",commitHash:n.hash}));const e=document.querySelector(`#${n.canvasId}`);ar({canvas:e,states:this.states,settings:this.settings,hash:n.hash})}constructor(){return this}async setup(n,e){if(this.userSettings=e,this.raf=0,this.settings=Yr({main:e}),this.states=jr({settings:this.settings}),this.props=Ur({wrap:this,settings:this.settings,states:this.states,renderProp:()=>this.render(this.props),resizeProp:()=>this.resize(this.props)}),this.settings.framesFormat.includes("gif")){const{setupGifAnimRecord:i,encodeGifAnim:l,endGifAnimRecord:c}=await Vt(async()=>{const{setupGifAnimRecord:v,encodeGifAnim:a,endGifAnimRecord:m}=await import("./export-frames-gif-YXIZ4B45-3245tm7h.js");return{setupGifAnimRecord:v,encodeGifAnim:a,endGifAnimRecord:m}},[],import.meta.url);this.setupGifAnimRecord=i,this.encodeGifAnim=l,this.endGifAnimRecord=c}if(this.settings.framesFormat.includes("webm")||this.settings.framesFormat.find(i=>Ve(i)&&i.format==="webm")){const{setupWebMRecord:i,encodeWebM:l,endWebMRecord:c}=await Vt(async()=>{const{setupWebMRecord:v,encodeWebM:a,endWebMRecord:m}=await import("./export-frames-webm-5EDFJDYQ-B8_QTH_r.js");return{setupWebMRecord:v,encodeWebM:a,endWebMRecord:m}},__vite__mapDeps([0,1]),import.meta.url);this.setupWebMRecord=i,this.encodeWebM=l,this.endWebMRecord=c}if(this.settings.framesFormat.includes("mp4-browser")||this.settings.framesFormat.find(i=>Ve(i)&&i.format==="mp4-browser")){const{setupMp4BrowserRecord:i,encodeMp4Browser:l,endMp4BrowserRecord:c}=await Vt(async()=>{const{setupMp4BrowserRecord:v,encodeMp4Browser:a,endMp4BrowserRecord:m}=await import("./export-frames-mp4-browser-66M4IHAM-CcV_vThp.js");return{setupMp4BrowserRecord:v,encodeMp4Browser:a,endMp4BrowserRecord:m}},__vite__mapDeps([2,1]),import.meta.url);this.setupMp4BrowserRecord=i,this.encodeMp4Browser=l,this.endMp4BrowserRecord=c}this.globalState=re(),this.states.startTime=this.globalState.startTime,this.states.lastStartTime=this.globalState.lastStartTime,this.states.pausedStartTime=this.globalState.pausedStartTime,this.states.pausedDuration=this.globalState.pausedDuration,this.states.timestamp=this.globalState.timestamp,this.states.lastTimestamp=this.globalState.lastTimestamp,this.states.firstLoopRender=this.globalState.firstLoopRender,this.states.firstLoopRenderTime=this.globalState.firstLoopRenderTime,this.states.prevFrame=this.globalState.prevFrame,this.props.playhead=this.globalState.playhead,this.props.frame=this.globalState.frame,this.props.time=this.globalState.time,this.props.deltaTime=this.globalState.deltaTime,this.props.loopCount=this.globalState.loopCount;try{await n(this.props)}catch(i){return console.error("Error at sketch init:",i),null}const{add:t,remove:o}=Xr({props:this.props,userSettings:e,settings:this.settings,render:this.render,resize:this.resize}),{add:r,remove:s}=Kr({props:this.props,states:this.states});t(),this.settings.hotkeys&&r(this.settings.hotkeys),this.removeResize=o,this.removeKeydown=s,ir({userSettings:e,settings:this.settings,props:this.props}),this.resize(this.props),this.render(this.props)}hotReload(){this.unloadCombined(),this.props.canvas.remove()}unloadCombined(){window.cancelAnimationFrame(this.raf),this.removeResize&&this.removeResize(),this.removeKeydown&&this.removeKeydown(),this.unload&&this.unload(this.props)}dispose(){const{states:n,props:e}=this;ce({startTime:n.startTime,lastStartTime:n.lastStartTime,pausedStartTime:n.pausedStartTime,pausedDuration:n.pausedDuration,timestamp:n.timestamp,lastTimestamp:n.lastTimestamp,firstLoopRender:n.firstLoopRender,firstLoopRenderTime:n.firstLoopRenderTime,prevFrame:n.prevFrame,playhead:e.playhead,frame:e.frame,time:e.time,deltaTime:e.deltaTime,loopCount:e.loopCount})}run(){const{states:n}=this;this.loop=e=>{n.firstLoopRender&&(n.firstLoopRenderTime=e,n.firstLoopRender=!1),n.timestamp=e-n.firstLoopRenderTime-n.pausedDuration,re().savingFrames===!1?this.playLoop(e):this.recordLoop()},this.settings.animate&&(this.raf=window.requestAnimationFrame(this.loop))}async playLoop(n){const{settings:e,states:t,props:o}=this;if(n=n-t.firstLoopRenderTime,t.paused){t.pausedDuration=n-t.pausedStartTime,this.raf=window.requestAnimationFrame(this.loop);return}if(this.states.timeResetted&&Yt({settings:e,states:t,props:o}),o.time=t.timestamp-t.startTime+t.timeNavOffset,o.time>=o.duration&&Yt({settings:e,states:t,props:o}),o.deltaTime=t.timestamp-t.lastTimestamp-t.deltaRemainder,t.frameInterval!==null&&o.deltaTime<t.frameInterval){this.raf=window.requestAnimationFrame(this.loop);return}t.deltaRemainder=t.frameInterval?o.deltaTime%t.frameInterval:0,Vn({settings:e,props:o}),Gr({settings:e,states:t,props:o}),jn({states:t,props:o}),Yn({states:t,props:o});try{await this.render(o)}catch(r){return console.error(r),null}e.duration!==1/0&&e.playFps===null&&(o.frame+=1),this.raf=window.requestAnimationFrame(this.loop)}async recordLoop(){const{settings:n,states:e,props:t,props:{canvas:o}}=this;if(n.framesFormat.length===0){console.warn("no framesFormat found."),this.resetAfterRecord(),this.raf=window.requestAnimationFrame(this.loop);return}if((n.framesFormat.includes("mp4")||n.framesFormat.includes("png"))&&!re().frameRequested){this.raf=window.requestAnimationFrame(this.loop);return}if(re().recordState==="start"){t.duration&&(Yt({settings:n,states:e,props:t}),ce({prevFrame:null}),e.prevFrame=null,t.loopCount=0),this.preExportCombined(),Wn(o,!0);for(const r of n.framesFormat)r==="gif"?this.setupGifAnimRecord():r==="mp4"?Zr({settings:n,props:t,hash:re().commitHash}):r==="mp4-browser"?this.setupMp4BrowserRecord({settings:n,states:e,props:t}):r==="webm"?this.setupWebMRecord({settings:n,props:t}):r==="png"?eo({settings:n,hash:re().commitHash}):Ve(r)&&(r.format==="mp4-browser"?this.setupMp4BrowserRecord({settings:n,states:e,props:t}):r.format==="webm"&&this.setupWebMRecord({settings:n,props:t}));t.recording=!0,ce({recordState:"in-progress"})}if(re().recordState==="in-progress"){try{await this.render(t)}catch(r){return console.error(r),null}this.raf=window.requestAnimationFrame(this.loop);for(let r=0;r<n.framesFormat.length;r++){const s=n.framesFormat[r];s==="gif"?this.encodeGifAnim({context:n.mode==="2d"||n.mode==="webgpu"?t.context:t.gl,settings:n,states:e,props:t}):s==="mp4"?re().frameRequested&&Jr({canvas:o}):s==="mp4-browser"?this.encodeMp4Browser({canvas:o,settings:n,states:e,props:t}):s==="webm"?this.encodeWebM({canvas:o,settings:n,states:e,props:t}):s==="png"||Ve(s)&&(s.format==="mp4-browser"?this.encodeMp4Browser({canvas:o,settings:n,states:e,props:t}):s.format==="webm"&&this.encodeWebM({canvas:o,settings:n,states:e,props:t}))}re().frameRequested&&ce({frameRequested:!1}),t.frame+=1,t.frame%=Math.floor(n.exportTotalFrames/n.numLoops),e.recordedFrames+=1,Or({settings:n,props:t}),t.deltaTime=1e3/n.exportFps,t.time=t.frame*t.deltaTime,Vn({settings:n,props:t}),jn({states:e,props:t}),Yn({states:e,props:t}),e.recordedFrames>=n.exportTotalFrames&&ce({recordState:"end"})}re().recordState==="end"&&(n.framesFormat.forEach(r=>{r==="gif"?this.endGifAnimRecord({settings:n}):r==="mp4"?Qr():r==="mp4-browser"?this.endMp4BrowserRecord({settings:n}):r==="webm"?this.endWebMRecord({settings:n}):r==="png"||Ve(r)&&(r.format==="mp4-browser"?this.endMp4BrowserRecord({settings:n}):r.format==="webm"&&this.endWebMRecord({settings:n}))}),window.cancelAnimationFrame(this.raf),this.raf=window.requestAnimationFrame(this.loop),this.resetAfterRecord(),this.postExportCombined(),Wn(o,!1))}resetAfterRecord(){ce({savingFrames:!1,recordState:"inactive",commitHash:"",prevFrame:null,loopCount:0}),this.states.timeResetted=!0,this.states.recordedFrames=0,this.props.frame=0,this.props.recording=!1,this.states.prevFrame=null,this.props.loopCount=0}render(n){return Promise.resolve()}resize(n){}handleResize(){}preExportCombined(){this.preExport&&this.preExport()}postExportCombined(){this.postExport&&this.postExport()}noLoop(){}};class we{constructor(e,t,o,r,s="div"){this.parent=e,this.object=t,this.property=o,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement("div"),this.domElement.classList.add("controller"),this.domElement.classList.add(r),this.$name=document.createElement("div"),this.$name.classList.add("name"),we.nextNameID=we.nextNameID||0,this.$name.id="lil-gui-name-"+ ++we.nextNameID,this.$widget=document.createElement(s),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(o)}name(e){return this._name=e,this.$name.innerHTML=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.object[this.property]=e,this._callOnChange(),this.updateDisplay(),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class ro extends we{constructor(e,t,o){super(e,t,o,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function sn(n){let e,t;return(e=n.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=n.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=n.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),!!t&&"#"+t}const oo={isPrimitive:!0,match:n=>typeof n=="string",fromHexString:sn,toHexString:sn},at={isPrimitive:!0,match:n=>typeof n=="number",fromHexString:n=>parseInt(n.substring(1),16),toHexString:n=>"#"+n.toString(16).padStart(6,0)},so={isPrimitive:!1,match:Array.isArray,fromHexString(n,e,t=1){const o=at.fromHexString(n);e[0]=(o>>16&255)/255*t,e[1]=(o>>8&255)/255*t,e[2]=(255&o)/255*t},toHexString:([n,e,t],o=1)=>at.toHexString(n*(o=255/o)<<16^e*o<<8^t*o<<0)},io={isPrimitive:!1,match:n=>Object(n)===n,fromHexString(n,e,t=1){const o=at.fromHexString(n);e.r=(o>>16&255)/255*t,e.g=(o>>8&255)/255*t,e.b=(255&o)/255*t},toHexString:({r:n,g:e,b:t},o=1)=>at.toHexString(n*(o=255/o)<<16^e*o<<8^t*o<<0)},ao=[oo,at,so,io];class lo extends we{constructor(e,t,o,r){var s;super(e,t,o,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=(s=this.initialValue,ao.find(i=>i.match(s))),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const i=sn(this.$text.value);i&&this._setValueFromHexString(i)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class Xt extends we{constructor(e,t,o){super(e,t,o,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",r=>{r.preventDefault(),this.getValue().call(this.object)}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class co extends we{constructor(e,t,o,r,s,i){super(e,t,o,"number"),this._initInput(),this.min(r),this.max(s);const l=i!==void 0;this.step(l?i:this._getImplicitStep(),l),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=100*t+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$disable=this.$input;const e=a=>{const m=parseFloat(this.$input.value);isNaN(m)||(this._snapClampSetValue(m+a),this.$input.value=this.getValue())};let t,o,r,s,i,l=!1;const c=a=>{if(l){const m=a.clientX-t,f=a.clientY-o;Math.abs(f)>5?(a.preventDefault(),this.$input.blur(),l=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(m)>5&&v()}if(!l){const m=a.clientY-r;i-=m*this._step*this._arrowKeyMultiplier(a),s+i>this._max?i=this._max-s:s+i<this._min&&(i=this._min-s),this._snapClampSetValue(s+i)}r=a.clientY},v=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",c),window.removeEventListener("mouseup",v)};this.$input.addEventListener("input",()=>{let a=parseFloat(this.$input.value);isNaN(a)||(this._stepExplicit&&(a=this._snap(a)),this.setValue(this._clamp(a)))}),this.$input.addEventListener("keydown",a=>{a.code==="Enter"&&this.$input.blur(),a.code==="ArrowUp"&&(a.preventDefault(),e(this._step*this._arrowKeyMultiplier(a))),a.code==="ArrowDown"&&(a.preventDefault(),e(this._step*this._arrowKeyMultiplier(a)*-1))}),this.$input.addEventListener("wheel",a=>{this._inputFocused&&(a.preventDefault(),e(this._step*this._normalizeMouseWheel(a)))},{passive:!1}),this.$input.addEventListener("mousedown",a=>{t=a.clientX,o=r=a.clientY,l=!0,s=this.getValue(),i=0,window.addEventListener("mousemove",c),window.addEventListener("mouseup",v)}),this.$input.addEventListener("focus",()=>{this._inputFocused=!0}),this.$input.addEventListener("blur",()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=f=>{const b=this.$slider.getBoundingClientRect();let z=(x=f,w=b.left,L=b.right,$=this._min,R=this._max,(x-w)/(L-w)*(R-$)+$);var x,w,L,$,R;this._snapClampSetValue(z)},t=f=>{e(f.clientX)},o=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",t),window.removeEventListener("mouseup",o)};let r,s,i=!1;const l=f=>{f.preventDefault(),this._setDraggingStyle(!0),e(f.touches[0].clientX),i=!1},c=f=>{if(i){const b=f.touches[0].clientX-r,z=f.touches[0].clientY-s;Math.abs(b)>Math.abs(z)?l(f):(window.removeEventListener("touchmove",c),window.removeEventListener("touchend",v))}else f.preventDefault(),e(f.touches[0].clientX)},v=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",c),window.removeEventListener("touchend",v)},a=this._callOnFinishChange.bind(this);let m;this.$slider.addEventListener("mousedown",f=>{this._setDraggingStyle(!0),e(f.clientX),window.addEventListener("mousemove",t),window.addEventListener("mouseup",o)}),this.$slider.addEventListener("touchstart",f=>{f.touches.length>1||(this._hasScrollBar?(r=f.touches[0].clientX,s=f.touches[0].clientY,i=!0):l(f),window.addEventListener("touchmove",c,{passive:!1}),window.addEventListener("touchend",v))},{passive:!1}),this.$slider.addEventListener("wheel",f=>{if(Math.abs(f.deltaX)<Math.abs(f.deltaY)&&this._hasScrollBar)return;f.preventDefault();const b=this._normalizeMouseWheel(f)*this._step;this._snapClampSetValue(this.getValue()+b),this.$input.value=this.getValue(),clearTimeout(m),m=setTimeout(a,400)},{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle("lil-gui-"+t,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:o}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,o=-e.wheelDelta/120,o*=this._stepExplicit?1:10),t+-o}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){const t=Math.round(e/this._step)*this._step;return parseFloat(t.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class ho extends we{constructor(e,t,o,r){super(e,t,o,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this._values=Array.isArray(r)?r:Object.values(r),this._names=Array.isArray(r)?r:Object.keys(r),this._names.forEach(s=>{const i=document.createElement("option");i.innerHTML=s,this.$select.appendChild(i)}),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.updateDisplay()}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.innerHTML=t===-1?e:this._names[t],this}}class uo extends we{constructor(e,t,o){super(e,t,o,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",r=>{r.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}let Xn=!1;class dn{constructor({parent:e,autoPlace:t=e===void 0,container:o,width:r,title:s="Controls",injectStyles:i=!0,touchStyles:l=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("div"),this.$title.classList.add("title"),this.$title.setAttribute("role","button"),this.$title.setAttribute("aria-expanded",!0),this.$title.setAttribute("tabindex",0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("keydown",c=>{c.code!=="Enter"&&c.code!=="Space"||(c.preventDefault(),this.$title.click())}),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),l&&this.domElement.classList.add("allow-touch-styles"),this.parent)return this.parent.children.push(this),this.parent.folders.push(this),void this.parent.$children.appendChild(this.domElement);this.domElement.classList.add("root"),!Xn&&i&&((function(c){const v=document.createElement("style");v.innerHTML=c;const a=document.querySelector("head link[rel=stylesheet], head style");a?document.head.insertBefore(v,a):document.head.appendChild(v)})('.lil-gui{--background-color:#1f1f1f;--text-color:#ebebeb;--title-background-color:#111;--title-text-color:#ebebeb;--widget-color:#424242;--hover-color:#4f4f4f;--focus-color:#595959;--number-color:#2cc9ff;--string-color:#a2db3c;--font-size:11px;--input-font-size:11px;--font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;--font-family-mono:Menlo,Monaco,Consolas,"Droid Sans Mono",monospace;--padding:4px;--spacing:4px;--widget-height:20px;--name-width:45%;--slider-knob-width:2px;--slider-input-width:27%;--color-input-width:27%;--slider-input-min-width:45px;--color-input-min-width:45px;--folder-indent:7px;--widget-padding:0 0 0 3px;--widget-border-radius:2px;--checkbox-size:calc(var(--widget-height)*0.75);--scrollbar-width:5px;background-color:var(--background-color);color:var(--text-color);font-family:var(--font-family);font-size:var(--font-size);font-style:normal;font-weight:400;line-height:1;text-align:left;touch-action:manipulation;user-select:none;-webkit-user-select:none}.lil-gui,.lil-gui *{box-sizing:border-box;margin:0;padding:0}.lil-gui.root{display:flex;flex-direction:column;width:var(--width,245px)}.lil-gui.root>.title{background:var(--title-background-color);color:var(--title-text-color)}.lil-gui.root>.children{overflow-x:hidden;overflow-y:auto}.lil-gui.root>.children::-webkit-scrollbar{background:var(--background-color);height:var(--scrollbar-width);width:var(--scrollbar-width)}.lil-gui.root>.children::-webkit-scrollbar-thumb{background:var(--focus-color);border-radius:var(--scrollbar-width)}.lil-gui.force-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}.lil-gui.autoPlace{max-height:100%;position:fixed;right:15px;top:0;z-index:1001}.lil-gui .controller{align-items:center;display:flex;margin:var(--spacing) 0;padding:0 var(--padding)}.lil-gui .controller.disabled{opacity:.5}.lil-gui .controller.disabled,.lil-gui .controller.disabled *{pointer-events:none!important}.lil-gui .controller>.name{flex-shrink:0;line-height:var(--widget-height);min-width:var(--name-width);padding-right:var(--spacing);white-space:pre}.lil-gui .controller .widget{align-items:center;display:flex;min-height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.string input{color:var(--string-color)}.lil-gui .controller.boolean .widget{cursor:pointer}.lil-gui .controller.color .display{border-radius:var(--widget-border-radius);height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.color input[type=color]{cursor:pointer;height:100%;opacity:0;width:100%}.lil-gui .controller.color input[type=text]{flex-shrink:0;font-family:var(--font-family-mono);margin-left:var(--spacing);min-width:var(--color-input-min-width);width:var(--color-input-width)}.lil-gui .controller.option select{max-width:100%;opacity:0;position:absolute;width:100%}.lil-gui .controller.option .display{background:var(--widget-color);border-radius:var(--widget-border-radius);height:var(--widget-height);line-height:var(--widget-height);max-width:100%;overflow:hidden;padding-left:.55em;padding-right:1.75em;pointer-events:none;position:relative;word-break:break-all}.lil-gui .controller.option .display.active{background:var(--focus-color)}.lil-gui .controller.option .display:after{bottom:0;content:"↕";font-family:lil-gui;padding-right:.375em;position:absolute;right:0;top:0}.lil-gui .controller.option .widget,.lil-gui .controller.option select{cursor:pointer}.lil-gui .controller.number input{color:var(--number-color)}.lil-gui .controller.number.hasSlider input{flex-shrink:0;margin-left:var(--spacing);min-width:var(--slider-input-min-width);width:var(--slider-input-width)}.lil-gui .controller.number .slider{background-color:var(--widget-color);border-radius:var(--widget-border-radius);cursor:ew-resize;height:var(--widget-height);overflow:hidden;padding-right:var(--slider-knob-width);touch-action:pan-y;width:100%}.lil-gui .controller.number .slider.active{background-color:var(--focus-color)}.lil-gui .controller.number .slider.active .fill{opacity:.95}.lil-gui .controller.number .fill{border-right:var(--slider-knob-width) solid var(--number-color);box-sizing:content-box;height:100%}.lil-gui-dragging .lil-gui{--hover-color:var(--widget-color)}.lil-gui-dragging *{cursor:ew-resize!important}.lil-gui-dragging.lil-gui-vertical *{cursor:ns-resize!important}.lil-gui .title{--title-height:calc(var(--widget-height) + var(--spacing)*1.25);-webkit-tap-highlight-color:transparent;text-decoration-skip:objects;cursor:pointer;font-weight:600;height:var(--title-height);line-height:calc(var(--title-height) - 4px);outline:none;padding:0 var(--padding)}.lil-gui .title:before{content:"▾";display:inline-block;font-family:lil-gui;padding-right:2px}.lil-gui .title:active{background:var(--title-background-color);opacity:.75}.lil-gui.root>.title:focus{text-decoration:none!important}.lil-gui.closed>.title:before{content:"▸"}.lil-gui.closed>.children{opacity:0;transform:translateY(-7px)}.lil-gui.closed:not(.transition)>.children{display:none}.lil-gui.transition>.children{overflow:hidden;pointer-events:none;transition-duration:.3s;transition-property:height,opacity,transform;transition-timing-function:cubic-bezier(.2,.6,.35,1)}.lil-gui .children:empty:before{content:"Empty";display:block;font-style:italic;height:var(--widget-height);line-height:var(--widget-height);margin:var(--spacing) 0;opacity:.5;padding:0 var(--padding)}.lil-gui.root>.children>.lil-gui>.title{border-width:0;border-bottom:1px solid var(--widget-color);border-left:0 solid var(--widget-color);border-right:0 solid var(--widget-color);border-top:1px solid var(--widget-color);transition:border-color .3s}.lil-gui.root>.children>.lil-gui.closed>.title{border-bottom-color:transparent}.lil-gui+.controller{border-top:1px solid var(--widget-color);margin-top:0;padding-top:var(--spacing)}.lil-gui .lil-gui .lil-gui>.title{border:none}.lil-gui .lil-gui .lil-gui>.children{border:none;border-left:2px solid var(--widget-color);margin-left:var(--folder-indent)}.lil-gui .lil-gui .controller{border:none}.lil-gui input{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:0;border-radius:var(--widget-border-radius);color:var(--text-color);font-family:var(--font-family);font-size:var(--input-font-size);height:var(--widget-height);outline:none;width:100%}.lil-gui input:disabled{opacity:1}.lil-gui input[type=number],.lil-gui input[type=text]{padding:var(--widget-padding)}.lil-gui input[type=number]:focus,.lil-gui input[type=text]:focus{background:var(--focus-color)}.lil-gui input::-webkit-inner-spin-button,.lil-gui input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.lil-gui input[type=number]{-moz-appearance:textfield}.lil-gui input[type=checkbox]{appearance:none;-webkit-appearance:none;border-radius:var(--widget-border-radius);cursor:pointer;height:var(--checkbox-size);text-align:center;width:var(--checkbox-size)}.lil-gui input[type=checkbox]:checked:before{content:"✓";font-family:lil-gui;font-size:var(--checkbox-size);line-height:var(--checkbox-size)}.lil-gui button{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:1px solid var(--widget-color);border-radius:var(--widget-border-radius);color:var(--text-color);cursor:pointer;font-family:var(--font-family);font-size:var(--font-size);height:var(--widget-height);line-height:calc(var(--widget-height) - 4px);outline:none;text-align:center;text-transform:none;width:100%}.lil-gui button:active{background:var(--focus-color)}@font-face{font-family:lil-gui;src:url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff")}@media (pointer:coarse){.lil-gui.allow-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}}@media (hover:hover){.lil-gui .controller.color .display:hover:before{border:1px solid #fff9;border-radius:var(--widget-border-radius);bottom:0;content:" ";display:block;left:0;position:absolute;right:0;top:0}.lil-gui .controller.option .display.focus{background:var(--focus-color)}.lil-gui .controller.option .widget:hover .display{background:var(--hover-color)}.lil-gui .controller.number .slider:hover{background-color:var(--hover-color)}body:not(.lil-gui-dragging) .lil-gui .title:hover{background:var(--title-background-color);opacity:.85}.lil-gui .title:focus{text-decoration:underline var(--focus-color)}.lil-gui input:hover{background:var(--hover-color)}.lil-gui input:active{background:var(--focus-color)}.lil-gui input[type=checkbox]:focus{box-shadow:inset 0 0 0 1px var(--focus-color)}.lil-gui button:hover{background:var(--hover-color);border-color:var(--hover-color)}.lil-gui button:focus{border-color:var(--focus-color)}}'),Xn=!0),o?o.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty("--width",r+"px"),this.domElement.addEventListener("keydown",c=>c.stopPropagation()),this.domElement.addEventListener("keyup",c=>c.stopPropagation())}add(e,t,o,r,s){if(Object(o)===o)return new ho(this,e,t,o);const i=e[t];switch(typeof i){case"number":return new co(this,e,t,o,r,s);case"boolean":return new ro(this,e,t);case"string":return new uo(this,e,t);case"function":return new Xt(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,i)}addColor(e,t,o=1){return new lo(this,e,t,o)}addFolder(e){return new dn({parent:this,title:e})}load(e,t=!0){return e.controllers&&this.controllers.forEach(o=>{o instanceof Xt||o._name in e.controllers&&o.load(e.controllers[o._name])}),t&&e.folders&&this.folders.forEach(o=>{o._title in e.folders&&o.load(e.folders[o._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(o=>{if(!(o instanceof Xt)){if(o._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${o._name}"`);t.controllers[o._name]=o.save()}}),e&&this.folders.forEach(o=>{if(o._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${o._title}"`);t.folders[o._title]=o.save()}),t}open(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const o=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",o))};this.$children.addEventListener("transitionend",o);const r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=r+"px"})}),this}title(e){return this._title=e,this.$title.innerHTML=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(t=>t.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}var it=function(){var n=0,e=document.createElement("div");e.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",e.addEventListener("click",function(a){a.preventDefault(),o(++n%e.children.length)},!1);function t(a){return e.appendChild(a.dom),a}function o(a){for(var m=0;m<e.children.length;m++)e.children[m].style.display=m===a?"block":"none";n=a}var r=(performance||Date).now(),s=r,i=0,l=t(new it.Panel("FPS","#0ff","#002")),c=t(new it.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var v=t(new it.Panel("MB","#f08","#201"));return o(0),{REVISION:16,dom:e,addPanel:t,showPanel:o,begin:function(){r=(performance||Date).now()},end:function(){i++;var a=(performance||Date).now();if(c.update(a-r,200),a>=s+1e3&&(l.update(i*1e3/(a-s),100),s=a,i=0,v)){var m=performance.memory;v.update(m.usedJSHeapSize/1048576,m.jsHeapSizeLimit/1048576)}return a},update:function(){r=this.end()},domElement:e,setMode:o}};it.Panel=function(n,e,t){var o=1/0,r=0,s=Math.round,i=s(window.devicePixelRatio||1),l=80*i,c=48*i,v=3*i,a=2*i,m=3*i,f=15*i,b=74*i,z=30*i,x=document.createElement("canvas");x.width=l,x.height=c,x.style.cssText="width:80px;height:48px";var w=x.getContext("2d");return w.font="bold "+9*i+"px Helvetica,Arial,sans-serif",w.textBaseline="top",w.fillStyle=t,w.fillRect(0,0,l,c),w.fillStyle=e,w.fillText(n,v,a),w.fillRect(m,f,b,z),w.fillStyle=t,w.globalAlpha=.9,w.fillRect(m,f,b,z),{dom:x,update:function(L,$){o=Math.min(o,L),r=Math.max(r,L),w.fillStyle=t,w.globalAlpha=1,w.fillRect(0,0,l,f),w.fillStyle=e,w.fillText(s(L)+" "+n+" ("+s(o)+"-"+s(r)+")",v,a),w.drawImage(x,m+i,f,b-i,z,m,f,b-i,z),w.fillRect(m+b-i,f,i,z),w.fillStyle=t,w.globalAlpha=.9,w.fillRect(m+b-i,f,i,s((1-L/$)*z))}}};const dr="187",fo="",ge="srgb",Kn="srgb-linear",Zn="linear",Kt="srgb",Jn={};function po(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=po(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Zt(...n){const e=n.join(" ");e in Jn||(Jn[e]=!0,je(...n))}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function mo(n,e){return(n%e+e)%e}function Jt(n,e,t){return(1-t)*n+t*e}const fn=class fn{constructor(e,t,o,r,s,i,l,c,v){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,o,r,s,i,l,c,v)}set(e,t,o,r,s,i,l,c,v){const a=this.elements;return a[0]=e,a[1]=r,a[2]=l,a[3]=t,a[4]=s,a[5]=c,a[6]=o,a[7]=i,a[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,o=e.elements;return t[0]=o[0],t[1]=o[1],t[2]=o[2],t[3]=o[3],t[4]=o[4],t[5]=o[5],t[6]=o[6],t[7]=o[7],t[8]=o[8],this}extractBasis(e,t,o){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const o=e.elements,r=t.elements,s=this.elements,i=o[0],l=o[3],c=o[6],v=o[1],a=o[4],m=o[7],f=o[2],b=o[5],z=o[8],x=r[0],w=r[3],L=r[6],$=r[1],R=r[4],D=r[7],Z=r[2],P=r[5],E=r[8];return s[0]=i*x+l*$+c*Z,s[3]=i*w+l*R+c*P,s[6]=i*L+l*D+c*E,s[1]=v*x+a*$+m*Z,s[4]=v*w+a*R+m*P,s[7]=v*L+a*D+m*E,s[2]=f*x+b*$+z*Z,s[5]=f*w+b*R+z*P,s[8]=f*L+b*D+z*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],o=e[1],r=e[2],s=e[3],i=e[4],l=e[5],c=e[6],v=e[7],a=e[8];return t*i*a-t*l*v-o*s*a+o*l*c+r*s*v-r*i*c}invert(){const e=this.elements,t=e[0],o=e[1],r=e[2],s=e[3],i=e[4],l=e[5],c=e[6],v=e[7],a=e[8],m=a*i-l*v,f=l*c-a*s,b=v*s-i*c,z=t*m+o*f+r*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/z;return e[0]=m*x,e[1]=(r*v-a*o)*x,e[2]=(l*o-r*i)*x,e[3]=f*x,e[4]=(a*t-r*c)*x,e[5]=(r*s-l*t)*x,e[6]=b*x,e[7]=(o*c-v*t)*x,e[8]=(i*t-o*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,o,r,s,i,l){const c=Math.cos(s),v=Math.sin(s);return this.set(o*c,o*v,-o*(c*i+v*l)+i+e,-r*v,r*c,-r*(-v*i+c*l)+l+t,0,0,1),this}scale(e,t){return Zt("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qt.makeScale(e,t)),this}rotate(e){return Zt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qt.makeRotation(-e)),this}translate(e,t){return Zt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),o=Math.sin(e);return this.set(t,-o,0,o,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,o=e.elements;for(let r=0;r<9;r++)if(t[r]!==o[r])return!1;return!0}fromArray(e,t=0){for(let o=0;o<9;o++)this.elements[o]=e[o+t];return this}toArray(e=[],t=0){const o=this.elements;return e[t]=o[0],e[t+1]=o[1],e[t+2]=o[2],e[t+3]=o[3],e[t+4]=o[4],e[t+5]=o[5],e[t+6]=o[6],e[t+7]=o[7],e[t+8]=o[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fn.prototype.isMatrix3=!0;let De=fn;const Qt=new De,Qn=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),er=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function go(){const n={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(r,s,i){return this.enabled===!1||s===i||!s||!i||(this.spaces[s].transfer===Kt&&(r.r=Xe(r.r),r.g=Xe(r.g),r.b=Xe(r.b)),this.spaces[s].primaries!==this.spaces[i].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Kt&&(r.r=Ke(r.r),r.g=Ke(r.g),r.b=Ke(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fo?Zn:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,i){return r.copy(this.spaces[i].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],o=[.3127,.329];return n.define({[Kn]:{primaries:e,whitePoint:o,transfer:Zn,toXYZ:Qn,fromXYZ:er,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:e,whitePoint:o,transfer:Kt,toXYZ:Qn,fromXYZ:er,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),n}const pe=go();function Xe(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ke(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const hr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Me={h:0,s:0,l:0},wt={h:0,s:0,l:0};function en(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class hn{constructor(e,t,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,o)}set(e,t,o){if(t===void 0&&o===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,o);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ge){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pe.colorSpaceToWorking(this,t),this}setRGB(e,t,o,r=pe.workingColorSpace){return this.r=e,this.g=t,this.b=o,pe.colorSpaceToWorking(this,r),this}setHSL(e,t,o,r=pe.workingColorSpace){if(e=mo(e,1),t=rt(t,0,1),o=rt(o,0,1),t===0)this.r=this.g=this.b=o;else{const s=o<=.5?o*(1+t):o+t-o*t,i=2*o-s;this.r=en(i,s,e+1/3),this.g=en(i,s,e),this.b=en(i,s,e-1/3)}return pe.colorSpaceToWorking(this,r),this}setStyle(e,t=ge){function o(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const i=r[1],l=r[2];switch(i){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return o(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return o(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return o(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],i=s.length;if(i===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ge){const o=hr[e.toLowerCase()];return o!==void 0?this.setHex(o,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xe(e.r),this.g=Xe(e.g),this.b=Xe(e.b),this}copyLinearToSRGB(e){return this.r=Ke(e.r),this.g=Ke(e.g),this.b=Ke(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ge){return pe.workingToColorSpace(ne.copy(this),e),Math.round(rt(ne.r*255,0,255))*65536+Math.round(rt(ne.g*255,0,255))*256+Math.round(rt(ne.b*255,0,255))}getHexString(e=ge){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pe.workingColorSpace){pe.workingToColorSpace(ne.copy(this),t);const o=ne.r,r=ne.g,s=ne.b,i=Math.max(o,r,s),l=Math.min(o,r,s);let c,v;const a=(l+i)/2;if(l===i)c=0,v=0;else{const m=i-l;switch(v=a<=.5?m/(i+l):m/(2-i-l),i){case o:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-o)/m+2;break;case s:c=(o-r)/m+4;break}c/=6}return e.h=c,e.s=v,e.l=a,e}getRGB(e,t=pe.workingColorSpace){return pe.workingToColorSpace(ne.copy(this),t),e.r=ne.r,e.g=ne.g,e.b=ne.b,e}getStyle(e=ge){pe.workingToColorSpace(ne.copy(this),e);const t=ne.r,o=ne.g,r=ne.b;return e!==ge?`color(${e} ${t.toFixed(3)} ${o.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(o*255)},${Math.round(r*255)})`}offsetHSL(e,t,o){return this.getHSL(Me),this.setHSL(Me.h+e,Me.s+t,Me.l+o)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,o){return this.r=e.r+(t.r-e.r)*o,this.g=e.g+(t.g-e.g)*o,this.b=e.b+(t.b-e.b)*o,this}lerpHSL(e,t){this.getHSL(Me),e.getHSL(wt);const o=Jt(Me.h,wt.h,t),r=Jt(Me.s,wt.s,t),s=Jt(Me.l,wt.l,t);return this.setHSL(o,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,o=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*o+s[6]*r,this.g=s[1]*t+s[4]*o+s[7]*r,this.b=s[2]*t+s[5]*o+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ne=new hn;hn.NAMES=hr;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dr}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dr);const vo=new De;vo.set(-1,0,0,0,1,0,0,0,1);const xo=new De;xo.set(-1,0,0,0,1,0,0,0,1);const wo={scene:"far",layout:4,mirrors:32,doorWide:4.2,doorTall:8.5,eye:2.3,oasisFar:440,lane:30,rocks:0,rockSize:1},Ee=8,ur=.25,fr=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},un=n=>[Math.sin(n),Math.cos(n)];function yo(n){const e=[];for(let c=1;c<n.length-2;c++){const[v,a,m,f]=[n[c-1],n[c],n[c+1],n[c+2]];for(let b=0;b<256;b++){const z=b/256,x=w=>.5*(2*a[w]+(m[w]-v[w])*z+(2*v[w]-5*a[w]+4*m[w]-f[w])*z*z+(3*a[w]-v[w]-3*m[w]+f[w])*z*z*z);e.push([x(0),x(1)])}}e.push(n[n.length-2]);const t=[0];for(let c=1;c<e.length;c++)t.push(t[c-1]+Math.hypot(e[c][0]-e[c-1][0],e[c][1]-e[c-1][1]));const o=t[t.length-1],r=Math.round(o/ur),s=new Float64Array(r+1),i=new Float64Array(r+1);let l=0;for(let c=0;c<=r;c++){const v=c/r*o;for(;l<t.length-2&&t[l+1]<v;)l++;const a=Math.min(1,Math.max(0,(v-t[l])/(t[l+1]-t[l]||1)));s[c]=e[l][0]+(e[l+1][0]-e[l][0])*a,i[c]=e[l][1]+(e[l+1][1]-e[l][1])*a}return{x:s,z:i,length:o}}function bo(n){const e=[0];for(let l=1;l<n.length;l++)e.push(e[l-1]+Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));const t=e[e.length-1],o=Math.round(t/ur),r=new Float64Array(o+1),s=new Float64Array(o+1);let i=0;for(let l=0;l<=o;l++){const c=l/o*t;for(;i<e.length-2&&e[i+1]<c;)i++;const v=Math.min(1,Math.max(0,(c-e[i])/(e[i+1]-e[i]||1)));r[l]=n[i][0]+(n[i+1][0]-n[i][0])*v,s[l]=n[i][1]+(n[i+1][1]-n[i][1])*v}return{x:r,z:s,length:t}}function ko(n,e,t){const o=n.length,r=(a,m)=>[a[0]-m[0],a[1]-m[1]],s=a=>Math.hypot(a[0],a[1]),i=a=>[a[0]/(s(a)||1),a[1]/(s(a)||1)],l=[],c=[];for(let a=0;a<o;a++){if(a===0||a===o-1){l.push(i(a===0?e:t)),c.push(0);continue}const[m,f,b]=[n[a-1],n[a],n[a+1]];l.push(i(r(b,m)));const z=r(f,m),x=r(b,f),w=r(b,m);c.push(2*(z[0]*x[1]-z[1]*x[0])/(s(z)*s(x)*s(w)||1))}const v=[];for(let a=0;a<o-1;a++){const[m,f]=[n[a],n[a+1]],b=s(r(f,m)),z=[l[a][0]*b,l[a][1]*b],x=[l[a+1][0]*b,l[a+1][1]*b],w=R=>[-R[1],R[0]],L=[w(l[a])[0]*c[a]*b*b,w(l[a])[1]*c[a]*b*b],$=[w(l[a+1])[0]*c[a+1]*b*b,w(l[a+1])[1]*c[a+1]*b*b];for(let R=0;R<512;R++){const D=R/512,[Z,P,E,C]=[D*D,D**3,D**4,D**5],B=1-10*P+15*E-6*C,q=D-6*P+8*E-3*C,Q=.5*Z-1.5*P+1.5*E-.5*C,X=.5*P-E+.5*C,oe=-4*P+7*E-3*C,xe=10*P-15*E+6*C;v.push([0,1].map(te=>B*m[te]+q*z[te]+Q*L[te]+X*$[te]+oe*x[te]+xe*f[te]))}}return v.push(n[o-1]),v}function pr(n,e,t,o){const r=n[e],s=un(r.face+Math.PI),i=[0,2*o],l=[r.x-2*o*s[0],r.z-2*o*s[1]],c=(f,b)=>Array.from({length:64},(z,x)=>[f[0]+(b[0]-f[0])*x/64,f[1]+(b[1]-f[1])*x/64]),v=[...c([0,0],i),...ko([i,...t,l],[0,1],s).slice(0,-1),...c(l,[r.x,r.z]),[r.x,r.z]],a=bo(v),m=yo([[0,-o],[0,0],[0,o],[0,2*o],...t,l,[r.x-o*s[0],r.z-o*s[1]],[r.x,r.z],[r.x+o*s[0],r.z+o*s[1]]]);return{door:e,x:a.x,z:a.z,y:new Float64Array(a.x.length),step:a.length/(a.x.length-1),length:a.length,guide:{...m,step:m.length/(m.x.length-1)}}}function tr(n){if(n.scene==="garden")return Po(n);const e=[],t=(x,w,L)=>e.push({x,z:w,face:L+Math.PI,w:n.doorWide,h:n.doorTall,door:!0,ground:0,bottom:0})-1,o=t(31,104,.52),r=t(-27,124,-.42),s=t(6,176,.14),i=(x,w)=>pr(e,x,w,Ee),l=[i(o,[[-5,44],[3,70]]),i(s,[[4,46],[-7,88],[-3,128]]),i(r,[[5,42],[0,76]])],c=l.map(x=>x.guide),v=fr(n.layout*7919+13),a=(x,w,L)=>{for(const $ of c)for(let R=0;R<$.x.length;R+=8)if(Math.hypot($.x[R]-x,$.z[R]-w)<L)return!1;return!0};let m=0;for(;e.length<3+n.mirrors&&m++<4e3;){const x=-60+460*Math.pow(v(),1.25),L=(v()<.5?-1:1)*(9+85*Math.pow(v(),1.6)),$=1.8+1.9*v(),R=$*(2.2+1.2*v()),D=(v()-.5)*1.3;if(Math.hypot(L,x)<22||x>150&&Math.abs(L)<11||!a(L,x,9)||e.some(P=>Math.hypot(P.x-L,P.z-x)<(P.door?16:13)))continue;const Z=Math.atan2(-L,-70)+D;e.push({x:L,z:x,face:Z,w:$,h:R,door:!1,ground:0,bottom:0})}const f={x:0,z:n.oasisFar,ground:0},b=[[0,-160,0,n.oasisFar+40,n.lane,55,1,0,.93,0,0,-160],[f.x,f.z,f.x,f.z+1,90,110,1,1,1,0,f.x,f.z]],z=b.length;b.push([0,-2*Ee,0,2.5*Ee,9,18,0,0,1,0,0,-2*Ee]);for(const x of e){if(!x.door)continue;const w=un(x.face+Math.PI),L=[x.x-2.5*Ee*w[0],x.z-2.5*Ee*w[1]];b.push([...L,x.x+2*w[0],x.z+2*w[1],8,16,0,0,1,0,...L])}return{glasses:e,laps:l,pads:b,wide:z,length:l.reduce((x,w)=>x+w.length,0),startGround:0,oasis:f,rocks:[],lead:Ee,ride:{reach:5,soft:3,level:2*Ee,ease:24}}}function Ao(n,e){const[t,o,r]=[.75+.5*n(),.5+.3*n(),.75+.5*n()],s=n()*Math.PI,[i,l]=[Math.cos(s),Math.sin(s)],c=[];for(let v=0;v<16;v++){const a=1-2*(v+.5)/16,m=v*2.39996+s,f=Math.sqrt(1-a*a);let b=[f*Math.cos(m)+.7*(n()-.5),a+.7*(n()-.5),f*Math.sin(m)+.7*(n()-.5)];const z=Math.hypot(b[0],b[1],b[2]);b=b.map($=>$/z);const[x,w]=[b[0]*i+b[2]*l,-b[0]*l+b[2]*i],L=Math.hypot(t*x,o*b[1],r*w)*e*(.7+.3*n());c.push(b[0],b[1],b[2],L)}return{faces:c,round:e*Math.max(t,r)*1.12}}function Po(n){const t=[],o=(P,E,C)=>t.push({x:P,z:E,face:C+Math.PI,w:n.doorWide,h:n.doorTall,door:!0,ground:0,bottom:0})-1,r=o(12.5,43,.46),s=o(-11.5,50,-.4),i=o(2.5,68,.1),l=(P,E)=>pr(t,P,E,5),c=[l(r,[[-3.5,20]]),l(i,[[4,20],[-5,36],[-1.5,50]]),l(s,[[4.5,19],[1,32]])],v=c.map(P=>P.guide),a=fr(n.layout*7919+131),m=(P,E)=>{let C=1e9;for(const B of v)for(let q=0;q<B.x.length;q+=4)C=Math.min(C,Math.hypot(B.x[q]-P,B.z[q]-E));return C},f=(P,E)=>{const C=v[Math.floor(a()*v.length)],B=1+Math.floor(a()*(C.x.length-2)),q=[C.x[B+1]-C.x[B-1],C.z[B+1]-C.z[B-1]],Q=Math.hypot(q[0],q[1])||1,X=(a()<.5?-1:1)*(P+(E-P)*Math.pow(a(),1.4)),[oe,xe]=[C.x[B]+X*q[1]/Q,C.z[B]-X*q[0]/Q],te=Math.max(0,B-40);return[oe,xe,Math.atan2(C.x[te]-oe,C.z[te]-xe)]},b=(P,E,C,B)=>m(P,E)>=2+C/2&&Math.hypot(P,E)>=6&&!(E>60&&Math.abs(P-2)<4.5)&&!t.some(q=>Math.hypot(q.x-P,q.z-E)<(q.door?6.5:B)),z=()=>{const P=.9+1.5*a();return[P,Math.min(7.5,P*(2.3+1.6*a()))]};for(const P of v){let E=a()<.5?-1:1;for(let C=9+4*a();C<P.length-7&&t.length<3+n.mirrors;C+=5.5+4*a()){const B=Math.min(P.x.length-2,Math.round(C/P.step)),q=[P.x[B+1]-P.x[B-1],P.z[B+1]-P.z[B-1]],Q=Math.hypot(q[0],q[1])||1,[X,oe]=z();E=a()<.25?E:-E;const xe=E*(2.1+X/2+2.6*a()*a()),[te,Ge]=[P.x[B]+xe*q[1]/Q,P.z[B]-xe*q[0]/Q];if(!b(te,Ge,X,3.4))continue;const Ze=Math.max(0,B-36);t.push({x:te,z:Ge,face:Math.atan2(P.x[Ze]-te,P.z[Ze]-Ge)+(a()-.5)*1.3,w:X,h:oe,door:!1,ground:0,bottom:0})}}let x=0;for(;t.length<3+n.mirrors&&x++<8e3;){const[P,E]=z();let[C,B,q]=f(5,18);a()<.4&&(C=(a()<.5?-1:1)*(5+24*a()),B=-30+160*a(),q=Math.atan2(-C,-25)),b(C,B,P,4.2)&&t.push({x:C,z:B,face:q+(a()-.5)*1.5,w:P,h:E,door:!1,ground:0,bottom:0})}const w=[],L=(P,E,C)=>w.length>=n.rocks||m(P,E)<1.7+1.1*C||Math.hypot(P,E)<5+C||t.some(B=>Math.hypot(B.x-P,B.z-E)<(B.door?4.5:B.w/2+.4)+C)||w.some(B=>Math.hypot(B.x-P,B.z-E)<.75*(B.r+C))?!1:(w.push({x:P,z:E,r:C,...Ao(a,C),sunk:.1+.3*a(),tone:.75+.5*a(),y:0}),!0);for(x=0;w.length<n.rocks&&x++<4e3;){const[P,E]=a()<.75?f(2.5,13):[(a()-.5)*60,-25+150*a()],C=a()<.3,B=n.rockSize*(C?.7+.9*a():.16+.4*a());if(!(!L(P,E,B)||!C))for(let q=0,Q=2+Math.floor(a()*4);q<Q;q++){const[X,oe]=[a()*2*Math.PI,B*(.9+2.2*a())];L(P+Math.cos(X)*oe,E+Math.sin(X)*oe,n.rockSize*(.12+.35*a()))}}const $=w.splice(0);for(;$.length;){$.sort((E,C)=>E.z-C.z);const P=$.shift();$.sort((E,C)=>Math.hypot(E.x-P.x,E.z-P.z)-Math.hypot(C.x-P.x,C.z-P.z)),w.push(P,...$.splice(0,7))}const R={x:0,z:n.oasisFar,ground:0},D=[[0,-160,0,n.oasisFar+40,n.lane,42,1,0,.93,0,0,-160],[0,135,0,n.oasisFar+40,n.lane,40,1,0,.93,1,0,-160],[R.x,R.z,R.x,R.z+1,90,110,1,1,1,1,R.x,R.z]],Z=D.length;D.push([0,-1.5*5,0,1.5*5,3.2,7,0,0,1,1,0,0]);for(const P of t){if(!P.door)continue;const E=un(P.face+Math.PI);D.push([P.x-1.5*5*E[0],P.z-1.5*5*E[1],P.x+1.5*E[0],P.z+1.5*E[1],3.2,7,0,0,1,1,P.x,P.z])}return{glasses:t,laps:c,pads:D,wide:Z,length:c.reduce((P,E)=>P+E.length,0),startGround:0,oasis:R,rocks:w,lead:5,ride:{reach:1,soft:1.6,level:5,ease:10}}}function zo(n){const e=[0,0,n.oasis.x,n.oasis.z];for(const t of n.glasses){const o=[Math.cos(t.face),-Math.sin(t.face)];for(const r of[0,-1,1])e.push(t.x+r*o[0]*t.w/2,t.z+r*o[1]*t.w/2)}for(const t of n.laps)for(let o=0;o<t.x.length;o+=8)e.push(t.x[o],t.z[o]);for(const t of n.rocks)e.push(t.x,t.z);return e}function So(n,e,t){let o=0;n.startGround=t[o++],n.oasis.ground=t[o++];for(const r of n.glasses){const[s,i,l]=[t[o++],t[o++],t[o++]];r.ground=s,r.bottom=Math.min(s,i,l)-.25}for(const r of n.laps){const s=Math.ceil(r.x.length/8),i=[];for(let x=0;x<s;x++)i.push(t[o++]);const{reach:l,soft:c,level:v,ease:a}=n.ride,m=i.map((x,w)=>Math.max(...i.slice(Math.max(0,w-l),w+l+1))),f=Math.round(c*8/3),b=m.map((x,w)=>{let L=0,$=0;for(let R=-f;R<=f;R++){const D=Math.exp(-(R*R)/(2*c*c));L+=D*m[Math.min(s-1,Math.max(0,w+R))],$+=D}return L/$}),z=n.glasses[r.door].ground;for(let x=0;x<r.x.length;x++){const w=x*r.step,L=Math.min(s-2,Math.floor(x/8)),$=x/8-L,R=b[L]+(b[L+1]-b[L])*$,D=E=>{const C=Math.min(1,Math.max(0,E));return C*C*(3-2*C)},Z=D((w-v)/a),P=D((r.length-v-w)/a);r.y[x]=e.eye+(Z<1?n.startGround+(R-n.startGround)*Z:z+(R-z)*P)}}for(const r of n.rocks)r.y=t[o++]+r.sunk*r.r}function an(n,e,t){const o=n.glasses[e],r=-(o.face+Math.PI),[s,i]=[Math.cos(r),Math.sin(r)],[l,c]=[t[0]-o.x,t[2]-o.z];return[l*s+c*i,t[1]-o.ground+n.startGround,-l*i+c*s]}function Fo(n,e,t){const o=n.glasses[e],r=o.face+Math.PI,[s,i]=[Math.cos(r),Math.sin(r)];return[o.x+t[0]*s+t[2]*i,t[1]-n.startGround+o.ground,o.z-t[0]*i+t[2]*s]}function Te(n,e,t){const o=n.laps.length,r=n.laps[(e%o+o)%o];if(t>r.length)return Fo(n,r.door,Te(n,e+1,t-r.length));if(t<0){const l=n.laps[((e-1)%o+o)%o];return an(n,l.door,Te(n,e-1,l.length+t))}const s=Math.min(r.x.length-2,Math.floor(t/r.step)),i=t/r.step-s;return[r.x[s]+(r.x[s+1]-r.x[s])*i,r.y[s]+(r.y[s+1]-r.y[s])*i,r.z[s]+(r.z[s+1]-r.z[s])*i]}function Mo(n,e){let t=(e%1+1)%1*n.length;for(let o=0;o<n.laps.length;o++){if(t<n.laps[o].length-.002)return[o,t];t=Math.max(0,t-n.laps[o].length)}return[0,0]}const st=4096,yt=512,ve=st/300,Eo=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function ln(n,e,t,o,r,s,i,l){const[c,v]=[Math.sin(o),-Math.cos(o)],[a,m]=[e+c*r*.5,t+v*r*.5-r*.06],[f,b]=[e+c*r*.92,t+v*r*.92+r*s],z=w=>[(1-w)*(1-w)*e+2*w*(1-w)*a+w*w*f,(1-w)*(1-w)*t+2*w*(1-w)*m+w*w*b];n.strokeStyle=i,n.lineCap="round",n.lineWidth=1.5,n.beginPath(),n.moveTo(e,t),n.quadraticCurveTo(a,m,f,b),n.stroke(),n.lineWidth=1.05,n.beginPath();const x=Math.round(r/2.1);for(let w=2;w<=x;w++){const L=w/x,[$,R]=z(L),[D,Z]=z(Math.max(0,L-.03)),P=Math.hypot($-D,R-Z)||1,[E,C]=[($-D)/P,(R-Z)/P],B=.82*ve*Math.sin(Math.PI*Math.pow(L,.75))**.7*(.75+.5*l());for(const q of[-1,1]){const Q=.55+.25*l(),[X,oe]=[E*Q-q*C*(1-Q),C*Q+q*E*(1-Q)];n.moveTo($,R),n.lineTo($+X*B,R+oe*B+B*.45)}}n.stroke()}function Co(n,e,t,o,r,s){const[i,l]=[e+r,t-o],[c,v]=[e+r*.15,t-o*.55],a=Math.ceil(o/3);for(let z=0;z<a;z++){const[x,w]=[z/a,(z+1.3)/a],L=D=>[(1-D)*(1-D)*e+2*D*(1-D)*c+D*D*i,(1-D)*(1-D)*t+2*D*(1-D)*v+D*D*l],[$,R]=[L(x),L(Math.min(1,w))];n.strokeStyle=z%2?"#4a3626":"#5b4430",n.lineWidth=ve*(.52-.2*x),n.lineCap="butt",n.beginPath(),n.moveTo($[0],$[1]),n.lineTo(R[0],R[1]),n.stroke()}const m=20+Math.floor(s()*9),f=ve*(3.4+1.6*s())*Math.min(1,.55+o/(ve*22));for(let z=0;z<5;z++){const x=s()<.5?-1:1;ln(n,i,l+3,x*(1.9+.7*s()),f*(.6+.3*s()),.28,`hsl(${32+14*s()}, ${30+15*s()}%, ${22+8*s()}%)`,s)}const b=Array.from({length:m},(z,x)=>(x+.5)/m*2-1).sort(()=>s()-.5);for(const z of b){const x=z*1.85+(s()-.5)*.25,w=.1+.42*Math.abs(z)**1.5+.12*s();ln(n,i,l,x,f*(.8+.3*s()),w,`hsl(${78+26*s()}, ${34+20*s()}%, ${15+15*s()}%)`,s)}n.fillStyle="#3d2f20",n.beginPath(),n.arc(i,l+1,ve*.36,0,7),n.fill()}function To(n,e,t,o,r){for(let s=0;s<26;s++){const i=r()*2-1,l=r(),c=o*(.16+.2*r())*(1-.5*l);n.fillStyle=`hsl(${68+34*r()}, ${24+18*r()}%, ${14+12*r()+6*l}%)`,n.beginPath(),n.ellipse(e+i*o*.75*(1-.6*l),t-l*o*.85-c*.4,c*1.25,c,0,0,7),n.fill()}}function _o(n){const e=document.createElement("canvas");e.width=st,e.height=3*yt;const t=e.getContext("2d");for(let o=0;o<3;o++){const r=Eo(n*131+o*17+5);t.save(),t.translate(0,o*yt),t.beginPath(),t.rect(0,0,st,yt),t.clip();const s=yt-.4*ve,i=()=>{const a=(r()+r()+r())/3;return st*(.5+(a-.5)*1.75)},l=[],c=Array.from({length:9},()=>i()),v=o===1?34:24;for(let a=0;a<v;a++){const m=r()<.7?c[Math.floor(r()*c.length)]+(r()-.5)*ve*26:i(),f=ve*(7+13*Math.pow(r(),.8)),b=(r()-.5)*f*.3;l.push({x:m,draw:()=>Co(t,m,s,f,b,r)})}for(let a=0;a<40;a++){const m=i()+(r()-.5)*300,f=ve*(1.2+3.2*r()*r());l.push({x:m,draw:()=>To(t,m,s+2,f,r)})}for(let a=0;a<14;a++){const m=i();l.push({x:m,draw:()=>{for(let f=0;f<12;f++)ln(t,m,s-4,(r()*2-1)*1.5,ve*(1.6+1.6*r()),.12+.2*r(),`hsl(${80+24*r()}, ${36+16*r()}%, ${16+14*r()}%)`,r)}})}l.sort(()=>r()-.5);for(const a of l)a.x>40&&a.x<st-40&&a.draw();t.lineWidth=1;for(let a=0;a<2600;a++){const m=i()+(r()-.5)*500,f=ve*(.25+.8*r()*r());t.strokeStyle=`hsl(${60+40*r()}, ${25+25*r()}%, ${16+16*r()}%)`,t.beginPath(),t.moveTo(m,s+4),t.lineTo(m+(r()-.5)*f*.9,s+4-f),t.stroke()}t.restore()}return e}const nr=`// The ground: dunes.
//
// Only the slow things about it are kept as pictures (two, repeating every SPAN metres, the world's origin at
// their middle): how far the dunes' crests are pushed along the wind, the lie of the land under them, how tall
// they stand, and where across each one its brink is. The dune itself, with its sharp brink, is worked out on
// top of those, so it is as sharp near as far.
//
// Half floats are too coarse for the push and the lie of the land (a centimetre and more, which the low sun
// shows as steps), so each is kept as two numbers to add: a round one, and what is left over.

const SPAN = 4096.0; // metres until the ground repeats
const CELLS = 2048; // texels across its pictures
const CELL = 2.0; // metres to one

struct Field {
  warp: f32, // how far the crests are pushed, in dunes
  base: f32, // the land under the dunes, metres
  amp: f32, // how tall a dune is here, metres
  brink: f32, // where from trough (0) to trough (1) the brink is
  pan: f32, // how much of a wet pan this is; under zero, how much the small dunes are taken off
};

fn fieldOf(a: vec4f, b: vec4f) -> Field {
  return Field(a.x + a.y, a.z + a.w, b.x, b.y + b.z, b.w);
}

fn fieldsAt(xz: vec2f) -> Field {
  let uv = xz / SPAN + 0.5;
  return fieldOf(textureSampleLevel(ctlA, lin, uv, 0.0), textureSampleLevel(ctlB, lin, uv, 0.0));
}

// a dune across the wind: up the long windward side from the trough (u = 0) to the brink (u = c), a rounded
// crest there, then down the slip face, which lies at the sand's angle of repose and eases into the next trough
fn dune(u: f32, c: f32) -> f32 {
  let s = u / c;
  let windward = s * s * (3.0 - 2.0 * s);
  let r = (1.0 - u) / (1.0 - c);
  let e = 0.14;
  let slip = (sqrt(r * r + e * e) - e) / (sqrt(1.0 + e * e) - e);
  return select(slip, windward, u < c);
}

// Between the big dunes, small ones of their own spacing and heading (P.small: how tall, their wave, and how much
// of the big ones' push they take). They stand only where the big ones are low, and not where the sand has been
// levelled or is wet (\`pan\` under zero is how much it has been levelled), and in patches: taller here, none there.
fn smallAt(f: Field, xz: vec2f) -> f32 {
  let calm = clamp(select(smoothstep(0.1, 0.4, f.pan), -f.pan, f.pan < 0.0), 0.0, 1.0);
  let clump = 0.5 + 0.5 * sin(6.2831853 * (dot(xz, vec2f(37.0, 53.0)) / SPAN + f.warp)) * sin(6.2831853 * (dot(xz, vec2f(-49.0, 31.0)) / SPAN + 0.3));
  let tall = P.small.x * (1.0 - smoothstep(P.small2.x, P.small2.y, f.amp)) * (1.0 - calm) * mix(1.0, clump, P.small2.z);
  let v = fract(dot(xz, P.small.yz) + P.small.w * f.warp);
  // (the slip face a little under the angle of repose: where the push packs the crests closer it is steeper)
  let brink = 1.0 - clamp(tall * length(P.small.yz) / P.dune.y * 1.3, 0.03, 0.5);
  return tall * dune(v, brink);
}

fn groundOf(f: Field, xz: vec2f) -> f32 {
  let u = fract(dot(xz, P.wave.xy) + f.warp);
  return f.base + f.amp * dune(u, f.brink) + smallAt(f, xz);
}

fn ground(xz: vec2f) -> f32 {
  return groundOf(fieldsAt(xz), xz);
}

// The fields, and how each changes across (x) and along (z). The changes are kept as pictures of their own
// (made from the fields, see tops.wgsl) and read between texels like the fields: a slope taken from the fields
// as the march reads them would have a crease at every texel, and the low sun shows every one.
struct Lay {
  a: vec4f,
  b: vec4f,
  ax: vec4f,
  bx: vec4f,
  az: vec4f,
  bz: vec4f,
};

fn layAt(xz: vec2f) -> Lay {
  let uv = xz / SPAN + 0.5;
  let c = textureSampleLevel(ctlC, lin, uv, 0.0);
  let d = textureSampleLevel(ctlD, lin, uv, 0.0);
  var lay: Lay;
  lay.a = textureSampleLevel(ctlA, lin, uv, 0.0);
  lay.b = textureSampleLevel(ctlB, lin, uv, 0.0);
  lay.ax = vec4f(c.x, 0.0, c.z, 0.0);
  lay.az = vec4f(c.y, 0.0, c.w, 0.0);
  lay.bx = vec4f(d.x, d.z, 0.0, 0.0);
  lay.bz = vec4f(d.y, d.w, 0.0, 0.0);
  return lay;
}

// the ground a little way (o, metres) from where the lay was read
fn groundNear(lay: Lay, xz: vec2f, o: vec2f) -> f32 {
  return groundOf(fieldOf(lay.a + lay.ax * o.x + lay.az * o.y, lay.b + lay.bx * o.x + lay.bz * o.y), xz + o);
}

// how the ground rises across (x) and along (z), measured over e metres either way
fn slopeAt(lay: Lay, xz: vec2f, e: f32) -> vec2f {
  return vec2f(groundNear(lay, xz, vec2f(e, 0.0)) - groundNear(lay, xz, vec2f(-e, 0.0)), groundNear(lay, xz, vec2f(0.0, e)) - groundNear(lay, xz, vec2f(0.0, -e))) / (2.0 * e);
}
`,Lo=`// Where a ray reaches the ground.
//
// \`tops\` holds, for every 2 m square of the ground, the highest point in it and the steepest slope, and in its
// smaller levels the same for squares of 4, 8, 16 ... metres. A ray that stays above a square's top passes it in
// one go, and tries a bigger square next; one that does not looks into the four smaller ones. So a low ray over
// flat sand, which a plain march creeps along for hundreds of steps, takes a few dozen.
//
// In the smallest squares the ground itself is read, and the steepest slope there says how far the ray can
// safely go before reading it again: nothing is stepped through, however thin.

const TOPL = 11; // the level of \`tops\` that is a single texel: the top of everything

var<private> work: f32; // how many looks at the ground this pixel has cost

struct Reach {
  t: f32, // how far along the ray the ground is, or -1
  near: f32, // the closest it came to the ground before that (or at all), in widths of the ray's cone
};

// \`cone\` is how fast the ray widens (the size of a pixel, or of the sun), \`lead\` how far it had come before \`ro\`
fn reach(ro: vec3f, rd: vec3f, t0: f32, t1: f32, cone: f32, lead: f32) -> Reach {
  let top = textureLoad(tops, vec2i(0), TOPL).x;
  var found = Reach(-1.0, 1e9);
  var t = t0;
  var end = t1;
  let y0 = ro.y + rd.y * t;
  if (rd.y >= 0.0) {
    if (y0 > top) {
      return found;
    }
    if (rd.y > 1e-6) {
      end = min(end, (top - ro.y) / rd.y);
    }
  } else if (y0 > top) {
    t = (top - ro.y) / rd.y;
  }
  let d2 = rd.xz;
  let run = length(d2);
  let inv = vec2f(select(1e20, 1.0 / abs(d2.x), abs(d2.x) > 1e-8), select(1e20, 1.0 / abs(d2.y), abs(d2.y) > 1e-8));
  let ahead = step(vec2f(0.0), d2);
  let nudge = 0.004 / max(run, 1e-3);
  var level = 4;
  var before = 1e9; // the reading before this one, and whether the ray was closing on the ground then
  var closing = false;
  for (var i = 0; i < 200; i++) {
    if (t >= end) {
      break;
    }
    work += 1.0;
    // far off, a square a few pixels across is not worth looking into: the ground is read there anyway
    let least = i32(clamp(floor(log2(max(4.0 * (lead + t) * cone / CELL, 1.0))), 0.0, 6.0));
    level = max(level, least);
    let s = CELL * f32(1u << u32(level));
    let p = ro + rd * t;
    let q = p.xz + 0.5 * SPAN;
    // (which square it is in is asked a hair further on, the way it is going: a ray that runs along an edge
    // between two squares is then in one of them for good, and never stuck on the edge)
    let cell = floor((q + (ahead * 2.0 - 1.0) * 6e-4) / s);
    let dts = abs((cell + ahead) * s - q) * inv;
    let te = min(t + min(dts.x, dts.y) + nudge, end);
    let wide = cone * (lead + te);
    let m = textureLoad(tops, vec2i(cell) & vec2i((CELLS >> u32(level)) - 1), level);
    // has it crossed into a new bigger square, too? then that one is worth a try
    let side = i32(select(cell.y + ahead.y, cell.x + ahead.x, dts.x < dts.y));
    let wider = (side & 1) == 0 && level < TOPL - 2;
    if (min(p.y, ro.y + rd.y * te) - wide > m.x) {
      t = te;
      level += i32(wider);
      continue;
    }
    if (level > least) {
      level -= 1;
      continue;
    }
    // the ground itself
    let closes = m.y * run - rd.y; // how fast the gap can close, at most
    var ta = t;
    var last = t;
    for (var k = 0; k < 8; k++) {
      work += 2.0;
      let pa = ro + rd * ta;
      let gap = pa.y - ground(pa.xz);
      let r = cone * (lead + ta) + 1e-4;
      let ratio = gap / r;
      if (gap < 0.002) {
        if (gap < 0.0 && ta > last) {
          // stepped in (only the least step allowed can): find where
          var lo = last;
          var hi = ta;
          for (var b = 0; b < 5; b++) {
            let mid = 0.5 * (lo + hi);
            let pm = ro + rd * mid;
            if (pm.y - ground(pm.xz) < 0.0) {
              hi = mid;
            } else {
              lo = mid;
            }
          }
          ta = hi;
        }
        found.t = ta;
        return found;
      }
      // a low point passed over (the gap was closing, and now opens) is a near miss
      if (ratio > before && closing) {
        found.near = min(found.near, before);
      }
      closing = ratio < before;
      before = ratio;
      if (closes <= 0.0) {
        ta = te;
        break;
      }
      last = ta;
      ta = min(ta + max(gap / closes, max(0.02, 0.5 * r)), te);
      if (ta >= te) {
        break;
      }
    }
    t = ta;
    if (ta >= te) {
      level += i32(wider);
    }
  }
  if (closing) {
    found.near = min(found.near, before);
  }
  return found;
}
`,Ro=`// The slow things about the ground, made once into two pictures (see ground.wgsl for how they are read).
// Everything here repeats over the picture, so the ground goes on for ever.

// a place the ground is flattened: along a line from one point to another, within a radius of it. The first few
// (count.x of count.y) are wide, and level the land itself to its height where their line begins; the rest only
// take the dunes off whatever the land is there by then, and so they can sit on the wide ones.
struct Pad {
  line: vec4f, // from x, z to x, z
  how: vec4f, // radius, how far beyond that it fades, -, how wet (0..1)
  more: vec4f, // how much of the dunes it takes off (0..1), and of the small ones; the place it is levelled to
};
struct Pads {
  count: vec4f,
  list: array<Pad, 48>,
};
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(8) var<uniform> pads: Pads;

const SPAN = 4096.0;
const CELLS = 2048.0;

fn sd() -> u32 {
  return u32(P.seed.x) * 7919u;
}

fn pcg(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}

// smooth noise that repeats every \`period\` cells, about -1..1
fn noise(x: vec2f, period: i32, seed: u32) -> f32 {
  let i = vec2i(floor(x));
  let f = x - floor(x);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  var corner: array<f32, 4>;
  for (var k = 0; k < 4; k++) {
    let o = vec2i(k & 1, k >> 1);
    let c = ((i + o) % period + period) % period;
    let a = f32(pcg(u32(c.x) + pcg(u32(c.y) + pcg(seed)))) * (6.2831853 / 4294967296.0);
    corner[k] = dot(vec2f(cos(a), sin(a)), f - vec2f(o));
  }
  return 1.6 * mix(mix(corner[0], corner[1], u.x), mix(corner[2], corner[3], u.x), u.y);
}

fn fbm(x: vec2f, period: i32, octaves: i32, seed: u32) -> f32 {
  var sum = 0.0;
  var gain = 1.0;
  var most = 0.0;
  var scale = period;
  for (var o = 0; o < octaves; o++) {
    sum += gain * noise(x * f32(scale), scale, seed + u32(o) * 101u);
    most += gain;
    gain *= 0.5;
    scale *= 2;
  }
  return sum / most;
}

// uv is the place, as a share of the picture
fn warpAt(uv: vec2f) -> f32 {
  return P.dune.z * (fbm(uv, 7, 3, sd() + 11u) + 0.35 * noise(uv * 41.0, 41, sd() + 13u));
}
fn landAt(uv: vec2f) -> f32 {
  return P.land.x * fbm(uv, 3, 4, sd() + 23u) + P.land.z * noise(uv * 37.0, 37, sd() + 29u);
}
fn dunesAt(uv: vec2f) -> f32 {
  let n = fbm(uv, 5, 3, sd() + 37u);
  return smoothstep(-0.3, 0.3, n + P.dune.w);
}

// how much a pad has of a place: 1 within its radius, fading to 0
fn within(pad: Pad, xz: vec2f) -> f32 {
  let ab = pad.line.zw - pad.line.xy;
  let h = clamp(dot(xz - pad.line.xy, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
  return 1.0 - smoothstep(pad.how.x, pad.how.x + pad.how.y, length(xz - pad.line.xy - ab * h));
}

// the land, the dunes, the wet of a place and how much its small dunes are taken off, with the wide pads laid
fn wideAt(xz: vec2f) -> vec4f {
  let uv = xz / SPAN + 0.5;
  var dunes = dunesAt(uv);
  var land = landAt(uv) + P.land.y * dunes;
  var pan = P.land.w * smoothstep(0.3, 0.0, dunes);
  var hush = 0.0;
  for (var k = 0; k < i32(pads.count.x); k++) {
    let pad = pads.list[k];
    let w = within(pad, xz);
    if (w <= 0.0) {
      continue;
    }
    let uv0 = pad.more.zw / SPAN + 0.5;
    let left = 1.0 - pad.more.x; // what it leaves of the dunes
    land = mix(land, landAt(uv0) + P.land.y * dunesAt(uv0) * left, w);
    dunes *= 1.0 - w * pad.more.x;
    pan = max(pan, w * pad.how.w);
    hush = max(hush, w * pad.more.y);
  }
  return vec4f(land, dunes, pan, hush);
}

struct Made {
  @location(0) a: vec4f,
  @location(1) b: vec4f,
};

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

@fragment
fn frag(@builtin(position) at: vec4f) -> Made {
  let uv = at.xy / CELLS;
  let xz = (uv - 0.5) * SPAN;
  let warp = warpAt(uv);
  var laid = wideAt(xz);
  for (var k = i32(pads.count.x); k < i32(pads.count.y); k++) {
    let pad = pads.list[k];
    let w = within(pad, xz);
    if (w <= 0.0) {
      continue;
    }
    let under = wideAt(pad.more.zw);
    laid = vec4f(mix(laid.x, under.x, w), laid.y * (1.0 - w * pad.more.x), max(laid.z, w * pad.how.w), max(laid.w, w * pad.more.y));
  }
  let land = laid.x;
  let dunes = laid.y;
  let pan = select(laid.z, -laid.w, laid.w > 0.0 && laid.z <= 0.0);
  // how closely the crests are packed here (dunes to a metre): the wind's own spacing, changed by the push
  let e = 1.0 / SPAN;
  let push = vec2f(warpAt(uv + vec2f(e, 0.0)) - warpAt(uv - vec2f(e, 0.0)), warpAt(uv + vec2f(0.0, e)) - warpAt(uv - vec2f(0.0, e))) / 2.0;
  let packed = length(P.wave.xy + push);
  // closer crests are lower dunes; and the slip face is as long as the dune is tall, at the angle of repose
  let tall = P.dune.x * dunes * (0.62 + 0.38 * noise(uv * 31.0, 31, sd() + 41u) + 0.12 * noise(uv * 83.0, 83, sd() + 43u)) * min(1.0, length(P.wave.xy) / max(packed, 1e-6));
  let brink = 1.0 - clamp(tall / P.dune.y * packed, 0.02, 0.5);
  var made: Made;
  let w0 = round(warp * 64.0) / 64.0;
  let l0 = round(land * 16.0) / 16.0;
  let b0 = round(brink * 256.0) / 256.0;
  made.a = vec4f(w0, warp - w0, l0, land - l0);
  made.b = vec4f(tall, b0, brink - b0, pan);
  return made;
}
`,Bo=`// The highest point and the steepest slope of every square of the ground, for reach.wgsl: first of the 2 m
// squares, from the ground itself, then of each bigger square from the four in it.

@group(0) @binding(9) var below: texture_2d<f32>;

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

@fragment
fn first(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let corner = floor(at.xy) * CELL - 0.5 * SPAN;
  let n = 8;
  let d = CELL / f32(n);
  var top = -1e9;
  var across = 0.0;
  var along = 0.0;
  var row: array<f32, 9>;
  for (var j = 0; j <= n; j++) {
    var left = 0.0;
    for (var i = 0; i <= n; i++) {
      let h = ground(corner + vec2f(f32(i), f32(j)) * d);
      top = max(top, h);
      if (i > 0) {
        across = max(across, abs(h - left));
      }
      if (j > 0) {
        along = max(along, abs(h - row[i]));
      }
      left = h;
      row[i] = h;
    }
  }
  // a little over, for what lies between the points read
  return vec4f(top + 0.03, length(vec2f(across, along)) / d * 1.1 + 0.02, 0.0, 0.0);
}

@fragment
fn next(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let i = vec2i(at.xy) * 2;
  return max(max(textureLoad(below, i, 0), textureLoad(below, i + vec2i(1, 0), 0)), max(textureLoad(below, i + vec2i(0, 1), 0), textureLoad(below, i + vec2i(1, 1), 0)));
}

// the height of the ground at a list of points, one to a pixel
@group(0) @binding(10) var<storage, read> asked: array<vec4f>;

@fragment
fn heights(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let f = fieldsAt(asked[u32(at.x)].xy);
  return vec4f(groundOf(f, asked[u32(at.x)].xy), f.base, f.amp, f.pan);
}

// how the fields change across and along, from the texels either side
struct Slopes {
  @location(0) c: vec4f, // of the push and of the land: across, along, across, along
  @location(1) d: vec4f, // of the height and of the brink
};
fn fieldsOf(at: vec2i) -> vec4f {
  let w = at & vec2i(CELLS - 1);
  let a = textureLoad(ctlA, w, 0);
  let b = textureLoad(ctlB, w, 0);
  return vec4f(a.x + a.y, a.z + a.w, b.x, b.y + b.z);
}
@fragment
fn slopes(@builtin(position) at: vec4f) -> Slopes {
  let i = vec2i(at.xy);
  let dx = (fieldsOf(i + vec2i(1, 0)) - fieldsOf(i - vec2i(1, 0))) / (2.0 * CELL);
  let dz = (fieldsOf(i + vec2i(0, 1)) - fieldsOf(i - vec2i(0, 1))) / (2.0 * CELL);
  var made: Slopes;
  made.c = vec4f(dx.x, dz.x, dx.y, dz.y);
  made.d = vec4f(dx.z, dz.z, dx.w, dz.w);
  return made;
}

// smooth noise 0..1 as a picture, with how it changes across and along: 128 cells of it, 8 texels to a cell,
// repeating. Read between texels it is the noise itself, near enough, for one read.
fn pcgOf(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
fn lattice(i: vec2i) -> f32 {
  let w = i & vec2i(127);
  return f32(pcgOf(u32(w.x) + pcgOf(u32(w.y) + 77u))) / 4294967296.0;
}
@fragment
fn noisy(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let x = (at.xy - 0.5) / 8.0;
  let i = vec2i(floor(x));
  let f = x - floor(x);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  let a = lattice(i);
  let b = lattice(i + vec2i(1, 0));
  let c = lattice(i + vec2i(0, 1));
  let d = lattice(i + vec2i(1, 1));
  let k = a - b - c + d;
  return vec4f(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * vec2f(b - a + k * u.y, c - a + k * u.x), 1.0);
}

// the height of the ground on a grid, for taking it elsewhere (a Blender scene): from region.xy, region.z metres
// to a texel
@group(0) @binding(11) var<uniform> region: vec4f;

@fragment
fn grid(@builtin(position) at: vec4f) -> @location(0) vec4f {
  return vec4f(ground(region.xy + floor(at.xy) * region.z), 0.0, 0.0, 0.0);
}
`,$o=`// The grain the clouds are cut from: a block of noise that repeats, 128 each way. Red is billows (smooth noise
// with cells bitten out of it), green, blue and alpha are cells at finer and finer sizes, for wisps.

@group(0) @binding(0) var made: texture_storage_3d<rgba8unorm, write>;

fn pcg(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
fn hash(c: vec3i, period: i32, salt: u32) -> vec3f {
  let w = (c % period + period) % period;
  let h = pcg(u32(w.x) + pcg(u32(w.y) + pcg(u32(w.z) + pcg(salt + u32(period)))));
  let h2 = pcg(h);
  let h3 = pcg(h2);
  return vec3f(f32(h), f32(h2), f32(h3)) / 4294967296.0;
}
fn smoothNoise(x: vec3f, period: i32) -> f32 {
  let i = vec3i(floor(x));
  let f = x - floor(x);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  var sum = 0.0;
  for (var k = 0; k < 8; k++) {
    let o = vec3i(k & 1, (k >> 1) & 1, k >> 2);
    let g = normalize(hash(i + o, period, 7u) * 2.0 - 1.0);
    let w = mix(1.0 - u, u, vec3f(o));
    sum += w.x * w.y * w.z * dot(g, f - vec3f(o));
  }
  return sum;
}
// 1 at the middle of a cell, 0 as far from any as can be
fn cells(x: vec3f, period: i32) -> f32 {
  let i = vec3i(floor(x));
  let f = x - floor(x);
  var least = 1e9;
  for (var k = 0; k < 27; k++) {
    let o = vec3i(k % 3, (k / 3) % 3, k / 9) - 1;
    let d = vec3f(o) + hash(i + o, period, 3u) - f;
    least = min(least, dot(d, d));
  }
  return 1.0 - min(sqrt(least), 1.0);
}

@compute @workgroup_size(4, 4, 4)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let x = (vec3f(id) + 0.5) / 128.0;
  let billow = 0.5 + 0.9 * (smoothNoise(x * 4.0, 4) + 0.5 * smoothNoise(x * 8.0, 8) + 0.25 * smoothNoise(x * 16.0, 16) + 0.125 * smoothNoise(x * 32.0, 32));
  let c0 = 0.625 * cells(x * 4.0, 4) + 0.25 * cells(x * 8.0, 8) + 0.125 * cells(x * 16.0, 16);
  let c1 = 0.625 * cells(x * 6.0, 6) + 0.25 * cells(x * 12.0, 12) + 0.125 * cells(x * 24.0, 24);
  let c2 = 0.625 * cells(x * 12.0, 12) + 0.25 * cells(x * 24.0, 24) + 0.125 * cells(x * 48.0, 48);
  let c3 = 0.625 * cells(x * 24.0, 24) + 0.25 * cells(x * 48.0, 48) + 0.125 * cells(x * 64.0, 64);
  // billows: the smooth noise, swollen by the cells
  let puff = clamp((clamp(billow, 0.0, 1.0) - (c0 - 1.0)) / (2.0 - c0), 0.0, 1.0);
  textureStore(made, id, vec4f(puff, c1, c2, c3));
}

// each smaller level of it: eight texels to one
@group(0) @binding(1) var bigger: texture_3d<f32>;

@compute @workgroup_size(4, 4, 4)
fn shrink(@builtin(global_invocation_id) id: vec3u) {
  var sum = vec4f(0.0);
  for (var k = 0u; k < 8u; k++) {
    sum += textureLoad(bigger, id * 2u + vec3u(k & 1u, (k >> 1u) & 1u, k >> 2u), 0);
  }
  textureStore(made, id, sum / 8.0);
}
`,Do=`// The sky, made once into a picture of the whole dome: across is the way round (from +z toward +x, a turn to
// the picture's width), up is the height above the horizon (a right angle to the picture's height).
//
// \`clear\` is the air alone: sunlight scattered once on its way through an atmosphere like the earth's, which is
// what makes the low sun red, the sky over it orange and the far side blue. \`clouds\` puts two decks of cloud on
// that, lit by the same sun from where it is. \`light\` is what all of it together sheds on a face, by the way the
// face looks (over the whole ball: under the horizon is the lit sand).

@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(11) var grain: texture_3d<f32>;
@group(0) @binding(12) var rep: sampler;
@group(0) @binding(13) var air: texture_2d<f32>;
@group(0) @binding(14) var wrap: sampler;

const PI = 3.14159265359;
const GROUND = 6360e3;
const TOP = 6460e3;
const BLUE = vec3f(5.802e-6, 13.558e-6, 33.1e-6); // what air scatters, a metre
const DUST = 3.996e-6; // what haze scatters
const DUSTS = 4.44e-6; // and takes out
const OZONE = vec3f(0.65e-6, 1.881e-6, 0.085e-6);

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

fn way(uv: vec2f) -> vec3f {
  let az = (uv.x - 0.5) * 2.0 * PI;
  let el = uv.y * 0.5 * PI;
  return vec3f(sin(az) * cos(el), sin(el), cos(az) * cos(el));
}
fn place(rd: vec3f) -> vec2f {
  return vec2f(atan2(rd.x, rd.z) / (2.0 * PI) + 0.5, asin(clamp(rd.y, 0.0, 1.0)) / (0.5 * PI));
}

// how much air, haze and ozone there is at a height
fn thick(h: f32) -> vec3f {
  return vec3f(exp(-h / 8000.0), P.air2.x * exp(-h / 1200.0), max(0.0, 1.0 - abs(h - 25000.0) / 15000.0));
}
fn ball(o: vec3f, d: vec3f, r: f32) -> f32 {
  let b = dot(o, d);
  let c = dot(o, o) - r * r;
  let disc = b * b - c;
  if (disc < 0.0) {
    return -1.0;
  }
  return -b + sqrt(disc);
}
// what is left of light that comes to p from the way d
fn left(p: vec3f, d: vec3f) -> vec3f {
  let far = ball(p, d, TOP);
  var sum = vec3f(0.0);
  let n = 10;
  // more of the steps low down, where the air is
  var t0 = 0.0;
  for (var i = 1; i <= n; i++) {
    let t1 = far * pow(f32(i) / f32(n), 2.0);
    let q = p + d * 0.5 * (t0 + t1);
    sum += thick(max(length(q) - GROUND, 0.0)) * (t1 - t0);
    t0 = t1;
  }
  return exp(-(BLUE * sum.x + DUSTS * sum.y + OZONE * sum.z));
}

fn clearSky(rd: vec3f) -> vec3f {
  let o = vec3f(0.0, GROUND + 300.0, 0.0);
  let sun = P.sun.xyz;
  let far = ball(o, rd, TOP);
  let mu = dot(rd, sun);
  let pr = 3.0 / (16.0 * PI) * (1.0 + mu * mu);
  let g = 0.78;
  let pm = (1.0 - g * g) / (4.0 * PI * pow(1.0 + g * g - 2.0 * g * mu, 1.5));
  // light that has been scattered more than once comes from all round, and from a sun that is in effect higher
  let soft = normalize(sun + vec3f(0.0, 0.35, 0.0));
  var depth = vec3f(0.0);
  var lit = vec3f(0.0);
  let n = 28;
  var t0 = 0.0;
  for (var i = 1; i <= n; i++) {
    let t1 = far * pow(f32(i) / f32(n), 2.0);
    let dt = t1 - t0;
    let q = o + rd * 0.5 * (t0 + t1);
    let d = thick(max(length(q) - GROUND, 0.0)) * dt;
    depth += 0.5 * d;
    let gone = exp(-(BLUE * depth.x + DUSTS * depth.y + OZONE * depth.z));
    depth += 0.5 * d;
    let once = left(q, sun);
    let more = left(q, soft);
    lit += gone * (once * (BLUE * d.x * pr + DUST * d.y * pm) + more * (BLUE * d.x + DUST * d.y) * P.air2.y / (4.0 * PI));
    t0 = t1;
  }
  return lit * P.air2.z;
}

@fragment
fn clear(@builtin(position) at: vec4f) -> @location(0) vec4f {
  return vec4f(clearSky(way(at.xy / P.bake.xy)), 1.0);
}

fn airAt(rd: vec3f) -> vec3f {
  return textureSampleLevel(air, wrap, place(rd), 0.0).rgb;
}

// --- clouds

fn hash2(p: vec2f) -> f32 {
  var q = fract(p * vec2f(0.1031, 0.1030));
  q += dot(q, q.yx + 33.33);
  return fract((q.x + q.y) * q.x);
}
fn value(x: vec2f) -> f32 {
  let i = floor(x);
  let f = x - i;
  let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2f(1.0, 0.0)), u.x), mix(hash2(i + vec2f(0.0, 1.0)), hash2(i + vec2f(1.0, 1.0)), u.x), u.y);
}
fn patches(x: vec2f) -> f32 {
  return 0.5 * value(x) + 0.28 * value(x * 2.13 + 7.7) + 0.15 * value(x * 4.31 + 3.1) + 0.07 * value(x * 8.7 + 1.3);
}
fn remap(v: f32, a: f32, b: f32) -> f32 {
  return clamp((v - a) / (b - a), 0.0, 1.0);
}

// how thick the cloud is at a place (metres, y from the ground). \`rough\` is the level of the grain to read: far
// off, where a step of the march is long, fine grain would only be noise
fn cloud(p: vec3f, rough: f32, fine: bool) -> f32 {
  let y = (p.y - P.cloud.z) / (P.cloud.w - P.cloud.z);
  if (y <= 0.0 || y >= 1.0) {
    return 0.0;
  }
  // where there is cloud at all: soft patches a few kilometres across
  let edge = mix(0.8, 0.3, P.cloud.x);
  let cover = remap(patches(p.xz / P.cloud4.x + P.cloud2.zw), edge, edge + 0.2);
  if (cover <= 0.0) {
    return 0.0;
  }
  // flat under, heaped on top, and taller where there is more of it
  let shape = smoothstep(0.0, 0.08, y) * (1.0 - smoothstep(0.2 + 0.45 * cover, 0.45 + 0.55 * cover, y));
  // the heaps themselves are the grain's, not the patches': cloud is where the grain rises over a bar, and the
  // bar is lower where there is to be more of it
  let n = textureSampleLevel(grain, rep, p * vec3f(1.0, 1.3, 1.0) / P.cloud4.y + vec3f(0.13, 0.31, 0.57), rough);
  var d = 0.62 * n.x + 0.38 * n.y - (1.0 - 0.66 * cover * shape);
  if (d <= -0.12) {
    return 0.0;
  }
  if (fine) {
    let m = textureSampleLevel(grain, rep, p / P.cloud4.z, rough);
    d -= (1.0 - (0.55 * m.y + 0.3 * m.z + 0.15 * m.w)) * P.cloud4.w;
  }
  return clamp(d * 7.0, 0.0, 1.0) * P.cloud.y;
}

@fragment
fn clouds(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let rd = way(at.xy / P.bake.xy);
  let behind = airAt(rd);
  let sun = P.sun.xyz;
  let o = vec3f(0.0, GROUND + 300.0, 0.0);
  let mu = dot(rd, sun);
  var col = vec3f(0.0);
  var open = 1.0;

  // the high thin deck first met last: streaks, one sheet deep
  let high = ball(o, rd, GROUND + 300.0 + P.cloud2.y);
  let ph = (o + rd * high).xz;
  let streak = patches(ph * vec2f(1.0, 0.22) / 9000.0 + 0.9 * vec2f(value(ph / 14000.0), value(ph / 11000.0 + 5.0)) + 11.0);
  let thin = P.cloud2.x * remap(streak, 0.42, 0.85) * remap(patches(ph / 30000.0 + 3.0), 0.3, 0.6) * exp(-high / 160000.0);

  // the low heaped deck, marched
  let t0 = ball(o, rd, GROUND + 300.0 + P.cloud.z);
  let t1 = min(ball(o, rd, GROUND + 300.0 + P.cloud.w), 110000.0);
  if (t1 > t0) {
    let n = i32(clamp((t1 - t0) / 60.0, 64.0, 220.0));
    let dt = (t1 - t0) / f32(n);
    let rough = clamp(log2(dt / 45.0), 0.0, 5.0);
    // the clouds have the sun a little lower than the sand does: from under, as after sunset
    let beamTo = normalize(vec3f(sun.x, sun.y + P.cloud5.x, sun.z));
    // (light is scattered so many times inside a cloud that it comes out nearly evenly all round)
    let g1 = 0.6;
    let phase = 0.5 * (1.0 - g1 * g1) / pow(1.0 + g1 * g1 - 2.0 * g1 * mu, 1.5) + 0.5;
    // the sun as the cloud has it, up there
    let mid = o + rd * 0.5 * (t0 + min(t1, t0 + 20000.0));
    let shine = left(mid, sun) * P.air2.z;
    // and the light of the sky round it: bluer from over, warmer from the horizon under
    let over = 0.25 * (airAt(vec3f(0.6, 0.8, 0.0)) + airAt(vec3f(-0.6, 0.8, 0.0)) + airAt(vec3f(0.0, 0.8, 0.6)) + airAt(vec3f(0.0, 0.8, -0.6)));
    let under = (airAt(normalize(vec3f(-sun.x, 0.12, -sun.z))) + airAt(normalize(vec3f(sun.z, 0.12, -sun.x))) + airAt(normalize(vec3f(-sun.z, 0.12, sun.x)))) / 3.0;
    let dither = fract(52.9829189 * fract(0.06711056 * at.x + 0.00583715 * at.y));
    for (var i = 0; i < n; i++) {
      if (open < 0.01) {
        break;
      }
      let t = t0 + (f32(i) + dither) * dt;
      let q = o + rd * t;
      // (the ground is a ball: the place over it)
      let alt = length(q) - GROUND - 300.0;
      let p = vec3f(q.x, alt, q.z);
      let d = cloud(p, rough, true);
      if (d <= 0.0) {
        continue;
      }
      // how much cloud is between here and the sun
      var shade = 0.0;
      var reach0 = 0.0;
      for (var k = 1; k <= 6; k++) {
        let reach1 = 30.0 * pow(2.0, f32(k));
        let ps = p + beamTo * 0.5 * (reach0 + reach1);
        shade += cloud(ps, rough + f32(k) * 0.5, k < 3) * (reach1 - reach0);
        reach0 = reach1;
      }
      let y = (alt - P.cloud.z) / (P.cloud.w - P.cloud.z);
      // light that goes on scattering inside gets further in than the first beam does
      let beam = exp(-shade) + 0.5 * exp(-0.25 * shade) * 0.7 + 0.25 * exp(-0.06 * shade) * 0.5;
      var glow = shine * beam * phase * P.cloud3.x;
      glow += (over * (0.35 + 0.65 * y) + under * (1.0 - y) * P.cloud3.z) * P.cloud3.y;
      // and the air between here and the eye
      let near = exp(-t / P.cloud3.w);
      let seen = mix(behind, glow, near);
      let take = 1.0 - exp(-d * dt);
      col += open * take * seen;
      open *= 1.0 - take;
    }
  }
  // the high deck shows where the low one leaves a way through; it is lit from under by a sun already redder
  let far = left(o + rd * high, sun) * P.air2.z;
  let veil = far * (0.35 + 0.65 * pow(max(mu, 0.0), 6.0) + 0.3) * 0.22 * P.cloud3.x + airAt(vec3f(0.0, 1.0, 0.0)) * 0.6;
  let back = mix(behind, mix(behind, veil, exp(-high / 220000.0)), clamp(thin, 0.0, 1.0));
  return vec4f(col + open * back, 1.0);
}

// what the sky sheds on a face, for the 32 x 16 ways a face can look
@fragment
fn light(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = at.xy / vec2f(32.0, 16.0);
  let az = (uv.x - 0.5) * 2.0 * PI;
  let el = (uv.y - 0.5) * PI;
  let n = vec3f(sin(az) * cos(el), sin(el), cos(az) * cos(el));
  // the sand, as the sky's light and the sun's leave it
  let lit = P.sand.rgb * (P.sunTone.rgb * max(P.sun.y, 0.0) + 2.0 * airAt(vec3f(0.0, 1.0, 0.0))) / PI;
  var sum = vec3f(0.0);
  let rows = 24;
  let cols = 48;
  for (var j = 0; j < rows; j++) {
    for (var i = 0; i < cols; i++) {
      let a = (f32(i) + 0.5) / f32(cols) * 2.0 * PI;
      let s = (f32(j) + 0.5) / f32(rows) * 2.0 - 1.0; // sine of the height: equal shares of the ball
      let r = sqrt(1.0 - s * s);
      let d = vec3f(sin(a) * r, s, cos(a) * r);
      let c = max(dot(d, n), 0.0);
      sum += c * select(lit, airAt(d), s > 0.0);
    }
  }
  return vec4f(sum * 4.0 / f32(rows * cols), 1.0);
}
`,Go=`// The picture: one ray a pixel, followed from thing to thing.
//
// A ray that meets a mirror goes on reflected. One that meets a door goes on from the world's start, turned the
// way the door is turned. One that meets hot flat ground at a shallow enough angle goes on as if the ground were
// water: the mirage. Whatever it ends on (sand, sky) is what the pixel shows, through the air it crossed. Since
// the picture is nothing but this, the view into a door from just before it is the view from just inside it,
// and flying through one is seamless without anything being done about it.

@group(0) @binding(5) var skyTex: texture_2d<f32>;
@group(0) @binding(6) var skyS: sampler; // round and round across, held at the edges up and down
@group(0) @binding(7) var airTex: texture_2d<f32>;
@group(0) @binding(15) var shedTex: texture_2d<f32>;
@group(0) @binding(16) var groveTex: texture_2d<f32>;
@group(0) @binding(17) var edgeS: sampler;
@group(0) @binding(18) var noiseTex: texture_2d<f32>;

const PI = 3.14159265359;

fn turn(v: vec3f, cs: vec2f) -> vec3f {
  return vec3f(v.x * cs.x + v.z * cs.y, v.y, -v.x * cs.y + v.z * cs.x);
}

fn sky(rd: vec3f) -> vec3f {
  let uv = vec2f(atan2(rd.x, rd.z) / (2.0 * PI) + 0.5, asin(clamp(rd.y, 0.0, 1.0)) / (0.5 * PI));
  return textureSampleLevel(skyTex, skyS, uv, 0.0).rgb;
}
// the colour of the air a long way off, that way
fn airOf(rd: vec3f) -> vec3f {
  return textureSampleLevel(airTex, skyS, vec2f(atan2(rd.x, rd.z) / (2.0 * PI) + 0.5, 0.012), 0.0).rgb;
}
// what the sky sheds on a face looking the way n
fn shedOn(n: vec3f) -> vec3f {
  return textureSampleLevel(shedTex, skyS, vec2f(atan2(n.x, n.z) / (2.0 * PI) + 0.5, asin(clamp(n.y, -1.0, 1.0)) / PI + 0.5), 0.0).rgb;
}
fn sunDisc(rd: vec3f) -> vec3f {
  let off = length(cross(rd, P.sun.xyz));
  let r = P.sky.y;
  return P.sunTone.rgb * P.sunTone.w * smoothstep(r + P.up.w, r - P.up.w, off) * step(0.0, dot(rd, P.sun.xyz));
}

// --- glass

// how far outside a glass's outline a point of its plane is (negative inside), metres
fn outline(g: Glass, p: vec3f) -> f32 {
  let a = dot(p - g.c.xyz, vec3f(g.n.z, 0.0, -g.n.x));
  let b = p.y - g.c.y;
  let hw = g.c.w;
  let h = g.n.w;
  if (g.rot.z > 0.5) {
    let spring = h - hw;
    let d = select(length(vec2f(a, b - spring)) - hw, abs(a) - hw, b < spring);
    return max(d, -b);
  }
  return max(abs(a) - hw, abs(b - 0.5 * h) - 0.5 * h);
}

// the share of the sun the ground leaves a point
fn groundShade(p: vec3f, to: vec3f) -> f32 {
  let r = reach(p, to, 0.05, 3000.0, P.sky.x, 0.0);
  if (r.t >= 0.0) {
    return 0.0;
  }
  return smoothstep(0.0, 2.0, r.near);
}
// and the share the glasses leave it. (\`to\` is the way to the sun. Whatever a glass shades lies behind it in a
// stripe along the sun's way, so how far a point is across that way, one number, tells for most glasses that
// they are no concern of it: P.shade holds each one's stripe.)
fn glassShade(p: vec3f, to: vec3f) -> f32 {
  var lit = 1.0;
  let count = i32(P.wave.z);
  let across = dot(p.xz, P.side.xy);
  for (var i = 0; i < count; i++) {
    let stripe = P.shade[i];
    if (across < stripe.x || across > stripe.y) {
      continue;
    }
    let g = P.glass[i];
    let dn = dot(to, g.n.xyz);
    if (abs(dn) < 1e-4) {
      continue;
    }
    let t = dot(g.c.xyz - p, g.n.xyz) / dn;
    if (t < 0.02) {
      continue;
    }
    let w = t * P.sky.x + 0.01;
    lit *= smoothstep(-w, w, outline(g, p + to * t));
  }
  return lit;
}
// The sun again, off every mirror and out of every door: a mirror throws a patch of it on the sand, and a door
// lets it through from where the door leads, where the sun is another way round.
fn glassLight(p: vec3f, n: vec3f) -> f32 {
  var sum = 0.0;
  let count = i32(P.wave.z);
  for (var i = 0; i < count; i++) {
    // (a stripe again, along the way this glass sends the sun)
    let stripe = P.shine[i];
    let across = dot(p.xz, stripe.xy);
    if (across < stripe.z || across > stripe.w) {
      continue;
    }
    let facing = dot(n, P.glass[i].sun.xyz);
    if (facing <= 0.0) {
      continue;
    }
    sum += facing * thrownBy(i, p);
  }
  return sum;
}
// how much of glass i's sun gets to a point, whichever way the point faces
fn thrownBy(i: i32, p: vec3f) -> f32 {
  let g = P.glass[i];
  let to = g.sun.xyz;
  let dn = dot(to, g.n.xyz);
  if (abs(dn) < 1e-4) {
    return 0.0;
  }
  let t = dot(g.c.xyz - p, g.n.xyz) / dn;
  if (t < 0.02 || t > 400.0) {
    return 0.0;
  }
  let x = p + to * t;
  let w = t * P.sky.x + 0.01;
  let d = outline(g, x) + P.air.z;
  let share = 1.0 - smoothstep(-w, w, d);
  if (share <= 0.0) {
    return 0.0;
  }
  var open = 0.0;
  if (g.to.w > 0.5 && dn >= 0.0) {
    // (a door, only out of its front)
    return 0.0;
  }
  if (P.lit2.z > 0.5) {
    open = glassSunAt(i, g, x);
  } else {
    open = glassSun(g, x, dn);
  }
  return share * open * select(P.air.w, 1.0, g.to.w > 0.5);
}

// How much of the sun gets to a place x on a glass: past the dunes to a mirror, or, out of a door, past the
// dunes of where it leads. Worked out here, or (\`glassSunAt\`) read from a small picture of each glass made once
// (\`glassBake\`), GLASS_U across and GLASS_V up it, side by side.
const GLASS_U = 32;
const GLASS_V = 128;
@group(0) @binding(27) var glassSunTex: texture_2d<f32>;

fn glassSun(g: Glass, x: vec3f, dn: f32) -> f32 {
  if (g.to.w > 0.5) {
    return groundShade(turn(x, g.rot.xy) + g.to.xyz + vec3f(0.0, 0.02, 0.0), P.sun.xyz);
  }
  return groundShade(x - sign(dn) * g.n.xyz * 0.02, P.sun.xyz);
}
fn glassSunAt(i: i32, g: Glass, x: vec3f) -> f32 {
  let a = dot(x - g.c.xyz, vec3f(g.n.z, 0.0, -g.n.x));
  let uv = clamp(vec2f(a / (2.0 * g.c.w) + 0.5, (x.y - g.c.y) / g.n.w), vec2f(0.5 / f32(GLASS_U), 0.5 / f32(GLASS_V)), vec2f(1.0 - 0.5 / f32(GLASS_U), 1.0 - 0.5 / f32(GLASS_V)));
  return textureSampleLevel(glassSunTex, edgeS, vec2f((f32(i) + uv.x) * f32(GLASS_U) / f32(textureDimensions(glassSunTex).x), uv.y), 0.0).x;
}

@fragment
fn glassBake(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let i = i32(at.x) / GLASS_U;
  let uv = vec2f((at.x - f32(i * GLASS_U)) / f32(GLASS_U), at.y / f32(GLASS_V));
  let g = P.glass[i];
  let x = g.c.xyz + vec3f(g.n.z, 0.0, -g.n.x) * (uv.x - 0.5) * 2.0 * g.c.w + vec3f(0.0, uv.y * g.n.w, 0.0);
  return vec4f(glassSun(g, x, dot(g.sun.xyz, g.n.xyz)), 0.0, 0.0, 0.0);
}

// --- boulders: balls cut by flat faces

// (They are kept eight to a group, neighbours together, each group in a ball of its own: a ray that misses the
// group's ball has missed all eight. And kept apart, middles in one list and faces in another: asking every
// boulder in turn, each a long record, cost a third of the frame.)
const FACES = 16;
struct Rocks {
  count: vec4f, // how many boulders, how many groups
  group: array<vec4f, 8>, // a ball round each group's boulders and the sand they darken
  c: array<vec4f, 64>, // a boulder's middle, and the radius of its ball
  how: array<vec4f, 64>, // how light, how far its edges are worn round (metres), how big
  face: array<vec4f, 1024>, // the way each face looks, and how far from the middle it is
};
@group(0) @binding(24) var<uniform> rocks: Rocks;

// For a ray from the eye there is a quicker way than asking every glass and boulder: the screen is cut into
// tiles, and for each the glasses and boulders that can show in it are worked out beforehand (index.ts), a bit
// each: glasses in .xy, boulders in .zw.
@group(0) @binding(25) var<uniform> tiles: array<vec4u, 160>;

// the first n bits
fn ones(n: i32) -> vec2u {
  let lo = select((1u << u32(clamp(n, 0, 31))) - 1u, 0xffffffffu, n >= 32);
  let hi = select((1u << u32(clamp(n - 32, 0, 31))) - 1u, 0xffffffffu, n >= 64);
  return vec2u(lo, hi);
}

// a ray and boulder i: is it nearer than what the ray has met so far (*tk, *ik), or its edge within a pixel
fn rockTry(i: i32, ro: vec3f, rd: vec3f, gone: f32, tk: ptr<function, f32>, ik: ptr<function, i32>, tedge: ptr<function, f32>) {
  let sp = rockSpan(i, ro, rd);
  if (sp.x < 1e-3 || sp.x > *tk) {
    return;
  }
  if (abs(sp.y - sp.x) < 2.0 * P.edge.x * (gone + sp.x) * P.up.w) {
    *tedge = min(*tedge, sp.x);
  }
  if (sp.x < sp.y) {
    *tk = sp.x;
    *ik = i;
  }
}

// does a ray pass through a group's ball, before \`far\`?
fn rockGroup(g: i32, ro: vec3f, rd: vec3f, far: f32) -> bool {
  let s = rocks.group[g];
  let oc = ro - s.xyz;
  let b = dot(oc, rd);
  let h = b * b - dot(oc, oc) + s.w * s.w;
  if (h <= 0.0) {
    return false;
  }
  let q = sqrt(h);
  return q - b > 0.0 && -b - q < far;
}

// the stretch of a ray that is inside a boulder: from .x to .y along it, and none if .x is the greater. (Close to
// its outline the stretch is short, in or out, which is how its edge is known.)
fn rockSpan(i: i32, ro: vec3f, rd: vec3f) -> vec2f {
  let c = rocks.c[i];
  let oc = ro - c.xyz;
  let b = dot(oc, rd);
  let h = b * b - dot(oc, oc) + c.w * c.w;
  if (h <= 0.0) {
    return vec2f(1e9, -1e9);
  }
  let q = sqrt(h);
  var tn = -b - q;
  var tf = -b + q;
  if (tf < 0.0) {
    return vec2f(1e9, -1e9);
  }
  for (var f = 0; f < FACES; f++) {
    let pl = rocks.face[i * FACES + f];
    let dn = dot(pl.xyz, rd);
    let s = pl.w - dot(pl.xyz, oc);
    if (dn > 1e-6) {
      tf = min(tf, s / dn);
    } else if (dn < -1e-6) {
      tn = max(tn, s / dn);
    } else if (s < 0.0) {
      return vec2f(1e9, -1e9);
    }
  }
  return vec2f(tn, tf);
}

// what the boulders leave a point: of the sun (to: the way to it), and of the sky, which one hides from the sand
// at its foot
fn rockShade(p: vec3f, to: vec3f) -> vec2f {
  var lit = 1.0;
  var open = 1.0;
  let count = i32(rocks.count.x);
  let across = dot(p.xz, P.side.xy);
  for (var i = 0; i < count; i++) {
    let c = rocks.c[i];
    // (only those in whose stripe along the sun's way the point lies)
    if (abs(dot(c.xz, P.side.xy) - across) > 1.6 * c.w + 0.7) {
      continue;
    }
    let oc = p - c.xyz;
    let rr = c.w * c.w;
    open *= 0.5 + 0.5 * smoothstep(0.45 * rr, 2.4 * rr, dot(oc, oc));
    let sp = rockSpan(i, p, to);
    let t = max(sp.x, 0.0);
    let w = 3.0 * (t * P.sky.x + 0.004);
    lit *= smoothstep(-w, w, t - sp.y);
  }
  return vec2f(lit, open);
}

// --- sand

// smooth noise 0..1, and how it changes across and along (a picture of it, see tops.wgsl; the texel middles are
// where the noise was worked out, hence the half texel)
fn noised(x: vec2f) -> vec3f {
  return textureSampleLevel(noiseTex, lin, (x * 8.0 + 0.5) / 1024.0, 0.0).xyz;
}

// Wind ripples: how they tilt the sand (across, along) and how high they stand (metres).
// \`foot\` is the pixel's size on the ground, across the view and along it, \`view\` the way the eye looks over the
// ground, and \`slid\` how far the ground slides under a pixel while one frame is taken: ripples finer than a
// pixel, or that slide most of their own length in a frame, are smoothed away instead of flickering.
//
// A ripple field is crests across the wind that wander, and every so often one ends or two join. Pushing the
// crests about by a noise does the wandering; pushing them by a finer, stronger one tears them, which is where
// the ends and joins come from.
fn ripples(xz: vec2f, foot: vec2f, view: vec2f, slid: vec2f) -> vec3f {
  let wind = normalize(P.wave.xy);
  var made = vec3f(0.0);
  for (var k = 0; k < 1; k++) {
    let len = P.ripple.x;
    let a = select(0.5, -0.08, k == 0);
    let d = vec2f(wind.x * cos(a) - wind.y * sin(a), wind.x * sin(a) + wind.y * cos(a));
    let along = vec2f(-d.y, d.x);
    // (stretched along the crests: they are long things)
    let q = vec2f(dot(xz, d), dot(xz, along) * 0.3);
    let w1 = noised(q / (len * 2.2) + f32(k) * 17.0);
    let w2 = noised(q / (len * 11.0) + 5.0 + f32(k) * 3.0);
    let w3 = noised(xz / (len * 60.0) + 2.0 + f32(k) * 7.0);
    let g1 = (d * w1.y + along * 0.3 * w1.z) / (len * 2.2);
    let g2 = (d * w2.y + along * 0.3 * w2.z) / (len * 11.0);
    let phase = q.x / len + 0.55 * w1.x + 1.6 * w2.x + 3.0 * w3.x;
    let dphase = d / len + 0.55 * g1 + 1.6 * g2 + 3.0 * w3.yz / (len * 60.0);
    let across = abs(dot(dphase, view)) * foot.y + abs(dot(dphase, vec2f(-view.y, view.x))) * foot.x;
    let s = dot(slid, dphase) * PI;
    let blur = select(sin(s) / s, 1.0, abs(s) < 1e-3) * (1.0 - smoothstep(0.7, 1.3, abs(s) / PI));
    let keep = smoothstep(0.55, 0.2, across) * blur;
    // taller here, lower there
    let tall = P.ripple.y * len / P.ripple.x * keep * (0.55 + 0.9 * w3.x);
    let turnA = 2.0 * PI * phase;
    // a ripple is not a sine: a long back, a short steep front
    made += tall * vec3f((cos(turnA) + 0.6 * cos(2.0 * turnA + 1.1) + 0.2 * cos(3.0 * turnA + 2.0)) * 2.0 * PI * dphase, sin(turnA) + 0.3 * sin(2.0 * turnA + 1.1) + 0.07 * sin(3.0 * turnA + 2.0));
  }
  return made;
}

struct Sand {
  col: vec3f,
  shine: f32, // the share of the ray that goes on, as off water
  up: vec3f, // off what
  thin: f32, // 1 where the ray would be out of the sand again within a pixel or two: a crest's edge
};

// The sun's light on the ground, as far as it does not hang on the way the eye looks: how much of the sun gets to
// a point past the dunes, the glasses and the boulders, and how much of the sky the boulders leave it. Neither
// changes, so both are worked out once, for the ground about the glasses (\`lightBake\`, texels a few centimetres
// across), and read back. (The sun the glasses throw is not baked here: on rippled sand it hangs on the way
// each ripple faces each glass, and kept for a place it would need the way of every glass that lights it. What
// is dear in it, whether the sun gets to the glass at all, is baked on the glass instead: see \`glassSunAt\`.)
@group(0) @binding(26) var litTex: texture_2d<f32>;

@fragment
fn lightBake(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let xz = P.lit.xy + at.xy * P.lit2.x;
  let p = vec3f(xz.x, ground(xz), xz.y);
  let sun = P.sun.xyz;
  let rocky = rockShade(p + vec3f(0.0, 0.03, 0.0), sun);
  return vec4f(groundShade(p + vec3f(0.0, 0.03, 0.0), sun) * glassShade(p, sun) * rocky.x, rocky.y, 0.0, 0.0);
}

// (\`cheap\`: the ray has been off a mirror or a door, and is not to be lit more finely than the picture can)
fn sandAt(p: vec3f, rd: vec3f, gone: f32, vel: vec3f, cheap: bool) -> Sand {
  let lay = layAt(p.xz);
  let f = fieldOf(lay.a, lay.b);
  let foot = gone * P.up.w;
  let lie = slopeAt(lay, p.xz, clamp(foot, 0.04, 3.0));
  let steep = length(lie);
  let nm = normalize(vec3f(-lie.x, 1.0, -lie.y));
  let graze = max(-dot(rd, nm), 0.0);

  // wet, where a pan holds water: an uneven shore
  let shore = 0.6 * noised(p.xz * 0.09).x + 0.3 * noised(p.xz * 0.37).x + 0.1 * noised(p.xz * 1.7).x;
  let wet = smoothstep(0.47, 0.53, f.pan + (shore - 0.5) * 0.45) * P.mirage.z;

  let view = normalize(rd.xz + vec2f(1e-5, 0.0));
  let rip = ripples(p.xz, vec2f(foot, foot / max(graze, 0.04)), view, vel.xz) * (1.0 - smoothstep(0.4, 0.58, steep)) * (1.0 - 0.9 * wet);
  let n = normalize(vec3f(-lie.x - rip.x, 1.0, -lie.y - rip.y));

  let sun = P.sun.xyz;
  let facing = dot(n, sun);
  var direct = 0.0;
  var open = 1.0;
  // the light as baked, where there is one and it is fine enough for this pixel; else worked out here
  let uvL = (p.xz - P.lit.xy) * P.lit.zw;
  if (P.lit2.z > 0.5 && all(uvL > vec2f(0.0)) && all(uvL < vec2f(1.0)) && (cheap || foot >= P.lit2.y * P.lit2.x)) {
    let b = textureSampleLevel(litTex, edgeS, uvL, 0.0);
    if (facing > 0.0 && dot(nm, sun) > -0.08) {
      direct = facing * b.x;
    }
    direct += glassLight(p, n);
    open = b.y;
  } else {
    let rocky = rockShade(p + vec3f(0.0, 0.03, 0.0), sun);
    if (facing > 0.0 && dot(nm, sun) > -0.08) {
      direct = facing * groundShade(p + vec3f(0.0, 0.03, 0.0), sun) * glassShade(p, sun) * rocky.x;
    }
    direct += glassLight(p, n);
    open = rocky.y;
  }
  // the troughs of ripples see less of the sky, and so does the sand at a boulder's foot
  let hollow = (1.0 - 0.35 * clamp(-rip.z / max(P.ripple.y, 1e-4), 0.0, 1.0)) * open;
  // the sand is not one colour: broad stains, and near the eye its grains
  let grains = (noised(p.xz * 37.0).x + noised(p.xz * 131.0).x - 1.0) * (1.0 - smoothstep(0.004, 0.03, foot / max(graze, 0.1)));
  let tone = P.sand.rgb * (0.9 + 0.2 * noised(p.xz * 0.045).x + 0.07 * grains) * mix(1.0, 0.5, wet);
  var col = tone * (P.sunTone.rgb * direct / PI + shedOn(n) * hollow * P.ripple.w);
  // grains glint back at a low sun
  let mid = normalize(sun - rd);
  col += P.sunTone.rgb * P.sand.w * pow(max(dot(n, mid), 0.0), 60.0) * step(0.0, facing) * direct / max(facing, 0.05) * 0.1;

  var s: Sand;
  s.col = col;
  // the mirage: flat hot ground, seen shallower than some angle, shows what is beyond it upside down
  let level = 1.0 - smoothstep(0.025, 0.09, steep);
  let hot = P.mirage.y * level * (1.0 - smoothstep(0.55 * P.mirage.x, P.mirage.x, graze));
  let water = wet * (0.02 + 0.98 * pow(1.0 - graze, 5.0));
  s.shine = max(hot, water);
  s.up = vec3f(0.0, 1.0, 0.0);
  if (s.shine > 0.004) {
    // and it trembles
    let beat = 2.0 * PI * P.size.w * P.wave.w;
    let wob = noised(p.xz * vec2f(0.05, 0.3) + 3.0 * vec2f(cos(beat), sin(beat))).yz + noised(p.xz * vec2f(0.21, 0.9) - 2.0 * vec2f(cos(beat), sin(beat))).yz;
    s.up = normalize(vec3f(0.0, 1.0, 0.0) + vec3f(wob.x, 0.0, wob.y) * P.mirage.w * mix(1.0, 0.15, wet) + (n - nm) * wet * 0.15);
  }
  // would the ray be out of the sand again, a couple of pixels in?
  let inside = min(2.0 * foot / max(graze, 0.03), 40.0 * foot + 0.3);
  let q = p + rd * inside;
  s.thin = step(ground(q.xz) + 0.25 * foot, q.y);
  return s;
}

// what a boulder looks like where a ray meets it
fn rockAt(i: i32, p: vec3f, rd: vec3f, gone: f32) -> vec3f {
  let c = rocks.c[i];
  let how = rocks.how[i];
  let q = p - c.xyz;
  // the face it is on, and near an edge some of the next one too: edges are worn round
  let far = length(q);
  var least = max(c.w - far, 0.0);
  var face = q / far;
  var n = face * exp(-least / how.y);
  for (var f = 0; f < FACES; f++) {
    let pl = rocks.face[i * FACES + f];
    let s = max(pl.w - dot(pl.xyz, q), 0.0);
    n += pl.xyz * exp(-s / how.y);
    if (s < least) {
      least = s;
      face = pl.xyz;
    }
  }
  n = normalize(n);
  // rough, at two sizes, as far as a pixel can show
  let foot = gone * P.up.w;
  let k = 2.2 / how.z;
  let keep = vec2f(1.0 - smoothstep(0.25, 0.8, foot * k), 1.0 - smoothstep(0.25, 0.8, foot * k * 5.0));
  let a = noised(q.xz * k + c.xz) * keep.x + 0.35 * noised(q.xz * k * 5.0 + 3.0) * keep.y;
  let b = noised(q.xy * k + c.zx + 7.0) * keep.x + 0.35 * noised(q.xy * k * 5.0 + 11.0) * keep.y;
  let d = noised(q.zy * k + c.xz + 13.0) * keep.x + 0.35 * noised(q.zy * k * 5.0 + 17.0) * keep.y;
  let bump = vec3f(a.y + b.y, b.z + d.z, a.z + d.y);
  n = normalize(n - P.rock.w * (bump - n * dot(bump, n)));

  let sun = P.sun.xyz;
  let facing = dot(n, sun);
  let lifted = p + face * 0.004;
  var direct = 0.0;
  if (facing > 0.0 && dot(face, sun) > -0.1) {
    direct = facing * groundShade(lifted, sun) * glassShade(lifted, sun) * rockShade(lifted, sun).x;
  }
  direct += glassLight(lifted, n);
  // sand lies banked against its foot, and on whatever of it looks up; low down it sees little of the sky
  let over = p.y - ground(p.xz);
  let sandy = max(0.85 * (1.0 - smoothstep(0.0, 0.2 * how.z + 0.02, over)), 0.6 * smoothstep(0.7, 0.97, n.y) * (0.5 + a.x));
  let stone = P.rock.rgb * how.x * (0.6 + 0.3 * (a.x + b.x + d.x));
  let tone = mix(stone, P.sand.rgb * 0.92, sandy);
  let open = mix(0.4, 1.0, smoothstep(0.0, 0.6 * how.z, over));
  return tone * (P.sunTone.rgb * direct / PI + shedOn(n) * open * P.ripple.w);
}

// --- the oasis: three screens of palms, one behind another, far off at the end of the lane

fn grove(ro: vec3f, rd: vec3f, tmax: f32, gone: f32, col: ptr<function, vec3f>, thr: ptr<function, vec3f>) {
  if (abs(rd.z) < 1e-5) {
    return;
  }
  for (var j = 0; j < 3; j++) {
    // the nearest first
    let k = select(2 - j, j, rd.z > 0.0);
    let z = P.oasis.y + (f32(k) - 1.0) * P.oasis2.w;
    let t = (z - ro.z) / rd.z;
    if (t <= 0.0 || t >= tmax) {
      continue;
    }
    let p = ro + rd * t;
    var uv = vec2f((p.x - P.oasis.x) / (2.0 * P.oasis.w) + 0.5, 1.0 - (p.y - P.oasis.z) / P.oasis2.x);
    if (uv.x <= 0.0 || uv.x >= 1.0 || uv.y <= 0.0 || uv.y >= 1.0) {
      continue;
    }
    let far = gone + t;
    let lod = log2(max(far * P.up.w / (2.0 * P.oasis.w / 4096.0), 1.0));
    let tex = textureSampleLevel(groveTex, edgeS, vec2f(uv.x, (f32(k) + uv.y) / 3.0), lod);
    // come near, and it is not there
    let a = tex.a * smoothstep(P.oasis2.y, P.oasis2.z, far);
    if (a <= 0.003) {
      continue;
    }
    let body = tex.rgb / max(tex.a, 1e-3);
    // lit from behind: leaves let some of the sun through, trunks none
    let leaf = clamp((body.g - body.r) * 4.0, 0.0, 1.0);
    let through = pow(max(dot(rd, P.sun.xyz), 0.0), 3.0) * leaf;
    let lit = body * (shedOn(vec3f(0.0, 0.3, -1.0)) * 1.3 + P.sunTone.rgb / PI * (0.12 + 0.9 * through));
    let clearT = exp(-P.air.x * t);
    *col += *thr * a * mix(airOf(rd), lit, clearT);
    *thr *= 1.0 - a;
  }
}

// --- a glass's rim

// which way is out of a glass's outline, in its plane, at p
fn outward(g: Glass, p: vec3f) -> vec3f {
  let along = vec3f(g.n.z, 0.0, -g.n.x);
  let e = 0.003;
  let dx = outline(g, p + along * e) - outline(g, p - along * e);
  let dy = outline(g, p + vec3f(0.0, e, 0.0)) - outline(g, p - vec3f(0.0, e, 0.0));
  return normalize(along * dx + vec3f(0.0, dy, 0.0) + vec3f(1e-7));
}

// Dark metal, flat where it meets the glass and rounded over to its outer edge, so that somewhere across it
// it faces the way that sends the sun to the eye: a thin glint along the edges, and the rest near black.
//
// The glint is far narrower than the rim, and the rim, far off, narrower than a pixel: taken at one place, it
// comes out in specks. So it is the mean over the part of the rim a pixel takes in (\`px\` across it, about
// \`dg\`, how far in from the outline the ray is; \`band\` how far in the rim goes, past its own width the side).
fn rimAt(i: i32, g: Glass, p: vec3f, rd: vec3f, nn: vec3f, dg: f32, band: f32, px: f32, out: vec3f) -> vec3f {
  let sun = P.sun.xyz;
  // how much of the sun gets there: on a mirror, as baked for the place on it; on a door, worked out
  var lit = 1.0;
  if (g.to.w > 0.5) {
    lit = groundShade(p + nn * 0.01, sun);
  } else if (P.lit2.z > 0.5) {
    lit = glassSunAt(i, g, p);
  } else {
    lit = glassSun(g, p, dot(g.sun.xyz, g.n.xyz));
  }
  let lo = max(dg - 0.5 * px, -band);
  let hi = min(dg + 0.5 * px, 0.0);
  let taps = select(1, 8, hi - lo > 0.01 * P.air.z);
  let h = normalize(sun - rd);
  let k = P.frame.w;
  var c = vec3f(0.0);
  for (var j = 0; j < taps; j++) {
    let x = select(clamp(dg, -band, 0.0), mix(lo, hi, (f32(j) + 0.5) / f32(taps)), taps > 1);
    let u = select(1.0, clamp((x + P.air.z) / max(P.air.z, 1e-4), 0.0, 1.0), x > -P.air.z);
    let a = 1.5707963 * P.frame2.z * smoothstep(0.15, 1.0, u);
    let n = normalize(nn * cos(a) + out * sin(a));
    let facing = max(dot(n, sun), 0.0);
    let fres = 0.04 + 0.96 * pow(1.0 - max(dot(n, -rd), 1e-3), 5.0);
    let spec = pow(max(dot(n, h), 0.0), k) * (k + 8.0) / (8.0 * PI) * facing * fres;
    var back = reflect(rd, n);
    back.y = abs(back.y);
    c += P.frame.rgb * (shedOn(n) * P.ripple.w + P.sunTone.rgb * facing * lit / PI) + P.frame2.y * (P.sunTone.rgb * spec * lit + 0.2 * fres * sky(back));
  }
  return c / f32(taps);
}

// --- a ray

// What a ray can meet once it is off a glass, as bits like the tiles' (glasses .xy, boulders .zw), worked out in
// index.ts. All that a mirror shows is what an eye would see through it from where the eye's image in the mirror
// is, and all that a door shows, what the eye would see through it from where the door takes the eye: so for a
// ray from the eye, \`seen[i]\` is what is in that view of glass i. Off a glass again, or off the mirage, the eye
// is no help: \`sides[2i]\` is what is on the front of glass i (for a door, ahead of it where it leads), and
// \`sides[2i + 1]\` what is behind it.
struct Lists {
  seen: array<vec4u, 40>,
  sides: array<vec4u, 80>,
};
@group(0) @binding(28) var<uniform> lists: Lists;

// (\`first\`: the glasses and boulders the ray can meet before it has met anything; \`tiled\` says they are not
// simply all of them, and that the ray is from the eye)
fn trace(ro0: vec3f, rd0: vec3f, first: vec4u, tiled: bool) -> vec4f {
  var ro = ro0;
  var rd = rd0;
  var vel = P.vel.xyz;
  var thr = vec3f(1.0);
  var col = vec3f(0.0);
  var gone = 0.0;
  var flag = 0.0;
  var skip = -1;
  var done = false;
  var mirrored = false; // off a mirror yet (not through a door: what a door shows must be lit as if seen at first hand)
  let pix = P.up.w;
  let every = ones(i32(P.wave.z));
  // what this bounce can meet, and whether that is known (or is all there is)
  var can = first;
  var known = tiled;
  let bounces = i32(P.tune.z);
  for (var bounce = 0; bounce < bounces; bounce++) {
    // so little is left of the ray that what it would meet hardly shows: the air that way stands for it
    if (bounce > 0 && max(max(thr.r, thr.g), thr.b) < P.edge.w) {
      break;
    }
    var tg = 20000.0;
    var ig = -1;
    var dg = 0.0;
    var gdn = 1.0; // how square on the ray meets it
    var tedge = 1e9;
    // the nearest glass the ray passes just outside of, within half a pixel: its rim shows a little (see below)
    var tf = 1e9;
    var jf = -1;
    var df = 0.0;
    let some = select(every, can.xy, known);
    for (var word = 0; word < 2; word++) {
      var bits = some[word];
      while (bits != 0u) {
        let i = i32(countTrailingZeros(bits)) + 32 * word;
        bits &= bits - 1u;
        if (i == skip) {
          continue;
        }
        let g = P.glass[i];
        let dn = dot(rd, g.n.xyz);
        if (abs(dn) < 1e-5) {
          continue;
        }
        let t = dot(g.c.xyz - ro, g.n.xyz) / dn;
        if (t < 1e-3 || t > tg) {
          continue;
        }
        let d = outline(g, ro + rd * t);
        if (abs(d) < P.edge.x * (gone + t) * pix / max(abs(dn), 0.08)) {
          tedge = min(tedge, t);
        }
        if (d < 0.0) {
          tg = t;
          ig = i;
          dg = d;
          gdn = dn;
        } else if (P.frame2.x > 0.5 && t < tf && d < 0.6 * (gone + t) * pix / max(abs(dn), 0.05)) {
          tf = t;
          jf = i;
          df = d;
        }
      }
    }
    var tk = tg;
    var ik = -1;
    if (known) {
      for (var word = 2; word < 4; word++) {
        var bits = can[word];
        while (bits != 0u) {
          let i = i32(countTrailingZeros(bits)) + 32 * (word - 2);
          bits &= bits - 1u;
          rockTry(i, ro, rd, gone, &tk, &ik, &tedge);
        }
      }
    } else {
      for (var k = 0; k < i32(rocks.count.y); k++) {
        if (!rockGroup(k, ro, rd, tk)) {
          continue;
        }
        for (var i = k * 8; i < min(k * 8 + 8, i32(rocks.count.x)); i++) {
          rockTry(i, ro, rd, gone, &tk, &ik, &tedge);
        }
      }
    }
    let r = reach(ro, rd, 0.0, tk, pix, gone);
    var t = tk;
    var hit = 0; // nothing, ground, glass, a boulder
    if (r.t >= 0.0) {
      t = r.t;
      hit = 1;
    } else if (ik >= 0) {
      hit = 3;
    } else if (ig >= 0) {
      hit = 2;
    }
    // an edge within a pixel of the ray: this pixel wants more than one
    if (tedge <= t + 1e-3 || (hit != 1 && r.near < 1.25 * P.edge.x)) {
      flag = 1.0;
    }
    // A ray that passes just outside a glass, within half a pixel, takes as much of its rim as that half pixel
    // has, as the rays just inside do: so the rim's outer edge is as soft as its inner one, however thin it is.
    if (jf >= 0 && tf < t && jf != ig) {
      let gf = P.glass[jf];
      let pf = ro + rd * tf;
      let dnf = dot(rd, gf.n.xyz);
      let nnf = select(-gf.n.xyz, gf.n.xyz, dnf < 0.0);
      let bandf = P.air.z + P.frame2.w * sqrt(max(1.0 - dnf * dnf, 0.0)) / max(abs(dnf), 0.02);
      let outf = outward(gf, pf);
      let pxf = 1.2 * (gone + tf) * pix / max(length(outf - rd * dot(outf, rd)), 0.05);
      let coverf = clamp((min(df + 0.5 * pxf, 0.0) - max(df - 0.5 * pxf, -bandf)) / pxf, 0.0, 1.0);
      if (coverf > 0.0) {
        col += thr * coverf * mix(airOf(rd), rimAt(jf, gf, pf, rd, nnf, df, bandf, pxf, outf), exp(-P.air.x * tf));
        thr *= 1.0 - coverf;
      }
    }
    grove(ro, rd, t, gone, &col, &thr);
    if (hit == 0) {
      col += thr * (sky(rd) + sunDisc(rd));
      done = true;
      break;
    }
    let clearT = exp(-P.air.x * t);
    col += thr * (1.0 - clearT) * airOf(rd);
    thr *= clearT;
    gone += t;
    let p = ro + rd * t;
    if (hit == 1) {
      let s = sandAt(p, rd, gone, vel, mirrored);
      flag = max(flag, s.thin);
      col += thr * s.col * (1.0 - s.shine);
      if (s.shine < 0.004) {
        done = true;
        break;
      }
      thr *= s.shine;
      rd = reflect(rd, s.up);
      rd.y = abs(rd.y);
      vel = reflect(vel, s.up);
      ro = p + vec3f(0.0, 0.3, 0.0);
      skip = -1;
      known = false;
      continue;
    }
    if (hit == 3) {
      col += thr * rockAt(ik, p, rd, gone);
      done = true;
      break;
    }
    let g = P.glass[ig];
    let front = dot(rd, g.n.xyz) < 0.0;
    let nn = select(-g.n.xyz, g.n.xyz, front);
    // (what it can meet next: through a door it goes on ahead of where the door leads, off a mirror back on the
    // side it came from)
    // (a door's rim is steel, and sends a ray back, not through: no list fits it, and it is thin)
    can = select(lists.sides[2 * ig + select(1, 0, front)], lists.seen[ig], bounce == 0 && tiled && P.edge.z < 0.5);
    known = P.edge.z < 0.5 && !(dg > -P.air.z && g.to.w > 0.5 && P.frame2.x < 0.5);
    // (a glass has a thickness, and seen edge on its side shows: as a rim as wide as that side looks, in its
    // own plane)
    let side = P.frame2.w * sqrt(max(1.0 - gdn * gdn, 0.0)) / max(abs(gdn), 0.02);
    let band = P.air.z + side;
    // A rim is not left to the rays that happen to meet it, which for one narrower than a pixel are few: a ray
    // stands for a pixel's width across the rim (taken in the glass's plane, as far as the rim's way out is
    // across the ray), and \`cover\` is how much of that is rim; through the rest the glass beneath shows. So a
    // thin rim is a faint line a pixel wide, and a wide one has soft edges.
    if (P.frame2.x > 0.5 && dg > -(band + gone * pix / 0.05)) {
      let out = outward(g, p);
      let px = 1.2 * gone * pix / max(length(out - rd * dot(out, rd)), 0.05);
      if (dg > -(band + 0.5 * px)) {
        let cover = clamp((min(dg + 0.5 * px, 0.0) - max(dg - 0.5 * px, -band)) / px, 0.0, 1.0);
        col += thr * cover * rimAt(ig, g, p, rd, nn, dg, band, px, out);
        if (cover > 0.999) {
          done = true;
          break;
        }
        thr *= 1.0 - cover;
      }
    }
    if (dg > -P.air.z && P.frame2.x < 0.5) {
      // its rim: polished steel
      thr *= vec3f(0.3, 0.29, 0.28);
    } else if (g.to.w > 0.5 && front) {
      // a door. A little of this side's sky glints on it, and the rest is the world from its start
      // (less of it the nearer the eye comes, and none as it goes through: the door must not be felt)
      let glint = P.air.y * (0.2 + 0.8 * pow(1.0 - abs(dot(rd, nn)), 3.0)) * smoothstep(0.5, 12.0, gone);
      var back = reflect(rd, nn);
      back.y = abs(back.y);
      col += thr * glint * sky(back);
      thr *= 1.0 - glint;
      ro = turn(p, g.rot.xy) + g.to.xyz;
      rd = turn(rd, g.rot.xy);
      vel = turn(vel, g.rot.xy);
      skip = -1;
      continue;
    } else {
      thr *= P.air.w * vec3f(0.97, 0.985, 1.0);
    }
    rd = reflect(rd, nn);
    vel = reflect(vel, nn);
    ro = p + nn * 1e-3;
    skip = ig;
    mirrored = true;
  }
  if (!done) {
    col += thr * airOf(rd);
  }
  return vec4f(col, flag);
}

fn shoot(at: vec2f) -> vec4f {
  let ndc = vec2f(at.x / P.size.x * 2.0 - 1.0, 1.0 - at.y / P.size.y * 2.0);
  if (P.map.w > 1.5) {
    // the picture of the sky, as it is kept
    return vec4f(textureSampleLevel(skyTex, skyS, vec2f(at.x / P.size.x, 1.0 - at.y / P.size.y), 0.0).rgb, 0.0);
  }
  if (P.map.w > 0.5) {
    // looking straight down, for laying things out
    let ro = vec3f(P.map.x + ndc.x * P.map.z * P.size.x / P.size.y, 300.0, P.map.y + ndc.y * P.map.z);
    return trace(ro, normalize(vec3f(0.0, -1.0, 1e-4)), vec4u(0u), false);
  }
  let tile = min(vec2u(at / P.size.xy * vec2f(16.0, 10.0)), vec2u(15u, 9u));
  return trace(P.eye.xyz, normalize(P.fore.xyz + P.right.xyz * ndc.x + P.up.xyz * ndc.y), tiles[tile.y * 16u + tile.x], P.edge.z < 0.5);
}

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

// nothing brighter than \`bright\` (the sun is, thousands of times), but still its own colour
fn tame(c: vec3f) -> vec3f {
  // (a colour that is not a number, or is endless, is none: on some GPUs, now and then, a pixel comes out so;
  // one such pixel goes into every halving of the glow, and comes back as a black octagon a quarter of the
  // screen across. Asked by its bits, as a compiler may take x != x to be false.)
  let bad = (bitcast<vec3u>(c) & vec3u(0x7f800000u)) == vec3u(0x7f800000u);
  let k = max(select(c, vec3f(0.0), bad), vec3f(0.0));
  return k * min(1.0, P.tune.w / max(max(k.r, k.g), max(k.b, 1e-6)));
}

// A pixel is one ray through its middle. Where that ray passed within a pixel of an edge (of a glass, of a
// crest against what is behind it) the pixel is marked, in alpha, and gets four more rays afterwards.
@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let c = shoot(at.xy);
  if (P.tune.y > 2.5) {
    // what it cost: black none, through red and yellow to white at 600 looks at the ground
    let w = work / 200.0;
    return vec4f(clamp(vec3f(w, w - 1.0, w - 2.0), vec3f(0.0), vec3f(1.0)), 0.0);
  }
  if (P.tune.y > 1.5 && c.a > 0.5) {
    return vec4f(1.0, 0.0, 1.0, 0.0);
  }
  return vec4f(tame(c.rgb), c.a * step(0.5, P.tune.y));
}

// The four more rays. Done in the pixel's own shader they made the whole picture take three times as long,
// though only a pixel in fifty is marked: the GPU shades pixels in batches, and a batch takes as long as its
// slowest pixel. So the marked pixels are listed (\`gather\`), and the list is worked through on its own
// (\`mend\`), every batch of it full.
struct Marked {
  count: atomic<u32>,
  list: array<u32>,
};
@group(0) @binding(21) var traced: texture_2d<f32>;
@group(0) @binding(22) var<storage, read_write> marked: Marked;
@group(0) @binding(23) var mended: texture_storage_2d<rgba16float, write>;

@compute @workgroup_size(8, 8)
fn gather(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(traced);
  if (id.x >= size.x || id.y >= size.y) {
    return;
  }
  if (textureLoad(traced, id.xy, 0).a > 0.5) {
    let i = atomicAdd(&marked.count, 1u);
    if (i < arrayLength(&marked.list)) {
      marked.list[i] = id.x | (id.y << 16u);
    }
  }
}

@compute @workgroup_size(64)
fn mend(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= min(atomicLoad(&marked.count), arrayLength(&marked.list))) {
    return;
  }
  let packed = marked.list[id.x];
  let at = vec2u(packed & 0xffffu, packed >> 16u);
  let spread = array<vec2f, 4>(vec2f(0.125, -0.375), vec2f(-0.375, -0.125), vec2f(0.375, 0.125), vec2f(-0.125, 0.375));
  let pair = array<vec2f, 2>(vec2f(-0.3125, 0.1875), vec2f(0.1875, -0.3125));
  // (four of them, or where that is too dear, two)
  let more = i32(P.edge.y);
  var col = textureLoad(traced, at, 0).rgb;
  for (var i = 0; i < more; i++) {
    col += tame(shoot(vec2f(at) + 0.5 + select(spread[i], pair[i & 1], more == 2)).rgb);
  }
  textureStore(mended, at, vec4f(col / f32(more + 1), 1.0));
}
`,Oo=`// The traced picture, put on the screen: bright things glow, the whole is brought into the range a screen has
// and tinted, and a little grain goes over it.

struct Shown {
  size: vec4f, // of the screen, then exposure and grain
  more: vec4f, // frame, vignette, how much glow, how much colour
  wash: vec4f, // a colour over everything, and how far the glow spreads
  dusk: vec4f, // how far the colours are pushed toward dusk
};
@group(0) @binding(0) var<uniform> S: Shown;
@group(0) @binding(1) var traced: texture_2d<f32>;
@group(0) @binding(2) var soft: sampler;
@group(0) @binding(3) var glow: texture_2d<f32>;

@vertex
fn vert(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

// The glow: the picture halved again and again (\`down\`), then each size added back onto the one above it
// (\`up\`), so every bright thing ends with a wide soft skirt.
@fragment
fn down(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(traced));
  let uv = at.xy * 2.0 * texel;
  var sum = textureSampleLevel(traced, soft, uv, 0.0).rgb * 4.0;
  sum += textureSampleLevel(traced, soft, uv + vec2f(-1.0, -1.0) * texel, 0.0).rgb;
  sum += textureSampleLevel(traced, soft, uv + vec2f(1.0, -1.0) * texel, 0.0).rgb;
  sum += textureSampleLevel(traced, soft, uv + vec2f(-1.0, 1.0) * texel, 0.0).rgb;
  sum += textureSampleLevel(traced, soft, uv + vec2f(1.0, 1.0) * texel, 0.0).rgb;
  return vec4f(sum / 8.0, 1.0);
}
@fragment
fn up(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(traced));
  let uv = at.xy * 0.5 * texel;
  var sum = vec3f(0.0);
  for (var k = 0; k < 4; k++) {
    let o = vec2f(f32(k & 1), f32(k >> 1)) * 2.0 - 1.0;
    sum += textureSampleLevel(traced, soft, uv + o * texel, 0.0).rgb * 2.0;
    sum += textureSampleLevel(traced, soft, uv + vec2f(o.x * f32(k >> 1), o.y * f32(1 - (k >> 1))) * 2.0 * texel, 0.0).rgb;
  }
  return vec4f(sum / 12.0 * S.wash.w, 1.0);
}

// a film's shoulder and toe (Hable), on each colour
fn curve(x: vec3f) -> vec3f {
  let a = 0.22;
  let b = 0.3;
  let c = 0.1;
  let d = 0.2;
  let e = 0.01;
  let f = 0.3;
  return (x * (a * x + c * b) + d * e) / (x * (a * x + b) + d * f) - e / f;
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = at.xy / S.size.xy;
  var col = textureSampleLevel(traced, soft, uv, 0.0).rgb;
  col = mix(col, textureSampleLevel(glow, soft, uv, 0.0).rgb, S.more.z);
  // dusk: blue goes toward violet, cream toward rose
  col = mix(col, vec3f(col.r + 0.2 * col.b, 0.9 * col.g + 0.02 * col.b, col.b + 0.05 * col.r), S.dusk.x);
  col *= S.size.z * S.wash.rgb;
  let away = uv - 0.5;
  col *= 1.0 - S.more.y * dot(away, away) * 1.6;
  col = curve(col) / curve(vec3f(11.2));
  let grey = dot(col, vec3f(0.2126, 0.7152, 0.0722));
  col = mix(vec3f(grey), col, S.more.w);
  col = pow(max(col, vec3f(0.0)), vec3f(1.0 / 2.2));
  let n = fract(52.9829189 * fract(dot(at.xy + S.more.x * vec2f(5.3, 9.1), vec2f(0.06711056, 0.00583715))));
  col += (n - 0.5) * S.size.w;
  return vec4f(col, 1.0);
}
`,cn=36,ae=40,zt=64,bt=4096,me=2048,he=[4096,1536],kt=[512,256],Ye=["size","eye","right","up","fore","vel","sun","sunTone","sky","wave","dune","land","sand","ripple","mirage","oasis","oasis2","air","air2","cloud","cloud2","cloud3","cloud4","cloud5","tune","map","seed","bake","small","small2","rock","edge","side","lit","lit2","frame","frame2"],At=`
struct Glass {
  c: vec4f, // the middle of its lower edge, and half its width
  n: vec4f, // the way its front looks, and its height
  to: vec4f, // a door: what to add to a point, once turned, to have it through; and 1 if it is a door
  rot: vec4f, // a door: the cosine and sine of that turn; then 1 if it is arched
  sun: vec4f, // the way to the sun as its light comes off this (a mirror) or out of it (a door)
};
struct Params {
${Ye.map(n=>`  ${n}: vec4f,`).join(`
`)}
  glass: array<Glass, ${ae}>,
  shade: array<vec4f, ${ae}>, // the stripe along the sun's way a glass shades: from, to, across that way
  shine: array<vec4f, ${ae}>, // and the one it lights: the way across (x, z), then from, to
};
`,rr=`
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var lin: sampler;
@group(0) @binding(2) var ctlA: texture_2d<f32>;
@group(0) @binding(3) var ctlB: texture_2d<f32>;
@group(0) @binding(4) var tops: texture_2d<f32>;
@group(0) @binding(19) var ctlC: texture_2d<f32>;
@group(0) @binding(20) var ctlD: texture_2d<f32>;
`,Uo=document.body.dataset.scene==="far"?"far":"garden",Io={...wo,seed:3,sunTurn:-6,sunHigh:3.5,sunPower:22,sunWide:.5,sunGlare:.35,haze:1,bounce:.6,cover:.62,thick:.012,cloudLow:1500,cloudHigh:3800,cloudAtX:.3,cloudAtZ:.7,veil:.55,veilHigh:8500,cloudSun:.16,cloudSky:1,cloudUnder:.6,cloudAir:65e3,cloudPatch:5200,cloudHeap:4300,cloudWisp:1050,cloudFray:.3,cloudTilt:-6,crests:51,skew:5,duneTall:11,repose:.62,wander:.85,dunes:.2,land:13,lift:4,swell:1.2,pans:0,smallTall:0,smallCrests:186,smallSkew:30,smallWander:2.5,smallUnder:1.5,smallOver:5,smallPatchy:.6,rockTone:"#66504a",rockRough:.25,sandTone:"#dba677",skyFill:1.5,glint:.5,rippleLong:.17,rippleTall:.0055,mirageAngle:1.5,mirage:.95,wet:1,tremble:.003,trembles:40,oasisWide:300,oasisGap:26,vanishFrom:0,vanishTo:1,sight:4.5,doorGlint:.16,rim:.07,silver:.9,rimDark:1,rimTone:"#1c1714",rimGloss:300,rimShine:1,rimRound:1,rimDepth:.025,fov:52,ahead:22,pitch:.04,bank:.3,lookWide:65,lookUp:25,lookDown:18,lookBack:1.4,exposure:1.15,grain:.02,vignette:.25,glow:.07,spread:.9,colour:1.25,cast:"#ffffff",dusk:1,detail:2.2,fpsCap:60,adapt:!0,edges:1,edgeWide:.8,edgeRays:2,tiles:!0,baked:!0,bakeTexels:16,bakeNear:0,cutoff:0,bounces:7,bright:40,view:"fly",mapX:0,mapZ:150,mapSpan:220},qo={far:{},garden:{scene:"garden",mirrors:37,doorWide:3.6,doorTall:7.4,eye:2.1,lane:18,rocks:56,smallTall:1.7,ahead:12,bank:.5,edgeRays:1,detail:2,mapZ:40,mapSpan:70}},h={...Io,...qo[Uo]},Ho={seed:[1,99,1],layout:[1,99,1],mirrors:[0,ae-3,1],doorWide:[2,8,.1],doorTall:[4,14,.1],eye:[.8,8,.05],oasisFar:[300,1500,10],lane:[0,60,1],sunTurn:[-180,180,1],sunHigh:[.5,60,.1],sunPower:[1,60,.5],sunWide:[.2,3,.01],sunGlare:[0,2,.01],haze:[0,6,.05],bounce:[0,3,.01],cover:[0,1,.01],thick:[0,.05,5e-4],cloudLow:[500,4e3,50],cloudHigh:[1e3,8e3,50],cloudAtX:[0,4,.01],cloudAtZ:[0,4,.01],veil:[0,2,.01],veilHigh:[5e3,12e3,100],cloudSun:[0,4,.01],cloudSky:[0,4,.01],cloudUnder:[0,3,.01],cloudAir:[1e4,2e5,1e3],cloudPatch:[1e3,2e4,100],cloudHeap:[1e3,12e3,100],cloudWisp:[200,4e3,50],cloudFray:[0,1,.01],cloudTilt:[-20,10,.5],crests:[10,120,1],skew:[-40,40,1],duneTall:[0,30,.1],repose:[.3,.8,.01],wander:[0,2.5,.01],dunes:[-.6,.6,.01],land:[0,40,.5],lift:[0,20,.5],swell:[0,6,.1],pans:[0,1,.01],smallTall:[0,6,.05],smallCrests:[-400,400,1],smallSkew:[-120,120,1],smallWander:[0,6,.05],smallUnder:[0,12,.1],smallOver:[.1,14,.1],smallPatchy:[0,1,.01],rocks:[0,zt,1],rockSize:[.3,3,.05],rockRough:[0,1,.01],glint:[0,3,.01],skyFill:[0,4,.01],rippleLong:[.05,1,.005],rippleTall:[0,.04,5e-4],mirageAngle:[0,8,.05],mirage:[0,1,.01],wet:[0,1,.01],tremble:[0,.02,2e-4],trembles:[0,120,1],oasisWide:[50,600,5],oasisGap:[0,80,1],vanishFrom:[0,800,5],vanishTo:[1,900,5],sight:[.5,30,.1],doorGlint:[0,.6,.01],rim:[0,.3,.005],silver:[.5,1,.01],rimDark:[0,1,1],rimGloss:[10,3e3,10],rimShine:[0,4,.01],rimRound:[0,1,.01],rimDepth:[0,.2,.005],fov:[20,100,1],ahead:[4,60,1],pitch:[-.3,.3,.005],bank:[0,2,.05],lookWide:[0,170,1],lookUp:[0,80,1],lookDown:[0,80,1],lookBack:[.2,10,.1],exposure:[.1,5,.01],grain:[0,.2,.005],vignette:[0,1.5,.01],glow:[0,.6,.005],spread:[.3,1.2,.01],colour:[0,2,.01],dusk:[0,2,.01],detail:[.2,9,.1],edges:[0,3,1],edgeWide:[.5,2,.05],edgeRays:[1,4,1],bakeTexels:[1,40,1],bakeNear:[0,4,.05],cutoff:[0,.3,.005],bounces:[1,10,1],bright:[2,200,1],mapX:[-600,600,1],mapZ:[-300,1200,1],mapSpan:[20,2e3,5]},or=new Set(["seed","layout","mirrors","doorWide","doorTall","eye","oasisFar","lane","crests","skew","duneTall","repose","wander","dunes","land","lift","swell","pans","smallTall","smallCrests","smallSkew","smallWander","smallUnder","smallOver","smallPatchy","rocks","rockSize"]),Wo=new Set(["sunTurn","sunHigh","sunPower","haze","bounce","cover","thick","cloudLow","cloudHigh","cloudAtX","cloudAtZ","veil","veilHigh","cloudSun","cloudSky","cloudUnder","cloudAir","cloudPatch","cloudHeap","cloudWisp","cloudFray","cloudTilt","sandTone"]),No={"sun and air":["sunTurn","sunHigh","sunPower","sunWide","sunGlare","haze","bounce","sight"],clouds:["cover","thick","cloudLow","cloudHigh","cloudAtX","cloudAtZ","veil","veilHigh","cloudSun","cloudSky","cloudUnder","cloudAir","cloudPatch","cloudHeap","cloudWisp","cloudFray","cloudTilt"],dunes:["seed","crests","skew","duneTall","repose","wander","dunes","land","lift","swell","pans","lane","smallTall","smallCrests","smallSkew","smallWander","smallUnder","smallOver","smallPatchy"],rocks:["rocks","rockSize","rockTone","rockRough"],sand:["sandTone","skyFill","glint","rippleLong","rippleTall"],mirage:["mirageAngle","mirage","wet","tremble","trembles"],"glass and oasis":["layout","mirrors","doorWide","doorTall","doorGlint","rim","silver","rimDark","rimTone","rimGloss","rimShine","rimRound","rimDepth","oasisFar","oasisWide","oasisGap","vanishFrom","vanishTo"],eye:["eye","fov","ahead","pitch","bank","lookWide","lookUp","lookDown","lookBack"],picture:["exposure","grain","vignette","glow","spread","colour","cast","dusk","detail","fpsCap","adapt","edges","edgeWide","edgeRays","tiles","baked","bakeTexels","bakeNear","cutoff","bounces","bright","view","mapX","mapZ","mapSpan"]},le=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Y=(n,e)=>n.map(t=>t*e),ue=(...n)=>[0,1,2].map(e=>n.reduce((t,o)=>t+o[e],0)),Ce=n=>Y(n,1/(Math.hypot(n[0],n[1],n[2])||1)),ot=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Pt=(n,e=1)=>new hn(n).toArray().map(t=>t*e);function Vo(n,e,t){const[o,r]=[636e4,646e4],s=[0,o+300,0],i=le(s,n),l=-i+Math.sqrt(i*i-(le(s,s)-r*r)),c=[0,0,0];let v=0;for(let f=1;f<=40;f++){const b=l*(f/40)**2,z=ue(s,Y(n,.5*(v+b))),x=Math.max(Math.hypot(z[0],z[1],z[2])-o,0);c[0]+=Math.exp(-x/8e3)*(b-v),c[1]+=e*Math.exp(-x/1200)*(b-v),c[2]+=Math.max(0,1-Math.abs(x-25e3)/15e3)*(b-v),v=b}const a=[5802e-9,13558e-9,331e-7],m=[65e-8,1881e-9,85e-9];return[0,1,2].map(f=>t*Math.exp(-(a[f]*c[0]+444e-8*c[1]+m[f]*c[2])))}const Yo=async({wrap:n,canvas:e})=>{const t=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!t)throw new Error("WebGPU is not available");const o=t.features.has("timestamp-query"),r=await t.requestDevice({requiredFeatures:o?["timestamp-query"]:[]}),s=o?r.createQuerySet({type:"timestamp",count:2}):null,i=r.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),l=r.createBuffer({size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});let c=!1;const v=e.getContext("webgpu"),a=navigator.gpu.getPreferredCanvasFormat();v.configure({device:r,format:a,alphaMode:"opaque"});const m=u=>r.createShaderModule({code:u}),f=(u,d,...g)=>r.createRenderPipeline({layout:"auto",vertex:{module:u,entryPoint:"vert"},fragment:{module:u,entryPoint:d,targets:g.map(A=>({format:A}))}}),b=f(m(At+Ro),"frag","rgba16float","rgba16float"),z=m(At+rr+nr+Bo),x=f(z,"first","rg32float"),w=f(z,"next","rg32float"),L=f(z,"heights","rgba32float"),$=f(z,"grid","r32float"),R=f(z,"slopes","rgba16float","rgba16float"),D=f(z,"noisy","rgba16float"),Z=m($o),P=r.createComputePipeline({layout:"auto",compute:{module:Z,entryPoint:"main"}}),E=r.createComputePipeline({layout:"auto",compute:{module:Z,entryPoint:"shrink"}}),C=m(At+Do),B=f(C,"clear","rgba16float"),q=f(C,"clouds","rgba16float"),Q=f(C,"light","rgba16float"),X=m(At+rr+nr+Lo+Go),oe=f(X,"frag","rgba16float"),xe=f(X,"lightBake","rg8unorm"),te=f(X,"glassBake","r8unorm"),Ge=r.createComputePipeline({layout:"auto",compute:{module:X,entryPoint:"gather"}}),Ze=r.createComputePipeline({layout:"auto",compute:{module:X,entryPoint:"mend"}}),pn=1<<19,Ft=r.createBuffer({size:4+pn*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),lt=m(Oo),mn=f(lt,"frag",a),gn=f(lt,"down","rgba16float"),vn=r.createRenderPipeline({layout:"auto",vertex:{module:lt,entryPoint:"vert"},fragment:{module:lt,entryPoint:"up",targets:[{format:"rgba16float",blend:{color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}}}]}}),Mt=6,xn=Ye.length*16+ae*112,Je=new Float32Array(xn/4),fe=r.createBuffer({size:xn,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),O=(u,...d)=>Je.set(d,Ye.indexOf(u)*4),Qe=new Float32Array(580),wn=r.createBuffer({size:Qe.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Ae=new Float32Array(36+zt*72),Et=r.createBuffer({size:Ae.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Ct=[16,10],ct=new Uint32Array(Ct[0]*Ct[1]*4),yn=r.createBuffer({size:ct.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Oe=new Uint32Array(ae*4*3),bn=r.createBuffer({size:Oe.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Tt=r.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Ue=r.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"repeat",addressModeV:"repeat"}),_t=r.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"repeat",addressModeV:"clamp-to-edge"}),mr=r.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),gr=r.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat"}),et=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT,ee=(u,d,g,A=1,k=et)=>r.createTexture({size:[u,d],format:g,mipLevelCount:A,usage:k}),Pe=ee(me,me,"rgba16float"),ze=ee(me,me,"rgba16float"),kn=ee(me,me,"rgba16float"),An=ee(me,me,"rgba16float"),Pn=ee(1024,1024,"rgba16float"),zn=Math.log2(me)+1,Ie=ee(me,me,"rg32float",zn),qe=2048,Sn=r.createBuffer({size:qe*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Fn=ee(qe,1,"rgba32float",1,et|GPUTextureUsage.COPY_SRC),dt=r.createBuffer({size:qe*16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),ht=ee(kt[0],kt[1],"rgba16float"),Lt=ee(he[0],he[1],"rgba16float",1,et|GPUTextureUsage.COPY_SRC),Mn=ee(32,16,"rgba16float");let ut=ee(1,1,"rg8unorm");const En=ee(ae*32,128,"r8unorm"),N={x:0,z:0,w:1,h:1,texel:1,rows:0,done:!1};let Rt=!1;const Bt=r.createTexture({size:[128,128,128],dimension:"3d",format:"rgba8unorm",mipLevelCount:6,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}),K=(u,d)=>r.createBindGroup({layout:u.getBindGroupLayout(0),entries:Object.entries(d).map(([g,A])=>({binding:+g,resource:A instanceof GPUBuffer?{buffer:A}:A instanceof GPUTexture?A.createView():A}))}),se=(u,d,g,A,k)=>{const p=u.beginRenderPass({colorAttachments:d.map(y=>({view:y,loadOp:k?"load":"clear",storeOp:"store"}))});p.setPipeline(g),p.setBindGroup(0,A),k&&p.setScissorRect(0,k[0],k[2],k[1]),p.draw(3),p.end()};{const u=r.createCommandEncoder();for(let d=0;d<6;d++){const g=u.beginComputePass(),A=Bt.createView({baseMipLevel:d,mipLevelCount:1});g.setPipeline(d?E:P),g.setBindGroup(0,d?K(E,{0:A,1:Bt.createView({baseMipLevel:d-1,mipLevelCount:1})}):K(P,{0:A}));const k=Math.ceil((128>>d)/4);g.dispatchWorkgroups(k,k,k),g.end()}r.queue.submit([u.finish()])}const He=_o(h.seed);let ft=1;for(;He.width>>ft>=4;)ft++;const Cn=r.createTexture({size:[He.width,He.height],format:"rgba8unorm",mipLevelCount:ft,usage:et|GPUTextureUsage.COPY_DST});for(let u=0,d=He;u<ft;u++){if(u){const g=document.createElement("canvas");g.width=Math.max(1,He.width>>u),g.height=Math.max(1,He.height>>u),g.getContext("2d").drawImage(d,0,0,g.width,g.height),d=g}r.queue.copyExternalImageToTexture({source:d},{texture:Cn,mipLevel:u,premultipliedAlpha:!0},[d.width,d.height])}let G=tr(h);const W={frame:0,ready:!1,hold:null,grounds:0,skies:0,busy:0,ms:0,ends:[],scale:1};let $t=0,ie=[0,1,0],Tn=[1,1,1];const tt=()=>{const[u,d]=[h.sunTurn*Math.PI/180,h.sunHigh*Math.PI/180];ie=[Math.sin(u)*Math.cos(d),Math.sin(d),Math.cos(u)*Math.cos(d)],Tn=Vo(ie,h.haze,h.sunPower);const g=h.sunWide*Math.PI/180;O("sun",...ie,0),O("sunTone",...Tn,h.sunGlare/(Math.PI*g*g)),O("sky",Math.tan(g),g,0,0),O("wave",-h.crests/bt,h.skew/bt,G.glasses.length,h.trembles),O("dune",h.duneTall,h.repose,h.wander,h.dunes),O("land",h.land,h.lift,h.swell,h.pans),O("sand",...Pt(h.sandTone),h.glint),O("ripple",h.rippleLong,h.rippleTall,0,h.skyFill),O("mirage",Math.sin(h.mirageAngle*Math.PI/180),h.mirage,h.wet,h.tremble),O("oasis",G.oasis.x,G.oasis.z,G.oasis.ground-.4,h.oasisWide/2),O("oasis2",h.oasisWide/8,h.vanishFrom,h.vanishTo,h.oasisGap),O("air",1/(h.sight*1e3),h.doorGlint,h.rim,h.silver),O("frame",...Pt(h.rimTone),h.rimGloss),O("frame2",h.rimDark,h.rimShine,h.rimRound,h.rimDepth),O("air2",h.haze,h.bounce,h.sunPower,0),O("cloud",h.cover,h.thick,h.cloudLow,h.cloudHigh),O("cloud2",h.veil,h.veilHigh,h.cloudAtX,h.cloudAtZ),O("cloud3",h.cloudSun,h.cloudSky,h.cloudUnder,h.cloudAir),O("cloud4",h.cloudPatch,h.cloudHeap,h.cloudWisp,h.cloudFray),O("cloud5",Math.tan(h.cloudTilt*Math.PI/180),0,0,0),O("seed",h.seed,0,0,0),O("small",h.smallTall,h.smallCrests/bt,h.smallSkew/bt,h.smallWander),O("small2",h.smallUnder,Math.max(h.smallOver,h.smallUnder+.1),h.smallPatchy,0),O("rock",...Pt(h.rockTone),h.rockRough);const A=p=>{const y=Math.hypot(p[0],p[2]);return y>1e-4?[p[2]/y,-p[0]/y]:[1,0]},k=A(ie);O("side",...k,0,0),O("lit",N.x,N.z,1/(N.w*N.texel),1/(N.h*N.texel)),O("lit2",N.texel,h.bakeNear,h.baked&&N.done?1:0,Math.cos(d)),G.glasses.forEach((p,y)=>{const F=[Math.sin(p.face),0,Math.cos(p.face)],M=p.face+Math.PI,S=p.door?an(G,y,[0,0,0]):[0,0,0],_=p.door?[ie[0]*Math.cos(M)+ie[2]*Math.sin(M),ie[1],-ie[0]*Math.sin(M)+ie[2]*Math.cos(M)]:ue(ie,Y(F,-2*le(ie,F))),H=p.h+p.ground-p.bottom;Je.set([p.x,p.bottom,p.z,p.w/2,...F,H,...S,p.door?1:0,Math.cos(-M),Math.sin(-M),p.door?1:0,0,..._,0],Ye.length*4+y*20);const T=Fe=>[-1,1].map(Be=>(p.x+Be*Math.cos(p.face)*p.w/2)*Fe[0]+(p.z-Be*Math.sin(p.face)*p.w/2)*Fe[1]),U=(H+12)/Math.max(ie[1],.02)*Math.tan(g)+.05,j=T(k);Je.set([Math.min(...j)-U,Math.max(...j)+U,0,0],(Ye.length*16+ae*80)/4+y*4);const V=T(A(_)),be=400*Math.tan(g)+h.rim+.05;Je.set([...A(_),Math.min(...V)-be,Math.max(...V)+be],(Ye.length*16+ae*96)/4+y*4)})},pt=()=>r.queue.writeBuffer(fe,0,Je);let _n=0;const Dt=async()=>{const u=++_n;$t++,G=tr(h),tt(),pt(),Qe.fill(0),Qe.set([G.wide,G.pads.length,0,0]),G.pads.forEach((y,F)=>Qe.set(y,4+F*12)),r.queue.writeBuffer(wn,0,Qe);const d=r.createCommandEncoder();se(d,[Pe.createView(),ze.createView()],b,K(b,{0:fe,8:wn})),se(d,[kn.createView(),An.createView()],R,K(R,{2:Pe,3:ze})),se(d,[Pn.createView()],D,r.createBindGroup({layout:D.getBindGroupLayout(0),entries:[]})),se(d,[Ie.createView({baseMipLevel:0,mipLevelCount:1})],x,K(x,{0:fe,1:Ue,2:Pe,3:ze}));for(let y=1;y<zn;y++)se(d,[Ie.createView({baseMipLevel:y,mipLevelCount:1})],w,K(w,{9:Ie.createView({baseMipLevel:y-1,mipLevelCount:1})}));const g=zo(G);if(g.length/2>qe)throw new Error("too many heights asked for");const A=new Float32Array(qe*4);for(let y=0;y<g.length/2;y++)A.set([g[2*y],g[2*y+1]],y*4);r.queue.writeBuffer(Sn,0,A),se(d,[Fn.createView()],L,K(L,{0:fe,1:Ue,2:Pe,3:ze,10:Sn})),d.copyTextureToBuffer({texture:Fn},{buffer:dt},[qe,1]),r.queue.submit([d.finish()]),await dt.mapAsync(GPUMapMode.READ);const k=new Float32Array(dt.getMappedRange().slice(0));if(dt.unmap(),$t--,u!==_n)return;So(G,h,Array.from({length:g.length/2},(y,F)=>k[F*4])),tt();let p=0;W.ends=G.laps.map(y=>(p+=y.length)/G.length),Ae.fill(0),Ae.set([G.rocks.length,Math.ceil(G.rocks.length/8)]),G.rocks.forEach((y,F)=>{Ae.set([y.x,y.y,y.z,y.round],36+F*4),Ae.set([y.tone,.07*y.r,y.r,0],36+zt*4+F*4),Ae.set(y.faces,36+zt*8+F*64)});for(let y=0;y*8<G.rocks.length;y++){const F=G.rocks.slice(y*8,y*8+8),M=[0,1,2].map(S=>F.reduce((_,H)=>_+[H.x,H.y,H.z][S],0)/F.length);Ae.set([...M,Math.max(...F.map(S=>Math.hypot(S.x-M[0],S.y-M[1],S.z-M[2])+1.6*S.round))],4+y*4)}r.queue.writeBuffer(Et,0,Ae),Ln(),W.grounds++},Ln=()=>{if(N.done=!1,N.rows=0,!h.baked)return;tt();const[u,d]=[[1e9,1e9],[-1e9,-1e9]],g=(S,_)=>{u[0]=Math.min(u[0],S),u[1]=Math.min(u[1],_),d[0]=Math.max(d[0],S),d[1]=Math.max(d[1],_)},A=(S,_,H,T)=>{const U=Math.min(250,H/Math.max(T[1],.02));g(S-T[0]*U,_-T[2]*U)};G.glasses.forEach(S=>{const _=S.h+S.ground-S.bottom+1;for(const H of[-1,1]){const[T,U]=[S.x+H*Math.cos(S.face)*S.w/2,S.z-H*Math.sin(S.face)*S.w/2];g(T,U),A(T,U,_,ie)}}),G.rocks.forEach(S=>{g(S.x-S.round,S.z-S.round),g(S.x+S.round,S.z+S.round),A(S.x,S.z,2*S.round,ie)});for(const S of G.laps)for(let _=0;_<S.x.length;_+=8)g(S.x[_],S.z[_]);const k=4,[p,y]=[d[0]-u[0]+2*k,d[1]-u[1]+2*k],F=r.limits.maxTextureDimension2D,M=Math.max(Math.sqrt(p*y/(h.bakeTexels*1e6)),p/F,y/F);Object.assign(N,{x:u[0]-k,z:u[1]-k,w:Math.ceil(p/M),h:Math.ceil(y/M),texel:M}),ut.destroy(),ut=ee(N.w,N.h,"rg8unorm"),Rt=!0,console.log(`mirage: light baked over ${p.toFixed(0)} x ${y.toFixed(0)} m, ${N.w} x ${N.h} texels of ${(M*100).toFixed(1)} cm`)},vr=u=>{const d=Math.min(N.h-N.rows,Math.max(1,Math.floor(2e6/N.w)));N.rows||se(u,[En.createView()],te,K(te,{0:fe,1:Ue,2:Pe,3:ze,4:Ie})),se(u,[ut.createView()],xe,K(xe,{0:fe,1:Ue,2:Pe,3:ze,4:Ie,24:Et}),[N.rows,d,N.w]),N.rows+=d,N.rows>=N.h&&(N.done=!0)};let _e=he[1];const Gt=()=>{tt(),O("bake",kt[0],kt[1],0,0),pt();const u=r.createCommandEncoder();se(u,[ht.createView()],B,K(B,{0:fe})),r.queue.submit([u.finish()]),_e=0},xr=u=>{O("bake",he[0],he[1],0,0),pt();const d=r.createCommandEncoder(),g=Math.min(u,he[1]-_e);se(d,[Lt.createView()],q,K(q,{0:fe,11:Bt,12:gr,13:ht,14:_t}),[_e,g,he[0]]),_e+=g,_e>=he[1]&&(se(d,[Mn.createView()],Q,K(Q,{0:fe,13:ht,14:_t})),W.skies++),r.queue.submit([d.finish()])};let de=null,We=null,Se=[],Le=null;const Ot=r.createSampler({magFilter:"linear",minFilter:"linear"}),Ut=()=>{const u=Math.min(1,Math.sqrt(h.detail*W.scale*1e6/(e.width*e.height))),[d,g]=[Math.max(8,Math.round(e.width*u)),Math.max(8,Math.round(e.height*u))];if(de&&de.width===d&&de.height===g&&!Rt)return;Rt=!1,de?.destroy(),We?.destroy(),de=ee(d,g,"rgba16float",1,et|GPUTextureUsage.COPY_SRC),We=ee(d,g,"rgba16float",1,GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_DST),Se.forEach(k=>k.destroy()),Se=Array.from({length:Mt},(k,p)=>ee(Math.max(1,d>>p+1),Math.max(1,g>>p+1),"rgba16float"));const A={0:fe,1:Ue,2:Pe,3:ze,4:Ie,5:Lt,6:_t,7:ht,15:Mn,16:Cn,17:mr,18:Pn,19:kn,20:An,24:Et,25:yn,28:bn,26:ut,27:En};Le={trace:K(oe,A),gather:K(Ge,{21:de,22:Ft}),mend:K(Ze,{...A,21:de,22:Ft,23:We}),show:K(mn,{0:Tt,1:We,2:Ot,3:Se[0]}),down:Se.map((k,p)=>K(gn,{1:p?Se[p-1]:We,2:Ot})),up:Se.map(k=>K(vn,{0:Tt,1:k,2:Ot}))}},Rn=()=>G.length/cn,It=u=>{const[d,g]=Mo(G,u),A=Te(G,d,g),k=Te(G,d,g+h.ahead);let p=Ce(ue(k,Y(A,-1)));p=Ce([p[0],p[1]-h.pitch,p[2]]);const y=(V,be)=>{const[Fe,Be]=[Te(G,d,g+V),Te(G,d,g+be)];return Math.atan2(Be[0]-Fe[0],Be[2]-Fe[2])};let F=y(4,14)-y(-6,4);F=Math.atan2(Math.sin(F),Math.cos(F))/10;const M=Math.max(-.4,Math.min(.4,F*Rn()**2*.1*h.bank)),S=Ce(ot([0,1,0],p)),_=Ce(ue(Y(S,Math.cos(M)),[0,-Math.sin(M),0])),H=ot(p,_),[T,U]=[Te(G,d,g-.5),Te(G,d,g+.5)],j=Y(ue(U,Y(T,-1)),Rn());return{eye:A,fore:p,right:_,up:H,vel:j,lap:d,s:g}},I={yaw:0,pitch:0,aimYaw:0,aimPitch:0,held:-1,x:0,y:0,let:0,at:0};e.style.cursor="grab",e.style.touchAction="none",e.addEventListener("pointerdown",u=>{I.held>=0||(I.held=u.pointerId,[I.x,I.y]=[u.clientX,u.clientY],e.setPointerCapture(u.pointerId),e.style.cursor="grabbing")}),e.addEventListener("pointermove",u=>{if(u.pointerId!==I.held)return;const d=h.fov*Math.PI/180/e.clientHeight,g=Math.PI/180;I.aimYaw-=(u.clientX-I.x)*d,I.aimPitch+=(u.clientY-I.y)*d,I.aimYaw=Math.max(-h.lookWide*g,Math.min(h.lookWide*g,I.aimYaw)),I.aimPitch=Math.max(-h.lookDown*g,Math.min(h.lookUp*g,I.aimPitch)),[I.x,I.y]=[u.clientX,u.clientY]});const Bn=u=>{u.pointerId===I.held&&(I.held=-1,I.let=performance.now(),e.style.cursor="grab")};e.addEventListener("pointerup",Bn),e.addEventListener("pointercancel",Bn);const wr=u=>{const d=Math.min(.1,Math.max(0,(u-(I.at||u))/1e3));if(I.at=u,I.held<0&&u-I.let>500){const A=Math.exp(-d/Math.max(.05,h.lookBack/3));I.aimYaw*=A,I.aimPitch*=A}const g=1-Math.exp(-d/.09);I.yaw+=(I.aimYaw-I.yaw)*g,I.pitch+=(I.aimPitch-I.pitch)*g},yr=u=>{if(Math.abs(I.yaw)<1e-5&&Math.abs(I.pitch)<1e-5)return u;const d=(M,S)=>{const[_,H]=[Math.cos(S),Math.sin(S)];return[M[0]*_+M[2]*H,M[1],-M[0]*H+M[2]*_]},g=Math.sign(le(d(u.fore,.01),u.right))||1;let[A,k,p]=[u.fore,u.right,u.up].map(M=>d(M,I.yaw*g));const[y,F]=[Math.cos(I.pitch),Math.sin(I.pitch)];return[A,p]=[Ce(ue(Y(A,y),Y(p,F))),Ce(ue(Y(p,y),Y(A,-F)))],{...u,fore:A,right:k,up:p}},br=(u,d,g)=>{const[A,k]=Ct;ct.fill(0);const p=Math.atan(d*Math.hypot(1,g)),y=(F,M,S,_)=>{const H=ue(F,Y(u.eye,-1)),T=Math.hypot(H[0],H[1],H[2]);let U=[0,A-1,0,k-1];if(T>M*1.05){const j=Math.asin(M/T),V=Y(H,1/T),be=Math.acos(Math.max(-1,Math.min(1,le(V,u.fore))));if(be-j>p+.03)return;if(be+j<1.4){const Fe=Ce(ot(V,Math.abs(V[1])<.9?[0,1,0]:[1,0,0])),Be=ot(V,Fe),[mt,gt]=[[1e9,1e9],[-1e9,-1e9]];for(let ke=0;ke<16;ke++){const nt=ke/16*2*Math.PI,$e=ue(Y(V,Math.cos(j)),Y(Fe,Math.sin(j)*Math.cos(nt)),Y(Be,Math.sin(j)*Math.sin(nt))),xt=[le($e,u.right)/le($e,u.fore)/(d*g),-le($e,u.up)/le($e,u.fore)/d];for(const Ne of[0,1])mt[Ne]=Math.min(mt[Ne],xt[Ne]),gt[Ne]=Math.max(gt[Ne],xt[Ne])}const vt=[0,1].map(ke=>{const[nt,$e]=[(mt[ke]+gt[ke])/2,(gt[ke]-mt[ke])/2*1.03+.01];return[nt-$e,nt+$e].map(xt=>Math.floor((xt+1)/2*[A,k][ke]))});if(U=[vt[0][0],vt[0][1],vt[1][0],vt[1][1]],U[0]>=A||U[1]<0||U[2]>=k||U[3]<0)return}}for(let j=Math.max(0,U[2]);j<=Math.min(k-1,U[3]);j++)for(let V=Math.max(0,U[0]);V<=Math.min(A-1,U[1]);V++)ct[(j*A+V)*4+S]|=1<<_};G.glasses.forEach((F,M)=>{const S=F.h+F.ground-F.bottom;y([F.x,F.bottom+S/2,F.z],Math.hypot(F.w/2,S/2)*1.03+.05,M>>5,M&31)}),G.rocks.forEach((F,M)=>y([F.x,F.y,F.z],F.round*1.03+.02,2+(M>>5),M&31)),r.queue.writeBuffer(yn,0,ct),kr(u.eye,2*d/de.height)},ye=(u,d)=>[u[0]-d[0],u[1]-d[1],u[2]-d[2]],kr=(u,d)=>{Oe.fill(0);const g=d*h.edgeWide/.08,A=[];G.glasses.forEach((p,y)=>{const F=p.h+p.ground-p.bottom;A.push({c:[p.x,p.bottom+F/2,p.z],r:Math.hypot(p.w/2,F/2)*1.03+.05,word:y>>5,bit:y&31,glass:y})}),G.rocks.forEach((p,y)=>A.push({c:[p.x,p.y,p.z],r:p.round*1.03+.02,word:2+(y>>5),bit:y&31,glass:-1}));const k=(p,y,F,M,S,_)=>{let H=[];if(S&&_){const T=Y(ue(..._),.25);H=_.map((U,j)=>{let V=ot(ye(U,S),ye(_[(j+1)%4],S));return le(V,ye(T,S))<0&&(V=Y(V,-1)),Ce(V)})}for(const T of A){const U=T.r+Math.hypot(...ye(T.c,S??y))*g+.02;T.glass>=0&&T.glass===M||le(ye(T.c,y),F)<-U||S&&H.some(j=>le(ye(T.c,S),j)<-U)||(Oe[p+T.word]|=1<<T.bit)}};G.glasses.forEach((p,y)=>{const F=p.h+p.ground-p.bottom,M=[Math.sin(p.face),0,Math.cos(p.face)],S=[Math.cos(p.face),0,-Math.sin(p.face)],_=[p.x,p.bottom,p.z],H=[[-1,0],[1,0],[1,1],[-1,1]].map(([V,be])=>ue(_,Y(S,V*p.w/2),[0,be*F,0])),T=V=>an(G,y,V),U=V=>ye(T(ue(_,V)),T(_));p.door?k(ae*4+y*8,T(_),U(Y(M,-1)),-1):k(ae*4+y*8,_,M,y),k(ae*4+y*8+4,_,Y(M,-1),y);const j=le(ye(u,_),M);if(Math.abs(j)<.02)Oe.set(Oe.slice(ae*4+y*8+(j>0?0:4),ae*4+y*8+(j>0?4:8)),y*4);else if(p.door&&j>0)k(y*4,T(_),U(Y(M,-1)),-1,T(u),H.map(T));else{const V=Y(M,Math.sign(j));k(y*4,_,V,y,ye(u,Y(M,2*j)),H)}}),r.queue.writeBuffer(bn,0,Oe)},qt=new dn;qt.close();let $n=0;for(const[u,d]of Object.entries(No)){const g=qt.addFolder(u);g.close();for(const A of d){const k=Ho[A];(A==="view"?g.add(h,"view",["fly","map","sky"]):A==="fpsCap"?g.add(h,"fpsCap",[0,30,60,120]):typeof h[A]=="string"?g.addColor(h,A):g.add(h,A,k?.[0],k?.[1],k?.[2])).onChange(()=>Dn(A))}}const Dn=u=>{or.has(u)&&(clearTimeout($n),$n=window.setTimeout(()=>Dt(),150)),Wo.has(u)&&Gt(),!or.has(u)&&["sunTurn","sunHigh","sunWide","rim","silver","baked","bakeTexels"].includes(u)&&Ln()},Ht=new it;document.body.appendChild(Ht.dom);const Re=document.createElement("canvas");Re.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none",document.body.appendChild(Re);const Ar=u=>{if(Re.style.display=h.view==="map"?"block":"none",h.view!=="map")return;Re.width=e.width,Re.height=e.height;const d=Re.getContext("2d"),g=e.height/(2*h.mapSpan),A=(k,p)=>[e.width/2+(k-h.mapX)*g,e.height/2-(p-h.mapZ)*g];d.lineWidth=2,G.laps.forEach((k,p)=>{d.strokeStyle=["#fff","#8cf","#fc8"][p%3],d.beginPath();for(let y=0;y<k.x.length;y+=8)d.lineTo(...A(k.x[y],k.z[y]));d.stroke()});for(const k of G.glasses){const[p,y]=[Math.cos(k.face)*k.w/2,-Math.sin(k.face)*k.w/2];d.strokeStyle=k.door?"#f33":"#000",d.lineWidth=3,d.beginPath(),d.moveTo(...A(k.x-p,k.z-y)),d.lineTo(...A(k.x+p,k.z+y)),d.stroke(),d.lineWidth=1,d.beginPath(),d.moveTo(...A(k.x,k.z)),d.lineTo(...A(k.x+Math.sin(k.face)*4,k.z+Math.cos(k.face)*4)),d.stroke()}d.strokeStyle="#840",d.lineWidth=2;for(const k of G.rocks)d.beginPath(),d.arc(...A(k.x,k.z),Math.max(2,k.r*g),0,7),d.stroke();d.fillStyle="#0f0",d.beginPath(),d.arc(...A(u[0],u[2]),5,0,7),d.fill()};await Dt(),Gt(),W.ready=!0,window.__mirage={look:h,state:W,world:()=>G,pose:It,changed:Dn,makeGround:Dt,makeSky:Gt,device:r,bench:(u,d,g)=>Fr(u,d,g),groundGrid:(u,d,g,A,k)=>zr(u,d,g,A,k),skyPicture:()=>Sr()};let Gn=0;const J={late:0,kept:0,quiet:0,ceiling:1,ceilingUntil:0,raisedAt:0},Pr=(u,d)=>{const g=u-Gn,A=d||W.hold!==null||!h.fpsCap;if(!A&&g<1e3/h.fpsCap-2.5)return!1;if(Gn=u,(A||!h.adapt)&&(W.scale=1),A||!h.adapt||W.busy||g>250||(g>1e3/h.fpsCap*1.4?J.late++:J.kept++,J.late+J.kept<30))return!0;const k=J.late/(J.late+J.kept);if(J.late=J.kept=0,k>.15)u-J.raisedAt<2e3&&(J.ceiling=W.scale*.97,J.ceilingUntil=u+3e4),W.scale=Math.max(.3,W.scale*(k>.5?.75:.87)),J.quiet=0;else if(k===0&&++J.quiet>=3&&W.scale<1){const p=u<J.ceilingUntil?J.ceiling:1;(W.scale*1.1<=p||p===1&&W.scale>.92)&&(W.scale=Math.min(1,W.scale*1.1),J.raisedAt=u),J.quiet=0}return!0},Wt=document.getElementById("loader");n.render=({playhead:u,recording:d})=>{if(!W.ready||!Pr(performance.now(),d)||(Ut(),_e<he[1]&&xr(96),!W.skies)||(W.busy=$t+(_e<he[1]?1:0)+(h.baked&&!N.done?1:0),Nt))return;const g=W.hold===null&&!d;g&&wr(performance.now());const A=On(W.hold??u,v.getCurrentTexture().createView(),!0,!0,g);Ar(A.eye),Ht.update(),W.frame++,W.frame===3&&Wt&&!Wt.classList.contains("done")&&r.queue.onSubmittedWorkDone().then(()=>Wt.classList.add("done"))};const On=(u,d,g,A,k=!1)=>{const p=k?yr(It(u)):It(u),[y,F]=[de.width,de.height],M=Math.tan(h.fov*Math.PI/360);tt(),O("size",y,F,W.frame,u),O("eye",...p.eye,M),O("right",...Y(p.right,M*y/F),0);const S=h.view==="map";O("up",...Y(p.up,M),S?2*h.mapSpan/F/300:2*M/F),O("fore",...p.fore,0),O("vel",...Y(p.vel,1/60),0),O("tune",h.exposure,h.edges,h.bounces,h.bright),O("edge",h.edgeWide,h.edgeRays,h.tiles?0:1,h.cutoff),br(p,M,y/F),O("map",h.mapX,h.mapZ,h.mapSpan,S?1:h.view==="sky"?2:0),pt(),r.queue.writeBuffer(Tt,0,new Float32Array([e.width,e.height,h.exposure,h.grain,Math.floor(u*cn*60)%997,h.vignette,h.glow,h.colour,...Pt(h.cast),h.spread,h.dusk,0,0,0]));const _=r.createCommandEncoder();h.baked&&!N.done&&vr(_);{const T=_.beginRenderPass({colorAttachments:[{view:de.createView(),loadOp:"clear",storeOp:"store"}],timestampWrites:s&&A?{querySet:s,beginningOfPassWriteIndex:0,endOfPassWriteIndex:1}:void 0});T.setPipeline(oe),T.setBindGroup(0,Le.trace),T.draw(3),T.end()}if(_.copyTextureToTexture({texture:de},{texture:We},[y,F]),h.edges===1&&g){_.clearBuffer(Ft,0,4);const T=_.beginComputePass();T.setPipeline(Ge),T.setBindGroup(0,Le.gather),T.dispatchWorkgroups(Math.ceil(y/8),Math.ceil(F/8)),T.setPipeline(Ze),T.setBindGroup(0,Le.mend),T.dispatchWorkgroups(pn/64),T.end()}for(let T=0;T<Mt&&g;T++)se(_,[Se[T].createView()],gn,Le.down[T]);for(let T=Mt-1;T>0&&g;T--){const U=_.beginRenderPass({colorAttachments:[{view:Se[T-1].createView(),loadOp:"load",storeOp:"store"}]});U.setPipeline(vn),U.setBindGroup(0,Le.up[T]),U.draw(3),U.end()}g&&se(_,[d],mn,Le.show);const H=s&&!c&&A;return H&&(_.resolveQuerySet(s,0,2,i,0),_.copyBufferToBuffer(i,0,l,0,16)),r.queue.submit([_.finish()]),H&&(c=!0,l.mapAsync(GPUMapMode.READ).then(()=>{const T=new BigInt64Array(l.getMappedRange()),U=Number(T[1]-T[0])/1e6;U>0&&U<5e3&&(W.ms+=(U-W.ms)*.2),l.unmap(),c=!1})),p},Un=r.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),In=async(u,d,g,A)=>{const k=Math.ceil(d*A/256)*256,p=r.createBuffer({size:k*g,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),y=r.createCommandEncoder();y.copyTextureToBuffer({texture:u},{buffer:p,bytesPerRow:k},[d,g]),r.queue.submit([y.finish()]),await p.mapAsync(GPUMapMode.READ);const F=new Uint8Array(p.getMappedRange()),M=new Uint8Array(d*A*g);for(let S=0;S<g;S++)M.set(F.subarray(S*k,S*k+d*A),S*d*A);return p.unmap(),p.destroy(),M},zr=async(u,d,g,A,k)=>{r.queue.writeBuffer(Un,0,new Float32Array([u,d,k,0]));const p=r.createTexture({size:[g,A],format:"r32float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),y=r.createCommandEncoder();se(y,[p.createView()],$,K($,{0:fe,1:Ue,2:Pe,3:ze,11:Un})),r.queue.submit([y.finish()]);const F=await In(p,g,A,4);p.destroy();let M="";for(let S=0;S<F.length;S+=32768)M+=String.fromCharCode(...F.subarray(S,S+32768));return btoa(M)},Sr=async()=>{const u=await In(Lt,he[0],he[1],8);let d="";for(let g=0;g<u.length;g+=32768)d+=String.fromCharCode(...u.subarray(g,g+32768));return btoa(d)};let Nt=!1;const Fr=async(u,d,g=!0)=>{Nt=!0,W.scale=1,Ut();const A=ee(e.width,e.height,a),k=F=>{for(let M=0;M<F;M++)On(d,A.createView(),g,!1)};await r.queue.onSubmittedWorkDone(),k(8),await r.queue.onSubmittedWorkDone();const p=performance.now();k(u),await r.queue.onSubmittedWorkDone();const y=(performance.now()-p)/u;return A.destroy(),Nt=!1,y};n.resize=()=>Ut(),n.unload=()=>{qt.destroy(),Ht.dom.remove(),Re.remove(),r.destroy()}},jo={mode:"webgpu",pixelRatio:window.devicePixelRatio,animate:!0,duration:cn*1e3,exportFps:60,framesFormat:["webm"]};to(Yo,jo);export{Xo as d,Ve as i};
