
(function(){try{
  /* कुनै अदृश्य overlay ले event खाए पनि: capture-phase मा coordinates हेरेर सिधै खोल्ने */
  function inRect(x,y,el,pad){if(!el)return false;var r=el.getBoundingClientRect();if(!r.width&&!r.height)return false;pad=pad||0;
    return x>=r.left-pad&&x<=r.right+pad&&y>=r.top-pad&&y<=r.bottom+pad}
  function moreToggle(force){try{var w=document.getElementById("prkFabWrap"),b=document.getElementById("prkMoreB");if(!w)return;
    var open=(typeof force==="boolean")?force:!w.classList.contains("open");
    w.classList.toggle("open",open);
    try{document.body.classList.toggle("prkMoreOpen",open)}catch(e2){}
    if(b)b.setAttribute("aria-expanded",open?"true":"false")}catch(e){}}
  function infoOpen(){try{var p=document.getElementById("prkITPanel");if(p)p.classList.add("open")}catch(e){}}
  function chatOpen(){try{
    if(window.__prkAiUserClosed&&Date.now()-window.__prkAiUserClosed<30000)return;
    var p=document.getElementById("prkAiPanel");
    if(p&&!p.classList.contains("open")&&typeof window.prkAiToggle==="function")window.prkAiToggle(true)}catch(e){}}
  /* ✕ ले बन्द गरेपछि ३० सेकेन्ड proximity-reopen नगर्ने */
  function wrapToggle(){try{var _t=window.prkAiToggle;
    if(typeof _t==="function"&&!_t.__prkWrapped){
      var w2=function(v){if(v===false){window.__prkAiUserClosed=Date.now()}return _t.apply(this,arguments)};
      w2.__prkWrapped=true;window.prkAiToggle=w2}}catch(e){}}
  wrapToggle();window.addEventListener("load",wrapToggle);setTimeout(wrapToggle,1500);
  /* CLICK router — capture-phase, छेक्न असम्भव */
  document.addEventListener("click",function(e){try{
    var x=e.clientX,y=e.clientY;if(x==null)return;
    /* z32: एकै tap लाई दुई handler ले नसमातून् — router नै एकमात्र मालिक (mobile-fix) */
    var more=document.getElementById("prkMoreB");
    if(inRect(x,y,more,2)){e.preventDefault();e.stopPropagation();moreToggle();return}
    var it=document.getElementById("prkIT");
    if(inRect(x,y,it,2)){e.preventDefault();e.stopPropagation();infoOpen();return}
    var fab=document.getElementById("prkAiFab");
    if(inRect(x,y,fab,2)){e.preventDefault();e.stopPropagation();
      var p=document.getElementById("prkAiPanel");
      if(p&&!p.classList.contains("open")&&typeof window.prkAiToggle==="function")window.prkAiToggle(true);
      return}
    /* original थप-बटन थिचेपछि menu आफैं बन्द */
    var t=e.target&&e.target.closest?e.target.closest("#pcm-b3,#pcm-b4,#pcm-b5,#pcm-b6,#mobile-theme-btn"):null;
    if(t){setTimeout(function(){moreToggle(false)},80)}
  }catch(err){}},true);
  /* NEAR-mouse router — ⋯ नजिक → menu; 💬 नजिक → chat popout */
  var _pm=0;
  document.addEventListener("pointermove",function(e){try{
    /* z33: touch-औंलाको pointermove ले proximity नचलाओस् (tap सँग जुधेर बन्द गर्थ्यो) */
    var isMouse=e.pointerType?(e.pointerType==="mouse"):(window.matchMedia&&matchMedia("(hover: hover)").matches);
    if(!isMouse)return;
    var now=Date.now();if(now-_pm<140)return;_pm=now;
    var x=e.clientX,y=e.clientY;
    var more=document.getElementById("prkMoreB"),w=document.getElementById("prkFabWrap");
    if(more&&w&&!w.classList.contains("open")&&inRect(x,y,more,26)){moreToggle(true)}
    var fab=document.getElementById("prkAiFab");
    if(fab&&inRect(x,y,fab,30)){chatOpen()}
  }catch(err){}},true);
}catch(e){}})();
