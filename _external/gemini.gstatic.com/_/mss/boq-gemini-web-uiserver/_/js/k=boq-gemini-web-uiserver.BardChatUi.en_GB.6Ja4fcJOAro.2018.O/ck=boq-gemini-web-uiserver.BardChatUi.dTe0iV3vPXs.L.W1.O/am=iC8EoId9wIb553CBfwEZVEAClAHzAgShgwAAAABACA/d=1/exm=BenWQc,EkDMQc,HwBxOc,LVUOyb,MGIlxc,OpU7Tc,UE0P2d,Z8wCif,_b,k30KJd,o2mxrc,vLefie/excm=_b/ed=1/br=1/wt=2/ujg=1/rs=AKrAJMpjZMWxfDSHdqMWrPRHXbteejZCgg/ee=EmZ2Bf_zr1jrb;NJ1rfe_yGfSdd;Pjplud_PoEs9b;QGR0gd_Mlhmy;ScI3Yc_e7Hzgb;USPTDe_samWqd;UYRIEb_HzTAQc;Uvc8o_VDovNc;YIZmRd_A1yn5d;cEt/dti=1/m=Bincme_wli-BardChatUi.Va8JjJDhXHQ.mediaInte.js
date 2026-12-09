"use strict";this.default_BardChatUi=this.default_BardChatUi||{};(function(_){var window=this;
try{
_.Sc("Bincme");
var E7r=function(a,b){var c=_.CH(a.Rd).toString();a.Aa.pipe(_.nu(1)).subscribe(d=>{_.jFm("5295044").LUd({commonConfig:{context:c,helpCenterPath:"/gemini",locale:"en-GB",productData:d},supportContentUrl:b,helpPanelConfig:{helpPanelTheme:a.Zc.jx()?1:0}})})};_.pRe=class{constructor(){this.La=_.r(_.Cx);this.hc=_.r(_.DK);this.yb=_.r(_.zx);this.hc.Ka.pipe(_.tB(this.La)).subscribe(a=>{if(a)switch(a.action){case "learn_more":E7r(this.yb.get(_.f6),a.supportContentUrl);break;case "send_feedback":this.yb.get(_.f6).wLa(6)}})}};
_.pRe.Fa=function(a){return new (a||_.pRe)};_.pRe.ob=_.Mw({token:_.pRe,kb:_.pRe.Fa,tb:"root"});



_.Tc();
}catch(e){_._DumpException(e)}
}).call(this,this.default_BardChatUi);
// Google Inc.
