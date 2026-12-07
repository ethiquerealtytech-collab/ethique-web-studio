export type Locale = "en" | "hi";

/**
 * TODO(owner): confirm this WhatsApp number before launch.
 * The prototype reuses the number listed in studio/content/dholera-facts.md.
 */
export const WHATSAPP_NUMBER = "918595111222";

export function whatsappLink(locale: Locale) {
  const text =
    locale === "hi"
      ? "नमस्ते, मुझे धोलेरा की मुफ़्त साइट विज़िट चाहिए।"
      : "Hello, I would like a free site visit in Dholera.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const copy = {
  en: {
    lang: "en",
    brand: "Dholera Atlas",
    workingName: "Working name",
    switchTo: { label: "हिंदी", href: "/hi" },
    nav: { places: "Places", visit: "Book a visit", game: "Dholera Walk" },
    hero: {
      title: "Dholera: a planned city in Gujarat. See the land before you decide.",
      lead:
        "The plan covers about 920 square kilometres, about 109 km from Ahmedabad. Expressway, airport, port, and industry are in the plan. Some parts are built. Some are still on paper. We show you which is which.",
      primary: "Book a free site visit",
      secondary: "See the places",
      primaryNote: "Opens WhatsApp. No payment needed to book a visit.",
      diagramAlt:
        "Simple line of the corridor from Ahmedabad to Dholera, not to scale. Stops: expressway, Diamond Circle, airport, industry, cargo junction, port.",
      diagramCaption: "Not to scale",
    },
    layers: {
      title: "Every place carries one status.",
      lead: "So you know what is real today and what is still a plan.",
      items: [
        {
          tag: "Planned",
          tone: "planned",
          text: "In the master plan. Not built yet. Ask for a date from the official source.",
        },
        {
          tag: "Being built",
          tone: "building",
          text: "Work is visible on the ground. Walk the land and see how far it has come.",
        },
        {
          tag: "Check on visit",
          tone: "verify",
          text: "We have not confirmed this yet. Ask on the ground before you plan around it.",
        },
      ],
    },
    route: {
      title: "Places around the corridor",
      lead: "Tap a place to read a short note. The line is not to scale.",
      statusLabel: { planned: "Planned", building: "Being built", verify: "Check on visit" },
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
      lead:
        "Message us on WhatsApp. Tell us your purpose and your rough budget. We will plan the trip with you.",
      button: "Book a free site visit",
    },
    footer: {
      draft: "Prototype. Not a live site. Facts come from public Dholera SIR material. Check every fact before you buy.",
    },
  },
  hi: {
    lang: "hi",
    brand: "धोलेरा एटलस",
    workingName: "कामचलाऊ नाम",
    switchTo: { label: "English", href: "/" },
    nav: { places: "जगहें", visit: "विज़िट बुक करें", game: "धोलेरा वॉक" },
    hero: {
      title: "धोलेरा: गुजरात में एक योजनाबद्ध शहर। फ़ैसले से पहले ज़मीन देखें।",
      lead:
        "योजना में लगभग 920 वर्ग किलोमीटर का क्षेत्र है, जो अहमदाबाद से लगभग 109 किलोमीटर दूर है। एक्सप्रेसवे, एयरपोर्ट, बंदरगाह और उद्योग योजना में हैं। कुछ हिस्से बन चुके हैं, कुछ अभी कागज़ पर हैं। हम बताते हैं कि कौन सा क्या है।",
      primary: "मुफ़्त साइट विज़िट बुक करें",
      secondary: "जगहें देखें",
      primaryNote: "WhatsApp खुलेगा। विज़िट बुक करने के लिए कोई पेमेंट नहीं।",
      diagramAlt:
        "अहमदाबाद से धोलेरा तक कॉरिडोर की सादी रेखा, बिना पैमाने के। पड़ाव: एक्सप्रेसवे, डायमंड सर्कल, एयरपोर्ट, उद्योग, कार्गो जंक्शन, बंदरगाह।",
      diagramCaption: "बिना पैमाने के",
    },
    layers: {
      title: "हर जगह की एक स्थिति होती है।",
      lead: "ताकि आप जान सकें कि आज क्या असली है और क्या अभी सिर्फ़ योजना है।",
      items: [
        {
          tag: "योजना में",
          tone: "planned",
          text: "मास्टर प्लान में है। अभी बना नहीं है। सरकारी स्रोत से तारीख पूछें।",
        },
        {
          tag: "काम चल रहा है",
          tone: "building",
          text: "ज़मीन पर काम दिख रहा है। जाकर देखें कि काम कहाँ तक पहुँचा है।",
        },
        {
          tag: "जाकर जाँचें",
          tone: "verify",
          text: "हमने इसकी पुष्टि अभी नहीं की है। इस पर योजना बनाने से पहले वहाँ पूछें।",
        },
      ],
    },
    route: {
      title: "कॉरिडोर की जगहें",
      lead: "किसी जगह पर टैप करें और छोटा नोट पढ़ें। रेखा बिना पैमाने की है।",
      statusLabel: { planned: "योजना में", building: "काम चल रहा है", verify: "जाकर जाँचें" },
    },
    checklist: {
      title: "विज़िट से पहले",
      items: [
        "सर्वे और टाइटल के कागज़ माँगें। खुद पढ़ें, या किसी भरोसे वाले व्यक्ति के साथ पढ़ें।",
        "प्लॉट का टाउन प्लानिंग स्कीम नंबर पूछें। सरकारी मैप पर उसे जाँचें।",
        "ज़मीन खुद चलकर देखें। सड़क, पानी, बिजली और आसपास का माहौल देखें।",
        "पूछें कि क्या योजना में है और क्या बन चुका है। जवाब लिखित में लें।",
      ],
    },
    cta: {
      title: "मुफ़्त साइट विज़िट चाहिए?",
      lead:
        "WhatsApp पर लिखें। अपना मकसद और मोटा बजट बताएँ। हम आपके साथ यात्रा की योजना बनाएँगे।",
      button: "मुफ़्त साइट विज़िट बुक करें",
    },
    footer: {
      draft: "प्रोटोटाइप। यह लाइव साइट नहीं है। तथ्य सार्वजनिक धोलेरा SIR सामग्री से हैं। खरीदने से पहले हर तथ्य जाँचें।",
    },
  },
} as const;
