"use strict";this.default_BardChatUi=this.default_BardChatUi||{};(function(_){var window=this;
try{
_.Sc("xy0Mif");
var y4n=function(a,b){if(!_.x4n(a.Ga)||b<=0||a.Ka>0&&a.Ia>=a.Ka)return!1;var c=a.Qa;return b<c?!1:b===c?!0:(b-c)%Math.max(a.Pa,1)===0};
_.iPg=class{constructor(){this.Sa=_.r(_.ME);this.dialog=_.r(_.sK);this.Ga=_.r(_.vA);this.Rq=_.r(_.uA);this.Wb=_.r(_.HL);this.Mb=_.r(_.YK);this.xd=_.Ke(_.Je("Lz8rbb"),!1);var a;this.oa=(a=this.Ga.Ha(_.kTc))!=null?a:1;var b;this.Ba=(b=this.Ga.Ha(_.jTc))!=null?b:2;var c;this.Ea=(c=this.Ga.Ha(_.pTc))!=null?c:0;this.Da=0;this.Aa=-1;this.Ca=this.xd?_.p(!1):_.$t([this.Mb.Bm,this.Sa.yf,this.Wb.oa.pipe(_.q(()=>this.Wb.Ba()),_.Hw())]).pipe(_.q(([g,h,m])=>{if(!m)return!1;var t;this.xd||g<0||this.Ea>0&&this.Da>=
this.Ea||y4n(this,g)?g=!1:((m=g===this.oa||g>this.oa&&this.Ba>0&&(g-this.oa)%this.Ba===0)&&g!==this.Aa&&(this.Da++,this.Aa=g),g=m);return g||((t=h==null?void 0:h.response.CTg)!=null?t:!1)}));var d;this.Qa=(d=this.Ga.Ha(_.rTc))!=null?d:3;var e;this.Pa=(e=this.Ga.Ha(_.qTc))!=null?e:0;var f;this.Ka=(f=this.Ga.Ha(_.sTc))!=null?f:1;this.Ia=0}Ma(a){var b=this.Mb.Da.getValue();!this.xd&&y4n(this,b)?(this.Ia++,this.showDialog(a)):a()}showDialog(a){(0,_.xc)("e15L6e").then(()=>{this.dialog.open(_.Tfe,{data:{},
xe:"signed-out-wall-dialog"}).ue().pipe(_.nu(1)).subscribe(b=>{b&&b!=="cancel"||a()})})}};_.iPg.Fa=function(a){return new (a||_.iPg)};_.iPg.ob=_.Mw({token:_.iPg,kb:_.iPg.Fa,tb:"root"});
_.Tc();
}catch(e){_._DumpException(e)}
}).call(this,this.default_BardChatUi);
// Google Inc.
