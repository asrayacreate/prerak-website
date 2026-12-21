
(function(){"use strict";
var LIMIT=48000;var _pushing=false;var _tick=0;
function $(s){return document.querySelector(s)}
function _toast(m,d){try{if(typeof showToast==="function")showToast(m,d||2600)}catch(e){}}
function _D(){return typeof D==="object"&&D?D:null}
function _val(){var d=_D();return d&&typeof d.apLogo==="string"&&d.apLogo.search(/^(?:data:image\/|img\/)/)===0?d.apLogo:""}

window.renderApLogo=function(){try{
  var v=_val();
  var img=$("#apSideLogoImg"),nm=$("#admin-panel .ap-lnm");
  if(img){if(v){if(img.getAttribute("src")!==v)img.src=v;img.style.display="block"}else{img.removeAttribute("src");img.style.display="none"}}
  if(nm)nm.style.display=v?"none":"";
  var pv=$("#apLogoPrev");
  if(pv){
    if(v){var pi=pv.querySelector("img");if(!pi){pv.innerHTML='<img alt="Sidebar logo preview">';pi=pv.querySelector("img")}if(pi&&pi.getAttribute("src")!==v)pi.src=v}
    else{pv.innerHTML='<span class="aplg-empty">कुनै logo छैन — तल Upload गर्नुहोस्<br>(transparent PNG सबैभन्दा राम्रो देखिन्छ)</span>'}
  }
  var del=$("#apLogoDelBtn");if(del)del.disabled=!v;
  var up=$("#apLogoUpBtn");if(up)up.textContent=v?"⬆️ Change Logo":"⬆️ Upload Logo";
  window._apLogoLast=v;
}catch(e){}};

function _canFb(){try{return typeof _fbValid==="function"&&_fbValid()&&typeof initFirebase==="function"&&initFirebase()&&typeof _fbDb!=="undefined"&&!!_fbDb}catch(e){return false}}
function _fsPush(){
  return new Promise(function(res){try{
    if(_pushing){res(false);return}
    if(!_canFb()){res(false);return}
    if(typeof _fbAuthReady!=="undefined"&&!_fbAuthReady){res(false);return}
    var d=_D();if(!d){res(false);return}
    _pushing=true;
    var patch={apSideLogo:typeof d.apLogo==="string"?d.apLogo:""};
    try{if(typeof firebase!=="undefined"&&firebase.firestore&&firebase.firestore.FieldValue)patch.apSideLogoAt=firebase.firestore.FieldValue.serverTimestamp()}catch(e){}
    _fbDb.collection("siteSettings").doc("main").set(patch,{merge:true})
      .then(function(){_pushing=false;try{var dd=_D();if(dd)dd._apLogoDirty=false}catch(e){}res(true)})
      .catch(function(){_pushing=false;res(false)});
  }catch(e){_pushing=false;res(false)}})}
function _fsPull(){try{
  if(!_canFb())return;
  var d0=_D();if(d0&&d0._apLogoDirty){_fsPush();return}
  _fbDb.collection("siteSettings").doc("main").get().then(function(doc){
    if(!doc||!doc.exists)return;var data=doc.data()||{};
    if(typeof data.apSideLogo!=="string")return;
    var d=_D();if(!d||d._apLogoDirty)return;
    var local=typeof d.apLogo==="string"?d.apLogo:"";
    if(data.apSideLogo===local)return;
    d.apLogo=data.apSideLogo;
    window.renderApLogo();
    try{if(typeof saveData==="function")saveData()}catch(e){}
  }).catch(function(){});
}catch(e){}}

window.apLogoPick=function(){var i=$("#apLogoFileInp");if(i)i.click()};
window.apLogoUpload=function(inp){try{
  var f=inp&&inp.files&&inp.files[0];if(inp)inp.value="";if(!f)return;
  if(!/^image\//.test(f.type||"")){_toast("❌ Image file मात्र (PNG/JPG/SVG/WebP)");return}
  if(f.size>6*1024*1024){_toast("❌ File धेरै ठूलो — 6MB भन्दा सानो राख्नुहोस्");return}
  var done=function(dataUrl){
    if(!dataUrl||dataUrl.length>LIMIT){_toast("❌ Logo अझै ठूलो भयो — सानो/सरल image प्रयोग गर्नुहोस्",3400);return}
    var d=_D();if(!d){_toast("❌ Data ready छैन — पेज reload गरेर फेरि प्रयास गर्नुहोस्");return}
    d.apLogo=dataUrl;d._apLogoDirty=true;
    try{saveData()}catch(e){}
    window.renderApLogo();
    _toast("✅ Logo saved!");
    _fsPush().then(function(ok){_toast(ok?"☁️ Cloud मा sync भयो — सबै device मा देखिन्छ":"⚠️ Cloud sync पछि auto-retry हुनेछ",3e3)});
  };
  if((f.type||"")==="image/svg+xml"){var r=new FileReader;r.onload=function(){done(String(r.result||""))};r.onerror=function(){_toast("❌ File पढ्न सकिएन")};r.readAsDataURL(f);return}
  var url=URL.createObjectURL(f);var im=new Image;
  im.onload=function(){try{
    var sizes=[256,192,144,112,96,72],out="";
    for(var i=0;i<sizes.length;i++){
      var m=sizes[i],w=im.naturalWidth||m,h=im.naturalHeight||m,sc=Math.min(1,m/Math.max(w,h));
      var cw=Math.max(1,Math.round(w*sc)),ch=Math.max(1,Math.round(h*sc));
      var c=document.createElement("canvas");c.width=cw;c.height=ch;
      var x=c.getContext("2d");x.imageSmoothingEnabled=true;try{x.imageSmoothingQuality="high"}catch(e){}
      x.drawImage(im,0,0,cw,ch);
      out=c.toDataURL("image/png");
      if(out.length<=LIMIT)break;
    }
    URL.revokeObjectURL(url);done(out);
  }catch(e){URL.revokeObjectURL(url);_toast("❌ Process गर्न सकिएन: "+(e&&e.message?e.message:e))}};
  im.onerror=function(){URL.revokeObjectURL(url);_toast("❌ Image खोल्न सकिएन")};
  im.src=url;
}catch(e){_toast("❌ "+(e&&e.message?e.message:e))}};
window.apLogoDelete=function(){try{
  var d=_D();if(!d||!_val()){_toast("⚠️ हटाउनका लागि logo छैन");return}
  if(!confirm("Sidebar logo हटाउने? (PRERAK text फेरि देखिनेछ)"))return;
  d.apLogo="";d._apLogoDirty=true;
  try{saveData()}catch(e){}
  window.renderApLogo();
  _toast("🗑️ Logo हटाइयो");
  _fsPush().then(function(ok){if(ok)_toast("☁️ सबै device मा sync भयो",2200)});
}catch(e){}};
window.apLogoGoto=function(){try{
  if(typeof apSec==="function")apSec("settings");
  setTimeout(function(){var c=$("#apLogoCard");if(c){try{c.scrollIntoView({behavior:"smooth",block:"start"})}catch(e){c.scrollIntoView()}c.style.boxShadow="0 0 0 3px rgba(217,173,85,.45)";setTimeout(function(){c.style.boxShadow=""},1600)}},240);
}catch(e){}};

function inject(){try{
  if(!$("#apSideLogoImg")){
    var nm=$("#admin-panel .ap-lnm");
    if(nm&&nm.parentNode){
      var im=document.createElement("img");im.id="apSideLogoImg";im.alt="Logo";
      nm.parentNode.insertBefore(im,nm);
      var sb=$("#admin-panel .ap-lsb");
      var chip=document.createElement("button");chip.id="apLogoEditChip";chip.type="button";chip.textContent="✎ Logo";chip.title="Sidebar logo बदल्नुहोस्";chip.onclick=window.apLogoGoto;
      if(sb&&sb.parentNode){sb.parentNode.appendChild(chip)}else{nm.parentNode.appendChild(chip)}
    }
  }
  var sec=$("#sec-settings");
  if(sec&&!$("#apLogoCard")){
    var card=document.createElement("div");card.className="ap-card";card.id="apLogoCard";
    card.innerHTML='<h3 style="margin-bottom:4px;">🖼️ Sidebar Logo</h3>'
      +'<p style="font-size:.74rem;color:#9fb0c7;margin-bottom:2px;">Admin sidebar (माथि बायाँ) मा देखिने logo यहाँबाट manage गर्नुहोस्। Upload गरेको logo cloud (Firestore) मा save भई तपाईंका सबै device मा एउटै देखिन्छ।</p>'
      +'<div class="aplg-prev" id="apLogoPrev"></div>'
      +'<div style="display:flex;gap:9px;flex-wrap:wrap;align-items:center;">'
      +'<button id="apLogoUpBtn" type="button" onclick="apLogoPick()">⬆️ Upload Logo</button>'
      +'<button id="apLogoDelBtn" type="button" onclick="apLogoDelete()">🗑️ Delete</button>'
      +'<input id="apLogoFileInp" type="file" accept="image/*" style="display:none;" onchange="apLogoUpload(this)">'
      +'</div>'
      +'<div style="font-size:.66rem;color:#8fa0b5;margin-top:10px;line-height:1.7;">PNG (transparent) सबैभन्दा राम्रो देखिन्छ · अपलोडपछि auto-resize हुन्छ · JPG/WebP/SVG पनि चल्छ</div>';
    var hdr=sec.querySelector(".ap-hdr");
    if(hdr&&hdr.nextSibling){sec.insertBefore(card,hdr.nextSibling)}else if(hdr){sec.appendChild(card)}else{sec.insertBefore(card,sec.firstChild)}
  }
  window.renderApLogo();
}catch(e){}}

function hookApplyLogo(){try{
  if(typeof window.applyLogo==="function"&&!window.applyLogo._apw){
    var o=window.applyLogo;
    window.applyLogo=function(){var r;try{r=o.apply(this,arguments)}catch(e){}try{window.renderApLogo()}catch(e){}return r};
    window.applyLogo._apw=true;
  }
}catch(e){}}

function boot(){
  inject();hookApplyLogo();
  var tries=0;var t=setInterval(function(){tries++;
    if(_D()){clearInterval(t);window.renderApLogo();_fsPull()}
    else if(tries>50){clearInterval(t)}
  },400);
  setInterval(function(){try{
    _tick++;
    var v=_val();
    if(v!==window._apLogoLast)window.renderApLogo();
    var d=_D();
    if(d&&d._apLogoDirty&&_tick%8===0)_fsPush();
  }catch(e){}},3000);
}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,600)})}else{setTimeout(boot,600)}
})();
