── 🏠 नयाँ (2026-12-31): होमपेजको नयाँ एनिमेटेड रूप ──
• सुरुमा जगदेखि आफैँ बन्ने घर; दशवटा काम घरको आ-आफ्नो ठाउँमा देखिन्छन्।
  कोड: index.html को <section class="nk" id="home">, assets/nk.css, assets/nk.js।
• nk.css वा nk.js फेर्दा index.html को ?v= पनि फेर्नुहोस्।
• पुरानो रूप फर्काउन: branch backup/home-before-new-look-2026-12-31 को
  index.html राख्नुहोस् र sw.js को cache नम्बर बढाउनुहोस्।
• Admin को hero photo र माथिको सानो tag अब होमपेजको सुरुमा देखिँदैन।
• sw.js cache prerak-cache-v29।


── 💰 नयाँ (2026-12-31): घर बनाउने नयाँ दर, बोल्ने सूचना card ──
• प्रति sq ft सुरु दर: Standard 3,300, Premium 3,600, Luxury 3,900+ (card, FAQ,
  Google ले पढ्ने data र AI च्याट — सबैमा)। काटिएको पुरानो मूल्य हटाइयो।
• Admin को save data मा पुरानो दर (2,500/3,000/3,500) छ। site-core.js को
  prkPriceFix ले त्यो पुरानो set मात्र नयाँमा फेर्छ; Admin → Pricing बाट
  पछि राखेको अर्को दर नै चल्छ।
• "बोल्ने सूचना" card र Play Store link: होमपेजको एप सूची र IT page।
• मूल्य card का सबै बुँदा Admin → Pricing बाटै आउँछन्; HTML को छोटो सूची मिल्दैन
  भने card फेरि बनाइन्छ (renderPricingSection)।
• sw.js cache prerak-cache-v25।


── 🪔 नयाँ (2026-12-31): दशैं–तिहार अफर हटाइयो ──
• "दशैं–तिहार विशेष: १०% सम्म छुट" अब कोडमै छैन: पात्रोको लाइभ सूचना पट्टी,
  सूचना बोर्ड, माथिको सूचना पट्टी, exit popup र WhatsApp सन्देश — सबैबाट हट्यो।
• कारण: FEST_END पछि पनि पात्रोको पट्टीमा देखिइरहेको थियो (.cn-it2 को
  display:inline-block!important ले लुकाउने नियमलाई छेकेको थियो)।
• Exit popup मा अब "नि:शुल्क साइट भिजिट" मात्र छ। अर्को वर्ष चाडको अफर राख्न
  Admin → Notice Board बाट From/To मितिसहित थप्नुहोस्।
• sw.js cache prerak-cache-v21।


── 🔢 नयाँ (2026-12-29): सेवाको क्रम ──
१) निर्माण तथा इन्टेरियर, २) सफ्टवेयर तथा IT — सबै ठाउँमा यही क्रम।
• होमपेज: hero पछि पहिले #services (माथि दुई card सहित), त्यसपछि #it-solutions।
  पहिले #services भएको ठाउँमा लुकेको prk-parity छ, ताकि अरू section को रङ नफेरियोस्।
• Menu, logo menu, footer, form/quote/CRM का सूची, FAQ, थप-विवरण panel, सूचना
  पट्टी, service page र AI च्याट — सबैमा IT दोस्रो।
• sw.js cache prerak-cache-v19।


── 🧭 नयाँ (2026-12-28, build PRK-ITPAGE · 2026-12-28): menu, IT को page, CRM ──
📱 फोनको ☰ menu: थिच्दा menu header को पट्टीभित्रै काटिन्थ्यो र कुनै link
   थिच्न मिल्दैनथ्यो (header को blur effect ले)। अब पूरै खुल्छ, सबै link
   चल्छन्। Menu खुला हुँदा सूचना पट्टी र तैरिने बटनले छोप्दैनन्।
📲 Tablet (769–1023px): "Free Quote", फोन, chat, EN/NE बटन दायाँतिर बाहिर
   जान्थे। अब फोनजस्तै ☰ menu आउँछ र सबै बटन देखिन्छन्। (CSS: prkTabletNav)
💻 Laptop/desktop (1024px+): काम नलाग्ने ☰ बटन हटाइयो (थिच्दा scroll मात्र
   रोकिन्थ्यो); पूरा menu माथि नै देखिन्छ।
🌐 नयाँ page: /software-it-solutions-hetauda/ — स्मार्ट बोर्ड, CCTV,
   नेटवर्किङ, सफ्टवेयर, UPS/सोलार र हाम्रा ६ एप। होमपेजको IT सेक्सन, अरू ७
   service page, sitemap.xml र llms.txt मा link छ।
📇 Admin CRM: सेवाको सूची अब contact form सँग ठ्याक्कै मिल्छ (१५ वटै)। पुराना
   नाम भएका lead edit गर्दा सेवा खाली हुँदैन (prkCrmSvcKeep)।
   ⚠️ #cf-service मा सेवा थप्दा #crm-svc मा पनि थप्नुहोस्।
🏷️ Hero को विवरण लाइनमा "Software & IT Solutions" थपियो (EN/NE)। पहिले save
   भएको पुरानो लाइन पनि आफैँ नयाँ हुन्छ; Admin ले आफैँ लेखेको लाइन बदलिँदैन।
🤖 Chatbot: "sewa k k chha?" जस्ता छोटा Roman नेपाली प्रश्नको जवाफ Roman
   नेपालीमै आउँछ।
📣 Sahayak (दुवै): "CCTV/स्मार्ट बोर्ड जडान" र "सफ्टवेयर/एप/वेबसाइट" विकल्प।
📄 ७ service page: IT को link र छुटेका नेपाली लेख (फोन, ठेगाना, होम)।
🔢 sw.js cache prerak-cache-v17।
🛡️ नछोइएका: hero शीर्षक, static stats 500+/13+, Firebase Auth, Super Admin
   gate, apWaBridge, apOtpDebugGuard, apHydrationHeal, hero stats sync, html
   lang="ne", सूचना पट्टी, section को क्रम र रङ, Ganak बटन।


── 📚 2026-12-15 देखि 12-25 सम्मका काम (पहिले यहाँ लेख्न छुटेका) ──
• 12-15 (z40): साना फोनमा ☰ बटन header मै अटाउने बनाइयो; मूल्य सेक्सनको
  काटिएको "पुरानो मूल्य" visitor लाई देखाइँदैन; सुनौलो अक्षर गाढा; GA4 का
  lead event तयार (असली Measurement ID राखेपछि मात्र केही पठाउँछ)।
• 12-15 (z41): दुई सेवा समूह छुट्याइयो — "निर्माण तथा इन्टेरियर" र
  "सफ्टवेयर तथा IT" (IT सेक्सनको माथि दुई card, prkTwoGroups)।
• 12-21: Google का लागि — schema मा स्थापना वर्ष, कार्यालय फोन र Facebook
  page; छोटो meta description; llms.txt; hero मुनि "हेटौंडामा निर्माण तथा
  इन्टेरियर कम्पनी" लाइन; निर्माण, इन्टेरियर, UPVC र जिप्समका page।
• 12-21: ठूला CSS/JS index.html बाट assets/ मा सारिए (index.html 1.25MB →
  375KB)। ⚠️ assets/ को file बदल्दा index.html मा त्यसको ?v= पनि बदल्नुहोस्।
• 12-23 (SVCPAGES): प्लम्बिङ, इलेक्ट्रिकल र सोलारका page; होमपेजका service
  card र footer बाट यी page मा link।
• 12-25: "बोल्ने सूचना" app को गोपनीयता page (privacy-bolne-suchana.html)।


── 📢 नयाँ (2026-12, build PRK-PERF · 2026-07-10z39): माथिको सूचना पट्टी ──
📋 सबै सेवा: पट्टीमा अब क्रमशः — 💻 नयाँ: सफ्टवेयर तथा IT समाधान, 🖥️ स्मार्ट
   बोर्ड/CCTV/नेटवर्किङ/बायोमेट्रिक/UPS-सोलार (दुवै IT सेक्सनको link), Admin
   का सूचना, अनि सबै सेवा: निर्माण, इन्टेरियर, UPVC, Aluminum, जिप्सम,
   इलेक्ट्रिकल, प्लम्बिङ, पेन्टिङ, रिनोभेसन, प्रिफ्याब, सिसा, सोलार (वाटर
   हिटर, गिजर, UPS, इन्भर्टर, सोलार प्रणाली), मोड्युलर किचन, वार्डरोब,
   फल्स सिलिङ, सामग्री आपूर्ति, नि:शुल्क साइट भिजिट, फोन। (पहिले Admin ले
   एउटा सूचना राखेपछि पट्टीमा त्यही र IT मात्र आउँथ्यो।) दोहोरिएका स्वतः हट्छन्।
⏩ गति: पहिले ~८ px/सेकेन्ड (धेरै ढिलो — एउटा पुरानो CSS "55s !important"
   ले गति अड्काएको थियो) → अब दुवै भाषामा ~५५ px/सेकेन्ड। Mouse लैजाँदा
   रोकिन्छ। "Reduce motion" रोज्नेलाई स्थिर। गति बदल्न index.html मा
   prkTickerSpeed को PX=55 फेर्नुहोस् (ठूलो = छिटो)।
🔢 Build PRK-PERF · 2026-07-10z39 · sw.js cache prerak-cache-v11।
🛡️ नछोइएका: तलको "लाइभ सूचना बोर्ड", admin सूचना, hero, stats, Firebase
   Auth, apWaBridge, apOtpDebugGuard, hero stats sync, html lang="ne" र
   z36–z38 का सबै काम।


── 🥇 नयाँ (2026-12, build PRK-PERF · 2026-07-10z38): सफ्टवेयर तथा IT सबैतिर पहिलो ──
📐 होमपेजको क्रम: Hero → "सफ्टवेयर तथा IT समाधान" → Four Guarantees →
   500+/13+ stats पट्टी → Project Showcase → हाम्रा सेवाहरू → … (अरू सबैको
   क्रम पहिलेकै)। IT सेक्सनसँगै लुकेको <section class="prk-parity"> पनि
   सरेको छ — दुवै सँगै भए पछिल्ला सबै section को रङ पहिलेकै रहन्छ
   (तीनै theme मा जाँचिएको)। सार्नु/हटाउनु परे दुवै सँगै।
🥇 IT पहिलो: माथिको menu र mobile menu (होम → IT समाधान → सेवाहरू …),
   logo थिच्दा खुल्ने "सेवाहरू" menu, footer "हाम्रा सेवाहरू", contact
   form, quote form र admin CRM को सेवा छनोट, "ℹ️ थप" panel (पहिलो लाइन +
   "हेर्नुहोस्" link)। "हाम्रा सेवाहरू" को १० वटा card मा IT card थपिएको छैन।
❓ FAQ: पहिलो प्रश्न "💻 तपाईंहरू सफ्टवेयर तथा IT सेवा पनि दिनुहुन्छ?"
   (page, FAQ schema/JSON-LD, FAQ data) + "💻 Software & IT" quick-ask बटन
   (quote form मा IT सन्देश सहित खुल्छ)।
🤖 Chatbot: "के के सेवा दिनुहुन्छ? / What services do you offer? / sewa
   k k chha?" जस्ता प्रश्नमा सेवा सूची आउँछ र पहिलो लाइन "💻 सफ्टवेयर
   तथा IT समाधान …" (पहिले यस्ता प्रश्नमा warranty को जवाफ वा "जानकारी
   छैन" आउँथ्यो)। Admin ले save गरेको FAQ सूचीमा पनि IT प्रश्न पहिलो
   जोडिन्छ (save नगरी, chatbot भित्र मात्र)। AI context र
   prerak-ai-worker.js मा पनि IT पहिलो।
   ⚠️ prerak-ai-worker.js फेरि Cloudflare मा paste + Deploy गर्नुहोस्।
🔢 Build PRK-PERF · 2026-07-10z38 · sw.js cache prerak-cache-v10।
🛡️ नछोइएका: hero शीर्षक, static stats 500+/13+, Firebase Auth, Super
   Admin gate, apWaBridge, apOtpDebugGuard, hero stats sync, html
   lang="ne", र z36/z37 का सबै काम (Ganak बटन, ticker, footer, badge)।


── ✨ नयाँ (2026-12, build PRK-PERF · 2026-07-10z37): सफ्टवेयर/IT को झलक ──
🦶 Footer (बायाँ): "Complete Construction, Interior & Software/IT
   Solutions — Hetauda, Nepal" / "सम्पूर्ण निर्माण, इन्टेरियर तथा
   सफ्टवेयर/IT सेवा — हेटौंडा, नेपाल"।
🏷️ Hero badge: "Construction · Interior · UPVC · Solar Heater · Software
   & IT — All in One" / "निर्माण · इन्टेरियर · UPVC · सोलार हिटर ·
   सफ्टवेयर र IT — सबै एकै ठाउँमा" (पहिले नेपालीमा ठेगाना मात्र थियो)।
   सबै फोनमा २ लाइनभित्र; नेपाली अक्षर अब छुट्टाछुट्टै देखिँदैनन्।
   Admin/Firestore मा पुरानो badge save भएको भए पनि नयाँमा बदलिन्छ।
   ३२०px फोनमा hero को लेख दायाँतिर काटिने पुरानो समस्या पनि मिल्यो।
🧭 माथिको menu: "Digital & IT" अब 1024px देखिका सबै laptop मा देखिन्छ।
   1024–1365px मा menu का अक्षर/खाली ठाउँ थोरै सानो, 1024–1279px मा
   logo छेउको "Hetauda" झण्डा लुक्छ — menu सधैं एक लाइनमा। (769–1023px
   tablet मा link hamburger/logo menu र footer मा।)
📢 Notice ticker: पहिलो सूचना सधैं "💻 नयाँ: सफ्टवेयर तथा IT समाधान —
   यान, Ganak, EstimatePro र अरू" (English पनि) — थिच्दा नयाँ सेक्सनमा
   पुगिन्छ। Admin का सूचनाहरू त्यसपछि उस्तै आउँछन्। हटाउनुपरे index.html
   मा window.PRK_IT_NOTICE=false राख्नुहोस्।
🧮 Ganak card: "खोल्नुहोस् ↗ / Open ↗" (asrayacreate.github.io/ganak) र
   सानो "▶ प्ले स्टोर / Play Store" बटन — दुवै नयाँ tab मा। अरू app
   card (ShuddhaType, PRERAK CRM, EstimatePro, Doctor Saap) मा बटन छैन।
🔢 Build PRK-PERF · 2026-07-10z37 · sw.js cache prerak-cache-v9।
🛡️ नछोइएका: hero शीर्षक "Ten Trades. One Team. One Handover." (र नेपाली),
   static stats 500+/13+, Firebase Auth, Super Admin gate, apWaBridge,
   apOtpDebugGuard, hero stats sync, html lang="ne", र z36 मा भनिएका
   सबै सुरक्षित features।


── 💻 नयाँ (2026-12, build PRK-PERF · 2026-07-10z36): "सफ्टवेयर तथा IT समाधान" ──
📍 कहाँ: होमपेजमा "हाम्रा सेवाहरू" सेक्सनको ठीक पछि नयाँ ठूलो सेक्सन
   (id="it-solutions")। Eyebrow "IT & Smart Solutions / IT तथा स्मार्ट
   समाधान", शीर्षक "Digital & IT Solutions / सफ्टवेयर तथा IT समाधान"।
   सीधा link: prerakmultipurpose.com/#it-solutions
   (अंग्रेजीमा खोल्न: prerakmultipurpose.com/?lang=en#it-solutions)
🅰️ भाग क — "हाम्रा Software/App": यान (Yaan) ठूलो card (५ वटा
   interlinked app, ट्रिप बुकिङ · टिकट · भुक्तानी · GPS · पुश नोटिफिकेसन,
   "खोल्नुहोस्" बटनले yaan-customer.vercel.app नयाँ tab मा खोल्छ) +
   Ganak, ShuddhaType, PRERAK CRM, EstimatePro, Doctor Saap साना card
   (सबै बराबर; Live / In development जस्ता चिनो छैनन्)।
🅱️ भाग ख — "IT सेवा दायरा" (प्रबन्धपत्र दफा ५(१)): स्मार्ट बोर्ड/IT
   उपकरण · डिजिटल क्लासरुम/अफिस अटोमेसन · सीसीटीभी/नेटवर्किङ/बायोमेट्रिक ·
   सफ्टवेयर/एप/वेब/AI परामर्श · पावर ब्याकअप तथा सोलार (UPS, इन्भर्टर,
   सोलार प्रणाली)। तल WhatsApp/फोन बटन। फर्निचर, सब-कन्ट्र्याक्ट र
   बोलपत्र राखिएको छैन। पुरानो कम्पनी नाम कतै राखिएको छैन।
🔗 Link: माथिको menu (1300px भन्दा चौडा screen मा "Digital & IT /
   IT समाधान"), logo थिच्दा खुल्ने "सेवाहरू" menu (💻 सफ्टवेयर र IT),
   mobile menu, footer "हाम्रा सेवाहरू" सूची, र contact form को सेवा
   छनोटमा "Software & IT Solutions"।
☀️ सोलार: "हामी सोलार प्यानल, ब्याट्री वा इन्भर्टर दिँदैनौं" वाक्य
   सबैतिरबाट हटाइयो → "हामी UPS, इन्भर्टर र सोलार प्रणालीको आपूर्ति
   तथा जडान पनि गर्छौं।" (FAQ, FAQ schema/JSON-LD, पुराना saved/Firestore
   FAQ स्वतः, meta/og/twitter description, JSON-LD सेवा सूची, chatbot)।
🤖 Chatbot: FAQ-mode मा CCTV, software, app, smart board, inverter,
   UPS, Yaan… सोध्दा IT जवाफ + "IT समाधान हेर्नुहोस्" link। AI-mode को
   context र prerak-ai-worker.js (SYSTEM_PROMPT को अन्तिम वाक्य +
   BUSINESS_FACTS) मा पनि नयाँ जानकारी।
   ⚠️ अनिवार्य: नयाँ prerak-ai-worker.js लाई Cloudflare → Workers →
   prerak-ai → Edit code मा पूरै paste गरी Deploy गर्नुहोस् (नगरेसम्म AI
   जवाफमा पुरानै "inverter दिँदैनौं" नियम चल्छ)।
🌐 ?lang=en / ?lang=ne: पहिले साइटमा थिएन — अब address मा राखे सोही
   भाषामा खुल्छ (cloud settings आएपछि पनि); EN/NE बटन थिचेपछि visitor
   को रोजाइ चल्छ।
🧭 Menu/footer link: lazy-render (content-visibility) का कारण पहिले
   पहिलो click मा section भन्दा माथि/तल रोकिन्थ्यो — अब scroll रोकिएपछि
   ठीक section मा पुग्छ (सबै # link मा लागू; prkAnchorSettle)।
🎨 Theme: corporate/dark/saffron तीनैमा र mobile मा जाँचियो। पछिल्ला
   section को रङ (nth-child) नबिग्रियोस् भनेर नयाँ सेक्सनपछि खाली लुकेको
   <section class="prk-parity"> राखिएको छ — नहटाउनुहोस्।
🔢 Build: PRK-PERF · 2026-07-10z36 · sw.js cache prerak-cache-v8
   (पुराना visitor ले पनि नयाँ page पाउँछन्) · manifest description मा
   "Solar · IT Solutions"।
🛡️ नछोइएका (जस्ताको तस्तै): Firebase Auth login, Super Admin gate
   (salted SHA-256), apOtpDebugGuard, apWaBridge (WhatsApp form → CRM
   lead, २ मिनेट dedupe), hero stats sync, static stats 500+/13+,
   html lang="ne", Cloud Save Verify fix, Hero/Ticker/Notice Board
   layout, _imgFB placeholder र IndexedDB hydration, festive, admin
   panel, sahayak फाइलहरू। "१० सेवा" को services grid पनि उस्तै।
✏️ Content बदल्न: index.html मा id="it-solutions" खोज्नुहोस् — हरेक
   card मा <span class="en"> (English) र <span class="ne np"> (नेपाली)।


── 🛠️ नयाँ (2026-10): DEVELOPER / ADMIN पट्टी — live site मा नदेखिने ──
✅ "PRERAK build PRK-PERF …" सूचना र footer को build नम्बर अब live site
   (prerakmultipurpose.com) मा कहिल्यै देखिँदैन — admin लाई पनि होइन।
   File आफ्नै computer मा खोल्दा (file://) वा localhost मा मात्र
   देखिन्छ। Build नाम बदल्न index.html मा PRK_BUILD खोज्नुहोस्।
🔐 "⚙️ Admin Mode Active · Dashboard · Exit" पट्टी: login गरेका admin
   लाई मात्र। Page फेरि खोल्दा पुरानो login (२४ घण्टा) Firebase ले
   admin account नै sign-in छ भनी पुष्टि गरेपछि मात्र फर्किन्छ।
   Browser मा नक्कली flag राखेर कसैले admin पट्टी खोल्न सक्दैन।
🚪 काम सकेपछि "🚪 Exit" थिच्नुहोस् — यसले Firebase बाट पनि sign out
   गर्छ (अरूको/साझा computer मा विशेष गरी)।


── 🪔 नयाँ (2026-10): दशैं–तिहार FESTIVE THEME (अस्थायी) ──
📢 माथिको सूचना पट्टी (दायाँबाट बायाँ सर्ने): सबैभन्दा अगाडि
   "🪔 दशैं-तिहार विशेष अफर: सम्पूर्ण निर्माण तथा इन्टेरियर सेवामा १०%
   सम्म छुट!" (सुनौलो), "🏠 नि:शुल्क साइट भिजिट" (हरियो), मिति अनुसारको
   शुभकामना (रातो), अनि तलको "लाइभ सूचना बोर्ड" र पात्रो पट्टीका सबै
   सूचना + Admin का ticker सूचना — दोहोरिएका स्वतः हट्छन्।
✨ सजावट: सूचना पट्टीमुनि झिलिमिली बत्ती, तलका दुवै कुनामा बलेको दियो,
   बिस्तारै झर्ने सयपत्री, रातो टीका, हरियो जमरा र साना चंगा, hero मा
   उड्ने चंगा र हल्का पटका।
🙏 शुभकामना: पेजमा बेलाबेला (पहिलो ~१० सेकेन्डमा, त्यसपछि हरेक २.५
   मिनेटमा, एक visit मा बढीमा ४ पटक) देवनागरीमा शुभकामना देखिन्छ —
   कात्तिक ८ (Oct 25) सम्म दशैं, कात्तिक २५ (Nov 11) सम्म तिहार,
   त्यसपछि छठ। शब्द बदल्न index.html मा prkFestGreet खोज्नुहोस्।
🎵 धुन: बायाँ तल दियो भएको 🎵 बटन थिचेपछि मात्र Sur Sudha को "दशैं
   मंगल धुन" (YouTube, video Adhpa0b-DZg) बज्छ — player लुकेको, आवाज
   मात्र; बज्न थाल्दा "♪ दशैं मंगल धुन · सुर सुधा" लेखिन्छ। ⚠️ YouTube
   को API नियमले player देखिने हुनुपर्ने भन्छ; समस्या आए index.html
   मा ytHidden:false गर्नुहोस् (सानो card मा देखिन्छ) वा अनुमति भएको
   mp3 राख्नुहोस् (musicUrl:"music/dashain.mp3")। YouTube ले बजाउन
   नदिए browser को आफ्नै मौलिक धुन बज्छ।
⚡ Performance: सबै एनिमेशन/धुन festive.js मा — page पूरै load भएपछि
   मात्र आउँछ; YouTube को code 🎵 थिचेपछि मात्र। "Reduce motion"
   रोज्नेलाई झर्ने/पड्कने छैन; admin mode मा केही देखिँदैन।
⏹️ बन्द गर्ने: (१) Admin → Components → "🪔 Festive Theme" off (सबै
   visitor का लागि), वा (२) index.html मा PRK_FESTIVE को on:false।
   एउटा भाग मात्र: petals / kite / crackers / lights / diyas /
   greetings / music:false। FEST_END (छठ, 2026-11-16) पछि आफैं बन्द।
🗑️ पूरै हटाउने (चाहे): festive.js मेटाउनुहोस् र index.html मा
   "FESTIVE THEME" र "Festive top ticker" लेखिएका <script> हटाउनुहोस्।


── 📅 नयाँ (2026-10): पात्रोको नेपाली मिति ──
✅ "आजको पात्रो" को विक्रम सम्वत् अब प्रकाशित पात्रोको महिना-दिन
   तालिकाबाट निकालिन्छ (पहिले १–३ दिन फरक पर्थ्यो)। English मोडमा
   पनि मिति र बार देखिन्छ (जस्तै 2083 Ashwin 24, Saturday)।
🗓️ हरेक वर्ष एकपटक: index.html मा BS_YEARS खोजेर नयाँ वर्षको
   [वैशाख १ को अंग्रेजी मिति, १२ महिनाका दिन] थप्नुहोस्। २०८३ जाँचिएको
   छ; २०८४ को सुरु र साउन १ जाँचिएको, बाँकी महिना पात्रो हेरेर मिलाउनुहोस्।
💬 शनिबारको "साइट भिजिट १०% डिस्काउन्ट" सन्देश हटाइयो (साइट भिजिट
   त सधैं नि:शुल्क छ) — अब "शनिबार पनि WhatsApp मा सन्देश पठाउनुहोस्"।


── ✅ नयाँ (2026-10): विश्वास र पारदर्शिता ──
🚫 नक्कली "Rajan K. from Hetauda requested a site visit…" जस्ता
   activity popup पूरै हटाइए।
🪔 दशैं–तिहार offer र चाडपर्वका सूचना index.html को FEST_END
   मिति (अहिले "2026-11-16", छठ) सम्म मात्र देखिन्छन्, त्यसपछि
   आफैं हट्छन्। अर्को वर्ष फेरि चलाउन index.html मा FEST_END
   खोजेर नयाँ मिति राख्नुहोस्। Admin notice को From/To मिति पनि
   अब लागू हुन्छ।
🎁 Exit popup (page छोड्न लाग्दा): FEST_END सम्म "दशैं–तिहार
   अफर · छठसम्म — १०% सम्म छुट", त्यसपछि "नि:शुल्क साइट भिजिट"
   (छुट बिना)। "Limited Offer" भन्ने सधैंभरिको अफर हटाइयो।
⭐ "4.9/5 Happy Clients" (प्रमाण नभएको rating) को सट्टा
   "10 सेवा एउटै छानामुनि"। साँचो Google rating राख्न
   Admin → Hero → Stats को तेस्रो box मा rating र label लेख्नुहोस्।
🖼️ Projects मा इन्टरनेटको stock फोटो (images.unsplash.com) भएका
   card देखिँदैनन् — Admin → Projects मा आफ्नो वास्तविक फोटो
   हालेपछि आफैं देखिन्छन्।
💬 Testimonials: पहिलेका सबै review (Ram Bahadur Thapa, Sumitra Devi
   Shrestha आदि) र "127+ verified reviews" भन्ने दाबी नक्कली भएकाले
   हटाइए। एउटा पनि साँचो review नभएसम्म website मा Testimonials
   section र footer को "Reviews" link लुक्छन्। साँचो ग्राहकको
   review (अनुमति लिएर) Admin → Testimonials → Save Testimonial बाट
   थप्नुहोस् — section आफैं देखिन्छ; त्यहीँबाट Delete पनि गर्न सकिन्छ।
🔒 privacy-policy.html = website को गोपनीयता नीति (contact form र
   footer को link)। privacy.html चाहिँ Ganak app को हो — नछुनुहोस्।
❓ 404.html = गलत/पुरानो link खोल्दा देखिने page (Home, फोन,
   WhatsApp बटनसहित)।


── 🔐 नयाँ (2026-10): ADMIN PASSWORD सुरक्षा — एकपटक गर्नैपर्ने ──
⚠️ पहिले admin/super-admin password को hash (SHA-256) website को
   HTML र सार्वजनिक Firestore (siteSettings/main) मा खुला थियो —
   जो कोहीले copy गरेर कमजोर password अनुमान गर्न सक्थ्यो।
   अब हटाइयो: HTML मा छैन, Firestore मा लेखिँदैन/पढिँदैन, र admin
   ले अर्को पटक Save गर्दा Firestore बाट पनि मेटिन्छ।
   (2026-12-31 देखि: Save नगरे पनि, admin ले login गर्नेबित्तिकै मेटिन्छ।)
🔑 Login: यो device मा save भएको password, नत्र Firebase Auth
   (admin email + password) बाट जाँचिन्छ। Password बिर्से login
   box मा "Forgot password? Send reset email" थिच्नुहोस् — Firebase
   ले admin email मा reset link पठाउँछ।
✅ अनिवार्य (एकपटक): पुरानो password सार्वजनिक भइसकेकोले
   Admin → Settings → Change Password बाट नयाँ बलियो password
   राख्नुहोस् (अब यसले Firebase Auth को password पनि सँगै बदल्छ)।
🛡️ Firestore Rules (सिफारिस): siteSettings मा admin ले मात्र लेख्न
   पाओस् — आफ्नो rules भित्र यो पनि थप्नुहोस्/मिलाउनुहोस्:

    match /siteSettings/{doc} {
      allow read: if true;
      allow write: if request.auth != null
        && request.auth.token.email == 'asrayacreate.ac@gmail.com';
    }
    match /stats/{doc} {
      allow read: if request.auth != null
        && request.auth.token.email == 'asrayacreate.ac@gmail.com';
      allow create, update: if request.resource.data.keys().hasOnly(['wa','call','mail']);
    }


── 🤖 नयाँ (2026-10): PRERAK ASSISTANT — भाषा नियम + SOLAR ──
🗣️ Assistant ले अब प्रयोगकर्ताकै भाषा र लिपिमा जवाफ दिन्छ:
   नेपाली (देवनागरी) → नेपाली · Roman नेपाली ("K chha khabar") →
   Roman नेपाली · English → English · हिन्दी → हिन्दी
   (site को EN/NE बटनले होइन)।
📜 स्थायी System Prompt: prerak-ai-worker.js को SYSTEM_PROMPT —
   Gemini को systemInstruction मा पठाइन्छ। बदल्नुपरे त्यही text
   मात्र फेर्नुहोस् र Cloudflare मा फेरि paste + Deploy गर्नुहोस्।
☀️ Solar (2026-12 देखि): UPS, इन्भर्टर, सोलार प्रणाली, सोलार वाटर
   हिटर र गिजरको आपूर्ति तथा जडान — माथिको "सफ्टवेयर तथा IT समाधान" हेर्नुहोस्।
⚠️ अनिवार्य: नयाँ prerak-ai-worker.js लाई Cloudflare → Workers →
   prerak-ai → Edit code मा पूरै paste गरी Deploy गर्नुहोस्।
   (paste नगरेसम्म AI जवाफमा पुरानै नियम चल्छ; website को
   FAQ-mode जवाफ भने तुरुन्तै नयाँ नियममा चल्छ)


── 📨 नयाँ (2026-10): CONTACT FORM → FIREBASE "inquiries" ──
✅ Form का सबै ५ विवरण अनिवार्य; नाम/फोन/ठेगाना/सेवा/सन्देश
   कडाइका साथ जाँचिन्छ (नेपाली नम्बर, देवनागरी अंक पनि चल्छ)।
☁️ "कोट अनुरोध" थिचेपछि inquiry Firebase Firestore को
   `inquiries` collection मा save हुन्छ → सफल भए हरियो
   "अनुरोध प्राप्त भयो!" (सन्दर्भ नं. PRK-XXXXXX सहित),
   असफल भए रातो panel (फेरि प्रयास / WhatsApp / फोन)।
📥 Admin login गरेपछि ती inquiries आफैं CRM मा "New" lead भएर
   आउँछन् (हरेक ५ मिनेटमा पनि जाँच्छ, दोहोरिँदैनन्)।
🔐 अनिवार्य: Firebase Console → Firestore Database → Rules मा
   आफ्नो पुरानो `match /databases/{database}/documents { … }`
   भित्र तलको block थपेर Publish गर्नुहोस् (बाँकी rules नछुनुहोस्)।
   नथपे visitor को form मा "अनुरोध पठाउन सकिएन" आउँछ।
   (admin email फेर्नुभएको छ भने तलको email पनि फेर्नुहोस्)

    match /inquiries/{id} {
      allow create: if request.resource.data.keys().hasOnly(['name','phone','phoneE164','location','service','message','status','source','lang','page','userAgent','createdAt'])
        && request.resource.data.keys().hasAll(['name','phone','location','service','message','status','createdAt'])
        && request.resource.data.name is string && request.resource.data.name.size() >= 2 && request.resource.data.name.size() <= 60
        && request.resource.data.phone is string && request.resource.data.phone.matches('^[0-9]{8,10}$')
        && request.resource.data.location is string && request.resource.data.location.size() >= 2 && request.resource.data.location.size() <= 100
        && request.resource.data.service is string && request.resource.data.service.size() >= 1 && request.resource.data.service.size() <= 60
        && request.resource.data.message is string && request.resource.data.message.size() >= 10 && request.resource.data.message.size() <= 1000
        && request.resource.data.status == 'New'
        && request.resource.data.source in ['website-form', 'website-whatsapp']
        && request.resource.data.page.size() <= 300 && request.resource.data.userAgent.size() <= 300
        && request.resource.data.createdAt == request.time;
      allow read, update, delete: if request.auth != null
        && request.auth.token.email == 'asrayacreate.ac@gmail.com';
    }

⚠️ Rules मा "allow read, write: if true" वा मिति-सीमा भएको
   "test mode" rule छ भने त्यो कुनै दिन expire भएर site को
   content पनि load हुन छोड्छ — एकपटक जाँच्नुहोस्।


── ⚠️ नयाँ (2026-10): IMAGES अब छुट्टै `img/` FOLDER मा ──
📁 index.html भित्रका सबै photo अब `img/` folder मा छुट्टाछुट्टै
   file भएर बसेका छन् (index.html 4.2MB → 1.1MB, site छिटो खुल्छ)।
📤 Upload गर्दा index.html सँगै `img/` folder पनि अनिवार्य
   राख्नुहोस् — नत्र photo देखिँदैनन्।
🔁 sw.js (v7) ले यी सबै image background मा cache गर्छ, त्यसैले
   app/offline मा पनि photo देखिन्छन्। img/ मा file थप्दा/फेर्दा
   sw.js को IMAGES सूची र CACHE version पनि अद्यावधिक गर्नुहोस्।
📊 Google Analytics: index.html मा GA_ID="G-XXXXXXXXXX" लाई
   आफ्नो असली Measurement ID ले बदलेपछि मात्र tracking चल्छ।


═══════════════════════════════════════════════════════════
 PRERAK — FINAL PACK v22  (z23: floats-redesign + WA-bridge)
═══════════════════════════════════════════════════════════
यसपटक फेरिएको FILE एउटै मात्र: sahayak/index.html
बाँकी सबै (main site z22, sw.js v6, दुवै manifest, चारै
icon) उही — दोहोरो जाँच गरिसकिएको, टच गरिएको छैन।


── v11 मा नयाँ (z24) ──
🖱️ Hover-tooltip: laptop मा mouse नजिक लैजाँदा हरेक float-बटनमा
   label देखिन्छ (Call · फोन, WhatsApp, थप विकल्प; 💬 मा पनि)

📲 WA-BRIDGE: form का दुवै बटन (कोट अनुरोध + WhatsApp) ले
   अब WhatsApp खोल्नुअघि lead आफैं admin-CRM मा save गर्छ —
   visitor ले WhatsApp मा send नगरे पनि inquiry हराउँदैन।
   (source-tag सहित: "Website form", status New, 2-min dedupe)
🎯 FLOATS नयाँ रूप: ६-बटने भीड हट्यो → दायाँ-तल Call(सुनौलो)
   + WhatsApp(हरियो) मात्र; बाँकी (Projects, Messenger,
   Email, Services, Theme) "⋯" भित्र — tap गरे खुल्ने/बन्द हुने
💬 Chat-bubble अब बायाँ-तल — Call/WA सँग कहिल्यै नजुध्ने
यसपटक फेरिएको file: index.html मात्र (बाँकी सबै v9 कै)


── v12 मा नयाँ (z25) — Chat Assistant Upgrade ──
🎨 PRERAK Assistant नयाँ look: ठूलो panel, गोलाकार-icon header
   (🏠 avatar), "अनलाइन · तुरुन्तै जवाफ" हरियो-डट सहित, हरेक
   bot-जवाफमा समय + 👍👎 feedback बटन
🧠 जवाफ अझ राम्रो: Worker ले अब लामो, ठोस, site-engineer-शैलीको
   जवाफ दिन्छ (900 token सम्म, "जे पर्छ" जस्ता खाली जवाफ बेवास्ता)
⚠️ यसपटक फेरिएका DUई FILE: index.html + prerak-ai-worker.js
   (दुवै छुट्टै-छुट्टै संलग्न — worker.js Cloudflare मै paste गर्नुपर्छ,
   README स्तर-३ हेर्नुहोस्)


── v13 मा नयाँ (z26) — "थप विवरण" tab fix ──
ℹ️ दायाँ-किनारको half-round "थप विवरण" tab:
   • बायाँबाट दायाँ सारियो (सही ठाउँ)
   • mouse नजिक आउँदा आफैं popout हुन्छ (desktop)
   • click-गर्दा-नखुल्ने bug fix (hover र click को जुधाइ थियो)
   • ✕ / बाहिर-click / Esc ले बन्द हुन्छ


── v14 मा नयाँ (z27) — Final Polish ──
✨ "थप विवरण" panel नयाँ रूप: उज्यालो ivory-card, प्रस्ट गाढा
   अक्षर, icon-chips, छुट्टिने rows — अब धमिलो/dark छैन
ℹ️ Tab मा "थप" label + हल्का pulse — आँखा तान्ने
💬 Welcome-bubble v2: सेतो card, "नमस्ते! प्रेरक मल्टिपर्पोजमा
   स्वागत छ..." — ~2 सेकेन्डमा आउने, ~16 सेकेन्डमा आफैं जाने,
   click गरे chat खुल्ने
🙏 AI को पहिलो जवाफ अब "नमस्ते"-सम्बोधनबाट सुरु हुन्छ
   (worker paste गर्नुपर्छ — ZIP भित्रकै prerak-ai-worker.js)
यसपटक फेरिएका: index.html + prerak-ai-worker.js


── v15 मा नयाँ (z28) — थप-विवरण BULLETPROOF rebuild ──
ℹ️ पुरानो tab पूर्ण निष्क्रिय; शून्यबाट नयाँ:
   • mouse "नजिकै" पुग्नेबित्तिकै popout (ठ्याक्कै माथि नपुगे पनि
     — किनारमा 56px अदृश्य-क्षेत्रले समात्छ)
   • click / touch / hover — जुनसुकैले खुल्ने
   • page-load को जुनसुकै अवस्थामा बन्ने (triple-retry)
   • सर्वोच्च तह — कुनै element ले छेक्नै नसक्ने
   • उही उज्यालो ivory-card design, Call/WhatsApp सहित
यसपटक फेरिएको: index.html मात्र (worker v14 कै — फेरि paste
गर्नु पर्दैन यदि v14 को worker deploy गरिसक्नुभएको छ भने)


── v16 मा नयाँ (z29) — FINAL POLISH ──
ℹ️ थप-विवरण v2.1:
   • mouse दायाँ-किनार नजिक पुग्नेबित्तिकै panel आफैं popout
     (document-तह tracking — कसैले छेक्नै नसक्ने प्रविधि)
   • पहिलो भ्रमणमा panel आफैं ~3 सेकेन्ड देखिएर चिनाउँछ
     (session मा एकपटक मात्र — code चलेको प्रमाण पनि)
🎨 AI chat नयाँ look: सेतो card (Chatbase-शैली) — सेतो header,
   हल्का-खैरो bot-bubble गाढा अक्षरसहित, सुनौलो user-bubble,
   उज्यालो input/chips — पढ्न सजिलो, आधुनिक
📱 Mobile सफा: दायाँका Call/WhatsApp गोला लुकाइए (तलको
   बारमा उही बटन छँदैछन्) — ⋯ More मात्र; भीड सकियो
जाँच: greeting z29 · site खोलेको ~3 सेकेन्डमा थप-विवरण आफैं
एकपटक देखिनुपर्छ — देखिए code चल्दैछ भन्ने पक्का!


── v17 मा नयाँ (z30) — MASTER FIX ──
🎯 दायाँको ⋯ (थप-menu): अब click जसरी पनि चल्छ — नयाँ
   "निर्देशांक-router" ले कुनै अदृश्य तत्वले छेके पनि सिधै खोल्छ;
   mouse नजिक पुग्दा पनि आफैं खुल्छ
💬 AI-assist: mouse नजिक पुग्दा आफैं popout; ✕ ले बन्द गरे
   ३० सेकेन्ड नबल्झिने; panel अझ अग्लो (80vh)
✨ जवाफ सफा: ** र * जस्ता गिजमिज चिन्ह अब कहिल्यै नदेखिने —
   bold राम्रो, बुँदा सुनौलो •, सेवाहरू emoji-सहित
   (🏗️ 🛋️ 🪟 ⚡ ☀️ ...) — worker paste गर्नुपर्छ!
यसपटक फेरिएका: index.html + prerak-ai-worker.js (दुवै)


── v18 मा नयाँ (z31) — ⋯ menu को सफा नयाँ रूप ──
🎯 खुल्दा देखिने ठूला गाढा नाम-थेग्ला (गिजमिज) पूरै हटाइए
✨ अब: round सुनौला-घेरा icon-बटनहरू किनारबाट सलल
   एक-एक गर्दै slide-in हुन्छन् (पहिलेको half-circle परिवारकै
   सफा शैली) — नाम चाहिँ laptop मा mouse राख्दा मात्र
   सानो pill मा देखिन्छ
यसपटक फेरिएको: index.html मात्र (worker v17 कै — यदि v17
को worker deploy गरिसकेको छ भने फेरि पर्दैन)


── v18 मा नयाँ (z31) — ⋯ menu नयाँ रूप ──
🎡 ⋯ खुल्दा अब ठूला गाढा label-थेग्ला छैनन् — round सुनौला-घेरा
   बटनहरू किनारबाट एक-एक गरी सलल आउँछन् (half-circle
   परिवारकै शैली); नाम mouse राख्दा मात्र सानो pill मा देखिन्छ
यसपटक फेरिएको: index.html मात्र (worker v17 कै — पहिले paste
गरिसकेको भए फेरि पर्दैन)


── v19 मा नयाँ (z32) — तीनवटै गुनासो fix ──
🎡 ⋯ खुल्दा अब पहिलेकै ORIGINAL सुनौला-घेरा बटनहरू नै
   फर्किन्छन् (जुन design मन पर्थ्यो) — बन्द हुँदा लुक्ने;
   कुनै बटन थिचेपछि menu आफैं बन्द
📱 MOBILE FIX: tap गर्दा केही नखुल्ने जरो भेटियो — एउटै tap
   लाई दुई handler ले दोहोरो-toggle गर्दा खुल्नासाथ बन्द हुँदो
   रहेछ; अब router नै एकमात्र मालिक — एक tap = खुल्छ, बस्छ
💬 AI panel साँघुरो (368px) + अझ अग्लो (86vh) — chat गर्न
   अझ आरामदायी
यसपटक फेरिएको: index.html मात्र


── v20 मा नयाँ (z33) — MOBILE जरो #2 + अग्लो chat ──
📱 MOBILE अन्तिम fix: औंलाको tap ले आफैंसँग जुध्दो रहेछ —
   tap-अघिको सूक्ष्म pointermove ले "mouse-नजिक" खोल्थ्यो,
   त्यही tap को click ले बन्द गर्थ्यो। अब "नजिक-खुल्ने" साँचो
   mouse मा मात्र; mobile मा tap = खुल्छ, बस्छ (⋯/ℹ️/💬 तीनै)
💬 Chat panel अब सधैं अग्लो (Chatbase-जस्तै) — खाली हुँदा
   पनि होचो नदेखिने, पूरा 86vh
यसपटक फेरिएको: index.html मात्र


── v21 मा नयाँ (z34) — Advisor-audit fixes ──
🔐 Debug-OTP सुरक्षा-कवच: "Show OTP on screen" toggle अब
   session-only — reload गर्नेबित्तिकै आफैं OFF (Firebase बाट
   ढिलो आए पनि पहिलो १२ सेकेन्ड बल-पूर्वक OFF); testing
   चाहिए session-भित्र अझै tick गर्न मिल्छ
🌐 lang="ne" (manifest सँग मिल्यो — SEO/accessibility)
🔢 Stats मा static-default (500+/13+) बेक — JS-नचल्ने
   crawler ले पनि अंक देख्छ; page मा count-up उही
नोट: advisor का अरू ३ दाबी (stats-0+, pricing-दुई-मूल्य,
calendar-stale) जाँच्दा गलत-अलार्म ठहरिए — केही परिवर्तन छैन
यसपटक फेरिएको: index.html मात्र


── v22 मा नयाँ (z35) — FINAL POLISH (audit-आधारित) ──
📱 iOS input-zoom अन्त्य: mobile मा contact-form + chat का
   input अब 16px — focus गर्दा page आफैं zoom हुने झर्को सकियो
♿ Chat a11y: सन्देश-क्षेत्रमा role="log" + aria-live —
   screen-reader ले AI-जवाफ आफैं सुनाउँछ
📋 Audit-नतिजा: focus-states(41), reduced-motion(38),
   CRUD-feedback(229 toast+27 confirm), image-fallback(36)
   — पहिल्यै स्वस्थ, केही छोइएन
यसपटक फेरिएको: index.html मात्र (2 surgical edits + 1 block)

── UPLOAD (सजिलो — १ FILE मात्र EDIT/PASTE) ──
1) यो ZIP EXTRACT गर्नुहोस्
2) GitHub → repo → "sahayak" folder भित्र पस्नुहोस्
3) index.html मा click → दायाँमाथि ✏️ (Edit)
4) Editor भित्र click → Ctrl+A (सबै select) →
   यो ZIP भित्रको sahayak/index.html को पूरा content
   खोलेर (Notepad मा) Ctrl+A, Ctrl+C गरी → Ctrl+V (paste)
5) Commit changes
   ⚠ चाहे पूरै ZIP का सबै ९ file drag-upload गरे पनि हुन्छ
     (उही नाम भएकाले बाँकी दोहोरिएर replace मात्र हुन्छन्,
     हानि छैन) — दुवै तरिका ठीक छ

── Sahayak v2 मा नयाँ के-के थपियो ──
✍️  Caption — अब १२ शैली (काम, Before/After, Tips,
    मूल्य-पारदर्शिता, भ्रम-vs-सत्य, Team, ग्राहक-कथा,
    Poll, चाडपर्व, Offer, FAQ, Series) — पहिले जस्तो
    एउटै किसिम दोहोरिँदैन (सम्झने-प्रणाली सहित)
🗓️  Calendar — १ click मा ३० दिनको पूरा content-plan,
    हरेक दिन फरक शैली, बुध=Before/After, शुक्र=Offer,
    शनि=Team — दिनमा click गरे caption+hook देखिन्छ
🎣  Hook-बैंक — ६ श्रेणीमा ३०+ तयार hook, एक-click copy
💬  Poll/सवाल-generator — comment तान्ने प्रश्न-post
🎙️  Voiceover Script — बोल्ने video का लागि (hook+body+
    अन्त्य) पूरा script, पढेरै बोल्न मिल्ने
🧵  Series-maker — ५ विषयका बहु-भाग series, सबै एकैचोटि
🪔  चाडपर्व-radar — दशैं/तिहार नजिकिँदा आजको सुझावमा
    आफैं देखिन्छ
⭐  Review + AI-mode — पहिलेकै जस्तै, यथावत्

── जाँच ──
sahayak tool खोल्नुहोस् → माथि "v2" देखिनुपर्छ →
🗓️ Calendar tab → "३० दिने plan बनाउनुहोस्" थिचेर हेर्ने

── बाँकी सबै पहिलेकै जस्तै (v8 बाट) ──
main+Sahayak दुई छुट्टै app · install-बटन आफैं आउने ·
💬 "के सहयोग गरौं?" pill · offline · self-heal ·
schema-clean · stats कहिल्यै 0+ मा नअड्किने

Version जाँच = 💬 chat greeting को पुछार (main site मा)
CNAME कहिल्यै नछुने!
═══════════════════════════════════════════════════════════

── ३१ डिसेम्बर २०२६: देखिने गल्ती सच्याइए ──
· कार्डको ठेगाना हेटौंडा-४ बाट हेटौंडा-२
· Facebook बटन अब एउटा post होइन, कम्पनीको page मा जान्छ
· सेवा card मा एकचोटि एउटै भाषा, अंग्रेजीमा अंग्रेजी विवरण
· फोटो र निलो बटनमा नदेखिने अक्षर, स्क्रिन बाहिर जाने पात्रो,
  काटिने menu बटन (index.html को prkFix202612)
· Sahayak को पुरानो रु.1,200/sq ft हटाइयो
· EstimatePro मा "खोल्नुहोस्" लिङ्क थपियो, Ganak का टुल ३६ बाट ५७

── ३१ डिसेम्बर २०२६: EstimatePro र प्रेरकको सम्बन्ध ──
· होमपेज, सफ्टवेयर/IT पेज, llms.txt र structured data मा लेखियो:
  EstimatePro प्रेरकले बनाएको हो, Asraya Create नामबाट प्रकाशित छ
· sw cache v30

── १ जनवरी २०२७: "थप विवरण" फ्रोस्टेड सिसाजस्तो ──
· दायाँबाट निस्कन्छ, बढीमा आधा स्क्रिन, ५ सेकेन्डभित्र आफैँ जान्छ
· कोड: assets/thap.css र assets/thap.js (फेर्दा index.html को ?v= पनि फेर्नुहोस्)
· पुरानो फर्काउन: index.html मा thap.css र thap.js का दुई लाइनको ठाउँमा
  assets/apInfoTab2.js राख्नुहोस् र sw.js को cache नम्बर बढाउनुहोस्
· sw cache v31

── १ जनवरी २०२७: EstimatePro का लिङ्कमा नाम ──
· होमपेज, सफ्टवेयर/IT पेज र llms.txt: लिङ्कका शब्दमा ठेगानाको साटो
  "इस्टिमेट प्रो (Estimate Pro Nepal)", ठेगाना उही
· sw cache v32
