
(function(){"use strict";
/* Binds the hero mini-stats strip (.hsts .hst) — previously hardcoded — to the SAME admin
   Stats fields (D.hero.s1..s4) that drive the lower stats section. Also supports hiding a
   stat everywhere by setting its number to "-" in admin. */
function upd(){try{
  var h=(typeof D==="object"&&D&&D.hero)?D.hero:{};
  var hosts=document.querySelectorAll(".hero .hsts .hst, #home .hsts .hst");
  for(var i=0;i<hosts.length&&i<4;i++){
    var k="s"+(i+1),v=h[k+"n"],le=h[k+"l"],ln=h[k+"ln"],card=hosts[i];
    if(v==="-"){card.style.display="none";continue}
    if(card.style.display==="none")card.style.display="";
    var nEl=card.querySelector(".n");
    if(nEl&&v!=null&&v!==""){
      nEl.textContent=v;
      var im=String(v).match(/^\s*(\d+)(?:\s*[^\d.].*)?$/);
      if(im&&String(v).indexOf(".")===-1){nEl.setAttribute("data-count",im[1])}
      else{nEl.removeAttribute("data-count")}
      nEl._anim=true;
    }
    var enEl=card.querySelector(".l.en"),neEl=card.querySelector(".l.ne");
    if(enEl&&le!=null&&le!=="")enEl.textContent=le;
    if(neEl&&ln!=null&&ln!=="")neEl.textContent=ln;
  }
  var sec=document.querySelectorAll(".stats-sec .stg[data-stat]");
  for(var j=0;j<sec.length;j++){var kk=sec[j].getAttribute("data-stat"),vv=h[kk+"n"];
    if(vv==="-"){sec[j].style.display="none"}
    else if(sec[j].style.display==="none"){sec[j].style.display=""}}
}catch(e){}}
window.__prkStripUpd=upd;
function install(){try{
  if(window.__prkStripBound)return true;
  if(typeof window.__origApplyHeroStats==="function"){
    var real=window.__origApplyHeroStats;
    if(!real.__strip){var ext=function(){var r;try{r=real.apply(this,arguments)}catch(e){}upd();return r};ext.__strip=true;window.__origApplyHeroStats=ext}
    window.__prkStripBound=true;upd();try{if(typeof window.applyHeroStats==="function")window.applyHeroStats()}catch(e){}return true;
  }
  if(typeof window.applyHeroStats==="function"&&!window.applyHeroStats.__strip2){
    var f=window.applyHeroStats;
    var w2=function(){var r;try{r=f.apply(this,arguments)}catch(e){}upd();return r};
    w2.__strip2=true;window.applyHeroStats=w2;window.__prkStripBound=true;upd();try{w2()}catch(e){}return true;
  }
}catch(e){}
return false}
var tries=0,t=setInterval(function(){tries++;if(install()||tries>45)clearInterval(t)},400);
/* watchdog: no counter may stay at "0+" — whatever killed its animation */
function ctrGuard(){try{
  document.querySelectorAll("[data-count]").forEach(function(el){
    var txt=(el.textContent||"").trim();
    if(!/^0\+?$/.test(txt))return;               // already fine / animating
    var tgt=parseInt(el.getAttribute("data-count"),10);
    if(isNaN(tgt))return;
    if(!el.__prkKick&&!el._anim&&typeof window.animCtr==="function"){el.__prkKick=1;try{window.animCtr(el);return}catch(e){}}
    // second pass (or _anim was pre-flagged): hard-set the real value
    var suf=el.getAttribute("data-suffix")||(txt.indexOf("+")>-1?"+":"");
    el.textContent=String(tgt)+suf;el._anim=true;
  });
}catch(e){}}
var gN=0,gT=setInterval(function(){gN++;ctrGuard();if(gN>30)clearInterval(gT)},700);
setTimeout(ctrGuard,2200);
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",function(){setTimeout(install,300)})}
})();
