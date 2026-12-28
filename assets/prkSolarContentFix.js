
(function(){"use strict";
/* Prerak supplies and installs UPS, inverters, solar systems, solar water heaters and geysers.
   Older content said solar was water-heater-only and carried unverified subsidy claims. The defaults in this file are already corrected, but
   older copies of the content may be stored in this browser or in Firestore (siteSettings).
   Rewrite those known old phrases wherever they appear in site content, then re-render.
   Only exact old default wording is touched; anything the admin wrote differently stays. */
var SUB=[
  ["Please note: we do not provide solar panels, batteries, inverters or subsidy services.","We also supply and install UPS, inverters and solar systems."],
  ["कृपया ध्यान दिनुहोस्: हामी सोलार प्यानल, ब्याट्री, इन्भर्टर वा अनुदान सेवा दिँदैनौं।","हामी UPS, इन्भर्टर र सोलार प्रणालीको आपूर्ति तथा जडान पनि गर्छौं।"],
  ["Solar + backup power","Solar water heater & geyser fitting"],
  ["we do not provide solar panels, batteries, inverters or subsidy services.","We also supply and install UPS, inverters and solar systems."],
  ["हामी सोलार प्यानल, ब्याट्री, इन्भर्टर वा अनुदान सेवा दिँदैनौं।","हामी UPS, इन्भर्टर र सोलार प्रणालीको आपूर्ति तथा जडान पनि गर्छौं।"],
  ["15kW solar system installation with govt. subsidy","Rooftop solar water heater installation with pipe connection"],
  ["Solar Installation — 20% Government Subsidy Available","Solar Water Heater & Geyser Installation — Free Site Visit"],
  ["सोलार जडान — २०% सरकारी अनुदान उपलब्ध","सोलार वाटर हिटर र गिजर जडान — नि:शुल्क साइट भिजिट"],
  ["☀️ Solar Installation with 20% government subsidy + our 10% extra discount!","☀️ Solar Water Heater & Geyser installation — book a free site visit today!"],
  ["Solar Installation · 20% Government Subsidy","Solar Water Heater & Geyser Installation"],
  ["सोलार जडान · २०% सरकारी अनुदान","सोलार वाटर हिटर र गिजर जडान"],
  ["Construction · Interior · UPVC · Solar — All in One","Construction · Interior · UPVC · Solar Heater — All in One"],
  ["Construction · Interior · UPVC · Solar Heater — All in One","Construction · Interior · UPVC · Solar Heater · Software & IT — All in One"],
  ["Renovation & Material Supply, delivered by one accountable team","Renovation & Material Supply, plus Software & IT Solutions — delivered by one accountable team"],
  ["LED lighting र solar connection","LED lighting"],
  ["MCB प्यानल, LED लाइटिङ र सोलार जडान","MCB प्यानल र LED लाइटिङ"],
  ["Solar · Battery · Inverter Systems","Solar Water Heaters · Geysers · Hot-water Piping"],
  ["20% subsidy · 5-year warranty","Rooftop fitting · pipe connection · testing"],
  ["Solar Installation Expert","Solar Water Heater & Geyser Installation"],
  /* Prerak supplies and installs UPS, inverters, solar systems, solar water heaters and geysers:
     old "we do not provide panels/batteries/inverters" wording becomes the positive sentence */
  ["Please note: we do not provide solar panels, batteries, or inverters.","We also supply and install UPS, inverters and solar systems."],
  ["कृपया ध्यान दिनुहोस्: हामी सोलार प्यानल, ब्याट्री वा इन्भर्टर दिँदैनौं।","हामी UPS, इन्भर्टर र सोलार प्रणालीको आपूर्ति तथा जडान पनि गर्छौं।"],
  ["we do not provide solar panels, batteries, or inverters.","We also supply and install UPS, inverters and solar systems."],
  ["हामी सोलार प्यानल, ब्याट्री वा इन्भर्टर दिँदैनौं।","हामी UPS, इन्भर्टर र सोलार प्रणालीको आपूर्ति तथा जडान पनि गर्छौं।"]
];
var EXACT={"Solar Consultant":"Solar Heater Specialist","Solar Installation":"Solar Water Heater Installation"};
var OLD_FAQ="How do I get government solar subsidy?";
var NEW_FAQ={en_q:"Do you install solar water heaters and geysers?",ne_q:"सोलार वाटर हिटर र गिजर जडान गर्नुहुन्छ?",
  en_a:"Yes. We install solar water heaters and geysers for homes and buildings — site check, stand fitting, hot and cold water pipe connection and testing included. We also supply and install UPS, inverters and solar systems.",ne_a:"हो। हामी घर तथा भवनमा सोलार वाटर हिटर र गिजर जडान गर्छौं — साइट जाँच, स्ट्यान्ड फिटिङ, तातो-चिसो पानीको पाइप जडान र परीक्षणसहित। हामी UPS, इन्भर्टर र सोलार प्रणालीको आपूर्ति तथा जडान पनि गर्छौं।"};
var OLD_TESTI="helped us get the government subsidy";
var KEYS=["hero","notices","pricing","projects","services","testimonials","faqs","team","vc11","faqData","pfaqs"];
function fixStr(v){var o=v;if(EXACT.hasOwnProperty(v))return EXACT[v];for(var i=0;i<SUB.length;i++){if(v.indexOf(SUB[i][0])>-1)v=v.split(SUB[i][0]).join(SUB[i][1])}return v===o?o:v}
function walk(x,st){
  if(Array.isArray(x)){
    for(var i=x.length-1;i>=0;i--){var it=x[i];
      if(it&&typeof it==="object"&&!Array.isArray(it)&&[it.en,it.t,it.text,it.review].some(function(t){return typeof t==="string"&&t.indexOf(OLD_TESTI)>-1})){x.splice(i,1);st.n++;continue}
      if(typeof it==="string"){var f=fixStr(it);if(f!==it){x[i]=f;st.n++}}else walk(it,st)}
    return}
  if(!x||typeof x!=="object")return;
  if(x.en_q===OLD_FAQ){for(var k0 in NEW_FAQ)x[k0]=NEW_FAQ[k0];st.n++}
  for(var k in x){if(!Object.prototype.hasOwnProperty.call(x,k))continue;var v=x[k];
    if(typeof v==="string"){var f=fixStr(v);if(f!==v){x[k]=f;st.n++}}else if(v&&typeof v==="object")walk(v,st)}
}
function rerender(){
  ["renderSite","applyHeroText","renderVC11","updateNoticeBar","renderPricingSection","renderProjects","renderTestimonials","renderFAQSection"].forEach(function(fn){try{if(typeof window[fn]==="function")window[fn]()}catch(e){}});
}
function fix(){
  try{
    if(typeof D==="undefined"||!D)return 0;
    var st={n:0};
    KEYS.forEach(function(k){if(D[k]&&typeof D[k]==="object")walk(D[k],st)});
    /* opening hours: the site, footer and schema say 8 AM; an old default said 10 AM */
    if(D.contact&&D.contact.hrs==="10 AM – 6 PM, Sun–Fri"){D.contact.hrs="8 AM – 6 PM, Sun–Fri";st.n++}
    try{if(typeof SVCS!=="undefined"&&Array.isArray(SVCS))walk(SVCS,st)}catch(e){}
    try{if(typeof PROJS!=="undefined"&&Array.isArray(PROJS))walk(PROJS,st)}catch(e){}
    if(st.n){
      try{if(typeof saveData==="function")saveData()}catch(e){}
      rerender();
      try{if(typeof isAdmin!=="undefined"&&isAdmin&&typeof _fbAuthReady!=="undefined"&&_fbAuthReady&&typeof saveAllSettingsToFirestore==="function")saveAllSettingsToFirestore()}catch(e){}
    }
    return st.n;
  }catch(e){return 0}
}
window.prkSolarContentFix=fix;
try{
  if(typeof window.loadAllSettingsFromFirestore==="function"&&!window.loadAllSettingsFromFirestore.__prkSolar){
    var orig=window.loadAllSettingsFromFirestore;
    var wrapped=function(){var r=orig.apply(this,arguments);try{Promise.resolve(r).then(function(){setTimeout(fix,50)})}catch(e){}return r};
    wrapped.__prkSolar=true;window.loadAllSettingsFromFirestore=wrapped;
  }
}catch(e){}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
window.addEventListener("load",function(){[0,2500,6000,12000].forEach(function(t){setTimeout(fix,t)})});
})();
