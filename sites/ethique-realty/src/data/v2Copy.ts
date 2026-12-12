import type { Locale } from "@/lib/locale";

export type V2Copy = {
  planMark: string;
  planTitle: string;
  planLead: string;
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
    "Colour zones for the airport, expressway, solar park, freight, and the first activation areas. Tap the plan to read each zone up close.",
  planExpand: "Tap to expand",
  planClose: "Close",
  planZoomIn: "Zoom in",
  planZoomOut: "Fit plan",
  planLegend: "Zones on this plan",
  planAlt:
    "Colour-coded Dholera Smart City master plan with airport, expressway, solar park, metro, freight, activation areas, industry, logistics, CBD, and residential zones",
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
    "Figures on this page, including ₹20 lakh crore for the corridor and ₹1 lakh crore for the Tata plant, are projected numbers quoted in meetings. They are not a promise of return. Title, NA use, and plan approval have to be read on the papers before you commit. The master plan is a colour layout for orientation. The warm-light picture is an illustrative vision of the Dholera SIR corridor, not a photograph of one plot.",
};

const hi: V2Copy = {
  planMark: "मास्टर प्लान",
  planTitle: "धोलेरा स्मार्ट सिटी मास्टर प्लान",
  planLead:
    "एयरपोर्ट, एक्सप्रेसवे, सोलर पार्क, फ्रेट और पहले एक्टिवेशन एरिया के रंगीन ज़ोन। हर ज़ोन पास से देखने के लिए प्लान पर टैप करें।",
  planExpand: "बड़ा करके देखें",
  planClose: "बंद करें",
  planZoomIn: "ज़ूम इन",
  planZoomOut: "पूरा प्लान",
  planLegend: "इस प्लान के ज़ोन",
  planAlt:
    "धोलेरा स्मार्ट सिटी का रंगीन मास्टर प्लान: एयरपोर्ट, एक्सप्रेसवे, सोलर पार्क, मेट्रो, फ्रेट, एक्टिवेशन एरिया, इंडस्ट्री, लॉजिस्टिक्स, CBD और रेसिडेंशियल ज़ोन",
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
    "इस पेज के आंकड़े, कॉरिडोर के ₹20 लाख करोड़ और टाटा प्लांट के ₹1 लाख करोड़, मीटिंग में बोले गए अनुमान हैं। ये रिटर्न का वादा नहीं हैं। टाइटल, NA यूज़ और प्लान अप्रूवल पेपर पर पढ़कर ही तय करें। मास्टर प्लान दिशा के लिए रंगीन लेआउट है। गर्म रोशनी वाला चित्र धोलेरा SIR कॉरिडोर का इलस्ट्रेटिव विजन है, किसी एक प्लॉट की फोटो नहीं।",
};

const gu: V2Copy = {
  planMark: "માસ્ટર પ્લાન",
  planTitle: "ધોલેરા સ્માર્ટ સિટી માસ્ટર પ્લાન",
  planLead:
    "એરપોર્ટ, એક્સપ્રેસવે, સોલર પાર્ક, ફ્રેટ અને પહેલા એક્ટિવેશન એરિયાના રંગીન ઝોન. દરેક ઝોન પાસેથી જોવા પ્લાન પર ટૅપ કરો.",
  planExpand: "મોટું કરીને જુઓ",
  planClose: "બંધ કરો",
  planZoomIn: "ઝૂમ ઇન",
  planZoomOut: "આખો પ્લાન",
  planLegend: "આ પ્લાનના ઝોન",
  planAlt:
    "ધોલેરા સ્માર્ટ સિટીનો રંગીન માસ્ટર પ્લાન: એરપોર્ટ, એક્સપ્રેસવે, સોલર પાર્ક, મેટ્રો, ફ્રેટ, એક્ટિવેશન એરિયા, ઇન્ડસ્ટ્રી, લોજિસ્ટિક્સ, CBD અને રેસિડેન્શિયલ ઝોન",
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
    "આ પેજના આંકડા, કોરિડોરના ₹20 લાખ કરોડ અને ટાટા પ્લાન્ટના ₹1 લાખ કરોડ, મિટિંગમાં બોલાયેલા અંદાજ છે. આ વળતરનું વચન નથી. ટાઇટલ, NA ઉપયોગ અને પ્લાન મંજૂરી પેપર પર વાંચીને જ નક્કી કરો. માસ્ટર પ્લાન દિશા માટે રંગીન લેઆઉટ છે. ગરમ અજવાળાનું ચિત્ર ધોલેરા SIR કોરિડોરનું ઇલસ્ટ્રેટિવ વિઝન છે, એક પ્લોટનો ફોટો નથી.",
};

const mr: V2Copy = {
  planMark: "मास्टर प्लॅन",
  planTitle: "धोलेरा स्मार्ट सिटी मास्टर प्लॅन",
  planLead:
    "एअरपोर्ट, एक्सप्रेसवे, सोलर पार्क, फ्रेट आणि पहिल्या अॅक्टिवेशन एरियाचे रंगीत झोन. प्रत्येक झोन जवळून पाहण्यासाठी प्लॅनवर टॅप करा.",
  planExpand: "मोठे करून पाहा",
  planClose: "बंद करा",
  planZoomIn: "झूम इन",
  planZoomOut: "पूर्ण प्लॅन",
  planLegend: "या प्लॅनचे झोन",
  planAlt:
    "धोलेरा स्मार्ट सिटीचा रंगीत मास्टर प्लॅन: एअरपोर्ट, एक्सप्रेसवे, सोलर पार्क, मेट्रो, फ्रेट, अॅक्टिवेशन एरिया, इंडस्ट्री, लॉजिस्टिक्स, CBD आणि रेसिडेन्शियल झोन",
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
    "या पानावरील आकडे, कॉरिडॉरचे ₹20 लाख कोटी आणि टाटा प्लांटचे ₹1 लाख कोटी, मीटिंगमध्ये सांगितलेले अंदाज आहेत. हे परताव्याचे वचन नाही. टायटल, NA वापर आणि प्लॅन मंजुरी कागदपत्रांवर वाचूनच ठरवा. मास्टर प्लॅन दिशेसाठी रंगीत लेआउट आहे. उबदार प्रकाशातील चित्र धोलेरा SIR कॉरिडॉरचे इलस्ट्रेटिव्ह व्हिजन आहे, एका प्लॉटचा फोटो नाही.",
};

const copy: Record<Locale, V2Copy> = { en, hi, gu, mr };

export function getV2Copy(locale: Locale): V2Copy {
  return copy[locale];
}
