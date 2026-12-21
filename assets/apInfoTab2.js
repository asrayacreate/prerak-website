
(function(){try{
  function build(){try{
    if(document.getElementById("prkIT")||!document.body)return;
    var D_=(typeof D!=="undefined"&&D)||{};var ct=D_.contact||{};
    var p1=ct.p1||"9801069733", wa=(ct.wa||"9779801069733").replace(/[^0-9]/g,""), addr=ct.addr||"Hetauda-2, Makwanpur, Nepal", hrs=ct.hrs||"8 AM – 6 PM, Sun–Fri";
    var strip=document.createElement("div");strip.id="prkITStrip";
    var tab=document.createElement("button");tab.id="prkIT";tab.type="button";
    tab.setAttribute("aria-label","थप विवरण · More info");
    tab.innerHTML='ℹ️<small>थप</small>';
    var pn=document.createElement("div");pn.id="prkITPanel";
    pn.innerHTML='<div class="pih"><span style="font-size:17px;">🏢</span><b>PRERAK — थप विवरण</b><button class="pix" type="button">✕</button></div>'
      +'<div class="pib">'
      +'<div class="pirow"><span class="pic">💻</span><span><b>सफ्टवेयर तथा IT समाधान</b> — यान, Ganak, EstimatePro · स्मार्ट बोर्ड · CCTV · UPS/सोलार — <a href="#it-solutions" onclick="var p=document.getElementById(\'prkITPanel\');if(p)p.classList.remove(\'open\')" style="color:inherit;font-weight:800;text-decoration:underline">हेर्नुहोस्</a></span></div>'
      +'<div class="pirow"><span class="pic">🛠️</span><span><b>१० सेवा</b> — निर्माण · Interior · UPVC/Aluminum · Gypsum · Solar Water Heater · Plumbing · Electrical · Painting · Renovation · सामग्री आपूर्ति</span></div>'
      +'<div class="pirow"><span class="pic">👷</span><span>हरेक site मा <b>engineer-निगरानी</b> · लिखित warranty</span></div>'
      +'<div class="pirow"><span class="pic">📍</span><span>'+addr+'</span></div>'
      +'<div class="pirow"><span class="pic">🕙</span><span>'+hrs+'</span></div>'
      +'<div class="pirow"><span class="pic">🏡</span><span><b>निःशुल्क site visit</b> — हेटौंडा र वरपर</span></div>'
      +'</div>'
      +'<div class="piacts"><a class="pi-call" href="tel:+977'+p1+'">📞 Call</a><a class="pi-wa" href="https://wa.me/'+wa+'" target="_blank" rel="noopener">💬 WhatsApp</a></div>';
    document.body.appendChild(strip);document.body.appendChild(tab);document.body.appendChild(pn);
    var hideT=null;
    function openP(){try{clearTimeout(hideT);pn.classList.add("open")}catch(e){}}
    function closeP(){try{pn.classList.remove("open")}catch(e){}}
    function closeSoon(){clearTimeout(hideT);hideT=setTimeout(closeP,350)}
    ["pointerenter","mouseenter"].forEach(function(ev){
      strip.addEventListener(ev,openP);tab.addEventListener(ev,openP);pn.addEventListener(ev,openP);
    });
    ["click","touchstart"].forEach(function(ev){
      strip.addEventListener(ev,function(e){openP()});
      tab.addEventListener(ev,function(e){e.stopPropagation();openP()});
    });
    pn.addEventListener("mouseleave",closeSoon);
    tab.addEventListener("mouseleave",function(){if(!pn.matches(":hover"))closeSoon()});
    pn.querySelector(".pix").addEventListener("click",function(e){e.stopPropagation();closeP()});
    document.addEventListener("click",function(e){
      if(pn.classList.contains("open")&&!pn.contains(e.target)&&e.target!==tab&&!tab.contains(e.target)&&e.target!==strip)closeP();
    });
    document.addEventListener("keydown",function(e){if(e.key==="Escape")closeP()});
  }catch(e){}}
  build();
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",build)}
  window.addEventListener("load",build);
  setTimeout(build,1200);setTimeout(build,3000);
  /* v2.1: document-तह proximity — कुनै element ले event खाए पनि यो चल्छ (capture-phase) */
  var _lastPM=0;
  document.addEventListener("pointermove",function(e){try{
    var isMouse=e.pointerType?(e.pointerType==="mouse"):(window.matchMedia&&matchMedia("(hover: hover)").matches);
    if(!isMouse)return;
    var now=Date.now();if(now-_lastPM<120)return;_lastPM=now;
    var tab=document.getElementById("prkIT"),pn=document.getElementById("prkITPanel");
    if(!tab||!pn||pn.classList.contains("open"))return;
    if(document.documentElement.classList.contains("prk-early"))return;
    var r=tab.getBoundingClientRect();
    if(e.clientX>=window.innerWidth-72 && Math.abs(e.clientY-(r.top+r.height/2))<150){pn.classList.add("open")}
  }catch(err){}},true);
  /* v2.1: एक-पटके auto-demo — build चलेको छ भने panel आफैं देखिएर प्रमाण दिन्छ */
  setTimeout(function(){try{
    if(sessionStorage.getItem("prkITDemo"))return;
    var pn=document.getElementById("prkITPanel");
    if(!pn||pn.classList.contains("open"))return;
    pn.classList.add("open");
    sessionStorage.setItem("prkITDemo","1");
    setTimeout(function(){try{
      var p2=document.getElementById("prkITPanel");
      if(p2&&!p2.matches(":hover"))p2.classList.remove("open");
    }catch(e2){}},3200);
  }catch(e){}},2800);
}catch(e){}})();
