import type { PlaceStatus, PlotStatus } from "./corridor";

export type Locale = "en" | "hi";

/**
 * TODO(owner): confirm this WhatsApp number before launch.
 * The prototype reuses the number listed in studio/content/dholera-facts.md
 * (+91 85951 11222). Do not replace it with a guessed number.
 * Every WhatsApp link on Atlas reads this one value.
 */
export const WHATSAPP_NUMBER = "918595111222";

export function whatsappLink(locale: Locale) {
  const text =
    locale === "hi"
      ? "नमस्ते, मुझे धोलेरा की मुफ़्त साइट विज़िट चाहिए।"
      : "Hello, I would like a free site visit in Dholera.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function plotWhatsappLink(locale: Locale, plotId: string, sample: boolean) {
  const text = sample
    ? locale === "hi"
      ? `नमस्ते, मुझे नमूना प्लॉट ${plotId} के बारे में पूछना है।`
      : `Hello, I want to ask about sample plot ${plotId}.`
    : locale === "hi"
      ? `नमस्ते, मुझे प्लॉट ${plotId} के बारे में पूछना है।`
      : `Hello, I want to ask about plot ${plotId}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

const MONTHS = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
} as const;

export function formatAsOf(iso: string, locale: Locale) {
  const [year, month, day] = iso.split("-");
  const name = MONTHS[locale][Number(month) - 1] ?? month;
  return `${Number(day)} ${name} ${year}`;
}

export function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const copy = {
  en: {
    lang: "en",
    brand: "Dholera Atlas",
    workingName: "Working name",
    switchTo: { label: "हिंदी", href: "/hi" },
    nav: { places: "Places", visit: "Book a visit", map: "Map" },
    hero: {
      title: "Dholera: a planned city in Gujarat. See the land before you decide.",
      lead:
        "The plan covers about 920 square kilometres, about 109 km from Ahmedabad. The expressway is open. The airport is not. The map gives each place a status, a source, and a date.",
      primary: "Book a free site visit",
      secondary: "Open the map",
      primaryNote: "Opens WhatsApp. No payment needed to book a visit.",
      diagramAlt:
        "Simple line from Ahmedabad to Dholera, not to scale. Stops use the same statuses as the map.",
      diagramCaption: "Not to scale. Statuses match the map.",
      ends: { ahmedabad: "Ahmedabad", dholera: "Dholera" },
    },
    layers: {
      title: "Every place carries one status.",
      lead: "So you know what is in use today and what is still a plan. Each place has a source and a date.",
      items: [
        {
          tag: "Open",
          tone: "open",
          text: "In use, from a public source. The expressway is in this group. The airport is not.",
        },
        {
          tag: "Under construction",
          tone: "building",
          text: "Work is reported and not finished. The Tata fab is in this group. It is not making chips yet.",
        },
        {
          tag: "Target, not open",
          tone: "target",
          text: "There is a dated aim. Regular use is not confirmed. Do not plan a flight to Dholera airport yet.",
        },
        {
          tag: "Planned",
          tone: "planned",
          text: "Approved or on the plan. Not a running service. The rail line is in this group.",
        },
      ],
    },
    route: {
      title: "Places around the corridor",
      lead: "Tap a place for a short note, the source, and the date. The line on this page is not a map.",
      statusLabel: {
        open: "Open",
        building: "Under construction",
        target: "Target, not open",
        planned: "Planned",
        reported: "Reported",
      } satisfies Record<PlaceStatus, string>,
      source: "Source",
      asOf: "As of",
      approximate: "The place on the map is approximate.",
    },
    checklist: {
      title: "Before you visit",
      items: [
        "Ask for the survey and title papers. Read them, or have someone you trust read them with you.",
        "Ask for the town planning scheme number of the plot. Check it on the official map.",
        "Walk the land yourself. Look at roads, water, power, and what is around it.",
        "Ask what is planned and what is built. Get the answer in writing.",
      ],
    },
    cta: {
      title: "Want a free site visit?",
      lead: "Message us on WhatsApp. Tell us your purpose and your rough budget. We will plan the trip with you.",
      button: "Book a free site visit",
    },
    footer: {
      draft:
        "Prototype. Not a live site. Place statuses live in one shared file, with a source and a date. Sample plots are not real. Check every fact before you buy.",
    },
    map: {
      title: "Dholera map",
      lead: "Real places, each with a status, a source, and a date. The sample plots sit west of the Activation Area. They are not for sale.",
      back: "Back to the main site",
      canvasLabel: "Map of Dholera SIR, the expressway, the airport site, and sample plots.",
      legendPlaces: "Places",
      legendPlots: "Sample plots",
      expressway: "Expressway",
      rail: "Rail guide (not a survey)",
      showCorridor: "Show the corridor",
      showSample: "Show sample plots",
      panelEmpty: "Tap a place or a sample plot.",
      listPlaces: "Places",
      listPlots: "Sample plots",
      visit: "Book a free site visit",
      sampleBanner: "Sample layout. These plots are not real and not for sale.",
      layout: "Layout",
      size: "Size",
      sizeUnit: "sq yd",
      price: "Price",
      priceLabel: "Sample figure, not an offer.",
      noPrice: "No price on this plot.",
      askPlot: "Ask about this plot on WhatsApp",
      plotStatus: {
        available: "Available",
        booked: "Booked",
        sold: "Sold",
      } satisfies Record<PlotStatus, string>,
      loading: "Loading the map.",
      tileProblem: "The map tiles did not load. The lists still work.",
      shapesProblem: "The place shapes did not load. The notes below still work.",
      guideNote: "The dashed line is a rail guide, not a surveyed track. Sites marked not built are not finished projects.",
      tilesCredit: "Map tiles: OpenFreeMap. Map data: OpenStreetMap contributors.",
    },
  },
  hi: {
    lang: "hi",
    brand: "धोलेरा एटलस",
    workingName: "कामचलाऊ नाम",
    switchTo: { label: "English", href: "/" },
    nav: { places: "जगहें", visit: "विज़िट बुक करें", map: "नक्शा" },
    hero: {
      title: "धोलेरा: गुजरात में एक योजनाबद्ध शहर। फ़ैसले से पहले ज़मीन देखें।",
      lead:
        "योजना में लगभग 920 वर्ग किलोमीटर का क्षेत्र है, अहमदाबाद से लगभग 109 किलोमीटर दूर। एक्सप्रेसवे खुला है। एयरपोर्ट खुला नहीं है। नक्शे पर हर जगह की स्थिति, स्रोत और तारीख है।",
      primary: "मुफ़्त साइट विज़िट बुक करें",
      secondary: "नक्शा खोलें",
      primaryNote: "WhatsApp खुलेगा। विज़िट बुक करने के लिए कोई पेमेंट नहीं।",
      diagramAlt: "अहमदाबाद से धोलेरा तक सादी रेखा, बिना पैमाने के। स्थिति वही है जो नक्शे पर है।",
      diagramCaption: "बिना पैमाने के। स्थिति नक्शे से मेल खाती है।",
      ends: { ahmedabad: "अहमदाबाद", dholera: "धोलेरा" },
    },
    layers: {
      title: "हर जगह की एक स्थिति होती है।",
      lead: "ताकि आप जान सकें कि आज क्या इस्तेमाल हो रहा है और क्या अभी योजना है। हर जगह के साथ स्रोत और तारीख है।",
      items: [
        {
          tag: "खुला है",
          tone: "open",
          text: "सार्वजनिक स्रोत के मुताबिक इस्तेमाल हो रहा है। एक्सप्रेसवे इस समूह में है। एयरपोर्ट नहीं।",
        },
        {
          tag: "निर्माण चल रहा है",
          tone: "building",
          text: "काम की खबर है, काम पूरा नहीं हुआ। टाटा फैब इस समूह में है। चिप्स अभी नहीं बन रहे।",
        },
        {
          tag: "लक्ष्य है, खुला नहीं",
          tone: "target",
          text: "एक तारीख का लक्ष्य है। नियमित इस्तेमाल की पुष्टि नहीं। धोलेरा एयरपोर्ट की उड़ान अभी न जोड़ें।",
        },
        {
          tag: "योजना में",
          tone: "planned",
          text: "मंजूर है या योजना में है। सेवा नहीं चल रही। रेल लाइन इस समूह में है।",
        },
      ],
    },
    route: {
      title: "कॉरिडोर की जगहें",
      lead: "किसी जगह पर टैप करें। छोटा नोट, स्रोत और तारीख पढ़ें। इस पेज की रेखा नक्शा नहीं है।",
      statusLabel: {
        open: "खुला है",
        building: "निर्माण चल रहा है",
        target: "लक्ष्य है, खुला नहीं",
        planned: "योजना में",
        reported: "रिपोर्ट में",
      } satisfies Record<PlaceStatus, string>,
      source: "स्रोत",
      asOf: "तारीख",
      approximate: "नक्शे पर जगह अनुमानित है।",
    },
    checklist: {
      title: "विज़िट से पहले",
      items: [
        "सर्वे और टाइटल के कागज़ माँगें। खुद पढ़ें, या किसी भरोसे वाले व्यक्ति के साथ पढ़ें।",
        "प्लॉट का टाउन प्लानिंग स्कीम नंबर पूछें। सरकारी नक्शे पर उसे जाँचें।",
        "ज़मीन खुद चलकर देखें। सड़क, पानी, बिजली और आसपास का माहौल देखें।",
        "पूछें कि क्या योजना में है और क्या बन चुका है। जवाब लिखित में लें।",
      ],
    },
    cta: {
      title: "मुफ़्त साइट विज़िट चाहिए?",
      lead: "WhatsApp पर लिखें। अपना मकसद और मोटा बजट बताएँ। हम आपके साथ यात्रा की योजना बनाएँगे।",
      button: "मुफ़्त साइट विज़िट बुक करें",
    },
    footer: {
      draft:
        "प्रोटोटाइप। यह लाइव साइट नहीं है। जगहों की स्थिति एक साझा फ़ाइल में है, स्रोत और तारीख के साथ। नमूना प्लॉट असली नहीं हैं। खरीदने से पहले हर तथ्य जाँचें।",
    },
    map: {
      title: "धोलेरा नक्शा",
      lead: "असली जगहें, हर एक की स्थिति, स्रोत और तारीख। नमूना प्लॉट एक्टिवेशन एरिया के पश्चिम में हैं। वे बिक्री के लिए नहीं हैं।",
      back: "मुख्य साइट पर वापस",
      canvasLabel: "धोलेरा SIR, एक्सप्रेसवे, एयरपोर्ट की जगह और नमूना प्लॉट का नक्शा।",
      legendPlaces: "जगहें",
      legendPlots: "नमूना प्लॉट",
      expressway: "एक्सप्रेसवे",
      rail: "रेल गाइड (सर्वे नहीं)",
      showCorridor: "कॉरिडोर दिखाएँ",
      showSample: "नमूना प्लॉट दिखाएँ",
      panelEmpty: "कोई जगह या नमूना प्लॉट टैप करें।",
      listPlaces: "जगहें",
      listPlots: "नमूना प्लॉट",
      visit: "मुफ़्त साइट विज़िट बुक करें",
      sampleBanner: "नमूना लेआउट। ये प्लॉट असली नहीं हैं और बिक्री के लिए नहीं हैं।",
      layout: "लेआउट",
      size: "आकार",
      sizeUnit: "वर्ग गज",
      price: "कीमत",
      priceLabel: "नमूना आँकड़ा है, ऑफर नहीं।",
      noPrice: "इस प्लॉट पर कीमत नहीं है।",
      askPlot: "इस प्लॉट के बारे में WhatsApp पर पूछें",
      plotStatus: {
        available: "खाली",
        booked: "बुक",
        sold: "बिक चुका",
      } satisfies Record<PlotStatus, string>,
      loading: "नक्शा लोड हो रहा है।",
      tileProblem: "नक्शे की टाइलें नहीं खुलीं। सूचियाँ फिर भी चलेंगी।",
      shapesProblem: "जगहों की आकृतियाँ नहीं खुलीं। नीचे के नोट फिर भी चलेंगे।",
      guideNote: "धराशायी रेखा रेल की गाइड है, सर्वे की पटरी नहीं। जहाँ 'बना नहीं' लिखा है, वह प्रोजेक्ट पूरा नहीं है।",
      tilesCredit: "टाइलें: OpenFreeMap। नक्शा डेटा: OpenStreetMap योगदानकर्ता।",
    },
  },
} as const;
