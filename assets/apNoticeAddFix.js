
(function(){"use strict";
function _g(id){return document.getElementById(id)}
function _toast(m,d){try{if(typeof showToast==="function")showToast(m,d||2600)}catch(e){}}
function _list(x){try{if(typeof _arr==="function")return _arr(x)}catch(e){}return Array.isArray(x)?x:[]}
function renderNcListDirect(){try{
  var list=_g("nc-list");if(!list)return;
  if(typeof D!=="object"||!D)return;
  D.notices=_list(D.notices);
  var cnt=_g("nc-cnt");if(cnt)cnt.textContent="("+D.notices.length+")";
  list.innerHTML=D.notices.map(function(n,i){
    return '\n    <div class="nc">\n      <div style="font-size:.82rem;font-weight:700;color:#111827;padding-right:100px;">'+(n.ico||"📢")+" "+(n.msg||"")+'</div>\n      <div style="font-size:.64rem;color:#8a8a9a;margin-top:3px;">'+(n.cat||"")+" "+(n.from?"· From: "+n.from:"")+" "+(n.to?"· To: "+n.to:"")+'</div>\n      <div class="nc-act">\n        <button class="cbtn" onclick="editNotice('+i+')">✎</button>\n        <button class="dbtn" onclick="delNotice('+i+')">🗑️</button>\n      </div>\n    </div>'
  }).join("")||'<div style="color:#8a8a9a;font-size:.8rem;text-align:center;padding:14px;">No notices yet</div>';
}catch(e){}}
window.saveNotice=function(){try{
  var msgEl=_g("nf-msg");var msg=((msgEl&&msgEl.value)||"").trim();
  if(!msg){_toast("⚠️ Please enter notice message");if(msgEl)msgEl.focus();return}
  if(typeof D!=="object"||!D){_toast("❌ Data ready छैन — page reload गरेर फेरि प्रयास गर्नुहोस्");return}
  var ico=((_g("nf-ico")||{}).value)||"📢";
  var cat=((_g("nf-cat")||{}).value)||"announce";
  var from=((_g("nf-fr")||{}).value)||"";
  var to=((_g("nf-to")||{}).value)||"";
  var eid=((_g("nf-eid")||{}).value)||"";
  D.notices=_list(D.notices);
  var isEdit=false,hlIdx=-1;
  if(eid){
    var idx=D.notices.findIndex(function(n){return n&&String(n.id)===String(eid)});
    if(idx>=0){isEdit=true;hlIdx=idx;
      D.notices[idx]=Object.assign({},D.notices[idx],{msg:msg,ico:ico,cat:cat,from:from,to:to});
    }
  }
  if(!isEdit){D.notices.push({id:Date.now(),msg:msg,ico:ico,cat:cat,from:from,to:to,on:true});hlIdx=D.notices.length-1}
  try{saveData()}catch(e){}
  try{if(typeof renderNotices==="function")renderNotices()}catch(e){}
  renderNcListDirect();
  try{if(typeof updateNoticeBar==="function")updateNoticeBar()}catch(e){}
  try{if(typeof clearNotice==="function")clearNotice()}catch(e){}
  var okEl=_g("notice-ok");if(okEl)okEl.textContent=isEdit?"✅ Updated & Saved":"✅ Added & Saved";
  try{if(typeof showOk==="function")showOk("notice-ok")}catch(e){}
  _toast(isEdit?"✅ Updated & Saved":"✅ Added & Saved",2600);
  try{
    var listEl=_g("nc-list");
    if(listEl&&hlIdx>=0){
      var row=listEl.querySelectorAll(".nc")[hlIdx];
      if(row){row.classList.add("nc-new");
        try{row.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(e){row.scrollIntoView()}
        setTimeout(function(){row.classList.remove("nc-new")},1700);
      }
    }
  }catch(e){}
  try{if(typeof saveAllSettingsToFirestore==="function")saveAllSettingsToFirestore().catch(function(){})}catch(e){}
}catch(e){_toast("❌ Save failed: "+(e&&e.message?e.message:e),3200)}};
if(typeof window.delNotice==="function"&&!window.delNotice._prkW){
  var _od=window.delNotice;
  window.delNotice=function(){var r;try{r=_od.apply(this,arguments)}catch(e){}try{renderNcListDirect()}catch(e){}return r};
  window.delNotice._prkW=true;
}
})();
