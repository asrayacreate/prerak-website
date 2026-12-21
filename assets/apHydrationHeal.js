
(function(){"use strict";
/* HYDRATION HEALER: makes image restore deterministic & order-independent.
   Reads the IndexedDB snapshot itself, then (repeatedly, for a while) restores ANY image field
   whose current value is a placeholder token, a known branded-fallback, or "" — from the IDB
   truth — and auto re-renders. Defeats all boot-order races (IDB vs Firestore vs cleanup). */
var CFG=(window.__PRK_HEAL_CFG&&typeof window.__PRK_HEAL_CFG==="object")?window.__PRK_HEAL_CFG:{};
var FAST=CFG.fast||700,FAST_FOR=CFG.fastFor||45000,SLOW=CFG.slow||5000,SLOW_UNTIL=CFG.slowUntil||180000,SETTLE_AT=CFG.settleAt||30000,QUIET_TICKS=CFG.quietTicks||3;
var T1="__PRK_IMG_IDB__",T2="_IMGSENT";
var MYFB=("data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f2347"/><stop offset=".55" stop-color="#1a3a6e"/><stop offset="1" stop-color="#274b85"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><circle cx="400" cy="205" r="72" fill="none" stroke="#d4a64a" stroke-width="3" opacity=".9"/><text x="400" y="232" font-family="Georgia,serif" font-size="80" fill="#d4a64a" text-anchor="middle" font-weight="bold">P</text><text x="400" y="326" font-family="Arial,sans-serif" font-size="34" letter-spacing="10" fill="#f5ede0" text-anchor="middle" font-weight="bold">PRERAK</text><text x="400" y="358" font-family="Arial,sans-serif" font-size="15" letter-spacing="3" fill="rgba(245,237,224,.55)" text-anchor="middle">MULTIPURPOSE</text></svg>')).replace(/\(/g,"%28").replace(/\)/g,"%29");
var UFB;
function userFB(){if(UFB!==undefined)return UFB;try{if(typeof _imgFB!=="function")return null;var v=_imgFB("\u0000x");UFB=(typeof v==="string"&&v.indexOf("data:image/")===0)?v:null}catch(e){UFB=null}return UFB}
function isHealable(v){if(typeof v!=="string")return false;
  if(v===T1||v===T2||v.indexOf(T1)===0||v.indexOf(T2)===0)return true;
  if(v==="")return true;
  if(v===MYFB)return true;
  var u=userFB();if(u&&v===u)return true;
  return false}
var IDBMAP=null,mapReady=false,healsTotal=0,quiet=0,started=Date.now();
function roots(){var r=[];try{if(typeof D==="object"&&D)r.push(["D",D])}catch(e){}
try{if(typeof SVCS!=="undefined"&&SVCS)r.push(["SVCS",SVCS])}catch(e){}
try{if(typeof PROJS!=="undefined"&&PROJS)r.push(["PROJS",PROJS])}catch(e){}return r}
function srcFor(name){if(!IDBMAP)return null;if(name==="D")return IDBMAP;if(name==="SVCS")return IDBMAP.services;if(name==="PROJS")return IDBMAP.projects;return null}
function heal(){var n=0;if(!mapReady||!IDBMAP)return 0;
  roots().forEach(function(pair){
    (function walk(d,s,depth){
      if(!d||!s||typeof d!=="object"||typeof s!=="object"||depth>7)return;
      if(Array.isArray(d)){
        for(var i=0;i<d.length;i++){var sv=null;
          if(d[i]&&d[i].id!=null&&Array.isArray(s)){for(var q=0;q<s.length;q++){if(s[q]&&s[q].id===d[i].id){sv=s[q];break}}}
          if(sv==null&&Array.isArray(s))sv=s[i];
          if(typeof d[i]==="string"){if(isHealable(d[i])&&typeof sv==="string"&&sv.search(/^(?:data:image\/|img\/)/)===0&&sv!==d[i]){d[i]=sv;n++}}
          else walk(d[i],sv,depth+1)}
        return}
      var ks;try{ks=Object.keys(d)}catch(e){return}
      for(var j=0;j<ks.length;j++){var k=ks[j],dv,sv2;try{dv=d[k];sv2=s[k]}catch(e){continue}
        if(typeof dv==="string"){if(isHealable(dv)&&typeof sv2==="string"&&sv2.search(/^(?:data:image\/|img\/)/)===0&&sv2!==dv){try{d[k]=sv2;n++}catch(e){}}}
        else if(dv&&typeof dv==="object")walk(dv,sv2,depth+1)}
    })(pair[1],srcFor(pair[0]),0)});
  return n}
var rrT=null;
function rerender(){if(rrT)return;rrT=setTimeout(function(){rrT=null;
  var did=false;
  try{if(typeof prkLiveRefresh==="function"){prkLiveRefresh();did=true}}catch(e){}
  if(!did){try{if(typeof renderSite==="function"){renderSite()}}catch(e){}}
  var fns=did?["initHero","applyHeroStats","applyHeroText"]:["renderServices","renderProjects","renderImgMgr","applyLogo","initHero","renderVC11","renderVCSection","applyHeroStats","applyHeroText"];
  for(var i=0;i<fns.length;i++){try{if(typeof window[fns[i]]==="function")window[fns[i]]()}catch(e){}}
},250)}
function tick(){try{
  var n=heal();
  if(n>0){healsTotal+=n;quiet=0;rerender();
    try{console.info("[PRERAK] hydration-heal: "+n+" image(s) restored from IndexedDB")}catch(e){}}
  else{quiet++}
  var age=Date.now()-started;
  if(!window.__prkHydrateSettled&&mapReady&&(age>=SETTLE_AT||(age>=8000&&quiet>=QUIET_TICKS))){
    window.__prkHydrateSettled=true;
    try{console.info("[PRERAK] hydration settled ("+healsTotal+" total image heal(s))")}catch(e){}}
}catch(e){}}
function boot(){
  (function readMap(attempt){
    try{
      if(typeof _idbLoad!=="function"){if(attempt<20){setTimeout(function(){readMap(attempt+1)},400)}else{mapReady=true}return}
      Promise.resolve(_idbLoad()).then(function(json){
        try{if(json)IDBMAP=JSON.parse(json)}catch(e){}
        mapReady=true;tick();
      }).catch(function(){mapReady=true});
    }catch(e){mapReady=true}
  })(0);
  var t1=setInterval(tick,FAST);
  setTimeout(function(){clearInterval(t1);
    var t2=setInterval(tick,SLOW);
    setTimeout(function(){clearInterval(t2);IDBMAP=null},Math.max(1000,SLOW_UNTIL-FAST_FOR));
  },FAST_FOR);
}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot)}else{boot()}
})();
