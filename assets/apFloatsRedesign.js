
(function(){try{
  function build(){try{
    if(document.getElementById("prkFabWrap"))return;
    var WA_SVG='<svg viewBox="0 0 24 24" width="27" height="27" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.5 7.5 0 0 1-1.4-1.7c-.1-.3 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5v-.5c0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.6-.4z"/></svg>';
    var wrap=document.createElement("div");wrap.id="prkFabWrap";
    wrap.innerHTML=
      '<div id="prkMoreMenu" role="menu" aria-label="More contact options">'
      +'<div class="prkMini"><span class="lb">Projects &middot; कामहरू</span><button class="ic" type="button" data-t="pcm-b6" data-tip="Projects &middot; कामहरू" aria-label="Projects section">🖼️</button></div>'
      +'<div class="prkMini"><span class="lb">Messenger</span><button class="ic" type="button" data-t="pcm-b5" data-tip="Messenger" aria-label="Facebook Messenger">💬</button></div>'
      +'<div class="prkMini"><span class="lb">Email &middot; इमेल</span><button class="ic" type="button" data-t="pcm-b4" data-tip="Email &middot; इमेल" aria-label="Email inquiry">✉️</button></div>'
      +'<div class="prkMini"><span class="lb">Services &middot; सेवाहरू</span><button class="ic" type="button" data-t="pcm-b3" data-tip="Services &middot; सेवाहरू" aria-label="Services section">🏢</button></div>'
      +'<div class="prkMini"><span class="lb">Theme &middot; थिम</span><button class="ic" type="button" data-t="mobile-theme-btn" data-tip="Theme &middot; थिम" aria-label="Switch theme">🌓</button></div>'
      +'</div>'
      +'<button id="prkMoreB" class="prkFabBtn" type="button" data-tip="थप विकल्प &middot; More" aria-label="More options &middot; थप विकल्प" aria-expanded="false">⋯</button>'
      +'<button id="prkWaB" class="prkFabBtn" type="button" data-t="pcm-b2" data-tip="WhatsApp" aria-label="Chat on WhatsApp">'+WA_SVG+'</button>'
      +'<button id="prkCallB" class="prkFabBtn" type="button" data-t="pcm-b1" data-tip="Call &middot; फोन" aria-label="Call PRERAK">📞</button>';
    document.body.appendChild(wrap);
    var moreB=document.getElementById("prkMoreB");
    function closeMenu(){wrap.classList.remove("open");try{document.body.classList.remove("prkMoreOpen")}catch(e){}try{moreB.setAttribute("aria-expanded","false")}catch(e){}}
    wrap.addEventListener("click",function(ev){
      var b=ev.target.closest?ev.target.closest("[data-t]"):null;
      if(b){var t=document.getElementById(b.getAttribute("data-t"));
        closeMenu();
        if(t){try{t.click()}catch(e){}}
        return}
      if(ev.target.closest&&ev.target.closest("#prkMoreB")){
        ev.stopPropagation();
        var open=wrap.classList.toggle("open");
        try{document.body.classList.toggle("prkMoreOpen",open)}catch(e){}
        try{moreB.setAttribute("aria-expanded",open?"true":"false")}catch(e){}}
    });
    document.addEventListener("click",function(ev){
      if(wrap.classList.contains("open")&&!(ev.target.closest&&ev.target.closest("#prkFabWrap")))closeMenu();
    });
    document.addEventListener("keydown",function(ev){if(ev.key==="Escape")closeMenu()});
  }catch(e){}}
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",build)}else{build()}
}catch(e){}})();
