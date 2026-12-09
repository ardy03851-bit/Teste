"use strict";this.default_BardChatUi=this.default_BardChatUi||{};(function(_){var window=this;
try{
_.Sc("vZ5Kfd");
var NTj=function(a){var b=a.Wb.oa.pipe(_.uu(d=>d.url),_.tu(void 0)),c=_.du(a.document,"visibilitychange").pipe(_.tu(void 0));return _.$t([b,c]).pipe(_.q(()=>MTj(a)),_.Hw(),_.Kw({bufferSize:1,Vb:!0}))},OTj=function(a){return a.xd?_.$t([a.Ea.z$(),a.Da,a.Aa,a.oa]).pipe(_.q(([b,c,d,e])=>b&&!c&&(d||e)),_.Hw(),_.Kw({bufferSize:1,Vb:!0})):_.p(!1)},PTj=function(a){a.Da.pipe(_.hu(b=>b),_.tB(a.La)).subscribe(()=>{a.oa.value&&a.oa.next(!1);a.Aa.value&&a.Aa.next(!1)})},QTj=function(a){a.Ca.Pa.pipe(_.tB(a.La)).subscribe(b=>
{if(!a.Ba.has(b)){a.Ba.add(b);if(a.Ba.size>100)for(let c of a.Ba){a.Ba.delete(c);break}MTj(a)||a.oa.value||a.oa.next(!0)}})},STj=function(a){var b=_.gu(a.window?_.du(a.window,"focus"):_.Qt,_.du(a.document,"visibilitychange").pipe(_.hu(()=>a.document.visibilityState==="visible"))).pipe(_.rB(15E3,void 0,{z6:!0,P7:!1}),_.tu(void 0));_.IE().pipe(_.uu(()=>a.Ea.z$()),_.Hw(),_.uu(c=>{if(!c)return _.p(!1);_.LTj(a.Ca);return _.$t([a.Ca.Da.pipe(_.q(d=>d.trim()),_.Hw()),b]).pipe(_.uu(([d])=>d&&!MTj(a)?RTj(a,
d).pipe(_.vu(a.Da.pipe(_.hu(e=>e)))):_.Qt))}),_.tB(a.La)).subscribe(c=>{a.Aa.value!==c&&a.Aa.next(c)})},MTj=function(a){return a.Wb.eB()&&a.document.visibilityState==="visible"},RTj=function(a,b){return _.cu(()=>a.yb.get(_.kM).CCa({conversationId:b},1)).pipe(_.q(c=>{var d,e,f;return((f=(d=c.Ej[0])==null?void 0:(e=d.ED)==null?void 0:e.ZT)!=null?f:0)>0}),_.ju(()=>_.Qt))};
_.Lke=class{constructor(){this.La=_.r(_.Cx);this.document=_.r(_.Iy);this.yb=_.r(_.zx);this.Ca=_.r(_.D2);this.Wb=_.r(_.HL);this.Ea=_.r(_.wH);this.window=_.r(_.AB);this.xd=_.Ke(_.Je("Lz8rbb"),!1);this.Ba=new Set;this.oa=new _.Bu(!1);this.Aa=new _.Bu(!1);this.Da=NTj(this);this.Ia=OTj(this);this.La.Fc(()=>{this.oa.complete();this.Aa.complete()});this.xd&&(PTj(this),QTj(this),STj(this))}};_.Lke.Fa=function(a){return new (a||_.Lke)};_.Lke.ob=_.Mw({token:_.Lke,kb:_.Lke.Fa,tb:"root"});

_.Tc();
}catch(e){_._DumpException(e)}
}).call(this,this.default_BardChatUi);
// Google Inc.
