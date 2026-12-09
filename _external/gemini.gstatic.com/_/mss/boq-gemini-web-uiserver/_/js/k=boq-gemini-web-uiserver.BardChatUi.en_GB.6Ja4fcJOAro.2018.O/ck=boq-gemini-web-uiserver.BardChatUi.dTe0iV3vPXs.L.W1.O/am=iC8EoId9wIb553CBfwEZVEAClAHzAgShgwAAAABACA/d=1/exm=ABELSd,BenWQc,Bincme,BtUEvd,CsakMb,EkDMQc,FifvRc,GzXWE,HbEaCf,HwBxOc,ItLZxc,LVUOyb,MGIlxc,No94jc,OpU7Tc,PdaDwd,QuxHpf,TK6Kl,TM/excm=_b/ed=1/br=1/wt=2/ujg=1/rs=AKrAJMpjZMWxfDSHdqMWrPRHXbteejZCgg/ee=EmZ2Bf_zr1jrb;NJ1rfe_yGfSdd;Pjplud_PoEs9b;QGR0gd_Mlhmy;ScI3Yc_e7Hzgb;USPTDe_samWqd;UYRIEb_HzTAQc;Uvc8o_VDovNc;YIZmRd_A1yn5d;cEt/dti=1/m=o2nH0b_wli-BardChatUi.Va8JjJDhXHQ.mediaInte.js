"use strict";this.default_BardChatUi=this.default_BardChatUi||{};(function(_){var window=this;
try{
_.Sc("o2nH0b");
var p8m=function(a){m8m(a);var b=a.el.parentElement;b&&(a.oa=n8m(a),o8m(a,a.oa),a.Ig=a.qx.create(c=>{if(a.enabled)for(let d of c)if(d.target===b){let e,f,g;c=(g=(e=d.contentBoxSize)==null?void 0:(f=e[0])==null?void 0:f.blockSize)!=null?g:d.contentRect.height;c!==a.oa&&(a.oa=c,o8m(a,c))}}),a.Ig.observe(b))},m8m=function(a){var b;(b=a.Ig)==null||b.disconnect();a.Ig=void 0;a.oa=void 0},q8m=function(a){a.Ca=!1;a.renderer.lXa(a.el,"minHeight")},o8m=function(a,b){var c=a.el.parentElement;if(b!=null&&c&&
(b=Math.max(0,b-a.padding),a.Ca||!(a.el.offsetHeight>=b))){var d=c.offsetHeight;a.renderer.setStyle(a.el,"minHeight",`${b}px`);c.offsetHeight!==d?(q8m(a),a.oa=n8m(a)):a.Ca=!0}},n8m=function(a){if(a=a.el.parentElement){var b=window.getComputedStyle(a),c=Number(b.paddingTop.replace("px",""))||0;b=Number(b.paddingBottom.replace("px",""))||0;return a.offsetHeight-c-b}};
_.Bad=class{get enabled(){return this.Ba}set enabled(a){a!==this.Ba&&((this.Ba=a)?this.Aa&&p8m(this):(m8m(this),q8m(this)))}get padding(){return this.Da}set padding(a){this.Da=a;if(this.enabled&&this.Aa){let b;o8m(this,(b=this.oa)!=null?b:n8m(this))}}constructor(){this.renderer=_.r(_.Oy);this.qx=_.r(_.nE);this.Ba=this.Aa=this.Ca=!1;this.Da=20;this.el=_.r(_.wx).Ra}yg(){this.Aa=!0;this.enabled&&p8m(this)}jc(){m8m(this)}};_.Bad.Fa=function(a){return new (a||_.Bad)};
_.Bad.Wd=_.tx({type:_.Bad,Ta:[["","minHeightToParent",""]],inputs:{enabled:[0,"minHeightToParent","enabled"],padding:"padding"}});
_.Tc();
}catch(e){_._DumpException(e)}
}).call(this,this.default_BardChatUi);
// Google Inc.
