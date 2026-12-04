export type PlaceSlide = {
  title: string;
  titleHi: string;
  image: string;
  /** Quiet infra cue — not a hard sell */
  cue: string;
  cueHi: string;
};

/** Important places — used in hero slider and places grid */
export const placeSlides: PlaceSlide[] = [
  {
    title: "Diamond Circle",
    titleHi: "डायमंड सर्कल",
    image: "/place-civic.jpg",
    cue: "Civic spine taking form",
    cueHi: "सिविक स्पाइन आकार ले रही है",
  },
  {
    title: "Ahmedabad–Dholera Expressway",
    titleHi: "अहमदाबाद–धोलेरा एक्सप्रेसवे",
    image: "/place-expressway.jpg",
    cue: "Road access tightening the corridor",
    cueHi: "कॉरिडोर की सड़क पहुँच मजबूत हो रही है",
  },
  {
    title: "Dholera International Airport",
    titleHi: "धोलेरा इंटरनेशनल एयरपोर्ट",
    image: "/place-airport.jpg",
    cue: "Air connectivity on the map",
    cueHi: "हवाई कनेक्टिविटी नक्शे पर",
  },
  {
    title: "Multi-bed hospital, Dholera",
    titleHi: "मल्टी-बेड हॉस्पिटल, धोलेरा",
    image: "/place-civic.jpg",
    cue: "Healthcare capacity planned in",
    cueHi: "हेल्थकेयर क्षमता प्लान में",
  },
  {
    title: "Schools in Dholera",
    titleHi: "धोलेरा के स्कूल",
    image: "/place-civic.jpg",
    cue: "Education infra for a lived city",
    cueHi: "रहने योग्य शहर के लिए शिक्षा इन्फ्रा",
  },
  {
    title: "Industries inside DSIR",
    titleHi: "DSIR के अंदर इंडस्ट्रीज़",
    image: "/place-industry.jpg",
    cue: "Manufacturing floor already active",
    cueHi: "मैन्युफैक्चरिंग ज़मीन पर सक्रिय",
  },
  {
    title: "Dholera Master Plan",
    titleHi: "धोलेरा मास्टर प्लान",
    image: "/place-plan.jpg",
    cue: "The long framework for growth",
    cueHi: "विकास का लंबा ढाँचा",
  },
  {
    title: "River Front",
    titleHi: "रिवर फ्रंट",
    image: "/place-river.jpg",
    cue: "Landscape and civic edge",
    cueHi: "लैंडस्केप और सिविक एज",
  },
  {
    title: "National Maritime Heritage Complex, Lothal",
    titleHi: "नेशनल मैरीटाइम हेरिटेज कॉम्प्लेक्स, लोथल",
    image: "/place-river.jpg",
    cue: "Heritage anchor near the belt",
    cueHi: "बेल्ट के पास हेरिटेज एंकर",
  },
  {
    title: "Bhavnagar Port",
    titleHi: "भावनगर पोर्ट",
    image: "/place-port.jpg",
    cue: "Sea access for the Gujarat belt",
    cueHi: "गुजरात बेल्ट के लिए समुद्री पहुँच",
  },
];

export const placeGridSpans = [
  "md:col-span-2",
  "md:col-span-2",
  "",
  "",
  "",
  "md:col-span-2",
  "",
  "",
  "md:col-span-2",
  "md:col-span-2",
] as const;
