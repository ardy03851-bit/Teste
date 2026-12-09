"use strict";this.default_BardChatUi=this.default_BardChatUi||{};(function(_){var window=this;
try{
_.Sc("PdaDwd");
var rzo=function(a){var b;return a==null?void 0:(b=a.Tb)==null?void 0:b.findLast(c=>!c.request.Lm)},szo=function(a){if(a)return a.response.turnId||a.request.clientTurnId||"active"};
_.g$h=class{constructor(){this.Sa=_.r(_.ME);this.Ba=_.r(_.DB);this.oa=new _.Pt;this.Aa=_.$t([this.Sa.Pe.pipe(_.q(rzo),_.ju(()=>_.p(void 0)),_.tu(void 0)),this.Sa.yf.pipe(_.ju(()=>_.p(void 0)),_.tu(void 0))]).pipe(_.q(([a,b])=>a?a:b&&!b.request.Lm?b:void 0),_.Kw({bufferSize:1,Vb:!0}));this.Ca=this.Aa.pipe(_.q(szo),_.Hw(),_.uu(()=>this.oa.pipe(_.q(()=>!0),_.tu(!1))));this.Da=_.$t([this.Aa,this.Sa.yk.pipe(_.ju(()=>_.p(void 0)),_.tu(void 0)),this.Ca]).pipe(_.q(([a,b,c])=>{if(!c&&(!b||b.Lm)&&a&&!a.Qh){var d=
(a=(d=a.response.draft)==null?void 0:d.sEc)&&_.JYh(a);if((d==null?void 0:d.variant)==="overlay"&&(d.veId!==355309||!this.Ba.cE()))return d}}))}Sd(){this.oa.next()}jc(){this.oa.complete()}};_.g$h.Fa=function(a){return new (a||_.g$h)};_.g$h.ob=_.Mw({token:_.g$h,kb:_.g$h.Fa,tb:"root"});
_.Tc();
}catch(e){_._DumpException(e)}
}).call(this,this.default_BardChatUi);
// Google Inc.
