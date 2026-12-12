/* Story of the project: what it is, who is behind it, timeline, more projects, concerns, photos. */
Object.assign(SOURCES, {
  wiki: ["Wikipedia: Dholera SIR", "https://en.wikipedia.org/wiki/Dholera_Special_Investment_Region"],
  green: ["greentechdholera: early milestones (private site)", "https://www.greentechdholera.com/dholera-sir"],
  diacl: ["Wikipedia: airport company ownership", "https://en.wikipedia.org/wiki/Dholera_International_Airport"],
  contractors: ["Kotak: activation area works and contractors", "https://www.kotak.bank.in/en/stories-in-focus/loans/home-loan/smart-city-dholera.html"],
  adani: ["DatacenterDynamics, 4 Dec 2026: Microsoft and Adani", "https://www.datacenterdynamics.com/en/news/microsoft-and-adani-group-partner-on-data-center-in-dholera-india/"],
  ism: ["India Briefing: semiconductor projects", "https://www.india-briefing.com/news/setting-up-a-semiconductor-fabrication-plant-in-india-what-foreign-investors-should-know-22009.html/"],
  dhl: ["dholera.news: DHL warehouse (private site)", "https://dholera.news/"],
  dcpark: ["idholera: data centre plan (private site)", "https://idholera.com/"],
  landwatch: ["Land Conflict Watch: Dholera", "https://www.landconflictwatch.org/conflicts/dholera-smart-city"],
  wire: ["The Wire: protests over land", "https://science.thewire.in/politics/rights/protests-land-against-ahmedabad-dholera-expressway-special-investment-region/"]
});
STATUS.announced = T("Announced", "घोषणा हुई");

const ABOUT = [
  T("Dholera is an old town on the Gulf of Khambhat in Ahmedabad district, about 100 km south-west of Ahmedabad.", "धोलेरा अहमदाबाद ज़िले में खंभात की खाड़ी के पास एक पुराना कस्बा है, अहमदाबाद से लगभग 100 किमी दक्षिण-पश्चिम।"),
  T("Dholera SIR is a new industrial city planned around it, on about 920 sq km. It is part of the Delhi-Mumbai Industrial Corridor.", "धोलेरा SIR इसके आसपास लगभग 920 वर्ग किमी में योजना वाला नया औद्योगिक शहर है। यह दिल्ली-मुंबई औद्योगिक कॉरिडोर का हिस्सा है।"),
  T("The work started on paper in 2009. A first area of about 22.5 sq km now has roads and services. Most of the region is still to be built.", "काग़ज़ पर काम 2009 में शुरू हुआ। अब लगभग 22.5 वर्ग किमी के पहले हिस्से में सड़क और सेवाएँ हैं। ज़्यादातर इलाक़ा अभी बनना बाकी है।")
];

/* [name, role, source key] */
const BACKERS = [
  [T("Government of Gujarat", "गुजरात सरकार"), T("Made the SIR law and leads the project. The project was announced when Narendra Modi was Chief Minister.", "SIR कानून बनाया और परियोजना की अगुवाई करती है। घोषणा के समय नरेंद्र मोदी मुख्यमंत्री थे।"), "wiki"],
  [T("Government of India (NICDC)", "भारत सरकार (NICDC)"), T("Partner through the industrial corridor programme.", "औद्योगिक कॉरिडोर कार्यक्रम के ज़रिए भागीदार।"), "wiki"],
  [T("DSIRDA", "DSIRDA"), T("The authority that plans the region, makes town planning schemes and controls building.", "क्षेत्र की योजना, TP स्कीम और निर्माण पर नियंत्रण करने वाला प्राधिकरण।"), "wiki"],
  [T("DICDL", "DICDL"), T("The company that builds city services. Gujarat 51%, Centre 49%. Formed in January 2016.", "शहर की सेवाएँ बनाने वाली कंपनी। गुजरात 51%, केंद्र 49%। जनवरी 2016 में बनी।"), "wiki"],
  [T("Airport company (DIACL)", "एयरपोर्ट कंपनी (DIACL)"), T("Airports Authority of India 51%, Gujarat 33%, NICDC 16%.", "भारतीय विमानपत्तन प्राधिकरण 51%, गुजरात 33%, NICDC 16%।"), "diacl"],
  [T("Planners and builders", "योजनाकार और निर्माता"), T("Halcrow (early concept plan), AECOM (programme manager), Larsen and Toubro and Cube Construction (works).", "Halcrow (शुरुआती योजना), AECOM (प्रोग्राम मैनेजर), लार्सन एंड टुब्रो और Cube Construction (निर्माण कार्य)।"), ["green", "contractors"]],
  [T("Private companies", "निजी कंपनियाँ"), T("Tata Electronics with PSMC, Tata Power, ReNew, Adani with Microsoft, and others. Being announced is not the same as being built.", "PSMC के साथ टाटा इलेक्ट्रॉनिक्स, टाटा पावर, ReNew, माइक्रोसॉफ्ट के साथ अदाणी और अन्य। घोषणा होना और बन जाना अलग बात है।"), ["ism", "adani"]]
];

/* [year, event, source key] */
const TIMELINE = [
  ["2009", T("Gujarat passes the Special Investment Region Act. Dholera is declared an SIR.", "गुजरात ने स्पेशल इन्वेस्टमेंट रीजन कानून बनाया। धोलेरा SIR घोषित हुआ।"), "green"],
  ["2010", T("DSIRDA, the regional authority, is formed. One source gives 2019, probably a later formal step.", "क्षेत्रीय प्राधिकरण DSIRDA बना। एक स्रोत 2019 बताता है, शायद बाद की औपचारिक अधिसूचना।"), ["green", "wiki"]],
  ["2012", T("Development plan sanctioned. The airport company is set up.", "विकास योजना मंज़ूर। एयरपोर्ट कंपनी बनी।"), "green"],
  ["2013", T("All six town planning schemes sanctioned.", "सभी छह टाउन प्लानिंग स्कीम मंज़ूर।"), "green"],
  ["2015", T("Gujarat High Court orders status quo on taking farm land, after farmers' petitions.", "किसानों की याचिका पर गुजरात हाई कोर्ट ने खेती की ज़मीन पर यथास्थिति का आदेश दिया।"), "landwatch"],
  ["2016", T("DICDL is formed by the state and the Centre.", "राज्य और केंद्र ने DICDL बनाई।"), "wiki"],
  ["2018", T("Airports Authority of India takes 51% of the airport company.", "भारतीय विमानपत्तन प्राधिकरण ने एयरपोर्ट कंपनी में 51% हिस्सा लिया।"), "diacl"],
  ["2019", T("Monsoon water cuts the area off for three days.", "मानसून के पानी से इलाक़ा तीन दिन कटा रहा।"), "flood"],
  ["2024", T("Tata Electronics and PSMC chip fab approved.", "टाटा इलेक्ट्रॉनिक्स और PSMC की चिप फ़ैब मंज़ूर।"), "ism"],
  ["2026", T("Expressway opens (March). Rail line approved (May). Adani and Microsoft data centre announced (December).", "एक्सप्रेसवे खुला (मार्च)। रेल लाइन मंज़ूर (मई)। अदाणी और माइक्रोसॉफ्ट डेटा सेंटर की घोषणा (दिसंबर)।"), "adani"]
];

const city = TOPICS.find((x) => x.id === "city").items;
city.push(
  { status: "open", title: T("Activation Area services and ABCD Building", "एक्टिवेशन एरिया की सेवाएँ और ABCD बिल्डिंग"),
    facts: [T("The administration building and control room are complete.", "प्रशासन भवन और कंट्रोल रूम पूरा हो चुका है।"), T("Reported: about 72 km of internal roads, underground utilities and a water treatment plant of about 50 MLD.", "रिपोर्ट के अनुसार लगभग 72 किमी अंदरूनी सड़कें, भूमिगत सेवाएँ और लगभग 50 MLD का जल शोधन संयंत्र।")], src: ["contractors", "act"] },
  { status: "announced", title: T("Adani and Microsoft AI data centre", "अदाणी और माइक्रोसॉफ्ट AI डेटा सेंटर"),
    facts: [T("Confirmed by the Adani Group chairman in early December 2026.", "दिसंबर 2026 की शुरुआत में अदाणी समूह के चेयरमैन ने पुष्टि की।"), T("Investment size, capacity and timeline were not disclosed.", "निवेश, क्षमता और समय सीमा नहीं बताई गई।")], src: ["adani"] },
  { status: "proposed", title: T("Data centre park", "डेटा सेंटर पार्क"),
    facts: [T("Reported state plan for about 5 GW and ₹5 lakh crore of investment. These are targets.", "लगभग 5 GW और ₹5 लाख करोड़ निवेश की राज्य योजना की रिपोर्ट। ये सिर्फ़ लक्ष्य हैं।")], src: ["dcpark"] },
  { status: "approved", title: T("Crystal Matrix compound semiconductor unit", "Crystal Matrix कंपाउंड सेमीकंडक्टर इकाई"),
    facts: [T("Approved under the India Semiconductor Mission for fabrication, assembly and testing.", "इंडिया सेमीकंडक्टर मिशन के तहत निर्माण, असेंबली और टेस्टिंग के लिए मंज़ूर।")], src: ["ism"] },
  { status: "announced", title: T("DHL semiconductor warehouse", "DHL सेमीकंडक्टर वेयरहाउस"),
    facts: [T("Reported ₹50 crore warehouse near the Tata fab, target August 2027.", "टाटा फ़ैब के पास ₹50 करोड़ के वेयरहाउस की रिपोर्ट, लक्ष्य अगस्त 2027।")], src: ["dhl"] }
);

const CONCERNS = [
  T("Farmers from about 22 villages have opposed land pooling for years. Their points: consent, losing about half of the land, smaller or flood-prone plots in return, and low compensation rates.", "लगभग 22 गाँवों के किसान वर्षों से लैंड पूलिंग का विरोध करते रहे हैं। मुद्दे: सहमति, लगभग आधी ज़मीन जाना, बदले में छोटे या डूब वाले प्लॉट और कम मुआवज़ा दर।"),
  T("In December 2015 the Gujarat High Court ordered status quo on farm land. Farmers later alleged the order was not followed. We have not checked where the case stands today.", "दिसंबर 2015 में गुजरात हाई कोर्ट ने खेती की ज़मीन पर यथास्थिति का आदेश दिया। बाद में किसानों ने आदेश न मानने का आरोप लगाया। आज मामले की स्थिति हमने नहीं जाँची है।")
];

/* Photos from Wikimedia Commons. Author and licence are read live from Commons.
   To add your own photo to a card, save it as images/<id>.jpg (see images/README.txt). */
const PHOTOS = {
  "National Maritime Heritage Complex, Lothal": { commons: "File:Lothal Dockyard N-GJ-60.jpg", caption: T("Ancient dockyard at Lothal. Not the new complex.", "लोथल का प्राचीन गोदी। नया परिसर नहीं।") },
  "Ahmedabad-Dholera Expressway": { local: "expressway" },
  "Dholera International Airport, Navagam": { local: "airport" },
  "Tata Electronics semiconductor fab": { local: "tata-fab" },
  "Activation Area services and ABCD Building": { local: "abcd" },
  "Dholera Solar Park": { local: "solar" }
};

const GALLERY = [
  { commons: "File:Near dholera-gujarat - panoramio.jpg", caption: T("A road near Dholera (older photo)", "धोलेरा के पास सड़क (पुरानी तस्वीर)") },
  { commons: "File:Dholera Swaminarayan temple.jpg", caption: T("Swaminarayan temple, Dholera", "स्वामीनारायण मंदिर, धोलेरा") },
  { commons: "File:Lothal Dockyard.jpg", caption: T("Lothal dockyard", "लोथल गोदी") },
  { commons: "File:Blackcuck, The Indian Antelope, at the Velavadar Blacbuck National Park.jpg", caption: T("Blackbuck at Velavadar", "वेलावदर का काला हिरण") }
];
