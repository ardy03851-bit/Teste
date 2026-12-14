const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./export-frames-webm-5EDFJDYQ-44hU0tKJ.js","./index-CmACAUq5.js","./export-frames-mp4-browser-66M4IHAM-gQ9XCnQp.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const Ee="modulepreload",Ce=function(i,e){return new URL(i,e).href},ie={},U=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let d=function(l){return Promise.all(l.map(c=>Promise.resolve(c).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const s=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),h=a?.nonce||a?.getAttribute("nonce");r=d(t.map(l=>{if(l=Ce(l,n),l in ie)return;ie[l]=!0;const c=l.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(n)for(let f=s.length-1;f>=0;f--){const p=s[f];if(p.href===l&&(!c||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const m=document.createElement("link");if(m.rel=c?"stylesheet":Ee,c||(m.as="script"),m.crossOrigin="",m.href=l,h&&m.setAttribute("nonce",h),document.head.appendChild(m),c)return new Promise((f,p)=>{m.addEventListener("load",f),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${l}`)))})}))}function o(s){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=s,window.dispatchEvent(a),!a.defaultPrevented)throw s}return r.then(s=>{for(const a of s||[])a.status==="rejected"&&o(a.reason);return e().catch(o)})};var ke=["gif","mp4","mp4-browser","webm","png"],ne=()=>"VideoEncoder"in window,S=i=>typeof i=="object"&&!Array.isArray(i)&&i!==null,_e=i=>{let e="";for(let t=i.length-1;t>=0;t--){const n=i[t];let r=S(n)?n.format:n;if(!ke.includes(r)){console.warn(`"${n}" is not supported and removed`),i.splice(t,1);continue}(n==="mp4"||n==="mp4-browser"&&!ne()||n==="webm"&&!ne()||n==="png")&&(e=n,i.splice(t,1)),e.length!==0&&(console.warn(`"${e}" format is not supported in the current browser or environment and removed`),e="")}return i},pt=(i,e,t)=>{const{filename:n,prefix:r,suffix:o}=e,s=window.URL.createObjectURL(i),a=document.createElement("a");a.href=s,a.download=`${fe({filename:n,prefix:r,suffix:o})}.${t}`,a.click(),window.URL.revokeObjectURL(s)},fe=({filename:i,prefix:e="",suffix:t=""})=>i===void 0||i===""?`${e}${Se(new Date)}${t}`.trim():`${e}${i}${t}`.trim(),Se=i=>{const e=i.getTimezoneOffset();i.setMinutes(i.getMinutes()-e);const t=i.toISOString(),[,n,r,o,s,a,h]=t.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return`${n}.${r}.${o}-${s}.${a}.${h}`},re=(i,e)=>{if(e){const t=Math.min(parseInt(i.style.width,10),parseInt(i.style.height,10))||800;i.style.outline=`${t*.005}px solid red`,i.style.outlineOffset=`-${t*.005}px`}else i.style.outline="none",i.style.outlineOffset="0"},X=i=>Array.isArray(i)?i:[i];const $e=(i,e)=>{e=se(e),i!==void 0?(i=se(i),i.appendChild(e)):document.body.appendChild(e)},se=i=>{if(typeof i=="string"){const e=document.querySelector(i);if(!e)throw new Error(`could not find the element with the selector: ${i}`);return e}return i},Le=i=>{if(typeof i=="string"){const e=document.querySelector(i);if(!e)throw new Error(`could not find the element with the selector: ${i}`);return e}return i};var Me=({parent:i,context:e,width:t,height:n,pixelRatio:r=1,pixelated:o=!1,scaleContext:s=!0,attributes:a})=>{const h=document.createElement("canvas");return i?$e(i,h):h.style.display="none",B({canvas:h,context:e||"2d",width:t,height:n,pixelRatio:r,pixelated:o,scaleContext:s,attributes:a})},B=({canvas:i,context:e,width:t,height:n,pixelRatio:r=1,pixelated:o=!1,scaleContext:s=!0,attributes:a})=>{if(i.width=t*r,i.height=n*r,i.style.width=`${t}px`,i.style.height=`${n}px`,e==="2d"){const h=i.getContext("2d",a);if(!h)throw new Error(`Cannot get ${e} context`);return o&&(i.style.imageRendering="pixelated",h.imageSmoothingEnabled=!1),s&&h.scale(r,r),{canvas:i,context:h,width:t,height:n}}else if(e==="webgl"||e==="webgl2"){const h=i.getContext(e,a);if(!h)throw new Error(`Cannot get ${e} context`);return s?h.viewport(0,0,t*r,n*r):h.viewport(0,0,t,n),{canvas:i,gl:h,width:t,height:n}}else{const h=i.getContext("webgpu");if(!h)throw new Error(`Cannot get ${e} context`);return{canvas:i,context:h,width:t,height:n}}},Re=i=>{if(i.canvas!==null&&i.canvas!==void 0&&i.canvas.nodeName.toLowerCase()!=="canvas")throw new Error("Pass an HTMLCanvasElement");let[e,t]=[window.innerWidth,window.innerHeight];i.dimensions&&([e,t]=i.dimensions);const n=Math.max(i.pixelRatio,1);if(i.canvas===void 0||i.canvas===null){const r=Me({parent:i.parent,context:i.mode,width:e,height:t,pixelRatio:n,pixelated:i.pixelated,scaleContext:i.scaleContext,attributes:i.attributes});return r.canvas.id=i.id,{...r,pixelRatio:n}}else{const r=i.canvas,o=r.parentElement||document.body;e=o.clientWidth,t=o.clientHeight,i.dimensions&&([e,t]=i.dimensions);const s=B({canvas:r,context:i.mode,width:e,height:t,pixelRatio:n,pixelated:i.pixelated,scaleContext:i.scaleContext,attributes:i.attributes});return s.canvas.id=i.id,{...s,pixelRatio:n}}},ge=({userSettings:i,settings:e,props:t})=>{if(i.dimensions&&e.scaleToParent){const r=t.canvas.parentElement,o=r.clientWidth,s=r.clientHeight,a=Math.min(1,Math.min((o-100)/t.width,(s-100)/t.height));t.canvas.style.transform=`scale(${a})`}},ve=({canvas:i,states:e,settings:t,hash:n})=>{let{filename:r,prefix:o,suffix:s,frameFormat:a}=t;a.forEach(h=>{h==="jpg"&&(h="jpeg");const d=i.toDataURL(`image/${h}`),l=fe({filename:r,prefix:o,suffix:n?`${s}-${n}`:s});{const c=document.createElement("a");c.download=`${l}.${h}`,c.href=d,c.click()}}),e.savingFrame=!1,e.playMode="play"},J={startTime:0,lastStartTime:0,pausedStartTime:0,pausedDuration:0,timestamp:0,lastTimestamp:0,frameInterval:null,firstLoopRender:!0,firstLoopRenderTime:0,frameRequested:!1,savingFrames:!1,recordState:"inactive",prevFrame:null,playhead:0,frame:0,time:0,deltaTime:0,loopCount:0,commitHash:""},b=()=>J,w=i=>{for(const e in i){if(J[e]===void 0)throw new Error(`${e} is not found in global state`);J[e]=i[e]}},Te=(i,e)=>{e.frameInterval=i.playFps!==null?1e3/i.playFps:null},be=i=>{i.exportFps=Math.max(Math.floor(i.exportFps),1)},we=i=>{i.playFps!==null&&(i.playFps=Math.max(Math.floor(i.playFps),1))},Z=i=>{i.playFps!==null&&i.duration!==1/0&&(i.totalFrames=Math.floor(i.playFps*i.duration/1e3))},Q=i=>{i.exportFps!==null&&i.duration!==1/0&&(i.exportTotalFrames=Math.floor(i.exportFps*i.duration*i.numLoops/1e3))},oe=({settings:i,props:e})=>{const{duration:t}=i;e.playhead=t!==1/0?e.time/t:0},ae=({states:i,props:e})=>{w({prevFrame:e.frame}),i.prevFrame=e.frame},De=({settings:i,states:e,props:t})=>{let{duration:n,playFps:r,exportFps:o,totalFrames:s}=i;const a=b().savingFrames?o:r;b().savingFrames&&(s=Math.floor(o*n/1e3)),n!==1/0?a!==null&&(t.frame=Math.floor(t.playhead*s)):a!==null?t.frame=Math.floor(t.time*a/1e3):t.frame+=1},ze=({settings:i,props:e})=>{const t=b().prevFrame;if(i.numLoops>1){const n=e.frame===0;t!==null&&n&&(e.loopCount=(e.loopCount+1)%i.numLoops,w({loopCount:e.loopCount}))}},le=({states:i,props:e})=>{i.lastTimestamp=i.frameInterval?i.timestamp-i.deltaRemainder:i.timestamp},G=({settings:i,states:e,props:t})=>{const{playFps:n,exportFps:r}=i,o=b().savingFrames?r:n;e.startTime=e.timestamp,t.time=0,t.playhead=0,t.frame=0,e.deltaRemainder=e.frameInterval?t.deltaTime%e.frameInterval:0,e.lastTimestamp=e.startTime-(o?1e3/o:0)-e.deltaRemainder,i.numLoops>1&&(t.loopCount=(t.loopCount+1)%i.numLoops,w({loopCount:t.loopCount})),e.timeResetted=!1},Be=({wrap:i,settings:e,states:t,renderProp:n,resizeProp:r})=>{const{canvas:o,context:s,gl:a,width:h,height:d,pixelRatio:l}=Re(e),{exportFrame:c,exportFrames:u,togglePlay:m}=He({canvas:o,settings:e,states:t}),f={wrap:i,canvas:o,width:h,height:d,pixelRatio:l,playhead:0,frame:0,time:0,deltaTime:0,duration:e.duration,totalFrames:e.totalFrames,loopCount:0,numLoops:e.numLoops,playFps:e.playFps,exportFps:e.exportFps,recording:!1,exportFrame:c,exportFrames:u,togglePlay:m,render:n,resize:r,update:()=>{},data:e.data};let p;return e.mode==="2d"?p={...f,context:s}:e.mode==="webgl"?p={...f,gl:a}:e.mode==="webgl2"?p={...f,gl:a}:p={...f,context:s},p.update=Ge({canvas:o,settings:e,states:t,props:p}),p},He=({canvas:i,settings:e,states:t})=>({exportFrame:Ie({canvas:i,settings:e,states:t}),exportFrames:Pe(),togglePlay:qe(t)}),Ie=({canvas:i,settings:e,states:t})=>()=>{t.savingFrame=!0,t.playMode="record",ve({canvas:i,settings:e,states:t})},Pe=()=>()=>{b().savingFrames?w({recordState:"end"}):w({savingFrames:!0,frameRequested:!0,recordState:"start"})},qe=i=>()=>{i.paused=!i.paused,i.paused&&(i.pausedStartTime=i.timestamp)},Ue=["parent","title","dimensions","width","height","pixelRatio","pixelated","duration","playFps","exportFps","numLoops","filename","prefix","suffix"],Ge=({canvas:i,settings:e,states:t,props:n})=>r=>{let o=null;for(const s in r)if(!Ue.includes(s))throw o=s,new Error(`${o} is not updatable`);for(const s in r)if(s==="parent")if(typeof r[s]=="string"||r[s]instanceof HTMLElement)Le(r[s]).appendChild(i);else throw new Error(`${r[s]} must be either string or Element`);else if(s==="title")document.title=r[s];else if(s==="dimensions"||s==="width"||s==="height"||s==="pixelRatio"){const{width:a,height:h}=B({canvas:i,context:e.mode,width:s==="dimensions"?r[s][0]:s==="width"?r[s]:n.width,height:s==="dimensions"?r[s][1]:s==="height"?r[s]:n.height,pixelRatio:s==="pixelRatio"?r[s]:n.pixelRatio,scaleContext:e.scaleContext,attributes:e.attributes});n.width=a,n.height=h,n.pixelRatio=s==="pixelRatio"?r[s]:n.pixelRatio,n.render()}else s==="pixelated"?r[s]===!0?(i.style.imageRendering="pixelated",e.mode==="2d"&&(n.context.imageSmoothingEnabled=!1)):(i.style.imageRendering="auto",e.mode==="2d"&&(n.context.imageSmoothingEnabled=!0)):s==="frame"||(s==="duration"?(e.duration=r[s],Z(e),Q(e),n.duration=r[s],n.totalFrames=e.totalFrames):s==="playFps"?(e.playFps=r[s],we(e),Z(e),n.playFps=e.playFps,n.totalFrames=e.totalFrames,Te(e,t)):s==="exportFps"?(e[s]=r[s],be(e),Q(e),n.exportFps=e.exportFps):s==="numLoops"?(e[s]=r[s],w({loopCount:0}),n.loopCount=0):s==="filename"||s==="prefix"||s==="suffix"?e[s]=r[s]:(s==="frameFormat"||s==="framesFormat")&&(e[s]=X(r[s])))},O=i=>({togglePlay:i,exportFrame:i,exportFrames:i,git:i}),Oe=({main:i})=>{const e={title:"",id:"ssam-canvas",parent:"body",canvas:null,dimensions:null,pixelRatio:1,scaleToParent:!0,scaleContext:!0,pixelated:!1,animate:!0,playFps:null,exportFps:60,duration:1/0,totalFrames:1/0,exportTotalFrames:1/0,numLoops:1,filename:"",prefix:"",suffix:"",frameFormat:["png"],framesFormat:[],gifOptions:{},hotkeys:O(!0),mode:"2d",data:{}},t=Object.assign({},e,i);for(const[n,r]of Object.entries(t))r===void 0&&(t[n]=e[n]);if(Object.values(t).some(n=>n===void 0))throw new Error("settings object cannot have undefined values");if(t.title.length!==0&&(document.title=t.title),we(t),be(t),Z(t),Q(t),t.numLoops<=0&&(console.warn("settings.numLoops cannot be 0 or less. it is now set to 1."),t.numLoops=1),t.frameFormat=X(t.frameFormat),t.framesFormat=_e(X(t.framesFormat)),typeof t.hotkeys=="boolean"){const n=t.hotkeys;t.hotkeys=O(n)}else typeof t.hotkeys=="object"&&(t.hotkeys={...O(!0),...t.hotkeys||{}});return t},Ve=({settings:i})=>({paused:!1,playMode:"play",savingFrame:!1,startTime:0,lastStartTime:0,pausedStartTime:0,pausedDuration:0,timestamp:0,lastTimestamp:0,frameInterval:i.playFps!==null?1e3/i.playFps:null,deltaRemainder:0,timeResetted:!1,firstLoopRender:!0,firstLoopRenderTime:0,timeNavOffset:0,recordedFrames:0,prevFrame:null}),We=({props:i,userSettings:e,settings:t,render:n,resize:r})=>{const{canvas:o}=i,s=()=>{if(e.dimensions===void 0){const d=o.parentElement||document.body;({width:i.width,height:i.height}=B({canvas:o,context:t.mode,width:d.clientWidth,height:d.clientHeight,pixelRatio:Math.max(t.pixelRatio,1),pixelated:t.pixelated,scaleContext:t.scaleContext}));try{r(i),n(i)}catch(l){return console.error("Error at resize/render",l),null}}ge({userSettings:e,settings:t,props:i})};return{add:()=>{window.addEventListener("resize",s)},remove:()=>{window.removeEventListener("resize",s)}}},je=({props:i,states:e})=>{let t=null;const n=s=>a=>{if(a.key===" "){if(!s.togglePlay)return;a.preventDefault(),i.togglePlay()}else if((a.metaKey||a.ctrlKey)&&!a.shiftKey&&a.key==="s"){if(!s.exportFrame)return;a.preventDefault(),i.exportFrame()}else if((a.metaKey||a.ctrlKey)&&a.shiftKey&&a.key==="s"){if(!s.exportFrames)return;a.preventDefault(),i.exportFrames()}else if((a.metaKey||a.ctrlKey)&&!a.shiftKey&&a.key==="k"){if(!s.git)return}else if((a.metaKey||a.ctrlKey)&&a.shiftKey&&a.key==="k"){if(!s.git)return}else(a.key==="ArrowRight"||a.key==="ArrowLeft")&&e.paused};return{add:s=>{t&&window.removeEventListener("keydown",t),t=n(s),window.addEventListener("keydown",t)},remove:()=>{t&&(window.removeEventListener("keydown",t),t=null)}}},Ye=({settings:i,props:e,hash:t})=>{{console.warn("mp4 export is only availabe in dev environment");return}},Ne=async({canvas:i})=>{},Ke=async()=>{},Xe=({settings:i,hash:e})=>{{console.warn("png sequence recording is only availabe in dev environment");return}},mt=async(i,e)=>{const t=new Je;try{return await t.setup(i,e),t.run(),t}catch(n){console.error(n);return}},Je=class{userSettings;settings;states;props;removeResize;removeKeydown;unload;raf;globalState;count;loop;preExport;postExport;setupGifAnimRecord;encodeGifAnim;endGifAnimRecord;setupWebMRecord;encodeWebM;endWebMRecord;setupMp4BrowserRecord;encodeMp4Browser;endMp4BrowserRecord;gitCb;ssamGitSuccessCallback(i){i.format==="mp4"&&(b().savingFrames||w({savingFrames:!0,frameRequested:!0,recordState:"start",commitHash:i.hash}));const e=document.querySelector(`#${i.canvasId}`);ve({canvas:e,states:this.states,settings:this.settings,hash:i.hash})}constructor(){return this}async setup(i,e){if(this.userSettings=e,this.raf=0,this.settings=Oe({main:e}),this.states=Ve({settings:this.settings}),this.props=Be({wrap:this,settings:this.settings,states:this.states,renderProp:()=>this.render(this.props),resizeProp:()=>this.resize(this.props)}),this.settings.framesFormat.includes("gif")){const{setupGifAnimRecord:s,encodeGifAnim:a,endGifAnimRecord:h}=await U(async()=>{const{setupGifAnimRecord:d,encodeGifAnim:l,endGifAnimRecord:c}=await import("./export-frames-gif-YXIZ4B45-cxlw4Tlh.js");return{setupGifAnimRecord:d,encodeGifAnim:l,endGifAnimRecord:c}},[],import.meta.url);this.setupGifAnimRecord=s,this.encodeGifAnim=a,this.endGifAnimRecord=h}if(this.settings.framesFormat.includes("webm")||this.settings.framesFormat.find(s=>S(s)&&s.format==="webm")){const{setupWebMRecord:s,encodeWebM:a,endWebMRecord:h}=await U(async()=>{const{setupWebMRecord:d,encodeWebM:l,endWebMRecord:c}=await import("./export-frames-webm-5EDFJDYQ-44hU0tKJ.js");return{setupWebMRecord:d,encodeWebM:l,endWebMRecord:c}},__vite__mapDeps([0,1]),import.meta.url);this.setupWebMRecord=s,this.encodeWebM=a,this.endWebMRecord=h}if(this.settings.framesFormat.includes("mp4-browser")||this.settings.framesFormat.find(s=>S(s)&&s.format==="mp4-browser")){const{setupMp4BrowserRecord:s,encodeMp4Browser:a,endMp4BrowserRecord:h}=await U(async()=>{const{setupMp4BrowserRecord:d,encodeMp4Browser:l,endMp4BrowserRecord:c}=await import("./export-frames-mp4-browser-66M4IHAM-gQ9XCnQp.js");return{setupMp4BrowserRecord:d,encodeMp4Browser:l,endMp4BrowserRecord:c}},__vite__mapDeps([2,1]),import.meta.url);this.setupMp4BrowserRecord=s,this.encodeMp4Browser=a,this.endMp4BrowserRecord=h}this.globalState=b(),this.states.startTime=this.globalState.startTime,this.states.lastStartTime=this.globalState.lastStartTime,this.states.pausedStartTime=this.globalState.pausedStartTime,this.states.pausedDuration=this.globalState.pausedDuration,this.states.timestamp=this.globalState.timestamp,this.states.lastTimestamp=this.globalState.lastTimestamp,this.states.firstLoopRender=this.globalState.firstLoopRender,this.states.firstLoopRenderTime=this.globalState.firstLoopRenderTime,this.states.prevFrame=this.globalState.prevFrame,this.props.playhead=this.globalState.playhead,this.props.frame=this.globalState.frame,this.props.time=this.globalState.time,this.props.deltaTime=this.globalState.deltaTime,this.props.loopCount=this.globalState.loopCount;try{await i(this.props)}catch(s){return console.error("Error at sketch init:",s),null}const{add:t,remove:n}=We({props:this.props,userSettings:e,settings:this.settings,render:this.render,resize:this.resize}),{add:r,remove:o}=je({props:this.props,states:this.states});t(),this.settings.hotkeys&&r(this.settings.hotkeys),this.removeResize=n,this.removeKeydown=o,ge({userSettings:e,settings:this.settings,props:this.props}),this.resize(this.props),this.render(this.props)}hotReload(){this.unloadCombined(),this.props.canvas.remove()}unloadCombined(){window.cancelAnimationFrame(this.raf),this.removeResize&&this.removeResize(),this.removeKeydown&&this.removeKeydown(),this.unload&&this.unload(this.props)}dispose(){const{states:i,props:e}=this;w({startTime:i.startTime,lastStartTime:i.lastStartTime,pausedStartTime:i.pausedStartTime,pausedDuration:i.pausedDuration,timestamp:i.timestamp,lastTimestamp:i.lastTimestamp,firstLoopRender:i.firstLoopRender,firstLoopRenderTime:i.firstLoopRenderTime,prevFrame:i.prevFrame,playhead:e.playhead,frame:e.frame,time:e.time,deltaTime:e.deltaTime,loopCount:e.loopCount})}run(){const{states:i}=this;this.loop=e=>{i.firstLoopRender&&(i.firstLoopRenderTime=e,i.firstLoopRender=!1),i.timestamp=e-i.firstLoopRenderTime-i.pausedDuration,b().savingFrames===!1?this.playLoop(e):this.recordLoop()},this.settings.animate&&(this.raf=window.requestAnimationFrame(this.loop))}async playLoop(i){const{settings:e,states:t,props:n}=this;if(i=i-t.firstLoopRenderTime,t.paused){t.pausedDuration=i-t.pausedStartTime,this.raf=window.requestAnimationFrame(this.loop);return}if(this.states.timeResetted&&G({settings:e,states:t,props:n}),n.time=t.timestamp-t.startTime+t.timeNavOffset,n.time>=n.duration&&G({settings:e,states:t,props:n}),n.deltaTime=t.timestamp-t.lastTimestamp-t.deltaRemainder,t.frameInterval!==null&&n.deltaTime<t.frameInterval){this.raf=window.requestAnimationFrame(this.loop);return}t.deltaRemainder=t.frameInterval?n.deltaTime%t.frameInterval:0,oe({settings:e,props:n}),De({settings:e,states:t,props:n}),le({states:t,props:n}),ae({states:t,props:n});try{await this.render(n)}catch(r){return console.error(r),null}e.duration!==1/0&&e.playFps===null&&(n.frame+=1),this.raf=window.requestAnimationFrame(this.loop)}async recordLoop(){const{settings:i,states:e,props:t,props:{canvas:n}}=this;if(i.framesFormat.length===0){console.warn("no framesFormat found."),this.resetAfterRecord(),this.raf=window.requestAnimationFrame(this.loop);return}if((i.framesFormat.includes("mp4")||i.framesFormat.includes("png"))&&!b().frameRequested){this.raf=window.requestAnimationFrame(this.loop);return}if(b().recordState==="start"){t.duration&&(G({settings:i,states:e,props:t}),w({prevFrame:null}),e.prevFrame=null,t.loopCount=0),this.preExportCombined(),re(n,!0);for(const r of i.framesFormat)r==="gif"?this.setupGifAnimRecord():r==="mp4"?Ye({settings:i,props:t,hash:b().commitHash}):r==="mp4-browser"?this.setupMp4BrowserRecord({settings:i,states:e,props:t}):r==="webm"?this.setupWebMRecord({settings:i,props:t}):r==="png"?Xe({settings:i,hash:b().commitHash}):S(r)&&(r.format==="mp4-browser"?this.setupMp4BrowserRecord({settings:i,states:e,props:t}):r.format==="webm"&&this.setupWebMRecord({settings:i,props:t}));t.recording=!0,w({recordState:"in-progress"})}if(b().recordState==="in-progress"){try{await this.render(t)}catch(r){return console.error(r),null}this.raf=window.requestAnimationFrame(this.loop);for(let r=0;r<i.framesFormat.length;r++){const o=i.framesFormat[r];o==="gif"?this.encodeGifAnim({context:i.mode==="2d"||i.mode==="webgpu"?t.context:t.gl,settings:i,states:e,props:t}):o==="mp4"?b().frameRequested&&Ne({canvas:n}):o==="mp4-browser"?this.encodeMp4Browser({canvas:n,settings:i,states:e,props:t}):o==="webm"?this.encodeWebM({canvas:n,settings:i,states:e,props:t}):o==="png"||S(o)&&(o.format==="mp4-browser"?this.encodeMp4Browser({canvas:n,settings:i,states:e,props:t}):o.format==="webm"&&this.encodeWebM({canvas:n,settings:i,states:e,props:t}))}b().frameRequested&&w({frameRequested:!1}),t.frame+=1,t.frame%=Math.floor(i.exportTotalFrames/i.numLoops),e.recordedFrames+=1,ze({settings:i,props:t}),t.deltaTime=1e3/i.exportFps,t.time=t.frame*t.deltaTime,oe({settings:i,props:t}),le({states:e,props:t}),ae({states:e,props:t}),e.recordedFrames>=i.exportTotalFrames&&w({recordState:"end"})}b().recordState==="end"&&(i.framesFormat.forEach(r=>{r==="gif"?this.endGifAnimRecord({settings:i}):r==="mp4"?Ke():r==="mp4-browser"?this.endMp4BrowserRecord({settings:i}):r==="webm"?this.endWebMRecord({settings:i}):r==="png"||S(r)&&(r.format==="mp4-browser"?this.endMp4BrowserRecord({settings:i}):r.format==="webm"&&this.endWebMRecord({settings:i}))}),window.cancelAnimationFrame(this.raf),this.raf=window.requestAnimationFrame(this.loop),this.resetAfterRecord(),this.postExportCombined(),re(n,!1))}resetAfterRecord(){w({savingFrames:!1,recordState:"inactive",commitHash:"",prevFrame:null,loopCount:0}),this.states.timeResetted=!0,this.states.recordedFrames=0,this.props.frame=0,this.props.recording=!1,this.states.prevFrame=null,this.props.loopCount=0}render(i){return Promise.resolve()}resize(i){}handleResize(){}preExportCombined(){this.preExport&&this.preExport()}postExportCombined(){this.postExport&&this.postExport()}noLoop(){}};class A{constructor(e,t,n,r,o="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement("div"),this.domElement.classList.add("controller"),this.domElement.classList.add(r),this.$name=document.createElement("div"),this.$name.classList.add("name"),A.nextNameID=A.nextNameID||0,this.$name.id="lil-gui-name-"+ ++A.nextNameID,this.$widget=document.createElement(o),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.innerHTML=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.object[this.property]=e,this._callOnChange(),this.updateDisplay(),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class Ze extends A{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function ee(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),!!t&&"#"+t}const Qe={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:ee,toHexString:ee},T={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},et={isPrimitive:!1,match:Array.isArray,fromHexString(i,e,t=1){const n=T.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(255&n)/255*t},toHexString:([i,e,t],n=1)=>T.toHexString(i*(n=255/n)<<16^e*n<<8^t*n<<0)},tt={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){const n=T.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(255&n)/255*t},toHexString:({r:i,g:e,b:t},n=1)=>T.toHexString(i*(n=255/n)<<16^e*n<<8^t*n<<0)},it=[Qe,T,et,tt];class nt extends A{constructor(e,t,n,r){var o;super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=(o=this.initialValue,it.find(s=>s.match(o))),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const s=ee(this.$text.value);s&&this._setValueFromHexString(s)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class V extends A{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",r=>{r.preventDefault(),this.getValue().call(this.object)}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class rt extends A{constructor(e,t,n,r,o,s){super(e,t,n,"number"),this._initInput(),this.min(r),this.max(o);const a=s!==void 0;this.step(a?s:this._getImplicitStep(),a),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=100*t+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$disable=this.$input;const e=l=>{const c=parseFloat(this.$input.value);isNaN(c)||(this._snapClampSetValue(c+l),this.$input.value=this.getValue())};let t,n,r,o,s,a=!1;const h=l=>{if(a){const c=l.clientX-t,u=l.clientY-n;Math.abs(u)>5?(l.preventDefault(),this.$input.blur(),a=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(c)>5&&d()}if(!a){const c=l.clientY-r;s-=c*this._step*this._arrowKeyMultiplier(l),o+s>this._max?s=this._max-o:o+s<this._min&&(s=this._min-o),this._snapClampSetValue(o+s)}r=l.clientY},d=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",h),window.removeEventListener("mouseup",d)};this.$input.addEventListener("input",()=>{let l=parseFloat(this.$input.value);isNaN(l)||(this._stepExplicit&&(l=this._snap(l)),this.setValue(this._clamp(l)))}),this.$input.addEventListener("keydown",l=>{l.code==="Enter"&&this.$input.blur(),l.code==="ArrowUp"&&(l.preventDefault(),e(this._step*this._arrowKeyMultiplier(l))),l.code==="ArrowDown"&&(l.preventDefault(),e(this._step*this._arrowKeyMultiplier(l)*-1))}),this.$input.addEventListener("wheel",l=>{this._inputFocused&&(l.preventDefault(),e(this._step*this._normalizeMouseWheel(l)))},{passive:!1}),this.$input.addEventListener("mousedown",l=>{t=l.clientX,n=r=l.clientY,a=!0,o=this.getValue(),s=0,window.addEventListener("mousemove",h),window.addEventListener("mouseup",d)}),this.$input.addEventListener("focus",()=>{this._inputFocused=!0}),this.$input.addEventListener("blur",()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=u=>{const m=this.$slider.getBoundingClientRect();let f=(p=u,g=m.left,x=m.right,E=this._min,_=this._max,(p-g)/(x-g)*(_-E)+E);var p,g,x,E,_;this._snapClampSetValue(f)},t=u=>{e(u.clientX)},n=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",t),window.removeEventListener("mouseup",n)};let r,o,s=!1;const a=u=>{u.preventDefault(),this._setDraggingStyle(!0),e(u.touches[0].clientX),s=!1},h=u=>{if(s){const m=u.touches[0].clientX-r,f=u.touches[0].clientY-o;Math.abs(m)>Math.abs(f)?a(u):(window.removeEventListener("touchmove",h),window.removeEventListener("touchend",d))}else u.preventDefault(),e(u.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",h),window.removeEventListener("touchend",d)},l=this._callOnFinishChange.bind(this);let c;this.$slider.addEventListener("mousedown",u=>{this._setDraggingStyle(!0),e(u.clientX),window.addEventListener("mousemove",t),window.addEventListener("mouseup",n)}),this.$slider.addEventListener("touchstart",u=>{u.touches.length>1||(this._hasScrollBar?(r=u.touches[0].clientX,o=u.touches[0].clientY,s=!0):a(u),window.addEventListener("touchmove",h,{passive:!1}),window.addEventListener("touchend",d))},{passive:!1}),this.$slider.addEventListener("wheel",u=>{if(Math.abs(u.deltaX)<Math.abs(u.deltaY)&&this._hasScrollBar)return;u.preventDefault();const m=this._normalizeMouseWheel(u)*this._step;this._snapClampSetValue(this.getValue()+m),this.$input.value=this.getValue(),clearTimeout(c),c=setTimeout(l,400)},{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle("lil-gui-"+t,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){const t=Math.round(e/this._step)*this._step;return parseFloat(t.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class st extends A{constructor(e,t,n,r){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this._values=Array.isArray(r)?r:Object.values(r),this._names=Array.isArray(r)?r:Object.keys(r),this._names.forEach(o=>{const s=document.createElement("option");s.innerHTML=o,this.$select.appendChild(s)}),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.updateDisplay()}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.innerHTML=t===-1?e:this._names[t],this}}class ot extends A{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",r=>{r.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}let he=!1;class xe{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:o="Controls",injectStyles:s=!0,touchStyles:a=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("div"),this.$title.classList.add("title"),this.$title.setAttribute("role","button"),this.$title.setAttribute("aria-expanded",!0),this.$title.setAttribute("tabindex",0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("keydown",h=>{h.code!=="Enter"&&h.code!=="Space"||(h.preventDefault(),this.$title.click())}),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(o),a&&this.domElement.classList.add("allow-touch-styles"),this.parent)return this.parent.children.push(this),this.parent.folders.push(this),void this.parent.$children.appendChild(this.domElement);this.domElement.classList.add("root"),!he&&s&&((function(h){const d=document.createElement("style");d.innerHTML=h;const l=document.querySelector("head link[rel=stylesheet], head style");l?document.head.insertBefore(d,l):document.head.appendChild(d)})('.lil-gui{--background-color:#1f1f1f;--text-color:#ebebeb;--title-background-color:#111;--title-text-color:#ebebeb;--widget-color:#424242;--hover-color:#4f4f4f;--focus-color:#595959;--number-color:#2cc9ff;--string-color:#a2db3c;--font-size:11px;--input-font-size:11px;--font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;--font-family-mono:Menlo,Monaco,Consolas,"Droid Sans Mono",monospace;--padding:4px;--spacing:4px;--widget-height:20px;--name-width:45%;--slider-knob-width:2px;--slider-input-width:27%;--color-input-width:27%;--slider-input-min-width:45px;--color-input-min-width:45px;--folder-indent:7px;--widget-padding:0 0 0 3px;--widget-border-radius:2px;--checkbox-size:calc(var(--widget-height)*0.75);--scrollbar-width:5px;background-color:var(--background-color);color:var(--text-color);font-family:var(--font-family);font-size:var(--font-size);font-style:normal;font-weight:400;line-height:1;text-align:left;touch-action:manipulation;user-select:none;-webkit-user-select:none}.lil-gui,.lil-gui *{box-sizing:border-box;margin:0;padding:0}.lil-gui.root{display:flex;flex-direction:column;width:var(--width,245px)}.lil-gui.root>.title{background:var(--title-background-color);color:var(--title-text-color)}.lil-gui.root>.children{overflow-x:hidden;overflow-y:auto}.lil-gui.root>.children::-webkit-scrollbar{background:var(--background-color);height:var(--scrollbar-width);width:var(--scrollbar-width)}.lil-gui.root>.children::-webkit-scrollbar-thumb{background:var(--focus-color);border-radius:var(--scrollbar-width)}.lil-gui.force-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}.lil-gui.autoPlace{max-height:100%;position:fixed;right:15px;top:0;z-index:1001}.lil-gui .controller{align-items:center;display:flex;margin:var(--spacing) 0;padding:0 var(--padding)}.lil-gui .controller.disabled{opacity:.5}.lil-gui .controller.disabled,.lil-gui .controller.disabled *{pointer-events:none!important}.lil-gui .controller>.name{flex-shrink:0;line-height:var(--widget-height);min-width:var(--name-width);padding-right:var(--spacing);white-space:pre}.lil-gui .controller .widget{align-items:center;display:flex;min-height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.string input{color:var(--string-color)}.lil-gui .controller.boolean .widget{cursor:pointer}.lil-gui .controller.color .display{border-radius:var(--widget-border-radius);height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.color input[type=color]{cursor:pointer;height:100%;opacity:0;width:100%}.lil-gui .controller.color input[type=text]{flex-shrink:0;font-family:var(--font-family-mono);margin-left:var(--spacing);min-width:var(--color-input-min-width);width:var(--color-input-width)}.lil-gui .controller.option select{max-width:100%;opacity:0;position:absolute;width:100%}.lil-gui .controller.option .display{background:var(--widget-color);border-radius:var(--widget-border-radius);height:var(--widget-height);line-height:var(--widget-height);max-width:100%;overflow:hidden;padding-left:.55em;padding-right:1.75em;pointer-events:none;position:relative;word-break:break-all}.lil-gui .controller.option .display.active{background:var(--focus-color)}.lil-gui .controller.option .display:after{bottom:0;content:"↕";font-family:lil-gui;padding-right:.375em;position:absolute;right:0;top:0}.lil-gui .controller.option .widget,.lil-gui .controller.option select{cursor:pointer}.lil-gui .controller.number input{color:var(--number-color)}.lil-gui .controller.number.hasSlider input{flex-shrink:0;margin-left:var(--spacing);min-width:var(--slider-input-min-width);width:var(--slider-input-width)}.lil-gui .controller.number .slider{background-color:var(--widget-color);border-radius:var(--widget-border-radius);cursor:ew-resize;height:var(--widget-height);overflow:hidden;padding-right:var(--slider-knob-width);touch-action:pan-y;width:100%}.lil-gui .controller.number .slider.active{background-color:var(--focus-color)}.lil-gui .controller.number .slider.active .fill{opacity:.95}.lil-gui .controller.number .fill{border-right:var(--slider-knob-width) solid var(--number-color);box-sizing:content-box;height:100%}.lil-gui-dragging .lil-gui{--hover-color:var(--widget-color)}.lil-gui-dragging *{cursor:ew-resize!important}.lil-gui-dragging.lil-gui-vertical *{cursor:ns-resize!important}.lil-gui .title{--title-height:calc(var(--widget-height) + var(--spacing)*1.25);-webkit-tap-highlight-color:transparent;text-decoration-skip:objects;cursor:pointer;font-weight:600;height:var(--title-height);line-height:calc(var(--title-height) - 4px);outline:none;padding:0 var(--padding)}.lil-gui .title:before{content:"▾";display:inline-block;font-family:lil-gui;padding-right:2px}.lil-gui .title:active{background:var(--title-background-color);opacity:.75}.lil-gui.root>.title:focus{text-decoration:none!important}.lil-gui.closed>.title:before{content:"▸"}.lil-gui.closed>.children{opacity:0;transform:translateY(-7px)}.lil-gui.closed:not(.transition)>.children{display:none}.lil-gui.transition>.children{overflow:hidden;pointer-events:none;transition-duration:.3s;transition-property:height,opacity,transform;transition-timing-function:cubic-bezier(.2,.6,.35,1)}.lil-gui .children:empty:before{content:"Empty";display:block;font-style:italic;height:var(--widget-height);line-height:var(--widget-height);margin:var(--spacing) 0;opacity:.5;padding:0 var(--padding)}.lil-gui.root>.children>.lil-gui>.title{border-width:0;border-bottom:1px solid var(--widget-color);border-left:0 solid var(--widget-color);border-right:0 solid var(--widget-color);border-top:1px solid var(--widget-color);transition:border-color .3s}.lil-gui.root>.children>.lil-gui.closed>.title{border-bottom-color:transparent}.lil-gui+.controller{border-top:1px solid var(--widget-color);margin-top:0;padding-top:var(--spacing)}.lil-gui .lil-gui .lil-gui>.title{border:none}.lil-gui .lil-gui .lil-gui>.children{border:none;border-left:2px solid var(--widget-color);margin-left:var(--folder-indent)}.lil-gui .lil-gui .controller{border:none}.lil-gui input{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:0;border-radius:var(--widget-border-radius);color:var(--text-color);font-family:var(--font-family);font-size:var(--input-font-size);height:var(--widget-height);outline:none;width:100%}.lil-gui input:disabled{opacity:1}.lil-gui input[type=number],.lil-gui input[type=text]{padding:var(--widget-padding)}.lil-gui input[type=number]:focus,.lil-gui input[type=text]:focus{background:var(--focus-color)}.lil-gui input::-webkit-inner-spin-button,.lil-gui input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.lil-gui input[type=number]{-moz-appearance:textfield}.lil-gui input[type=checkbox]{appearance:none;-webkit-appearance:none;border-radius:var(--widget-border-radius);cursor:pointer;height:var(--checkbox-size);text-align:center;width:var(--checkbox-size)}.lil-gui input[type=checkbox]:checked:before{content:"✓";font-family:lil-gui;font-size:var(--checkbox-size);line-height:var(--checkbox-size)}.lil-gui button{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:1px solid var(--widget-color);border-radius:var(--widget-border-radius);color:var(--text-color);cursor:pointer;font-family:var(--font-family);font-size:var(--font-size);height:var(--widget-height);line-height:calc(var(--widget-height) - 4px);outline:none;text-align:center;text-transform:none;width:100%}.lil-gui button:active{background:var(--focus-color)}@font-face{font-family:lil-gui;src:url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff")}@media (pointer:coarse){.lil-gui.allow-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}}@media (hover:hover){.lil-gui .controller.color .display:hover:before{border:1px solid #fff9;border-radius:var(--widget-border-radius);bottom:0;content:" ";display:block;left:0;position:absolute;right:0;top:0}.lil-gui .controller.option .display.focus{background:var(--focus-color)}.lil-gui .controller.option .widget:hover .display{background:var(--hover-color)}.lil-gui .controller.number .slider:hover{background-color:var(--hover-color)}body:not(.lil-gui-dragging) .lil-gui .title:hover{background:var(--title-background-color);opacity:.85}.lil-gui .title:focus{text-decoration:underline var(--focus-color)}.lil-gui input:hover{background:var(--hover-color)}.lil-gui input:active{background:var(--focus-color)}.lil-gui input[type=checkbox]:focus{box-shadow:inset 0 0 0 1px var(--focus-color)}.lil-gui button:hover{background:var(--hover-color);border-color:var(--hover-color)}.lil-gui button:focus{border-color:var(--focus-color)}}'),he=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty("--width",r+"px"),this.domElement.addEventListener("keydown",h=>h.stopPropagation()),this.domElement.addEventListener("keyup",h=>h.stopPropagation())}add(e,t,n,r,o){if(Object(n)===n)return new st(this,e,t,n);const s=e[t];switch(typeof s){case"number":return new rt(this,e,t,n,r,o);case"boolean":return new Ze(this,e,t);case"string":return new ot(this,e,t);case"function":return new V(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,s)}addColor(e,t,n=1){return new nt(this,e,t,n)}addFolder(e){return new xe({parent:this,title:e})}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof V||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof V)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const n=o=>{o.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=r+"px"})}),this}title(e){return this._title=e,this.$title.innerHTML=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(t=>t.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}var z=function(){var i=0,e=document.createElement("div");e.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",e.addEventListener("click",function(l){l.preventDefault(),n(++i%e.children.length)},!1);function t(l){return e.appendChild(l.dom),l}function n(l){for(var c=0;c<e.children.length;c++)e.children[c].style.display=c===l?"block":"none";i=l}var r=(performance||Date).now(),o=r,s=0,a=t(new z.Panel("FPS","#0ff","#002")),h=t(new z.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var d=t(new z.Panel("MB","#f08","#201"));return n(0),{REVISION:16,dom:e,addPanel:t,showPanel:n,begin:function(){r=(performance||Date).now()},end:function(){s++;var l=(performance||Date).now();if(h.update(l-r,200),l>=o+1e3&&(a.update(s*1e3/(l-o),100),o=l,s=0,d)){var c=performance.memory;d.update(c.usedJSHeapSize/1048576,c.jsHeapSizeLimit/1048576)}return l},update:function(){r=this.end()},domElement:e,setMode:n}};z.Panel=function(i,e,t){var n=1/0,r=0,o=Math.round,s=o(window.devicePixelRatio||1),a=80*s,h=48*s,d=3*s,l=2*s,c=3*s,u=15*s,m=74*s,f=30*s,p=document.createElement("canvas");p.width=a,p.height=h,p.style.cssText="width:80px;height:48px";var g=p.getContext("2d");return g.font="bold "+9*s+"px Helvetica,Arial,sans-serif",g.textBaseline="top",g.fillStyle=t,g.fillRect(0,0,a,h),g.fillStyle=e,g.fillText(i,d,l),g.fillRect(c,u,m,f),g.fillStyle=t,g.globalAlpha=.9,g.fillRect(c,u,m,f),{dom:p,update:function(x,E){n=Math.min(n,x),r=Math.max(r,x),g.fillStyle=t,g.globalAlpha=1,g.fillRect(0,0,a,u),g.fillStyle=e,g.fillText(o(x)+" "+i+" ("+o(n)+"-"+o(r)+")",d,l),g.drawImage(p,c+s,u,m-s,f,c,u,m-s,f),g.fillRect(c+m-s,u,s,f),g.fillStyle=t,g.globalAlpha=.9,g.fillRect(c+m-s,u,s,o((1-x/E)*f))}}};const ye="187",at="",F="srgb",de="srgb-linear",ce="linear",W="srgb",ue={};function lt(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $(...i){i=lt(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function j(...i){const e=i.join(" ");e in ue||(ue[e]=!0,$(...i))}function R(i,e,t){return Math.max(e,Math.min(t,i))}function ht(i,e){return(i%e+e)%e}function Y(i,e,t){return(1-t)*i+t*e}const te=class te{constructor(e,t,n,r,o,s,a,h,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,s,a,h,d)}set(e,t,n,r,o,s,a,h,d){const l=this.elements;return l[0]=e,l[1]=r,l[2]=a,l[3]=t,l[4]=o,l[5]=h,l[6]=n,l[7]=s,l[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,o=this.elements,s=n[0],a=n[3],h=n[6],d=n[1],l=n[4],c=n[7],u=n[2],m=n[5],f=n[8],p=r[0],g=r[3],x=r[6],E=r[1],_=r[4],H=r[7],I=r[2],P=r[5],q=r[8];return o[0]=s*p+a*E+h*I,o[3]=s*g+a*_+h*P,o[6]=s*x+a*H+h*q,o[1]=d*p+l*E+c*I,o[4]=d*g+l*_+c*P,o[7]=d*x+l*H+c*q,o[2]=u*p+m*E+f*I,o[5]=u*g+m*_+f*P,o[8]=u*x+m*H+f*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],h=e[6],d=e[7],l=e[8];return t*s*l-t*a*d-n*o*l+n*a*h+r*o*d-r*s*h}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],h=e[6],d=e[7],l=e[8],c=l*s-a*d,u=a*h-l*o,m=d*o-s*h,f=t*c+n*u+r*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/f;return e[0]=c*p,e[1]=(r*d-l*n)*p,e[2]=(a*n-r*s)*p,e[3]=u*p,e[4]=(l*t-r*h)*p,e[5]=(r*o-a*t)*p,e[6]=m*p,e[7]=(n*h-d*t)*p,e[8]=(s*t-n*o)*p,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,o,s,a){const h=Math.cos(o),d=Math.sin(o);return this.set(n*h,n*d,-n*(h*s+d*a)+s+e,-r*d,r*h,-r*(-d*s+h*a)+a+t,0,0,1),this}scale(e,t){return j("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(N.makeScale(e,t)),this}rotate(e){return j("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(N.makeRotation(-e)),this}translate(e,t){return j("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(N.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};te.prototype.isMatrix3=!0;let k=te;const N=new k,pe=new k().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),me=new k().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dt(){const i={enabled:!0,workingColorSpace:de,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===W&&(r.r=L(r.r),r.g=L(r.g),r.b=L(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===W&&(r.r=M(r.r),r.g=M(r.g),r.b=M(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===at?ce:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[de]:{primaries:e,whitePoint:n,transfer:ce,toXYZ:pe,fromXYZ:me,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:F},outputColorSpaceConfig:{drawingBufferColorSpace:F}},[F]:{primaries:e,whitePoint:n,transfer:W,toXYZ:pe,fromXYZ:me,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:F}}}),i}const y=dt();function L(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function M(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Fe={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},C={h:0,s:0,l:0},D={h:0,s:0,l:0};function K(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ae{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=F){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,y.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=y.workingColorSpace){return this.r=e,this.g=t,this.b=n,y.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=y.workingColorSpace){if(e=ht(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,s=2*n-o;this.r=K(s,o,e+1/3),this.g=K(s,o,e),this.b=K(s,o,e-1/3)}return y.colorSpaceToWorking(this,r),this}setStyle(e,t=F){function n(o){o!==void 0&&parseFloat(o)<1&&$("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:$("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);$("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=F){const n=Fe[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=L(e.r),this.g=L(e.g),this.b=L(e.b),this}copyLinearToSRGB(e){return this.r=M(e.r),this.g=M(e.g),this.b=M(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=F){return y.workingToColorSpace(v.copy(this),e),Math.round(R(v.r*255,0,255))*65536+Math.round(R(v.g*255,0,255))*256+Math.round(R(v.b*255,0,255))}getHexString(e=F){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=y.workingColorSpace){y.workingToColorSpace(v.copy(this),t);const n=v.r,r=v.g,o=v.b,s=Math.max(n,r,o),a=Math.min(n,r,o);let h,d;const l=(a+s)/2;if(a===s)h=0,d=0;else{const c=s-a;switch(d=l<=.5?c/(s+a):c/(2-s-a),s){case n:h=(r-o)/c+(r<o?6:0);break;case r:h=(o-n)/c+2;break;case o:h=(n-r)/c+4;break}h/=6}return e.h=h,e.s=d,e.l=l,e}getRGB(e,t=y.workingColorSpace){return y.workingToColorSpace(v.copy(this),t),e.r=v.r,e.g=v.g,e.b=v.b,e}getStyle(e=F){y.workingToColorSpace(v.copy(this),e);const t=v.r,n=v.g,r=v.b;return e!==F?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(C),this.setHSL(C.h+e,C.s+t,C.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(C),e.getHSL(D);const n=Y(C.h,D.h,t),r=Y(C.s,D.s,t),o=Y(C.l,D.l,t);return this.setHSL(n,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*r,this.g=o[1]*t+o[4]*n+o[7]*r,this.b=o[2]*t+o[5]*n+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const v=new Ae;Ae.NAMES=Fe;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ye}}));typeof window<"u"&&(window.__THREE__?$("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ye);const ct=new k;ct.set(-1,0,0,0,1,0,0,0,1);const ut=new k;ut.set(-1,0,0,0,1,0,0,0,1);const ft=`// One more sample of light for every pixel of the tile, averaged into what is there already.
//
// The world is a grid of unit cells and every thing in it sits in one cell, so a ray goes from cell to cell and
// only ever asks about the one it is in: a full cube (hit, unless it comes in through the mouth of an arch),
// an empty cell (go on), or a cell with stairs, a fan or a small cube in it (find the way through that one shape).
// Light is the sun, with an edge, and the sky; it bounces off the clay, which is what tints the shade.
//
// And what only light that goes from thing to thing can show: some of the rooms behind the arches are lit from
// within, and their light falls out over the floors and walls about them; some columns, and the small cubes, are
// polished gold, and show the pile, the sky and the lit rooms in them.

struct Params {
  size: vec2f, // the tile, pixels
  period: f32, // columns before the pile repeats
  frame: f32, // samples so far
  top: f32, // no column's g is above this
  steps: f32, // steps in a flight
  turns: f32, // steps in a fan
  small: f32, // side of the small cube
  sun: vec4f, // toward the sun; w: how wide it is (radians)
  sunTone: vec4f,
  skyHigh: vec4f,
  skyLow: vec4f,
  clay: vec4f,
  glow: vec4f, // the light of a lit room; w: how many of the rooms are lit
  metal: vec4f, // the colour of the polished cubes; w: how rough their polish is
  mix: vec4f, // how many columns are polished, how many small cubes, a number from the pile's seed, and how bright the sky is seen in them
}
@group(0) @binding(0) var<uniform> U: Params;
@group(0) @binding(1) var<storage, read> cells: array<u32>;
@group(0) @binding(2) var before: texture_2d<f32>;

const WORDS = 8;
const PI = 3.14159265;

@vertex
fn vert(@builtin(vertex_index) n: u32) -> @builtin(position) vec4f {
  return vec4f(f32(n & 1u) * 4.0 - 1.0, f32(n >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

var<private> seed: u32;
fn rnd() -> f32 {
  seed = seed * 747796405u + 2891336453u;
  let w = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
  return f32((w >> 22u) ^ w) / 4294967296.0;
}

fn column(i: i32, k: i32) -> i32 {
  let p = i32(U.period);
  return ((((k % p) + p) % p) * p + (((i % p) + p) % p)) * WORDS;
}

// a point of a cell, laid the way a shape wants it: three flips, then one of six orders of the axes
fn laid(p: vec3f, code: u32) -> vec3f {
  var q = p;
  if ((code & 1u) != 0u) { q.x = 1.0 - q.x; }
  if ((code & 2u) != 0u) { q.y = 1.0 - q.y; }
  if ((code & 4u) != 0u) { q.z = 1.0 - q.z; }
  switch (code >> 3u) {
    case 1u { return q.xzy; }
    case 2u { return q.yxz; }
    case 3u { return q.yzx; }
    case 4u { return q.zxy; }
    case 5u { return q.zyx; }
    default { return q; }
  }
}

// the same for a direction, and back again
fn laidWay(d: vec3f, code: u32) -> vec3f {
  let f = vec3f(select(1.0, -1.0, (code & 1u) != 0u), select(1.0, -1.0, (code & 2u) != 0u), select(1.0, -1.0, (code & 4u) != 0u));
  let q = d * f;
  switch (code >> 3u) {
    case 1u { return q.xzy; }
    case 2u { return q.yxz; }
    case 3u { return q.yzx; }
    case 4u { return q.zxy; }
    case 5u { return q.zyx; }
    default { return q; }
  }
}
fn unlaidWay(d: vec3f, code: u32) -> vec3f {
  let f = vec3f(select(1.0, -1.0, (code & 1u) != 0u), select(1.0, -1.0, (code & 2u) != 0u), select(1.0, -1.0, (code & 4u) != 0u));
  var q = d;
  switch (code >> 3u) {
    case 1u { q = d.xzy; }
    case 2u { q = d.yxz; }
    case 3u { q = d.zxy; }
    case 4u { q = d.yzx; }
    case 5u { q = d.zyx; }
    default {}
  }
  return q * f;
}

// The shapes, each in its own lay (u, v, w), met exactly: a ray from a along b, between t0 and t1.
// (Feeling the way toward them by distance went wrong high above a staircase, where the nearest step is not
// one of the nearest few: rays came to rest a little inside, and their light was shut in.)
struct Got {
  t: f32, // under 0: nothing
  n: vec3f,
}

// stairs: against the wall u = 0 they are a whole cell high, and they come down to the floor at u = 1
fn flightHolds(q: vec3f) -> bool {
  let s = 1.0 / U.steps;
  // (the top step is level with the top of the cell: a ray that comes in there is on it, whatever the last digit says)
  return q.y < 1.0 - clamp(floor(q.x / s), 0.0, U.steps - 1.0) * s + 0.0002;
}
fn flightMet(a: vec3f, b: vec3f, t0: f32, t1: f32) -> Got {
  var got = Got(-1.0, vec3f(0.0));
  var last = t1;
  let s = 1.0 / U.steps;
  for (var m = 0.0; m < U.steps; m += 1.0) {
    let top = 1.0 - m * s;
    if (b.y < 0.0) {
      let t = (top - a.y) / b.y;
      let u = a.x + b.x * t;
      if (t > t0 && t < last && u >= m * s && u <= (m + 1.0) * s) {
        last = t;
        got = Got(t, vec3f(0.0, 1.0, 0.0));
      }
    }
    if (b.x < 0.0) {
      let t = ((m + 1.0) * s - a.x) / b.x;
      let v = a.y + b.y * t;
      if (t > t0 && t < last && v <= top && v >= top - s) {
        last = t;
        got = Got(t, vec3f(1.0, 0.0, 0.0));
      }
    }
  }
  return got;
}

// a fan: steps round the line u = w = 0, climbing as they turn from u toward w
fn fanHolds(q: vec3f) -> bool {
  let wedge = 0.5 * PI / U.turns;
  return q.y < (clamp(floor(atan2(q.z, q.x) / wedge), 0.0, U.turns - 1.0) + 1.0) / U.turns + 0.0002;
}
fn fanMet(a: vec3f, b: vec3f, t0: f32, t1: f32) -> Got {
  var got = Got(-1.0, vec3f(0.0));
  var last = t1;
  let wedge = 0.5 * PI / U.turns;
  for (var m = 0.0; m < U.turns; m += 1.0) {
    let top = (m + 1.0) / U.turns;
    let lo = vec2f(cos(m * wedge), sin(m * wedge));
    let hi = vec2f(cos((m + 1.0) * wedge), sin((m + 1.0) * wedge));
    if (b.y < 0.0) {
      let t = (top - a.y) / b.y;
      let p = a.xz + b.xz * t;
      if (t > t0 && t < last && lo.x * p.y - lo.y * p.x >= 0.0 && hi.x * p.y - hi.y * p.x <= 0.0) {
        last = t;
        got = Got(t, vec3f(0.0, 1.0, 0.0));
      }
    }
    // the upright face between this step and the next: a plane through the line they turn about
    let n = vec2f(hi.y, -hi.x);
    let toward = dot(n, b.xz);
    if (toward < 0.0 && m < U.turns - 0.5) {
      let t = -dot(n, a.xz) / toward;
      let p = a + b * t;
      if (t > t0 && t < last && p.y >= top && p.y <= top + 1.0 / U.turns && dot(p.xz, hi) > 0.0) {
        last = t;
        got = Got(t, vec3f(n.x, 0.0, n.y));
      }
    }
  }
  return got;
}

// a small cube in the corner
fn cubeMet(a: vec3f, b: vec3f, t0: f32, t1: f32) -> Got {
  let inv = 1.0 / b;
  let near = (vec3f(U.small) * step(vec3f(0.0), -b) - a) * inv; // the faces toward the ray (the others are in the walls)
  var got = Got(-1.0, vec3f(0.0));
  var last = t1;
  for (var k = 0; k < 3; k++) {
    if (b[k] >= 0.0) { continue; }
    let t = near[k];
    let p = a + b * t;
    var n = vec3f(0.0);
    n[k] = 1.0;
    let q = p * (vec3f(1.0) - n);
    if (t > t0 && t < last && max(q.x, max(q.y, q.z)) <= U.small) {
      last = t;
      got = Got(t, n);
    }
  }
  return got;
}

// an arch: how far inside its outline (negative inside), in the plane of the face
fn outline(a: f32, b: f32, word: u32) -> f32 {
  let half = f32((word >> 11u) & 31u) / 31.0;
  let lo = f32((word >> 16u) & 31u) / 31.0;
  let hi = f32((word >> 21u) & 31u) / 31.0;
  let x = abs(a - 0.5);
  var d = x - half;
  if (b > hi - half) { d = length(vec2f(x, b - (hi - half))) - half; }
  return max(d, lo - b);
}
// the room behind an arch: distance to its walls from inside (the mouth, at c = 0, is open)
fn room(p: vec3f, word: u32) -> f32 {
  let q = laid(p, (word >> 1u) & 63u);
  var deep = f32((word >> 26u) & 31u) / 31.0;
  // one of two that meet in the cube: in as far as the middle, and half its width more
  if ((word >> 31u) != 0u) { deep = 0.5 + f32((word >> 11u) & 31u) / 31.0; }
  return min(-outline(q.x, q.y, word), deep - q.z);
}
// two rooms that meet are one room
fn rooms(p: vec3f, word: u32, other: u32) -> f32 {
  let d = room(p, word);
  if (other == 0u) { return d; }
  return max(d, room(p, other));
}

struct Hit {
  t: f32,
  n: vec3f,
  met: bool,
  what: u32, // 0: clay. 8: lit (it gives light). 9: polished
}

// the same number for the same thing, and a different one for every other: what each column, room or cube is
fn chance(a: u32, b: u32) -> f32 {
  var h = (a * 747796405u) ^ ((b + 0x9e3779b9u) * 2654435761u) ^ u32(U.mix.z);
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  return f32(h) / 4294967296.0;
}
// a column, cubes and all, polished, or clay
fn paintOf(c: i32) -> u32 {
  return select(0u, 9u, chance(u32(c), 1u) < U.mix.x);
}

fn trace(o: vec3f, r: vec3f) -> Hit {
  var out: Hit;
  out.met = false;
  let dir = vec3f(select(r.x, 1e-6, abs(r.x) < 1e-6), select(r.y, 1e-6, abs(r.y) < 1e-6), select(r.z, 1e-6, abs(r.z) < 1e-6));
  let inv = 1.0 / dir;
  let way = vec3i(sign(dir));
  var cell = vec3i(floor(o));
  var next = (vec3f(cell) + max(sign(dir), vec3f(0.0)) - o) * inv;
  var enter = 0.0;
  var axis = -1;
  let rising = dir.x + dir.y + dir.z > 0.0;
  for (var n = 0; n < 72; n++) {
    let level = cell.x + cell.y + cell.z;
    if (rising && f32(level) > U.top + 4.0) { return out; }
    let c = column(cell.x, cell.z);
    let g = i32(cells[c]) - 64;
    let leave = min(next.x, min(next.y, next.z));
    let corner0 = vec3f(cell);
    if (level < g) {
      // a full cube. Which arch, if any, is cut into the face the ray comes in by
      // (its top, its wall toward +x, its wall toward +z: a ray that starts in here is in one of their rooms)
      var word = 0u;
      var other = 0u;
      var inside = false;
      let p0 = o + dir * enter - corner0;
      for (var f = 0; f < 3 && !inside; f++) {
        let w = cells[c + 2 + f];
        let below = select(i32((w >> 7u) & 15u), 1, f == 0);
        let face = select(select(2, 0, f == 1), 1, f == 0);
        if ((w & 1u) == 0u || level != g - below) { continue; }
        if (axis < 0) {
          inside = room(p0, w) > 0.0;
        } else if (axis == face && dir[axis] < 0.0) {
          let q = laid(p0, (w >> 1u) & 63u);
          inside = outline(q.x, q.y, w) < 0.0;
        }
        if (inside) {
          word = w;
          // the arch in the cube's other wall, if it is one of a pair
          let v = cells[c + 5 - f];
          if (f > 0 && (w >> 31u) != 0u && (v & 1u) != 0u && (v >> 31u) != 0u && level == g - i32((v >> 7u) & 15u)) { other = v; }
        }
      }
      if (!inside) {
        out.met = true;
        out.t = enter;
        out.n = -dir;
        if (axis >= 0) {
          out.n = vec3f(0.0);
          out.n[axis] = -sign(dir[axis]);
        }
        out.what = paintOf(c);
        return out;
      }
      var t = enter + 0.0005;
      for (var m = 0; m < 40 && t < leave; m++) {
        let p = o + dir * t - corner0;
        let d = rooms(p, word, other);
        if (d < 0.0008) {
          let e = vec2f(0.0015, -0.0015);
          out.met = true;
          out.t = t;
          out.n = normalize(e.xyy * rooms(p + e.xyy, word, other) + e.yyx * rooms(p + e.yyx, word, other) + e.yxy * rooms(p + e.yxy, word, other) + e.xxx * rooms(p + e.xxx, word, other));
          // (a lit room has its light on its back wall, the one that faces out of its mouth: the rest of it is lit by
          // that, as a room is by a lamp)
          let outward = -unlaidWay(vec3f(0.0, 0.0, 1.0), (word >> 1u) & 63u);
          let lit = chance(u32(c), word) < U.glow.w;
          out.what = select(select(paintOf(c), 0u, lit), 8u, lit && dot(out.n, outward) > 0.8);
          return out;
        }
        t += d;
      }
    } else {
      let word = cells[c + 1];
      let kind = word & 15u;
      if (kind != 0u && level - g < i32((word >> 12u) & 15u)) {
        let code = (word >> 4u) & 63u;
        let a = laid(o - corner0, code);
        let b = laidWay(dir, code);
        let p = a + b * enter;
        var holds = false;
        var got = Got(-1.0, vec3f(0.0));
        if (kind == 1u) {
          holds = flightHolds(p);
          if (!holds) { got = flightMet(a, b, enter, leave); }
        } else if (kind == 2u) {
          holds = fanHolds(p);
          if (!holds) { got = fanMet(a, b, enter, leave); }
        } else {
          holds = max(p.x, max(p.y, p.z)) < U.small;
          if (!holds) { got = cubeMet(a, b, enter, leave); }
        }
        // (a small cube may be polished; stairs and fans are as their column is)
        let made = select(paintOf(c), 9u, kind == 3u && chance(u32(c), 5u) < U.mix.y);
        if (holds) {
          // it came in through the open side of the shape
          out.met = true;
          out.what = made;
          out.t = enter;
          out.n = -dir;
          if (axis >= 0) {
            out.n = vec3f(0.0);
            out.n[axis] = -sign(dir[axis]);
          }
          return out;
        }
        if (got.t >= 0.0) {
          out.met = true;
          out.what = made;
          out.t = got.t;
          out.n = unlaidWay(got.n, code);
          return out;
        }
      }
    }
    if (next.x <= next.y && next.x <= next.z) {
      axis = 0;
      enter = next.x;
      next.x += abs(inv.x);
      cell.x += way.x;
    } else if (next.y <= next.z) {
      axis = 1;
      enter = next.y;
      next.y += abs(inv.y);
      cell.y += way.y;
    } else {
      axis = 2;
      enter = next.z;
      next.z += abs(inv.z);
      cell.z += way.z;
    }
  }
  return out;
}

fn sky(d: vec3f) -> vec3f {
  let up = clamp(dot(d, normalize(vec3f(0.35, 1.0, 0.35))) * 0.5 + 0.5, 0.0, 1.0);
  return mix(U.skyLow.rgb, U.skyHigh.rgb, up);
}
// the sky as gold shows it. The pile falls away as it goes along x and z, so gold that leans that way shows the
// sky below the horizon, its dark bottom, and it looked like soot in the folds: in gold the sky is never lower
// than at the horizon, and \`mix.w\` times brighter
fn skyInGold(d: vec3f) -> vec3f {
  let up = clamp(dot(d, normalize(vec3f(0.35, 1.0, 0.35))) * 0.5 + 0.5, 0.5, 1.0);
  return mix(U.skyLow.rgb, U.skyHigh.rgb, up) * U.mix.w;
}

// any direction, all alike
fn anyWay() -> vec3f {
  let a = 2.0 * PI * rnd();
  let z = 2.0 * rnd() - 1.0;
  let r = sqrt(max(1.0 - z * z, 0.0));
  return vec3f(r * cos(a), r * sin(a), z);
}

// a direction about n, more of them near it (as the clay takes light)
fn about(n: vec3f) -> vec3f {
  let a = 2.0 * PI * rnd();
  let z = 2.0 * rnd() - 1.0;
  let r = sqrt(max(1.0 - z * z, 0.0));
  return normalize(n + vec3f(r * cos(a), r * sin(a), z) * 0.999);
}

// the eye looks down the cube diagonal: across the screen is (1, 0, -1), up it (-1, 2, -1)
struct Ray {
  o: vec3f,
  d: vec3f,
}
fn eye(uv: vec2f) -> Ray {
  let s = uv.x * U.period * sqrt(2.0);
  let t = -uv.y * U.period * sqrt(6.0);
  let diag = vec3f(1.0) / sqrt(3.0);
  return Ray(s * vec3f(1.0, 0.0, -1.0) / sqrt(2.0) + t * vec3f(-1.0, 2.0, -1.0) / sqrt(6.0) + diag * (U.top + 3.0) / sqrt(3.0), -diag);
}

// What the middle of each pixel shows: which way the face looks, and how far along the ray it is (under 0: nothing).
// Made once for a pile; the cleaning (clean.wgsl) goes by it
@fragment
fn guide(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let ray = eye(at.xy / U.size);
  let hit = trace(ray.o, ray.d);
  if (!hit.met) { return vec4f(0.0, 0.0, 0.0, -1.0); }
  return vec4f(hit.n, hit.t);
}

@fragment
fn frag(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let px = vec2u(at.xy);
  // (a pixel and its twin half a tile across and half a tile down see the same point of the pile, a repeat on:
  // they are given the same random numbers, so the light comes out the same in both, and the picture can drift
  // by half a tile a loop and close)
  let half = vec2u(U.size) / 2u;
  var twin = px;
  if (px.y >= half.y) { twin = vec2u((px.x + half.x) % u32(U.size.x), px.y - half.y); }
  seed = twin.x + 7919u * (twin.y + 104729u * u32(U.frame));
  rnd();
  seed ^= seed >> 15u;
  rnd();
  let ray = eye((at.xy - 0.5 + vec2f(rnd(), rnd())) / U.size);
  var o = ray.o;
  var d = ray.d;

  var light = vec3f(0.0);
  var direct = 0.0; // how much of the sun's own light reaches what the pixel shows (kept beside the light, for the people's shade)
  var carry = vec3f(1.0);
  var mirrored = false; // the ray was last turned by a polished face (so it can see the sun itself)
  let disc = 2.0 * PI * (1.0 - cos(U.sun.w)); // (how much of the sky the sun takes)
  // three bounces off the clay; a turn off a polished face is not one of them (folds of gold face one another, and
  // a ray can go from fold to fold: counted, it ran out between them and came back black), up to five of those
  var bounce = 0;
  var turns = 0;
  for (var step = 0; step < 9; step++) {
    let hit = trace(o, d);
    if (U.clay.w > 2.5) {
      let at3 = o + d * hit.t;
      return vec4f(mix(textureLoad(before, px, 0).rgb, at3 - floor(at3), 1.0 / (U.frame + 1.0)), 1.0);
    }
    if (U.clay.w > 0.5 && U.clay.w < 1.5) {
      // (for looking at the shapes themselves: the face each pixel shows)
      return vec4f(mix(textureLoad(before, px, 0).rgb, select(vec3f(0.0), hit.n * 0.5 + 0.5, hit.met), 1.0 / (U.frame + 1.0)), 1.0);
    }
    if (!hit.met) {
      light += carry * select(sky(d), skyInGold(d), mirrored);
      if (mirrored && dot(d, U.sun.xyz) > cos(U.sun.w)) { light += carry * U.sunTone.rgb / disc; }
      break;
    }
    // a lit room: its light, and no more
    if (hit.what == 8u) {
      light += carry * U.glow.rgb;
      break;
    }
    let p = o + d * hit.t + hit.n * 0.002;
    // a polished face: the way on is the mirror's way (a little spread), and the sun is seen as it is met
    if (hit.what == 9u) {
      turns++;
      // (lost among mirrors: what it would have seen, roughly)
      if (turns > 5) { light += carry * U.skyLow.rgb * 0.5; break; }
      carry *= U.metal.rgb;
      var r = reflect(d, hit.n) + anyWay() * U.metal.w;
      if (dot(r, hit.n) < 0.0) { r = reflect(r, hit.n); }
      o = p;
      d = normalize(r);
      mirrored = true;
      continue;
    }
    mirrored = false;
    carry *= U.clay.rgb;
    // the sun, somewhere on its disc
    let a = 2.0 * PI * rnd();
    let w = U.sun.w * sqrt(rnd());
    let side = normalize(cross(U.sun.xyz, vec3f(0.0, 1.0, 0.0)));
    let toSun = normalize(U.sun.xyz + (side * cos(a) + cross(U.sun.xyz, side) * sin(a)) * w);
    let facing = dot(hit.n, toSun);
    if (facing > 0.0) {
      let shade = trace(p, toSun);
      if (U.clay.w > 1.5) {
        return vec4f(mix(textureLoad(before, px, 0).rgb, select(vec3f(1.0), vec3f(shade.t * 4.0, shade.n.x * 0.5 + 0.5, shade.n.z * 0.5 + 0.5), shade.met), 1.0 / (U.frame + 1.0)), 1.0);
      }
      if (!shade.met) {
        light += carry * U.sunTone.rgb * facing;
        if (step == 0) { direct = facing; } // (only what the pixel shows itself, not what a mirror shows)
      }
    }
    o = p;
    d = about(hit.n);
    // what further bounces would have brought, roughly
    if (bounce == 2) { light += carry * U.skyLow.rgb * 0.5; break; }
    bounce++;
  }
  return mix(textureLoad(before, px, 0), vec4f(light, direct), 1.0 / (U.frame + 1.0));
}
`;export{Ae as C,z as S,ft as a,pt as d,xe as g,S as i,mt as s};
