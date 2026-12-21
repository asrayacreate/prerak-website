
/* Festive theme (see "FESTIVE THEME" in <head>): greetings + the festive top ticker. Placed at the end of
   <body> so it never delays the first paint; updateNoticeBar() runs after it. */
(function(){
  /* greetings (Nepal time): Dashain until Kojagrat Purnima, then Tihar until Bhai Tika, then Chhath */
  var G={
    dashain:{ico:"🙏",t:"बडा दशैं तथा विजया दशमी २०८३ को हार्दिक मंगलमय शुभकामना",b:"माता दुर्गा भवानीको आशीर्वादले तपाईं र तपाईंको परिवारमा सुख, शान्ति, समृद्धि, सुस्वास्थ्य र दीर्घायु प्राप्त होस्।"},
    tihar:{ico:"🪔",t:"शुभ दीपावली तथा तिहार २०८३ को हार्दिक शुभकामना",b:"उज्यालो र खुसीको पर्व तिहारले तपाईंको घर-आँगन धन, धान्य र लक्ष्मीको बासले सधैं जगमगाओस्।"},
    chhath:{ico:"🌅",t:"छठ महापर्वको हार्दिक मंगलमय शुभकामना",b:"सूर्यदेव तथा छठी मैयाको कृपाले सबैको जीवन आस्था, आरोग्य र समृद्धिले उज्यालो रहोस्।"},
    all:{ico:"🌼",t:"विजया दशमी, शुभ दीपावली तथा छठ पर्व २०८३ को हार्दिक मंगलमय शुभकामना",b:"यस पावन चाडपर्वले सबैको जीवनमा नयाँ उमंग, सुख, शान्ति र समृद्धि भित्र्याओस्।"}};
  window.PRK_GREET_SIGN="— प्रेरक मल्टिपर्पोज प्रा. लि. परिवार, हेटौंडा";
  window.prkFestGreet=function(which){
    var t=Date.now(),d=function(v){return Date.parse(v+"T23:59:59+05:45")};
    var now=t<=d("2026-10-25")?"dashain":t<=d("2026-11-11")?"tihar":"chhath";
    return G[which==="all"?"all":now]};
})();
/* Festive top ticker: the two festive offers, the season's greeting, then EVERY notice from the lower
   "Live Notice Board" (admin notices or the defaults), the calendar strip and the admin ticker,
   without repeats. Used by updateNoticeBar() while the festive theme is on. */
window.prkFestiveTicker=function(){
  var out=[],seen={};
  function plain(v){return String(v==null?"":v).replace(/<[^>]*>/g,"").replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}
  function esc(v){return String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
  function key(v){return plain(v).toLowerCase().replace(/[^a-z0-9ऀ-ॿ]+/g,"")}
  var COVERED=/^(dashain[–-]tihar special|दशैं[–-]तिहार विशेष|free site visit|नि[:ः]शुल्क साइट भिजिट|warm wishes|विजया दशमी, शुभ दीपावली)/i;
  /* Nepali for the stock English notices (admin notices saved without a Nepali line) */
  var NE_OF=[[/^office open through the festival season/i,"चाडपर्वमा पनि अफिस खुल्ला — WhatsApp मा सम्पर्क गर्न सकिन्छ"],
    [/^free site visit & consultation/i,"निःशुल्क साइट भिजिट र परामर्श — फोन/WhatsApp: ९८०-१०६९७३३"],
    [/^solar water heater & geyser/i,"सोलार वाटर हिटर र गिजर जडान — नि:शुल्क साइट भिजिट"]];
  function add(ico,en,ne,hl){
    en=plain(en);ne=plain(ne);
    if(en&&(!ne||ne===en)){var e0=en.replace(/^[^A-Za-z\u0900-\u097F]+/,"");for(var i=0;i<NE_OF.length;i++)if(NE_OF[i][0].test(e0)){ne=NE_OF[i][1];break}}
    ne=ne||en;en=en||ne;if(!en)return;
    if(!hl){var e2=en.replace(/^[^A-Za-zऀ-ॿ]+/,""),n2=ne.replace(/^[^A-Za-zऀ-ॿ]+/,"");if(COVERED.test(e2)||COVERED.test(n2))return}
    var k1=key(en),k2=key(ne);if(seen[k1]||seen[k2])return;seen[k1]=seen[k2]=1;
    out.push({ico:ico||"📢",msg:esc(en),ne:esc(ne),hl:hl||0})}
  add("🪔","दशैं-तिहार विशेष अफर: सम्पूर्ण निर्माण तथा इन्टेरियर सेवामा १०% सम्म छुट! · Dashain–Tihar Special: up to 10% OFF","दशैं-तिहार विशेष अफर: सम्पूर्ण निर्माण तथा इन्टेरियर सेवामा १०% सम्म छुट!",1);
  add("🏠","नि:शुल्क साइट भिजिट · Free Site Visit — Call/WhatsApp 980-1069733","नि:शुल्क साइट भिजिट — फोन/WhatsApp ९८०-१०६९७३३",2);
  try{var g=window.prkFestGreet&&prkFestGreet();if(g)add(g.ico,g.t+" — प्रेरक परिवार",g.t+" — प्रेरक परिवार",3)}catch(e){}
  var live=function(n){return n&&n.on!==false&&(!window.prkNoticeLive||prkNoticeLive(n))};
  try{
    /* the lower board shows the admin's live notices, or its default notices when there are none */
    var notices=(typeof D!=="undefined"&&D&&Array.isArray(D.notices)?D.notices:[]).filter(live);
    (notices.length?notices:[
      {ico:"🪔",msg:"Dashain–Tihar Special — up to 10% off on all Construction & Interior services",ne:"दशैं–तिहार विशेष — सबै निर्माण तथा इन्टेरियर सेवामा १०% सम्म छुट"},
      {ico:"✨",msg:"Warm wishes for Vijaya Dashami, Deepawali & Chhath — from the Prerak family",ne:"विजया दशमी, शुभ दीपावली र छठ पर्वको हार्दिक मंगलमय शुभकामना — प्रेरक परिवार"},
      {ico:"🏢",msg:"Office open through the festival season — reach us on WhatsApp anytime",ne:"चाडपर्वमा पनि अफिस खुल्ला — WhatsApp मा सम्पर्क गर्न सकिन्छ"},
      {ico:"📞",msg:"Free site visit & consultation — Call/WhatsApp: 980-1069733",ne:"निःशुल्क साइट भिजिट र परामर्श — Call/WhatsApp: ९८०-१०६९७३३"}
    ]).forEach(function(n){add(n.ico,n.en||n.msg,n.ne||n.msg)});
    /* …and the calendar strip under it */
    [{ico:"🪔",msg:"Dashain–Tihar Special: up to 10% off",ne:"दशैं–तिहार विशेष: १०% सम्म छुट"},
     {ico:"🏠",msg:"Free site visit available",ne:"नि:शुल्क साइट भिजिट"},
     {ico:"☀️",msg:"Solar water heater & geyser fitting",ne:"सोलार वाटर हिटर र गिजर जडान"}].forEach(function(n){add(n.ico,n.msg,n.ne)});
  }catch(e){}
  try{(typeof D!=="undefined"&&D&&Array.isArray(D.ticker)?D.ticker:[]).filter(live).forEach(function(n){add(n.ico,n.msg,n.ne||n.msg)})}catch(e){}
  return out};
