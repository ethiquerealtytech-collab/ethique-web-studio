import type { Locale } from "@/lib/locale";

export type V2Copy = {
  planMark: string;
  planTitle: string;
  planLead: string;
  planPendingLead: string;
  planPendingNote: string;
  planOfficialCta: string;
  planCheckNote: string;
  planExpand: string;
  planClose: string;
  planZoomIn: string;
  planZoomOut: string;
  planLegend: string;
  planAlt: string;
  civicMark: string;
  civicTitle: string;
  civicLead: string;
  visionMark: string;
  visionTitle: string;
  visionLead: string;
  visionNote: string;
  visionAlt: string;
  disclaimer: string;
};

const en: V2Copy = {
  planMark: "Master plan",
  planTitle: "Dholera Smart City Master Plan",
  planLead:
    "A schematic land use plan drawn from DSIRDA figures, with TP 1, TP 2, the Activation Area, the airport and the expressway. It is not the official map. Tap the plan to read it up close.",
  planPendingLead:
    "The official Development Plan for Dholera SIR is published by DSIRDA and DICDL. We are adding that official map here, with its source.",
  planPendingNote:
    "Until it is up, read the Final Development Plan, the villages map and the TP scheme maps on the official Dholera site, under Development Plan.",
  planOfficialCta: "Open the official Dholera site",
  planCheckNote: "Check the official Development Plan, villages map and TP scheme maps before you buy.",
  planExpand: "Tap to expand",
  planClose: "Close",
  planZoomIn: "Zoom in",
  planZoomOut: "Fit plan",
  planLegend: "Figures on this plan",
  planAlt:
    "Schematic land use plan of Dholera SIR based on DSIRDA figures, showing TP 1, TP 2, the Activation Area, the airport near Navagam and the Ahmedabad-Dholera Expressway",
  civicMark: "On the ground",
  civicTitle: "Civic works you can see",
  civicLead:
    "A short film of buildings and utilities already standing in Dholera. Tap a chapter to jump.",
  visionMark: "The corridor",
  visionTitle: "Dholera in warm light",
  visionLead:
    "Expressway, solar park, construction, and the airport belt. See what is live, then talk plots.",
  visionNote: "Illustrative vision · Dholera SIR corridor",
  visionAlt:
    "Illustrative golden-hour aerial of the Dholera SIR corridor, with expressway, solar park, construction, and the airport belt",
  disclaimer:
    "Figures on this page, including ₹20 lakh crore for the corridor and ₹1 lakh crore for the Tata plant, are projected numbers quoted in meetings. They are not a promise of return. Title, NA use, and plan approval have to be read on the papers before you commit. The warm-light picture is an illustrative vision of the Dholera SIR corridor, not a photograph of one plot. The master plan is a schematic drawn from DSIRDA figures, not the official map.",
};

const hi: V2Copy = {
  planMark: "मास्टर प्लान",
  planTitle: "धोलेरा स्मार्ट सिटी मास्टर प्लान",
  planLead:
    "DSIRDA के आंकड़ों से बना एक स्कीमैटिक लैंड यूज़ प्लान, जिसमें TP 1, TP 2, एक्टिवेशन एरिया, एयरपोर्ट और एक्सप्रेसवे दिखते हैं। यह आधिकारिक नक्शा नहीं है। पास से पढ़ने के लिए प्लान पर टैप करें।",
  planPendingLead:
    "धोलेरा SIR का आधिकारिक डेवलपमेंट प्लान DSIRDA और DICDL जारी करते हैं। वही आधिकारिक नक्शा, उसके स्रोत के साथ, हम यहाँ लगा रहे हैं।",
  planPendingNote:
    "तब तक Final Development Plan, गाँवों का नक्शा और TP स्कीम के नक्शे आधिकारिक धोलेरा साइट पर Development Plan में देखें।",
  planOfficialCta: "आधिकारिक धोलेरा साइट खोलें",
  planCheckNote: "ज़मीन लेने से पहले आधिकारिक डेवलपमेंट प्लान, गाँवों का नक्शा और TP स्कीम के नक्शे ज़रूर देखें।",
  planExpand: "बड़ा करके देखें",
  planClose: "बंद करें",
  planZoomIn: "ज़ूम इन",
  planZoomOut: "पूरा प्लान",
  planLegend: "इस प्लान के आंकड़े",
  planAlt:
    "DSIRDA के आंकड़ों पर आधारित धोलेरा SIR का स्कीमैटिक लैंड यूज़ प्लान: TP 1, TP 2, एक्टिवेशन एरिया, नवागाम के पास एयरपोर्ट और अहमदाबाद-धोलेरा एक्सप्रेसवे",
  civicMark: "ज़मीन पर",
  civicTitle: "सिविक काम जो आप देख सकते हैं",
  civicLead:
    "धोलेरा में खड़ी इमारतों और यूटिलिटी की छोटी फिल्म। चैप्टर पर टैप करके आगे बढ़ें।",
  visionMark: "कॉरिडोर",
  visionTitle: "गर्म रोशनी में धोलेरा",
  visionLead:
    "एक्सप्रेसवे, सोलर पार्क, निर्माण और एयरपोर्ट बेल्ट। पहले जो लाइव है उसे देखें, फिर प्लॉट की बात करें।",
  visionNote: "इलस्ट्रेटिव विजन · धोलेरा SIR कॉरिडोर",
  visionAlt:
    "धोलेरा SIR कॉरिडोर का सुनहरी रोशनी वाला एरियल चित्र: एक्सप्रेसवे, सोलर पार्क, निर्माण और एयरपोर्ट बेल्ट",
  disclaimer:
    "इस पेज के आंकड़े, कॉरिडोर के ₹20 लाख करोड़ और टाटा प्लांट के ₹1 लाख करोड़, मीटिंग में बोले गए अनुमान हैं। ये रिटर्न का वादा नहीं हैं। टाइटल, NA यूज़ और प्लान अप्रूवल पेपर पर पढ़कर ही तय करें। गर्म रोशनी वाला चित्र धोलेरा SIR कॉरिडोर का इलस्ट्रेटिव विजन है, किसी एक प्लॉट की फोटो नहीं। मास्टर प्लान DSIRDA के आंकड़ों से बना स्कीमैटिक है, आधिकारिक नक्शा नहीं।",
};

const gu: V2Copy = {
  planMark: "માસ્ટર પ્લાન",
  planTitle: "ધોલેરા સ્માર્ટ સિટી માસ્ટર પ્લાન",
  planLead:
    "DSIRDA ના આંકડા પરથી બનાવેલો સ્કીમેટિક લેન્ડ યુઝ પ્લાન, જેમાં TP 1, TP 2, એક્ટિવેશન એરિયા, એરપોર્ટ અને એક્સપ્રેસવે દેખાય છે. આ સત્તાવાર નકશો નથી. નજીકથી વાંચવા પ્લાન પર ટેપ કરો.",
  planPendingLead:
    "ધોલેરા SIR નો સત્તાવાર ડેવલપમેન્ટ પ્લાન DSIRDA અને DICDL બહાર પાડે છે. એ જ સત્તાવાર નકશો, તેના સ્ત્રોત સાથે, અમે અહીં મૂકી રહ્યા છીએ.",
  planPendingNote:
    "ત્યાં સુધી Final Development Plan, ગામોનો નકશો અને TP સ્કીમના નકશા સત્તાવાર ધોલેરા સાઇટ પર Development Plan માં જુઓ.",
  planOfficialCta: "સત્તાવાર ધોલેરા સાઇટ ખોલો",
  planCheckNote: "જમીન લેતા પહેલાં સત્તાવાર ડેવલપમેન્ટ પ્લાન, ગામોનો નકશો અને TP સ્કીમના નકશા જરૂર જુઓ.",
  planExpand: "મોટું કરીને જુઓ",
  planClose: "બંધ કરો",
  planZoomIn: "ઝૂમ ઇન",
  planZoomOut: "આખો પ્લાન",
  planLegend: "આ પ્લાનના આંકડા",
  planAlt:
    "DSIRDA ના આંકડા પર આધારિત ધોલેરા SIR નો સ્કીમેટિક લેન્ડ યુઝ પ્લાન: TP 1, TP 2, એક્ટિવેશન એરિયા, નવાગામ પાસે એરપોર્ટ અને અમદાવાદ-ધોલેરા એક્સપ્રેસવે",
  civicMark: "જમીન પર",
  civicTitle: "સિવિક કામ જે તમે જોઈ શકો",
  civicLead:
    "ધોલેરામાં ઊભી ઇમારતો અને યુટિલિટીની ટૂંકી ફિલ્મ. આગળ વધવા ચેપ્ટર પર ટૅપ કરો.",
  visionMark: "કોરિડોર",
  visionTitle: "ગરમ અજવાળામાં ધોલેરા",
  visionLead:
    "એક્સપ્રેસવે, સોલર પાર્ક, બાંધકામ અને એરપોર્ટ બેલ્ટ. પહેલા જે લાઇવ છે તે જુઓ, પછી પ્લોટની વાત કરો.",
  visionNote: "ઇલસ્ટ્રેટિવ વિઝન · ધોલેરા SIR કોરિડોર",
  visionAlt:
    "ધોલેરા SIR કોરિડોરનું સોનેરી અજવાળાનું એરિયલ ચિત્ર: એક્સપ્રેસવે, સોલર પાર્ક, બાંધકામ અને એરપોર્ટ બેલ્ટ",
  disclaimer:
    "આ પેજના આંકડા, કોરિડોરના ₹20 લાખ કરોડ અને ટાટા પ્લાન્ટના ₹1 લાખ કરોડ, મિટિંગમાં બોલાયેલા અંદાજ છે. આ વળતરનું વચન નથી. ટાઇટલ, NA ઉપયોગ અને પ્લાન મંજૂરી પેપર પર વાંચીને જ નક્કી કરો. ગરમ અજવાળાનું ચિત્ર ધોલેરા SIR કોરિડોરનું ઇલસ્ટ્રેટિવ વિઝન છે, એક પ્લોટનો ફોટો નથી. માસ્ટર પ્લાન DSIRDA ના આંકડા પરથી બનાવેલો સ્કીમેટિક છે, સત્તાવાર નકશો નથી.",
};

const mr: V2Copy = {
  planMark: "मास्टर प्लॅन",
  planTitle: "धोलेरा स्मार्ट सिटी मास्टर प्लॅन",
  planLead:
    "DSIRDA च्या आकड्यांवरून बनवलेला स्कीमॅटिक लँड यूज प्लॅन, ज्यात TP 1, TP 2, ॲक्टिव्हेशन एरिया, विमानतळ आणि एक्सप्रेसवे दिसतात. हा अधिकृत नकाशा नाही. जवळून वाचण्यासाठी प्लॅनवर टॅप करा.",
  planPendingLead:
    "धोलेरा SIR चा अधिकृत डेव्हलपमेंट प्लॅन DSIRDA आणि DICDL प्रसिद्ध करतात. तोच अधिकृत नकाशा, त्याच्या स्रोतासह, आम्ही इथे लावत आहोत.",
  planPendingNote:
    "तोपर्यंत Final Development Plan, गावांचा नकाशा आणि TP स्कीमचे नकाशे अधिकृत धोलेरा साइटवर Development Plan मध्ये पाहा.",
  planOfficialCta: "अधिकृत धोलेरा साइट उघडा",
  planCheckNote: "जमीन घेण्यापूर्वी अधिकृत डेव्हलपमेंट प्लॅन, गावांचा नकाशा आणि TP स्कीमचे नकाशे नक्की पाहा.",
  planExpand: "मोठे करून पाहा",
  planClose: "बंद करा",
  planZoomIn: "झूम इन",
  planZoomOut: "पूर्ण प्लॅन",
  planLegend: "या प्लॅनमधील आकडे",
  planAlt:
    "DSIRDA च्या आकड्यांवर आधारित धोलेरा SIR चा स्कीमॅटिक लँड यूज प्लॅन: TP 1, TP 2, ॲक्टिव्हेशन एरिया, नवागामजवळील विमानतळ आणि अहमदाबाद-धोलेरा एक्सप्रेसवे",
  civicMark: "जमिनीवर",
  civicTitle: "सिविक काम जे तुम्ही पाहू शकता",
  civicLead:
    "धोलेऱ्यात उभ्या इमारती आणि युटिलिटीची छोटी फिल्म. चॅप्टरवर टॅप करून पुढे जा.",
  visionMark: "कॉरिडॉर",
  visionTitle: "उबदार प्रकाशात धोलेरा",
  visionLead:
    "एक्सप्रेसवे, सोलर पार्क, बांधकाम आणि एअरपोर्ट बेल्ट. आधी जे लाइव्ह आहे ते पाहा, मग प्लॉटची बात करा.",
  visionNote: "इलस्ट्रेटिव्ह व्हिजन · धोलेरा SIR कॉरिडॉर",
  visionAlt:
    "धोलेरा SIR कॉरिडॉरचे सोनेरी प्रकाशातील एरियल चित्र: एक्सप्रेसवे, सोलर पार्क, बांधकाम आणि एअरपोर्ट बेल्ट",
  disclaimer:
    "या पानावरील आकडे, कॉरिडॉरचे ₹20 लाख कोटी आणि टाटा प्लांटचे ₹1 लाख कोटी, मीटिंगमध्ये सांगितलेले अंदाज आहेत. हे परताव्याचे वचन नाही. टायटल, NA वापर आणि प्लॅन मंजुरी कागदपत्रांवर वाचूनच ठरवा. उबदार प्रकाशातील चित्र धोलेरा SIR कॉरिडॉरचे इलस्ट्रेटिव्ह व्हिजन आहे, एका प्लॉटचा फोटो नाही. मास्टर प्लॅन DSIRDA च्या आकड्यांवरून बनवलेला स्कीमॅटिक आहे, अधिकृत नकाशा नाही.",
};

const copy: Record<Locale, V2Copy> = { en, hi, gu, mr };

export function getV2Copy(locale: Locale): V2Copy {
  return copy[locale];
}
