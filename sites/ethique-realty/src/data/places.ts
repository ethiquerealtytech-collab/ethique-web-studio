export type PlaceSlide = {
  slug: string;
  title: string;
  titleHi: string;
  image: string;
  /** Quiet infra cue: not a hard sell */
  cue: string;
  cueHi: string;
};

/** Corridor places with a dedicated photo each. No reused stock for multiple labels. */
export const placeSlides: PlaceSlide[] = [
  {
    slug: "diamond-circle",
    title: "Diamond Circle",
    titleHi: "डायमंड सर्कल",
    image: "/place-diamond-circle.jpg",
    cue: "Pipli junction on the expressway",
    cueHi: "एक्सप्रेसवे पर पिप्ली जंक्शन",
  },
  {
    slug: "ahmedabad-dholera-expressway",
    title: "Ahmedabad-Dholera Expressway",
    titleHi: "अहमदाबाद-धोलेरा एक्सप्रेसवे",
    image: "/place-expressway.jpg",
    cue: "Road access tightening the corridor",
    cueHi: "कॉरिडोर की सड़क पहुँच मजबूत हो रही है",
  },
  {
    slug: "dholera-international-airport",
    title: "Dholera International Airport",
    titleHi: "धोलेरा इंटरनेशनल एयरपोर्ट",
    image: "/place-airport.jpg",
    cue: "Air connectivity on the map",
    cueHi: "हवाई कनेक्टिविटी नक्शे पर",
  },
  {
    slug: "industries-inside-dsir",
    title: "Industries inside DSIR",
    titleHi: "DSIR के अंदर इंडस्ट्रीज़",
    image: "/place-industry.jpg",
    cue: "Manufacturing floor already active",
    cueHi: "मैन्युफैक्चरिंग ज़मीन पर सक्रिय",
  },
  {
    slug: "dholera-master-plan",
    title: "Dholera Master Plan",
    titleHi: "धोलेरा मास्टर प्लान",
    image: "/place-plan.jpg",
    cue: "The long framework for growth",
    cueHi: "विकास का लंबा ढाँचा",
  },
  {
    slug: "river-front",
    title: "River Front",
    titleHi: "रिवर फ्रंट",
    image: "/place-river.jpg",
    cue: "Landscape and civic edge",
    cueHi: "लैंडस्केप और सिविक एज",
  },
  {
    slug: "bhavnagar-port",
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
  "md:col-span-2",
  "",
  "",
  "md:col-span-2",
] as const;
