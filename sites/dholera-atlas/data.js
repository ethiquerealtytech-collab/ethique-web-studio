/* All facts live here. Update `AS_OF` when you re-check them. */
const AS_OF = "12 December 2026";
const T = (en, hi) => ({ en, hi });

const SOURCES = {
  exp: ["Wikipedia: Ahmedabad-Dholera Expressway", "https://en.wikipedia.org/wiki/Ahmedabad%E2%80%93Dholera_Expressway"],
  air: ["Wikipedia: Dholera International Airport", "https://en.wikipedia.org/wiki/Dholera_International_Airport"],
  air2: ["apnadholera: airport status (private site)", "https://apnadholera.com/dholera-airport-latest-update/"],
  shsr: ["Wikipedia: Ahmedabad-Dholera rail corridor", "https://en.wikipedia.org/wiki/Ahmedabad%E2%80%93Dholera_high-speed_rail_corridor"],
  bhim: ["dholeracityupdate: rail projects (private site)", "https://dholeracityupdate.com/dholera-railway-station-project-approved/"],
  tata: ["dholerainsider: Tata fab status (private site)", "https://www.dholerainsider.com/dholera-sir-updates/tata-semiconductor-plant-in-dholera"],
  sir: ["DICDL / Dholera SIR official", "https://dholera.gujarat.gov.in/about_us"],
  act: ["DealWithIt: infrastructure tracker (private site)", "https://dealwithit.org.in/blog/dholera-infrastructure-tracker"],
  solar: ["Wikipedia: Dholera SIR", "https://en.wikipedia.org/wiki/Dholera_Special_Investment_Region"],
  flood: ["Wikipedia: Dholera", "https://en.wikipedia.org/wiki/Dholera"],
  crz: ["dholerahelp: land and CRZ answers (private site)", "https://dholerahelp.com/answers/"],
  nmhc: ["cavalier.in: NMHC progress, Sep 2026", "https://www.cavalier.in/nda-current-affairs/2026-09-11/nmhc-lothal-maritime-heritage-complex-2026"],
  kal: ["DeshGujarat: Kalpasar clearance filing", "https://deshgujarat.com/2026/05/27/gujarat-seeks-environmental-clearance-for-%E2%82%B91-33-lakh-crore-kalpasar-project/"]
};

const STATUS = {
  open: T("Open", "चालू"),
  building: T("Being built", "निर्माण जारी"),
  approved: T("Approved, not built", "मंज़ूर, बना नहीं"),
  proposed: T("Proposed", "प्रस्तावित"),
  place: T("Place", "जगह")
};

const TOPICS = [
  { id: "road", title: T("Roads", "सड़कें"), items: [
    { status: "open", title: T("Ahmedabad-Dholera Expressway", "अहमदाबाद-धोलेरा एक्सप्रेसवे"),
      facts: [T("About 109 km, access controlled, from Sarkhej side of Ahmedabad.", "लगभग 109 किमी, नियंत्रित प्रवेश वाली सड़क, अहमदाबाद के सरखेज की तरफ़ से।"),
              T("Inaugurated on 31 March 2026.", "31 मार्च 2026 को उद्घाटन।"),
              T("Reports put the drive at about 45 minutes. Check on the day.", "रिपोर्ट के अनुसार लगभग 45 मिनट। यात्रा के दिन जाँच लें।")], src: ["exp", "act"] }
  ]},
  { id: "rail", title: T("Railways", "रेलवे"), items: [
    { status: "approved", title: T("Ahmedabad (Sarkhej) to Dholera semi high speed line", "अहमदाबाद (सरखेज) से धोलेरा सेमी हाई स्पीड लाइन"),
      facts: [T("About 134 km, double line. Estimate ₹20,667 crore.", "लगभग 134 किमी, दोहरी लाइन। अनुमान ₹20,667 करोड़।"),
              T("Cabinet committee approval in May 2026.", "मई 2026 में कैबिनेट समिति की मंज़ूरी।"),
              T("Planned completion 2030-31. You cannot take this train today.", "2030-31 तक पूरा करने की योजना। आज यह ट्रेन नहीं है।")], src: ["shsr"] },
    { status: "approved", title: T("Bhimnath to Dholera freight line", "भीमनाथ से धोलेरा मालगाड़ी लाइन"),
      facts: [T("About 23 km broad gauge link from the Ahmedabad-Botad line to the SIR.", "अहमदाबाद-बोटाद लाइन से SIR तक लगभग 23 किमी ब्रॉड गेज लिंक।"),
              T("Reported as sanctioned. We have not confirmed work on the ground.", "रिपोर्ट में मंज़ूर। ज़मीन पर काम की पुष्टि नहीं हुई है।")], src: ["bhim"] }
  ]},
  { id: "air", title: T("Airport", "एयरपोर्ट"), items: [
    { status: "building", title: T("Dholera International Airport, Navagam", "धोलेरा अंतरराष्ट्रीय एयरपोर्ट, नवागाम"),
      facts: [T("Site of 1,426 hectares. One runway of 3,200 m. About 20 km from the SIR.", "1,426 हेक्टेयर ज़मीन। 3,200 मीटर का एक रनवे। SIR से लगभग 20 किमी।"),
              T("Calibration flights were reported in early 2026.", "2026 की शुरुआत में परीक्षण उड़ानों की खबर आई।"),
              T("Passenger flights were targeted for late 2026. We found no confirmed opening. Do not plan a flight yet.", "यात्री उड़ानें 2026 के आख़िर तक का लक्ष्य था। शुरू होने की पुष्टि नहीं मिली। अभी उड़ान की योजना न बनाएँ।")], src: ["air", "air2"] }
  ]},
  { id: "sea", title: T("Sea and Gulf of Khambhat", "समुद्र और खंभात की खाड़ी"), items: [
    { status: "place", title: T("Gulf of Khambhat", "खंभात की खाड़ी"),
      facts: [T("Dholera lies on the western side of the Gulf, on flat and low Bhal land with tidal flats.", "धोलेरा खाड़ी के पश्चिम में, समतल और नीची भाल ज़मीन पर है, जहाँ ज्वार वाले मैदान हैं।"),
              T("Bhavnagar, Dahej and Pipavav are port towns in the wider region.", "भावनगर, दहेज और पीपावाव आसपास के बंदरगाह वाले शहर हैं।")], src: ["flood", "crz"] },
    { status: "proposed", title: T("Kalpasar dam across the Gulf", "खाड़ी पर कल्पसर बाँध"),
      facts: [T("A dam about 60 km long with a fresh water lake, road and rail. Estimate about ₹1.33 lakh crore.", "लगभग 60 किमी लंबा बाँध, मीठे पानी की झील, सड़क और रेल। अनुमान लगभग ₹1.33 लाख करोड़।"),
              T("Environment clearance was applied for in May 2026. Not under construction.", "मई 2026 में पर्यावरण मंज़ूरी के लिए आवेदन। निर्माण शुरू नहीं।")], src: ["kal"] }
  ]},
  { id: "city", title: T("City, industry and energy", "शहर, उद्योग और बिजली"), items: [
    { status: "building", title: T("Dholera Special Investment Region", "धोलेरा स्पेशल इन्वेस्टमेंट रीजन"),
      facts: [T("About 920 sq km in the plan, split into six town planning schemes.", "योजना में लगभग 920 वर्ग किमी, छह टाउन प्लानिंग स्कीम में।"),
              T("The first built part is the Activation Area, about 22.5 sq km. Most of the region is not built.", "पहला विकसित हिस्सा लगभग 22.5 वर्ग किमी का एक्टिवेशन एरिया है। बाकी ज़्यादातर अभी नहीं बना।")], src: ["sir", "act"] },
    { status: "building", title: T("Tata Electronics semiconductor fab", "टाटा इलेक्ट्रॉनिक्स सेमीकंडक्टर फ़ैब"),
      facts: [T("With PSMC of Taiwan. Proposed investment ₹91,000 crore.", "ताइवान की PSMC के साथ। प्रस्तावित निवेश ₹91,000 करोड़।"),
              T("Trial production was expected around December 2026. Commercial production is not confirmed.", "दिसंबर 2026 के आसपास ट्रायल उत्पादन की उम्मीद थी। व्यावसायिक उत्पादन की पुष्टि नहीं।")], src: ["tata"] },
    { status: "building", title: T("Dholera Solar Park", "धोलेरा सोलर पार्क"),
      facts: [T("Planned at 4,400 MW, in phases. Only part of it is working.", "चरणों में 4,400 मेगावाट की योजना। अभी एक हिस्सा ही चालू है।")], src: ["solar"] }
  ]},
  { id: "around", title: T("Places around", "आसपास की जगहें"), items: [
    { status: "building", title: T("National Maritime Heritage Complex, Lothal", "राष्ट्रीय समुद्री विरासत परिसर, लोथल"),
      facts: [T("Next to the ancient Harappan port of Lothal.", "हड़प्पा काल के प्राचीन बंदरगाह लोथल के पास।"),
              T("Phase 1A was about 82% complete in September 2026. We found no public opening date confirmed.", "सितंबर 2026 में फ़ेज़ 1A लगभग 82% पूरा था। खुलने की पक्की तारीख नहीं मिली।")], src: ["nmhc"] }
  ]}
];

const RISKS = [
  T("The land is low and can flood. In August 2019 the area was waterlogged and cut off for three days.", "ज़मीन नीची है और बाढ़ आ सकती है। अगस्त 2019 में पानी भरने से इलाक़ा तीन दिन कटा रहा।"),
  T("A large part of the developable land is affected by Coastal Regulation Zone rules. Check the CRZ map for any plot.", "विकास योग्य ज़मीन के बड़े हिस्से पर तटीय नियमन क्षेत्र (CRZ) के नियम लागू हैं। हर प्लॉट का CRZ नक्शा देखें।"),
  T("Ask for the TP scheme number, final plot number, title papers, NA permission and RERA number. Verify each with the government office.", "TP स्कीम नंबर, फ़ाइनल प्लॉट नंबर, मालिकाना काग़ज़, NA अनुमति और RERA नंबर माँगें। हर एक की सरकारी दफ़्तर से जाँच करें।"),
  T("Dates of big projects have moved before. Do not buy on a date alone.", "बड़ी परियोजनाओं की तारीखें पहले भी आगे बढ़ी हैं। सिर्फ़ तारीख के भरोसे ख़रीद न करें।")
];

/* [lng, lat]. Town points are approximate. */
const PLACES = [
  ["sir", [72.195, 22.248], T("Dholera", "धोलेरा"), "city", true],
  ["air", [72.3033, 22.3569], T("Airport (Navagam)", "एयरपोर्ट (नवागाम)"), "air", true],
  ["lothal", [72.2494, 22.5215], T("Lothal", "लोथल"), "around", true],
  ["ahd", [72.5714, 23.0225], T("Ahmedabad", "अहमदाबाद"), "city", true],
  ["bhim", [71.99, 22.23], T("Bhimnath", "भीमनाथ"), "rail", false],
  ["dhandhuka", [71.985, 22.379], T("Dhandhuka", "धंधुका"), "around", false],
  ["bvn", [72.1519, 21.7645], T("Bhavnagar", "भावनगर"), "sea", true],
  ["khambhat", [72.62, 22.313], T("Khambhat", "खंभात"), "sea", false],
  ["dahej", [72.58, 21.71], T("Dahej", "दहेज"), "sea", false],
  ["pipavav", [71.51, 20.92], T("Pipavav port", "पीपावाव बंदरगाह"), "sea", false],
  ["velavadar", [72.02, 22.04], T("Velavadar blackbuck park", "वेलावदर काला हिरण पार्क"), "around", false],
  ["nalsarovar", [72.05, 22.79], T("Nalsarovar bird sanctuary", "नलसरोवर पक्षी अभयारण्य"), "around", false],
  ["salangpur", [71.77, 22.16], T("Salangpur temple", "सालंगपुर मंदिर"), "around", false]
];

/* Schematic only: joins known end points. Not a surveyed alignment. */
const SCHEMATIC = [
  { kind: "rail", path: [[72.50, 22.99], [72.36, 22.83], [72.25, 22.52], [72.303, 22.357], [72.195, 22.248]] },
  { kind: "rail", path: [[71.99, 22.23], [72.17, 22.25]] },
  { kind: "kalpasar", path: [[72.17, 21.80], [72.62, 21.78]] }
];
