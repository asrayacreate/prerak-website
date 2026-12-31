/* Home page look, 2026-12-31 (styles: nk.css) */
(function(){"use strict";
var d=document,st=d.getElementById("nkStage"),RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
if(st){
  var pins=st.querySelectorAll(".nk-pin"),row=d.querySelector(".nk-chips"),ch=row.children,k=0,t=0,seen=true;
  var show=function(i,scroll){pins[k].classList.remove("on");ch[k].setAttribute("aria-pressed","false");k=i;pins[k].classList.add("on");ch[k].setAttribute("aria-pressed","true");
    if(scroll&&row.scrollWidth>row.clientWidth)row.scrollTo({left:ch[k].offsetLeft-row.clientWidth/2+ch[k].offsetWidth/2,behavior:RM?"auto":"smooth"})};
  var stop=function(){clearInterval(t);t=0};
  var go=function(){stop();if(!RM&&seen)t=setInterval(function(){if(!d.hidden)show((k+1)%pins.length,true)},2800)};
  [].forEach.call(ch,function(b,i){b.addEventListener("click",function(){stop();RM=true;show(i,true)})});
  if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting;seen?go():stop()}).observe(st);
  setTimeout(go,RM?0:4200);
}
var io=window.IntersectionObserver;
/* service cards are drawn again when the saved data arrives */
function sash(){d.querySelectorAll("#svcGrid>.svc .svc-img").forEach(function(x){if(x.querySelector(".nk-sash"))return;var s=d.createElement("span");s.className="nk-sash";x.insertBefore(s,x.firstChild)})}
function house(n){var y=78,s="",w=[60,68,80][n-1],i,c=["#f2b632","#c2502f","#1a3a6e"][n-1],h=[34,25,20][n-1];
  for(i=0;i<n;i++){var a=(96-w)/2+i*4,b=w-i*8;y-=h;s+='<path fill="'+(i%2?"#fff6df":c)+'" d="M'+a+" "+y+"h"+b+"v"+h+"h-"+b+'z"/><path fill="#8fd0df" stroke="#fff" stroke-width="2" d="M'+(a+7)+" "+(y+6)+"h12v"+(h-13)+"h-12zM"+(a+b-19)+" "+(y+6)+"h12v"+(h-13)+'h-12z"/><path fill="#5b646c" d="M'+(a-4)+" "+(y-3)+"h"+(b+8)+'v4h-'+(b+8)+'z"/>'}
  s+='<path fill="#6b3d20" d="M43 '+(78-Math.min(h-6,22))+"h10v"+Math.min(h-6,22)+'h-10z"/><path fill="#8c3820" d="M2 78h92v5H2z"/>';
  return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 84">'+s+"</svg>")+'")'}
function prices(){d.querySelectorAll("#pricing .price-card-pub").forEach(function(c,i){[].forEach.call(c.children,function(x){if(!x.classList.contains("nk-ph")&&/top:\s*-28px/.test(x.getAttribute("style")||"")){x.classList.add("nk-ph");x.style.setProperty("--ph",house(Math.min(i+1,3)));x.style.setProperty("--d",i*.25+"s");
  if(io){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){x.classList.add("on");o.disconnect()}});o.observe(c)}else x.classList.add("on")}})})}
function both(){sash();prices()}both();
["svcGrid","pricing"].forEach(function(id){var g=d.getElementById(id);if(g&&window.MutationObserver)new MutationObserver(both).observe(g,{childList:true})});
})();
