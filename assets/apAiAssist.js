
(function(){"use strict";
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?"":s).replace(/[<>&"]/g,function(m){return{"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[m]})}
function norm(s){return String(s==null?"":s).toLowerCase().replace(/[\u0964\u0965.,!?;:()\-\/]/g," ").replace(/\s+/g," ").trim()}
function _D(){return typeof D==="object"&&D?D:{}}
function S(){return _D().settings||{}}
function cfg(){var s=S();return{url:(typeof s.aiChatUrl==="string"?s.aiChatUrl.trim():""),on:s.aiChatOn!==false}}
function C(){return _D().contact||{}}
function CO(){return _D().company||{}}
function KB(){var s=S();return Array.isArray(s.aiKb)?s.aiKb:[]}
function SVv(){try{var x=_D().services;if(Array.isArray(x)&&x.length)return x}catch(e){}try{if(typeof SVCS!=="undefined"&&Array.isArray(SVCS)&&SVCS.length)return SVCS}catch(e){}return[]}
var IT_FAQ={ico:"💻",en_q:"Do you also provide software and IT solutions?",ne_q:"तपाईंहरू सफ्टवेयर तथा IT सेवा पनि दिनुहुन्छ?",en_a:"Yes. Under Digital & IT Solutions we build our own apps — Yaan (booking, ticketing and payment platform for transport committees), Ganak, ShuddhaType, PRERAK CRM, EstimatePro and Doctor Saap — and supply, install and support IT for schools, offices and businesses: smart boards and IT equipment, digital classrooms and office automation, CCTV, networking and biometric systems, software, mobile app, web and AI consulting, and UPS, inverters and solar systems.",ne_a:"हो। ‘सफ्टवेयर तथा IT समाधान’ अन्तर्गत हामी आफ्नै app बनाउँछौं — यान (ट्रान्सपोर्ट कमिटीका लागि बुकिङ-टिकट-भुक्तानी प्लेटफर्म), Ganak, ShuddhaType, PRERAK CRM, EstimatePro र Doctor Saap — अनि विद्यालय, कार्यालय तथा व्यवसायका लागि स्मार्ट बोर्ड र IT उपकरण, डिजिटल क्लासरुम र अफिस अटोमेसन, सीसीटीभी/नेटवर्किङ/बायोमेट्रिक, सफ्टवेयर/मोबाइल एप/वेब र AI परामर्श, तथा UPS, इन्भर्टर र सोलार प्रणालीको आपूर्ति, जडान र सहयोग गर्छौं।"};
/* the Software & IT answer always comes first, also when the admin's saved FAQ list has none */
function FQv(){var L=[];try{var x=_D().faqs;if(Array.isArray(x)&&x.length)L=x}catch(e){}if(!L.length){try{if(typeof FAQS!=="undefined"&&Array.isArray(FAQS)&&FAQS.length)L=FAQS}catch(e){}}return L.length&&/software|सफ्टवेयर/i.test(String(L[0].en_q||"")+String(L[0].ne_q||""))?L:[IT_FAQ].concat(L.filter(function(f){return !(f&&/software|सफ्टवेयर/i.test(String(f.en_q||"")+String(f.ne_q||"")))}))}
function PJv(){try{var x=_D().projects;if(Array.isArray(x)&&x.length)return x}catch(e){}try{if(typeof PROJS!=="undefined"&&Array.isArray(PROJS)&&PROJS.length)return PROJS}catch(e){}return[]}
var hist=[],sent=0,lastSend=0,busy=false;

/* ---------- reply language = the user's own language; Nepali is always answered in Devanagari ----------
   "ne" Devanagari Nepali · "rom" Nepali typed in Roman letters · "en" English.
   Decided from the user's message only — never from the site's EN/NE switch. */
var PLG="ne";
var PROM={ko:1,ma:1,ho:1,cha:1,chha:1,xa:1,chaina:1,chhaina:1,hunchha:1,huncha:1,hunxa:1,kati:1,kasari:1,kaha:1,kahile:1,kaile:1,kun:1,ke:1,kina:1,garnu:1,garne:1,garna:1,gardinu:1,garchha:1,garcha:1,garxa:1,garnuhunchha:1,garnuhuncha:1,garnuhos:1,garnus:1,malai:1,mero:1,hamro:1,tapai:1,tapain:1,tapaiko:1,hajur:1,ghar:1,banauna:1,banaune:1,lagcha:1,lagchha:1,lagxa:1,parcha:1,parchha:1,paisa:1,sakincha:1,sakinchha:1,milcha:1,milchha:1,chahiyo:1,chaiyo:1,chahincha:1,dinus:1,dinuhos:1,ra:1,pani:1,ani:1,ki:1,hola:1,thiyo:1,chu:1,chhu:1,xu:1,kaam:1,kam:1,sasto:1,mahango:1,bhayo:1,vayo:1,dekhi:1,samma:1,ahile:1,aaja:1,bholi:1,thau:1,thegana:1,sampark:1,khulcha:1,khulchha:1,baje:1,rakhnu:1,lagaune:1,lagaunu:1,jadan:1,mulya:1,bhanda:1,ramro:1,sabai:1,yo:1,tyo:1,sewa:1,seva:1,sewaharu:1,sevaharu:1,haru:1,lai:1,bata:1,kasto:1,barema:1,dinuhunchha:1,dinuhuncha:1,dinuhunxa:1,dinchha:1,dincha:1,garxau:1,garchhau:1};
function plangOf(t){t=String(t||"");
  var dev=(t.match(/[\u0900-\u097F]/g)||[]).length,lat=(t.match(/[A-Za-z]/g)||[]).length;
  if(dev&&dev>=lat*0.5)return "ne";
  if(!lat)return dev?"ne":"en";
  var w=t.toLowerCase().match(/[a-z]+/g)||[],h=0;for(var i=0;i<w.length;i++){if(PROM[w[i]])h++}
  if(/\bk\s+k\b/i.test(t))h+=2; /* "k k" (= what all) is only ever Nepali; a single k may be "50k" */
  return (h>=2||(h>=1&&w.length<=3))?"rom":"en"}
function pT(en,ne){return PLG==="en"?en:ne}
window.prkLangOf=plangOf;

/* ---------- trilingual keyword topics ---------- */
var TOPIC={
  hours:["समय","खुल","बजे","kati baje","samaya","time","hour","open","khulcha","khulchha","kaile","bela"],
  addr:["ठेगाना","कहाँ","स्थान","location","address","thegana","kaha","kata","where","office","पुग","napi"],
  contact:["सम्पर्क","फोन","नम्बर","contact","phone","number","call","sampark","samparka","phon","mobile","cell"],
  pay:["भुक्तानी","पैसा","payment","pay","paisa","bhuktani","advance","किस्ता","kista","installment","esewa","khalti","bank"],
  quote:["कोटेसन","मूल्य","रेट","बजेट","quote","quotation","price","rate","cost","kati","budget","kharcha","estimate","mulya"],
  visit:["साइट","भिजिट","visit","site","napjach","measurement","survey","free","निःशुल्क","nikshulk","ghar aayera"],
  service:["सेवा","सर्भिस","service","seva","kaam","काम","garnu","garne","gardai","offer"],
  projects:["project","projects","परियोजना","pariyojana","portfolio","gareka kaam","kaam gareko","completed","works","banayeko"],
  social:["facebook","फेसबुक","fb","instagram","insta","social","follow","page"],
  it:["software","सफ्टवेयर","softwer","mobile app","मोबाइल एप","website","वेबसाइट","web develop","cctv","सीसीटीभी","सिसिटिभी","smart board","स्मार्ट बोर्ड","smartboard","projector","प्रोजेक्टर","computer","कम्प्युटर","laptop","ल्यापटप","printer","प्रिन्टर","scanner","biometric","बायोमेट्रिक","networking","नेटवर्किङ","wifi","inverter","इनभर्टर","इन्भर्टर","ups","solar system","सोलार प्रणाली","yaan","ganak","shuddhatype","estimatepro","doctor saap","crm","ict lab","digital class","डिजिटल","office automation","database"]
};
function hitTopic(t,q){var ws=TOPIC[t];for(var i=0;i<ws.length;i++){if(q.indexOf(norm(ws[i]))>-1)return true}return false}
function scoreOverlap(a,b){a=norm(a);b=norm(b);if(!a||!b)return 0;var aw=a.split(" ").filter(function(w){return w.length>2});var n=0;for(var i=0;i<aw.length;i++){if(b.indexOf(aw[i])>-1)n++}return aw.length?n/aw.length:0}

function contactActs(){var c=C(),a=[];
  if(c.wa)a.push('<a href="https://wa.me/'+esc(String(c.wa).replace(/\D/g,""))+'" target="_blank" rel="noopener">💬 WhatsApp</a>');
  if(c.p1)a.push('<a href="tel:'+esc(c.p1)+'">📞 Call</a>');
  return a.length?'<div class="prkai-acts">'+a.join("")+"</div>":""}

/* the list of services: construction & interior first, Software & IT second */
function svcListAnswer(){var sv=SVv();var list=sv.slice(0,12).map(function(s){return "• "+esc(s.nm||"")}).join("<br>");list=(list?"<b>"+pT("1. 🏗️ Construction & Interior","१. 🏗️ निर्माण तथा इन्टेरियर")+"</b><br>"+list+"<br><br><b>"+pT("2. ","२. "):"<b>")+pT("💻 Software & IT Solutions</b> — Yaan, Ganak, EstimatePro, smart boards, CCTV, UPS/solar","💻 सफ्टवेयर तथा IT समाधान</b> — यान, Ganak, EstimatePro, स्मार्ट बोर्ड, CCTV, UPS/सोलार","💻 Software tatha IT Samadhan — Yaan, Ganak, EstimatePro, smart board, CCTV, UPS/solar");return pT("Our services:","हाम्रा सेवाहरू:","Hamra sewaharu:")+"<br>"+list+"<br><br>"+pT("Type a service name to ask about it in detail.","कुनै सेवाको नाम लेखेर विस्तृत सोध्नुहोस्।","Kunai sewa ko naam lekhera bistrit sodhnuhos.")}
/* ---------- priority answer chain (KB -> FAQ -> service -> topics) ---------- */
function localAnswer(qRaw){var d=_D(),c=C(),q=norm(qRaw);PLG=plangOf(qRaw);
  if(!q)return null;
  // 1) admin AI Knowledge (highest priority)
  var kb=KB(),best=null,bestS=0;
  for(var i=0;i<kb.length;i++){var it=kb[i];if(!it||!it.a)continue;
    var s=Math.max(scoreOverlap(qRaw,it.q||""),scoreOverlap(it.q||"",qRaw));
    var qn=norm(it.q||"");
    // whole-question containment
    if(qn&&(q.indexOf(qn)>-1||qn.indexOf(q)>-1))s=Math.max(s,.8);
    // any distinctive KB word (>=4 chars, e.g. an English/technical term embedded in a Devanagari question) present in the query -> strong boost; catches romanized queries vs Devanagari KB
    var kw=qn.split(" ");for(var w2=0;w2<kw.length;w2++){if(kw[w2].length>=4&&q.indexOf(kw[w2])>-1){s=Math.max(s,.62)}}
    if(s>bestS){bestS=s;best=it}}
  if(best&&bestS>=.45)return esc(best.a).replace(/\n/g,"<br>");
  // 1b) "what services do you offer?" / "sewa k k chha?" / "के के सेवा दिनुहुन्छ?" -> the services list (before FAQ word-matching, which picked unrelated answers)
  if(/(what|which|list|\bk\s*k\b|kun|kasto|के\s*के|कुन|कस्ता|सूची)/i.test(qRaw)&&/(services?|sewa|seva|sewaharu|सेवा|सर्भिस)/i.test(qRaw)&&!/(price|cost|rate|mulya|मूल्य|dar|दर|warranty|वारेन्टी)/i.test(qRaw))return svcListAnswer();
  // 1c) "what is your main work?" -> the same list
  if(/(मुख्य|mukhya|main)/i.test(qRaw)&&/(काम|kaam|\bkam\b|work)/i.test(qRaw))return svcListAnswer();
  // 2) FAQ scoring
  var fq=FQv(),fbest=null,fs=0;
  for(var j=0;j<fq.length;j++){var f=fq[j];var qq=(f.en_q||"")+" "+(f.ne_q||"");
    var sc=Math.max(scoreOverlap(qRaw,qq),scoreOverlap(qq,qRaw));
    if(sc>fs){fs=sc;fbest=f}}
  if(fbest&&fs>=.5){var ans=(PLG==="en"?(fbest.en_a||fbest.ne_a):(fbest.ne_a||fbest.en_a))||"";if(ans)return esc(ans).replace(/\n/g,"<br>")}
  // 2b) Digital & IT Solutions (software/apps + IT supply) — checked before construction service names
  if(hitTopic("it",q))return pT("Yes — under <b>Digital &amp; IT Solutions</b> we offer: smart boards &amp; IT equipment, digital classrooms &amp; office automation, CCTV / networking / biometric attendance, software · mobile app · web &amp; AI consulting, and UPS / inverter / solar power systems. Our own products include <b>Yaan</b> (booking, ticketing &amp; payment platform for transport committees), Ganak, ShuddhaType, PRERAK CRM, EstimatePro and Doctor Saap.","हो — <b>सफ्टवेयर तथा IT समाधान</b> अन्तर्गत हामी स्मार्ट बोर्ड र IT उपकरण, डिजिटल क्लासरुम र अफिस अटोमेसन, सीसीटीभी / नेटवर्किङ / बायोमेट्रिक, सफ्टवेयर · मोबाइल एप · वेब र AI परामर्श, अनि UPS / इन्भर्टर / सोलार प्रणाली दिन्छौं। हाम्रा आफ्नै उत्पादन: <b>यान (Yaan)</b> — ट्रान्सपोर्ट कमिटीका लागि बुकिङ-टिकट-भुक्तानी प्लेटफर्म, Ganak, ShuddhaType, PRERAK CRM, EstimatePro र Doctor Saap।","Ho — <b>Software tatha IT Samadhan</b> antargat hami smart board ra IT upakaran, digital classroom ra office automation, CCTV / networking / biometric, software · mobile app · web ra AI paramarsha, ani UPS / inverter / solar system dinchhau. Hamra aafnai product: <b>Yaan</b> (transport committee ko booking-ticket-payment platform), Ganak, ShuddhaType, PRERAK CRM, EstimatePro ra Doctor Saap.")+'<div class="prkai-acts"><a href="#it-solutions">💻 '+pT("See Digital &amp; IT","IT समाधान हेर्नुहोस्","IT Samadhan hernuhos")+'</a></div>'+contactActs();
  // 3) service-name match
  var sv=SVv();
  for(var k=0;k<sv.length;k++){var nm=norm(sv[k].nm||"");if(!nm)continue;
    var toks=nm.split(" ").filter(function(w){return w.length>2});
    for(var t=0;t<toks.length;t++){if(q.indexOf(toks[t])>-1){
      var desc=sv[k].desc?(": "+String(sv[k].desc)):(sv[k].ne?(" — "+String(sv[k].ne)):"");
      return "<b>"+esc(sv[k].nm)+"</b>"+esc(desc)+"<br><br>"+pT("Contact us to know more or to ask the price.","यसबारे थप जान्न वा मूल्य सोध्न सम्पर्क गर्नुहोस्।","Yesbare thap jaanna wa mulya sodhna sampark garnuhos.")+contactActs()}}}
  // 4) topic buckets (site data)
  if(hitTopic("hours",q))return pT("🕙 Opening hours: ","🕙 खुल्ने समय: ","🕙 Khulne samaya: ")+esc(c.hrs||"8 AM – 6 PM, Sun–Fri");
  if(hitTopic("addr",q))return "📍 "+esc(c.addr||"Hetauda, Nepal")+(c.hrs?"<br>🕙 "+esc(c.hrs):"")+contactActs();
  if(hitTopic("contact",q))return "📞 "+esc(c.p1||"")+(c.p2?" / "+esc(c.p2):"")+(c.em?"<br>📧 "+esc(c.em):"")+contactActs();
  if(hitTopic("pay",q))return pT("For payment details please talk to our team — we arrange an easy schedule based on your work.","भुक्तानीसम्बन्धी विवरणका लागि कृपया टोलीसँग कुरा गर्नुहोस् — तपाईंको कामअनुसार सजिलो व्यवस्था मिलाइन्छ।","Bhuktani bare kripaya team sanga kura garnuhos — tapaiko kaam anusar sajilo byawastha milaincha.")+contactActs();
  if(hitTopic("quote",q))return pT("Price and quotation depend on the size of your work and the materials. Contact us with the details — we will send an estimate quickly.","मूल्य/कोटेसन तपाईंको कामको आकार र सामग्रीअनुसार फरक पर्छ। विवरणसहित सम्पर्क गर्नुहोस् — छिटै estimate पठाउँछौं।","Mulya/quotation tapaiko kaam ko size ra samagri anusar farak parchha. Bibaran sahit sampark garnuhos — chhitai estimate pathaunchhau.")+contactActs();
  if(hitTopic("visit",q))return pT("We offer a free site visit — we come to your place to measure, inspect and advise.","हामी निःशुल्क site visit गर्छौं — तपाईंको ठाउँमा आएर नाप-जाँच र सल्लाह दिन्छौं।","Hami nishulka site visit garchhau — tapaiko thau ma aayera nap-jach ra salah dinchhau.")+contactActs();
  if(hitTopic("projects",q)){var pj=PJv().slice(0,10).map(function(p){return "• "+esc(p.nm||p.nm_ne||"")+(p.loc?(" ("+esc(p.loc)+(p.yr?", "+esc(p.yr):"")+")"):"")}).join("<br>");if(pj)return pT("Some of our work:","हामीले गरेका केही काम:","Hamile gareka kehi kaam:")+"<br>"+pj+"<br><br>"+pT("See the Projects section of the website for more.","थप हेर्न website को Projects section हेर्नुहोस्।","Thap herna website ko Projects section hernuhos.")+contactActs()}
  if(hitTopic("social",q)){var fb="";try{if(typeof OFFICIAL_FB==="string"&&OFFICIAL_FB)fb='<div class="prkai-acts"><a href="'+esc(OFFICIAL_FB)+'" target="_blank" rel="noopener">📘 Facebook</a></div>'}catch(e){}return pT("You can find us on Facebook as <b>Prerak Multipurpose Company Pvt. Ltd.</b> and on Instagram as <b>@asrayacreate</b>.","हामीलाई Facebook मा <b>Prerak Multipurpose Company Pvt. Ltd.</b> र Instagram मा <b>@asrayacreate</b> नाममा भेट्न सक्नुहुन्छ।","Hamilai Facebook ma <b>Prerak Multipurpose Company Pvt. Ltd.</b> ra Instagram ma <b>@asrayacreate</b> naam ma bhetna saknuhunchha.")+fb+contactActs()}
  if(hitTopic("service",q))return svcListAnswer()
  return null}
function fallbackMsg(){return pT("I don't have confirmed information on that right now. Ask the team directly below — they will reply quickly.","यसबारे मसँग अहिले पक्का जानकारी छैन। तल सिधै सोध्नुहोस् — टोलीले तुरुन्तै जवाफ दिन्छ।","Yesbare ma sanga ahile pakka jankari chhaina. Tala sidhai sodhnuhos — team le turuntai jawaf dinchha.")+contactActs()}

function nowLabel(){try{return new Date().toLocaleTimeString("ne-NP",{hour:"2-digit",minute:"2-digit"})}catch(e){return ""}}
function addMsg(kind,html){var m=document.createElement("div");m.className="prkai-m "+kind;m.innerHTML=html;
  if(kind==="bot"){try{
    var meta=document.createElement("div");meta.className="prkai-meta";
    meta.innerHTML='<time>'+esc(nowLabel())+'</time><span class="prkai-fb"><button type="button" title="राम्रो जवाफ">👍</button><button type="button" title="सुधार्नुपर्छ">👎</button></span>';
    var btns=meta.querySelectorAll("button");
    btns.forEach(function(b){b.onclick=function(){btns.forEach(function(x){x.classList.remove("picked")});b.classList.add("picked")}});
    m.appendChild(meta);
  }catch(e){}}
  $("#prkAiMsgs").appendChild(m);$("#prkAiMsgs").scrollTop=1e6;return m}
function buildCtx(){try{
  var d=_D(),c=C(),co=CO(),L=[];
  L.push("Company: "+(co.name||"PRERAK")+" "+(co.sub||"Multipurpose Pvt. Ltd.")+(co.tag?" — "+co.tag:""));
  if(c.addr)L.push("Address: "+c.addr);
  if(c.hrs)L.push("Opening hours: "+c.hrs);
  if(c.p1||c.p2)L.push("Phone: "+[c.p1,c.p2].filter(Boolean).join(", "));
  if(c.wa)L.push("WhatsApp: +"+String(c.wa).replace(/^\+/,""));
  if(c.em)L.push("Email: "+c.em);
  var kb=KB();
  if(kb.length)L.push("KNOWN ANSWERS (use these first, they are authoritative):\n"+kb.slice(0,40).map(function(x){return "Q: "+(x.q||"")+"\nA: "+String(x.a||"").slice(0,400)}).join("\n"));
  var sv=SVv();
  if(sv.length)L.push("Main work (number 1) — construction & interior services:\n"+sv.slice(0,16).map(function(s){return "- "+(s.nm||"")+(s.desc?": "+String(s.desc).slice(0,110):(s.ne?" ("+String(s.ne)+")":""))}).join("\n"));
  L.push("Second line of work (number 2) — Digital & IT Solutions: own software/apps — Yaan (flagship: booking, ticketing and payment platform for Sumo/EV transport committees; 5 connected apps for customer, counter, sarathi/driver, owner and admin; GPS tracking, push notifications; https://yaan-customer.vercel.app), Ganak (57 calculators/tools PWA for Nepali users), ShuddhaType (Nepali keyboard Android app), PRERAK CRM (customer/estimate/quotation management), EstimatePro (estimating ERP for construction; https://estimateproerp.com), Doctor Saap (health mobile app). IT services — smart boards and IT equipment (displays, projectors, computers, laptops, printers, scanners); digital classrooms, ICT labs, AV systems and office automation; CCTV, networking and biometric attendance; software, mobile app, web development, database and IT/AI consulting; UPS, inverters and solar power systems (supply and installation).");
  var fq=FQv();
  if(fq.length)L.push("FAQs:\n"+fq.slice(0,8).map(function(f){return "Q: "+(f.en_q||f.ne_q||"")+"\nA: "+String(f.en_a||f.ne_a||"").slice(0,180)}).join("\n"));
  var pj=PJv();
  if(pj.length)L.push("Completed projects:\n"+pj.slice(0,10).map(function(p){return "- "+(p.nm||"")+(p.loc?" ("+p.loc+(p.yr?", "+p.yr:"")+")":"")}).join("\n"));
  var pr=Array.isArray(d.pricing)?d.pricing:[];
  if(pr.length)L.push("Construction packages (names only): "+pr.slice(0,6).map(function(x){return x.nm||""}).join(", "));
  L.push("Cost rule: Prerak does not publish construction or interior rates. Never give a per-sq-ft rate or any cost figure. Tell the customer the cost depends on site, design, size and materials, and ask them to call 9801069733, WhatsApp, or book a free site visit for a written quote.");
  try{if(typeof OFFICIAL_FB==="string"&&OFFICIAL_FB)L.push("Facebook page: Prerak Multipurpose Company Pvt. Ltd. — "+OFFICIAL_FB+" | Instagram: @asrayacreate")}catch(e){}
  return L.join("\n").replace(/(NPR|Rs\.?|रु\.?)?\s*[\d०-९][\d०-९,]*\s*\+?\s*(\/|per|प्रति)\s*(sq\.?\s*f(ee|oo)?t|square\s*f(ee|oo)t|वर्ग\s*(फिट|फुट))/gi,"(cost on request)").slice(0,6800);
}catch(e){return "Company: PRERAK Multipurpose Pvt. Ltd., Hetauda, Nepal"}}
function prkFmt(t){try{
  var s=esc(String(t));
  s=s.replace(/\*\*([^*\n]{1,120}?)\*\*/g,"<b>$1</b>");
  s=s.replace(/^[ \t]*[\*\-•][ \t]+/gm,"<span class=\"pkb\">•</span> ");
  s=s.replace(/\*/g,"");
  s=s.replace(/\n{3,}/g,"\n\n").replace(/\n/g,"<br>");
  return s
}catch(e){return esc(String(t)).replace(/\n/g,"<br>")}}
window.prkFmt=prkFmt;
function aiAsk(q){var u=cfg().url;busy=true;$("#prkAiSendBtn").disabled=true;
  var typing=addMsg("bot typing","<span></span><span></span><span></span>");
  var ctl=("AbortController"in window)?new AbortController:null;
  var to=setTimeout(function(){try{ctl&&ctl.abort()}catch(e){}},22000);
  var lg=plangOf(q);PLG=lg;
  fetch(u,{method:"POST",headers:{"Content-Type":"application/json"},signal:ctl?ctl.signal:undefined,
    body:JSON.stringify({messages:hist.concat([{role:"user",content:q}]).slice(-8),context:buildCtx(),lang:lg})})
  .then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json()})
  .then(function(j){clearTimeout(to);typing.remove();
    var rep=(j&&typeof j.reply==="string")?j.reply.trim():"";
    if(!rep)throw new Error("empty");
    addMsg("bot",prkFmt(rep));
    hist.push({role:"user",content:q},{role:"assistant",content:rep});hist=hist.slice(-8);
  })
  .catch(function(){clearTimeout(to);try{typing.remove()}catch(e){}
    addMsg("bot",localAnswer(q)||fallbackMsg());
  })
  .finally(function(){busy=false;$("#prkAiSendBtn").disabled=false});
}
window.prkAiSend=function(txt){try{
  var inp=$("#prkAiInput");var q=(typeof txt==="string"?txt:(inp&&inp.value||"")).trim();
  if(!q||busy)return;
  var now=Date.now();if(now-lastSend<1800)return;lastSend=now;
  if(inp&&typeof txt!=="string")inp.value="";
  addMsg("usr",esc(q));
  if(++sent>30){PLG=plangOf(q);addMsg("bot",pT("That is a lot of questions — please contact us directly.","धेरै प्रश्न भए — कृपया सिधै सम्पर्क गर्नुहोस्।","Dherai prashna bhaye — kripaya sidhai sampark garnuhos.")+contactActs());return}
  var c=cfg();
  if(c.url&&c.on){aiAsk(q)}
  else{addMsg("bot",localAnswer(q)||fallbackMsg())}
}catch(e){}};
window.prkAiToggle=function(open){var p=$("#prkAiPanel");if(!p)return;
  var willOpen=(typeof open==="boolean")?open:!p.classList.contains("open");
  p.classList.toggle("open",willOpen);
  try{document.body.classList.toggle("prkai-open",willOpen)}catch(e){}
  if(willOpen){try{var _h=document.getElementById("prkAiHint");if(_h)_h.remove()}catch(e){}}
  if(willOpen&&!p.dataset.greeted){p.dataset.greeted="1";
    addMsg("bot","नमस्ते! 🙏 म <b>"+esc(CO().name||"PRERAK")+"</b> को सहायक हुँ। सेवा, समय, ठेगाना, मूल्य — जे सोधे पनि हुन्छ। (Nepali / English / romanized — सबै मिल्छ)"+(function(){try{var b=document.getElementById("prkBuildBadge");return b&&window.PRK_DEV&&b.textContent.trim()?'<span style="display:block;margin-top:5px;font-size:.58rem;opacity:.5;letter-spacing:.5px;">'+esc(b.textContent)+"</span>":""}catch(e){return ""}})());
  }
  if(willOpen){var i=$("#prkAiInput");if(i)setTimeout(function(){try{i.focus()}catch(e){}},150)}
};
function injectWidget(){try{
  if($("#prkAiFab"))return;
  var fab=document.createElement("button");fab.id="prkAiFab";fab.type="button";fab.title="PRERAK Assistant";fab.innerHTML='💬<span class="prkai-dot"></span>';fab.onclick=function(){window.prkAiToggle()};
  document.body.appendChild(fab);
  var hint=document.createElement("div");hint.id="prkAiHint";
  hint.innerHTML='नमस्ते! 🙏 <b style="color:#8a6414">प्रेरक मल्टिपर्पोज</b>मा स्वागत छ।<small>निर्माण · इन्टेरियर · UPVC — जे सोधे पनि हुन्छ, म सहयोग गर्छु! 👋</small>';
  hint.onclick=function(){window.prkAiToggle(true)};
  document.body.appendChild(hint);
  setTimeout(function(){try{hint.classList.add("show")}catch(e){}},2200);
  setTimeout(function(){try{hint.classList.add("bye");setTimeout(function(){try{hint.remove()}catch(e){}},450)}catch(e){}},16000);
  var p=document.createElement("div");p.id="prkAiPanel";
  p.innerHTML='<div class="prkai-hd"><div class="prkai-av">🏠</div><div class="prkai-hd-t"><b>PRERAK Assistant</b><span>अनलाइन · तुरुन्तै जवाफ</span></div><button class="prkai-x" type="button" onclick="prkAiToggle(false)">✕</button></div>'
   +'<div class="prkai-msgs" id="prkAiMsgs" role="log" aria-live="polite" aria-label="कुराकानी · Conversation"></div>'
   +'<div class="prkai-chips">'
   +'<button class="prkai-chip" type="button" onclick="prkAiSend(\'हाम्रा सेवाहरू के-के छन्?\')">🛠️ सेवा</button>'
   +'<button class="prkai-chip" type="button" onclick="prkAiSend(\'समय र ठेगाना\')">📍 समय/ठेगाना</button>'
   +'<button class="prkai-chip" type="button" onclick="prkAiSend(\'सम्पर्क नम्बर\')">📞 सम्पर्क</button>'
   +'<button class="prkai-chip" type="button" onclick="prkAiSend(\'quote कसरी लिने?\')">📋 Quote</button>'
   +'</div>'
   +'<div class="prkai-in"><input id="prkAiInput" type="text" maxlength="400" placeholder="प्रश्न लेख्नुहोस् (Nepali/English)..." onkeydown="if(event.key===\'Enter\')prkAiSend()"><button class="prkai-send" id="prkAiSendBtn" type="button" onclick="prkAiSend()">➤</button></div>';
  document.body.appendChild(p);
}catch(e){}}

/* ---------- Admin: AI Assistant settings + AI Knowledge ---------- */
var IV_QS=[
 {q:"भुक्तानी कसरी लिनुहुन्छ? (advance, किस्ता, नगद/बैंक आदि)",ex:"How do you take payment?"},
 {q:"Site visit कति दिनभित्र र निःशुल्क हो कि?",ex:"Is site visit free and how soon?"},
 {q:"काममा warranty/guarantee कति दिने?",ex:"What warranty do you give?"},
 {q:"कुन-कुन क्षेत्र/जिल्लामा सेवा दिनुहुन्छ?",ex:"Which areas do you serve?"},
 {q:"Quotation कति समयमा र कसरी दिनुहुन्छ?",ex:"How and when do you give a quote?"},
 {q:"तपाईंलाई अरूभन्दा फरक बनाउने कुरा के हो?",ex:"What makes you different?"},
 {q:"काम सुरु गर्नुअघि ग्राहकले के तयारी गर्नुपर्छ?",ex:"What should a client prepare first?"},
 {q:"कति वर्षको अनुभव र कति काम सम्पन्न?",ex:"How many years of experience?"}
];
function saveSettingsSoft(){try{saveData()}catch(e){}}
function kbRender(){try{
  var wrap=$("#apKbList");if(!wrap)return;var kb=KB();
  if(!kb.length){wrap.innerHTML='<div style="font-size:.74rem;color:#9fb0c7;padding:8px 0;">अझै कुनै knowledge छैन। तल थप्नुहोस् वा Interview सुरु गर्नुहोस्।</div>';return}
  wrap.innerHTML=kb.map(function(it,i){return '<div class="kb-item"><div class="kb-it-txt"><b>'+esc(it.q||"")+'</b><span>'+esc(it.a||"")+'</span></div><button class="abtn" type="button" onclick="apKbEdit('+i+')">✎</button><button class="abtn" type="button" onclick="apKbDel('+i+')">🗑</button></div>'}).join("");
}catch(e){}}
window.apKbAdd=function(){try{
  var d=_D();if(!d.settings)d.settings={};if(!Array.isArray(d.settings.aiKb))d.settings.aiKb=[];
  var q=(($("#apKbQ")||{}).value||"").trim(),a=(($("#apKbA")||{}).value||"").trim();
  if(!q||!a){if(typeof showToast==="function")showToast("⚠️ प्रश्न र जवाफ दुवै लेख्नुहोस्");return}
  var ei=(($("#apKbEditIdx")||{}).value||"-1"),idx=parseInt(ei,10);
  var item={q:q.slice(0,120),a:a.slice(0,400)};
  if(idx>=0&&idx<d.settings.aiKb.length){d.settings.aiKb[idx]=item;if(typeof showToast==="function")showToast("✅ Knowledge updated")}
  else{if(d.settings.aiKb.length>=40){if(typeof showToast==="function")showToast("⚠️ अधिकतम ४० वटा मात्र");return}d.settings.aiKb.push(item);if(typeof showToast==="function")showToast("✅ Knowledge added")}
  if($("#apKbQ"))$("#apKbQ").value="";if($("#apKbA"))$("#apKbA").value="";if($("#apKbEditIdx"))$("#apKbEditIdx").value="-1";
  saveSettingsSoft();kbRender();
}catch(e){}};
window.apKbEdit=function(i){try{var kb=KB();if(i<0||i>=kb.length)return;
  if($("#apKbQ"))$("#apKbQ").value=kb[i].q||"";if($("#apKbA"))$("#apKbA").value=kb[i].a||"";if($("#apKbEditIdx"))$("#apKbEditIdx").value=String(i);
  var q=$("#apKbQ");if(q)q.focus();
}catch(e){}};
window.apKbDel=function(i){try{var d=_D();if(!d.settings||!Array.isArray(d.settings.aiKb))return;if(i<0||i>=d.settings.aiKb.length)return;
  d.settings.aiKb.splice(i,1);saveSettingsSoft();kbRender();if(typeof showToast==="function")showToast("🗑 हटाइयो");
}catch(e){}};
var ivIdx=-1;
window.apKbInterviewStart=function(){ivIdx=0;apKbInterviewShow()};
window.apKbInterviewStop=function(){ivIdx=-1;var b=$("#apKbIvBox");if(b)b.style.display="none";var s=$("#apKbIvStart");if(s)s.style.display="";};
function apKbInterviewShow(){try{
  var box=$("#apKbIvBox"),start=$("#apKbIvStart");if(!box)return;
  if(ivIdx<0||ivIdx>=IV_QS.length){box.style.display="none";if(start)start.style.display="";if(typeof showToast==="function")showToast("🎉 Interview सकियो — knowledge भरियो!");ivIdx=-1;return}
  if(start)start.style.display="none";box.style.display="block";
  var qEl=$("#apKbIvQ"),pEl=$("#apKbIvProg");
  if(qEl)qEl.textContent=IV_QS[ivIdx].q;
  if(pEl)pEl.textContent="प्रश्न "+(ivIdx+1)+" / "+IV_QS.length;
  var a=$("#apKbIvA");if(a){a.value="";a.focus()}
}catch(e){}}
window.apKbInterviewNext=function(skip){try{
  var d=_D();if(!d.settings)d.settings={};if(!Array.isArray(d.settings.aiKb))d.settings.aiKb=[];
  if(!skip){var a=(($("#apKbIvA")||{}).value||"").trim();
    if(a){var q=IV_QS[ivIdx].q.replace(/\s*\([^)]*\)\s*$/,"");
      if(d.settings.aiKb.length<40){d.settings.aiKb.push({q:q.slice(0,120),a:a.slice(0,400)});saveSettingsSoft();kbRender()}}
    else{if(typeof showToast==="function")showToast("जवाफ लेख्नुहोस् वा Skip थिच्नुहोस्");return}}
  ivIdx++;apKbInterviewShow();
}catch(e){}};

window.apAiSave=function(){try{
  var d=_D();if(!d.settings)d.settings={};
  d.settings.aiChatUrl=(($("#apAiUrlInp")||{}).value||"").trim();
  d.settings.aiChatOn=!!(($("#apAiOnInp")||{}).checked);
  saveSettingsSoft();
  if(typeof showToast==="function")showToast("✅ AI Assistant settings saved");
}catch(e){}};
window.apAiTest=function(){try{
  var out=$("#apAiTestOut");var u=(($("#apAiUrlInp")||{}).value||"").trim();
  if(!u){if(out)out.textContent="⚠️ पहिले URL राख्नुहोस्";return}
  if(out)out.textContent="⏳ testing...";
  fetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:[{role:"user",content:"ping"}],context:"Company: PRERAK test",lang:"en"})})
  .then(function(r){return r.json()}).then(function(j){if(out)out.textContent=(j&&j.reply)?"✅ Worker OK!":"⚠️ जवाफ आएन — worker जाँच्नुहोस्"})
  .catch(function(){if(out)out.textContent="❌ जोडिएन — URL/internet जाँच्नुहोस्"});
}catch(e){}};
function injectAdminCard(){try{
  var sec=$("#sec-settings");if(!sec||$("#apAiCard"))return;
  var c=cfg();
  var card=document.createElement("div");card.className="ap-card";card.id="apAiCard";
  card.innerHTML='<h3 style="margin-bottom:4px;">🤖 AI Assistant (Chat Widget)</h3>'
   +'<p style="font-size:.74rem;color:#9fb0c7;margin-bottom:10px;">Website को chat assistant। Cloudflare Worker URL राखे साँचो AI जवाफ दिन्छ; नराखे पनि widget FAQ-mode मा चल्छ।</p>'
   +'<label style="font-size:.72rem;font-weight:700;display:block;margin-bottom:5px;">Worker URL</label>'
   +'<input id="apAiUrlInp" type="url" placeholder="https://prerak-ai.xxxx.workers.dev" value="'+esc(c.url)+'">'
   +'<div class="aic-row"><label style="display:flex;align-items:center;gap:8px;font-size:.76rem;cursor:pointer;"><input id="apAiOnInp" type="checkbox" '+(c.on?"checked":"")+' style="width:18px;height:18px;"> AI Assistant ON</label>'
   +'<button class="afsv" type="button" onclick="apAiSave()">💾 Save</button><button class="abtn" type="button" onclick="apAiTest()">🧪 Test</button>'
   +'<span id="apAiTestOut" style="font-size:.7rem;color:#9fb0c7;"></span></div>';
  var hdr=sec.querySelector(".ap-hdr");
  if(hdr&&hdr.nextSibling){sec.insertBefore(card,hdr.nextSibling)}else{sec.appendChild(card)}
  // KB card right after
  var kb=document.createElement("div");kb.className="ap-card";kb.id="apKbCard";
  kb.innerHTML='<h3 style="margin-bottom:4px;">🧠 AI Knowledge (Assistant लाई सिकाउनुहोस्)</h3>'
   +'<p style="font-size:.74rem;color:#9fb0c7;margin-bottom:10px;">यहाँ राखेको प्रश्न-जवाफ assistant ले सबैभन्दा पहिले प्रयोग गर्छ — public लाई तपाईंकै शब्दमा जवाफ दिन्छ। सबै device मा sync हुन्छ।</p>'
   +'<div id="apKbList" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;"></div>'
   +'<input type="hidden" id="apKbEditIdx" value="-1">'
   +'<label style="font-size:.72rem;font-weight:700;display:block;margin-bottom:5px;">प्रश्न / विषय</label>'
   +'<input id="apKbQ" type="text" maxlength="120" placeholder="जस्तै: भुक्तानी कसरी गर्ने?">'
   +'<label style="font-size:.72rem;font-weight:700;display:block;margin:8px 0 5px;">जवाफ</label>'
   +'<textarea id="apKbA" maxlength="400" rows="3" placeholder="assistant ले भन्ने जवाफ..." style="width:100%;box-sizing:border-box;background:#0f1626;border:1px solid rgba(148,163,184,.25);color:#e2e9f3;border-radius:9px;padding:9px;font-size:.82rem;font-family:inherit;"></textarea>'
   +'<div class="aic-row"><button class="afsv" type="button" onclick="apKbAdd()">➕ थप्नुहोस् / Save</button></div>'
   +'<div style="border-top:1px solid rgba(148,163,184,.15);margin:14px 0 10px;"></div>'
   +'<button class="abtn" id="apKbIvStart" type="button" onclick="apKbInterviewStart()" style="font-weight:700;">🎤 Interview सुरु गर्नुहोस् (८ प्रश्न)</button>'
   +'<div id="apKbIvBox" style="display:none;background:#0f1626;border:1px solid rgba(212,166,74,.3);border-radius:11px;padding:13px;margin-top:6px;">'
   +'<div id="apKbIvProg" style="font-size:.66rem;color:#d4a64a;font-weight:700;letter-spacing:1px;margin-bottom:6px;"></div>'
   +'<div id="apKbIvQ" style="font-size:.86rem;color:#f5ede0;font-weight:600;margin-bottom:8px;"></div>'
   +'<textarea id="apKbIvA" rows="3" placeholder="तपाईंको जवाफ..." style="width:100%;box-sizing:border-box;background:#152036;border:1px solid rgba(148,163,184,.25);color:#e2e9f3;border-radius:9px;padding:9px;font-size:.82rem;font-family:inherit;"></textarea>'
   +'<div class="aic-row"><button class="afsv" type="button" onclick="apKbInterviewNext(false)">✓ Save & अर्को</button><button class="abtn" type="button" onclick="apKbInterviewNext(true)">→ Skip</button><button class="abtn" type="button" onclick="apKbInterviewStop()">✕ रोक्नुहोस्</button></div>'
   +'</div>';
  card.parentNode.insertBefore(kb,card.nextSibling);
  kbRender();
}catch(e){}}
function boot(){injectWidget();var t=setInterval(function(){if($("#sec-settings")){injectAdminCard();clearInterval(t)}},600);setTimeout(function(){clearInterval(t)},20000)}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot)}else{boot()}
})();
