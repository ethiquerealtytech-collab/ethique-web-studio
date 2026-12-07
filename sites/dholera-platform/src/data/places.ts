export type Status = "planned" | "building" | "verify";

export type Place = {
  id: string;
  status: Status;
  name: { en: string; hi: string };
  note: { en: string; hi: string };
};

/**
 * Places around the corridor, in plain words.
 * Status is never "open" unless the place was checked on the ground.
 * Facts come from studio/content/dholera-facts.md. Mark anything new before adding it.
 */
export const places: Place[] = [
  {
    id: "master-plan",
    status: "planned",
    name: { en: "Dholera master plan", hi: "धोलेरा मास्टर प्लान" },
    note: {
      en: "The plan covers about 920 square kilometres. Town planning schemes cover about 422 of them. Ask for the scheme number of any plot before you talk price.",
      hi: "योजना में लगभग 920 वर्ग किलोमीटर का क्षेत्र है। इसमें से लगभग 422 वर्ग किलोमीटर पर टाउन प्लानिंग स्कीम है। किसी भी बात से पहले प्लॉट का स्कीम नंबर पूछें।",
    },
  },
  {
    id: "expressway",
    status: "verify",
    name: { en: "Ahmedabad-Dholera expressway", hi: "अहमदाबाद-धोलेरा एक्सप्रेसवे" },
    note: {
      en: "The main road link from Ahmedabad, about 109 km away. Check which stretch is open for your trip and how long the drive takes on the day.",
      hi: "अहमदाबाद से मुख्य सड़क संपर्क, लगभग 109 किलोमीटर दूर। अपनी यात्रा के लिए कौन सा हिस्सा खुला है और गाड़ी से कितना समय लगेगा, यह जाने के दिन देखें।",
    },
  },
  {
    id: "diamond-circle",
    status: "verify",
    name: { en: "Diamond Circle, Pipli junction", hi: "डायमंड सर्कल, पिप्ली जंक्शन" },
    note: {
      en: "A junction on the expressway that many people use to find their way around. Look at the roads and the open land yourself.",
      hi: "एक्सप्रेसवे का एक जंक्शन, जिससे कई लोग रास्ता पहचानते हैं। सड़कें और खुली ज़मीन खुद देखें।",
    },
  },
  {
    id: "airport",
    status: "planned",
    name: { en: "Dholera international airport", hi: "धोलेरा अंतरराष्ट्रीय एयरपोर्ट" },
    note: {
      en: "A planned air link for the region. Get the latest status from official sources before you count on it.",
      hi: "क्षेत्र के लिए प्रस्तावित हवाई संपर्क। इस पर भरोसा करने से पहले आधिकारिक स्रोत से ताज़ा स्थिति पूछें।",
    },
  },
  {
    id: "industry",
    status: "building",
    name: { en: "Industry and logistics, TP-3C", hi: "उद्योग और लॉजिस्टिक्स, TP-3C" },
    note: {
      en: "Warehouse and logistics work is moving in the TP-3C area. Check which plots have work on them now, not only which plots are on paper.",
      hi: "TP-3C क्षेत्र में गोदाम और लॉजिस्टिक्स का काम आगे बढ़ रहा है। देखें कि कौन से प्लॉट पर अभी काम चल रहा है, सिर्फ़ कागज़ पर कौन से हैं।",
    },
  },
  {
    id: "cargo-junction",
    status: "verify",
    name: { en: "Bheemnath rail cargo junction", hi: "भीमनाथ रेल कार्गो जंक्शन" },
    note: {
      en: "Linked to the Western Freight Corridor for rail cargo. Confirm the operating status before you rely on it.",
      hi: "वेस्टर्न फ़्रेट कॉरिडोर से जुड़ा रेल कार्गो जंक्शन। भरोसा करने से पहले चालू स्थिति की पुष्टि करें।",
    },
  },
  {
    id: "port",
    status: "verify",
    name: { en: "Port side, Bhavnagar", hi: "बंदरगाह की तरफ़, भावनगर" },
    note: {
      en: "A sea port nearby for cargo and trade. Check the route and the distance on the day you travel.",
      hi: "पास का समुद्री बंदरगाह, कार्गो और व्यापार के लिए। यात्रा के दिन रास्ता और दूरी देख लें।",
    },
  },
];
