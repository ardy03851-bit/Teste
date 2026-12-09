"use strict";this.default_BardChatUi=this.default_BardChatUi||{};(function(_){var window=this;
try{
_.Sc("v9r4Te");
_.oRe=class{constructor(){this.Fb=_.r(_.FG);this.wb=_.r(_.fH);this.jf=_.r(_.gL);this.yb=_.r(_.zx);this.Ga=_.r(_.vA);this.window=_.r(_.AB);this.La=_.r(_.Cx);this.isEeaUser=this.Ga.Ha(_.IUb);var a,b;this.dataLayer=(b=(a=this.window)==null?void 0:a.dataLayer)!=null?b:[]}Aa(){_.$t([this.wb.kM(),this.wb.Uv(),this.jf.Tia()]).pipe(_.tB(this.La)).subscribe(([a,b,c])=>{var d=this.Fb.OC.snapshot.root.firstChild;d&&this.dataLayer.push({event:"custom_pageview",pageTitle:d.title,signedIn:a!=="UNAUTHENTICATED"?
"yes":"no",isU18:b?"yes":"no",userOnboardingStatus:a,url:this.Fb.url,isTier1UserOrHigher:c?"yes":"no",isEeaUser:this.isEeaUser?"yes":"no"})})}oa(){this.yb.get(_.ME).Rla.pipe(_.tB(this.La),_.hu(a=>a!==0),_.Hw()).subscribe(a=>{this.dataLayer.push({event:"current_conversation_mode",conversationMode:a})})}};_.oRe.Fa=function(a){return new (a||_.oRe)};_.oRe.ob=_.Mw({token:_.oRe,kb:_.oRe.Fa,tb:"root"});
_.Tc();
}catch(e){_._DumpException(e)}
}).call(this,this.default_BardChatUi);
// Google Inc.
