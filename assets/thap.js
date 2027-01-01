/* थप विवरण v3: बाकस छैन, अक्षर मात्र देखिन्छ र आफैँ हराउँछ */
(function(){try{
  var SELF=6000,TAP=12000,AFTER=5000; /* आफैँ खुल्दा, थिचेर खोल्दा, छोएपछि कम्तीमा (ms) */
  function L(e,n){return '<span class="en">'+e+'</span><span class="ne np">'+n+'</span>'}
  function row(i,e,n){return '<div class="pirow"><span class="pic" aria-hidden="true">'+i+'</span><span>'+L(e,n)+'</span></div>'}
  function build(){try{
    if(document.getElementById("prkIT")||!document.body)return;
    var D_=(typeof D!=="undefined"&&D)||{},ct=D_.contact||{},esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")};
    var p1=String(ct.p1||"9801069733").replace(/[^0-9]/g,""),wa=String(ct.wa||"9779801069733").replace(/[^0-9]/g,""),addr=esc(ct.addr||"Hetauda-2, Makwanpur, Nepal"),hrs=esc(ct.hrs||"8 AM – 6 PM, Sun–Fri");
    var strip=document.createElement("div");strip.id="prkITStrip";
    var tab=document.createElement("button");tab.id="prkIT";tab.type="button";
    tab.setAttribute("aria-label","थप विवरण · More info");tab.innerHTML='ℹ️<small>थप</small>';
    var pn=document.createElement("div");pn.id="prkITPanel";pn.setAttribute("role","dialog");pn.setAttribute("aria-label","थप विवरण · More info");
    var it='<a class="pi-it" href="#it-solutions" style="color:inherit;font-weight:800;text-decoration:underline">';
    pn.innerHTML='<div class="pibox"><div class="pih"><b>'+L("PRERAK — More info","PRERAK — थप विवरण")+'</b><button class="pix" type="button" aria-label="बन्द · Close">✕</button></div><i class="pibar" aria-hidden="true"></i><div class="pib">'
      +row("🛠️","<b>10 services</b> — Construction · Interior · UPVC/Aluminum · Gypsum · Solar Water Heater · Plumbing · Electrical · Painting · Renovation · Material supply","<b>१० सेवा</b> — निर्माण · Interior · UPVC/Aluminum · Gypsum · Solar Water Heater · Plumbing · Electrical · Painting · Renovation · सामग्री आपूर्ति")
      +row("💻","<b>Software &amp; IT</b> — Yaan, Ganak, EstimatePro · Smart boards · CCTV · UPS/Solar — "+it+"See more</a>","<b>सफ्टवेयर तथा IT समाधान</b> — यान, Ganak, EstimatePro · स्मार्ट बोर्ड · CCTV · UPS/सोलार — "+it+"हेर्नुहोस्</a>")
      +row("👷","<b>Engineer supervision</b> on every site · Written warranty","हरेक site मा <b>engineer-निगरानी</b> · लिखित warranty")
      +row("📍",addr,addr)+row("🕙",hrs,hrs)
      +row("🏡","<b>Free site visit</b> — Hetauda and nearby","<b>निःशुल्क site visit</b> — हेटौंडा र वरपर")
      +'</div><div class="piacts"><a class="pi-call" href="tel:+977'+p1+'">📞 '+L("Call","फोन")+'</a><a class="pi-wa" href="https://wa.me/'+wa+'" target="_blank" rel="noopener">💬 WhatsApp</a></div></div>';
    document.body.appendChild(strip);document.body.appendChild(tab);document.body.appendChild(pn);
    var box=pn.querySelector(".pibox"),bar=pn.querySelector(".pibar"),root=document.documentElement;
    var still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
    var t=null,left=0,total=1,since=0,held=false,openAt=0,self=false,near=false,away=null,y0=0,was=false;
    function open(){pn.classList.add("open")}
    function close(slow){if(!pn.classList.contains("open"))return;pn.classList.toggle("bye",!!slow);pn.classList.remove("open")}
    function paint(run){if(still)return;
      bar.style.transition="none";bar.style.transform="scaleX("+Math.max(0,left/total)+")";
      if(run){void bar.offsetWidth;bar.style.transition="transform "+left+"ms linear";bar.style.transform="scaleX(0)"}}
    function run(){clearTimeout(t);held=false;since=Date.now();paint(true);t=setTimeout(function(){close(true)},left)}
    function hold(){if(held||!was)return;held=true;clearTimeout(t);left=Math.max(0,left-(Date.now()-since));paint(false)}
    function free(){if(!held||!was)return;left=Math.max(left,AFTER);total=Math.max(total,left);run()}
    /* खोल्ने काम जसले गरे पनि (tap, mouse, apHitRouter) class फेरिएपछि समय यहीँबाट चल्छ */
    new MutationObserver(function(){
      var on=pn.classList.contains("open");if(on===was)return;was=on;root.classList.toggle("prk-thap",on);
      if(on){pn.classList.remove("bye");openAt=Date.now();y0=window.pageYOffset;total=left=self?SELF:TAP;self=false;box.scrollTop=0;pn.classList.add("seen");run()}
      else{clearTimeout(t);clearTimeout(away);away=null;held=false;near=false;setTimeout(function(){if(!was)pn.classList.remove("seen")},pn.classList.contains("bye")?1150:300)}
    }).observe(pn,{attributes:true,attributeFilter:["class"]});
    [strip,tab].forEach(function(el){
      el.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"){near=true;open()}});
      el.addEventListener("click",function(e){e.stopPropagation();open()})});
    box.addEventListener("pointerdown",hold);box.addEventListener("touchstart",hold,{passive:true});
    ["pointerup","pointercancel"].forEach(function(n){window.addEventListener(n,function(e){if(e.pointerType!=="mouse"&&e.pointerType!=="touch")free()})});
    ["touchend","touchcancel"].forEach(function(n){window.addEventListener(n,free,{passive:true})});
    box.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")hold()});
    box.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse")free()});
    box.addEventListener("focusin",function(e){if(e.target.matches(":focus-visible"))hold()});box.addEventListener("focusout",free);
    pn.addEventListener("click",function(e){
      if(e.target.closest(".pix")||e.target.closest(".pi-it")){e.stopPropagation();close();return}
      if(!box.contains(e.target)&&Date.now()-openAt>600)close()});
    window.addEventListener("scroll",function(){if(was&&Math.abs(window.pageYOffset-y0)>60)close()},{passive:true});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
    /* mouse: दायाँ किनार नजिक आउँदा खुल्छ, टाढा गएपछि बन्द */
    var last=0;
    document.addEventListener("pointermove",function(e){
      if(e.pointerType!=="mouse")return;var n=Date.now();if(n-last<120)return;last=n;
      if(!was){if(root.classList.contains("prk-early")||root.classList.contains("prk-nav-open"))return;
        var r=tab.getBoundingClientRect();if(r.width&&e.clientX>=window.innerWidth-72&&Math.abs(e.clientY-(r.top+r.height/2))<150){near=true;open()}return}
      if(!near||window.innerWidth<900)return;
      if(e.clientX<box.getBoundingClientRect().left-60){if(!away)away=setTimeout(function(){away=null;close()},450)}
      else{clearTimeout(away);away=null}
    },true);
    /* एक भ्रमणमा एकपटक आफैँ देखिन्छ */
    setTimeout(function(){try{
      if(sessionStorage.getItem("prkITDemo")||was||root.classList.contains("prk-nav-open")||document.body.classList.contains("prkai-open"))return;
      sessionStorage.setItem("prkITDemo","1");self=true;open();
    }catch(e){}},2800);
  }catch(e){}}
  build();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);
  window.addEventListener("load",build);
}catch(e){}})();
