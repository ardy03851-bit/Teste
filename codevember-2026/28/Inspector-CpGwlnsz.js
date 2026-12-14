import{al as Te,M as Le,am as Se,n as j,an as W,ao as V,ap as Z,aq as O,ar as Be,as as te,at as ie,au as fe,W as J,av as Ie,aw as se,u as G,ax as q,ay as re,v as oe,j as be,e as ae,az as le,h as ze,aA as Re,k as Me,V as Fe,aB as Ne,ad as ce,ae as _,aC as We,aD as Ae,aE as Pe,F as Ve,aF as He,aG as De,aH as Oe,aI as _e,H as Ue,aJ as Ge,aK as je,aL as $e,aM as Xe,aN as Ye,R as qe,aO as Ke,aP as Qe,aQ as Ze,aR as Je,aS as et,aT as tt,aU as it,c as nt,aV as st,aW as de,aX as rt}from"./OrbitControls-B-Sswcan.js";class xe{constructor(e,t){this.uid=e,this.cid=e.match(/^(.*):f(\d+)$/)[1],this.name=t,this.timestamp=0,this.cpu=0,this.gpu=0,this.fps=0,this.children=[],this.parent=null}}class ot extends xe{constructor(e,t,i,n){let s=t.name;s===""&&(t.isScene?s="Scene":t.isQuadMesh&&(s="QuadMesh")),super(e,s),this.scene=t,this.camera=i,this.renderTarget=n,this.isRenderStats=!0}}class at extends xe{constructor(e,t){const i=t.name||(t.isComputeNode?"Compute":"Compute Group");super(e,i),this.computeNode=t,this.isComputeStats=!0}}function he(u){return u.renders.length>0||u.computes.length>0}class lt extends Te{constructor(){super(),this.currentFrame=null,this.currentContext=null,this.currentRender=null,this.currentCompute=null,this.currentNodes=null,this.lastFrame=null,this.frames=[],this.framesLib={},this.maxFrames=512,this._lastFinishTime=0,this._lastRenderedFinishTime=0,this._resolveTimestampPromise=null,this._rAFId=null,this.overdraw=!1,this._overdrawMaterial=null,this._renderingOverdraw=!1,this.isRendererInspector=!0}getParent(){return this.currentContext||this.getFrame()}begin(){super.begin(),this.currentFrame=this._createFrame(),this.currentContext=this.currentFrame,this.currentRender=null,this.currentCompute=null,this.currentNodes=[]}finish(){super.finish();const e=performance.now(),t=this.currentFrame;t.finishTime=e,he(t)?(t.deltaTime=e-(this._lastRenderedFinishTime>0?this._lastRenderedFinishTime:e),this._lastRenderedFinishTime=e):t.deltaTime=e-(this._lastFinishTime>0?this._lastFinishTime:e),this.addFrame(t),this.fps=this._getFPS(),this.lastFrame=t,this.currentFrame=null,this.currentContext=null,this.currentRender=null,this.currentCompute=null,this.currentNodes=null,this._lastFinishTime=e}_renderOverdraw(){const e=this.getPrimaryPass();if(e===null)return;const t=this.getRenderer();this._overdrawMaterial===null&&(this._overdrawMaterial=new Le({colorNode:j(.25),blending:Se,depthTest:!0,depthWrite:!0}));const{scene:i,camera:n}=e,s=W.resetRendererAndSceneState(t,i);t.toneMapping=V,t.outputColorSpace=Z,i.overrideMaterial=this._overdrawMaterial,this._renderingOverdraw=!0,t.render(i,n),this._renderingOverdraw=!1,W.restoreRendererAndSceneState(t,i,s)}_getFPS(){let e=0,t=0;for(let i=this.frames.length-1;i>=0;i--){const n=this.frames[i];if(he(n)!==!1&&(e++,t+=n.deltaTime,t>=1e3))break}return t>0?e*1e3/t:0}_createFrame(){return{frameId:this.nodeFrame.frameId,resolvedCompute:!1,resolvedRender:!1,deltaTime:0,startTime:performance.now(),finishTime:0,miscellaneous:0,children:[],renders:[],computes:[]}}getPrimaryPass(){const e=this.getFrame();let t=null;for(const i of e.renders)if(i.scene.isScene===!0){t=i;break}return t}getFrame(){return this.currentFrame||this.lastFrame}getFrameById(e){return this.framesLib[e]||null}updateTabs(){}resolveFrame(){}async resolveTimestamp(){return this._resolveTimestampPromise!==null?this._resolveTimestampPromise:(this._resolveTimestampPromise=new Promise(e=>{this._rAFId=requestAnimationFrame(async()=>{this._rAFId=null;const t=this.getRenderer();if(t===null){this._resolveTimestampPromise=null,e();return}if(t.backend.hasTimestamp){if(await t.resolveTimestampsAsync(O.COMPUTE),await t.resolveTimestampsAsync(O.RENDER),t!==this.getRenderer()){this._resolveTimestampPromise=null,e();return}const i=t.backend.getTimestampFrames(O.COMPUTE),n=t.backend.getTimestampFrames(O.RENDER),s=[...new Set([...i,...n])];for(const r of s){const o=this.getFrameById(r);if(o!==null){if(o.resolvedCompute===!1)if(o.computes.length>0){if(i.includes(r)){for(const a of o.computes)t.backend.hasTimestampQuery(a.uid)?a.gpu=t.backend.getTimestamp(a.uid):(a.gpu=0,a.gpuNotAvailable=!0);o.resolvedCompute=!0}}else o.resolvedCompute=!0;if(o.resolvedRender===!1)if(o.renders.length>0){if(n.includes(r)){for(const a of o.renders)t.backend.hasTimestampQuery(a.uid)?a.gpu=t.backend.getTimestamp(a.uid):(a.gpu=0,a.gpuNotAvailable=!0);o.resolvedRender=!0}}else o.resolvedRender=!0;o.resolvedCompute===!0&&o.resolvedRender===!0&&this.resolveFrame(o)}}}else for(const i of this.frames)if(!(i.resolvedCompute===!0&&i.resolvedRender===!0||this.getFrameById(i.frameId-1)===null)){if(i.resolvedCompute===!1){for(const s of i.computes)s.gpu=0,s.gpuNotAvailable=!0;i.resolvedCompute=!0}if(i.resolvedRender===!1){for(const s of i.renders)s.gpu=0,s.gpuNotAvailable=!0;i.resolvedRender=!0}i.resolvedCompute===!0&&i.resolvedRender===!0&&this.resolveFrame(i)}this._resolveTimestampPromise=null,e()})}),this._resolveTimestampPromise)}get isAvailable(){return this.getRenderer()!==null}addFrame(e){if(this.frames.length>=this.maxFrames){const t=this.frames.shift();delete this.framesLib[t.frameId]}this.frames.push(e),this.framesLib[e.frameId]=e,this.isAvailable&&(this.updateTabs(),this.resolveTimestamp())}inspect(e){if(this.enabled===!1)return;const t=this.currentNodes;t!==null?t.push(e):Be('RendererInspector: Unable to inspect node outside of frame scope. Use "renderer.setAnimationLoop()".')}beginCompute(e,t){const i=this.getFrame();if(!i)return;const n=new at(e,t);n.timestamp=performance.now(),n.parent=this.getParent(),i.computes.push(n),n.parent.children.push(n),this.currentCompute=n,this.currentContext=n}finishCompute(){if(!this.getFrame())return;const t=this.currentCompute;t.cpu=performance.now()-t.timestamp,this.currentContext=t.parent,this.currentCompute=t.parent&&t.parent.isComputeStats?t.parent:null}beginRender(e,t,i,n){const s=this.getFrame();if(!s)return;const r=new ot(e,t,i,n);r.timestamp=performance.now(),r.parent=this.getParent(),s.renders.push(r),r.parent.children.push(r),this.currentRender=r,this.currentContext=r}finishRender(){const e=this.getFrame();if(!e)return;const t=this.currentRender;t.cpu=performance.now()-t.timestamp,this.currentContext=t.parent,this.currentRender=t.parent&&t.parent.isRenderStats?t.parent:null,this.overdraw===!0&&this._renderingOverdraw===!1&&t.parent===e&&this.getRenderer().getRenderTarget()===null&&this._renderOverdraw()}dispose(){this._rAFId!==null&&(cancelAnimationFrame(this._rAFId),this._rAFId=null),this._resolveTimestampPromise=null,this._overdrawMaterial!==null&&(this._overdrawMaterial.dispose(),this._overdrawMaterial=null),super.dispose()}}class ct{static init(e,t=null){const i=`
@scope (.three-inspector) {

	:scope {
		--profiler-background: #1e1e24f5;
		--profiler-header-background: #2a2a33aa;
		--profiler-header: #2a2a33;
		--profiler-border: #4a4a5a;
		--text-primary: #e0e0e0;
		--text-secondary: #9a9aab;
		--color-accent: #00aaff;
		--color-green: #4caf50;
		--color-yellow: #ffc107;
		--color-red: #f44336;
		--color-fps: rgb(63, 81, 181);
		--color-call: rgba(255, 185, 34, 1);
		--font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
		--font-mono: 'Courier New', Courier, monospace;

		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		z-index: 1000;
		overflow: hidden;
		color-scheme: dark;
	}

	:scope * {
		pointer-events: auto;
	}

	.profiler-panel, .profiler-toggle, .detached-tab-panel,
	.profiler-panel *, .profiler-toggle *, .detached-tab-panel * {
		text-transform: initial;
		line-height: normal;
		box-sizing: border-box;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
		-webkit-tap-highlight-color: transparent;
	}

	.profiler-toggle {
		position: absolute;
		top: 15px;
		right: 15px;
		background-color: rgba(30, 30, 36, 0.85);
		border: 1px solid #4a4a5a54;
		border-radius: 12px 6px 6px 12px;
		color: var(--text-primary);
		cursor: pointer;
		z-index: 1002;
		transition: all 0.2s ease-in-out;
		/*font-size: 14px;*/
		font-size: 15px;
		backdrop-filter: blur(8px);
		box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
		display: flex;
		align-items: stretch;
		padding: 0;
		overflow: hidden;
		font-family: var(--font-family);
	}

	.profiler-toggle-graph {
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 0;
		pointer-events: none;
		background: transparent;
		border: none;
		border-radius: inherit;
		opacity: 0.5;
	}

	.profiler-toggle.toggle-left {
		right: auto;
		left: 15px;
		border-radius: 6px 12px 12px 6px;
		flex-direction: row-reverse;
	}

	.profiler-toggle.toggle-left .builtin-tabs-container {
		border-right: none;
		border-left: 1px solid #262636;
	}

	.profiler-toggle:hover {
		border-color: var(--color-accent);
	}

	.profiler-toggle.panel-open .toggle-icon {
		background-color: rgba(0, 170, 255, 0.2);
		color: var(--color-accent);
	}

	.toggle-icon {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		font-size: 20px;
		transition: background-color 0.2s;
	}

	.console-badge-container {
		position: absolute;
		top: 2px;
		right: 2px;
		display: flex;
		gap: 2px;
		pointer-events: none;
	}

	.console-badge,
	.tab-badge {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 14px;
		height: 14px;
		padding: 0 4px;
		border-radius: 7px;
		font-size: 9px;
		font-weight: bold;
		color: #ffffff;
		line-height: 1;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
		border: 1px solid rgba(0, 0, 0, 0.2);
	}

	.tab-badge-container {
		position: absolute;
		top: 1px;
		right: 3px;
		display: flex;
		gap: 2px;
		pointer-events: none;
	}

	.console-badge.error,
	.tab-badge.error {
		background-color: var(--color-red);
	}

	.console-badge.warn,
	.tab-badge.warn {
		background-color: var(--color-yellow);
		color: #111111;
	}

	.profiler-toggle:hover .toggle-icon {
		background-color: rgba(255, 255, 255, 0.05);
	}

	.profiler-toggle.panel-open:hover .toggle-icon {
		background-color: rgba(0, 170, 255, 0.3);
	}

	.toggle-separator {
		width: 1px;
		background-color: var(--profiler-border);
	}

	.toggle-text {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: baseline;
		padding: 8px 14px;
		min-width: 80px;
		justify-content: right;
	}

	.toggle-text .fps-label {
		font-size: 0.7em;
		margin-left: 10px;
		color: #999;
	}

	.builtin-tabs-container {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: stretch;
		gap: 0;
		border-right: 1px solid #262636;
		order: -1;
	}

	.builtin-tab-btn {
		background: transparent;
		border: none;
		color: var(--text-secondary);
		cursor: pointer;
		padding: 8px 14px;
		font-family: var(--font-family);
		font-size: 13px;
		font-weight: 600;
		transition: all 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 32px;
		position: relative;
	}

	.builtin-tab-btn svg {
		width: 20px;
		height: 20px;
		stroke: currentColor;
	}

	.builtin-tab-btn:hover {
		background-color: rgba(255, 255, 255, 0.08);
		color: var(--color-accent);
	}

	.builtin-tab-btn:active {
		background-color: rgba(255, 255, 255, 0.12);
	}

	.builtin-tab-btn.active {
		background-color: rgba(0, 170, 255, 0.2);
		color: var(--color-accent);
	}

	.builtin-tab-btn.active:hover {
		background-color: rgba(0, 170, 255, 0.3);
	}

	.profiler-mini-panel {
		position: absolute;
		top: 60px;
		right: 15px;
		background-color: rgba(30, 30, 36, 0.85);
		border: 1px solid #4a4a5a54;
		border-radius: 8px;
		color: var(--text-primary);
		z-index: 9999;
		backdrop-filter: blur(8px);
		box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
		font-family: var(--font-family);
		font-size: 11px;
		width: 350px;
		max-width: calc(100vw - 30px);
		min-width: 170px;
		max-height: calc(100vh - 100px);
		overflow-y: auto;
		overflow-x: hidden;
		display: none;
		opacity: 0;
		transform: translateY(-10px) scale(0.98);
		transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1), 
					transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.profiler-mini-panel.toggle-left {
		right: auto;
		left: 15px;
	}

	.profiler-mini-panel.visible {
		display: block;
		opacity: 1;
		transform: translateY(0) scale(1);
	}

	.profiler-toggle.toggle-bottom {
		top: auto;
		bottom: 15px;
	}

	.profiler-mini-panel.toggle-bottom {
		top: auto;
		bottom: 60px;
	}

	.profiler-mini-panel::-webkit-scrollbar {
		width: 6px;
	}

	.profiler-mini-panel::-webkit-scrollbar-track {
		background: transparent;
	}

	.profiler-mini-panel::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.15);
		border-radius: 3px;
		transition: background 0.2s;
	}

	.profiler-mini-panel::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.25);
	}

	.mini-panel-content {
		padding: 0;
		font-size: 11px;
		line-height: 1.5;
		font-family: var(--font-mono);
		letter-spacing: 0.3px;
		user-select: none;
		-webkit-user-select: none;
	}

	.mini-panel-content .profiler-content {
		display: block !important;
		background: transparent;
	}

	.mini-panel-content .list-scroll-wrapper {
		max-height: calc(100vh - 120px);
		overflow-y: auto;
		overflow-x: hidden;
		width: 100%;
	}

	.mini-panel-content .list-scroll-wrapper::-webkit-scrollbar {
		width: 4px;
	}

	.mini-panel-content .list-scroll-wrapper::-webkit-scrollbar-track {
		background: transparent;
	}

	.mini-panel-content .list-scroll-wrapper::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 2px;
	}

	.mini-panel-content .list-scroll-wrapper::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.2);
	}

	.mini-panel-content .parameters {
		background: transparent;
		border: none;
		box-shadow: none;
		padding: 4px;
	}

	@media screen and (max-width: 340px) {

		.mini-panel-content .parameters {
			min-width: 0 !important;
		}

	}

	.mini-panel-content .list-container.parameters {
		padding: 2px 6px 0px 6px !important;
	}

	.mini-panel-content .list-header {
		display: none;
		padding: 2px 4px;
		font-size: 11px;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.5px;
	}

	.mini-panel-content .list-item {
		border-bottom: 1px solid rgba(74, 74, 90, 0.2);
		transition: background-color 0.15s;
	}

	.mini-panel-content .list-item:last-child {
		border-bottom: none;
	}

	.mini-panel-content .list-item:hover {
		background-color: rgba(255, 255, 255, 0.04);
	}

	.mini-panel-content .list-item.actionable:hover {
		background-color: rgba(255, 255, 255, 0.06);
		cursor: pointer;
	}

	.info-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background-color: rgba(255, 255, 255, 0.1);
		color: var(--text-secondary);
		font-size: 10px;
		font-style: italic;
		margin-left: 6px;
		cursor: help;
		position: relative;
		vertical-align: middle;
		top: -1px;
	}

	.info-icon.active {
		background-color: var(--color-accent);
		color: white;
	}

	@media (hover: hover) {
		.info-icon:hover {
			background-color: var(--color-accent);
			color: white;
		}
	}

	.info-tooltip {
		position: fixed;
		transform: translate(-50%, -100%);
		background-color: rgba(30, 30, 36, 0.95);
		border: 1px solid var(--profiler-border);
		border-radius: 6px;
		padding: 10px 14px;
		color: var(--text-primary);
		font-size: 12px;
		width: max-content;
		max-width: 250px;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
		opacity: 0;
		visibility: hidden;
		transition: opacity 0.2s, visibility 0.2s;
		z-index: 999999;
		font-style: normal;
		font-family: var(--font-family);
		text-align: left;
		white-space: normal;
	}

	.info-tooltip h3 {
		margin: 0 0 6px 0;
		font-size: 13px;
		color: var(--color-accent);
	}

	.info-tooltip strong {
		font-weight: 600;
		color: white;
	}

	/* Style adjustments for lil-gui look */
	.mini-panel-content .item-row {
		padding: 3px 8px;
		min-height: 24px;
	}

	.mini-panel-content .list-item-row {
		padding: 1px 4px;
		gap: 8px;
		min-height: 21px;
		align-items: center;
	}

	.mini-panel-content input[type="checkbox"] {
		width: 12px;
		height: 12px;
	}

	.mini-panel-content input[type="range"] {
		height: 18px;
	}

	.mini-panel-content .value-number input,
	.mini-panel-content .value-slider input {
		background-color: rgba(0, 0, 0, 0.3);
		border: 1px solid rgba(74, 74, 90, 0.5);
		font-size: 10px;
	}

	.mini-panel-content .value-number input:focus,
	.mini-panel-content .value-slider input:focus {
		border-color: var(--color-accent);
	}

	.mini-panel-content .value-slider {
		gap: 6px;
	}

	/* Compact nested items */
	.mini-panel-content .list-item .list-item {
		margin-left: 8px;
	}

	.mini-panel-content .list-item .list-item .item-row,
	.mini-panel-content .list-item .list-item .list-item-row {
		padding: 2px 6px;
		min-height: 22px;
	}

	/* Compact collapsible headers */
	.mini-panel-content .collapsible .item-row,
	.mini-panel-content .list-item-row.collapsible {
		padding: 2px 8px;
		font-weight: 600;
		min-height: 16px;
		display: flex;
		align-items: center;
		line-height: 1;
	}

	.mini-panel-content .collapsible-icon {
		font-size: 10px;
		width: 14px;
		height: 14px;
	}

	.mini-panel-content .param-control input[type="range"] {
		height: 12px;
		margin-top: 1px;
		padding-top: 5px;
		user-select: none;
		-webkit-user-select: none;
		outline: none;
	}

	.mini-panel-content .param-control input[type="range"]::-webkit-slider-thumb {
		width: 14px;
		height: 14px;
		margin-top: -5px;
		user-select: none;
		-webkit-user-select: none;
	}

	.mini-panel-content .param-control input[type="range"]::-moz-range-thumb {
		width: 14px;
		height: 14px;
		user-select: none;
		-moz-user-select: none;
	}

	.mini-panel-content .list-children-container {
		padding-left: 0;
	}

	.mini-panel-content .param-control input[type="number"] {
		flex-basis: 60px !important;
	}

	.mini-panel-content .param-control {
		align-items: center;
	}

	.mini-panel-content .param-control select {
		font-size: 11px;
	}

	.mini-panel-content .list-item-wrapper {
		margin-top: 0;
		margin-bottom: 0;
	}

	.profiler-panel {
		position: absolute;
		z-index: 1001 !important;
		bottom: 0;
		left: 0;
		right: 0;
		height: 350px;
		background-color: var(--profiler-background);
		backdrop-filter: blur(8px);
		border-top: 2px solid var(--profiler-border);
		color: var(--text-primary);
		display: flex;
		flex-direction: column;
		z-index: 1000;
		/*box-shadow: 0 -5px 25px rgba(0, 0, 0, 0.5);*/
		transform: translateY(100%);
		transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), height 0.3s ease-out, width 0.3s ease-out;
		font-family: var(--font-mono);
	}

	.profiler-panel.resizing,
	.profiler-panel.dragging {
		transition: none;
	}

	.profiler-panel.visible {
		transform: translateY(0);
	}

	.profiler-panel.maximized {
		height: 100%;
		z-index: 10000 !important;
	}

	/* Position-specific styles */
	.profiler-panel.position-top {
		bottom: auto;
		top: 0;
		border-top: none;
		border-bottom: 2px solid var(--profiler-border);
		transform: translateY(-100%);
	}

	.profiler-panel.position-top.visible {
		transform: translateY(0);
	}

	.profiler-panel.position-bottom {
		/* Default position - already defined above */
	}

	.profiler-panel.position-left {
		top: 0;
		bottom: 0;
		left: 0;
		right: auto;
		width: 350px;
		height: 100%;
		border-top: none;
		border-right: 2px solid var(--profiler-border);
		transform: translateX(-100%);
	}

	.profiler-panel.position-left.visible {
		transform: translateX(0);
	}

	.profiler-panel.position-right {
		top: 0;
		bottom: 0;
		left: auto;
		right: 0;
		width: 350px;
		height: 100%;
		border-top: none;
		border-left: 2px solid var(--profiler-border);
		transform: translateX(100%);
	}

	.profiler-panel.position-right.visible {
		transform: translateX(0);
	}

	.profiler-panel.position-floating {
		border: 2px solid var(--profiler-border);
		border-radius: 8px;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
		transform: none !important;
		overflow: hidden;
	}

	.profiler-panel.position-floating.visible {
		transform: none !important;
	}

	.profiler-panel.position-floating .profiler-header {
		border-radius: 6px 6px 0 0;
	}

	.profiler-panel.position-floating .panel-resizer {
		bottom: 0;
		right: 0;
		top: auto;
		left: auto;
		width: 16px;
		height: 16px;
		cursor: nwse-resize;
		border-radius: 0 0 6px 0;
	}

	.profiler-panel.position-floating .panel-resizer::after {
		content: '';
		position: absolute;
		right: 2px;
		bottom: 2px;
		width: 10px;
		height: 10px;
		background: linear-gradient(135deg, transparent 0%, transparent 45%, var(--profiler-border) 45%, var(--profiler-border) 55%, transparent 55%);
	}


	.panel-resizer {
		position: absolute;
		top: -2px;
		left: 0;
		width: 100%;
		height: 5px;
		cursor: ns-resize;
		z-index: 1001;
		touch-action: none;
	}

	.profiler-panel.position-top .panel-resizer {
		top: auto;
		bottom: -2px;
	}

	.profiler-panel.position-left .panel-resizer {
		top: 0;
		left: auto;
		right: -2px;
		width: 5px;
		height: 100%;
		cursor: ew-resize;
	}

	.profiler-panel.position-right .panel-resizer {
		top: 0;
		left: -2px;
		right: auto;
		width: 5px;
		height: 100%;
		cursor: ew-resize;
	}

	.profiler-header {
		display: flex;
		background-color: var(--profiler-header-background);
		border-bottom: 1px solid var(--profiler-border);
		flex-shrink: 0;
		justify-content: space-between;
		align-items: stretch;

		overflow-x: auto;
		overflow-y: hidden;
		width: calc(100% - 120px);
		height: 32px;
		user-select: none;
		-webkit-user-select: none;
	}

	.profiler-panel.has-horizontal-scroll .profiler-header {
		height: 38px;
	}

	/* Adjust header width based on panel position */
	.profiler-panel.position-right .profiler-header,
	.profiler-panel.position-left .profiler-header {
		width: calc(100% - 120px);
	}

	.profiler-panel.position-bottom .profiler-header,
	.profiler-panel.position-top .profiler-header {
		width: calc(100% - 120px);
	}

	/* Adjust header width when position toggle button is hidden (mobile) */
	.profiler-panel.hide-position-toggle .profiler-header {
		width: calc(100% - 80px);
	}

	/* Adjust header width when maximized (floating position toggle button is hidden) */
	.profiler-panel.maximized .profiler-header {
		width: calc(100% - 80px);
	}

	/* ===== RULES FOR WHEN THERE ARE NO TABS ===== */

	/* Horizontal mode (bottom/top) without tabs */
	.profiler-panel.position-bottom.no-tabs:not(.maximized),
	.profiler-panel.position-top.no-tabs:not(.maximized) {
		height: 32px !important;
		min-height: 32px !important;
	}

	.profiler-panel.position-bottom.no-tabs .profiler-header,
	.profiler-panel.position-top.no-tabs .profiler-header {
		width: 100%;
		height: 32px;
		border-bottom: none;
	}

	.profiler-panel.position-bottom.no-tabs .profiler-content-wrapper,
	.profiler-panel.position-top.no-tabs .profiler-content-wrapper {
		display: none;
	}

	.profiler-panel.position-bottom.no-tabs .panel-resizer,
	.profiler-panel.position-top.no-tabs .panel-resizer {
		display: none;
	}

	/* Vertical mode (right/left) without tabs */
	.profiler-panel.position-right.no-tabs:not(.maximized),
	.profiler-panel.position-left.no-tabs:not(.maximized) {
		width: 40px !important;
		min-width: 40px !important;
	}

	/* Vertical layout for header when no tabs */
	.profiler-panel.position-right.no-tabs .profiler-header,
	.profiler-panel.position-left.no-tabs .profiler-header {
		width: 100%;
		flex-direction: column;
		height: 100%;
		border-bottom: none;
	}

	/* Vertical layout for controls when no tabs */
	.profiler-panel.position-right.no-tabs .profiler-controls,
	.profiler-panel.position-left.no-tabs .profiler-controls {
		position: static;
		flex-direction: column-reverse;
		justify-content: flex-end;
		width: 100%;
		height: 100%;
		border-bottom: none;
		border-left: none;
		background: transparent;
	}

	.profiler-panel.position-right.no-tabs .profiler-controls button,
	.profiler-panel.position-left.no-tabs .profiler-controls button {
		width: 100%;
		height: 40px;
		border-left: none;
		border-top: none;
		border-bottom: 1px solid var(--profiler-border);
	}

	.profiler-panel.position-right.no-tabs .profiler-content-wrapper,
	.profiler-panel.position-left.no-tabs .profiler-content-wrapper {
		display: none;
	}

	.profiler-panel.position-right.no-tabs .profiler-tabs,
	.profiler-panel.position-left.no-tabs .profiler-tabs {
		display: none;
		padding-left: 2px;
	}

	.profiler-panel.position-right.no-tabs .panel-resizer,
	.profiler-panel.position-left.no-tabs .panel-resizer {
		display: none;
	}

	/* Hide position toggle on mobile without tabs */
	.profiler-panel.hide-position-toggle.position-right.no-tabs:not(.maximized),
	.profiler-panel.hide-position-toggle.position-left.no-tabs:not(.maximized) {
		width: 40px !important;
		min-width: 40px !important;
	}

	/* Hide drag indicator on mobile devices */
	.profiler-panel.is-mobile .tab-btn.active::before {
		display: none;
	}

	.profiler-header::-webkit-scrollbar,
	.profiler-tabs::-webkit-scrollbar,
	.profiler-content::-webkit-scrollbar,
	.detached-tab-content::-webkit-scrollbar,
	.console-log::-webkit-scrollbar,
	.timelineTrack::-webkit-scrollbar,
	.list-scroll-wrapper::-webkit-scrollbar {
		width: 4px;
		height: 4px;
	}

	.profiler-header::-webkit-scrollbar-track,
	.profiler-tabs::-webkit-scrollbar-track,
	.profiler-content::-webkit-scrollbar-track,
	.detached-tab-content::-webkit-scrollbar-track,
	.console-log::-webkit-scrollbar-track,
	.timelineTrack::-webkit-scrollbar-track,
	.list-scroll-wrapper::-webkit-scrollbar-track {
		background: transparent;
	}

	.profiler-header::-webkit-scrollbar-thumb,
	.profiler-tabs::-webkit-scrollbar-thumb,
	.profiler-content::-webkit-scrollbar-thumb,
	.detached-tab-content::-webkit-scrollbar-thumb,
	.console-log::-webkit-scrollbar-thumb,
	.timelineTrack::-webkit-scrollbar-thumb,
	.list-scroll-wrapper::-webkit-scrollbar-thumb {
		background-color: rgba(255, 255, 255, 0.15);
		border-radius: 2px;
	}

	.profiler-header::-webkit-scrollbar-thumb:hover,
	.profiler-tabs::-webkit-scrollbar-thumb:hover,
	.profiler-content::-webkit-scrollbar-thumb:hover,
	.detached-tab-content::-webkit-scrollbar-thumb:hover,
	.console-log::-webkit-scrollbar-thumb:hover,
	.timelineTrack::-webkit-scrollbar-thumb:hover,
	.list-scroll-wrapper::-webkit-scrollbar-thumb:hover {
		background-color: rgba(255, 255, 255, 0.3);
	}

	.profiler-header::-webkit-scrollbar-corner,
	.profiler-tabs::-webkit-scrollbar-corner,
	.profiler-content::-webkit-scrollbar-corner,
	.detached-tab-content::-webkit-scrollbar-corner,
	.console-log::-webkit-scrollbar-corner,
	.timelineTrack::-webkit-scrollbar-corner,
	.list-scroll-wrapper::-webkit-scrollbar-corner {
		background: transparent;
	}

	.profiler-header,
	.profiler-tabs,
	.profiler-content,
	.detached-tab-content,
	.console-log,
	.timelineTrack,
	.list-scroll-wrapper {
		scrollbar-width: thin;
		scrollbar-color: rgba(255, 255, 255, 0.15) transparent;
	}

	.profiler-panel.dragging .profiler-header {
		cursor: grabbing !important;
	}

	.profiler-panel.dragging {
		opacity: 0.8;
	}

	.profiler-tabs {
		display: flex;
		cursor: grab;
		position: relative;
		margin-left: 2px;
	}

	.profiler-tabs:active {
		cursor: grabbing;
	}


	.profiler-controls {
		display: flex;
		position: absolute;
		right: 0;
		top: 0;
		height: 32px;
		background: var(--profiler-header-background);
		border-bottom: 1px solid var(--profiler-border);
	}

	.profiler-panel.has-horizontal-scroll .profiler-controls {
		height: 38px;
	}

	.tab-btn {
		position: relative;
		background: transparent;
		border: none;
		/*border-right: 1px solid var(--profiler-border);*/
		color: var(--text-secondary);
		padding: 0 15px 2px 15px;
		height: 100%;
		box-sizing: border-box;
		cursor: default;
		display: flex;
		align-items: center;
		font-family: var(--font-family);
		font-weight: 600;
		font-size: 13px;
		user-select: none;
		transition: opacity 0.2s, transform 0.2s;
		touch-action: pan-x;
		white-space: nowrap;
	}

	.tab-btn.active {
		border-bottom: 2px solid var(--color-accent);
		color: white;
	}

	.tab-btn.active::before {
		content: '';
		position: absolute;
		left: 2px;
		top: 50%;
		transform: translateY(-50%);
		width: 8px;
		height: 14px;
		background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg width='8' height='14' viewBox='0 0 8 14' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='3' r='1' fill='%234a4a5a'/%3E%3Ccircle cx='2' cy='7' r='1' fill='%234a4a5a'/%3E%3Ccircle cx='2' cy='11' r='1' fill='%234a4a5a'/%3E%3Ccircle cx='6' cy='3' r='1' fill='%234a4a5a'/%3E%3Ccircle cx='6' cy='7' r='1' fill='%234a4a5a'/%3E%3Ccircle cx='6' cy='11' r='1' fill='%234a4a5a'/%3E%3C/svg%3E");
		background-repeat: no-repeat;
		background-position: center;
		opacity: 0.6;
	}

	.tab-btn.no-detach.active::before {
		display: none;
	}

	.floating-btn,
	.maximize-btn,
	.hide-panel-btn {
		background: transparent;
		border: none;
		border-left: 1px solid var(--profiler-border);
		color: var(--text-secondary);
		width: 40px;
		height: 100%;
		cursor: pointer;
		transition: all 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	/* Disable transitions in vertical mode to avoid broken animations */
	.profiler-panel.position-right .floating-btn,
	.profiler-panel.position-right .maximize-btn,
	.profiler-panel.position-right .hide-panel-btn,
	.profiler-panel.position-left .floating-btn,
	.profiler-panel.position-left .maximize-btn,
	.profiler-panel.position-left .hide-panel-btn {
		transition: background-color 0.2s, color 0.2s;
	}

	.floating-btn:hover,
	.maximize-btn:hover,
	.hide-panel-btn:hover {
		background-color: rgba(255, 255, 255, 0.1);
		color: var(--text-primary);
	}

	/* Hide maximize button when there are no tabs */
	.profiler-panel.position-right.no-tabs .maximize-btn,
	.profiler-panel.position-left.no-tabs .maximize-btn,
	.profiler-panel.position-bottom.no-tabs .maximize-btn,
	.profiler-panel.position-top.no-tabs .maximize-btn {
		display: none !important;
	}

	/* Hide floating button when maximized */
	.profiler-panel.maximized .floating-btn {
		display: none !important;
	}

	.profiler-content-wrapper {
		flex-grow: 1;
		overflow: hidden;
		position: relative;
	}

	.profiler-content {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		overflow-y: auto;
		font-size: 13px;
		visibility: hidden;
		opacity: 0;
		transition: opacity 0.2s, visibility 0.2s;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		user-select: none;
		-webkit-user-select: none;
	}

	.profiler-content.active {
		visibility: visible;
		opacity: 1;
	}

	.profiler-content {
		overflow: auto; /* make sure scrollbars can appear */
	}


	.list-item-row {
		display: grid;
		grid-template-columns: var(--list-grid-template, none);
		align-items: center;
		padding: 4px 8px;
		border-radius: 3px;
		transition: background-color 0.2s;
		gap: 10px;
		border-bottom: none;
		user-select: none;
		-webkit-user-select: none;
	}

	.parameters .list-item-row {
		min-height: 23px;
	}

	.mini-panel-content .parameters .list-item-row {
		min-height: 21px;
	}

	.list-item-wrapper {
		margin-top: 2px;
		margin-bottom: 2px;
		user-select: none;
		-webkit-user-select: none;
	}

	.list-item-wrapper:has(> .list-item-row .graph-container) {
		margin-left: -1.5em;
	}

	.list-item-wrapper:first-child {
		/*margin-top: 0;*/
	}

	.list-item-wrapper:not(.header-wrapper):nth-child(odd) > .list-item-row {
		background-color: rgba(0,0,0,0.1);
	}

	.list-item-wrapper.header-wrapper>.list-item-row {
		color: var(--color-accent);
		background-color: rgba(0, 170, 255, 0.1);
	}

	.list-item-wrapper.header-wrapper>.list-item-row>.list-item-cell:first-child {
		font-weight: 600;
	}

	.list-item-row.collapsible,
	.list-item-row.actionable {
		cursor: pointer;
	}

	.list-item-row.collapsible {
		background-color: rgba(0, 170, 255, 0.15) !important;
		min-height: 23px;
	}

	.list-item-row.collapsible.alert,
	.list-item-row.alert {
		background-color: rgba(244, 67, 54, 0.1) !important;
	}

	@media (hover: hover) {

		.list-item-row:hover:not(.collapsible):not(.no-hover),
		.list-item-row:hover:not(.no-hover),
		.list-item-row.actionable:hover,
		.list-item-row.collapsible.actionable:hover {
			background-color: rgba(255, 255, 255, 0.05) !important;
		}

		.list-item-row.collapsible:hover {
			background-color: rgba(0, 170, 255, 0.25) !important;
		}

	}

	.list-item-cell {
		white-space: pre;
		display: flex;
		align-items: center;
		user-select: none;
		-webkit-user-select: none;
	}

	.list-item-cell:not(:first-child) {
		justify-content: flex-end;
		font-weight: 600;
	}

	.list-header {
		display: grid;
		grid-template-columns: var(--list-grid-template, none);
		align-items: center;
		padding: 4px 8px;
		font-weight: 600;
		color: var(--text-secondary);
		padding-bottom: 6px;
		border-bottom: 1px solid var(--profiler-border);
		margin-bottom: 5px;
		gap: 10px;
		user-select: none;
		-webkit-user-select: none;
	}

	.list-item-wrapper.section-start {
		margin-top: 5px;
		margin-bottom: 5px;
	}

	.list-header .list-header-cell:not(:first-child) {
		text-align: right;
	}

	.list-children-container {
		padding-left: 1.5em;
		overflow: hidden;
		transition: max-height 0.1s ease-out;
		margin-top: 2px;
	}

	.list-children-container.closed {
		max-height: 0;
		display: none !important;
	}

	.item-toggler {
		display: inline-block;
		margin-right: 0.8em;
		text-align: left;
	}

	.list-item-row.open .item-toggler::before {
		content: '-';
	}

	.list-item-row:not(.open) .item-toggler::before {
		content: '+';
	}

	.list-item-cell .value.good {
		color: var(--color-green);
	}

	.list-item-cell .value.warn {
		color: var(--color-yellow);
	}

	.list-item-cell .value.bad {
		color: var(--color-red);
	}

	.list-scroll-wrapper {
		width: max-content;
		min-width: 100%;
		display: flex;
		flex-direction: column;
		min-height: 100%;
	}

	.list-container.parameters .list-item-row:not(.collapsible) {
	}

	.graph-container {
		width: 100%;
		box-sizing: border-box;
		padding: 8px 0;
		position: relative;
	}

	.graph-svg, .graph-canvas {
		width: 0;
		min-width: 100%;
		height: 80px;
		background-color: var(--profiler-header);
		border: 1px solid var(--profiler-border);
		border-radius: 4px;
		display: block;
	}

	.graph-path {
		stroke-width: 2;
		fill-opacity: 0.4;
	}

	.console-buttons-group {
		display: flex;
		gap: 20px;
	}

	.console-filter-input {
		background-color: var(--profiler-background);
		border: 1px solid var(--profiler-border);
		color: var(--text-primary);
		border-radius: 4px;
		padding: 4px 10px 2px 10px;
		font-family: var(--font-mono);
		flex-grow: 1;
		max-width: 300px;
		border-radius: 15px;
	}

	.console-filter-input:focus {
		outline: none;
		border-color: var(--text-secondary);
	}

	.console-copy-button {
		background: transparent;
		border: none;
		color: var(--text-secondary);
		cursor: pointer;
		padding: 4px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 4px;
		transition: color 0.2s, background-color 0.2s;
	}

	.console-copy-button:hover {
		color: var(--text-primary);
		background-color: var(--profiler-hover);
	}

	.console-copy-button.copied {
		color: var(--color-green);
	}

	.console-log {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 10px;
		overflow-y: auto;
		flex-grow: 1;
		user-select: text;
		-webkit-user-select: text;
	}

	.log-message {
		display: flex;
		align-items: flex-start;
		gap: 6px;
		padding: 3px 5px;
		border-radius: 3px;
		line-height: 1.5 !important;
	}

	.log-count-badge {
		display: inline-block;
		text-align: center;
		min-width: 14px;
		height: 14px;
		border-radius: 7px;
		padding: 0 3px;
		font-size: 9px;
		font-weight: bold;
		line-height: 14px;
		box-sizing: border-box;
		margin-top: 0;
		flex-shrink: 0;
	}

	.log-icon {
		display: inline-block;
		text-align: center;
		width: 14px;
		height: 14px;
		font-size: 11px;
		line-height: 14px;
		margin-top: 0;
		flex-shrink: 0;
	}

	.log-body {
		flex-grow: 1;
		white-space: pre-wrap;
		word-break: break-all;
	}

	.log-message.info .log-count-badge {
		background-color: rgba(255, 255, 255, 0.12);
		border: 1px solid rgba(255, 255, 255, 0.2);
		color: var(--text-secondary);
	}

	.log-message.warn .log-count-badge {
		background-color: rgba(255, 193, 7, 0.18);
		border: 1px solid rgba(255, 193, 7, 0.35);
		color: var(--color-yellow);
	}

	.log-message.error .log-count-badge {
		background-color: rgba(244, 67, 54, 0.18);
		border: 1px solid rgba(244, 67, 54, 0.35);
		color: #ff8a80;
	}

	.log-message.hidden {
		display: none;
	}

	.log-message.info {
		color: var(--text-primary);
	}

	.log-message.warn {
		color: var(--color-yellow);
	}

	.log-message.error {
		color: #f9dedc;
		background-color: rgba(244, 67, 54, 0.1);
	}

	.log-prefix {
		color: var(--text-secondary);
		margin-right: 8px;
	}

	.log-code {
		background-color: rgba(255, 255, 255, 0.1);
		border-radius: 3px;
		padding: 1px 4px;
	}

	.thumbnail-container {
		display: flex;
		align-items: center;
	}

	.thumbnail-svg {
		width: 40px;
		height: 22.5px;
		flex-shrink: 0;
		margin-right: 8px;
	}

	.param-control {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 10px;
		width: 100%;
	}

	.param-control input,
	.param-control select,
	.param-control button {
		background-color: var(--profiler-background);
		border: 1px solid var(--profiler-border);
		color: var(--text-primary);
		border-radius: 4px;
		padding: 4px 6px;
		padding-bottom: 2px;
		font-family: var(--font-mono);
		width: 100%;
		box-sizing: border-box;
		color-scheme: dark;
	}

	.param-control input:focus {
		outline: none;
		border-color: var(--color-accent);
	}

	.param-control select {
		padding-top: 3px;
		padding-bottom: 1px;
	}

	.param-control input[type="number"] {
		cursor: ns-resize;
	}

	.param-control input[type="color"] {
		padding: 2px;
	}

	.param-control button {
		cursor: pointer;
		transition: background-color 0.2s;
	}

	.param-control button:hover {
		background-color: var(--profiler-header);
	}

	.param-control-vector {
		display: flex;
		gap: 5px;
	}

	.custom-checkbox {
		display: inline-flex;
		align-items: center;
		cursor: pointer;
		gap: 8px;
		will-change: transform;
		font-size: 12px;
	}

	.custom-checkbox input {
		display: none;
	}

	.custom-checkbox .checkmark {
		width: 14px;
		height: 14px;
		border: 1px solid var(--color-accent);
		border-radius: 3px;
		display: inline-flex;
		justify-content: center;
		align-items: center;
		transition: background-color 0.2s, border-color 0.2s;
	}

	.custom-checkbox .checkbox-text {
		font-size: 12px;
		margin-top: 1px;
		color: inherit;
	}

	.custom-checkbox .checkmark::after {
		content: '';
		width: 6px;
		height: 6px;
		background-color: var(--color-accent);
		border-radius: 1px;
		display: block;
		transform: scale(0);
		transition: transform 0.2s;
	}

	.list-container .custom-checkbox .checkmark {
		width: 13px;
		height: 13px;
	}

	.list-container .custom-checkbox .checkmark::after {
		width: 7px;
		height: 7px;
	}

	.custom-checkbox input:checked+.checkmark {
		border-color: var(--color-accent);
	}

	.custom-checkbox input:checked+.checkmark::after {
		transform: scale(1);
	}

	.param-control input[type="range"] {
		-webkit-appearance: none;
		appearance: none;
		width: 100%;
		height: 16px;
		background: var(--profiler-header);
		border-radius: 5px;
		border: 1px solid var(--profiler-border);
		outline: none;
		padding: 0px;
		padding-top: 8px;
	}

	.param-control input[type="range"]::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		width: 18px;
		height: 18px;
		background: var(--profiler-background);
		border: 1px solid var(--color-accent);
		border-radius: 3px;
		cursor: pointer;
		margin-top: -8px;
	}

	.param-control input[type="range"]::-moz-range-thumb {
		width: 18px;
		height: 18px;
		background: var(--profiler-background);
		border: 2px solid var(--color-accent);
		border-radius: 3px;
		cursor: pointer;
	}

	.param-control input[type="range"]::-moz-range-track {
		width: 100%;
		height: 16px;
		background: var(--profiler-header);
		border-radius: 5px;
		border: 1px solid var(--profiler-border);
	}

	/* Override .param-control styles for mini-panel-content */
	.mini-panel-content input,
	.mini-panel-content select,
	.mini-panel-content button {
		padding: 2px 4px;
		height: 21px;
		line-height: 1.4;
		padding-top: 4px;
	}

	.mini-panel-content .param-control input,
	.mini-panel-content .param-control select,
	.mini-panel-content .param-control button {
		background-color: #1e1e24c2;
		line-height: 1.0;
	}

	.mini-panel-content .param-control select {
		padding: 2px 2px;
		padding-top: 3px;
	}

	.mini-panel-content .param-control input[type="number"]::-webkit-outer-spin-button,
	.mini-panel-content .param-control input[type="number"]::-webkit-inner-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}

	.mini-panel-content .param-control input[type="number"] {
		-moz-appearance: textfield;
	}

	.mini-panel-content .list-item-cell span {
		position: relative;
		top: 1px;
		margin-left: 2px;
	}

	.list-container.parameters .list-item-cell:first-child .value {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.list-container.parameters .list-item-cell:first-child .value:has(> .info-icon) {
		position: relative;
		padding-right: 20px;
	}

	.list-container.parameters .list-item-cell:first-child .value > .info-icon {
		position: absolute;
		top: calc(50% - 8px);
		right: 0;
	}

	.mini-panel-content .custom-checkbox .checkmark {
		width: 11px;
		height: 11px;
		margin-bottom: 2px;
		will-change: transform;
	}

	.mini-panel-content .list-container.parameters .list-item-row:not(.collapsible) {
		margin-bottom: 2px;
	}

	.mini-panel-content .list-container.parameters .list-item-wrapper:has(> .list-children-container.closed) + .list-item-wrapper {
		margin-top: 2px;
	}

	.mini-panel-content .list-container.parameters .list-children-container > .list-item-wrapper:first-child:has(> .list-item-row:not(.collapsible)) {
		margin-top: 2px;
	}

	.mini-panel-content .list-container.parameters .list-children-container > .list-item-wrapper:last-child:has(> .list-item-row:not(.collapsible)) {
		margin-bottom: 4px;
	}

	@media screen and (max-width: 450px) and (orientation: portrait) {

		.console-filter-input {
			max-width: 100px;
		}

	}

	/* Touch device optimizations */
	@media (hover: none) and (pointer: coarse) {

		.panel-resizer {
			top: -10px !important;
			height: 20px !important;
		}

		.profiler-panel.position-top .panel-resizer {
			top: auto !important;
			bottom: -10px !important;
			height: 20px !important;
		}

		.profiler-panel.position-left .panel-resizer {
			right: -10px !important;
			width: 20px !important;
			height: 100% !important;
		}

		.profiler-panel.position-right .panel-resizer {
			left: -10px !important;
			width: 20px !important;
			height: 100% !important;
		}

		.detached-tab-resizer-top,
		.detached-tab-resizer-bottom {
			height: 10px !important;
		}

		.detached-tab-resizer-left,
		.detached-tab-resizer-right {
			width: 10px !important;
		}

	}

	.drag-preview-indicator {
		position: absolute;
		background-color: rgba(0, 170, 255, 0.2);
		border: 2px dashed var(--color-accent);
		z-index: 999;
		pointer-events: none;
		transition: all 0.2s ease-out;
	}

	/* Detached Tab Windows */
	.detached-tab-panel {
		position: absolute;
		width: 500px;
		height: 400px;
		background: var(--profiler-background);
		border: 1px solid var(--profiler-border);
		border-radius: 8px;
		box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
		z-index: 1002;
		display: flex;
		flex-direction: column;
		backdrop-filter: blur(10px);
		overflow: hidden;
		opacity: 1;
		visibility: visible;
		transition: opacity 0.2s, visibility 0.2s;
		font-family: var(--font-mono);
		font-size: 13px;
	}


	.detached-tab-header {
		background: var(--profiler-header-background);
		padding: 0 3px 0 10px;
		font-family: var(--font-family);
		font-size: 13px;
		color: var(--text-primary);
		font-weight: 600;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-bottom: 1px solid var(--profiler-border);
		cursor: grab;
		user-select: none;
		height: 32px;
		flex-shrink: 0;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
		touch-action: none;
	}

	.detached-tab-header:active {
		cursor: grabbing;
	}

	.detached-header-controls {
		display: flex;
		gap: 5px;
	}

	.detached-reattach-btn {
		background: transparent;
		border: none;
		color: var(--text-secondary);
		font-family: var(--font-family);
		font-size: 18px;
		line-height: 1;
		cursor: pointer;
		padding: 4px 8px;
		border-radius: 4px;
		transition: all 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}

	.detached-reattach-btn:hover {
		background: rgba(0, 170, 255, 0.2);
		color: var(--color-accent);
	}

	.detached-tab-content {
		flex: 1;
		overflow: hidden;
		position: relative;
		background: var(--profiler-background);
	}


	.detached-tab-content .profiler-content {
		display: flex !important;
		flex-direction: column !important;
		height: 100%;
		visibility: visible !important;
		opacity: 1 !important;
		position: relative !important;
	}

	.detached-tab-content .profiler-content > * {
		font-family: var(--font-mono);
		color: var(--text-primary);
	}

	.detached-tab-resizer {
		position: absolute;
		bottom: 0;
		right: 0;
		width: 20px;
		height: 20px;
		cursor: nwse-resize;
		z-index: 10;
		touch-action: none;
	}

	.detached-tab-resizer::after {
		content: '';
		position: absolute;
		bottom: 2px;
		right: 2px;
		width: 12px;
		height: 12px;
		border-right: 2px solid var(--profiler-border);
		border-bottom: 2px solid var(--profiler-border);
		border-bottom-right-radius: 6px;
		opacity: 0.5;
	}

	.detached-tab-resizer:hover::after {
		opacity: 1;
		border-color: var(--color-accent);
	}

	/* Edge resizers */
	.detached-tab-resizer-top {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 5px;
		cursor: ns-resize;
		z-index: 10;
		touch-action: none;
	}

	.detached-tab-resizer-right {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		width: 5px;
		cursor: ew-resize;
		z-index: 10;
		touch-action: none;
	}

	.detached-tab-resizer-bottom {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 5px;
		cursor: ns-resize;
		z-index: 10;
		touch-action: none;
	}

	.detached-tab-resizer-left {
		position: absolute;
		top: 0;
		left: 0;
		bottom: 0;
		width: 5px;
		cursor: ew-resize;
		z-index: 10;
		touch-action: none;
	}

	/* Input number spin buttons - hide arrows */
	/* Chrome, Safari, Edge, Opera */
	.profiler-panel input[type="number"]::-webkit-outer-spin-button,
	.profiler-panel input[type="number"]::-webkit-inner-spin-button,
	.detached-tab-content input[type="number"]::-webkit-outer-spin-button,
	.detached-tab-content input[type="number"]::-webkit-inner-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}

	/* Firefox */
	.profiler-panel input[type="number"],
	.detached-tab-content input[type="number"] {
		-moz-appearance: textfield;
	}

	.panel-action-btn {
		background: transparent;
		color: var(--text-primary);
		border: 1px solid var(--profiler-border);
		border-radius: 4px;
		padding: 6px 12px;
		cursor: pointer;
		font-family: var(--font-family);
		font-size: 12px;
		transition: background-color 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.panel-action-btn:hover {
		background-color: rgba(255, 255, 255, 0.05);
	}

	.node-canvas-wrapper {
		touch-action: none;
	}

	.node-canvas-wrapper .node-canvas-detach-btn {
		position: absolute;
		top: 5px;
		right: 5px;
		background: rgba(30, 30, 36, 0.85);
		border: 1px solid var(--profiler-border);
		color: var(--text-primary);
		border-radius: 4px;
		padding: 4px;
		cursor: pointer;
		opacity: 1;
		transition: background-color 0.2s, border-color 0.2s, color 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 10;
	}

	.node-canvas-wrapper .node-canvas-detach-btn:hover {
		background-color: var(--color-accent);
		border-color: var(--color-accent);
		color: white;
	}

	.node-canvas-wrapper .node-canvas-fullscreen-btn {
		position: absolute;
		bottom: 5px;
		right: 5px;
		background: rgba(30, 30, 36, 0.85);
		border: 1px solid var(--profiler-border);
		color: var(--text-primary);
		border-radius: 4px;
		padding: 4px;
		cursor: pointer;
		opacity: 1;
		transition: background-color 0.2s, border-color 0.2s, color 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 10;
	}

	.node-canvas-wrapper .node-canvas-fullscreen-btn:hover {
		background-color: var(--color-accent);
		border-color: var(--color-accent);
		color: white;
	}

	.profiler-panel.maximized .node-canvas-fullscreen-btn {
		display: none;
	}

	.toolbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 32px;
		padding: 4px 6px;
		border-bottom: 1px solid var(--profiler-border);
		background: var(--profiler-header-background);
		flex-shrink: 0;
		box-sizing: border-box;
		gap: 16px;
	}

	.toolbar span {
		color: var(--text-secondary);
		font-size: 12px;
		font-weight: 600;
	}

	.toolbar .custom-checkbox .checkmark {
		width: 12px;
		height: 12px;
		border-radius: 4px;
	}

	.viewer-content .toolbar {
		justify-content: flex-end;
	}

	.viewer-back-btn {
		background: transparent;
		border: none;
		color: var(--text-secondary);
		cursor: pointer;
		font-size: 16px;
		line-height: 1;
		padding: 4px 8px;
		border-radius: 4px;
		margin-right: auto;
		transition: color 0.2s, background-color 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.viewer-back-btn:hover {
		color: var(--text-primary);
		background-color: rgba(255, 255, 255, 0.05);
	}

	select {
		color-scheme: dark;
	}

	select option,
	option {
		background-color: #1e1e24;
		color: var(--text-primary);
	}

	.select {
		background: var(--profiler-background);
		border: 1px solid var(--profiler-border);
		color: var(--text-primary);
		border-radius: 4px;
		padding: 4px 16px 2px 6px;
		font-family: var(--font-mono);
		font-size: 12px;
		outline: none;
		cursor: pointer;
		color-scheme: dark;
		appearance: none;
		-webkit-appearance: none;
		-moz-appearance: none;
		background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23e0e0e0' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
		background-repeat: no-repeat;
		background-position: right 5px center;
		background-size: 10px;
	}

	.select:focus {
		border-color: var(--color-accent);
	}

	.full-viewer-container {
		display: none;
		flex-grow: 1;
		width: 100%;
		height: 100%;
		overflow: hidden;
		position: relative;
		touch-action: none;
	}

	.node-canvas-wrapper .node-canvas-split-btn {
		position: absolute;
		top: 5px;
		left: 5px;
		background: rgba(30, 30, 36, 0.85);
		border: 1px solid var(--profiler-border);
		color: var(--text-primary);
		border-radius: 4px;
		padding: 4px;
		cursor: pointer;
		opacity: 1;
		transition: background-color 0.2s, border-color 0.2s, color 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 10;
	}

	.node-canvas-wrapper .node-canvas-split-btn:hover {
		background-color: var(--color-accent);
		border-color: var(--color-accent);
		color: white;
	}

	.node-canvas-wrapper .node-canvas-split-btn.active,
	.node-canvas-wrapper .node-canvas-fullscreen-btn.active {
		background-color: var(--color-accent) !important;
		border-color: var(--color-accent) !important;
		color: white !important;
	}

	.split-screen-overlay {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none !important;
		z-index: 999;
		touch-action: none;
		overflow: hidden;
	}

	.split-screen-line {
		position: absolute;
		top: 0;
		bottom: 0;
		width: 1px;
		left: 50%;
		background-color: transparent;
		/*background-color: rgba(255, 255, 255, 0.25);
		box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15);*/
		cursor: ew-resize;
		pointer-events: auto !important;
		z-index: 10;
		touch-action: none;
		transition: background-color 0.15s ease-out;
	}

	.split-screen-line:hover,
	.split-screen-line:active,
	.split-screen-line.active {
		background-color: var(--color-accent);
	}

	.split-screen-line::before {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: -12px;
		width: 25px;
		background: transparent;
		cursor: ew-resize;
	}

	/* Grid Mode styles for List component */
	.list-scroll-wrapper:has(> .list-container.grid-mode) {
		width: 100% !important;
	}

	.list-container.grid-mode {
		min-width: 0 !important;
		width: 100% !important;
		box-sizing: border-box;
	}

	.list-container.grid-mode .list-header {
		display: none !important;
	}

	.list-container.grid-mode .list-children-container {
		display: flex;
		flex-wrap: wrap;
		gap: 15px;
		padding-left: 0 !important;
		margin-top: 10px;
		margin-bottom: 15px;
		width: 100%;
		box-sizing: border-box;
	}

	.list-container.grid-mode .list-children-container > .list-item-wrapper {
		display: inline-block;
		width: 160px;
		margin: 0;
	}

	.list-container.grid-mode .list-children-container > .list-item-wrapper > .list-item-row {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: flex-start;
		/*background-color: var(--profiler-header);
		border: 1px solid var(--profiler-border);*/
		border-radius: 6px;
		padding: 8px;
		gap: 8px;
		width: 100%;
		box-sizing: border-box;
		grid-template-columns: none !important;
	}

	.list-container.grid-mode .list-children-container > .list-item-wrapper > .list-item-row > .list-item-cell:first-child {
		width: 140px;
		height: 140px;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0;
	}

	.list-container.grid-mode .list-children-container > .list-item-wrapper > .list-item-row > .list-item-cell:not(:first-child) {
		width: 100%;
		text-align: center !important;
		font-size: 11px;
		font-weight: 500;
		color: var(--text-primary);
		white-space: normal;
		word-break: break-all;
		justify-content: center !important;
	}

	/* Timeline Info & Details */
	.timeline-detail-block {
		font-size: 11px;
		margin-left: 8px;
		color: var(--text-secondary);
		opacity: 1;
	}

	.timeline-detail-key,
	.timeline-detail-sep,
	.timeline-call-count {
		opacity: 0.5;
	}

	.timeline-detail-value {
		color: var(--text-secondary);
		opacity: 1;
	}

	.timeline-info-group {
		display: inline-flex;
		align-items: center;
		margin-left: 12px;
		flex-shrink: 0;
	}

	.timeline-info-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		margin-right: 6px;
		flex-shrink: 0;
	}

	.timeline-info-dot.fps {
		background-color: var(--color-fps);
	}

	.timeline-info-dot.call {
		background-color: var(--color-call);
	}

	.timeline-info-dot.red {
		background-color: var(--color-red);
	}

}
`,n=document.createElement("style");t&&(n.nonce=t),n.textContent=i,e.appendChild(n)}}class X{constructor(e=512){this.maxPoints=e,this.lines={},this.limit=0,this.limitIndex=0,this.domElement=document.createElement("canvas"),this.domElement.setAttribute("class","graph-canvas"),this.ctx=this.domElement.getContext("2d"),this.width=0,this.height=0,this.devicePixelRatio=window.devicePixelRatio||1}resize(e,t){this.width=e,this.height=t,this.devicePixelRatio=window.devicePixelRatio||1,this.domElement.width=e*this.devicePixelRatio,this.domElement.height=t*this.devicePixelRatio,this.draw()}addLine(e,t){this.lines[e]={color:t,resolved:null,points:[]}}addPoint(e,t){const i=this.lines[e];i&&(i.points.push(t),i.points.length>this.maxPoints&&i.points.shift(),t>this.limit&&(this.limit=t,this.limitIndex=0))}resetLimit(){this.limit=0,this.limitIndex=0}update(){const e=this.domElement.clientWidth,t=this.domElement.clientHeight;e===0||t===0||(e!==this.width||t!==this.height?this.resize(e,t):this.draw(),this.limitIndex++>this.maxPoints&&this.resetLimit())}draw(){const e=this.ctx,t=this.devicePixelRatio,i=this.width,n=this.height;if(e.clearRect(0,0,i*t,n*t),i===0||n===0)return;e.save(),e.scale(t,t);const s=i/(this.maxPoints-1);for(const r in this.lines){const o=this.lines[r];if(o.points.length===0)continue;o.resolved||(o.resolved=this._resolveColor(o.color));const a=o.resolved,l=a?a.color:"#ffffff",c=i-(o.points.length-1)*s;let d=l;if(n>0){const h=e.createLinearGradient(0,0,0,n);h.addColorStop(0,l),h.addColorStop(1,a&&a.transparent||"rgba(0,0,0,0)"),d=h}e.fillStyle=d,e.globalAlpha=.4,e.beginPath(),e.moveTo(c,n);for(let h=0;h<o.points.length;h++){const p=c+h*s,m=this.limit===0?n:n-o.points[h]/this.limit*n;e.lineTo(p,m)}e.lineTo(c+(o.points.length-1)*s,n),e.closePath(),e.fill(),e.strokeStyle=l,e.lineWidth=2,e.globalAlpha=1,e.beginPath();for(let h=0;h<o.points.length;h++){const p=c+h*s,m=this.limit===0?n:n-o.points[h]/this.limit*n;h===0?e.moveTo(p,m):e.lineTo(p,m)}e.stroke()}e.restore()}_resolveColor(e){let t=e;if(e.startsWith("var(")){const n=e.slice(4,-1).trim();if(t=getComputedStyle(this.domElement).getPropertyValue(n).trim(),!t)return null}let i="rgba(0,0,0,0)";if(t.startsWith("#"))i=t.substring(0,7)+"00";else if(t.startsWith("rgb")){const n=t.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)$/);n&&(i=`rgba(${n[1]}, ${n[2]}, ${n[3]}, 0)`)}return{color:t,transparent:i}}dispose(){}}const $="threejs-inspector";function H(u){if(typeof localStorage>"u")return{};const e=JSON.parse(localStorage.getItem($)||"{}");return e.version!==te||e.settings&&e.settings.storage==="url"&&e.settings.url!==location.href?(localStorage.removeItem($),{}):e[u]||{}}function A(u,e){if(typeof localStorage>"u")return;const t=JSON.parse(localStorage.getItem($)||"{}");e===null?delete t[u]:t[u]=e,t.settings=t.settings||{},t.settings.url=t.settings.url||location.href,t.settings.storage=t.settings.storage||"url",t.version=te,localStorage.setItem($,JSON.stringify(t))}class dt extends ie{constructor(e,t={}){super(),this.inspector=e,this.nonce=t.nonce??e?.nonce??null,this.tabs={},this.activeTabId=null,this.isResizing=!1,this.lastHeightBottom=350,this.lastWidthRight=450,this.position="bottom",this.detachedWindows=[],this.maxZIndex=1002,this.nextTabOriginalIndex=0,this.horizontalAlign="right",this.verticalAlign="top",this.setupShell(),this.setupResizing(),ct.init(this.domElement,this.nonce),this.updateWidgetPosition(),this.setupWindowResizeListener(),this.setupOrientationListener(),this.checkHeaderScroll(),this.panel.addEventListener("transitionend",i=>{i.target===this.panel&&(i.propertyName==="width"||i.propertyName==="height"||i.propertyName==="transform")&&this.checkHeaderScroll()})}getSize(){return this.panel.classList.contains("visible")===!1||this.panel.classList.contains("no-tabs")?{width:0,height:0}:this.position==="right"?{width:this.panel.offsetWidth,height:0}:{width:0,height:this.panel.offsetHeight}}get isMobile(){return this.detectMobile()}get isSmallScreen(){return window.innerWidth<=768}detectMobile(){const e=navigator.userAgent||navigator.vendor||window.opera,t=/android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(e),i="ontouchstart"in window||navigator.maxTouchPoints>0;return t||i&&this.isSmallScreen}setupOrientationListener(){const e=()=>{if(!this.isMobile)return;const i=window.innerWidth>window.innerHeight?"right":"bottom";this.position!==i&&this.setPosition(i)};e(),window.addEventListener("orientationchange",e),window.addEventListener("resize",e)}setupWindowResizeListener(){const e=()=>{this.detachedWindows.forEach(i=>{this.constrainWindowToBounds(i.panel)})},t=()=>{if(this.panel.classList.contains("maximized"))return;const i=window.innerWidth,n=window.innerHeight;if(this.position==="bottom"){const s=this.panel.offsetHeight,r=n-50;s>r&&(this.panel.style.height=`${r}px`,this.lastHeightBottom=r)}else if(this.position==="right"){const s=this.panel.offsetWidth,r=i-50;s>r&&(this.panel.style.width=`${r}px`,this.lastWidthRight=r)}};window.addEventListener("resize",()=>{this.isSmallScreen?(this.floatingBtn.style.display="none",this.panel.classList.add("hide-position-toggle")):(this.floatingBtn.style.display="",this.panel.classList.remove("hide-position-toggle")),this.isMobile?this.panel.classList.add("is-mobile"):this.panel.classList.remove("is-mobile"),e(),t(),this.checkHeaderScroll(),this.notifyLayoutChange()})}constrainWindowToBounds(e){const t=window.innerWidth,i=window.innerHeight,n=e.offsetWidth,s=e.offsetHeight;let r=parseFloat(e.style.left)||e.offsetLeft||0,o=parseFloat(e.style.top)||e.offsetTop||0;const a=n/2,l=s/2;r+n>t+a&&(r=t+a-n),r<-a&&(r=-a),o+s>i+l&&(o=i+l-s),o<-l&&(o=-l),e.style.left=`${r}px`,e.style.top=`${o}px`}setupShell(){this.domElement=document.createElement("div"),this.domElement.classList.add("three-inspector"),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.toggleButton=document.createElement("button"),this.toggleButton.classList.add("profiler-toggle"),this.toggleButton.innerHTML=`
<span class="builtin-tabs-container"></span>
<span class="toggle-text">
	<span class="fps-counter">-</span>
	<span class="fps-label">FPS</span>
</span>
<span class="toggle-icon">
	<svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-device-ipad-horizontal-search"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M11.5 20h-6.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v5.5" /><path d="M9 17h2" /><path d="M18 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /><path d="M20.2 20.2l1.8 1.8" /></svg>
	<span class="console-badge-container">
		<span class="console-badge error">0</span>
		<span class="console-badge warn">0</span>
	</span>
</span>
`,this.toggleButton.onclick=()=>this.togglePanel();const e=this.toggleButton.querySelector(".console-badge.error");e.style.display="none";const t=this.toggleButton.querySelector(".console-badge.warn");t.style.display="none",this.builtinTabsContainer=this.toggleButton.querySelector(".builtin-tabs-container"),this.miniPanel=document.createElement("div"),this.miniPanel.classList.add("profiler-mini-panel"),this.miniPanel.className="profiler-mini-panel",this.panel=document.createElement("div"),this.panel.classList.add("profiler-panel");const i=document.createElement("div");i.className="profiler-header",i.addEventListener("wheel",o=>{o.deltaY!==0&&(o.preventDefault(),i.scrollLeft+=o.deltaY*.25)},{passive:!1}),this.tabsContainer=document.createElement("div"),this.tabsContainer.className="profiler-tabs";const n=document.createElement("div");n.className="profiler-controls",this.floatingBtn=document.createElement("button"),this.floatingBtn.classList.add("floating-btn"),this.floatingBtn.title="Switch to Right Side",this.floatingBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="15" y1="3" x2="15" y2="21"></line></svg>',this.floatingBtn.onclick=()=>this.togglePosition(),this.isSmallScreen&&(this.floatingBtn.style.display="none",this.panel.classList.add("hide-position-toggle")),this.isMobile&&this.panel.classList.add("is-mobile"),this.maximizeBtn=document.createElement("button"),this.maximizeBtn.classList.add("maximize-btn"),this.maximizeBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>',this.maximizeBtn.onclick=()=>this.toggleMaximize();const s=document.createElement("button");s.classList.add("hide-panel-btn"),s.textContent="-",s.onclick=()=>this.togglePanel(),n.append(this.floatingBtn,this.maximizeBtn,s),i.append(this.tabsContainer,n),this.contentWrapper=document.createElement("div"),this.contentWrapper.className="profiler-content-wrapper";const r=document.createElement("div");r.className="panel-resizer",this.panel.append(r,i,this.contentWrapper),this.domElement.append(this.toggleButton,this.miniPanel,this.panel),this.panel.classList.add(`position-${this.position}`),this.position==="right"&&(this.toggleButton.classList.add("position-right"),this.miniPanel.classList.add("position-right")),this.toggleGraph=new X(80),this.toggleGraph.addLine("fps","#4c4c6bff"),this.toggleGraph.domElement.className="profiler-toggle-graph",this.toggleButton.appendChild(this.toggleGraph.domElement)}setupResizing(){const e=this.panel.querySelector(".panel-resizer"),t=i=>{this.isResizing=!0,this.panel.classList.add("resizing"),e.setPointerCapture(i.pointerId);const n=i.clientX,s=i.clientY,r=this.panel.offsetHeight,o=this.panel.offsetWidth,a=c=>{if(!this.isResizing)return;c.preventDefault();const d=c.clientX,h=c.clientY;if(this.position==="bottom"){const p=r-(h-s);p>100&&p<window.innerHeight-50&&(this.panel.style.height=`${p}px`)}else if(this.position==="right"){const p=o-(d-n);p>200&&p<window.innerWidth-50&&(this.panel.style.width=`${p}px`)}this.dispatchEvent({type:"resize"}),this.checkHeaderScroll()},l=()=>{this.isResizing=!1,this.panel.classList.remove("resizing"),e.removeEventListener("pointermove",a),e.removeEventListener("pointerup",l),e.removeEventListener("pointercancel",l),this.panel.classList.contains("maximized")||(this.position==="bottom"?this.lastHeightBottom=this.panel.offsetHeight:this.position==="right"&&(this.lastWidthRight=this.panel.offsetWidth),this.saveLayout())};e.addEventListener("pointermove",a),e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l)};e.addEventListener("pointerdown",t)}toggleMaximize(){this.panel.classList.contains("maximized")?(this.panel.classList.remove("maximized"),this.domElement.classList.remove("maximized"),this.position==="bottom"?(this.panel.style.height=`${this.lastHeightBottom}px`,this.panel.style.width="100%"):this.position==="right"&&(this.panel.style.height="100%",this.panel.style.width=`${this.lastWidthRight}px`),this.maximizeBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>'):(this.position==="bottom"?this.lastHeightBottom=this.panel.offsetHeight:this.position==="right"&&(this.lastWidthRight=this.panel.offsetWidth),this.panel.classList.add("maximized"),this.domElement.classList.add("maximized"),this.position==="bottom"?(this.panel.style.height="100%",this.panel.style.width="100%"):this.position==="right"&&(this.panel.style.height="100%",this.panel.style.width="100%"),this.maximizeBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>'),this.updateWidgetPosition(),this.dispatchEvent({type:"resize"})}hide(){this.miniPanel.classList.remove("visible"),this.miniPanel.querySelectorAll(".mini-panel-content").forEach(e=>{e.style.display="none"}),this.builtinTabsContainer.querySelectorAll(".builtin-tab-btn").forEach(e=>{e.classList.remove("active")})}show(e){if(this.hide(),e.builtinButton.classList.add("active"),!e.miniContent.firstChild)for(;e.content.firstChild;)e.miniContent.appendChild(e.content.firstChild);e.miniContent.style.display="block",this.miniPanel.classList.add("visible")}addTab(e){this.tabs[e.id]=e,e.originalIndex=this.nextTabOriginalIndex++,e.allowDetach===!1&&e.button.classList.add("no-detach"),e.onVisibilityChange=()=>this.updatePanelSize(),this.setupTabDragAndDrop(e),e.builtin||this.tabsContainer.appendChild(e.button),this.contentWrapper.appendChild(e.content),e.isVisible||(e.button.style.display="none",e.content.style.display="none"),e.builtin&&this.addBuiltinTab(e),e.profiler=this,this.updatePanelSize(),this.activeTabId&&e.id===this.activeTabId&&this.setActiveTab(e.id)}addBuiltinTab(e){const t=document.createElement("button");t.className="builtin-tab-btn",e.icon?t.innerHTML=e.icon:t.textContent=e.button.textContent.charAt(0).toUpperCase(),t.title=e.button.textContent;const i=document.createElement("div");i.className="mini-panel-content",i.style.display="none",e.builtinButton=t,e.miniContent=i,this.miniPanel.appendChild(i),t.onclick=n=>{n.stopPropagation(),i.style.display!=="none"&&i.children.length>0?this.hide():this.show(e)},this.builtinTabsContainer.appendChild(t),e.builtinButton=t,e.miniContent=i,e.isVisible||(t.style.display="none",i.style.display="none",Array.from(this.builtinTabsContainer.querySelectorAll(".builtin-tab-btn")).some(s=>s.style.display!=="none")||(this.builtinTabsContainer.style.display="none"))}removeTab(e){if(!(!e||this.tabs[e.id]===void 0)){if(delete this.tabs[e.id],e.isDetached&&e.detachedWindow){e.detachedWindow.panel&&e.detachedWindow.panel.parentNode&&e.detachedWindow.panel.parentNode.removeChild(e.detachedWindow.panel);const t=this.detachedWindows.indexOf(e.detachedWindow);t!==-1&&this.detachedWindows.splice(t,1)}if(e.builtin?(e.builtinButton&&e.builtinButton.parentNode&&e.builtinButton.parentNode.removeChild(e.builtinButton),e.miniContent&&e.miniContent.parentNode&&e.miniContent.parentNode.removeChild(e.miniContent),Array.from(this.builtinTabsContainer.querySelectorAll(".builtin-tab-btn")).some(i=>i.style.display!=="none")||(this.builtinTabsContainer.style.display="none")):e.button&&e.button.parentNode&&e.button.parentNode.removeChild(e.button),e.content&&e.content.parentNode&&e.content.parentNode.removeChild(e.content),this.activeTabId===e.id){this.activeTabId=null;const t=Object.values(this.tabs).filter(i=>!i.isDetached&&i.isVisible);t.length>0?this.setActiveTab(t[0].id):this.updatePanelSize()}else this.updatePanelSize();e.onVisibilityChange=null,e.profiler=null}}updatePanelSize(){if(!Object.values(this.tabs).some(t=>!t.isDetached&&t.isVisible))this.panel.classList.add("no-tabs"),this.panel.classList.contains("maximized")&&(this.panel.classList.remove("maximized"),this.domElement.classList.remove("maximized"),this.maximizeBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>'),this.position==="bottom"?this.panel.style.height="32px":this.position==="right"&&(this.panel.style.width="45px");else if(this.panel.classList.remove("no-tabs"),Object.keys(this.tabs).length>0)if(this.position==="bottom"){const t=parseInt(this.panel.style.height);(t===32||t===38)&&(this.panel.style.height=`${this.lastHeightBottom}px`)}else this.position==="right"&&parseInt(this.panel.style.width)===45&&(this.panel.style.width=`${this.lastWidthRight}px`);this.dispatchEvent({type:"resize"}),this.checkHeaderScroll()}checkHeaderScroll(){const e=this.panel.querySelector(".profiler-header");e&&(e.scrollWidth>e.clientWidth+1?this.panel.classList.add("has-horizontal-scroll"):this.panel.classList.remove("has-horizontal-scroll"))}setupTabDragAndDrop(e){if(e.button.addEventListener("click",()=>{t||this.setActiveTab(e.id)}),e.allowDetach===!1){e.button.style.cursor="default";return}let t=!1,i,n,s=!1,r=null;const o=10,a=d=>{i=d.clientX,n=d.clientY,t=!1,s=!1,e.button.setPointerCapture(d.pointerId)},l=d=>{const h=d.clientX,p=d.clientY,m=Math.abs(h-i),g=Math.abs(p-n);!t&&(m>o||g>o)&&(t=!0,e.button.style.cursor="grabbing",e.button.style.opacity="0.5",e.button.style.transform="scale(1.05)",r=this.createPreviewWindow(e,h,p),r.style.opacity="0.8"),t&&r&&(s=!0,d.preventDefault(),r.style.left=`${h-200}px`,r.style.top=`${p-20}px`)},c=()=>{if(t&&s&&r){const d=parseInt(r.style.left)+200,h=parseInt(r.style.top)+20;r.parentNode&&r.parentNode.removeChild(r),this.detachTab(e,d,h)}else s||this.setActiveTab(e.id),r&&r.parentNode&&r.parentNode.removeChild(r);e.button.style.opacity="",e.button.style.transform="",e.button.style.cursor="",t=!1,s=!1,r=null,e.button.removeEventListener("pointermove",l),e.button.removeEventListener("pointerup",c),e.button.removeEventListener("pointercancel",c)};e.button.addEventListener("pointerdown",d=>{this.isMobile&&d.pointerType!=="mouse"||(a(d),e.button.addEventListener("pointermove",l),e.button.addEventListener("pointerup",c),e.button.addEventListener("pointercancel",c))}),e.button.style.cursor="grab"}createPreviewWindow(e,t,i){const n=document.createElement("div");n.className="detached-tab-panel",n.style.left=`${t-200}px`,n.style.top=`${i-20}px`,n.style.pointerEvents="none",this.maxZIndex++,n.style.setProperty("z-index",this.maxZIndex,"important");const s=document.createElement("div");s.className="detached-tab-header";const r=document.createElement("span");r.textContent=e.button.textContent.replace("⇱","").trim(),s.appendChild(r);const o=document.createElement("div");o.className="detached-header-controls";const a=document.createElement("button");a.className="detached-reattach-btn",a.innerHTML="↩",o.appendChild(a),s.appendChild(o);const l=document.createElement("div");l.className="detached-tab-content";const c=document.createElement("div");return c.className="detached-tab-resizer",n.appendChild(c),n.appendChild(s),n.appendChild(l),this.domElement.appendChild(n),n}detachTab(e,t,i){if(e.isDetached||e.allowDetach===!1)return;const s=Array.from(this.tabsContainer.children).map(l=>Object.keys(this.tabs).find(c=>this.tabs[c].button===l)).filter(l=>l!==void 0),r=s.indexOf(e.id);let o=null;if(this.activeTabId===e.id){e.setActive(!1);const l=s.filter(c=>c!==e.id&&!this.tabs[c].isDetached&&this.tabs[c].isVisible);if(l.length>0){for(let c=r-1;c>=0;c--)if(l.includes(s[c])){o=s[c];break}if(!o){for(let c=r+1;c<s.length;c++)if(l.includes(s[c])){o=s[c];break}}o||(o=l[0])}}e.button.parentNode&&e.button.parentNode.removeChild(e.button),e.content.parentNode&&e.content.parentNode.removeChild(e.content);const a=this.createDetachedWindow(e,t,i);this.detachedWindows.push(a),e.isDetached=!0,e.detachedWindow=a,o?this.setActiveTab(o):this.activeTabId===e.id&&(this.activeTabId=null),this.updatePanelSize(),this.saveLayout()}createDetachedWindow(e,t,i){const n=window.innerWidth,s=window.innerHeight,r=400,o=300;let a=t-200,l=i-20;a+r>n&&(a=n-r),a<0&&(a=0),l+o>s&&(l=s-o),l<0&&(l=0);const c=document.createElement("div");c.className="detached-tab-panel",c.style.left=`${a}px`,c.style.top=`${l}px`,e.isVisible||(c.style.display="none");const d=document.createElement("div");d.className="detached-tab-header";const h=document.createElement("span");h.textContent=e.button.textContent.replace("⇱","").trim(),d.appendChild(h);const p=document.createElement("div");p.className="detached-header-controls";const m=document.createElement("button");m.className="detached-reattach-btn",m.innerHTML="↩",m.title="Reattach to main panel",m.onclick=()=>this.reattachTab(e),p.appendChild(m),d.appendChild(p);const g=document.createElement("div");g.className="detached-tab-content",g.appendChild(e.content),e.content.style.display="block",e.content.classList.add("active");const y=document.createElement("div");y.className="detached-tab-resizer-top";const x=document.createElement("div");x.className="detached-tab-resizer-right";const w=document.createElement("div");w.className="detached-tab-resizer-bottom";const E=document.createElement("div");E.className="detached-tab-resizer-left";const S=document.createElement("div");return S.className="detached-tab-resizer",c.appendChild(y),c.appendChild(x),c.appendChild(w),c.appendChild(E),c.appendChild(S),c.appendChild(d),c.appendChild(g),this.domElement.appendChild(c),this.setupDetachedWindowDrag(c,d,e),this.setupDetachedWindowResize(c,y,x,w,E,S),c.style.setProperty("z-index",this.maxZIndex,"important"),{panel:c,tab:e}}bringWindowToFront(e){this.maxZIndex++,e.style.setProperty("z-index",this.maxZIndex,"important")}setupDetachedWindowDrag(e,t,i){let n=!1,s,r,o,a;e.addEventListener("pointerdown",()=>{this.bringWindowToFront(e)});const l=h=>{if(h.target.classList.contains("detached-reattach-btn"))return;this.bringWindowToFront(e),n=!0,t.style.cursor="grabbing",t.setPointerCapture(h.pointerId),s=h.clientX,r=h.clientY;const p=e.getBoundingClientRect();o=p.left,a=p.top},c=h=>{if(!n)return;h.preventDefault();const p=h.clientX,m=h.clientY,g=p-s,y=m-r;let x=o+g,w=a+y;const E=window.innerWidth,S=window.innerHeight,L=e.offsetWidth,C=e.offsetHeight,F=L/2,N=C/2;x+L>E+F&&(x=E+F-L),x<-F&&(x=-F),w+C>S+N&&(w=S+N-C),w<-N&&(w=-N),e.style.left=`${x}px`,e.style.top=`${w}px`;const I=this.panel.getBoundingClientRect();p>=I.left&&p<=I.right&&m>=I.top&&m<=I.bottom?(e.style.opacity="0.5",this.panel.style.outline="2px solid var(--accent-color)"):(e.style.opacity="",this.panel.style.outline="")},d=h=>{if(!n)return;n=!1,t.style.cursor="",e.style.opacity="",this.panel.style.outline="";const p=h.clientX,m=h.clientY;if(p!==void 0&&m!==void 0){const g=this.panel.getBoundingClientRect();p>=g.left&&p<=g.right&&m>=g.top&&m<=g.bottom&&i?this.reattachTab(i):this.saveLayout()}t.removeEventListener("pointermove",c),t.removeEventListener("pointerup",d),t.removeEventListener("pointercancel",d)};t.addEventListener("pointerdown",h=>{l(h),t.addEventListener("pointermove",c),t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d)}),t.style.cursor="grab"}setupDetachedWindowResize(e,t,i,n,s,r){const l=(c,d)=>{let h=!1,p,m,g,y,x,w;const E=C=>{C.preventDefault(),C.stopPropagation(),h=!0,this.bringWindowToFront(e),c.setPointerCapture(C.pointerId),p=C.clientX,m=C.clientY,g=e.offsetWidth,y=e.offsetHeight,x=e.offsetLeft,w=e.offsetTop},S=C=>{if(!h)return;C.preventDefault();const F=C.clientX,N=C.clientY,I=F-p,D=N-m,ke=window.innerWidth,Ee=window.innerHeight;if(d==="right"||d==="corner"){const T=g+I,z=ke-x;T>=250&&T<=z&&(e.style.width=`${T}px`)}if(d==="bottom"||d==="corner"){const T=y+D,z=Ee-w;T>=150&&T<=z&&(e.style.height=`${T}px`)}if(d==="left"){const T=g-I,z=x+g-250;if(T>=250){const R=x+I;R>=0&&R<=z&&(e.style.width=`${T}px`,e.style.left=`${R}px`)}}if(d==="top"){const T=y-D,z=w+y-150;if(T>=150){const R=w+D;R>=0&&R<=z&&(e.style.height=`${T}px`,e.style.top=`${R}px`)}}this.dispatchEvent({type:"resize"})},L=()=>{h=!1,c.removeEventListener("pointermove",S),c.removeEventListener("pointerup",L),c.removeEventListener("pointercancel",L),this.saveLayout()};c.addEventListener("pointerdown",C=>{E(C),c.addEventListener("pointermove",S),c.addEventListener("pointerup",L),c.addEventListener("pointercancel",L)})};l(t,"top"),l(i,"right"),l(n,"bottom"),l(s,"left"),l(r,"corner")}reattachTab(e){if(!e.isDetached)return;if(e.detachedWindow){const r=this.detachedWindows.indexOf(e.detachedWindow);r>-1&&this.detachedWindows.splice(r,1),e.detachedWindow.panel.parentNode&&e.detachedWindow.panel.parentNode.removeChild(e.detachedWindow.panel),e.detachedWindow=null}e.isDetached=!1;const i=Object.values(this.tabs).filter(r=>r.originalIndex!==void 0&&r.isVisible).sort((r,o)=>r.originalIndex-o.originalIndex),n=Array.from(this.tabsContainer.children);let s=0;for(const r of i){if(r.id===e.id)break;!r.isDetached&&!r.builtin&&s++}s>=n.length||n.length===0?this.tabsContainer.appendChild(e.button):this.tabsContainer.insertBefore(e.button,n[s]),this.contentWrapper.appendChild(e.content),this.setActiveTab(e.id),this.updatePanelSize(),this.saveLayout()}setActiveTab(e){if(this.activeTabId&&this.tabs[this.activeTabId]&&!this.tabs[this.activeTabId].isDetached&&this.tabs[this.activeTabId].setActive(!1),this.activeTabId=e,this.tabs[e]){const t=this.tabs[e];t.isVisible||t.show(),t.setActive(!0)}this.saveLayout(),this.checkHeaderScroll()}togglePanel(){this.panel.classList.toggle("visible"),this.toggleButton.classList.toggle("panel-open"),this.miniPanel.classList.toggle("panel-open"),this.panel.classList.contains("visible")&&this.activeTabId&&this.tabs[this.activeTabId]&&this.tabs[this.activeTabId].setActive(!0),this.updateWidgetPosition(),this.dispatchEvent({type:"resize"}),this.saveLayout()}togglePosition(){const e=this.position==="bottom"?"right":"bottom";this.setPosition(e)}setPosition(e){if(this.position===e)return;this.panel.style.transition="none";const t=this.panel.classList.contains("maximized");e==="right"?(this.position="right",this.floatingBtn.classList.add("active"),this.floatingBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><path d="M3 15h18"></path></svg>',this.floatingBtn.title="Switch to Bottom",this.panel.classList.remove("position-bottom"),this.panel.classList.add("position-right"),this.panel.style.bottom="",this.panel.style.top="0",this.panel.style.right="0",this.panel.style.left="",t?(this.panel.style.width="100%",this.panel.style.height="100%"):(this.panel.style.width=`${this.lastWidthRight}px`,this.panel.style.height="100%")):(this.position="bottom",this.floatingBtn.classList.remove("active"),this.floatingBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="15" y1="3" x2="15" y2="21"></line></svg>',this.floatingBtn.title="Switch to Right Side",this.panel.classList.remove("position-right"),this.panel.classList.add("position-bottom"),this.panel.style.top="",this.panel.style.right="",this.panel.style.bottom="0",this.panel.style.left="0",t?(this.panel.style.width="100%",this.panel.style.height="100%"):(this.panel.style.width="100%",this.panel.style.height=`${this.lastHeightBottom}px`)),this.updateWidgetPosition(),setTimeout(()=>{this.panel.style.transition=""},50),this.updatePanelSize(),this.saveLayout()}saveLayout(){if(this.isLoadingLayout)return;const e={position:this.position,lastHeightBottom:this.lastHeightBottom,lastWidthRight:this.lastWidthRight,activeTabId:this.activeTabId,detachedTabs:[],isVisible:this.panel.classList.contains("visible")};this.detachedWindows.forEach(t=>{const i=t.tab,n=t.panel,s=parseFloat(n.style.left)||n.offsetLeft||0,r=parseFloat(n.style.top)||n.offsetTop||0,o=n.offsetWidth,a=n.offsetHeight;e.detachedTabs.push({tabId:i.id,originalIndex:i.originalIndex!==void 0?i.originalIndex:0,left:s,top:r,width:o,height:a})});try{A("layout",e)}catch(t){console.warn("Failed to save profiler layout:",t)}}loadLayout(){this.isLoadingLayout=!0;try{const e=H("layout");if(Object.keys(e).length===0)return;if(e.detachedTabs&&e.detachedTabs.length>0){const n=window.innerWidth,s=window.innerHeight;e.detachedTabs=e.detachedTabs.map(r=>{let{left:o,top:a,width:l,height:c}=r;l>n&&(l=n-100),c>s&&(c=s-100);const d=l/2,h=c/2;return o+l>n+d&&(o=n+d-l),o<-d&&(o=-d),a+c>s+h&&(a=s+h-c),a<-h&&(a=-h),{...r,left:o,top:a,width:l,height:c}})}e.position&&(this.position=e.position),e.lastHeightBottom&&(this.lastHeightBottom=e.lastHeightBottom),e.lastWidthRight&&(this.lastWidthRight=e.lastWidthRight);const t=window.innerWidth,i=window.innerHeight;this.lastHeightBottom>i-50&&(this.lastHeightBottom=i-50),this.lastWidthRight>t-50&&(this.lastWidthRight=t-50),this.position==="right"?(this.floatingBtn.classList.add("active"),this.floatingBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><path d="M3 15h18"></path></svg>',this.floatingBtn.title="Switch to Bottom",this.panel.classList.remove("position-bottom"),this.panel.classList.add("position-right"),this.toggleButton.classList.add("position-right"),this.miniPanel.classList.add("position-right"),this.panel.style.bottom="",this.panel.style.top="0",this.panel.style.right="0",this.panel.style.left="",this.panel.style.width=`${this.lastWidthRight}px`,this.panel.style.height="100%"):this.panel.style.height=`${this.lastHeightBottom}px`,e.isVisible&&(this.panel.classList.add("visible"),this.toggleButton.classList.add("panel-open")),e.activeTabId&&this.setActiveTab(e.activeTabId),e.detachedTabs&&e.detachedTabs.length>0&&(this.pendingDetachedTabs=e.detachedTabs,this.restoreDetachedTabs()),this.updatePanelSize(),this.updateWidgetPosition(),this.panel.classList.contains("visible")&&this.miniPanel.classList.add("panel-open")}catch(e){console.warn("Failed to load profiler layout:",e)}finally{this.isLoadingLayout=!1}}restoreDetachedTabs(){if(!this.pendingDetachedTabs||this.pendingDetachedTabs.length===0)return;if(this.pendingDetachedTabs.forEach(t=>{const i=this.tabs[t.tabId];if(!i||i.isDetached)return;t.originalIndex!==void 0&&(i.originalIndex=t.originalIndex),i.button.parentNode&&i.button.parentNode.removeChild(i.button),i.content.parentNode&&i.content.parentNode.removeChild(i.content);const n=this.createDetachedWindow(i,0,0);n.panel.style.left=`${t.left}px`,n.panel.style.top=`${t.top}px`,n.panel.style.width=`${t.width}px`,n.panel.style.height=`${t.height}px`,this.constrainWindowToBounds(n.panel),this.detachedWindows.push(n),i.isDetached=!0,i.detachedWindow=n}),this.pendingDetachedTabs=null,this.detachedWindows.forEach(t=>{const i=parseInt(getComputedStyle(t.panel).zIndex)||0;i>this.maxZIndex&&(this.maxZIndex=i)}),!this.activeTabId||!this.tabs[this.activeTabId]||this.tabs[this.activeTabId].isDetached||!this.tabs[this.activeTabId].isVisible){const i=Object.keys(this.tabs).filter(n=>!this.tabs[n].isDetached&&this.tabs[n].isVisible);if(i.length>0){const s=Array.from(this.tabsContainer.children).map(r=>Object.keys(this.tabs).find(o=>this.tabs[o].button===r)).filter(r=>r!==void 0&&!this.tabs[r].isDetached&&this.tabs[r].isVisible);this.setActiveTab(s[0]||i[0])}else this.activeTabId=null}this.updatePanelSize()}setHorizontalAlign(e){return this.horizontalAlign=e,this.updateWidgetPosition(),this}setVerticalAlign(e){return this.verticalAlign=e,this.updateWidgetPosition(),this}updateWidgetPosition(){const e=this.panel.classList.contains("visible"),t=this.panel.classList.contains("maximized"),i=this.position==="right";let n=this.horizontalAlign,s=this.verticalAlign;e&&(i?this.horizontalAlign==="right"&&(n="left"):t?s=this.verticalAlign==="top"?"bottom":"top":this.verticalAlign==="bottom"&&(s="top")),n==="left"?(this.toggleButton.classList.add("toggle-left"),this.miniPanel.classList.add("toggle-left")):(this.toggleButton.classList.remove("toggle-left"),this.miniPanel.classList.remove("toggle-left")),s==="bottom"?(this.toggleButton.classList.add("toggle-bottom"),this.miniPanel.classList.add("toggle-bottom")):(this.toggleButton.classList.remove("toggle-bottom"),this.miniPanel.classList.remove("toggle-bottom")),this.notifyLayoutChange()}isVertical(){return this.position==="left"||this.position==="right"||this.panel&&(this.panel.classList.contains("position-left")||this.panel.classList.contains("position-right"))}notifyLayoutChange(){const e=this.isVertical();this.dispatchEvent({type:"orientationchange",position:this.position,isVertical:e}),this.dispatchEvent({type:"layoutchange",position:this.position,isVertical:e})}dispose(){for(const e of Object.values(this.tabs))e.dispose();this.domElement.remove();for(const e of this.detachedWindows)e.panel.remove();this.toggleGraph.dispose()}}class P extends ie{constructor(e,t={}){super(),this.id=e.toLowerCase().replace(/\s+/g,"-"),this.button=document.createElement("button"),this.button.className="tab-btn",this.button.textContent=e,this.content=document.createElement("div"),this.content.className="profiler-content",this.content.classList.add(`${this.id}-content`),this._isActive=!1,this.isVisible=!0,this.isDetached=!1,this.detachedWindow=null,this.allowDetach=t.allowDetach!==void 0?t.allowDetach:!0,this.builtin=t.builtin!==void 0?t.builtin:!1,this.icon=t.icon||null,this.builtinButton=null,this.miniContent=null,this.profiler=null,this.onVisibilityChange=null}get inspector(){return this.profiler.inspector}get isActive(){return this.isDetached&&this.isVisible?!0:this.profiler&&this.profiler.panel.classList.contains("visible")?this._isActive:!1}set isActive(e){this._isActive=e}init(){}update(){}setActive(e){this.button.classList.toggle("active",e),this.content.classList.toggle("active",e),this.isActive=e}show(){this.content.style.display="",this.button.style.display="",this.isVisible=!0,this.isDetached&&this.detachedWindow&&(this.detachedWindow.panel.style.display=""),this.onVisibilityChange&&this.onVisibilityChange(),this.showBuiltin()}hide(){this.content.style.display="none",this.button.style.display="none",this.isVisible=!1,this.isDetached&&this.detachedWindow&&(this.detachedWindow.panel.style.display="none"),this.onVisibilityChange&&this.onVisibilityChange(),this.hideBuiltin()}showBuiltin(){if(this.builtin&&(this.profiler&&this.profiler.builtinTabsContainer&&(this.profiler.builtinTabsContainer.style.display=""),this.builtinButton&&(this.builtinButton.style.display=""),this.miniContent&&this.profiler)){if(this.profiler.miniPanel.querySelectorAll(".mini-panel-content").forEach(e=>{e.style.display="none"}),this.profiler.builtinTabsContainer.querySelectorAll(".builtin-tab-btn").forEach(e=>{e.classList.remove("active")}),this.builtinButton&&this.builtinButton.classList.add("active"),!this.miniContent.firstChild)for(;this.content.firstChild;)this.miniContent.appendChild(this.content.firstChild);this.miniContent.style.display="block",this.profiler.miniPanel.classList.add("visible")}}hideBuiltin(){if(this.builtin){if(this.builtinButton&&(this.builtinButton.style.display="none"),this.miniContent&&(this.miniContent.style.display="none",this.miniContent.firstChild))for(;this.miniContent.firstChild;)this.content.appendChild(this.miniContent.firstChild);this.builtinButton&&this.builtinButton.classList.remove("active"),this.profiler&&(Array.from(this.profiler.miniPanel.querySelectorAll(".mini-panel-content")).some(i=>i.style.display!=="none")||this.profiler.miniPanel.classList.remove("visible"),Array.from(this.profiler.builtinTabsContainer.querySelectorAll(".builtin-tab-btn")).some(i=>i.style.display!=="none")||(this.profiler.builtinTabsContainer.style.display="none"))}}dispose(){}}class Y{constructor(...e){this.headers=e,this.children=[],this.domElement=document.createElement("div"),this.domElement.className="list-container",this.domElement.style.padding="5px 10px 10px 10px",this.id=`list-${Math.random().toString(36).slice(2,11)}`,this.domElement.dataset.listId=this.id;const t=document.createElement("div");t.className="list-header",this.headers.forEach(i=>{const n=document.createElement("div");n.className="list-header-cell",n.textContent=i,t.appendChild(n)}),this.domElement.appendChild(t)}setGridStyle(e){this.domElement.style.setProperty("--list-grid-template",e)}setViewMode(e){e==="grid"?this.domElement.classList.add("grid-mode"):this.domElement.classList.remove("grid-mode")}add(e){e.parent!==null&&e.parent.remove(e),e.domElement.classList.add("header-wrapper","section-start"),e.parent=this,this.children.push(e),this.domElement.appendChild(e.domElement)}remove(e){const t=this.children.indexOf(e);return t!==-1&&(this.children.splice(t,1),this.domElement.removeChild(e.domElement),e.parent=null),this}}class v{constructor(...e){this.children=[],this.isOpen=!0,this.isCollapsible=!1,this.childrenContainer=null,this.parent=null,this.domElement=document.createElement("div"),this.domElement.className="list-item-wrapper",this.itemRow=document.createElement("div"),this.itemRow.className="list-item-row",this.userData={},this.data=[],e.forEach((t,i)=>{const n=document.createElement("div");n.className="list-item-cell",this.itemRow.appendChild(n),this.setValue(i,t)}),this.domElement.appendChild(this.itemRow),this.onItemClick=this.onItemClick.bind(this)}onItemClick(e){e.target.closest("button, a, input, label")||this.toggle()}add(e,t=this.children.length){return e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.splice(t,0,e),this.itemRow.classList.add("collapsible"),this.childrenContainer||(this.childrenContainer=document.createElement("div"),this.childrenContainer.className="list-children-container",this.childrenContainer.classList.toggle("closed",!this.isOpen),this.domElement.appendChild(this.childrenContainer),this.itemRow.addEventListener("click",this.onItemClick)),this.childrenContainer.insertBefore(e.domElement,this.childrenContainer.children[t]||null),this.updateToggler(),this}remove(e){const t=this.children.indexOf(e);return t!==-1&&(this.children.splice(t,1),this.childrenContainer.removeChild(e.domElement),e.parent=null,this.children.length===0&&(this.itemRow.classList.remove("collapsible"),this.itemRow.removeEventListener("click",this.onItemClick),this.childrenContainer.remove(),this.childrenContainer=null),this.updateToggler()),this}updateToggler(){const e=this.itemRow.querySelector(".list-item-cell:first-child");let t=this.itemRow.querySelector(".item-toggler");this.children.length>0||this.isCollapsible?(t||(t=document.createElement("span"),t.className="item-toggler",e.prepend(t)),this.isOpen&&this.itemRow.classList.add("open")):t&&t.remove()}setCollapsible(e){return this.isCollapsible=e,e?(this.itemRow.classList.add("collapsible"),this.childrenContainer||(this.childrenContainer=document.createElement("div"),this.childrenContainer.className="list-children-container",this.childrenContainer.classList.toggle("closed",!this.isOpen),this.domElement.appendChild(this.childrenContainer),this.itemRow.addEventListener("click",this.onItemClick))):this.itemRow.classList.remove("collapsible"),this.updateToggler(),this}toggle(){return this.isOpen=!this.isOpen,this.itemRow.classList.toggle("open",this.isOpen),this.childrenContainer&&this.childrenContainer.classList.toggle("closed",!this.isOpen),this}close(){return this.isOpen&&this.toggle(),this}show(){return this.domElement.style.display="",this}hide(){return this.domElement.style.display="none",this}setValue(e,t){this.data[e]=t;const i=this.itemRow.children[e];if(i){const n=i.querySelector(".item-toggler");i.innerHTML="",n&&i.appendChild(n),t instanceof HTMLElement?i.appendChild(t):i.append(String(t))}return this}getValue(e){return this.data[e]}}function f(){const u=document.createElement("span");return u.className="value",u}function b(u,e){u&&u.textContent!==e&&(u.textContent=e)}function ht(u){const e=u.lastIndexOf("/");if(e===-1)return{path:"",name:u.trim()};const t=u.substring(0,e).trim(),i=u.substring(e+1).trim();return{path:t,name:i}}function pt(u){return u.replace(/([a-z0-9])([A-Z])/g,"$1 $2").trim()}function B(u,e=2){if(u===0)return"0 Bytes";const t=1024,i=e<0?0:e,n=["Bytes","KB","MB","GB","TB","PB","EB","ZB","YB"],s=Math.floor(Math.log(u)/Math.log(t));return parseFloat((u/Math.pow(t,s)).toFixed(i))+" "+n[s]}function ve(u,e){let t=u.querySelector(".info-icon");if(!t)t=document.createElement("span"),t.className="info-icon",t.textContent="i",u.appendChild(t);else{const o=t.cloneNode(!0);t.replaceWith(o),t=o}const i=()=>{const o=t.closest(".three-inspector")||document.body;let a=o.querySelector(".three-inspector-info-tooltip");a||(a=document.createElement("div"),a.className="info-tooltip three-inspector-info-tooltip",o.appendChild(a));const l=e.trim().replace(/### (.*?)(?:\r?\n|$)/g,"<h3>$1</h3>").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>");a.innerHTML=l;const c=t.getBoundingClientRect(),d=a.getBoundingClientRect().width,h=8,p=d/2,m=Math.max(h+p,Math.min(window.innerWidth-h-p,c.left+c.width/2));a.style.left=m+"px",a.style.top=c.top-8+"px",a.style.opacity="1",a.style.visibility="visible"},n=()=>{const a=(t.closest(".three-inspector")||document.body).querySelector(".three-inspector-info-tooltip");a&&(a.style.opacity="0",a.style.visibility="hidden")};let s=!1;const r=o=>{t.contains(o.target)||(s=!1,t.classList.remove("active"),n(),document.removeEventListener("pointerdown",r))};return t.addEventListener("pointerenter",()=>{i()}),t.addEventListener("pointerleave",()=>{s||n()}),t.addEventListener("click",o=>{o.stopPropagation(),s=!s,s?(t.classList.add("active"),i(),document.addEventListener("pointerdown",r)):(t.classList.remove("active"),n(),document.removeEventListener("pointerdown",r))}),t}class ut extends P{constructor(e={}){super("Performance",e);const t=new Y("Name","CPU","GPU","Total");t.setGridStyle("minmax(200px, 2fr) 80px 80px 80px"),t.domElement.style.minWidth="600px";const i=document.createElement("div");i.className="list-scroll-wrapper",i.appendChild(t.domElement),this.content.appendChild(i);const n=document.createElement("div");n.className="graph-container";const s=new X;s.addLine("fps","var( --color-fps )"),s.addLine("cpu","var( --color-yellow )"),s.addLine("gpu","var( --color-green )"),n.append(s.domElement),this.graphFpsCounter=f();const r=new v("Graph Stats",f(),f(),this.graphFpsCounter);t.add(r);const o=new v(n);o.itemRow.childNodes[0].style.gridColumn="1 / -1",r.add(o);const a=new v("Frame Stats",f(),f(),f());t.add(a);const l=new v("Miscellaneous & Idle",f(),f(),f());l.domElement.firstChild.style.backgroundColor="#00ff0b1a",l.domElement.firstChild.classList.add("no-hover"),a.add(l),this.notInUse=new Map,this.frameStats=a,this.graphStats=r,this.graph=s,this.miscellaneous=l,this.currentRender=null,this.currentItem=null,this.frameItems=new Map}resolveStats(e,t,i=1/0){const n=e.getStatsData(t.cid);let s=n.item;if(s===void 0)s=new v(f(),f(),f(),f()),t.name?t.isComputeStats===!0&&(t.name=`${t.name} [ Compute ]`):t.name=`Unnamed ${t.cid}`,s.userData.name=t.name,this.currentItem.add(s),n.item=s;else{s.userData.name=t.name,this.notInUse.has(t.cid)&&(s.domElement.firstElementChild.classList.remove("alert"),this.notInUse.delete(t.cid));const d=t.parent.children.indexOf(t);(s.parent===null||s.parent.children.indexOf(s)!==d)&&this.currentItem.add(s,d)}let r=s.userData.name;t.isComputeStats&&(r+=" [ Compute ]");const o=t.gpuNotAvailable===!0?0:Math.min(n.gpu,i),a=n.cpu+o;b(s.data[0],r),b(s.data[1],n.cpu.toFixed(2)),b(s.data[2],t.gpuNotAvailable===!0?"-":o.toFixed(2)),b(s.data[3],a.toFixed(2));const l=this.currentItem;this.currentItem=s;const c=t.gpuNotAvailable===!0?i:o;for(const d of t.children)this.resolveStats(e,d,c);this.currentItem=l,this.frameItems.set(t.cid,s)}updateGraph(e,t){const i=e.fps;if(this.graph.addPoint("fps",i),t){const n=Math.min((t.cpu||0)*i/1e3,1)*i,s=Math.min((t.gpu||0)*i/1e3,1)*i;this.graph.addPoint("cpu",n),this.graph.addPoint("gpu",s)}this.graph.update()}addNotInUse(e,t){t.domElement.firstElementChild.classList.add("alert"),this.notInUse.set(e,{item:t,time:performance.now()}),this.updateNotInUse(e)}updateNotInUse(e){const{item:t,time:i}=this.notInUse.get(e),n=performance.now(),r=5-Math.floor((n-i)/1e3);if(r>=0){const o="*".repeat(Math.max(0,r)),a=t.domElement.querySelector(".list-item-cell .value");b(a,t.userData.name+" (not in use) "+o)}else t.domElement.firstElementChild.classList.remove("alert"),t.parent.remove(t),this.notInUse.delete(e)}updateText(e,t){const i=new Map(this.frameItems);this.frameItems.clear();const n=e.getRenderer().backend.hasTimestamp,s=n?Math.min(t.gpu,t.deltaTime):0,r=t.cpu+s;this.currentItem=this.frameStats;for(const o of t.children)this.resolveStats(e,o,s);for(const[o,a]of i)this.frameItems.has(o)||(this.addNotInUse(o,a),i.delete(o));for(const o of this.notInUse.keys())this.updateNotInUse(o);b(this.graphFpsCounter,e.fps.toFixed()+" FPS"),b(this.frameStats.data[1],t.cpu.toFixed(2)),b(this.frameStats.data[2],n?s.toFixed(2):"-"),b(this.frameStats.data[3],r.toFixed(2)),b(this.miscellaneous.data[1],t.miscellaneous.toFixed(2)),b(this.miscellaneous.data[2],"-"),b(this.miscellaneous.data[3],t.miscellaneous.toFixed(2)),this.currentItem=null}}class mt extends P{constructor(e={}){super("Memory",e);const t=new Y("Name","Count","Size");t.setGridStyle("minmax(200px, 2fr) 60px 100px"),t.domElement.style.minWidth="300px";const i=document.createElement("div");i.className="list-scroll-wrapper",i.appendChild(t.domElement),this.content.appendChild(i);const n=document.createElement("div");n.className="graph-container";const s=new X;s.addLine("total","var( --color-yellow )"),n.append(s.domElement);const r=new v("Graph Stats","","");t.add(r);const o=new v(n);o.itemRow.childNodes[0].style.gridColumn="1 / -1",r.add(o),this.memoryStats=new v("Renderer Info","",f()),this.memoryStats.domElement.firstChild.classList.add("no-hover"),t.add(this.memoryStats),this.attributes=new v("Attributes",f(),f()),this.memoryStats.add(this.attributes),this.geometries=new v("Geometries",f(),"N/A"),this.memoryStats.add(this.geometries),this.indexAttributes=new v("Index Attributes",f(),f()),this.memoryStats.add(this.indexAttributes),this.indirectStorageAttributes=new v("Indirect Storage Attributes",f(),f()),this.memoryStats.add(this.indirectStorageAttributes),this.programs=new v("Programs",f(),f()),this.memoryStats.add(this.programs),this.readbackBuffers=new v("Readback Buffers",f(),f()),this.memoryStats.add(this.readbackBuffers),this.renderTargets=new v("Render Targets",f(),"N/A"),this.memoryStats.add(this.renderTargets),this.storageAttributes=new v("Storage Attributes",f(),f()),this.memoryStats.add(this.storageAttributes),this.textures=new v("Textures",f(),f()),this.memoryStats.add(this.textures),this.uniformBuffers=new v("Uniform Buffers",f(),f()),this.memoryStats.add(this.uniformBuffers),this.graph=s}updateGraph(e){const i=e.getRenderer().info.memory;this.graph.addPoint("total",i.total),this.graph.limit===0&&(this.graph.limit=1),this.graph.update()}updateText(e){const i=e.getRenderer().info.memory;b(this.memoryStats.data[2],B(i.total)),b(this.attributes.data[1],i.attributes.toString()),b(this.attributes.data[2],B(i.attributesSize)),b(this.geometries.data[1],i.geometries.toString()),b(this.indexAttributes.data[1],i.indexAttributes.toString()),b(this.indexAttributes.data[2],B(i.indexAttributesSize)),b(this.indirectStorageAttributes.data[1],i.indirectStorageAttributes.toString()),b(this.indirectStorageAttributes.data[2],B(i.indirectStorageAttributesSize)),b(this.programs.data[1],i.programs.toString()),b(this.programs.data[2],B(i.programsSize)),b(this.readbackBuffers.data[1],i.readbackBuffers.toString()),b(this.readbackBuffers.data[2],B(i.readbackBuffersSize)),b(this.renderTargets.data[1],i.renderTargets.toString()),b(this.storageAttributes.data[1],i.storageAttributes.toString()),b(this.storageAttributes.data[2],B(i.storageAttributesSize)),b(this.textures.data[1],i.textures.toString()),b(this.textures.data[2],B(i.texturesSize)),b(this.uniformBuffers.data[1],i.uniformBuffers.toString()),b(this.uniformBuffers.data[2],B(i.uniformBuffersSize))}}class gt extends P{constructor(e={}){super("Console",e),this.filters={info:!0,warn:!0,error:!0},this.filterText="",this.unreadErrors=0,this.unreadWarns=0,this.tabBadgeContainer=document.createElement("span"),this.tabBadgeContainer.className="tab-badge-container",this.tabErrorBadge=document.createElement("span"),this.tabErrorBadge.className="tab-badge error",this.tabErrorBadge.style.display="none",this.tabWarnBadge=document.createElement("span"),this.tabWarnBadge.className="tab-badge warn",this.tabWarnBadge.style.display="none",this.tabBadgeContainer.appendChild(this.tabErrorBadge),this.tabBadgeContainer.appendChild(this.tabWarnBadge),this.button.appendChild(this.tabBadgeContainer),this.buildHeader(),this.logContainer=document.createElement("div"),this.logContainer.classList.add("console-log"),this.content.appendChild(this.logContainer),this.lastMessage=null}buildHeader(){const e=document.createElement("div");e.className="toolbar";const t=document.createElement("input");t.type="text",t.className="console-filter-input",t.placeholder="Filter...",t.addEventListener("input",s=>{this.filterText=s.target.value.toLowerCase(),this.applyFilters()});const i=document.createElement("button");i.className="console-copy-button",i.title="Copy all",i.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>',i.addEventListener("click",()=>this.copyAll(i));const n=document.createElement("div");n.className="console-buttons-group",Object.keys(this.filters).forEach(s=>{const r=document.createElement("label");r.className="custom-checkbox",r.style.color=`var(--${s==="info"?"text-primary":"color-"+(s==="warn"?"yellow":"red")})`;const o=document.createElement("input");o.type="checkbox",o.checked=this.filters[s],o.dataset.type=s;const a=document.createElement("span");a.className="checkmark";const l=document.createElement("span");l.className="checkbox-text",l.textContent=s.charAt(0).toUpperCase()+s.slice(1),r.appendChild(o),r.appendChild(a),r.appendChild(l),n.appendChild(r)}),n.addEventListener("change",s=>{const r=s.target.dataset.type;r in this.filters&&(this.filters[r]=s.target.checked,this.applyFilters())}),n.appendChild(i),e.appendChild(t),e.appendChild(n),this.content.appendChild(e)}applyFilters(){this.logContainer.querySelectorAll(".log-message").forEach(t=>{const i=t.dataset.type,n=t.dataset.rawText.toLowerCase(),s=this.filters[i],r=n.includes(this.filterText);t.classList.toggle("hidden",!(s&&r))})}copyAll(e){const i=this.logContainer.ownerDocument.defaultView.getSelection(),n=i.toString(),s=n&&this.logContainer.contains(i.anchorNode);let r;if(s)r=n;else{const o=this.logContainer.querySelectorAll(".log-message:not(.hidden)");r=Array.from(o).map(a=>a.dataset.rawText).join(`
`)}navigator.clipboard.writeText(r),e.classList.add("copied"),setTimeout(()=>e.classList.remove("copied"),350)}_getIcon(e,t){let i;return t==="tip"?i="💭":t==="tsl"?i="✨":t==="webgpurenderer"?i="🎨":e==="warn"?i="⚠️":e==="error"?i="🔴":e==="info"&&(i="ℹ️"),i}_formatMessage(e,t){const i=document.createDocumentFragment(),n=t.match(/^([\w\.]+:\s)/);let s=t;if(n){const o=n[0],a=o.slice(0,-2).split("."),l=(a.length>1?a[a.length-1]:a[0])+":",c=document.createElement("span");c.className="log-prefix",c.textContent=l,i.appendChild(c),s=t.substring(o.length)}const r=s.split(/(".*?"|'.*?'|`.*?`)/g).map(o=>o.trim()).filter(Boolean);return r.forEach((o,a)=>{if(/^("|'|`)/.test(o)){const l=document.createElement("span");l.className="log-code",l.textContent=o.slice(1,-1),i.appendChild(l)}else a>0&&(o=" "+o),a<r.length-1&&(o+=" "),i.appendChild(document.createTextNode(o))}),i}setActive(e){super.setActive(e),e&&this.clearUnread()}clearUnread(){this.unreadErrors=0,this.unreadWarns=0,this.updateBadges()}updateBadges(){if(!this.profiler)return;const e=this.profiler.toggleButton.querySelector(".console-badge.error"),t=this.profiler.toggleButton.querySelector(".console-badge.warn");e&&(this.unreadErrors>0?(e.textContent=this.unreadErrors>99?"+99":this.unreadErrors,e.style.display=""):e.style.display="none"),t&&(this.unreadWarns>0?(t.textContent=this.unreadWarns>99?"+99":this.unreadWarns,t.style.display=""):t.style.display="none"),this.tabErrorBadge&&(this.unreadErrors>0?(this.tabErrorBadge.textContent=this.unreadErrors>99?"+99":this.unreadErrors,this.tabErrorBadge.style.display=""):this.tabErrorBadge.style.display="none"),this.tabWarnBadge&&(this.unreadWarns>0?(this.tabWarnBadge.textContent=this.unreadWarns>99?"+99":this.unreadWarns,this.tabWarnBadge.style.display=""):this.tabWarnBadge.style.display="none")}addMessage(e,t){if(this.lastMessage&&this.lastMessage.type===e&&this.lastMessage.text===t)this.lastMessage.count++,this.lastMessage.countBadge.textContent=this.lastMessage.count,this.lastMessage.countBadge.style.display="";else{const n=document.createElement("div");n.className=`log-message ${e}`,n.dataset.type=e,n.dataset.rawText=t;const s=document.createElement("span");s.className="log-count-badge",s.style.display="none",n.appendChild(s);let r=null;const o=t.match(/^([\w\.]+:\s)/);if(o){const h=o[0].slice(0,-2).split("."),p=(h.length>1?h[h.length-1]:h[0])+":";r=this._getIcon(e,p.split(":")[0].toLowerCase())}if(r){const d=document.createElement("span");d.className="log-icon",d.textContent=r,n.appendChild(d)}const a=document.createElement("span");a.className="log-body",a.appendChild(this._formatMessage(e,t)),n.appendChild(a);const l=this.filters[e],c=t.toLowerCase().includes(this.filterText);if(n.classList.toggle("hidden",!(l&&c)),this.logContainer.appendChild(n),this.logContainer.children.length>200){const d=this.logContainer.firstChild;this.logContainer.removeChild(d),this.lastMessage&&this.lastMessage.element===d&&(this.lastMessage=null)}this.lastMessage={type:e,text:t,count:1,element:n,countBadge:s}}this.logContainer.scrollTop=this.logContainer.scrollHeight,!this.isActive&&(e==="error"?(this.unreadErrors++,this.updateBadges()):e==="warn"&&(this.unreadWarns++,this.updateBadges()))}}class M extends ie{constructor(){super(),this.domElement=document.createElement("div"),this.domElement.className="param-control",this._onChangeFunction=null,this._changeTimeout=null,this._debounceTime=0,this.addEventListener("change",e=>{clearTimeout(this._changeTimeout),this._changeTimeout=setTimeout(()=>{this._onChangeFunction&&this._onChangeFunction(e.value)},this._debounceTime)})}setValue(){return this.dispatchChange(),this}getValue(){return null}dispatchChange(){this.dispatchEvent({type:"change",value:this.getValue()})}onChange(e){return this._onChangeFunction=e,this}debounce(e){return this._debounceTime=e,this}show(){return this.dispatchEvent({type:"show"}),this}hide(){return this.dispatchEvent({type:"hide"}),this}}class we extends M{constructor({value:e=0,step:t=.1,min:i=-1/0,max:n=1/0}){super(),this.input=document.createElement("input"),this.input.type="number",this.input.value=e,this.input.step=t,this.input.min=i,this.input.max=n,this.input.addEventListener("change",this._onChangeValue.bind(this)),this.domElement.appendChild(this.input),this.addDragHandler()}_onChangeValue(){const e=parseFloat(this.input.value),t=parseFloat(this.input.min),i=parseFloat(this.input.max);e>i?this.input.value=i:e<t?this.input.value=t:isNaN(e)&&(this.input.value=t),this.dispatchChange()}addDragHandler(){let t=!1,i=!1,n,s,r;this.input.style.touchAction="none",this.input.addEventListener("pointerdown",o=>{t=!0,n=o.clientX,s=o.clientY,r=parseFloat(this.input.value)}),document.addEventListener("pointermove",o=>{if(t&&(Math.abs(o.clientY-s)>2?(t=!1,i=!0,s=o.clientY,this.input.blur(),document.body.style.cursor="ns-resize"):Math.abs(o.clientX-n)>2&&(t=!1)),i){const a=s-o.clientY,l=parseFloat(this.input.step)||1,c=parseFloat(this.input.min),d=parseFloat(this.input.max);let h=l;!isNaN(d)&&isFinite(c)&&(h=(d-c)/100);const p=a*h;let m=r+p;m=Math.max(c,Math.min(m,d));const g=(String(l).split(".")[1]||[]).length;this.input.value=m.toFixed(g),this.input.dispatchEvent(new Event("input")),this.dispatchChange()}}),document.addEventListener("pointerup",()=>{t=!1,i&&(i=!1,document.body.style.cursor="default")})}setValue(e){return this.input.value=e,super.setValue(e)}getValue(){return parseFloat(this.input.value)}}class ft extends M{constructor({value:e=!1}){super();const t=document.createElement("label");t.className="custom-checkbox";const i=document.createElement("input");i.type="checkbox",i.checked=e,this.checkbox=i;const n=document.createElement("span");n.className="checkmark",t.appendChild(i),t.appendChild(n),this.domElement.appendChild(t),i.addEventListener("change",()=>{this.dispatchChange()})}setValue(e){return this.checkbox.checked=e,super.setValue(e)}getValue(){return this.checkbox.checked}}class bt extends M{constructor({value:e=0,min:t=0,max:i=1,step:n=.01}){super(),this.slider=document.createElement("input"),this.slider.type="range",this.slider.min=t,this.slider.max=i,this.slider.step=n;const s=new we({value:e,min:t,max:i,step:n});this.numberInput=s.input,this.numberInput.style.flexBasis="80px",this.numberInput.style.flexShrink="0",this.slider.value=e,this.domElement.append(this.slider,this.numberInput),this.slider.addEventListener("input",()=>{this.numberInput.value=this.slider.value,this.dispatchChange()}),s.addEventListener("change",()=>{this.slider.value=parseFloat(this.numberInput.value),this.dispatchChange()})}setValue(e){return this.slider.value=e,this.numberInput.value=e,super.setValue(e)}getValue(){return parseFloat(this.slider.value)}step(e){return this.slider.step=e,this.numberInput.step=e,this.slider.value=parseFloat(this.numberInput.value),this}}class xt extends M{constructor({options:e=[],value:t=""}){super();const i=document.createElement("select"),n=(s,r)=>{const o=document.createElement("option");return o.value=s,o.textContent=s,r==t&&(o.selected=!0),i.appendChild(o),o};Array.isArray(e)?e.forEach(s=>n(s,s)):Object.entries(e).forEach(([s,r])=>n(s,r)),this.domElement.appendChild(i),i.addEventListener("change",()=>{this.dispatchChange()}),this.options=e,this.select=i}setValue(e){if(Array.isArray(this.options))this.select.value=e;else{const t=Object.entries(this.options).find(([,i])=>i===e);t?this.select.value=t[0]:this.select.value=e}return super.setValue(e)}getValue(){const e=this.options;return Array.isArray(e)?e[this.select.selectedIndex]:e[this.select.value]}}class vt extends M{constructor({value:e="#ffffff"}){super();const t=document.createElement("input");t.type="color",t.value=this._getColorHex(e),this.colorInput=t,this._value=e,t.addEventListener("input",()=>{const i=t.value;this._value.isColor?this._value.setHex(parseInt(i.slice(1),16)):this._value=i,this.dispatchChange()}),this.domElement.appendChild(t)}setValue(e){const t=this._getColorHex(e);return this.colorInput.value=t,this._value&&this._value.isColor?this._value.setHex(parseInt(t.slice(1),16)):this._value=e,super.setValue(e)}_getColorHex(e){return e&&e.isColor&&(e=e.getHex()),typeof e=="number"?e="#"+e.toString(16).padStart(6,"0"):typeof e=="string"&&e[0]!=="#"&&(e="#"+e),e}getValue(){let e=this._value;return typeof e=="string"&&(e=parseInt(e.slice(1),16)),e}}class wt extends M{constructor({text:e="Button",value:t=()=>{}}){super();const i=document.createElement("button");i.textContent=e,i.onclick=t,this.domElement.appendChild(i)}}class yt extends M{constructor({value:e=""}){super();const t=document.createElement("input");t.type="text",t.value=e,this.input=t,t.addEventListener("input",()=>{this.dispatchChange()}),this.domElement.appendChild(t)}setValue(e){return this.input.value=e,super.setValue(e)}getValue(){return this.input.value}}class ne{constructor(e,t){this.parameters=e,this.paramList=new v(t),this.paramList.setCollapsible(!0),this.objects=[]}close(){return this.paramList.close(),this}name(e){return this.paramList.setValue(0,e),this}show(){return this.paramList.show(),this}hide(){return this.paramList.hide(),this}add(e,t,...i){const s=typeof e[t];let r=null;return typeof i[0]=="object"?r=this.addSelect(e,t,i[0]):s==="number"?i.length>=2?r=this.addSlider(e,t,...i):r=this.addNumber(e,t,...i):s==="boolean"?r=this.addBoolean(e,t):s==="string"?r=this.addString(e,t):s==="function"&&(r=this.addButton(e,t,...i)),r}_addInfo(e,t){e.info=i=>(ve(t,i),e)}_addParameter(e,t,i,n){n.data[0].title=t,i.name=s=>(n.data[0].title=s,n.data[0].childNodes.length>0&&n.data[0].firstChild.nodeType===3?n.data[0].firstChild.textContent=s:n.data[0].insertBefore(document.createTextNode(s),n.data[0].firstChild),i),this._addInfo(i,n.data[0]),i.listen=()=>{const s=()=>{const r=i.getValue(),o=e[t];r!==o&&i.setValue(o),requestAnimationFrame(s)};return requestAnimationFrame(s),i},this._registerParameter(e,t,i,n)}_registerParameter(e,t,i,n){this.objects.push({object:e,key:t,editor:i,subItem:n}),i.addEventListener("show",()=>n.show()),i.addEventListener("hide",()=>n.hide())}addString(e,t){const i=e[t],n=new yt({value:i});n.addEventListener("change",({value:a})=>{e[t]=a});const s=f();s.textContent=t;const r=new v(s,n.domElement);return this.paramList.add(r),r.domElement.firstChild.classList.add("actionable"),this._addParameter(e,t,n,r),n}addFolder(e){const t=new ne(this.parameters,e);return this.paramList.add(t.paramList),t}addBoolean(e,t){const i=e[t],n=new ft({value:i});n.addEventListener("change",({value:a})=>{e[t]=a});const s=f();s.textContent=t;const r=new v(s,n.domElement);this.paramList.add(r);const o=r.domElement.firstChild;return o.classList.add("actionable"),o.addEventListener("click",a=>{if(a.target.closest("label"))return;const l=o.querySelector('input[type="checkbox"]');l&&(l.checked=!l.checked,l.dispatchEvent(new Event("change")))}),this._addParameter(e,t,n,r),n}addSelect(e,t,i){const n=e[t],s=new xt({options:i,value:n});s.addEventListener("change",({value:l})=>{e[t]=l});const r=f();r.textContent=t;const o=new v(r,s.domElement);return this.paramList.add(o),o.domElement.firstChild.classList.add("actionable"),this._addParameter(e,t,s,o),s}addColor(e,t){const i=e[t],n=new vt({value:i});n.addEventListener("change",({value:a})=>{e[t]=a});const s=f();s.textContent=t;const r=new v(s,n.domElement);return this.paramList.add(r),r.domElement.firstChild.classList.add("actionable"),this._addParameter(e,t,n,r),n}addSlider(e,t,i=0,n=1,s=.01){const r=e[t],o=new bt({value:r,min:i,max:n,step:s});o.addEventListener("change",({value:d})=>{e[t]=d});const a=f();a.textContent=t;const l=new v(a,o.domElement);return this.paramList.add(l),l.domElement.firstChild.classList.add("actionable"),this._addParameter(e,t,o,l),o}addNumber(e,t,...i){const n=e[t],[s,r]=i,o=new we({value:n,min:s,max:r});o.addEventListener("change",({value:d})=>{e[t]=d});const a=f();a.textContent=t;const l=new v(a,o.domElement);return this.paramList.add(l),l.domElement.firstChild.classList.add("actionable"),this._addParameter(e,t,o,l),o}addButton(e,t){const i=e[t],n=new wt({text:t,value:i});n.addEventListener("change",({value:o})=>{e[t]=o});const s=new v(n.domElement);return s.itemRow.childNodes[0].style.gridColumn="1 / -1",this.paramList.add(s),s.domElement.firstChild.classList.add("actionable"),n.name=o=>{const a=n.domElement.childNodes[0];return a.childNodes.length>0&&a.firstChild.nodeType===3?a.firstChild.textContent=o:a.insertBefore(document.createTextNode(o),a.firstChild),n},this._addInfo(n,n.domElement.childNodes[0]),this._registerParameter(e,t,n,s),n}}class ye extends P{constructor(e={}){super(e.name||"Parameters",e);const t=new Y("Property","Value");t.domElement.classList.add("parameters"),t.setGridStyle("minmax(0, .5fr) minmax(0, 1fr)"),t.domElement.style.minWidth="300px";const i=document.createElement("div");i.className="list-scroll-wrapper",i.appendChild(t.domElement),this.content.appendChild(i),this.paramList=t,this.groups=[]}createGroup(e){const t=new ne(this,e);return this.paramList.add(t.paramList),this.groups.push(t),t}}const Ct=[{name:"Color Grading",url:"../extensions/color-grading/ColorGrading.js"},{name:"TSL Graph",url:"../extensions/tsl-graph/TSLGraphEditor.js"}],pe=J.prototype.init;function Ce(u){u?J.prototype.init=async function(){if(this.backend.isWebGLBackend!==!0){const e=this.backend.parameters;this.backend=new Ie(e)}return pe.call(this)}:J.prototype.init=pe}let k=null;function ee(){if(k!==null)return k;const u=H("settings");return k={forceWebGL:u.forceWebGL!==void 0?u.forceWebGL:!1,captureStackTrace:u.captureStackTrace!==void 0?u.captureStackTrace:!1,activeExtensions:u.activeExtensions!==void 0?u.activeExtensions:{},storage:u.storage!==void 0?u.storage:"url"},k.forceWebGL&&Ce(!0),k.captureStackTrace&&(fe.captureStackTrace=!0),k}function U(){A("settings",{forceWebGL:k.forceWebGL,captureStackTrace:k.captureStackTrace,activeExtensions:k.activeExtensions,storage:k.storage})}ee();class kt extends ye{constructor(){super({name:"Settings"}),this.extensions={};const e=ee(),t=this.createGroup("Renderer");t.add(e,"forceWebGL").name("Force WebGL").onChange(n=>{Ce(n),U(),location.reload()}),t.add(e,"captureStackTrace").name("Capture Stack Trace").onChange(n=>{fe.captureStackTrace=n,U(),location.reload()}),this.createGroup("Render Modes").add({overdraw:!1},"overdraw").name("Overdraw").onChange(n=>{this.inspector.overdraw=n}).info("Shows how many times each pixel is shaded.")}init(){const e=this.createGroup("Extensions"),t=this.createGroup("Storage"),i=ee();t.add(i,"storage",{"URL Session":"url","Keep across Origin":"origin"}).name("Save Settings").onChange(()=>{U()}).info(`
Defines how the **Inspector** preferences and states are stored in the browser.

**URL Session**
Saves state based on the exact URL. It will reset the settings whenever the URL changes.

**Keep across Origin**
Shares the same state across any page within the current origin.`),t.add({clear:()=>{localStorage.removeItem("threejs-inspector"),location.reload()}},"clear").name("Clear Settings"),this._getExtensions().then(n=>{for(const s of n)s.active=!1,s.loaded=!1,s.tab=null,this.extensions[s.name]=s,s.ui=e.add({[s.name]:!1},s.name).onChange(async r=>{this.setActiveExtension(s.name,r),r?k.activeExtensions[s.name]={name:s.name,url:s.url}:delete k.activeExtensions[s.name],this._updateExtensionUI(s),U()}),k.activeExtensions[s.name]!==void 0&&s.ui.setValue(!0)})}async setActiveExtension(e,t){const i=this.extensions[e],n=this.inspector;i&&(t?await this._loadExtension(n,i):await this._unloadExtension(n,i))}_updateExtensionUI(e){e.active&&k.activeExtensions[e.name]===void 0?(e.ui.checkbox.checked=!0,e.ui.domElement.style.setProperty("--accent-color","var(--color-green)")):e.ui.domElement.style.removeProperty("--accent-color")}async _unloadExtension(e,t){t.active!==!1&&(e.removeTab(t.tab),t.active=!1,t.loaded=!1,t.tab=null,this._updateExtensionUI(t),this.dispatchEvent({type:"extensionremoved",name:t.name}))}async _loadExtension(e,t){if(t.active===!0)return;t.active=!0;const n=await import(new URL(t.url,import.meta.url).href),s=Object.keys(n),r=n[s[0]],o=new r;e.addTab(o),t.loaded=!0,t.tab=o,this._updateExtensionUI(t),this.dispatchEvent({type:"extensionadded",name:t.name,tab:o})}async _getExtensions(){return Ct}}const Et=new Fe,K='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><polyline points="5 8 1 12 5 16"></polyline><polyline points="19 8 23 12 19 16"></polyline></svg>',Q='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>',ue='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',Tt=be(([u,e,t])=>{const i=G(0);Ne(()=>{const{width:c,height:d}=e.value;i.value=c/d});const n=t.div(i),s=u.sub(.5),r=ce(s.x.mul(n),s.y).add(.5),o=ce(s.x,s.y.div(n)).add(.5),a=t.greaterThan(i).select(r,o),l=_(0,a.x).mul(_(a.x,1)).mul(_(0,a.y)).mul(_(a.y,1));return j(a,l)});class Lt extends P{constructor(e={}){super("Viewer",e),this.content.style.overflow="hidden",this.maximizedByFullscreenButton=!1;const t=document.createElement("div");t.className="toolbar";const i=document.createElement("button");i.className="viewer-back-btn",i.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',i.title="Back",i.style.display="none",t.appendChild(i);const n=document.createElement("span");n.textContent="View:",t.appendChild(n);const s=document.createElement("select");s.className="select",s.style.width="200px";const r=document.createElement("option");r.value="list",r.textContent="List",s.appendChild(r),t.appendChild(s);const o=new Y("Viewer","Name");o.setGridStyle("150px minmax(200px, 2fr)"),o.domElement.style.minWidth="400px",this.nodeList=o,this.content.appendChild(t);const a=document.createElement("div");a.className="list-scroll-wrapper",a.style.flexGrow="1",a.style.overflowY="auto",a.style.minHeight="0",a.appendChild(o.domElement),this.content.appendChild(a);const l=document.createElement("div");l.className="full-viewer-container",l.style.touchAction="none",this.content.appendChild(l);const c=new v("User Defined");c.setCollapsible(!0),o.add(c),this.itemLibrary=new Map,this.folderLibrary=new Map,this.canvasNodes=new Map,this.currentDataList=[],this.nodes=c,this.scrollWrapper=a,this.fullViewerContainer=l,this.select=s,this.backBtn=i,this.activeFullNodeId=null,this.pendingRestoreView=!0,this.splitActive=!1,this.splitCanvasData=null,this.splitOverlay=null,this.splitLine=null,this.splitQuad=null,this.splitMaterial=null,this.splitUniforms=null,this.splitCanvas=null,this.splitCanvasTarget=null,i.addEventListener("click",()=>{this.splitActive&&this.stopSplitMode(),s.value="list",this.showListView(),this.maximizedByFullscreenButton&&(this.profiler&&this.profiler.panel.classList.contains("maximized")&&this.profiler.toggleMaximize(),this.maximizedByFullscreenButton=!1),this.saveLastView()}),s.addEventListener("change",()=>{const h=s.value;h==="list"?this.showListView():this.showNodeView(h),this.saveLastView()}),this.isDraggingThumbnail=!1,this.activeSourceCanvas=null,this.activePointerIds=new Set;const d=h=>{if(!this.isDraggingThumbnail||!this.activeSourceCanvas)return;const p=this.inspector.getRenderer();h.isForwarded||(h.stopImmediatePropagation(),h.preventDefault(),this.forwardEvent(h,this.activeSourceCanvas,p.domElement),(h.type==="pointerup"||h.type==="pointercancel")&&(this.activePointerIds.delete(h.pointerId),this.activePointerIds.size===0&&(this.isDraggingThumbnail=!1,this.activeSourceCanvas=null)))};window.addEventListener("pointermove",d,!0),window.addEventListener("pointerup",d,!0),window.addEventListener("pointercancel",d,!0)}getFolder(e){let t=this.folderLibrary.get(e);return t===void 0&&(t=new v(e),t.setCollapsible(!0),this.folderLibrary.set(e,t),this.nodeList.add(t)),t}hide(){super.hide(),this.maximizedByFullscreenButton=!1,this.isDraggingThumbnail=!1,this.activeSourceCanvas=null,this.activePointerIds.clear(),this.splitActive&&this.stopSplitMode()}addNodeItem(e){let t=this.itemLibrary.get(e.id);if(t===void 0){const i=e.name,n=e.canvasTarget.domElement,s=document.createElement("div");s.className="node-canvas-wrapper",s.style.position="relative",s.style.display="inline-block",s.style.width="140px",s.style.height="140px",s.style.touchAction="none";const r=document.createElement("button");r.className="node-canvas-detach-btn",r.title="View full size",r.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>',r.onclick=l=>{l.stopPropagation(),this.splitActive&&this.stopSplitMode(),this.select.value=e.id,this.showNodeView(e.id),this.saveLastView()};const o=document.createElement("button");o.className="node-canvas-fullscreen-btn",o.title="Fullscreen view",o.innerHTML=Q,o.onclick=l=>{l.stopPropagation(),this.splitActive&&this.splitCanvasData===e&&this.splitFullscreen?this.stopSplitMode():(this.splitFullscreen=!0,this.startSplitMode(e))};const a=document.createElement("button");a.className="node-canvas-split-btn",a.title="Interactive split screen",a.innerHTML=K,a.onclick=l=>{l.stopPropagation(),this.splitActive&&this.splitCanvasData===e&&!this.splitFullscreen?this.stopSplitMode():(this.splitFullscreen=!1,this.startSplitMode(e))},s.appendChild(n),s.appendChild(r),s.appendChild(o),s.appendChild(a),this.setupEventForwarding(n),e.domElement=n,e.wrapperElement=s,e.splitBtn=a,e.fullscreenBtn=o,t=new v(s,i),t.itemRow.children[1].style["justify-content"]="flex-start",this.itemLibrary.set(e.id,t)}return t}setupEventForwarding(e){e.style.touchAction="none";const t=s=>{const r=this.inspector.getRenderer();if(!r||!r.domElement)return;const o=r.domElement;this.isDraggingThumbnail=!0,this.activeSourceCanvas=e,this.activePointerIds.add(s.pointerId),this.forwardEvent(s,e,o)};e.addEventListener("pointerdown",t);const i=s=>{const r=this.inspector.getRenderer();!r||!r.domElement||(s.preventDefault(),s.stopPropagation(),this.forwardEvent(s,e,r.domElement))};e.addEventListener("wheel",i,{passive:!1});const n=s=>{const r=this.inspector.getRenderer();!r||!r.domElement||(s.stopPropagation(),s.type==="contextmenu"&&s.preventDefault(),this.forwardEvent(s,e,r.domElement))};e.addEventListener("click",n),e.addEventListener("dblclick",n),e.addEventListener("contextmenu",n)}forwardEvent(e,t,i){const n=t.getBoundingClientRect(),s=i.getBoundingClientRect(),r=(e.clientX-n.left)/n.width,o=(e.clientY-n.top)/n.height,a=s.left+r*s.width,l=s.top+o*s.height,c=a+window.scrollX,d=l+window.scrollY;let h;const p={bubbles:!0,cancelable:!0,view:window,clientX:a,clientY:l,screenX:a+window.screenX,screenY:l+window.screenY,pageX:c,pageY:d,ctrlKey:e.ctrlKey,shiftKey:e.shiftKey,altKey:e.altKey,metaKey:e.metaKey,buttons:e.buttons,button:e.button};e instanceof WheelEvent?h=new WheelEvent(e.type,{...p,deltaX:e.deltaX,deltaY:e.deltaY,deltaZ:e.deltaZ,deltaMode:e.deltaMode}):window.PointerEvent&&e instanceof PointerEvent?h=new PointerEvent(e.type,{...p,pointerId:e.pointerId,width:e.width,height:e.height,pressure:e.pressure,tiltX:e.tiltX,tiltY:e.tiltY,pointerType:e.pointerType,isPrimary:e.isPrimary}):h=new MouseEvent(e.type,p),h.isForwarded=!0,i.dispatchEvent(h)}init(e){super.init(e);const t=()=>{const i=e.profiler.position,n=i==="top"||i==="bottom";this.setViewMode(n?"grid":"list")};e.profiler.addEventListener("resize",t),t()}setViewMode(e){this.nodeList&&(e==="grid"?this.nodeList.domElement.style.minWidth="0":this.nodeList.domElement.style.minWidth="400px",this.nodeList.setViewMode(e))}showListView(){if(this.activeFullNodeId){const e=Array.from(this.canvasNodes.values()).find(t=>String(t.id)===String(this.activeFullNodeId));e&&(e.wrapperElement.appendChild(e.domElement),e.domElement.style.width="",e.domElement.style.height="",e.canvasTarget.setSize(140,140),this.inspector.getRenderer().backend.delete(e.canvasTarget)),this.activeFullNodeId=null}this.scrollWrapper.style.display="",this.fullViewerContainer.style.display="none",this.backBtn.style.display="none"}showNodeView(e){this.activeFullNodeId&&String(this.activeFullNodeId)!==String(e)&&this.showListView();const t=Array.from(this.canvasNodes.values()).find(i=>String(i.id)===String(e));if(t){this.addNodeItem(t),this.activeFullNodeId=e,this.backBtn.style.display="flex",this.scrollWrapper.style.display="none",this.fullViewerContainer.style.display="flex",this.fullViewerContainer.appendChild(t.domElement),t.domElement.style.width="100%",t.domElement.style.height="100%";const i=this.fullViewerContainer.getBoundingClientRect(),n=i.width||this.content.clientWidth,s=i.height||this.content.clientHeight-38;t.canvasTarget.setSize(n,s),this.inspector.getRenderer().backend.delete(t.canvasTarget)}}get isActive(){return this.splitActive?!0:super.isActive}set isActive(e){super.isActive=e}startSplitMode(e){this.profiler&&this.profiler.panel.classList.contains("visible")&&this.profiler.togglePanel(),this.splitActive=!0,this.splitCanvasData=e,this.splitX=.5;const t=this.inspector.getRenderer(),i=t.domElement,n=i.getBoundingClientRect(),s=document.fullscreenElement||this.profiler.domElement,r=s.getBoundingClientRect(),o=n.left-r.left,a=n.top-r.top;if(this.splitCanvas||(this.splitCanvas=document.createElement("canvas"),this.splitCanvas.style.position="absolute",this.splitCanvas.style.pointerEvents="none",this.splitCanvas.style.zIndex="998",this.splitCanvasTarget=new se(this.splitCanvas),this.splitCanvasTarget.setPixelRatio(window.devicePixelRatio)),this.splitCanvas.style.left=`${o}px`,this.splitCanvas.style.top=`${a}px`,this.splitCanvas.style.width=`${n.width}px`,this.splitCanvas.style.height=`${n.height}px`,this.splitCanvasTarget.setSize(n.width,n.height),t.backend.delete(this.splitCanvasTarget),s.appendChild(this.splitCanvas),this.splitFullscreen)this.splitOverlay&&this.splitOverlay.parentElement&&this.splitOverlay.parentElement.removeChild(this.splitOverlay);else{if(!this.splitOverlay){const h=document.createElement("div");h.className="split-screen-overlay three-inspector";const p=document.createElement("div");p.className="split-screen-line",h.appendChild(p);let m=!1;const g=w=>{m=!0,p.classList.add("active"),w.preventDefault()},y=w=>{if(!m)return;const E=i.getBoundingClientRect(),S=w.clientX-E.left,L=Math.max(0,Math.min(1,S/E.width));this.splitX=L,p.style.left=`${L*100}%`,this.splitUniforms&&this.splitUniforms.splitX&&(this.splitUniforms.splitX.value=L)},x=()=>{m=!1,p.classList.remove("active")};p.addEventListener("pointerdown",g),window.addEventListener("pointermove",y),window.addEventListener("pointerup",x),this.splitOverlay=h,this.splitLine=p}this.splitOverlay.style.left=`${o}px`,this.splitOverlay.style.top=`${a}px`,this.splitOverlay.style.width=`${n.width}px`,this.splitOverlay.style.height=`${n.height}px`,this.splitLine.style.left="50%",s.appendChild(this.splitOverlay)}this.splitUniforms||(this.splitUniforms={splitX:G(.5),viewportWidth:G(n.width)}),this.splitUniforms.splitX.value=.5,this.splitUniforms.viewportWidth.value=n.width;const l=e.inspectNode.context({getUV:()=>q}),c=re(oe(j(l),1),V,t.outputColorSpace);let d;this.splitFullscreen?d=c:d=be(()=>(q.x.lessThan(this.splitUniforms.splitX).discard(),c))(),this.splitMaterial&&this.splitMaterial.dispose(),this.splitMaterial=new ae,this.splitMaterial.outputNode=d,this.splitMaterial.depthTest=!1,this.splitMaterial.depthWrite=!1,this.splitQuad?this.splitQuad.material=this.splitMaterial:this.splitQuad=new le(this.splitMaterial),this.updateSplitButtonsState()}stopSplitMode(){this.splitActive=!1,this.splitCanvasData=null,this.splitFullscreen=!1,this.splitOverlay&&this.splitOverlay.parentElement&&this.splitOverlay.parentElement.removeChild(this.splitOverlay),this.splitCanvas&&this.splitCanvas.parentElement&&this.splitCanvas.parentElement.removeChild(this.splitCanvas),this.updateSplitButtonsState()}updateSplitButtonsState(){this.splitActive?this.backBtn.style.display="":this.select.value==="list"?this.backBtn.style.display="none":this.backBtn.style.display="";for(const e of this.canvasNodes.values()){if(!e.splitBtn||!e.fullscreenBtn)continue;this.splitActive&&this.splitCanvasData===e?this.splitFullscreen?(e.fullscreenBtn.classList.add("active"),e.fullscreenBtn.innerHTML=ue,e.fullscreenBtn.title="Exit Fullscreen",e.splitBtn.classList.remove("active"),e.splitBtn.innerHTML=K,e.splitBtn.title="Interactive split screen"):(e.splitBtn.classList.add("active"),e.splitBtn.innerHTML=ue,e.splitBtn.title="Exit Split Screen",e.fullscreenBtn.classList.remove("active"),e.fullscreenBtn.innerHTML=Q,e.fullscreenBtn.title="Fullscreen view"):(e.splitBtn.classList.remove("active"),e.splitBtn.innerHTML=K,e.splitBtn.title="Interactive split screen",e.fullscreenBtn.classList.remove("active"),e.fullscreenBtn.innerHTML=Q,e.fullscreenBtn.title="Fullscreen view")}}getCanvasDataByNode(e,t){let i=this.canvasNodes.get(t);if(i===void 0){const n=document.createElement("canvas"),s=new se(n);s.setPixelRatio(window.devicePixelRatio),s.setSize(140,140);const r=t.id,{path:o,name:a}=ht(pt(t.getName()||"(unnamed)")),l=G(1),c=ze(1);let d=t.callback!==null?t.callback(t.node):t.node,h=null;d.isTextureNode!==!0&&d.isPassNode!==!0&&(h=Re(d),h.uvNode=null,d=h);const p=d.context({getUV:x=>{const w=Tt(q,x,l),E=w.xy;return c.assign(w.z),E}});let m=oe(j(p),1).mul(c);m=re(m,V,e.outputColorSpace);const g=new ae;g.outputNode=m;const y=new le(g);y.name="Viewer - "+a,i={id:r,name:a,path:o,node:t,inspectNode:d,rttNode:h,quad:y,canvasTarget:s,material:g,canvasAspect:l},this.canvasNodes.set(t,i)}return i}update(e){const t=e.getRenderer();if(this.splitActive){const l=t.domElement.getBoundingClientRect();if(l.width<=0||l.height<=0)return;const c=document.fullscreenElement||this.profiler.domElement,d=c.getBoundingClientRect(),h=l.left-d.left,p=l.top-d.top;this.splitCanvas.parentElement!==c&&c.appendChild(this.splitCanvas),this.splitOverlay&&!this.splitFullscreen&&this.splitOverlay.parentElement!==c&&c.appendChild(this.splitOverlay),this.splitCanvas.style.left=`${h}px`,this.splitCanvas.style.top=`${p}px`,this.splitCanvas.style.width=`${l.width}px`,this.splitCanvas.style.height=`${l.height}px`,this.splitOverlay&&!this.splitFullscreen&&(this.splitOverlay.style.left=`${h}px`,this.splitOverlay.style.top=`${p}px`,this.splitOverlay.style.width=`${l.width}px`,this.splitOverlay.style.height=`${l.height}px`),(this.splitCanvasTarget.width!==l.width||this.splitCanvasTarget.height!==l.height)&&(this.splitCanvasTarget.setSize(l.width,l.height),this.splitUniforms&&this.splitUniforms.viewportWidth&&(this.splitUniforms.viewportWidth.value=l.width),t.backend.delete(this.splitCanvasTarget));const m=t.getCanvasTarget(),g=t.getClearColor(new Me),y=t.getClearAlpha(),x=W.resetRendererState(t);t.toneMapping=V,t.outputColorSpace=Z,t.setCanvasTarget(this.splitCanvasTarget),t.setClearColor(0,0),this.splitQuad.render(t),t.setCanvasTarget(m),t.setClearColor(g,y),W.restoreRendererState(t,x)}const i=e.getNodes();if(i.length>0){if(!t.backend.isWebGPUBackend)return;this.isVisible||this.show()}if(!this.isActive)return;const n=i.map(a=>this.getCanvasDataByNode(t,a));let s=n.length!==this.currentDataList.length;if(!s){for(let a=0;a<n.length;a++)if(n[a].id!==this.currentDataList[a].id){s=!0;break}}if(s){const a=this.select.value;for(;this.select.options.length>1;)this.select.remove(1);for(const c of n){const d=document.createElement("option");d.value=c.id,d.textContent=c.path?`${c.path} / ${c.name}`:c.name,this.select.appendChild(d)}let l=!1;if(this.pendingRestoreView){const c=H("viewerLastView");if(c!=="list"){for(let d=0;d<this.select.options.length;d++)if(this.select.options[d].textContent===c){this.select.selectedIndex=d;const h=this.select.options[d].value;this.showNodeView(h),l=!0,this.pendingRestoreView=!1;break}}else this.pendingRestoreView=!1}if(!l){let c=!1;for(let d=0;d<this.select.options.length;d++)if(this.select.options[d].value===a){this.select.selectedIndex=d,c=!0;break}c||(this.select.value="list",this.showListView())}}if(this.activeFullNodeId){const a=n.find(l=>String(l.id)===String(this.activeFullNodeId));if(a){const l=this.fullViewerContainer.getBoundingClientRect(),c=l.width||this.content.clientWidth,d=l.height||this.content.clientHeight-38;(a.canvasTarget.domElement.width!==c||a.canvasTarget.domElement.height!==d)&&(a.canvasTarget.setSize(c,d),t.backend.delete(a.canvasTarget))}}const r=[...this.currentDataList];for(const a of r)if(this.itemLibrary.has(a.id)&&n.indexOf(a)===-1){const l=this.itemLibrary.get(a.id),c=l.parent;c.remove(l),this.folderLibrary.has(c.data[0])&&c.children.length===0&&(c.parent.remove(c),this.folderLibrary.delete(c.data[0])),this.itemLibrary.delete(a.id)}const o={};for(const a of n){const l=this.addNodeItem(a),c=t.getCanvasTarget(),d=a.path;if(d){const g=this.getFolder(d);o[d]===void 0&&(o[d]=0),(g.parent===null||l.parent!==g||g.children.indexOf(l)!==o[d])&&g.add(l),o[d]++}else l.parent||this.nodes.add(l);const h=[],p=c.getDrawingBufferSize(Et);a.inspectNode.traverse(g=>{if(g.isRTTNode&&g.autoResize===!0){const y=g.width,x=g.height;g.width=p.width,g.height=p.height,g.setSize(p.width,p.height),h.push({node:g,oldWidth:y,oldHeight:x})}});const m=W.resetRendererState(t);t.toneMapping=V,t.outputColorSpace=Z,t.setCanvasTarget(a.canvasTarget),a.canvasAspect&&(a.canvasAspect.value=a.canvasTarget.domElement.width/a.canvasTarget.domElement.height),a.quad.render(t),t.setCanvasTarget(c),W.restoreRendererState(t,m);for(const g of h)g.node.width=g.oldWidth,g.node.height=g.oldHeight}this.currentDataList=n}setActive(e){super.setActive(e)}saveLastView(){if(this.select.value==="list")A("viewerLastView","list");else{const t=this.select.options[this.select.selectedIndex];t&&A("viewerLastView",t.textContent)}}dispose(){this.splitActive&&this.stopSplitMode(),this.splitCanvas&&(this.splitCanvas.parentElement&&this.splitCanvas.parentElement.removeChild(this.splitCanvas),this.splitCanvas=null),this.splitCanvasTarget&&(this.splitCanvasTarget.dispose(),this.splitCanvasTarget=null),this.splitMaterial&&(this.splitMaterial.dispose(),this.splitMaterial=null);for(const e of this.canvasNodes.values())e.canvasTarget.dispose(),e.material.dispose(),e.rttNode!==null&&e.rttNode.dispose();this.canvasNodes.clear(),super.dispose()}}const me=500,ge=60;class St extends P{constructor(e={}){super("Timeline",e),this.content.style.overflow="hidden",this.isRecording=!1,this.frames=[],this.baseTriangles=0,this.currentFrame=null,this.isHierarchicalView=!0,this.activeBlocks=new Map,this.domPool=[],this.originalBackend=null,this.originalMethods=new Map,this.renderer=null,this.graph=new X(me),this.graph.addLine("fps","var( --color-fps )"),this.graph.addLine("calls","var( --color-call )"),this.graph.addLine("triangles","var( --color-red )"),this.buildHeader(),this.buildUI(),window.addEventListener("resize",()=>{this.isActive&&!this.isRecording&&this.frames.length>0&&this.renderSlider()})}init(e){super.init(e),this.profiler.addEventListener("resize",()=>{this.isActive&&!this.isRecording&&this.frames.length>0&&this.renderSlider()})}setActive(e){super.setActive(e),e&&!this.isRecording&&this.frames.length>0&&this.renderSlider()}buildHeader(){const e=document.createElement("div");e.className="toolbar",this.recordButton=document.createElement("button"),this.recordButton.className="console-copy-button",this.recordButton.title="Record",this.recordButton.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4" fill="currentColor"></circle></svg>',this.recordButton.style.padding="0 10px",this.recordButton.style.lineHeight="24px",this.recordButton.style.display="flex",this.recordButton.style.alignItems="center",this.recordButton.addEventListener("click",()=>this.toggleRecording());const t=document.createElement("button");t.className="console-copy-button",t.title="Clear",t.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>',t.style.padding="0 10px",t.style.lineHeight="24px",t.style.display="flex",t.style.alignItems="center",t.addEventListener("click",()=>this.clear()),this.viewModeSelect=document.createElement("select"),this.viewModeSelect.className="select",this.viewModeSelect.style.width="120px",this.viewModeSelect.style.marginRight="10px";const i=document.createElement("option");i.value="hierarchy",i.textContent="Hierarchy",this.viewModeSelect.appendChild(i);const n=document.createElement("option");n.value="counts",n.textContent="Count",this.viewModeSelect.appendChild(n),this.viewModeSelect.value=this.isHierarchicalView?"hierarchy":"counts",this.viewModeSelect.addEventListener("change",()=>{this.isHierarchicalView=this.viewModeSelect.value==="hierarchy",this.selectedFrameIndex!==void 0&&this.selectedFrameIndex!==-1&&this.selectFrame(this.selectedFrameIndex)}),this.recordRefreshButton=document.createElement("button"),this.recordRefreshButton.className="console-copy-button",this.recordRefreshButton.title="Refresh & Record",this.recordRefreshButton.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><circle cx="12" cy="12" r="3" fill="currentColor"></circle></svg>',this.recordRefreshButton.style.padding="0 10px",this.recordRefreshButton.style.lineHeight="24px",this.recordRefreshButton.style.display="flex",this.recordRefreshButton.style.alignItems="center",this.recordRefreshButton.addEventListener("click",()=>{const o=H("timeline");o.recording=!0,A("timeline",o),window.location.reload()}),this.exportButton=document.createElement("button"),this.exportButton.className="console-copy-button",this.exportButton.title="Export",this.exportButton.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',this.exportButton.style.padding="0 10px",this.exportButton.style.lineHeight="24px",this.exportButton.style.display="flex",this.exportButton.style.alignItems="center",this.exportButton.addEventListener("click",()=>this.exportData());const s=document.createElement("div");s.className="console-buttons-group",s.appendChild(this.recordButton),s.appendChild(this.recordRefreshButton),s.appendChild(this.exportButton),s.appendChild(t);const r=document.createElement("div");r.style.display="flex",r.style.alignItems="center",r.style.color="var(--text-primary)",r.style.alignSelf="center",this.frameInfo=document.createElement("span"),this.frameInfo.style.display="inline-flex",this.frameInfo.style.alignItems="center",this.frameInfo.style.marginLeft="5px",this.frameInfo.style.fontFamily="monospace",this.frameInfo.style.color="var(--text-secondary)",this.frameInfo.style.fontSize="12px",r.appendChild(this.viewModeSelect),r.appendChild(this.frameInfo),e.appendChild(r),e.appendChild(s),this.content.appendChild(e)}buildUI(){const e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.flex="1",e.style.minHeight="0",e.style.marginTop="10px",e.style.width="100%";const t=document.createElement("div");t.style.height="60px",t.style.minHeight="60px",t.style.borderBottom="1px solid var(--border-color)",t.style.backgroundColor="var(--background-color)",this.graphSlider=document.createElement("div"),this.graphSlider.style.height="100%",this.graphSlider.style.margin="0 10px",this.graphSlider.style.position="relative",this.graphSlider.style.cursor="crosshair",this.graphSlider.style.touchAction="none",t.appendChild(this.graphSlider),this.graph.domElement.style.width="0",this.graph.domElement.style.minWidth="100%",this.graph.domElement.style.height="100%",this.graphSlider.appendChild(this.graph.domElement),this.hoverIndicator=document.createElement("div"),this.hoverIndicator.style.position="absolute",this.hoverIndicator.style.top="0",this.hoverIndicator.style.bottom="0",this.hoverIndicator.style.width="1px",this.hoverIndicator.style.backgroundColor="rgba(255, 255, 255, 0.3)",this.hoverIndicator.style.pointerEvents="none",this.hoverIndicator.style.display="none",this.hoverIndicator.style.zIndex="9",this.hoverIndicator.style.transform="translateX(-50%)",this.graphSlider.appendChild(this.hoverIndicator),this.playhead=document.createElement("div"),this.playhead.style.position="absolute",this.playhead.style.top="0",this.playhead.style.bottom="0",this.playhead.style.width="2px",this.playhead.style.backgroundColor="var(--color-red)",this.playhead.style.boxShadow="0 0 4px rgba(255,0,0,0.5)",this.playhead.style.pointerEvents="none",this.playhead.style.display="none",this.playhead.style.zIndex="10",this.playhead.style.transform="translateX(-50%)",this.graphSlider.appendChild(this.playhead);const i=document.createElement("div");i.style.position="absolute",i.style.top="0",i.style.left="50%",i.style.transform="translate(-50%, 0)",i.style.width="0",i.style.height="0",i.style.borderLeft="6px solid transparent",i.style.borderRight="6px solid transparent",i.style.borderTop="8px solid var(--color-red)",this.playhead.appendChild(i),this.graphSlider.tabIndex=0,this.graphSlider.style.outline="none";let n=!1;const s=o=>{if(this.isRecording||this.frames.length===0)return;const a=this.graphSlider.getBoundingClientRect();let l=o.clientX-a.left;l=Math.max(0,Math.min(l,a.width)),this.fixedScreenX=l;const c=this.graph.lines.calls.points.length;if(c===0)return;const d=a.width/(this.graph.maxPoints-1),h=a.width-(c-1)*d;let p=Math.round((l-h)/d);p=Math.max(0,Math.min(p,c-1)),p>=c-2?this.isTrackingLatest=!0:this.isTrackingLatest=!1;let m=p;this.frames.length>c&&(m+=this.frames.length-c),this.playhead.style.display="block",this.selectFrame(m)};this.graphSlider.addEventListener("pointerdown",o=>{this.isRecording||(n=!0,this.isManualScrubbing=!0,this.graphSlider.focus(),s(o))}),this.graphSlider.addEventListener("pointerenter",()=>{this.frames.length>0&&!this.isRecording&&(this.hoverIndicator.style.display="block")}),this.graphSlider.addEventListener("pointerleave",()=>{this.hoverIndicator.style.display="none"}),this.graphSlider.addEventListener("pointermove",o=>{if(this.frames.length===0||this.isRecording)return;const a=this.graphSlider.getBoundingClientRect();let l=o.clientX-a.left;l=Math.max(0,Math.min(l,a.width));const c=this.graph.lines.calls.points.length;if(c>0){const d=a.width/(this.graph.maxPoints-1),h=a.width-(c-1)*d;let p=Math.round((l-h)/d);p=Math.max(0,Math.min(p,c-1));let m=h+p*d;m=Math.max(1,Math.min(m,a.width-1)),this.hoverIndicator.style.left=m+"px"}else{const d=Math.max(1,Math.min(l,a.width-1));this.hoverIndicator.style.left=d+"px"}}),this.graphSlider.addEventListener("keydown",o=>{if(this.frames.length===0||this.isRecording)return;let a=this.selectedFrameIndex;if(o.key==="ArrowLeft"?(a=Math.max(0,this.selectedFrameIndex-1),o.preventDefault()):o.key==="ArrowRight"&&(a=Math.min(this.frames.length-1,this.selectedFrameIndex+1),o.preventDefault()),a!==this.selectedFrameIndex){this.selectFrame(a);const l=this.graph.lines.calls.points.length;if(l>0){let c=a;this.frames.length>l&&(c=a-(this.frames.length-l)),c>=l-2?this.isTrackingLatest=!0:this.isTrackingLatest=!1;const d=this.graphSlider.getBoundingClientRect(),h=d.width/(this.graph.maxPoints-1),p=d.width-(l-1)*h;this.fixedScreenX=p+c*h}}}),window.addEventListener("pointermove",o=>{if(n){s(o);const a=this.graphSlider.getBoundingClientRect();let l=o.clientX-a.left;l=Math.max(0,Math.min(l,a.width));const c=this.graph.lines.calls.points.length;if(c>0){const d=a.width/(this.graph.maxPoints-1),h=a.width-(c-1)*d;let p=Math.round((l-h)/d);p=Math.max(0,Math.min(p,c-1));let m=h+p*d;m=Math.max(1,Math.min(m,a.width-1)),this.hoverIndicator.style.left=m+"px"}else{const d=Math.max(1,Math.min(l,a.width-1));this.hoverIndicator.style.left=d+"px"}}}),window.addEventListener("pointerup",()=>{n=!1,this.isManualScrubbing=!1}),e.appendChild(t);const r=document.createElement("div");r.style.flex="1",r.style.display="flex",r.style.flexDirection="column",r.style.overflow="hidden",this.timelineTrack=document.createElement("div"),this.timelineTrack.style.flex="1",this.timelineTrack.style.overflowY="auto",this.timelineTrack.style.margin="10px",this.timelineTrack.style.marginTop="8px",this.timelineTrack.style.backgroundColor="var(--background-color)",this.timelineTrack.style.position="relative",r.appendChild(this.timelineTrack),this.timelineContent=document.createElement("div"),this.timelineContent.style.position="relative",this.timelineContent.style.width="100%",this.timelineTrack.appendChild(this.timelineContent),this.timelineTrack.addEventListener("scroll",()=>{!this.isRecording&&this.frames.length>0&&this.updateVisibleBlocks()}),e.appendChild(r),this.content.appendChild(e)}setRenderer(e){this.renderer=e;const t=H("timeline");t.recording&&(t.recording=!1,A("timeline",t),this.toggleRecording())}toggleRecording(){if(!this.renderer){console.warn("Timeline: No renderer defined.");return}this.isRecording=!this.isRecording,this.isRecording?(this.recordButton.title="Stop",this.recordButton.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>',this.recordButton.style.color="var(--color-red)",this.startRecording()):(this.recordButton.title="Record",this.recordButton.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4" fill="currentColor"></circle></svg>',this.recordButton.style.color="",this.stopRecording(),this.renderSlider())}startRecording(){this.frames=[],this.currentFrame=null,this.selectedFrameIndex=-1,this.fixedScreenX=0,this.isTrackingLatest=!0,this.isManualScrubbing=!1,this.clear(),this.frameInfo.textContent="Recording...";const e=this.renderer.backend,t=Object.getOwnPropertyNames(Object.getPrototypeOf(e)).filter(i=>i!=="constructor");for(const i of t){const n=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),i);if(n&&(n.get||n.set))continue;const s=e[i];typeof s=="function"&&typeof i=="string"&&(this.originalMethods.set(i,s),e[i]=(...r)=>{if(i.toLowerCase().includes("timestamp")||i.startsWith("get")||i.startsWith("set")||i.startsWith("has")||i.startsWith("_")||i.startsWith("needs"))return s.apply(e,r);const o=this.renderer.info.frame;if(!this.currentFrame||this.currentFrame.id!==o){if(this.currentFrame){this.resolveIndirectTriangles(this.currentFrame),this.currentFrame.fps=this.renderer.inspector?this.renderer.inspector.fps:0,isFinite(this.currentFrame.fps)||(this.currentFrame.fps=0);const c=this.currentFrame.triangles||0;if(c>this.baseTriangles){const h=this.baseTriangles;if(this.baseTriangles=c,h>0){const p=h/this.baseTriangles,m=this.graph.lines.triangles.points;for(let g=0;g<m.length;g++)m[g]*=p}}const d=this.baseTriangles>0?c/this.baseTriangles*ge:0;this.graph.addPoint("calls",this.currentFrame.calls.length),this.graph.addPoint("fps",this.currentFrame.fps),this.graph.addPoint("triangles",d),this.graph.update()}this.currentFrame={id:o,calls:[],fps:0,triangles:0,indirectDraws:[]},this.frames.push(this.currentFrame),this.frames.length>me&&this.frames.shift()}const a={method:i,target:r[0]},l=this.getCallDetail(i,r);if(l){if(a.details=l,l.triangles!==void 0)this.currentFrame.triangles+=l.triangles;else if(l.indirect===!0){const c=r[0];this.currentFrame.indirectDraws.push({details:l,attribute:c.getIndirect(),offset:c.getIndirectOffset()})}}return this.currentFrame.calls.push(a),s.apply(e,r)})}}stopRecording(){if(this.originalMethods.size>0){const e=this.renderer.backend;for(const[t,i]of this.originalMethods.entries())e[t]=i;this.originalMethods.clear(),this.currentFrame&&(this.resolveIndirectTriangles(this.currentFrame),this.currentFrame.fps=this.renderer.inspector?this.renderer.inspector.fps:0)}}resolveIndirectTriangles(e){const t=e.indirectDraws;if(!t||t.length===0)return;e.indirectDraws=null;const i=new Map;for(const n of t)i.has(n.attribute)===!1&&i.set(n.attribute,this.renderer.getArrayBufferAsync(n.attribute));Promise.all(t.map(n=>i.get(n.attribute))).then(n=>{for(let s=0;s<t.length;s++){const r=t[s],o=new Uint32Array(n[s]),a=Array.isArray(r.offset)?r.offset:[r.offset];let l=0;for(const c of a){const d=c/4;l+=Math.floor(o[d]/3)*o[d+1]}r.details.triangles=l,e.triangles+=l}this.isRecording===!1&&this.frames.includes(e)&&this.renderSlider()})}clear(){this.frames=[],this.clearActiveBlocks(),this.timelineContent.innerHTML="",this.timelineContent.style.height="0px",this.playhead.style.display="none",this.frameInfo.textContent="",this.baseTriangles=0,this.graph.lines.calls.points=[],this.graph.lines.fps.points=[],this.graph.lines.triangles.points=[],this.graph.resetLimit(),this.graph.update()}exportData(){if(this.frames.length===0)return;const e=JSON.stringify(this.frames,null,"	"),t=new Blob([e],{type:"application/json"}),i=URL.createObjectURL(t),n=document.createElement("a");n.href=i,n.download="threejs-timeline.json",n.click(),URL.revokeObjectURL(i)}getRenderTargetDetails(e){const t=e.textures,i=[],n=o=>{switch(o.type){case Xe:case $e:return"8";case je:case Ge:case Ue:case _e:case Oe:return"16";case De:case He:case Ve:case Pe:case Ae:case We:return"32";default:return"?"}},s=o=>{switch(o.format){case st:return"a";case nt:case it:return"r";case tt:case et:return"rg";case Je:case Ze:return"rgb";case Qe:return"depth";case Ke:return"depth-stencil";case qe:case Ye:default:return"rgba"}};for(let o=0;o<t.length;o++){const a=t[o],l=n(a),c=s(a);let d=`[${o}]`;a.name&&!(a.isDepthTexture&&a.name==="depth")&&(d+=` ${a.name}`),d+=` ${c} ${l} bpc`,i.push(d)}const r={target:e.name||"RenderTarget",[`attachments(${t.length})`]:`
`+i.join(`
`)};return e.depthTexture&&(r.depth=`${n(e.depthTexture)} bpc`),r}getCallDetail(e,t){switch(e){case"draw":{const i=t[0],n={object:i.object.name||i.object.type,material:i.material.name||i.material.type,geometry:i.geometry.name||i.geometry.type};if(i.getDrawParameters){const s=i.getDrawParameters();s&&(i.object.isMesh||i.object.isSprite)&&(this.renderer.backend.isWebGPUBackend===!0&&i.getIndirect()!==null?n.indirect=!0:(n.triangles=s.vertexCount/3,i.object.count>1&&(n.instance=i.object.count,n["triangles per instance"]=n.triangles,n.triangles*=n.instance)))}return n}case"beginRender":{const i=t[0],n={scene:this.renderer.inspector.currentRender.name||"unknown",camera:i.camera.name||i.camera.type};return i.renderTarget&&!i.renderTarget.isPostProcessingRenderTarget?Object.assign(n,this.getRenderTargetDetails(i.renderTarget)):n.target="CanvasTarget",n}case"beginCompute":return{compute:this.renderer.inspector.currentCompute.name||"unknown"};case"compute":{const i=t[1],n=t[2],s=t[4]||i.dispatchSize||i.count,r=i.name||i.type||"unknown";let o=0;n&&(o=n.length);let a;return s.isIndirectStorageBufferAttribute?a="indirect":Array.isArray(s)?a=s.join(", "):a=s,{node:r,bindings:o,dispatch:a}}case"updateBinding":return{group:t[0].name||"unknown"};case"clear":{const i=t[3],n={color:t[0],depth:t[1],stencil:t[2]};if(i.renderTarget&&!i.renderTarget.isPostProcessingRenderTarget){const s=this.getRenderTargetDetails(i.renderTarget);s.depth&&(s["depth texture"]=s.depth,delete s.depth),Object.assign(n,s)}else n.target="CanvasTarget";return n}case"updateViewport":{const i=t[0],{x:n,y:s,width:r,height:o}=i.viewportValue;return{x:n,y:s,width:r,height:o}}case"updateScissor":{const i=t[0],{x:n,y:s,width:r,height:o}=i.scissorValue;return{x:n,y:s,width:r,height:o}}case"createProgram":case"destroyProgram":{const i=t[0];return{stage:i.stage,name:i.name||"unknown"}}case"createRenderPipeline":{const i=t[0];return{object:i.object&&(i.object.name||i.object.type)||"unknown",material:i.material&&(i.material.name||i.material.type)||"unknown"}}case"createComputePipeline":case"destroyComputePipeline":return{name:t[0].name||"unknown"};case"createBindings":case"updateBindings":{const i=t[0];return{group:i.name||"unknown",count:i.bindings.length}}case"createUniformBuffer":case"destroyUniformBuffer":{const i=t[0],n={group:i.groupNode.name||"unknown",size:i.byteLength+" bytes"};return i.name!==n.group&&(n.name=i.name),n}case"createNodeBuilder":{const i=t[0],n={object:i.name||i.type||"unknown"};return i.material&&(n.material=i.material.name||i.material.type||"unknown"),n}case"createAttribute":case"createIndexAttribute":case"createStorageAttribute":case"destroyAttribute":case"destroyIndexAttribute":case"destroyStorageAttribute":{const i=t[0],n={};return i.name&&(n.name=i.name),i.count!==void 0&&(n.count=i.count),i.itemSize!==void 0&&(n.itemSize=i.itemSize),n}case"copyFramebufferToTexture":{const i=t[0],n=t[2];return{target:this.getTextureName(i),width:n.z,height:n.w}}case"copyTextureToTexture":{const i=t[0],n=t[1];return{source:this.getTextureName(i),destination:this.getTextureName(n)}}case"updateSampler":{const i=t[0];return{magFilter:this.getTextureFilterName(i.magFilter),minFilter:this.getTextureFilterName(i.minFilter),wrapS:this.getTextureWrapName(i.wrapS),wrapT:this.getTextureWrapName(i.wrapT),anisotropy:i.anisotropy}}case"updateTexture":case"generateMipmaps":case"createTexture":case"destroyTexture":{const i=t[0],s={texture:this.getTextureName(i)};return i.image&&(i.image.width!==void 0&&(s.width=i.image.width),i.image.height!==void 0&&(s.height=i.image.height)),s}}return null}getTextureName(e){if(e.name)return e.name;const t=["isFramebufferTexture","isDepthTexture","isDataArrayTexture","isData3DTexture","isDataTexture","isCompressedArrayTexture","isCompressedTexture","isCubeTexture","isVideoTexture","isCanvasTexture","isTexture"];for(const i of t)if(e[i])return i.replace("is","");return"Texture"}getTextureFilterName(e){return{1003:"Nearest",1004:"NearestMipmapNearest",1005:"NearestMipmapLinear",1006:"Linear",1007:"LinearMipmapNearest",1008:"LinearMipmapLinear"}[e]||e}getTextureWrapName(e){return{1e3:"Repeat",1001:"ClampToEdge",1002:"MirroredRepeat"}[e]||e}formatDetails(e){const t=[];for(const i in e)e[i]!==void 0&&t.push(`<span class="timeline-detail-key">${i}:</span> <span class="timeline-detail-value">${e[i]}</span>`);return t.length===0?"":`<span class="timeline-detail-block">{ ${t.join('<span class="timeline-detail-sep">, </span>')} }</span>`}renderSlider(){if(this.frames.length===0){this.playhead.style.display="none",this.frameInfo.textContent="";return}this.graph.lines.calls.points=[],this.graph.lines.fps.points=[],this.graph.lines.triangles.points=[],this.graph.resetLimit();let e=this.frames;e.length>this.graph.maxPoints&&(e=e.slice(-this.graph.maxPoints),this.frames=e);let t=0;for(let n=0;n<e.length;n++){const s=e[n].triangles||0;s>t&&(t=s)}for(let n=0;n<e.length;n++){const s=e[n].triangles||0,r=t>0?s/t*ge:0;this.graph.addPoint("calls",e[n].calls.length),this.graph.addPoint("fps",e[n].fps||0),this.graph.addPoint("triangles",r)}this.graph.update(),this.playhead.style.display="block";let i=0;this.selectedFrameIndex!==-1&&this.selectedFrameIndex<this.frames.length?i=this.selectedFrameIndex:this.frames.length>0&&(i=this.frames.length-1),this.selectFrame(i)}selectFrame(e){if(this.isRecording||e<0||e>=this.frames.length)return;this.selectedFrameIndex=e;const t=this.frames[e];this.renderTimelineTrack(t);const n=this.content.offsetWidth<800,s=n?"":"Frame: ",r=n?"":" FPS",o=n?"":" calls",a=n?"":" triangles",l=(m,g)=>`<span class="timeline-info-group"><span class="timeline-info-dot ${m}"></span>${g}</span>`,c=Math.max(this.baseTriangles,t.triangles||0),d=n?t.triangles||0:(t.triangles||0)+" / "+c+a;this.frameInfo.innerHTML=s+t.id+l("fps",(t.fps||0).toFixed(1)+r)+l("call",t.calls.length+o)+l("red",d);const h=this.graphSlider.getBoundingClientRect(),p=this.graph.lines.calls.points.length;if(p>0){const m=h.width/(this.graph.maxPoints-1);let g=e;this.frames.length>p&&(g=e-(this.frames.length-p));let x=h.width-(p-1)*m+g*m;x=Math.max(1,Math.min(x,h.width-1)),this.playhead.style.left=x+"px",this.playhead.style.display="block"}}createBlock(){const e=document.createElement("div");return e.style.display="flex",e.style.alignItems="center",e.style.padding="4px 8px",e.style.backgroundColor="rgba(255, 255, 255, 0.03)",e.style.fontFamily="monospace",e.style.fontSize="12px",e.style.color="var(--text-primary)",e.style.overflow="hidden",e.style.position="absolute",e.style.left="0",e.style.right="0",e.style.height="24px",e.style.boxSizing="border-box",e.arrow=document.createElement("span"),e.arrow.style.fontSize="10px",e.arrow.style.marginRight="8px",e.arrow.style.cursor="pointer",e.arrow.style.width="35px",e.arrow.style.textAlign="center",e.arrow.style.flexShrink="0",e.arrow.style.whiteSpace="nowrap",e.appendChild(e.arrow),e.titleSpan=document.createElement("span"),e.titleSpan.style.flex="1",e.titleSpan.style.minWidth="0",e.titleSpan.style.overflow="hidden",e.titleSpan.style.textOverflow="ellipsis",e.titleSpan.style.whiteSpace="nowrap",e.appendChild(e.titleSpan),e.addEventListener("click",t=>{e._groupId&&(t.stopPropagation(),this.collapsedGroups.has(e._groupId)?this.collapsedGroups.delete(e._groupId):this.collapsedGroups.add(e._groupId),this.renderTimelineTrack(this.frames[this.selectedFrameIndex]))}),e}clearActiveBlocks(){if(this.activeBlocks){for(const e of this.activeBlocks.values())e.remove(),this.domPool.push(e);this.activeBlocks.clear()}}updateVisibleBlocks(){if(!this.flatList||this.flatList.length===0){this.clearActiveBlocks();return}const e=26,t=5,i=this.timelineTrack.scrollTop,n=this.timelineTrack.clientHeight;let s=Math.floor(i/e)-t,r=Math.ceil((i+n)/e)+t;s=Math.max(0,s),r=Math.min(this.flatList.length-1,r);const o=new Map;for(const[a,l]of this.activeBlocks.entries())a<s||a>r?(l.remove(),this.domPool.push(l)):o.set(a,l);this.activeBlocks=o;for(let a=s;a<=r;a++){let l=this.activeBlocks.get(a);l||(l=this.domPool.pop()||this.createBlock(),this.timelineContent.appendChild(l),this.activeBlocks.set(a,l));const c=this.flatList[a],d=c.call;l.style.top=a*e+"px",l.style.marginLeft=c.indent*24+"px",l.style.borderLeft="4px solid "+this.getColorForMethod(d.method),l._groupId=c.groupId;const h=l.querySelector(":scope > .info-icon");h&&h.remove(),l.titleSpan.textContent="";const p=document.createElement("span");if(p.textContent=d.method,l.titleSpan.appendChild(p),d.details){let y=`### ${d.method}
`;for(const w in d.details)d.details[w]!==void 0&&(y+=`**${w}**: ${d.details[w]}
`);const x=ve(l.titleSpan,y);x.style.flexShrink="0",x.style.marginLeft="6px",x.style.display="inline-flex",x.style.verticalAlign="middle"}const m=document.createElement("span");let g=d.formatedDetails?d.formatedDetails:"";d.count>1&&(g+=` <span class="timeline-call-count">( ${d.count} )</span>`),g&&(m.innerHTML=g,l.titleSpan.appendChild(m)),c.groupId?(l.style.cursor="pointer",l.arrow.style.display="inline-block",l.arrow.textContent=c.isCollapsed?"[ + ]":"[ - ]"):(l.style.cursor="default",l.arrow.style.display="none")}}renderTimelineTrack(e){if(this.isRecording)return;if(this.flatList=[],!e||e.calls.length===0){this.clearActiveBlocks(),this.timelineContent.innerHTML="",this.timelineContent.style.height="0px";return}if(this.collapsedGroups||(this.collapsedGroups=new Set),this.isHierarchicalView){const i=[];let n=null;for(let a=0;a<e.calls.length;a++){const l=e.calls[a],c=l.method.startsWith("begin")||l.method.startsWith("finish"),d=l.details?this.formatDetails(l.details):"";n&&n.method===l.method&&n.formatedDetails===d&&!c?n.count++:(n={method:l.method,count:1,formatedDetails:d,target:l.target,details:l.details},i.push(n))}let s=0;const r=[{isCollapsed:!1,id:"",beginCount:0}],o=new WeakMap;for(let a=0;a<i.length;a++){const l=i[a];let c=0;l.target&&typeof l.target=="object"&&(c=o.get(l.target)||0,o.set(l.target,c+1));const d=r[r.length-1];let h=null,p=!1;if(l.method.startsWith("begin")){const m=d.beginCount++;h=d.id+"/"+l.method+"-"+m,p=this.collapsedGroups.has(h)}d.isCollapsed||this.flatList.push({call:l,indent:s,groupId:h,isCollapsed:p,instanceIndex:c}),l.method.startsWith("begin")?(s++,r.push({isCollapsed:d.isCollapsed||p,id:h,beginCount:0})):l.method.startsWith("finish")&&(s=Math.max(0,s-1),r.pop())}}else{const i={};for(let s=0;s<e.calls.length;s++){const r=e.calls[s].method;r.startsWith("finish")||(i[r]=(i[r]||0)+1)}const n=Object.keys(i).map(s=>({method:s,count:i[s]}));n.sort((s,r)=>r.count-s.count);for(let s=0;s<n.length;s++){const r=n[s];this.flatList.push({call:r,indent:0,groupId:null,isCollapsed:!1,instanceIndex:0})}}const t=26;this.timelineContent.style.height=this.flatList.length*t+"px",this.updateVisibleBlocks()}getColorForMethod(e){return e.startsWith("begin")?"var(--color-green)":e.startsWith("finish")||e.startsWith("destroy")?"var(--color-red)":e.startsWith("draw")||e.startsWith("compute")||e.startsWith("create")||e.startsWith("generate")?"var(--color-yellow)":"var(--text-secondary)"}}class It extends lt{constructor(e={}){super();const{nonce:t=null}=e;this.nonce=t;const i=new dt(this,e);i.addEventListener("resize",d=>this.dispatchEvent(d)),i.addEventListener("orientationchange",d=>this.dispatchEvent(d)),i.addEventListener("layoutchange",d=>this.dispatchEvent(d));const n=new ye({builtin:!0,icon:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M4 6l8 0" /><path d="M16 6l4 0" /><path d="M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M4 12l2 0" /><path d="M10 12l10 0" /><path d="M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M4 18l11 0" /><path d="M19 18l1 0" /></svg>'});n.hide(),i.addTab(n);const s=new Lt;s.hide(),i.addTab(s);const r=new ut;i.addTab(r);const o=new mt;i.addTab(o);const a=new St;i.addTab(a);const l=new gt;i.addTab(l);const c=new kt;i.addTab(c),i.loadLayout(),i.activeTabId||i.setActiveTab(r.id),this.statsData=new Map,this.profiler=i,this.performance=r,this.memory=o,this.console=l,this.parameters=n,this.viewer=s,this.timeline=a,this.settings=c,this.once={},this.extensionsData=new WeakMap,this.previousConsoleFunction=null,this._domObserver=null,this.displayCycle={text:{needsUpdate:!1,duration:.25,time:0},graph:{needsUpdate:!1,duration:.02,time:0},toggleGraph:{needsUpdate:!1,duration:.02,time:0}}}get domElement(){return this.profiler.domElement}isVertical(){return this.profiler?this.profiler.isVertical():!1}onExtension(e,t){const i=n=>{n.name===e&&(t(n.tab),this.settings.removeEventListener("extensionadded",i))};return this.settings.extensions[e]&&this.settings.extensions[e].loaded?t(this.settings.extensions[e]):this.settings.addEventListener("extensionadded",i),this}hide(){this.profiler.hide()}show(){this.profiler.show()}setVisible(e){return this.domElement.style.display=e?"":"none",this}getVisible(){return this.domElement.style.display!=="none"}getSize(){return this.profiler.getSize()}setActiveTab(e){return this.profiler.setActiveTab(e.id),this}setHorizontalAlign(e){return this.profiler.setHorizontalAlign(e),this}setVerticalAlign(e){return this.profiler.setVerticalAlign(e),this}addTab(e){return this.profiler.addTab(e),this}removeTab(e){return e.dispose(),this.profiler.removeTab(e),this}setActiveExtension(e,t){return this.settings.setActiveExtension(e,t),this}resolveConsoleOnce(e,t){const i=e+t;this.once[i]!==!0&&(this.resolveConsole(e,t),this.once[i]=!0)}resolveConsole(e,t,i=null){switch(e){case"log":this.console.addMessage("info",t),console.log(t);break;case"warn":this.console.addMessage("warn",t),i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t);break;case"error":this.console.addMessage("error",t),i&&i.isStackTrace?console.error(i.getError(t)):console.error(t);break}}setRenderer(e){if(super.setRenderer(e),e!==null){const t=rt();this.previousConsoleFunction=t,de((i,n,...s)=>{t&&t(i,n,...s),this.resolveConsole(i,n,...s)}),this.isAvailable&&((async()=>{e.hasInitialized()===!1&&await e.init(),e.backend.trackTimestamp=!0,e.hasFeature("timestamp-query")!==!0&&this.console.addMessage("error","THREE.Inspector: GPU Timestamp Queries not available.");let n=`THREE.WebGPURenderer: ${te} [ "`;e.backend.isWebGPUBackend?n+="WebGPU":e.backend.isWebGLBackend&&(n+="WebGL2"),n+='" ]',this.console.addMessage("info",n);const s=this.domElement;s.parentElement===null&&(e.domElement.parentElement!==null?e.domElement.parentElement.appendChild(s):(this._domObserver!==null&&this._domObserver.disconnect(),this._domObserver=new MutationObserver(()=>{e.domElement&&e.domElement.parentElement!==null&&(e.domElement.parentElement.appendChild(s),this._domObserver!==null&&(this._domObserver.disconnect(),this._domObserver=null))}),this._domObserver.observe(document.body||document.documentElement,{childList:!0,subtree:!0})))})(),this.timeline.setRenderer(e))}else this.previousConsoleFunction&&(de(this.previousConsoleFunction),this.previousConsoleFunction=void 0),this._domObserver!==null&&(this._domObserver.disconnect(),this._domObserver=null),this.profiler.dispose(),this.statsData.clear(),super.dispose();return this}createParameters(e){return this.parameters.isVisible===!1&&this.parameters.show(),this.parameters.createGroup(e)}getStatsData(e){let t=this.statsData.get(e);return t===void 0&&(t={},this.statsData.set(e,t)),t}resolveStats(e){const t=this.getStatsData(e.cid);t.initialized!==!0&&(t.cpu=e.cpu,t.gpu=e.gpu,t.stats=[],t.initialized=!0),t.stats.length>this.maxFrames&&t.stats.shift(),t.stats.push(e),t.cpu=this.getAverageDeltaTime(t,"cpu"),t.gpu=this.getAverageDeltaTime(t,"gpu");for(const i of e.children){this.resolveStats(i);const n=this.getStatsData(i.cid);t.gpu+=n.gpu}t.total=t.cpu+t.gpu}getNodes(){return this.currentNodes}getAverageDeltaTime(e,t,i=this.fps){const n=e.stats;let s=0,r=0;for(let o=n.length-1;o>=0&&r<i;o--){const l=n[o][t];l>0&&(s+=l,r++)}return r>0?s/r:0}updateTabs(){const e=Object.values(this.profiler.tabs);for(const t of e){let i=this.extensionsData.get(t);i===void 0&&(t.init(this),i={},this.extensionsData.set(t,i)),t.update(this)}}resolveFrame(e){if(this.getFrameById(e.frameId-1)){e.cpu=0,e.gpu=0,e.total=0;for(const i of e.children){this.resolveStats(i);const n=this.getStatsData(i.cid);e.cpu+=n.cpu,e.gpu+=n.gpu,e.total+=n.total}e.miscellaneous=e.deltaTime-e.total,e.miscellaneous<0&&(e.miscellaneous=0),this.updateCycle(this.displayCycle.text),this.updateCycle(this.displayCycle.graph),this.updateCycle(this.displayCycle.toggleGraph),this.displayCycle.text.needsUpdate&&(b(this.profiler.toggleButton.querySelector(".fps-counter"),this.fps.toFixed()),this.performance.updateText(this,e),this.memory.updateText(this)),this.displayCycle.toggleGraph.needsUpdate&&this.profiler.toggleGraph&&(this.profiler.toggleGraph.addPoint("fps",this.fps),this.profiler.toggleGraph.update()),this.displayCycle.graph.needsUpdate&&(this.performance.updateGraph(this,e),this.memory.updateGraph(this)),this.displayCycle.text.needsUpdate=!1,this.displayCycle.graph.needsUpdate=!1,this.displayCycle.toggleGraph.needsUpdate=!1}}updateCycle(e){e.time+=this.nodeFrame.deltaTime,e.time>=e.duration&&(e.needsUpdate=!0,e.time=0)}dispose(){super.dispose(),this.setRenderer(null)}}export{It as Inspector,H as getItem,A as setItem};
