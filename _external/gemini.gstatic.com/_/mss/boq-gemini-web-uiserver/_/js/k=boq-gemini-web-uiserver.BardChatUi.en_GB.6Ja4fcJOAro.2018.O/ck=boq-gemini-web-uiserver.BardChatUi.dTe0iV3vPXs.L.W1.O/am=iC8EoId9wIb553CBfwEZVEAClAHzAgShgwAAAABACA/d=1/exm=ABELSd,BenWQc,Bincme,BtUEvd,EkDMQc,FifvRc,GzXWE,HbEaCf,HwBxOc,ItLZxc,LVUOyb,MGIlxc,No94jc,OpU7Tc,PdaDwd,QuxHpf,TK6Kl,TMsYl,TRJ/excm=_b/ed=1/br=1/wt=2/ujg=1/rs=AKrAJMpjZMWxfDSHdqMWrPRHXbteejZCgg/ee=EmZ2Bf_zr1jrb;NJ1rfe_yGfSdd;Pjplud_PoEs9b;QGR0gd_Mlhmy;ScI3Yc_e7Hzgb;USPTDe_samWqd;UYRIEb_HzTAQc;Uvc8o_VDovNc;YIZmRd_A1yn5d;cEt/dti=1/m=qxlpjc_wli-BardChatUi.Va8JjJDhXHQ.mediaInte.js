"use strict";this.default_BardChatUi=this.default_BardChatUi||{};(function(_){var window=this;
try{
_.Sc("qxlpjc");
_.xB=class{constructor(){this.Aa=_.oy(new Map);this.Ba=_.oy(new Set);this.oa=_.oy();this.Ph=_.oy();this.Da=_.oy(new Set);this.isDismissed=_.oy(!1);this.Pa=_.W(()=>{var a=this.Aa(),b=this.Ba(),c=this.Ph();c=c?this.Da().has(c):!1;c=this.isDismissed()||c;return a.size>0&&b.size===0&&!c});this.Ca=_.wB(this.Pa);this.Ka=_.W(()=>{var a=this.oa();if(a)return this.Aa().get(a)});this.Ia=_.wB(this.Ka)}Ea(a){this.Ph.set(a)}Ma(){return this.oa()}Sd(a){var b=a||this.Ph();b?this.Da.update(c=>{c=new Set(c);c.add(b);
return c}):this.isDismissed.set(!0)}reset(){this.Aa.set(new Map);this.Ba.set(new Set);this.oa.set(void 0);this.isDismissed.set(!1)}};_.xB.Fa=function(a){return new (a||_.xB)};_.xB.ob=_.Mw({token:_.xB,kb:_.xB.Fa,tb:"root"});
_.Tc();
}catch(e){_._DumpException(e)}
}).call(this,this.default_BardChatUi);
// Google Inc.
