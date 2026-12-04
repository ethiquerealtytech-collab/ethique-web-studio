import Image from "next/image";
import { EnquireForm } from "@/components/EnquireForm";
import { Reveal } from "@/components/Reveal";
import { TrustStripHi } from "@/components/TrustStripHi";

const whyDholera = [
  "भारत का पहला DMIC-समर्थित स्मार्ट सिटी कॉरिडोर",
  "लगभग 920 वर्ग किमी स्केल पर ग्रीनफील्ड SIR",
  "IGBC प्लेटिनम ग्रीन-सिटी पोज़िशनिंग",
  "अंतरराष्ट्रीय हवाई अड्डे और पोर्ट की कनेक्टिविटी",
  "सेमीकंडक्टर और मैन्युफैक्चरिंग ग्रोथ ज़ोन",
  "अहमदाबाद से करीब 109 किमी - भावनगर और वडोदरा के पास",
];

const locationPoints = [
  {
    title: "गुजरात कॉरिडोर",
    copy: "धोलेरा SIR गुजरात में है - अहमदाबाद, भावनगर, वडोदरा और राजकोट की ओर सड़क लिंक के साथ। यह लॉजिस्टिक्स-फ्रेंडली बेल्ट है, कोई दूर-दराज़ प्लॉट कहानी नहीं।",
  },
  {
    title: "शहर कैसे चलता है",
    copy: "विकास DICDL के ज़रिए चलता है - केंद्र (NICDIT) और गुजरात (DSIRDA) की SPV। टाउन-प्लानिंग स्कीमें इंडस्ट्रियल और रेसिडेंशियल ज़मीन तय करती हैं।",
  },
  {
    title: "पहले क्या एक्टिवेट हो रहा है",
    copy: "TP स्कीमें सैकड़ों वर्ग किलोमीटर कवर करती हैं; एक्टिवेशन ज़ोन में पहले इंडस्ट्रियल और रेसिडेंशियल इस्तेमाल शुरू होते हैं। साइट विज़िट पर हम यही कॉन्टेक्स्ट घुमाते हैं।",
  },
  {
    title: "इन्फ्रा जिस पर नज़र रखें",
    copy: "एयरपोर्ट कनेक्टिविटी, फ्रेट-कॉरिडोर लॉजिस्टिक्स और मेगा सिटीज़ की ओर स्पाइन लिंक। जो लाइव है और जो अभी रोडमैप पर है - हम दोनों अलग बताते हैं।",
  },
];

const whyEthique = [
  "टाइटल, कागज़ात और रिस्क पर सीधी बात",
  "कमिटमेंट से पहले साइट विज़िट",
  "इन्वेस्टर-फर्स्ट गाइडेंस, ज़ोर-ज़बरदस्ती नहीं",
  "हर पूछताछ पर साफ़ ओनरशिप - एक क्लियर पॉइंट ऑफ कॉन्टैक्ट",
  "NRI और लोकल खरीदारों के लिए WhatsApp-फर्स्ट सपोर्ट",
  "धोलेरा में लंबी-अवधि रिश्ते के लिए बना सिस्टम",
];

const offerings = [
  {
    title: "रेसिडेंशियल प्लॉट",
    copy: "टाउनशिप के पास के पार्सल - घर बनाने वाले और धैर्य वाले इन्वेस्टर्स के लिए।",
  },
  {
    title: "इन्वेस्टमेंट पार्सल",
    copy: "ग्रोथ कॉरिडोर के पास बड़े होल्डिंग्स - पोर्टफोलियो एलोकेशन के लिए।",
  },
  {
    title: "गाइडेड एक्विज़िशन",
    copy: "पहली पूछताछ से रजिस्ट्रेशन सपोर्ट तक - डॉक्यूमेंट डिसिप्लिन के साथ।",
  },
];

const steps = [
  { n: "01", title: "पूछताछ", copy: "बजट, टाइमलाइन और प्लॉट साइज़ बताएँ।" },
  { n: "02", title: "साइट विज़िट", copy: "ज़मीन पर टीम के साथ घूमें।" },
  { n: "03", title: "वेरिफाई", copy: "टाइटल पेपर और प्रोजेक्ट डॉक्यूमेंट देखें।" },
  { n: "04", title: "प्लान", copy: "कैश फ्लो के हिसाब से पेमेंट स्ट्रक्चर लॉक करें।" },
  { n: "05", title: "रजिस्टर", copy: "गाइडेड सपोर्ट के साथ रजिस्ट्रेशन पूरा करें।" },
];

const places = [
  { title: "डायमंड सर्कल", image: "/place-civic.jpg", span: "md:col-span-2" },
  { title: "अहमदाबाद-धोलेरा एक्सप्रेसवे", image: "/place-expressway.jpg", span: "md:col-span-2" },
  { title: "धोलेरा इंटरनेशनल एयरपोर्ट", image: "/place-airport.jpg", span: "" },
  { title: "मल्टी-बेड हॉस्पिटल, धोलेरा", image: "/place-civic.jpg", span: "" },
  { title: "धोलेरा के स्कूल", image: "/place-civic.jpg", span: "" },
  { title: "DSIR के अंदर इंडस्ट्रीज़", image: "/place-industry.jpg", span: "md:col-span-2" },
  { title: "धोलेरा मास्टर प्लान", image: "/place-plan.jpg", span: "" },
  { title: "रिवर फ्रंट", image: "/place-river.jpg", span: "" },
  { title: "नेशनल मैरीटाइम हेरिटेज कॉम्प्लेक्स, लोथल", image: "/place-river.jpg", span: "md:col-span-2" },
  { title: "भावनगर पोर्ट", image: "/place-port.jpg", span: "md:col-span-2" },
];

export default function HindiHome() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-cream/10 bg-forest/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
          <a href="#top" className="relative h-10 w-36 md:h-12 md:w-44">
            <Image
              src="/logo-dark.png"
              alt="Ethique Realty"
              fill
              className="object-contain object-left"
              priority
            />
          </a>
          <nav className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/80 lg:flex">
            <a href="#about" className="hover:text-gold-soft">
              परिचय
            </a>
            <a href="#dholera" className="hover:text-gold-soft">
              धोलेरा
            </a>
            <a href="#places" className="hover:text-gold-soft">
              जगहें
            </a>
            <a href="#cargo" className="hover:text-gold-soft">
              कार्गो
            </a>
            <a href="#process" className="hover:text-gold-soft">
              प्रक्रिया
            </a>
            <a href="/" className="text-gold-soft hover:text-gold">
              EN
            </a>
            <a
              href="#enquire"
              className="border border-gold/70 px-4 py-2 text-gold transition hover:bg-gold hover:text-forest"
            >
              पूछताछ
            </a>
          </nav>
          <div className="flex items-center gap-3 lg:hidden">
            <a href="/" className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold-soft">
              EN
            </a>
            <a
              href="tel:+918595111222"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold"
            >
              कॉल
            </a>
          </div>
        </div>
      </header>

      <main id="top" lang="hi">
        <section className="grain relative min-h-[100svh] overflow-hidden bg-forest text-cream">
          <div aria-hidden className="absolute inset-0">
            <Image
              src="/hero-dholera.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="hero-kenburns object-cover object-center"
            />
          </div>
          <div
            aria-hidden
            className="hero-veil absolute inset-0 bg-[linear-gradient(105deg,rgba(11,35,25,0.88)_0%,rgba(15,51,38,0.72)_42%,rgba(15,51,38,0.45)_100%)]"
          />
          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
            <div className="anim-rise max-w-xl">
              <div className="relative mb-8 h-24 w-64 md:h-28 md:w-80">
                <Image
                  src="/logo-dark.png"
                  alt="Ethique Realty - आपका नैतिक साथी"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
              <p className="anim-rise anim-rise-delay-1 max-w-md font-sans text-base leading-relaxed text-cream/85 md:text-lg">
                धोलेरा स्मार्ट सिटी के लिए लैंड एडवाइज़री - वेरिफाइड कागज़ात,
                ईमानदार सलाह, और कमिटमेंट से पहले साइट विज़िट।
              </p>
              <div className="anim-rise anim-rise-delay-2 mt-8 flex flex-wrap gap-3">
                <a
                  href="#enquire"
                  className="bg-gold px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-forest uppercase transition hover:bg-gold-soft"
                >
                  अभी पूछें
                </a>
                <a
                  href="https://wa.me/918595111222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-cream/40 px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-cream uppercase transition hover:border-gold hover:text-gold"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <TrustStripHi />

        <section id="about" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                हमारे बारे में
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
                Ethique Realty - धोलेरा के साफ़ फैसलों के लिए।
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-forest/75">
                हम धोलेरा SIR के आसपास ज़मीन पर खरीदारों और इन्वेस्टर्स को सलाह
                देते हैं। नियम सीधा है: पहले कागज़ात, कमिटमेंट से पहले साइट
                विज़िट, और कोई दबाव वाली सेलिंग नहीं।
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-forest/75">
                कॉरिडोर की कहानी ईमानदारी से समझाते हैं - क्या लाइव है, क्या
                प्लान पर है, और क्या अभी ग्राउंड पर चेक करना बाकी है।
              </p>
            </Reveal>
            <Reveal delayMs={120}>
              <div className="border-l border-gold/60 pl-6 md:pl-8">
                <p className="font-display text-3xl leading-snug text-forest md:text-4xl">
                  ब्रॉशर की भीड़ से ऊपर - नैतिक सलाह।
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-forest/45">
                  धोलेरा स्मार्ट सिटी · गुजरात
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="dholera" className="bg-cream-deep px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                धोलेरा क्यों
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
                लंबी रनवे वाला ग्रीनफील्ड स्मार्ट सिटी।
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-forest/70">
                धोलेरा SIR गुजरात का ग्रीनफील्ड शहर है - इंडस्ट्री और रहने के
                लिए बड़े स्केल पर। एक्टिवेशन अभी चल रहा है; यह पूरा मेट्रो
                सबर्ब नहीं है।
              </p>
            </Reveal>
            <ul className="space-y-0 border-t border-forest/15">
              {whyDholera.map((item, i) => (
                <Reveal
                  key={item}
                  as="li"
                  delayMs={i * 70}
                  className="flex gap-4 border-b border-forest/15 py-4 text-[15px] leading-snug text-forest/85"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-gold" />
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="location" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                लोकेशन
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-forest md:text-5xl">
                धोलेरा कहाँ बैठता है - और आपके लिए इसका मतलब।
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {locationPoints.map((item, i) => (
                <Reveal key={item.title} delayMs={i * 80}>
                  <div className="border-t border-forest/15 pt-6">
                    <h3 className="font-display text-2xl text-forest">{item.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-forest/70">
                      {item.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="places" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                कॉरिडोर के आसपास
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight md:text-5xl">
                जगहें जो धोलेरा की कहानी बनाती हैं।
              </h2>
              <p className="mt-5 max-w-2xl text-cream/70">
                साइट विज़िट पर जिन एंकर्स की बात होती है - एक्सप्रेसवे, एयरपोर्ट,
                सिविक इन्फ्रा, इंडस्ट्री, हेरिटेज और पोर्ट।
              </p>
            </Reveal>
            <div className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              {places.map((place, i) => (
                <Reveal
                  key={`${place.title}-${i}`}
                  delayMs={i * 60}
                  className={`place-tile group relative min-h-[220px] overflow-hidden ${place.span}`}
                >
                  <Image
                    src={place.image}
                    alt={place.title}
                    fill
                    sizes="(max-width:768px) 100vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/25 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-4 font-display text-xl leading-snug md:text-2xl">
                    {place.title}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="cargo" className="relative overflow-hidden bg-ink px-5 py-24 text-cream md:px-8 md:py-32">
          <div aria-hidden className="absolute inset-0">
            <Image
              src="/place-cargo.jpg"
              alt=""
              fill
              sizes="100vw"
              className="hero-kenburns object-cover object-center opacity-35"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,35,25,0.94)_0%,rgba(11,35,25,0.82)_55%,rgba(11,35,25,0.55)_100%)]"
          />
          <div className="relative z-10 mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                फ्रेट स्पाइन
              </p>
              <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] md:text-6xl">
                भीमनाथ रेलवे कार्गो जंक्शन
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
                वेस्टर्न फ्रेट कॉरिडोर से जुड़ा - गुजरात के बड़े शहरों और पोर्ट्स
                तक कार्गो रेल एक्सेस। धोलेरा बेल्ट में इंडस्ट्रियल और लॉजिस्टिक्स
                ज़मीन के धैर्य वाले फैसलों के पीछे यही स्केल स्टोरी है।
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 border-t border-cream/15 pt-10 md:grid-cols-3">
              {[
                "वेस्टर्न फ्रेट कॉरिडोर लिंकेज",
                "इंडस्ट्री के लिए रेल कार्गो एक्सेस",
                "गुजरात शहरों और पोर्ट्स तक पहुँच",
              ].map((line, i) => (
                <Reveal key={line} delayMs={i * 100}>
                  <p className="border-l border-gold/50 pl-4 font-display text-2xl text-cream/90">
                    {line}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="logistics" className="bg-cream-deep px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-16">
            <Reveal>
              <div className="relative min-h-[320px] overflow-hidden md:min-h-[420px]">
                <Image
                  src="/place-industry.jpg"
                  alt="DSIR में इंडस्ट्री वेयरहाउस और लॉजिस्टिक्स"
                  fill
                  sizes="(max-width:768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delayMs={100}>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                लॉजिस्टिक्स और वेयरहाउस
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
                DSIR के अंदर कार्गो हब - TP-3C।
              </h2>
              <p className="mt-5 text-base leading-relaxed text-forest/70">
                TP-3C में इंडस्ट्री वेयरहाउस और लॉजिस्टिक्स कैपेसिटी बन रही है।
                आसपास की होल्डिंग्स के लिए यह साइड नोट नहीं - लोकेशन और टाइमिंग
                का हिस्सा है।
              </p>
            </Reveal>
          </div>
        </section>

        <section id="ethique" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Ethique क्यों
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
                आपका नैतिक साथी - कोई ब्रॉशर फैक्ट्री नहीं।
              </h2>
              <div className="gold-rule my-10 max-w-xs" />
            </Reveal>
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              {whyEthique.map((item, i) => (
                <Reveal key={item} delayMs={i * 80}>
                  <p className="border-l border-gold/50 pl-5 text-[15px] leading-relaxed text-cream/80">
                    {item}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                ऑफरिंग्स
              </p>
              <h2 className="mt-4 font-display text-4xl text-forest md:text-5xl">
                हम क्या खरीदने में मदद करते हैं
              </h2>
            </Reveal>
            <div className="mt-12 divide-y divide-forest/15 border-y border-forest/15">
              {offerings.map((item, i) => (
                <Reveal key={item.title} delayMs={i * 90}>
                  <div className="grid gap-3 py-8 md:grid-cols-[8rem_1fr_1.2fr] md:items-baseline md:gap-8">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-2xl text-forest md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-forest/70">
                      {item.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="bg-cream-deep px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                कैसे खरीदें
              </p>
              <h2 className="mt-4 font-display text-4xl text-forest md:text-5xl">
                पाँच साफ़ कदम
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-8 md:grid-cols-5 md:gap-4">
              {steps.map((step, i) => (
                <Reveal key={step.n} as="li" delayMs={i * 100}>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-gold">
                    {step.n}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest/65">
                    {step.copy}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="enquire" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                पूछताछ
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
                साइट विज़िट के लिए तैयार?
              </h2>
              <p className="mt-5 max-w-md text-cream/70">
                बताएँ आप क्या ढूँढ रहे हैं। हम WhatsApp पर जवाब देते हैं और अगला
                कदम प्लान करते हैं।
              </p>
              <div className="mt-10 space-y-3 font-mono text-sm tracking-wide text-cream/85">
                <p>
                  <a className="hover:text-gold" href="tel:+918595111222">
                    +91 85951 11222
                  </a>
                </p>
                <p>
                  <a className="hover:text-gold" href="mailto:info@ethiquerealty.com">
                    info@ethiquerealty.com
                  </a>
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={120}>
              <EnquireForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-cream/10 bg-ink px-5 py-10 text-cream/60 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl tracking-wide text-cream">
              Ethique Realty
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em]">
              आपका नैतिक साथी
            </p>
          </div>
          <p className="text-sm">
            <a href="/" className="hover:text-gold">
              English
            </a>
            {" · "}
            ethiquerealty.com · © 2026
          </p>
        </div>
      </footer>

      <a
        href="https://wa.me/918595111222"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 bg-[#1f6b45] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-cream shadow-lg transition hover:bg-[#258354]"
      >
        WhatsApp
      </a>
    </>
  );
}
