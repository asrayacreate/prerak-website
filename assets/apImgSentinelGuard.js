
(function(){"use strict";
var MARKS=["__PRK_IMG_IDB__","_IMGSENT"];
var FB_IMG="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f2347"/><stop offset=".55" stop-color="#1a3a6e"/><stop offset="1" stop-color="#274b85"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><circle cx="400" cy="205" r="72" fill="none" stroke="#d4a64a" stroke-width="3" opacity=".9"/><text x="400" y="232" font-family="Georgia,serif" font-size="80" fill="#d4a64a" text-anchor="middle" font-weight="bold">P</text><text x="400" y="326" font-family="Arial,sans-serif" font-size="34" letter-spacing="10" fill="#f5ede0" text-anchor="middle" font-weight="bold">PRERAK</text><text x="400" y="358" font-family="Arial,sans-serif" font-size="15" letter-spacing="3" fill="rgba(245,237,224,.55)" text-anchor="middle">MULTIPURPOSE</text></svg>');
var FB_BG="linear-gradient(135deg,#0f2347 0%,#1a3a6e 55%,#274b85 100%)";
function hasMark(s){return typeof s==="string"&&(s.indexOf("PRK_IMG_IDB")>-1||s.indexOf("_IMGSENT")>-1)}
function isMarkVal(v){if(typeof v!=="string")return false;for(var i=0;i<MARKS.length;i++){if(v===MARKS[i]||v.indexOf(MARKS[i])===0)return true}return false}
function fixImg(el){try{
  if(el.getAttribute("data-prk-fb"))return;
  var s=el.getAttribute("src")||"";
  if(hasMark(s)){el.setAttribute("data-prk-fb","1");el.setAttribute("src",FB_IMG);if(!el.style.objectFit)el.style.objectFit="cover";el.style.background=FB_BG}
  var ss=el.getAttribute("srcset");if(ss&&hasMark(ss))el.removeAttribute("srcset");
}catch(e){}}
function fixStyleEl(el){try{
  var st=el.getAttribute("style")||"";
  if(hasMark(st)){el.style.backgroundImage=FB_BG}
}catch(e){}}
var _swBusy=false;
function sweep(){if(_swBusy)return;_swBusy=true;try{
  var imgs=document.querySelectorAll('img[src*="PRK_IMG_IDB"],img[src*="_IMGSENT"],img[srcset*="PRK_IMG_IDB"],img[srcset*="_IMGSENT"]');
  for(var i=0;i<imgs.length;i++)fixImg(imgs[i]);
  var sty=document.querySelectorAll('[style*="PRK_IMG_IDB"],[style*="_IMGSENT"]');
  for(var k=0;k<sty.length;k++)fixStyleEl(sty[k]);
  var vids=document.querySelectorAll('video[poster*="PRK_IMG_IDB"],video[poster*="_IMGSENT"]');
  for(var m=0;m<vids.length;m++){try{vids[m].removeAttribute("poster")}catch(e){}}
}catch(e){}_swBusy=false}
var _swT=null;function sweepSoon(){if(_swT)return;_swT=setTimeout(function(){_swT=null;sweep()},120)}
function sanitizeD(){try{
  if(typeof D!=="object"||!D)return 0;
  var n=0,seen=[];
  (function walk(o,depth){
    if(!o||typeof o!=="object"||depth>6||seen.indexOf(o)>-1)return;seen.push(o);
    if(Array.isArray(o)){for(var i=0;i<o.length;i++){var v=o[i];if(isMarkVal(v)){o[i]=FB_IMG;n++}else if(v&&typeof v==="object")walk(v,depth+1)}return}
    var ks=Object.keys(o);
    for(var j=0;j<ks.length;j++){var k=ks[j],vv=o[k];if(isMarkVal(vv)){o[k]=FB_IMG;n++}else if(vv&&typeof vv==="object")walk(vv,depth+1)}
  })(D,0);
  return n;
}catch(e){return 0}}
function rerender(){
  try{if(typeof prkLiveRefresh==="function"){prkLiveRefresh();return}}catch(e){}
  try{if(typeof renderSections==="function"){renderSections();return}}catch(e){}
  var fns=["renderServices","renderProjects","renderTestimonials","renderTeam","renderSite","applyLogo"];
  for(var i=0;i<fns.length;i++){try{if(typeof window[fns[i]]==="function")window[fns[i]]()}catch(e){}}
}
function dataPass(){if(!window.__prkHydrateSettled)return;var n=sanitizeD();if(n>0){rerender();try{console.info("[PRERAK] "+n+" stale image placeholder(s) replaced with branded fallback")}catch(e){}}sweep()}
document.addEventListener("error",function(ev){try{var t=ev.target;if(t&&t.tagName==="IMG"&&hasMark(t.getAttribute("src")||""))fixImg(t)}catch(e){}},true);
try{
  var mo=new MutationObserver(function(muts){for(var i=0;i<muts.length;i++){var m=muts[i];
    if(m.type==="attributes"){var t=m.target,v=(t.getAttribute&&t.getAttribute(m.attributeName))||"";if(hasMark(v)){sweepSoon();return}}
    else if(m.addedNodes&&m.addedNodes.length){sweepSoon();return}}});
  mo.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["src","style","poster","srcset"]});
}catch(e){}
function earlyBoot(){sweep();setTimeout(sweep,600);setTimeout(sweep,1500);setTimeout(sweep,2800)}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",earlyBoot)}else{earlyBoot()}
setTimeout(sweep,300);
setTimeout(dataPass,5000);setTimeout(dataPass,9000);setTimeout(dataPass,16000);setTimeout(dataPass,34000);setTimeout(dataPass,52000);
setInterval(sweep,12000);
})();
