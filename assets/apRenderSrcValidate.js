
(function(){"use strict";
/* SOURCE-LEVEL VALIDATION (no interception reliance):
   Every image-emitting render function is wrapped so that, immediately BEFORE it builds any
   HTML string, placeholder tokens in its data (D / SVCS / PROJS) are swapped to the branded
   fallback — and swapped BACK right after, so IndexedDB image-restore keeps working. */
var T1="__PRK_IMG_IDB__",T2="_IMGSENT";
var FB=("data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f2347"/><stop offset=".55" stop-color="#1a3a6e"/><stop offset="1" stop-color="#274b85"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><circle cx="400" cy="205" r="72" fill="none" stroke="#d4a64a" stroke-width="3" opacity=".9"/><text x="400" y="232" font-family="Georgia,serif" font-size="80" fill="#d4a64a" text-anchor="middle" font-weight="bold">P</text><text x="400" y="326" font-family="Arial,sans-serif" font-size="34" letter-spacing="10" fill="#f5ede0" text-anchor="middle" font-weight="bold">PRERAK</text><text x="400" y="358" font-family="Arial,sans-serif" font-size="15" letter-spacing="3" fill="rgba(245,237,224,.55)" text-anchor="middle">MULTIPURPOSE</text></svg>')).replace(/\(/g,"%28").replace(/\)/g,"%29");
function isTok(v){return typeof v==="string"&&(v===T1||v===T2||v.indexOf(T1)===0||v.indexOf(T2)===0)}
function roots(){var r=[];try{if(typeof D==="object"&&D)r.push(D)}catch(e){}
try{if(typeof SVCS!=="undefined"&&SVCS)r.push(SVCS)}catch(e){}
try{if(typeof PROJS!=="undefined"&&PROJS)r.push(PROJS)}catch(e){}return r}
function swapDeep(){var undo=[];var seen=[];
  function walk(o,depth){if(!o||typeof o!=="object"||depth>7||seen.indexOf(o)>-1)return;seen.push(o);
    if(Array.isArray(o)){for(var i=0;i<o.length;i++){var v=o[i];
      if(isTok(v)){undo.push([o,i,v]);o[i]=FB}else if(v&&typeof v==="object")walk(v,depth+1)}return}
    var ks;try{ks=Object.keys(o)}catch(e){return}
    for(var j=0;j<ks.length;j++){var k=ks[j],vv;try{vv=o[k]}catch(e){continue}
      if(isTok(vv)){undo.push([o,k,vv]);try{o[k]=FB}catch(e){}}
      else if(vv&&typeof vv==="object")walk(vv,depth+1)}}
  var rs=roots();for(var i=0;i<rs.length;i++)walk(rs[i],0);
  return undo}
function restore(undo){for(var i=undo.length-1;i>=0;i--){try{undo[i][0][undo[i][1]]=undo[i][2]}catch(e){}}}
function wrapFn(name){try{
  var f=window[name];
  if(typeof f!=="function"||f.__prkSrcV)return false;
  var wrapped=function(){var undo=swapDeep();try{return f.apply(this,arguments)}finally{restore(undo)}};
  wrapped.__prkSrcV=true;
  window[name]=wrapped;return true;
}catch(e){return false}}
var LIST=["renderServices","renderProjects","renderImgMgr","renderLogoGallery","renderBrandVideo","renderServiceVideoGrid","renderServiceWorksVideo","renderAdminProjList","populateAdminForms","applyLogo","cycleHSvc","initHero","openSvm","adminEditService","adminEditProject","loadCalPromoForm","cpUpdatePreview","loadServiceVideo","openCalVideo","playFeaturedVideo","updateAnimVideo","renderVC11","_vc11CardHTML","_renderCardFront","_renderCardBack","renderTestimonials","renderTeam","renderNepalShowcase","renderSite","applyAdminData","handleSvcGalUpload","renderDashStats2"];
function wrapHero(){try{
  var f=window.heroApplyBg;
  if(typeof f!=="function"||f.__prkSrcV)return false;
  var wrapped=function(src){if(isTok(src))src=FB;var undo=swapDeep();try{return f.call(this,src)}finally{restore(undo)}};
  wrapped.__prkSrcV=true;window.heroApplyBg=wrapped;return true;
}catch(e){return false}}
var done={},tries=0;
var t=setInterval(function(){tries++;var all=true;
  for(var i=0;i<LIST.length;i++){var n=LIST[i];
    if(done[n])continue;
    if(wrapFn(n))done[n]=true;
    else if(typeof window[n]==="undefined")all=false;
    else done[n]=true}
  if(!done.__hero){if(wrapHero())done.__hero=true;else if(typeof window.heroApplyBg==="undefined")all=false;else done.__hero=true}
  if(all||tries>50){clearInterval(t);
    try{console.info("[PRERAK] source-level image validation active on "+Object.keys(done).length+" render functions")}catch(e){}}
},350);
})();
