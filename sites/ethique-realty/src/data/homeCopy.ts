import type { Locale } from "@/lib/locale";

export type HomeCopy = {
  skip: string;
  h1: string;
  heroKicker: string;
  heroTitle: string;
  heroLine: string;
  logoAlt: string;
  enquire: string;
  whatsapp: string;
  menu: string;
  menuClose: string;
  trustLabel: string;
  trust: { label: string; value: string }[];
  nav: {
    href: string;
    label: string;
    children?: {
      href: string;
      label: string;
      children?: { href: string; label: string }[];
    }[];
  }[];
  call: string;
  pause: string;
  play: string;
  pauseFilm: string;
  playFilm: string;
  aboutMark: string;
  workTitle: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutAside: string;
  aboutAsideSub: string;
  policiesLabel: string;
  policiesBody: string;
  works: { title: string; copy: string }[];
  industriesMark: string;
  industriesTitle: string;
  industriesLead: string;
  industries: { title: string; copy: string }[];
  industryHighlights: { value: string; label: string }[];
  placesMark: string;
  placesTitle: string;
  placesLead: string;
  placeLive: string;
  placePlan: string;
  readNote: string;
  placeNext: string;
  placePrev: string;
  groundMark: string;
  groundTitle: string;
  groundLead: string;
  whyDholera: string[];
  locationPoints: { id?: string; title: string; copy: string }[];
  cargoMark: string;
  cargoTitle: string;
  cargoLead: string;
  cargoAlt: string;
  cargoPoints: string[];
  logisticsMark: string;
  logisticsTitle: string;
  logisticsP1: string;
  logisticsP2: string;
  ethiqueMark: string;
  ethiqueTitle: string;
  whyEthique: string[];
  acquireMark: string;
  acquireTitle: string;
  offerings: { title: string; copy: string }[];
  pathMark: string;
  pathTitle: string;
  pathLead: string;
  steps: { title: string; copy: string }[];
  faqMark: string;
  faqTitle: string;
  faqLead: string;
  enquireMark: string;
  enquireTitle: string;
  enquireLead: string;
  footerTagline: string;
  footerBlurb: string;
  footerNavLabel: string;
  footerPagesLabel: string;
  footerContactLabel: string;
  footerNav: { href: string; label: string }[];
  form: {
    name: string;
    namePh: string;
    phone: string;
    phonePh: string;
    message: string;
    messagePh: string;
    send: string;
    opening: string;
    greeting: string;
  };
};

const en: HomeCopy = {
  skip: "Skip to content",
  h1: "Ethique Realty: land advisory for Dholera Smart City",
  heroKicker: "Land advisory in Dholera SIR, Gujarat",
  heroTitle: "Buy Dholera land with the facts in hand.",
  heroLine:
    "We check the papers and walk the plot with you, and tell you plainly what is built today and what is still on the plan.",
  logoAlt: "Ethique Realty - Your Ethical Partner",
  enquire: "Enquire now",
  whatsapp: "WhatsApp",
  menu: "Menu",
  menuClose: "Close",
  trustLabel: "Dholera at a glance",
  trust: [
    { label: "sir", value: "Government Approved SIR" },
    { label: "rera", value: "RERA Guided Advisory" },
    { label: "dmic", value: "DMIC: Delhi-Mumbai Industrial Corridor" },
    { label: "city", value: "920 sq km Smart City" },
  ],
  nav: [
    { href: "#about", label: "About" },
    {
      href: "#sir",
      label: "Dholera SIR - General Information",
      children: [
        {
          href: "#policies",
          label: "Policies",
          children: [{ href: "#authority", label: "Which Authority" }],
        },
        { href: "#master-plan", label: "Master Plan" },
      ],
    },
    { href: "#projects", label: "Projects" },
    { href: "#services", label: "Services" },
    { href: "#faq", label: "FAQ" },
    { href: "#enquire", label: "Contact Us" },
  ],
  call: "Call",
  pause: "Pause",
  play: "Play",
  pauseFilm: "Pause film",
  playFilm: "Play film",
  aboutMark: "What we do",
  workTitle: "What Do We Do",
  aboutTitle: "Understand Dholera before you buy. Paper first, investment next.",
  aboutP1:
    "Ethique Realty advises buyers and investors around Dholera SIR with a simple standard: verified documentation, a site visit before commitment, and no pressure theatre. We explain the corridor as it is: what is live, what is planned, and what still needs a walk on ground.",
  aboutP2:
    "From the first WhatsApp note through registration support, one team owns the thread. That is how we work in Dholera.",
  aboutAside: "Paper first, investment next.",
  aboutAsideSub: "Dholera Smart City, Gujarat",
  policiesLabel: "Policies",
  policiesBody:
    "We read the papers before we talk money. We do not promise returns. We repeat a figure only when you can read the source.",
  works: [
    {
      title: "Consulting",
      copy: "We read the papers and walk the land before you decide.",
    },
    {
      title: "Development",
      copy: "Survey, token, NA conversion, registry, and plan pass stay with one team.",
    },
    {
      title: "Marketing",
      copy: "Print marketing and digital marketing when the plot is ready to go out.",
    },
  ],
  industriesMark: "Industries",
  industriesTitle: "What is coming up around Dholera.",
  industriesLead: "These are the industries buyers ask about on a visit.",
  industries: [
    {
      title: "Semiconductor",
      copy: "The Tata semiconductor plant is the one people name first.",
    },
    {
      title: "Windmill",
      copy: "Wind power is part of the Gujarat coast story around this belt.",
    },
    {
      title: "Solar Energy",
      copy: "Solar is planned into the green-city idea, not a side poster.",
    },
    {
      title: "Green Energy",
      copy: "Clean power sits next to manufacturing in the same plan.",
    },
    {
      title: "Hydromobile",
      copy: "Water-based power is part of the wider Gujarat grid people ask about.",
    },
    {
      title: "Datacenter",
      copy: "Data centres are being talked about as a coming use inside the region.",
    },
  ],
  industryHighlights: [
    {
      value: "₹20 lakh crore",
      label:
        "Projected investment scale named for the Dholera corridor. Not a return promise.",
    },
    {
      value: "₹1 lakh crore",
      label:
        "Tata semiconductor figure quoted for the plant. On a visit we show what is live.",
    },
  ],
  placesMark: "Key places",
  placesTitle: "Places that matter around Dholera.",
  placesLead:
    "The plan aims to grow Dholera into a manufacturing hub that can stand with cities such as Shanghai and Dubai. Diamond Circle connects the major junctions.",
  placeLive: "Live",
  placePlan: "On the plan",
  readNote: "Read note",
  placeNext: "Next",
  placePrev: "Previous",
  groundMark: "The ground",
  groundTitle: "A greenfield city still being built.",
  groundLead:
    "Dholera SIR is planned for industry and living at scale. Activation is unfolding, not a finished metro suburb.",
  whyDholera: [
    "India’s first DMIC-backed smart city corridor",
    "Greenfield SIR planned at about 920 sq km scale",
    "IGBC Platinum green-city positioning",
    "Upcoming international airport + port vicinity",
    "Semiconductor & manufacturing growth zone",
    "About 109 km from Ahmedabad - near Bhavnagar & Vadodara too",
  ],
  locationPoints: [
    {
      title: "Gujarat corridor",
      copy: "Dholera SIR sits in Gujarat with road links toward Ahmedabad, Bhavnagar, Vadodara, and Rajkot - a logistics-friendly belt, not a remote plot story.",
    },
    {
      id: "authority",
      title: "Which authority",
      copy: "Development is steered through DICDL, a joint body of the Centre (NICDIT) and Gujarat (DSIRDA). Town-planning schemes shape industrial and residential land.",
    },
    {
      title: "What is activating first",
      copy: "TP schemes cover hundreds of square kilometres; an activation zone is where early industrial and residential uses are meant to land first. We walk that context on site visits.",
    },
    {
      title: "Infra to watch",
      copy: "Expressway, airport works, freight links, and civic anchors are unfolding at different speeds. We separate what is live from what is still on the roadmap.",
    },
  ],
  cargoMark: "Freight",
  cargoTitle: "Bheemnath Railway Cargo Junction",
  cargoLead:
    "Linked to the Western Freight Corridor, a cargo rail anchor that strengthens reach toward Gujarat cities and ports. This is the scale behind patient industrial and logistics-land decisions in the Dholera belt.",
  cargoAlt:
    "Bheemnath railway cargo junction linked to the Western Freight Corridor near Dholera",
  cargoPoints: [
    "Western Freight Corridor linkage",
    "Rail cargo access for industry",
    "Reach toward Gujarat cities & ports",
  ],
  logisticsMark: "Logistics",
  logisticsTitle: "Cargo hub forming inside DSIR: TP-3C.",
  logisticsP1:
    "Warehouses and logistics capacity are coming up in TP-3C. For holdings nearby, that is part of why location and timing matter, not a side note in a brochure.",
  logisticsP2:
    "On a site visit we map what is already active versus what is still on the plan, so cargo stories stay grounded.",
  ethiqueMark: "Services",
  ethiqueTitle: "Guided, from the first paper to plan pass.",
  whyEthique: [
    "Straight talk on title, paperwork, and risk - before any parcel shortlist",
    "Guided site visits so infrastructure claims meet the ground",
    "Clear advice, no brochure pressure",
    "One point of contact owns your thread from WhatsApp to registration",
    "WhatsApp-first support for NRI and local buyers",
    "Built for long-term Dholera relationships, not one-off brochure closes",
  ],
  acquireMark: "Projects",
  acquireTitle: "Plots we help you secure",
  offerings: [
    {
      title: "Residential plots",
      copy: "House plots for people who want to build and live, checked against the plan before you commit.",
    },
    {
      title: "Commercial plots",
      copy: "Shop and business plots where the plan allows commercial use. The use on paper has to match the use you want.",
    },
    {
      title: "Bulk land",
      copy: "Larger holdings for developers and patient investors. Size and use come from the survey and the plan.",
    },
  ],
  pathMark: "The path",
  pathTitle: "End-to-end solutioning",
  pathLead: "Right from the first step, this is end-to-end solutioning.",
  steps: [
    {
      title: "Enquire",
      copy: "Share budget, timeline, and preferred plot size on WhatsApp.",
    },
    {
      title: "Site visit",
      copy: "Walk the land and the infra around it with our team.",
    },
    {
      title: "Survey",
      copy: "Survey the plot on the ground and match it to the papers.",
    },
    {
      title: "Token",
      copy: "Pay the token to hold the plot while the next papers move.",
    },
    {
      title: "NA conversion",
      copy: "Non-agriculture use conversion, where the law requires it.",
    },
    {
      title: "Registry",
      copy: "Complete the registry with guided support.",
    },
    {
      title: "Plan pass",
      copy: "Take the building plan through approval for the use you want.",
    },
    {
      title: "Events and marketing support",
      copy: "Print marketing and digital marketing when the plot is ready to go out.",
    },
  ],
  faqMark: "FAQ",
  faqTitle: "Clear answers before you buy",
  faqLead: "Straight questions. No hype. Only what applies on the ground.",
  enquireMark: "Enquire",
  enquireTitle: "Ready for a site visit?",
  enquireLead:
    "Tell us what you're looking for. We reply on WhatsApp and help you plan the next step, including which infra is live near the parcels you shortlist.",
  footerTagline: "Your Ethical Partner",
  footerBlurb:
    "Land advisory for Dholera SIR: papers first, investment next.",
  footerNavLabel: "Footer",
  footerPagesLabel: "On this page",
  footerContactLabel: "Contact",
  footerNav: [
    { href: "#about", label: "About" },
    { href: "#sir", label: "Dholera SIR" },
    { href: "#projects", label: "Projects" },
    { href: "#services", label: "Services" },
    { href: "#faq", label: "FAQ" },
    { href: "#enquire", label: "Contact Us" },
  ],
  form: {
    name: "Full name",
    namePh: "Your name",
    phone: "Phone",
    phonePh: "WhatsApp number",
    message: "Message",
    messagePh: "Plot size, budget, or site-visit preference",
    send: "Send enquiry",
    opening: "Opening WhatsApp…",
    greeting: "Hello Ethique Realty,",
  },
};

const hi: HomeCopy = {
  skip: "मुख्य सामग्री पर जाएँ",
  h1: "Ethique Realty: धोलेरा स्मार्ट सिटी लैंड एडवाइज़री",
  heroKicker: "धोलेरा SIR, गुजरात में लैंड एडवाइज़री",
  heroTitle: "धोलेरा में ज़मीन लें, पूरी जानकारी के साथ।",
  heroLine:
    "हम कागज़ जाँचते हैं, आपके साथ प्लॉट देखने चलते हैं, और साफ़ बताते हैं कि आज क्या बन चुका है और क्या अभी प्लान में है।",
  logoAlt: "Ethique Realty - आपका नैतिक साथी",
  enquire: "अभी पूछें",
  whatsapp: "WhatsApp",
  menu: "मेनू",
  menuClose: "बंद",
  trustLabel: "धोलेरा एक नज़र में",
  trust: [
    { label: "sir", value: "सरकारी मंज़ूरी वाला SIR" },
    { label: "rera", value: "RERA गाइडेड सलाह" },
    { label: "dmic", value: "DMIC: दिल्ली-मुंबई इंडस्ट्रियल कॉरिडोर" },
    { label: "city", value: "920 वर्ग किमी स्मार्ट सिटी" },
  ],
  nav: [
    { href: "#about", label: "परिचय" },
    {
      href: "#sir",
      label: "धोलेरा SIR - सामान्य जानकारी",
      children: [
        {
          href: "#policies",
          label: "नीतियाँ",
          children: [{ href: "#authority", label: "कौन सी अथॉरिटी" }],
        },
        { href: "#master-plan", label: "मास्टर प्लान" },
      ],
    },
    { href: "#projects", label: "प्रोजेक्ट" },
    { href: "#services", label: "सेवाएँ" },
    { href: "#faq", label: "सवाल" },
    { href: "#enquire", label: "संपर्क" },
  ],
  call: "कॉल",
  pause: "रोकें",
  play: "चलाएँ",
  pauseFilm: "फिल्म रोकें",
  playFilm: "फिल्म चलाएँ",
  aboutMark: "हम क्या करते हैं",
  workTitle: "हम क्या करते हैं",
  aboutTitle: "खरीदने से पहले धोलेरा समझें. पहले कागज़ात, फिर निवेश।",
  aboutP1:
    "Ethique Realty धोलेरा SIR के आसपास खरीदारों और इन्वेस्टर्स को सलाह देता है। नियम सीधा है: वेरिफाइड कागज़ात, कमिटमेंट से पहले साइट विज़िट, और कोई दबाव वाली सेलिंग नहीं।",
  aboutP2:
    "कॉरिडोर जैसी है वैसी समझाते हैं: क्या लाइव है, क्या प्लान पर है, और क्या अभी ग्राउंड पर चेक करना बाकी है।",
  aboutAside: "पहले कागज़, फिर निवेश.",
  aboutAsideSub: "धोलेरा स्मार्ट सिटी, गुजरात",
  policiesLabel: "नीतियाँ",
  policiesBody:
    "पैसे की बात से पहले कागज़ पढ़ते हैं. रिटर्न का वादा नहीं करते. आँकड़ा तभी दोहराते हैं जब आप स्रोत पढ़ सकें.",
  works: [
    {
      title: "Consulting",
      copy: "फैसला करने से पहले कागज़ और ज़मीन दोनों देखते हैं।",
    },
    {
      title: "Development",
      copy: "सर्वे, टोकन, NA कन्वर्जन, रजिस्ट्री और प्लान पास एक टीम के साथ।",
    },
    {
      title: "Marketing",
      copy: "प्लॉट बाहर लाना हो तो प्रिंट मार्केटिंग और डिजिटल मार्केटिंग।",
    },
  ],
  industriesMark: "इंडस्ट्री",
  industriesTitle: "धोलेरा के आसपास क्या आ रहा है।",
  industriesLead:
    "विज़िट पर खरीदार इन्हीं इंडस्ट्रीज़ के बारे में पूछते हैं.",
  industries: [
    { title: "सेमीकंडक्टर", copy: "लोग सबसे पहले Tata के सेमीकंडक्टर प्लांट का नाम लेते हैं।" },
    { title: "विंडमिल", copy: "इस बेल्ट की हवा से बिजली गुजरात कोस्ट की कहानी का हिस्सा है।" },
    { title: "सोलर एनर्जी", copy: "सोलर ग्रीन-सिटी प्लान का हिस्सा है, अलग पोस्टर नहीं।" },
    { title: "ग्रीन एनर्जी", copy: "साफ बिजली और मैन्युफैक्चरिंग एक ही प्लान में साथ बैठते हैं।" },
    { title: "हाइड्रोमोबाइल", copy: "पानी से बिजली, जिसके बारे में लोग गुजरात ग्रिड पर पूछते हैं।" },
    { title: "डेटा सेंटर", copy: "डेटा सेंटर को इस इलाके के आने वाले इस्तेमाल के रूप में बात की जा रही है।" },
  ],
  industryHighlights: [
    {
      value: "₹20 लाख करोड़",
      label:
        "धोलेरा कॉरिडोर के लिए बताया गया अनुमानित निवेश. यह रिटर्न का वादा नहीं है.",
    },
    {
      value: "₹1 लाख करोड़",
      label:
        "Tata सेमीकंडक्टर प्लांट के लिए बताया गया आँकड़ा. विज़िट पर जो लाइव है वही दिखाते हैं.",
    },
  ],
  placesMark: "महत्वपूर्ण जगहें",
  placesTitle: "धोलेरा के आसपास ये जगहें मायने रखती हैं।",
  placesLead:
    "प्लान का मकसद धोलेरा को एक मैन्युफैक्चरिंग हब बनाना है, जो शंघाई और दुबई जैसे शहरों के साथ खड़ा हो सके. डायमंड सर्कल बड़े जंक्शन जोड़ता है.",
  placeLive: "लाइव",
  placePlan: "प्लान पर",
  readNote: "नोट पढ़ें",
  placeNext: "आगे",
  placePrev: "पीछे",
  groundMark: "ज़मीन",
  groundTitle: "ग्रीनफील्ड शहर. अभी बन रहा है.",
  groundLead:
    "धोलेरा SIR इंडस्ट्री और रहने के लिए बड़े स्केल पर प्लान हुआ है। एक्टिवेशन चल रहा है, यह पूरा मेट्रो सबर्ब नहीं है।",
  whyDholera: [
    "भारत का पहला DMIC-समर्थित स्मार्ट सिटी कॉरिडोर",
    "लगभग 920 वर्ग किमी स्केल पर ग्रीनफील्ड SIR",
    "IGBC प्लेटिनम ग्रीन-सिटी पोज़िशनिंग",
    "अंतरराष्ट्रीय हवाई अड्डे और पोर्ट की कनेक्टिविटी",
    "सेमीकंडक्टर और मैन्युफैक्चरिंग ग्रोथ ज़ोन",
    "अहमदाबाद से करीब 109 किमी - भावनगर और वडोदरा के पास",
  ],
  locationPoints: [
    {
      title: "गुजरात कॉरिडोर",
      copy: "धोलेरा SIR गुजरात में है - अहमदाबाद, भावनगर, वडोदरा और राजकोट की ओर सड़क लिंक के साथ। यह लॉजिस्टिक्स-फ्रेंडली बेल्ट है, कोई दूर-दराज़ प्लॉट कहानी नहीं।",
    },
    {
      id: "authority",
      title: "कौन सी अथॉरिटी",
      copy: "विकास DICDL के ज़रिए चलता है, केंद्र (NICDIT) और गुजरात (DSIRDA) की साझा संस्था। टाउन-प्लानिंग स्कीमें इंडस्ट्रियल और रेसिडेंशियल ज़मीन तय करती हैं।",
    },
    {
      title: "पहले क्या एक्टिवेट हो रहा है",
      copy: "TP स्कीमें सैकड़ों वर्ग किलोमीटर कवर करती हैं; एक्टिवेशन ज़ोन में पहले इंडस्ट्रियल और रेसिडेंशियल इस्तेमाल शुरू होते हैं। साइट विज़िट पर हम यही कॉन्टेक्स्ट घुमाते हैं।",
    },
    {
      title: "इन्फ्रा जिस पर नज़र रखें",
      copy: "एक्सप्रेसवे, एयरपोर्ट वर्क्स, फ्रेट लिंक और सिविक एंकर्स अलग-अलग गति से बन रहे हैं। जो लाइव है और जो अभी रोडमैप पर है - हम दोनों अलग बताते हैं।",
    },
  ],
  cargoMark: "फ्रेट",
  cargoTitle: "भीमनाथ रेलवे कार्गो जंक्शन",
  cargoLead:
    "वेस्टर्न फ्रेट कॉरिडोर से जुड़ा, गुजरात के बड़े शहरों और पोर्ट्स तक कार्गो रेल एक्सेस। धोलेरा बेल्ट में इंडस्ट्रियल और लॉजिस्टिक्स ज़मीन के धैर्य वाले फैसलों के पीछे यही स्केल स्टोरी है।",
  cargoAlt:
    "भीमनाथ रेलवे कार्गो जंक्शन: धोलेरा के पास वेस्टर्न फ्रेट कॉरिडोर लिंक",
  cargoPoints: [
    "वेस्टर्न फ्रेट कॉरिडोर लिंकेज",
    "इंडस्ट्री के लिए रेल कार्गो एक्सेस",
    "गुजरात शहरों और पोर्ट्स तक पहुँच",
  ],
  logisticsMark: "लॉजिस्टिक्स",
  logisticsTitle: "DSIR के अंदर कार्गो हब: TP-3C।",
  logisticsP1:
    "TP-3C में वेयरहाउस और लॉजिस्टिक्स कैपेसिटी बन रही है। आसपास की होल्डिंग्स के लिए यह साइड नोट नहीं, लोकेशन और टाइमिंग का हिस्सा है।",
  logisticsP2:
    "साइट विज़िट पर हम मैप करते हैं क्या पहले से एक्टिव है और क्या अभी प्लान पर है।",
  ethiqueMark: "सेवाएँ",
  ethiqueTitle: "गाइडेड, पहले कागज़ से प्लान पास तक।",
  whyEthique: [
    "टाइटल, कागज़ात और रिस्क पर सीधी बात - पार्सल शॉर्टलिस्ट से पहले",
    "गाइडेड साइट विज़िट ताकि इन्फ्रा दावे ज़मीन से मिलें",
    "इन्वेस्टर-फर्स्ट सलाह, इन्वेंटरी दबाव नहीं",
    "WhatsApp से रजिस्ट्रेशन तक एक क्लियर पॉइंट ऑफ कॉन्टैक्ट",
    "NRI और लोकल खरीदारों के लिए WhatsApp-फर्स्ट सपोर्ट",
    "धोलेरा में लंबी-अवधि रिश्ते - एक बार की ब्रॉशर सेल नहीं",
  ],
  acquireMark: "प्रोजेक्ट",
  acquireTitle: "जो प्लॉट हम सुरक्षित करने में मदद करते हैं",
  offerings: [
    {
      title: "रेसिडेंशियल प्लॉट",
      copy: "घर बनाने और रहने के प्लॉट। कमिटमेंट से पहले प्लान से मिलाकर देखते हैं।",
    },
    {
      title: "कमर्शियल प्लॉट",
      copy: "दुकान और बिज़नेस के प्लॉट, जहाँ प्लान कमर्शियल इस्तेमाल की इजाज़त देता है।",
    },
    {
      title: "बल्क लैंड",
      copy: "डेवलपर्स और धैर्य वाले निवेशकों के लिए बड़ी ज़मीन। साइज़ और इस्तेमाल सर्वे और प्लान से तय होता है।",
    },
  ],
  pathMark: "पथ",
  pathTitle: "एंड-टू-एंड सॉल्यूशन",
  pathLead: "पहले कदम से आखिर तक, यही एंड-टू-एंड सॉल्यूशन है.",
  steps: [
    { title: "पूछताछ", copy: "बजट, टाइमलाइन और प्लॉट साइज़ WhatsApp पर बताएँ।" },
    { title: "साइट विज़िट", copy: "ज़मीन और आसपास का इन्फ्रा टीम के साथ देखें।" },
    { title: "सर्वे", copy: "प्लॉट का ज़मीन पर सर्वे करें और कागज़ों से मिलाएँ।" },
    { title: "टोकन", copy: "अगले कागज़ पूरे होने तक प्लॉट होल्ड करने के लिए टोकन दें।" },
    {
      title: "NA कन्वर्जन",
      copy: "जहाँ कानून माँगे, ज़मीन को गैर-कृषि इस्तेमाल के लिए कन्वर्ट करें।",
    },
    { title: "रजिस्ट्री", copy: "गाइडेड सपोर्ट के साथ रजिस्ट्री पूरी करें।" },
    { title: "प्लान पास", copy: "जो इस्तेमाल आप चाहते हैं, उसके लिए बिल्डिंग प्लान पास करवाएँ।" },
    {
      title: "मार्केटिंग सपोर्ट",
      copy: "प्लॉट बाज़ार में लाना हो तो प्रिंट मार्केटिंग और डिजिटल मार्केटिंग।",
    },
  ],
  faqMark: "सवाल",
  faqTitle: "खरीद से पहले साफ़ जवाब",
  faqLead: "सीधे सवाल। कोई हाइप नहीं। जो ज़मीन पर लागू होता है, वही।",
  enquireMark: "पूछताछ",
  enquireTitle: "साइट विज़िट के लिए तैयार?",
  enquireLead:
    "बताएँ आप क्या ढूँढ रहे हैं। हम WhatsApp पर जवाब देते हैं, और शॉर्टलिस्ट पार्सल के पास कौन-सा इन्फ्रा लाइव है, वह भी साफ़ करते हैं।",
  footerTagline: "आपका नैतिक साथी",
  footerBlurb:
    "धोलेरा SIR में लैंड एडवाइज़री: पहले कागज़ात, फिर निवेश।",
  footerNavLabel: "फुटर नेव",
  footerPagesLabel: "पेज",
  footerContactLabel: "संपर्क",
  footerNav: [
    { href: "#about", label: "परिचय" },
    { href: "#sir", label: "धोलेरा SIR" },
    { href: "#projects", label: "प्रोजेक्ट" },
    { href: "#services", label: "सेवाएँ" },
    { href: "#faq", label: "सवाल" },
    { href: "#enquire", label: "संपर्क" },
  ],
  form: {
    name: "पूरा नाम",
    namePh: "आपका नाम",
    phone: "फ़ोन",
    phonePh: "WhatsApp नंबर",
    message: "संदेश",
    messagePh: "प्लॉट साइज़, बजट, या साइट-विज़िट प्राथमिकता",
    send: "पूछताछ भेजें",
    opening: "WhatsApp खुल रहा है…",
    greeting: "नमस्ते Ethique Realty,",
  },
};

const gu: HomeCopy = {
  skip: "મુખ્ય કન્ટેન્ટ પર જાઓ",
  h1: "Ethique Realty: ધોલેરા સ્માર્ટ સિટી લેન્ડ એડવાઇઝરી",
  heroKicker: "ધોલેરા SIR, ગુજરાતમાં લેન્ડ એડવાઇઝરી",
  heroTitle: "ધોલેરામાં જમીન લો, પૂરી માહિતી સાથે.",
  heroLine:
    "અમે કાગળો તપાસીએ છીએ, તમારી સાથે પ્લોટ જોવા આવીએ છીએ, અને સ્પષ્ટ કહીએ છીએ કે આજે શું બની ગયું છે અને શું હજી પ્લાનમાં છે.",
  logoAlt: "Ethique Realty - તમારો નૈતિક ભાગીદાર",
  enquire: "હમણાં પૂછો",
  whatsapp: "WhatsApp",
  menu: "મેનૂ",
  menuClose: "બંધ",
  trustLabel: "ધોલેરા એક નજરમાં",
  trust: [
    { label: "sir", value: "સરકારમંજૂર SIR" },
    { label: "rera", value: "RERA માર્ગદર્શિત સલાહ" },
    { label: "dmic", value: "DMIC: દિલ્હી-મુંબઈ ઇન્ડસ્ટ્રિયલ કોરિડોર" },
    { label: "city", value: "920 ચો. કિમી સ્માર્ટ સિટી" },
  ],
  nav: [
    { href: "#about", label: "પરિચય" },
    {
      href: "#sir",
      label: "ધોલેરા SIR - સામાન્ય માહિતી",
      children: [
        {
          href: "#policies",
          label: "નીતિઓ",
          children: [{ href: "#authority", label: "કઈ ઑથોરિટી" }],
        },
        { href: "#master-plan", label: "માસ્ટર પ્લાન" },
      ],
    },
    { href: "#projects", label: "પ્રોજેક્ટ" },
    { href: "#services", label: "સેવાઓ" },
    { href: "#faq", label: "પ્રશ્નો" },
    { href: "#enquire", label: "સંપર્ક" },
  ],
  call: "કૉલ",
  pause: "અટકાવો",
  play: "ચલાવો",
  pauseFilm: "ફિલ્મ અટકાવો",
  playFilm: "ફિલ્મ ચલાવો",
  aboutMark: "અમે શું કરીએ છીએ",
  workTitle: "અમે શું કરીએ છીએ",
  aboutTitle: "ખરીદતા પહેલાં ધોલેરા સમજો. પહેલાં કાગળો, પછી રોકાણ.",
  aboutP1:
    "Ethique Realty ધોલેરા SIR આસપાસ ખરીદદારો અને ઇન્વેસ્ટર્સને સલાહ આપે છે. નિયમ સાદો છે: વેરિફાઇડ કાગળો, કમિટમેન્ટ પહેલાં સાઇટ વિઝિટ, અને દબાણવાળી સેલિંગ નહીં.",
  aboutP2:
    "કોરિડોર જેવો છે તેવો સમજાવીએ છીએ: શું લાઇવ છે, શું પ્લાન પર છે, અને શું હજુ જમીન પર ચેક કરવાનું બાકી છે.",
  aboutAside: "પહેલાં કાગળ, પછી રોકાણ.",
  aboutAsideSub: "ધોલેરા સ્માર્ટ સિટી, ગુજરાત",
  policiesLabel: "નીતિઓ",
  policiesBody:
    "પૈસાની વાત પહેલાં કાગળ વાંચીએ છીએ. વળતરનું વચન નથી આપતા. આંકડો ત્યારે જ કહીએ છીએ જ્યારે તમે સ્ત્રોત વાંચી શકો.",
  works: [
    { title: "Consulting", copy: "નિર્ણય પહેલાં કાગળ અને જમીન બંને જોઈએ છીએ." },
    {
      title: "Development",
      copy: "સર્વે, ટોકન, NA કન્વર્ઝન, રજિસ્ટ્રી અને પ્લાન પાસ એક ટીમ સાથે.",
    },
    {
      title: "Marketing",
      copy: "પ્લોટ બહાર લાવવો હોય તો પ્રિન્ટ અને ડિજિટલ માર્કેટિંગ.",
    },
  ],
  industriesMark: "ઇન્ડસ્ટ્રી",
  industriesTitle: "ધોલેરા આસપાસ શું આવી રહ્યું છે.",
  industriesLead:
    "વિઝિટ પર ખરીદદારો આ જ ઇન્ડસ્ટ્રીઝ વિશે પૂછે છે.",
  industries: [
    { title: "સેમિકન્ડક્ટર", copy: "લોકો સૌથી પહેલાં Tata સેમિકન્ડક્ટર પ્લાન્ટનું નામ લે છે." },
    { title: "વિન્ડમિલ", copy: "પવન ઊર્જા આ બેલ્ટની ગુજરાત કોસ્ટ વાતનો ભાગ છે." },
    { title: "સોલર એનર્જી", copy: "સોલર ગ્રીન-સિટી પ્લાનનો ભાગ છે, અલગ પોસ્ટર નહીં." },
    { title: "ગ્રીન એનર્જી", copy: "સ્વચ્છ વીજળી અને મેન્યુફેક્ચરિંગ એક જ પ્લાનમાં સાથે છે." },
    { title: "હાઇડ્રોમોબાઇલ", copy: "પાણીથી વીજળી, જેના વિશે લોકો ગુજરાત ગ્રિડ પર પૂછે છે." },
    { title: "ડેટા સેન્ટર", copy: "ડેટા સેન્ટરને આ વિસ્તારના આગામી ઉપયોગ તરીકે વાત થઈ રહી છે." },
  ],
  industryHighlights: [
    {
      value: "₹20 લાખ કરોડ",
      label:
        "ધોલેરા કોરિડોર માટે કહેવાયેલું અંદાજિત રોકાણ. આ વળતરનું વચન નથી.",
    },
    {
      value: "₹1 લાખ કરોડ",
      label:
        "Tata સેમિકન્ડક્ટર પ્લાન્ટ માટે કહેવાયેલો આંકડો. વિઝિટ પર જે લાઇવ છે તે જ બતાવીએ છીએ.",
    },
  ],
  placesMark: "મહત્વની જગ્યાઓ",
  placesTitle: "ધોલેરા આસપાસ આ જગ્યાઓ મહત્વની છે.",
  placesLead:
    "પ્લાનનો મકસદ ધોલેરાને મેન્યુફેક્ચરિંગ હબ બનાવવાનો છે, જે શંઘાઈ અને દુબઈ જેવા શહેરો સાથે ઊભું રહી શકે. ડાયમંડ સર્કલ મોટા જંક્શન જોડે છે.",
  placeLive: "લાઇવ",
  placePlan: "પ્લાન પર",
  readNote: "નોંધ વાંચો",
  placeNext: "આગળ",
  placePrev: "પાછળ",
  groundMark: "જમીન",
  groundTitle: "ગ્રીનફીલ્ડ શહેર. હજુ બની રહ્યું છે.",
  groundLead:
    "ધોલેરા SIR ઇન્ડસ્ટ્રી અને રહેવા માટે મોટા સ્કેલ પર પ્લાન થયું છે. એક્ટિવેશન ચાલુ છે, આ પૂરું મેટ્રો સબર્બ નથી.",
  whyDholera: [
    "ભારતનો પહેલો DMIC-સમર્થિત સ્માર્ટ સિટી કોરિડોર",
    "લગભગ 920 ચો.કિમી સ્કેલ પર ગ્રીનફીલ્ડ SIR",
    "IGBC પ્લેટિનમ ગ્રીન-સિટી પોઝિશનિંગ",
    "આંતરરાષ્ટ્રીય એરપોર્ટ અને પોર્ટ કનેક્ટિવિટી",
    "સેમિકન્ડક્ટર અને મેન્યુફેક્ચરિંગ ગ્રોથ ઝોન",
    "અમદાવાદથી લગભગ 109 કિમી - ભાવનગર અને વડોદરા પાસે",
  ],
  locationPoints: [
    {
      title: "ગુજરાત કોરિડોર",
      copy: "ધોલેરા SIR ગુજરાતમાં છે - અમદાવાદ, ભાવનગર, વડોદરા અને રાજકોટ તરફ રોડ લિંક સાથે. આ લોજિસ્ટિક્સ-ફ્રેન્ડલી બેલ્ટ છે, દૂરના પ્લોટની વાત નહીં.",
    },
    {
      id: "authority",
      title: "કઈ ઑથોરિટી",
      copy: "વિકાસ DICDL દ્વારા ચાલે છે, કેન્દ્ર (NICDIT) અને ગુજરાત (DSIRDA)ની સંયુક્ત સંસ્થા. ટાઉન-પ્લાનિંગ સ્કીમો ઇન્ડસ્ટ્રિયલ અને રેસિડેન્શિયલ જમીન નક્કી કરે છે.",
    },
    {
      title: "પહેલાં શું એક્ટિવેટ થઈ રહ્યું છે",
      copy: "TP સ્કીમો સેંકડો ચો.કિમી કવર કરે છે; એક્ટિવેશન ઝોનમાં પહેલાં ઇન્ડસ્ટ્રિયલ અને રેસિડેન્શિયલ ઉપયોગ શરૂ થાય છે. સાઇટ વિઝિટ પર અમે આ જ કોન્ટેક્સ્ટ ફેરવીએ છીએ.",
    },
    {
      title: "ઇન્ફ્રા જેના પર નજર રાખો",
      copy: "એક્સપ્રેસવે, એરપોર્ટ વર્ક્સ, ફ્રેટ લિંક અને સિવિક એંકર્સ અલગ ગતિએ બની રહ્યા છે. જે લાઇવ છે અને જે હજુ રોડમેપ પર છે - અમે બંને અલગ કહીએ છીએ.",
    },
  ],
  cargoMark: "ફ્રેટ",
  cargoTitle: "ભીમનાથ રેલવે કાર્ગો જંક્શન",
  cargoLead:
    "વેસ્ટર્ન ફ્રેટ કોરિડોર સાથે જોડાયેલ, ગુજરાતના મોટા શહેરો અને પોર્ટ્સ સુધી કાર્ગો રેલ એક્સેસ. ધોલેરા બેલ્ટમાં ઇન્ડસ્ટ્રિયલ અને લોજિસ્ટિક્સ જમીનના ધીરજવાળા નિર્ણયો પાછળ આ જ સ્કેલ સ્ટોરી છે.",
  cargoAlt:
    "ભીમનાથ રેલવે કાર્ગો જંક્શન: ધોલેરા પાસે વેસ્ટર્ન ફ્રેટ કોરિડોર લિંક",
  cargoPoints: [
    "વેસ્ટર્ન ફ્રેટ કોરિડોર લિંકેજ",
    "ઇન્ડસ્ટ્રી માટે રેલ કાર્ગો એક્સેસ",
    "ગુજરાત શહેરો અને પોર્ટ્સ સુધી પહોંચ",
  ],
  logisticsMark: "લોજિસ્ટિક્સ",
  logisticsTitle: "DSIR અંદર કાર્ગો હબ: TP-3C.",
  logisticsP1:
    "TP-3Cમાં વેરહાઉસ અને લોજિસ્ટિક્સ ક્ષમતા બની રહી છે. આસપાસની હોલ્ડિંગ્સ માટે આ સાઇડ નોંધ નથી, લોકેશન અને ટાઇમિંગનો ભાગ છે.",
  logisticsP2:
    "સાઇટ વિઝિટ પર અમે મેપ કરીએ છીએ શું પહેલેથી એક્ટિવ છે અને શું હજુ પ્લાન પર છે.",
  ethiqueMark: "સેવાઓ",
  ethiqueTitle: "ગાઇડેડ, પહેલા કાગળથી પ્લાન પાસ સુધી.",
  whyEthique: [
    "ટાઇટલ, કાગળો અને રિસ્ક પર સીધી વાત - પાર્સલ શોર્ટલિસ્ટ પહેલાં",
    "ગાઇડેડ સાઇટ વિઝિટ જેથી ઇન્ફ્રા દાવા જમીન સાથે મળે",
    "ઇન્વેસ્ટર-ફર્સ્ટ સલાહ, ઇન્વેન્ટરી દબાણ નહીં",
    "WhatsAppથી રજિસ્ટ્રેશન સુધી એક ક્લિયર પોઇન્ટ ઑફ કોન્ટેક્ટ",
    "NRI અને લોકલ ખરીદદારો માટે WhatsApp-ફર્સ્ટ સપોર્ટ",
    "ધોલેરામાં લાંબા ગાળાના સંબંધો - એક વખતની બ્રોશર સેલ નહીં",
  ],
  acquireMark: "પ્રોજેક્ટ",
  acquireTitle: "જે પ્લોટ અમે સુરક્ષિત કરવામાં મદદ કરીએ છીએ",
  offerings: [
    {
      title: "રેસિડેન્શિયલ પ્લોટ",
      copy: "ઘર બનાવવા અને રહેવા માટેના પ્લોટ. કમિટમેન્ટ પહેલાં પ્લાન સાથે મેળવીએ છીએ.",
    },
    {
      title: "કમર્શિયલ પ્લોટ",
      copy: "દુકાન અને બિઝનેસના પ્લોટ, જ્યાં પ્લાન કમર્શિયલ ઉપયોગની છૂટ આપે છે.",
    },
    {
      title: "બલ્ક લેન્ડ",
      copy: "ડેવલપર્સ અને ધીરજવાળા રોકાણકારો માટે મોટી જમીન. સાઇઝ અને ઉપયોગ સર્વે અને પ્લાનથી નક્કી થાય છે.",
    },
  ],
  pathMark: "માર્ગ",
  pathTitle: "એન્ડ-ટુ-એન્ડ સોલ્યુશન",
  pathLead: "પહેલા પગલાથી અંત સુધી, આ એન્ડ-ટુ-એન્ડ સોલ્યુશન છે.",
  steps: [
    {
      title: "પૂછપરછ",
      copy: "બજેટ, ટાઇમલાઇન અને પ્લોટ સાઇઝ WhatsApp પર કહો.",
    },
    {
      title: "સાઇટ વિઝિટ",
      copy: "જમીન અને આસપાસનું ઇન્ફ્રા ટીમ સાથે જુઓ.",
    },
    {
      title: "સર્વે",
      copy: "પ્લોટનું જમીન પર સર્વે કરો અને કાગળો સાથે મેળવો.",
    },
    {
      title: "ટોકન",
      copy: "આગળના કાગળ પૂરા થાય ત્યાં સુધી પ્લોટ હોલ્ડ કરવા ટોકન આપો.",
    },
    {
      title: "NA કન્વર્ઝન",
      copy: "જ્યાં કાયદો માગે, જમીનને બિન-ખેતી ઉપયોગ માટે કન્વર્ટ કરો.",
    },
    {
      title: "રજિસ્ટ્રી",
      copy: "ગાઇડેડ સપોર્ટ સાથે રજિસ્ટ્રી પૂરી કરો.",
    },
    {
      title: "પ્લાન પાસ",
      copy: "જે ઉપયોગ તમે ઇચ્છો છો, તેના માટે બિલ્ડિંગ પ્લાન પાસ કરાવો.",
    },
    {
      title: "માર્કેટિંગ સપોર્ટ",
      copy: "પ્લોટ બજારમાં લાવવો હોય તો પ્રિન્ટ માર્કેટિંગ અને ડિજિટલ માર્કેટિંગ.",
    },
  ],
  faqMark: "પ્રશ્નો",
  faqTitle: "ખરીદી પહેલાં સ્પષ્ટ જવાબ",
  faqLead: "સીધા પ્રશ્નો. કોઈ હાઇપ નહીં. જે જમીન પર લાગુ પડે તે જ.",
  enquireMark: "પૂછપરછ",
  enquireTitle: "સાઇટ વિઝિટ માટે તૈયાર?",
  enquireLead:
    "કહો તમે શું શોધો છો. અમે WhatsApp પર જવાબ આપીએ છીએ, અને શોર્ટલિસ્ટ પાર્સલ પાસે કયું ઇન્ફ્રા લાઇવ છે તે પણ સ્પષ્ટ કરીએ છીએ.",
  footerTagline: "તમારો નૈતિક ભાગીદાર",
  footerBlurb:
    "ધોલેરા SIRમાં લેન્ડ એડવાઇઝરી: પહેલાં કાગળો, પછી રોકાણ.",
  footerNavLabel: "ફુટર નેવ",
  footerPagesLabel: "પેજ",
  footerContactLabel: "સંપર્ક",
  footerNav: [
    { href: "#about", label: "પરિચય" },
    { href: "#sir", label: "ધોલેરા SIR" },
    { href: "#projects", label: "પ્રોજેક્ટ" },
    { href: "#services", label: "સેવાઓ" },
    { href: "#faq", label: "પ્રશ્નો" },
    { href: "#enquire", label: "સંપર્ક" },
  ],
  form: {
    name: "પૂરું નામ",
    namePh: "તમારું નામ",
    phone: "ફોન",
    phonePh: "WhatsApp નંબર",
    message: "સંદેશ",
    messagePh: "પ્લોટ સાઇઝ, બજેટ, અથવા સાઇટ-વિઝિટ પસંદગી",
    send: "પૂછપરછ મોકલો",
    opening: "WhatsApp ખુલી રહ્યું છે…",
    greeting: "નમસ્તે Ethique Realty,",
  },
};

const mr: HomeCopy = {
  skip: "मुख्य मजकुराकडे जा",
  h1: "Ethique Realty: धोलेरा स्मार्ट सिटी लँड अॅडव्हायझरी",
  heroKicker: "धोलेरा SIR, गुजरातमध्ये लँड अॅडव्हायझरी",
  heroTitle: "धोलेरामध्ये जमीन घ्या, पूर्ण माहितीसह.",
  heroLine:
    "आम्ही कागदपत्रे तपासतो, तुमच्यासोबत प्लॉट पाहायला येतो, आणि स्पष्ट सांगतो की आज काय उभे राहिले आहे आणि काय अजून प्लॅनमध्ये आहे.",
  logoAlt: "Ethique Realty - तुमचा नैतिक भागीदार",
  enquire: "आत्ता विचारा",
  whatsapp: "WhatsApp",
  menu: "मेनू",
  menuClose: "बंद",
  trustLabel: "धोलेरा एका नजरेत",
  trust: [
    { label: "sir", value: "सरकारमान्य SIR" },
    { label: "rera", value: "RERA मार्गदर्शित सल्ला" },
    { label: "dmic", value: "DMIC: दिल्ली-मुंबई इंडस्ट्रियल कॉरिडॉर" },
    { label: "city", value: "920 चौ. किमी स्मार्ट सिटी" },
  ],
  nav: [
    { href: "#about", label: "परिचय" },
    {
      href: "#sir",
      label: "धोलेरा SIR - सामान्य माहिती",
      children: [
        {
          href: "#policies",
          label: "धोरणे",
          children: [{ href: "#authority", label: "कोणती अथॉरिटी" }],
        },
        { href: "#master-plan", label: "मास्टर प्लॅन" },
      ],
    },
    { href: "#projects", label: "प्रोजेक्ट" },
    { href: "#services", label: "सेवा" },
    { href: "#faq", label: "प्रश्न" },
    { href: "#enquire", label: "संपर्क" },
  ],
  call: "कॉल",
  pause: "थांबवा",
  play: "चालू",
  pauseFilm: "फिल्म थांबवा",
  playFilm: "फिल्म चालू",
  aboutMark: "आम्ही काय करतो",
  workTitle: "आम्ही काय करतो",
  aboutTitle: "खरेदीपूर्वी धोलेरा समजून घ्या. आधी कागदपत्रे, नंतर गुंतवणूक.",
  aboutP1:
    "Ethique Realty धोलेरा SIR भोवती खरेदीदार आणि इन्व्हेस्टर्सना सल्ला देते. नियम सोपा आहे: व्हेरिफाइड कागदपत्रे, कमिटमेंटपूर्वी साइट व्हिजिट, आणि दबाव असलेली सेलिंग नाही.",
  aboutP2:
    "कॉरिडॉर जसा आहे तसा समजावतो: काय लाइव्ह आहे, काय प्लॅनवर आहे, आणि काय अजून जमिनीवर तपासायचे आहे.",
  aboutAside: "आधी कागद, नंतर गुंतवणूक.",
  aboutAsideSub: "धोलेरा स्मार्ट सिटी, गुजरात",
  policiesLabel: "धोरणे",
  policiesBody:
    "पैशाची गोष्ट करण्यापूर्वी कागदपत्रे वाचतो. परताव्याचे वचन देत नाही. आकडा तेव्हाच सांगतो जेव्हा तुम्ही स्रोत वाचू शकता.",
  works: [
    { title: "Consulting", copy: "निर्णयापूर्वी कागदपत्रे आणि जमीन दोन्ही पाहतो." },
    {
      title: "Development",
      copy: "सर्व्हे, टोकन, NA कन्व्हर्जन, रजिस्ट्री आणि प्लॅन पास एका टीमसोबत.",
    },
    {
      title: "Marketing",
      copy: "प्लॉट बाहेर आणायचा असेल तर प्रिंट आणि डिजिटल मार्केटिंग.",
    },
  ],
  industriesMark: "इंडस्ट्री",
  industriesTitle: "धोलेराभोवती काय येत आहे.",
  industriesLead:
    "व्हिजिटवर खरेदीदार याच इंडस्ट्रींबद्दल विचारतात.",
  industries: [
    { title: "सेमिकंडक्टर", copy: "लोक सगळ्यात आधी Tata सेमिकंडक्टर प्लांटचे नाव घेतात." },
    { title: "विंडमिल", copy: "वारा वीज या बेल्टच्या गुजरात कोस्ट कथेचा भाग आहे." },
    { title: "सोलर एनर्जी", copy: "सोलर ग्रीन-सिटी प्लॅनचा भाग आहे, वेगळे पोस्टर नाही." },
    { title: "ग्रीन एनर्जी", copy: "स्वच्छ वीज आणि मॅन्युफॅक्चरिंग एकाच प्लॅनमध्ये सोबत आहेत." },
    { title: "हायड्रोमोबाइल", copy: "पाण्यापासून वीज, ज्याबद्दल लोक गुजरात ग्रिडवर विचारतात." },
    { title: "डेटा सेंटर", copy: "डेटा सेंटर या भागातील येणाऱ्या वापराबद्दल बोलले जात आहे." },
  ],
  industryHighlights: [
    {
      value: "₹20 लाख कोटी",
      label:
        "धोलेरा कॉरिडॉरसाठी सांगितलेली अंदाजित गुंतवणूक. हे परताव्याचे वचन नाही.",
    },
    {
      value: "₹1 लाख कोटी",
      label:
        "Tata सेमिकंडक्टर प्लांटसाठी सांगितलेला आकडा. व्हिजिटवर जे लाइव्ह आहे तेच दाखवतो.",
    },
  ],
  placesMark: "महत्त्वाच्या जागा",
  placesTitle: "धोलेराभोवती या जागा महत्त्वाच्या आहेत.",
  placesLead:
    "प्लॅनचा हेतू धोलेराला मॅन्युफॅक्चरिंग हब बनवणे आहे, जे शांघाय आणि दुबईसारख्या शहरांसोबत उभे राहू शकेल. डायमंड सर्कल मोठे जंक्शन जोडतो.",
  placeLive: "लाइव्ह",
  placePlan: "प्लॅनवर",
  readNote: "नोंद वाचा",
  placeNext: "पुढे",
  placePrev: "मागे",
  groundMark: "जमीन",
  groundTitle: "ग्रीनफिल्ड शहर. अजून बांधले जात आहे.",
  groundLead:
    "धोलेरा SIR इंडस्ट्री आणि राहण्यासाठी मोठ्या स्केलवर प्लॅन झाले आहे. अॅक्टिव्हेशन सुरू आहे, हे पूर्ण मेट्रो सबर्ब नाही.",
  whyDholera: [
    "भारताचा पहिला DMIC-समर्थित स्मार्ट सिटी कॉरिडॉर",
    "सुमारे 920 चौ.किमी स्केलवर ग्रीनफिल्ड SIR",
    "IGBC प्लॅटिनम ग्रीन-सिटी पोझिशनिंग",
    "आंतरराष्ट्रीय विमानतळ आणि पोर्ट कनेक्टिव्हिटी",
    "सेमिकंडक्टर आणि मॅन्युफॅक्चरिंग ग्रोथ झोन",
    "अहमदाबादपासून सुमारे 109 किमी - भावनगर आणि वडोदरा जवळ",
  ],
  locationPoints: [
    {
      title: "गुजरात कॉरिडॉर",
      copy: "धोलेरा SIR गुजरातमध्ये आहे - अहमदाबाद, भावनगर, वडोदरा आणि राजकोट कडे रोड लिंकसह. हे लॉजिस्टिक्स-फ्रेंडली बेल्ट आहे, दूरच्या प्लॉटची कहाणी नाही.",
    },
    {
      id: "authority",
      title: "कोणती अथॉरिटी",
      copy: "विकास DICDL मार्फत चालतो, केंद्र (NICDIT) आणि गुजरात (DSIRDA) ची संयुक्त संस्था. टाउन-प्लॅनिंग स्कीम्स इंडस्ट्रियल आणि रेसिडेन्शियल जमीन ठरवतात.",
    },
    {
      title: "आधी काय अॅक्टिव्हेट होत आहे",
      copy: "TP स्कीम्स शेकडो चौ.किमी कव्हर करतात; अॅक्टिव्हेशन झोनमध्ये आधी इंडस्ट्रियल आणि रेसिडेन्शियल वापर सुरू होतात. साइट व्हिजिटवर आम्ही हाच कॉन्टेक्स्ट फिरवतो.",
    },
    {
      title: "इन्फ्रा ज्याकडे लक्ष द्या",
      copy: "एक्सप्रेसवे, एअरपोर्ट वर्क्स, फ्रेट लिंक आणि सिविक अँकर्स वेगवेगळ्या गतीने तयार होत आहेत. जे लाइव्ह आहे आणि जे अजून रोडमॅपवर आहे - आम्ही दोन्ही वेगळे सांगतो.",
    },
  ],
  cargoMark: "फ्रेट",
  cargoTitle: "भीमनाथ रेल्वे कार्गो जंक्शन",
  cargoLead:
    "वेस्टर्न फ्रेट कॉरिडॉरशी जोडलेले, गुजरातच्या मोठ्या शहरे आणि पोर्ट्सपर्यंत कार्गो रेल अॅक्सेस. धोलेरा बेल्टमधील इंडस्ट्रियल आणि लॉजिस्टिक्स जमिनीच्या धीर असलेल्या निर्णयामागे हीच स्केल स्टोरी आहे.",
  cargoAlt:
    "भीमनाथ रेल्वे कार्गो जंक्शन: धोलेराजवळ वेस्टर्न फ्रेट कॉरिडॉर लिंक",
  cargoPoints: [
    "वेस्टर्न फ्रेट कॉरिडॉर लिंकेज",
    "इंडस्ट्रीसाठी रेल कार्गो अॅक्सेस",
    "गुजरात शहरे आणि पोर्ट्सपर्यंत पोहोच",
  ],
  logisticsMark: "लॉजिस्टिक्स",
  logisticsTitle: "DSIR आत कार्गो हब: TP-3C.",
  logisticsP1:
    "TP-3C मध्ये वेअरहाऊस आणि लॉजिस्टिक्स क्षमता तयार होत आहे. जवळच्या होल्डिंग्ससाठी ही साइड नोट नाही, लोकेशन आणि टायमिंगचा भाग आहे.",
  logisticsP2:
    "साइट व्हिजिटवर आम्ही मॅप करतो काय आधीच अॅक्टिव्ह आहे आणि काय अजून प्लॅनवर आहे.",
  ethiqueMark: "सेवा",
  ethiqueTitle: "गाइडेड, पहिल्या कागदापासून प्लॅन पासपर्यंत.",
  whyEthique: [
    "टायटल, कागदपत्रे आणि रिस्कवर सरळ बोलणे - पार्सल शॉर्टलिस्टपूर्वी",
    "गाइडेड साइट व्हिजिट जेणेकरून इन्फ्रा दावे जमिनीशी जुळतील",
    "इन्व्हेस्टर-फर्स्ट सल्ला, इन्व्हेंटरी दबाव नाही",
    "WhatsApp पासून रजिस्ट्रेशनपर्यंत एक क्लिअर पॉइंट ऑफ कॉन्टॅक्ट",
    "NRI आणि लोकल खरेदीदारांसाठी WhatsApp-फर्स्ट सपोर्ट",
    "धोलेरामध्ये दीर्घकालीन नाते - एकदाची ब्रॉशर सेल नाही",
  ],
  acquireMark: "प्रोजेक्ट",
  acquireTitle: "जे प्लॉट आम्ही सुरक्षित करायला मदत करतो",
  offerings: [
    {
      title: "रेसिडेन्शियल प्लॉट",
      copy: "घर बांधण्यासाठी आणि राहण्यासाठी प्लॉट. कमिटमेंटपूर्वी प्लॅनशी जुळवतो.",
    },
    {
      title: "कमर्शियल प्लॉट",
      copy: "दुकान आणि बिझनेसचे प्लॉट, जिथे प्लॅन कमर्शियल वापराला परवानगी देतो.",
    },
    {
      title: "बल्क लँड",
      copy: "डेव्हलपर्स आणि धीर असलेल्या गुंतवणूकदारांसाठी मोठी जमीन. आकार आणि वापर सर्व्हे आणि प्लॅनवरून ठरतो.",
    },
  ],
  pathMark: "मार्ग",
  pathTitle: "एंड-टू-एंड सोल्यूशन",
  pathLead: "पहिल्या पावलापासून शेवटपर्यंत, हे एंड-टू-एंड सोल्यूशन आहे.",
  steps: [
    {
      title: "चौकशी",
      copy: "बजेट, टाइमलाइन आणि प्लॉट साइज WhatsApp वर सांगा.",
    },
    {
      title: "साइट व्हिजिट",
      copy: "जमीन आणि आजूबाजूचे इन्फ्रा टीमसोबत पहा.",
    },
    {
      title: "सर्व्हे",
      copy: "प्लॉटचा जमिनीवर सर्व्हे करा आणि कागदपत्रांशी जुळवा.",
    },
    {
      title: "टोकन",
      copy: "पुढची कागदपत्रे पूर्ण होईपर्यंत प्लॉट होल्ड करण्यासाठी टोकन द्या.",
    },
    {
      title: "NA कन्व्हर्जन",
      copy: "जिथे कायदा मागतो, जमीन बिगरशेती वापरासाठी कन्व्हर्ट करा.",
    },
    {
      title: "रजिस्ट्री",
      copy: "गाइडेड सपोर्टसह रजिस्ट्री पूर्ण करा.",
    },
    {
      title: "प्लॅन पास",
      copy: "तुम्हाला हवा असलेला वापर त्यासाठी बिल्डिंग प्लॅन पास करून घ्या.",
    },
    {
      title: "मार्केटिंग सपोर्ट",
      copy: "प्लॉट बाजारात आणायचा असेल तर प्रिंट मार्केटिंग आणि डिजिटल मार्केटिंग.",
    },
  ],
  faqMark: "प्रश्न",
  faqTitle: "खरेदीपूर्वी स्पष्ट उत्तरे",
  faqLead: "सरळ प्रश्न. हाइप नाही. जे जमिनीवर लागू होते तेच.",
  enquireMark: "चौकशी",
  enquireTitle: "साइट व्हिजिटसाठी तयार?",
  enquireLead:
    "सांगा तुम्ही काय शोधत आहात. आम्ही WhatsApp वर उत्तर देतो, आणि शॉर्टलिस्ट पार्सलजवळ कोणते इन्फ्रा लाइव्ह आहे तेही स्पष्ट करतो.",
  footerTagline: "तुमचा नैतिक भागीदार",
  footerBlurb:
    "धोलेरा SIR मध्ये लँड अॅडव्हायझरी: आधी कागदपत्रे, नंतर गुंतवणूक.",
  footerNavLabel: "फुटर नेव्ह",
  footerPagesLabel: "पेज",
  footerContactLabel: "संपर्क",
  footerNav: [
    { href: "#about", label: "परिचय" },
    { href: "#sir", label: "धोलेरा SIR" },
    { href: "#projects", label: "प्रोजेक्ट" },
    { href: "#services", label: "सेवा" },
    { href: "#faq", label: "प्रश्न" },
    { href: "#enquire", label: "संपर्क" },
  ],
  form: {
    name: "पूर्ण नाव",
    namePh: "तुमचे नाव",
    phone: "फोन",
    phonePh: "WhatsApp नंबर",
    message: "संदेश",
    messagePh: "प्लॉट साइज, बजेट, किंवा साइट-व्हिजिट प्राधान्य",
    send: "चौकशी पाठवा",
    opening: "WhatsApp उघडत आहे…",
    greeting: "नमस्कार Ethique Realty,",
  },
};

export const homeCopy: Record<Locale, HomeCopy> = { en, hi, gu, mr };

export function getHomeCopy(locale: Locale): HomeCopy {
  return homeCopy[locale];
}
