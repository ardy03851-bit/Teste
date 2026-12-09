"use strict";this.default_BardChatUi=this.default_BardChatUi||{};(function(_){var window=this;
try{
_.Sc("y3kiEd");
var Rgo=function(a){return a===void 0?!1:_.DM(a)||a===58},Sgo=new _.rz(_.wYj);_.M2.prototype.xrc=_.da(1468,function(a){return _.cu(()=>{var b=new _.VMc;(a==null?void 0:a.surface)!==void 0&&_.Hg(b,1,a.surface);(a==null?void 0:a.trigger)!==void 0&&_.Hg(b,2,a.trigger);return this.rc.Ie(Sgo.getInstance(b))}).pipe(_.q(()=>{}))});_.N2.prototype.xrc=_.da(1467,function(a){return this.oa.xrc(a).pipe(_.ju(()=>_.p(void 0)))});
_.i$h=class{constructor(){this.Sa=_.r(_.ME);this.Ga=_.r(_.vA);this.Ba=_.r(_.Cx);this.Aa=_.r(_.N2);this.oa=new Set}stop(){for(let a of[...this.oa])a.unsubscribe();this.oa.clear()}start(a){var b=new _.Lt;if(!this.Ga.Ha(_.HOc))return b;this.oa.add(b);b.add(()=>{this.oa.delete(b)});var c,d=(c=a.La)!=null?c:this.Ba;d.Fc(()=>{b.unsubscribe()});var e=!1,f=void 0;b.add(this.Sa.currentConversationIdObs.pipe(_.Hw(),_.tB(d)).subscribe(h=>{h=h!=null?h:"";var m;((m=f)!=null?m:"")!==""&&h===""&&(e=!1);f=h}));c=
a.Dpa.pipe(_.hu(h=>h.trim()!==""),_.q(()=>"KEYSTROKE"));var g=this.Sa.oh.pipe(_.Hw(),_.Iw(),_.hu(([h,m])=>!Rgo(h)&&Rgo(m)),_.q(()=>"MODE_SWITCH"));b.add(_.gu(c,g).pipe(_.yu(_.$t([this.Sa.currentConversationIdObs,this.Sa.Dj,this.Sa.oh,a.Uk])),_.hu(([,[h,m,t,u]])=>{if((h!=null?h:"")!=="")return!1;var x,z;h=(z=(x=a.M5)==null?void 0:x.call(a))!=null?z:t;var C,G;t=Rgo(h)||((G=(C=a.Oia)==null?void 0:C.call(a))!=null?G:!1);return!(m||u||!t||e)}),_.tB(d)).subscribe(([h])=>{e=!0;var m,t,u=(t=(m=a.Oia)==null?
void 0:m.call(a))!=null&&t?"REMY_SURFACE":"MAIN_CHAT";this.Aa.xrc({surface:u,trigger:h}).pipe(_.nu(1),_.ju(()=>_.Qt)).subscribe()}));return b}};_.i$h.Fa=function(a){return new (a||_.i$h)};_.i$h.ob=_.Mw({token:_.i$h,kb:_.i$h.Fa,tb:"root"});
_.Tc();
}catch(e){_._DumpException(e)}
}).call(this,this.default_BardChatUi);
// Google Inc.
