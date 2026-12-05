import type { Locale } from "@/lib/locale";

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqByLocale: Record<Locale, FaqItem[]> = {
  en: [
    {
      question: "What does Ethique Realty do in Dholera?",
      answer:
        "We advise buyers and investors on land around Dholera SIR. That means explaining the corridor, checking documentation carefully, arranging guided site visits, and supporting you through verification and registration when you are ready.",
    },
    {
      question: "Do you force a sale or push inventory?",
      answer:
        "No. We do not run brochure pressure. We shortlist only after budget, timeline, and paperwork comfort are clear. If a parcel is not a fit, we say so.",
    },
    {
      question: "Can you arrange a site visit?",
      answer:
        "Yes. Share what you are looking for on WhatsApp or the enquire form. We plan a visit so you can walk the land and see nearby infrastructure that is already live versus still on the roadmap.",
    },
    {
      question: "Is Dholera SIR a finished city today?",
      answer:
        "No. Dholera is a greenfield smart-city corridor still building its spine: expressway, airport works, civic anchors, industry, and logistics. We separate what is active on ground from what is planned.",
    },
    {
      question: "Do you support NRI buyers?",
      answer:
        "Yes. Many conversations start on WhatsApp across time zones. We keep one clear contact from first note through paperwork and registration support.",
    },
    {
      question: "How do you handle paperwork and title checks?",
      answer:
        "Papers come before commitment. We review title and project documents with you, flag gaps early, and only then talk payment structure and registration steps.",
    },
  ],
  hi: [
    {
      question: "Ethique Realty धोलेरा में क्या करता है?",
      answer:
        "हम धोलेरा SIR के आसपास ज़मीन पर खरीदारों और इन्वेस्टर्स को सलाह देते हैं। कॉरिडोर समझाना, कागज़ात ध्यान से जाँचना, गाइडेड साइट विज़िट, और तैयार होने पर वेरिफिकेशन व रजिस्ट्रेशन सपोर्ट।",
    },
    {
      question: "क्या आप बिक्री का दबाव डालते हैं?",
      answer:
        "नहीं। ब्रॉशर दबाव नहीं चलाते। बजट, टाइमलाइन और कागज़ात की सहमति साफ़ होने के बाद ही शॉर्टलिस्ट करते हैं। पार्सल सही न हो तो साफ़ कहते हैं।",
    },
    {
      question: "साइट विज़िट हो सकती है?",
      answer:
        "हाँ। WhatsApp या फॉर्म पर बताएँ आप क्या ढूँढ रहे हैं। विज़िट प्लान करते हैं ताकि ज़मीन घूमें और पास का इन्फ्रा देखें: क्या लाइव है, क्या अभी प्लान पर है।",
    },
    {
      question: "क्या धोलेरा SIR आज पूरा शहर है?",
      answer:
        "नहीं। यह ग्रीनफील्ड स्मार्ट-सिटी कॉरिडोर है। एक्सप्रेसवे, एयरपोर्ट वर्क्स, सिविक एंकर्स, इंडस्ट्री और लॉजिस्टिक्स बन रहे हैं। हम ज़मीन पर सक्रिय और प्लान वाली बात अलग बताते हैं।",
    },
    {
      question: "NRI खरीदारों के लिए सपोर्ट है?",
      answer:
        "हाँ। बहुत सी बातें WhatsApp पर अलग टाइम ज़ोन से शुरू होती हैं। पहली नोट से कागज़ात और रजिस्ट्रेशन तक एक क्लियर कॉन्टैक्ट रहता है।",
    },
    {
      question: "कागज़ात और टाइटल कैसे जाँचते हैं?",
      answer:
        "कमिटमेंट से पहले कागज़ात। टाइटल और प्रोजेक्ट डॉक्यूमेंट साथ में देखते हैं, गैप जल्दी बताते हैं, फिर पेमेंट और रजिस्ट्रेशन की बात करते हैं।",
    },
  ],
  gu: [
    {
      question: "Ethique Realty ધોલેરામાં શું કરે છે?",
      answer:
        "અમે ધોલેરા SIR આસપાસ જમીન પર ખરીદદારો અને ઇન્વેસ્ટર્સને સલાહ આપીએ છીએ. કોરિડોર સમજાવવો, કાગળો ધ્યાનથી તપાસવા, ગાઇડેડ સાઇટ વિઝિટ, અને તૈયાર થાય ત્યારે વેરિફિકેશન તથા રજિસ્ટ્રેશન સપોર્ટ.",
    },
    {
      question: "શું તમે વેચાણનું દબાણ કરો છો?",
      answer:
        "ના. બ્રોશર દબાણ નથી ચલાવતા. બજેટ, ટાઇમલાઇન અને કાગળોની સહમતિ સ્પષ્ટ થયા પછી જ શોર્ટલિસ્ટ કરીએ છીએ. પાર્સલ સાચું ન હોય તો સ્પષ્ટ કહીએ છીએ.",
    },
    {
      question: "સાઇટ વિઝિટ થઈ શકે?",
      answer:
        "હા. WhatsApp અથવા ફોર્મ પર કહો તમે શું શોધો છો. વિઝિટ પ્લાન કરીએ છીએ જેથી જમીન ફરો અને પાસેનું ઇન્ફ્રા જુઓ: શું લાઇવ છે, શું હજુ પ્લાન પર છે.",
    },
    {
      question: "શું ધોલેરા SIR આજે પૂરું શહેર છે?",
      answer:
        "ના. આ ગ્રીનફીલ્ડ સ્માર્ટ-સિટી કોરિડોર છે. એક્સપ્રેસવે, એરપોર્ટ વર્ક્સ, સિવિક એંકર્સ, ઇન્ડસ્ટ્રી અને લોજિસ્ટિક્સ બની રહ્યા છે. અમે જમીન પર સક્રિય અને પ્લાનવાળી વાત અલગ કહીએ છીએ.",
    },
    {
      question: "NRI ખરીદદારો માટે સપોર્ટ છે?",
      answer:
        "હા. ઘણી વાતો WhatsApp પર અલગ ટાઇમ ઝોનથી શરૂ થાય છે. પહેલી નોંધથી કાગળો અને રજિસ્ટ્રેશન સુધી એક ક્લિયર કોન્ટેક્ટ રહે છે.",
    },
    {
      question: "કાગળો અને ટાઇટલ કેવી રીતે તપાસો છો?",
      answer:
        "કમિટમેન્ટ પહેલાં કાગળો. ટાઇટલ અને પ્રોજેક્ટ ડોક્યુમેન્ટ સાથે જોઈએ છીએ, ગેપ વહેલા કહીએ છીએ, પછી પેમેન્ટ અને રજિસ્ટ્રેશનની વાત કરીએ છીએ.",
    },
  ],
  mr: [
    {
      question: "Ethique Realty धोलेरामध्ये काय करते?",
      answer:
        "आम्ही धोलेरा SIR भोवती जमिनीबाबत खरेदीदार आणि इन्व्हेस्टर्सना सल्ला देतो. कॉरिडॉर समजावणे, कागदपत्रे काळजीपूर्वक तपासणे, गाइडेड साइट व्हिजिट, आणि तयार झाल्यावर व्हेरिफिकेशन व रजिस्ट्रेशन सपोर्ट.",
    },
    {
      question: "तुम्ही विक्रीचा दबाव टाकता का?",
      answer:
        "नाही. ब्रॉशर दबाव चालवत नाही. बजेट, टाइमलाइन आणि कागदपत्रांची सहमती स्पष्ट झाल्यानंतरच शॉर्टलिस्ट करतो. पार्सल योग्य नसेल तर स्पष्ट सांगतो.",
    },
    {
      question: "साइट व्हिजिट होऊ शकते का?",
      answer:
        "होय. WhatsApp किंवा फॉर्मवर सांगा तुम्ही काय शोधत आहात. व्हिजिट प्लॅन करतो जेणेकरून जमीन फिराल आणि जवळचे इन्फ्रा पाहाल: काय लाइव्ह आहे, काय अजून प्लॅनवर आहे.",
    },
    {
      question: "धोलेरा SIR आज पूर्ण शहर आहे का?",
      answer:
        "नाही. हे ग्रीनफिल्ड स्मार्ट-सिटी कॉरिडॉर आहे. एक्सप्रेसवे, एअरपोर्ट वर्क्स, सिविक अँकर्स, इंडस्ट्री आणि लॉजिस्टिक्स तयार होत आहेत. आम्ही जमिनीवर सक्रिय आणि प्लॅनवरील गोष्ट वेगळी सांगतो.",
    },
    {
      question: "NRI खरेदीदारांसाठी सपोर्ट आहे का?",
      answer:
        "होय. अनेक संभाषणे WhatsApp वर वेगवेगळ्या टाइम झोनमधून सुरू होतात. पहिल्या नोटपासून कागदपत्रे आणि रजिस्ट्रेशनपर्यंत एक क्लिअर कॉन्टॅक्ट राहतो.",
    },
    {
      question: "कागदपत्रे आणि टायटल कसे तपासता?",
      answer:
        "कमिटमेंटपूर्वी कागदपत्रे. टायटल आणि प्रोजेक्ट डॉक्युमेंट्स सोबत पाहतो, गॅप लवकर सांगतो, मग पेमेंट आणि रजिस्ट्रेशनची गोष्ट करतो.",
    },
  ],
};

export const faqEn = faqByLocale.en;
export const faqHi = faqByLocale.hi;

export function getFaq(locale: Locale): FaqItem[] {
  return faqByLocale[locale];
}
