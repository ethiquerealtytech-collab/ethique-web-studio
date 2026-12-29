import type { Locale } from "@/lib/locale";

export type PlaceSlide = {
  slug: string;
  title: string;
  titleHi: string;
  titleGu: string;
  titleMr: string;
  image: string | null;
  /** live: already on the ground in the cue. plan: the cue still puts it on the map or the layout. */
  state: "live" | "plan";
  /** Quiet infra cue: not a hard sell */
  cue: string;
  cueHi: string;
  cueGu: string;
  cueMr: string;
  alt: string;
  altHi: string;
  altGu: string;
  altMr: string;
};

/** Corridor places with a dedicated photo each. No reused stock for multiple labels. */
export const placeSlides: PlaceSlide[] = [
  {
    slug: "diamond-circle",
    title: "Diamond Circle",
    titleHi: "डायमंड सर्कल",
    titleGu: "ડાયમંડ સર્કલ",
    titleMr: "डायमंड सर्कल",
    image: "/place-diamond-circle.jpg",
    state: "live",
    cue: "Connects the major junctions",
    cueHi: "बड़े जंक्शन जोड़ता है",
    cueGu: "મોટા જંક્શન જોડે છે",
    cueMr: "मोठे जंक्शन जोडतो",
    alt: "Diamond Circle at Pipli junction on the Ahmedabad-Dholera expressway",
    altHi: "अहमदाबाद-धोलेरा एक्सप्रेसवे पर पिप्ली जंक्शन, डायमंड सर्कल",
    altGu: "અમદાવાદ-ધોલેરા એક્સપ્રેસવે પર પિપ્લી જંક્શન, ડાયમંડ સર્કલ",
    altMr: "अहमदाबाद-धोलेरा एक्सप्रेसवेवरील पिप्ली जंक्शन, डायमंड सर्कल",
  },
  {
    slug: "ahmedabad-dholera-expressway",
    title: "Ahmedabad-Dholera Expressway",
    titleHi: "अहमदाबाद-धोलेरा एक्सप्रेसवे",
    titleGu: "અમદાવાદ-ધોલેરા એક્સપ્રેસવે",
    titleMr: "अहमदाबाद-धोलेरा एक्सप्रेसवे",
    image: "/place-expressway.jpg",
    state: "live",
    cue: "Road access tightening the corridor",
    cueHi: "कॉरिडोर की सड़क पहुँच मजबूत हो रही है",
    cueGu: "કોરિડોરની રોડ પહોંચ મજબૂત થઈ રહી છે",
    cueMr: "कॉरिडॉरची रस्ता पोहोच मजबूत होत आहे",
    alt: "Ahmedabad to Dholera expressway corridor in Gujarat",
    altHi: "गुजरात में अहमदाबाद-धोलेरा एक्सप्रेसवे कॉरिडोर",
    altGu: "ગુજરાતમાં અમદાવાદ-ધોલેરા એક્સપ્રેસવે કોરિડોર",
    altMr: "गुजरातमधील अहमदाबाद-धोलेरा एक्सप्रेसवे कॉरिडॉर",
  },
  {
    slug: "dholera-international-airport",
    title: "Dholera International Airport",
    titleHi: "धोलेरा इंटरनेशनल एयरपोर्ट",
    titleGu: "ધોલેરા ઇન્ટરનેશનલ એરપોર્ટ",
    titleMr: "धोलेरा इंटरनॅशनल एअरपोर्ट",
    image: "/place-airport.jpg",
    state: "plan",
    cue: "Air connectivity on the map",
    cueHi: "हवाई कनेक्टिविटी नक्शे पर",
    cueGu: "હવાઈ કનેક્ટિવિટી નકશા પર",
    cueMr: "हवाई कनेक्टिव्हिटी नकाशावर",
    alt: "Dholera International Airport development site",
    altHi: "धोलेरा इंटरनेशनल एयरपोर्ट डेवलपमेंट साइट",
    altGu: "ધોલેરા ઇન્ટરનેશનલ એરપોર્ટ ડેવલપમેન્ટ સાઇટ",
    altMr: "धोलेरा इंटरनॅशनल एअरपोर्ट डेव्हलपमेंट साइट",
  },
  {
    slug: "industries-inside-dsir",
    title: "Industries inside DSIR",
    titleHi: "DSIR के अंदर इंडस्ट्रीज़",
    titleGu: "DSIR અંદર ઇન્ડસ્ટ્રીઝ",
    titleMr: "DSIR आतील इंडस्ट्रीज",
    image: "/place-industry.jpg",
    state: "live",
    cue: "Manufacturing floor already active",
    cueHi: "मैन्युफैक्चरिंग ज़मीन पर सक्रिय",
    cueGu: "મેન્યુફેક્ચરિંગ જમીન પર સક્રિય",
    cueMr: "मॅन्युफॅक्चरिंग जमिनीवर सक्रिय",
    alt: "Active industry and manufacturing inside Dholera SIR",
    altHi: "धोलेरा SIR के अंदर सक्रिय इंडस्ट्री और मैन्युफैक्चरिंग",
    altGu: "ધોલેરા SIR અંદર સક્રિય ઇન્ડસ્ટ્રી અને મેન્યુફેક્ચરિંગ",
    altMr: "धोलेरा SIR आतील सक्रिय इंडस्ट्री आणि मॅन्युफॅक्चरिंग",
  },
  {
    slug: "dholera-master-plan",
    title: "Dholera Master Plan",
    titleHi: "धोलेरा मास्टर प्लान",
    titleGu: "ધોલેરા માસ્ટર પ્લાન",
    titleMr: "धोलेरा मास्टर प्लॅन",
    image: "/v2/dholera-vision-aerial.webp",
    state: "plan",
    cue: "How the city is being laid out",
    cueHi: "शहर कैसे बिछाया जा रहा है",
    cueGu: "શહેર કેવી રીતે ગોઠવાઈ રહ્યું છે",
    cueMr: "शहर कसे मांडले जात आहे",
    alt: "Illustrative aerial of the Dholera SIR corridor, not the official plan",
    altHi: "धोलेरा SIR कॉरिडोर का इलस्ट्रेटिव एरियल, आधिकारिक प्लान नहीं",
    altGu: "ધોલેરા SIR કોરિડોરનું ઇલસ્ટ્રેટિવ એરિયલ, સત્તાવાર પ્લાન નહીં",
    altMr: "धोलेरा SIR कॉरिडॉरचे इलस्ट्रेटिव्ह एरियल, अधिकृत प्लॅन नाही",
  },
  {
    slug: "river-front",
    title: "River Front",
    titleHi: "रिवर फ्रंट",
    titleGu: "રિવર ફ્રન્ટ",
    titleMr: "रिव्हर फ्रंट",
    image: "/place-river.jpg",
    state: "plan",
    cue: "Landscape and civic edge",
    cueHi: "लैंडस्केप और सिविक एज",
    cueGu: "લેન્ડસ્કેપ અને સિવિક એજ",
    cueMr: "लँडस्केप आणि सिविक एज",
    alt: "River front landscape near the Dholera corridor",
    altHi: "धोलेरा कॉरिडोर के पास रिवर फ्रंट लैंडस्केप",
    altGu: "ધોલેરા કોરિડોર પાસે રિવર ફ્રન્ટ લેન્ડસ્કેપ",
    altMr: "धोलेरा कॉरिडॉरजवळ रिव्हर फ्रंट लँडस्केप",
  },
  {
    slug: "bhavnagar-port",
    title: "Bhavnagar Port",
    titleHi: "भावनगर पोर्ट",
    titleGu: "ભાવનગર પોર્ટ",
    titleMr: "भावनगर पोर्ट",
    image: "/place-port.jpg",
    state: "live",
    cue: "Sea access for the Gujarat belt",
    cueHi: "गुजरात बेल्ट के लिए समुद्री पहुँच",
    cueGu: "ગુજરાત બેલ્ટ માટે દરિયાઈ પહોંચ",
    cueMr: "गुजरात बेल्टसाठी समुद्री पोहोच",
    alt: "Bhavnagar Port sea access supporting the Gujarat logistics belt",
    altHi: "गुजरात लॉजिस्टिक्स बेल्ट के लिए भावनगर पोर्ट समुद्री पहुँच",
    altGu: "ગુજરાત લોજિસ્ટિક્સ બેલ્ટ માટે ભાવનગર પોર્ટ દરિયાઈ પહોંચ",
    altMr: "गुजरात लॉजिस्टिक्स बेल्टसाठी भावनगर पोर्ट समुद्री पोहोच",
  },
  {
    slug: "national-maritime-heritage-complex-lothal",
    title: "Lothal",
    titleHi: "लोथल",
    titleGu: "લોથલ",
    titleMr: "लोथल",
    image: "/place-lothal.jpg",
    state: "live",
    cue: "Heritage beside the industrial belt",
    cueHi: "इंडस्ट्रियल बेल्ट के बगल में विरासत",
    cueGu: "ઇન્ડસ્ટ્રિયલ બેલ્ટની બાજુમાં વારસો",
    cueMr: "इंडस्ट्रियल बेल्टच्या शेजारी वारसा",
    alt: "Lothal, the maritime heritage site near Dholera",
    altHi: "लोथल, धोलेरा के पास समुद्री विरासत",
    altGu: "લોથલ, ધોલેરા પાસે દરિયાઈ વારસો",
    altMr: "लोथल, धोलेराजवळ सागरी वारसा",
  },
];

export function placeCopy(place: PlaceSlide, locale: Locale) {
  switch (locale) {
    case "hi":
      return { title: place.titleHi, cue: place.cueHi, alt: place.altHi, state: place.state };
    case "gu":
      return { title: place.titleGu, cue: place.cueGu, alt: place.altGu, state: place.state };
    case "mr":
      return { title: place.titleMr, cue: place.cueMr, alt: place.altMr, state: place.state };
    default:
      return { title: place.title, cue: place.cue, alt: place.alt, state: place.state };
  }
}

export const placeGridSpans = [
  "md:col-span-2",
  "md:col-span-2",
  "",
  "md:col-span-2",
  "",
  "",
  "md:col-span-2",
  "",
] as const;
