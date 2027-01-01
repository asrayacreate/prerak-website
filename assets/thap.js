/* थप विवरण v5: दायाँबाट निस्कन्छ, बढीमा आधा स्क्रिन, ५ सेकेन्डभित्र आफैँ जान्छ */
(function(){try{
  var SHOW=4450,AFTER=2000; /* फर्किने .5 सेकेन्डसहित ५ सेकेन्डभित्र; छोएर छोडेपछि कम्तीमा २ सेकेन्ड (ms) */
  function L(e,n){return '<span class="en">'+e+'</span><span class="ne np">'+n+'</span>'}
  function row(h){return '<div class="pirow">'+h+'</div>'}
  function build(){try{
    if(document.getElementById("prkIT")||!document.body)return;
    var D_=(typeof D!=="undefined"&&D)||{},ct=D_.contact||{};
    var p1=String(ct.p1||"9801069733").replace(/[^0-9]/g,""),wa=String(ct.wa||"9779801069733").replace(/[^0-9]/g,"");
    var strip=document.createElement("div");strip.id="prkITStrip";
    var tab=document.createElement("button");tab.id="prkIT";tab.type="button";
    tab.setAttribute("aria-label","थप विवरण · More info");tab.innerHTML='ℹ️<small>थप</small>';
    var pn=document.createElement("div");pn.id="prkITPanel";pn.setAttribute("role","dialog");pn.setAttribute("aria-label","थप विवरण · More info");
    pn.innerHTML='<div class="pibox"><div class="pib">'
      +row(L("Construction &amp; Interior","निर्माण र इन्टेरियर"))
      +row(L("Ten trades, one team","१० सेवा, एउटै टिम"))
      +row(L("Free site visit","निःशुल्क साइट भिजिट"))
      +row('<a class="pi-it" href="#it-solutions">'+L("Software &amp; IT too","सफ्टवेयर र IT पनि")+'</a>')
      +'</div><div class="piacts"><a class="pi-call" href="tel:+977'+p1+'">'+L("Call","फोन")+'</a><a class="pi-wa" href="https://wa.me/'+wa+'" target="_blank" rel="noopener">WhatsApp</a></div>'
      +'<button class="pix" type="button" aria-label="बन्द · Close">✕</button></div>';
    document.body.appendChild(strip);document.body.appendChild(tab);document.body.appendChild(pn);
    var box=pn.querySelector(".pibox"),root=document.documentElement;
    var t=null,left=0,since=0,held=false,openAt=0,near=false,away=null,y0=0,was=false,armed=true;
    function open(){pn.classList.add("open")}
    function close(){pn.classList.remove("open")}
    function run(){clearTimeout(t);held=false;since=Date.now();t=setTimeout(close,left)}
    function hold(){if(held||!was)return;held=true;clearTimeout(t);left=Math.max(0,left-(Date.now()-since))}
    function free(){if(!held||!was)return;left=Math.max(left,AFTER);run()}
    /* खोल्ने काम जसले गरे पनि (tap, mouse, apHitRouter) class फेरिएपछि समय यहीँबाट चल्छ */
    new MutationObserver(function(){
      var on=pn.classList.contains("open");if(on===was)return;was=on;root.classList.toggle("prk-thap",on);
      if(on){openAt=Date.now();y0=window.pageYOffset;left=SHOW;run()}
      else{clearTimeout(t);clearTimeout(away);away=null;held=false;near=false}
    }).observe(pn,{attributes:true,attributeFilter:["class"]});
    [strip,tab].forEach(function(el){
      el.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"&&armed){near=true;open()}});
      el.addEventListener("click",function(e){e.stopPropagation();open()})});
    box.addEventListener("touchstart",hold,{passive:true});
    ["touchend","touchcancel"].forEach(function(n){window.addEventListener(n,free,{passive:true})});
    box.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")hold()});
    box.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse")free()});
    box.addEventListener("focusin",function(e){if(e.target.matches(":focus-visible"))hold()});box.addEventListener("focusout",free);
    pn.addEventListener("click",function(e){if(e.target.closest(".pix")||e.target.closest(".pi-it")){e.stopPropagation();armed=false;close()}});
    /* बाहिर थिच्दा बन्द हुन्छ, र थिचेको कुरा पनि चल्छ */
    document.addEventListener("pointerdown",function(e){if(was&&Date.now()-openAt>600&&!pn.contains(e.target))close()},true);
    window.addEventListener("scroll",function(){if(was&&Math.abs(window.pageYOffset-y0)>120)close()},{passive:true});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
    /* mouse: दायाँ किनार नजिक आउँदा खुल्छ, टाढा गएपछि बन्द */
    var last=0;
    document.addEventListener("pointermove",function(e){
      if(e.pointerType!=="mouse")return;var n=Date.now();if(n-last<120)return;last=n;
      if(!was){if(root.classList.contains("prk-early")||root.classList.contains("prk-nav-open"))return;
        var r=tab.getBoundingClientRect();var on=r.width&&e.clientX>=window.innerWidth-72&&Math.abs(e.clientY-(r.top+r.height/2))<150;
        if(!on)armed=true; /* ✕ थिचेपछि mouse त्यहीँ रहँदा फेरि नखुलोस् */
        else if(armed){near=true;open()}return}
      if(!near||window.innerWidth<900)return;
      if(e.clientX<pn.getBoundingClientRect().left-60){if(!away)away=setTimeout(function(){away=null;close()},450)}
      else{clearTimeout(away);away=null}
    },true);
    /* एक भ्रमणमा एकपटक आफैँ देखिन्छ */
    setTimeout(function(){try{
      if(sessionStorage.getItem("prkITDemo")||was||root.classList.contains("prk-nav-open")||document.body.classList.contains("prkai-open"))return;
      sessionStorage.setItem("prkITDemo","1");open();
    }catch(e){}},2800);
  }catch(e){}}
  build();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);
  window.addEventListener("load",build);
}catch(e){}})();
