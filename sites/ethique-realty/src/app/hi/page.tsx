import Image from "next/image";
import Link from "next/link";
import { EnquireForm } from "@/components/EnquireForm";
import { HeroBrand } from "@/components/HeroBrand";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { StaggerReveal } from "@/components/StaggerReveal";
import { TrustStripHi } from "@/components/TrustStripHi";
import { HandBullet } from "@/components/HandBullet";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { placeSlides } from "@/data/places";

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
    copy: "एक्सप्रेसवे, एयरपोर्ट वर्क्स, फ्रेट लिंक और सिविक एंकर्स अलग-अलग गति से बन रहे हैं। जो लाइव है और जो अभी रोडमैप पर है - हम दोनों अलग बताते हैं।",
  },
];

const whyEthique = [
  "टाइटल, कागज़ात और रिस्क पर सीधी बात - पार्सल शॉर्टलिस्ट से पहले",
  "गाइडेड साइट विज़िट ताकि इन्फ्रा दावे ज़मीन से मिलें",
  "इन्वेस्टर-फर्स्ट सलाह, इन्वेंटरी दबाव नहीं",
  "WhatsApp से रजिस्ट्रेशन तक एक क्लियर पॉइंट ऑफ कॉन्टैक्ट",
  "NRI और लोकल खरीदारों के लिए WhatsApp-फर्स्ट सपोर्ट",
  "धोलेरा में लंबी-अवधि रिश्ते - एक बार की ब्रॉशर सेल नहीं",
];

const offerings = [
  {
    title: "रेसिडेंशियल प्लॉट",
    copy: "टाउनशिप के पास के पार्सल - घर बनाने वाले और धैर्य वाले होल्डर्स के लिए, सिर्फ़ मैप पर पिन नहीं।",
  },
  {
    title: "इन्वेस्टमेंट पार्सल",
    copy: "ग्रोथ और लॉजिस्टिक्स कॉरिडोर के पास बड़े होल्डिंग्स - साफ़ कागज़ात डिसिप्लिन के साथ।",
  },
  {
    title: "गाइडेड एक्विज़िशन",
    copy: "पहली पूछताछ से वेरिफिकेशन और रजिस्ट्रेशन तक - एक टीम, एक थ्रेड।",
  },
];

const steps = [
  { title: "पूछताछ", copy: "बजट, टाइमलाइन और प्लॉट साइज़ WhatsApp पर बताएँ।" },
  { title: "साइट विज़िट", copy: "ज़मीन और इन्फ्रा कॉन्टेक्स्ट टीम के साथ घूमें।" },
  { title: "वेरिफाई", copy: "कमिटमेंट से पहले टाइटल पेपर और डॉक्यूमेंट देखें।" },
  { title: "प्लान", copy: "कैश फ्लो के हिसाब से पेमेंट स्ट्रक्चर लॉक करें।" },
  { title: "रजिस्टर", copy: "गाइडेड सपोर्ट के साथ रजिस्ट्रेशन पूरा करें।" },
];

export default function HindiHome() {
  return (
    <>
      <SiteHeader locale="hi" />

      <main id="top" lang="hi">
        <section className="grain relative min-h-[100svh] overflow-hidden bg-forest text-cream">
          <HeroBackdrop />
          <HeroBrand locale="hi" />
        </section>

        <TrustStripHi />
        <div className="section-rule" aria-hidden />

        <section id="about" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal variant="soft-blur">
              <p className="chapter-mark">हम कैसे काम करते हैं</p>
              <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.1] text-forest md:text-6xl">
                खरीदने से पहले धोलेरा समझें. पहले कागज़ात, फिर ज़मीन।
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:items-start">
              <Reveal variant="slide-start">
                <p className="max-w-xl text-base leading-relaxed text-forest/75">
                  Ethique Realty धोलेरा SIR के आसपास खरीदारों और इन्वेस्टर्स को
                  सलाह देता है। नियम सीधा है: वेरिफाइड कागज़ात, कमिटमेंट से पहले
                  साइट विज़िट, और कोई दबाव वाली सेलिंग नहीं।
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-forest/75">
                  कॉरिडोर जैसी है वैसी समझाते हैं: क्या लाइव है, क्या प्लान पर
                  है, और क्या अभी ग्राउंड पर चेक करना बाकी है।
                </p>
              </Reveal>
              <Reveal delayMs={140} variant="slide-end">
                <aside className="corner-frame bg-beige">
                  <p className="font-display text-3xl leading-snug text-cognac md:text-4xl">
                    साफ़ सलाह. कोई ब्रॉशर दबाव नहीं।
                  </p>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-forest/45">
                    धोलेरा स्मार्ट सिटी, गुजरात
                  </p>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="places" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal variant="soft-blur">
              <p className="chapter-mark !text-cognac-soft">कॉरिडोर दृश्य</p>
              <h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight md:text-5xl">
                एंकर्स जो शहर को ऑनलाइन ला रहे हैं।
              </h2>
              <p className="mt-5 max-w-2xl text-cream/70">
                फिल्मस्ट्रिप स्क्रॉल करें: एक्सप्रेसवे, एयरपोर्ट, सिविक वर्क्स,
                इंडस्ट्री, हेरिटेज, पोर्ट। किसी भी जगह पर टैप करें - सादा अंग्रेज़ी
                नोट खुलेगा कि ज़मीन पर क्या लाइव है।
              </p>
            </Reveal>
          </div>
          <StaggerReveal className="filmstrip mx-auto mt-12 max-w-6xl" from="start" variant="soft-scale">
            {placeSlides.map((place) => (
              <Link
                key={place.slug}
                href={`/stories/${place.slug}`}
                data-stagger-item
                className="filmstrip-card group relative min-h-[280px] overflow-hidden md:min-h-[320px]"
              >
                <Image
                  src={place.image}
                  alt={place.titleHi}
                  fill
                  sizes="320px"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cognac-soft">
                    {place.cueHi}
                  </p>
                  <p className="mt-1 font-display text-2xl leading-snug">
                    {place.titleHi}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/0 transition group-hover:text-cognac-soft">
                    नोट पढ़ें
                  </p>
                </div>
              </Link>
            ))}
          </StaggerReveal>
        </section>

        <div className="section-rule" aria-hidden />
        <section id="corridor" className="section-warm px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal variant="rise">
              <p className="chapter-mark">ज़मीन</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight text-forest md:text-5xl">
                ग्रीनफील्ड शहर. स्पाइन अभी बन रही है।
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-forest/70">
                धोलेरा SIR इंडस्ट्री और रहने के लिए बड़े स्केल पर प्लान हुआ है।
                एक्टिवेशन चल रहा है, यह पूरा मेट्रो सबर्ब नहीं है।
              </p>
            </Reveal>

            <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <ul className="space-y-0">
                {whyDholera.map((item, i) => (
                  <Reveal
                    key={item}
                    as="li"
                    variant="slide-start"
                    delayMs={i * 60}
                    className="border-b border-forest/10 py-3.5 last:border-b-0"
                  >
                    <HandBullet
                      iconClassName="mt-0.5 h-4 w-4 shrink-0 text-cognac"
                      textClassName="text-[15px] leading-snug text-forest/85"
                    >
                      {item}
                    </HandBullet>
                  </Reveal>
                ))}
              </ul>
              <div className="grid gap-6 sm:grid-cols-2">
                {locationPoints.map((item, i) => (
                  <Reveal key={item.title} variant="soft-scale" delayMs={i * 70}>
                    <div className="h-full bg-cream px-5 py-6">
                      <h3 className="font-display text-2xl text-cognac">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-forest/70">
                        {item.copy}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="cargo"
          className="relative overflow-hidden bg-ink px-5 py-24 text-cream md:px-8 md:py-32"
        >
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
            className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,35,25,0.92)_0%,rgba(107,74,47,0.35)_55%,rgba(11,35,25,0.7)_100%)]"
          />
          <div className="relative z-10 mx-auto max-w-6xl">
            <Reveal variant="soft-blur">
              <p className="chapter-mark !text-cognac-soft">फ्रेट</p>
              <h2 className="mt-5 max-w-4xl font-display text-4xl leading-[1.05] md:text-6xl">
                भीमनाथ रेलवे कार्गो जंक्शन
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
                वेस्टर्न फ्रेट कॉरिडोर से जुड़ा, गुजरात के बड़े शहरों और पोर्ट्स
                तक कार्गो रेल एक्सेस। धोलेरा बेल्ट में इंडस्ट्रियल और लॉजिस्टिक्स
                ज़मीन के धैर्य वाले फैसलों के पीछे यही स्केल स्टोरी है।
              </p>
            </Reveal>
            <StaggerReveal
              className="mt-12 grid gap-6 border-t border-cognac/30 pt-10 md:grid-cols-3"
              from="start"
              variant="fade"
            >
              {[
                "वेस्टर्न फ्रेट कॉरिडोर लिंकेज",
                "इंडस्ट्री के लिए रेल कार्गो एक्सेस",
                "गुजरात शहरों और पोर्ट्स तक पहुँच",
              ].map((line) => (
                <div key={line} data-stagger-item>
                  <HandBullet
                    iconClassName="mt-1.5 h-5 w-5 shrink-0 text-cognac-soft"
                    textClassName="font-display text-2xl text-cream/90"
                  >
                    {line}
                  </HandBullet>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </section>

        <section id="logistics" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-3xl">
            <Reveal variant="rise">
              <p className="chapter-mark">लॉजिस्टिक्स</p>
              <h2 className="mt-5 font-display text-4xl leading-tight text-forest md:text-5xl">
                DSIR के अंदर कार्गो हब: TP-3C।
              </h2>
              <p className="mt-5 text-base leading-relaxed text-forest/70">
                TP-3C में वेयरहाउस और लॉजिस्टिक्स कैपेसिटी बन रही है। आसपास की
                होल्डिंग्स के लिए यह साइड नोट नहीं, लोकेशन और टाइमिंग का हिस्सा
                है।
              </p>
              <p className="mt-4 text-base leading-relaxed text-forest/70">
                साइट विज़िट पर हम मैप करते हैं क्या पहले से एक्टिव है और क्या
                अभी प्लान पर है।
              </p>
            </Reveal>
          </div>
        </section>

        <div className="section-rule" aria-hidden />
        <section
          id="ethique"
          className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal variant="rise">
              <p className="chapter-mark !text-cream/80">Ethique क्यों</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
                आपका नैतिक साथी, कोई ब्रॉशर फैक्ट्री नहीं।
              </h2>
            </Reveal>
            <StaggerReveal className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2" variant="rise">
              {whyEthique.map((item) => (
                <div key={item} data-stagger-item>
                  <HandBullet
                    iconClassName="mt-0.5 h-4 w-4 shrink-0 text-cognac-soft"
                    textClassName="text-[15px] leading-relaxed text-cream/80"
                  >
                    {item}
                  </HandBullet>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </section>

        <section className="bg-beige px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal variant="soft-blur">
              <p className="chapter-mark">अधिग्रहण</p>
              <h2 className="mt-5 font-display text-4xl text-forest md:text-5xl">
                हम क्या सुरक्षित करने में मदद करते हैं
              </h2>
            </Reveal>
            <StaggerReveal className="mt-12 space-y-4" variant="soft-scale">
              {offerings.map((item) => (
                <div
                  key={item.title}
                  data-stagger-item
                  className="grid gap-3 bg-cream px-6 py-8 md:grid-cols-[minmax(0,1fr)_1.2fr] md:items-baseline md:gap-12 md:px-8"
                >
                  <h3 className="font-display text-3xl text-cognac md:text-4xl">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-forest/70">
                    {item.copy}
                  </p>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </section>

        <div className="section-rule" aria-hidden />
        <section id="path" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-3xl">
            <Reveal variant="rise">
              <p className="chapter-mark">पथ</p>
              <h2 className="mt-5 font-display text-4xl text-forest md:text-5xl">
                पहली नोट से रजिस्ट्रेशन तक
              </h2>
            </Reveal>
            <StaggerReveal
              as="ol"
              className="process-rail mt-14 space-y-0"
              variant="rise"
            >
              {steps.map((step) => (
                <li
                  key={step.title}
                  data-stagger-item
                  className="pb-10 last:pb-0"
                >
                  <div className="flex items-center gap-4">
                    <span aria-hidden className="process-dot" />
                    <h3 className="font-display text-2xl leading-none text-forest md:text-3xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-md pl-7 text-sm leading-relaxed text-forest/65 md:text-[15px]">
                    {step.copy}
                  </p>
                </li>
              ))}
            </StaggerReveal>
          </div>
        </section>

        <section id="enquire" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
            <Reveal variant="rise">
              <p className="chapter-mark !text-cognac-soft">पूछताछ</p>
              <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
                साइट विज़िट के लिए तैयार?
              </h2>
              <p className="mt-5 max-w-md text-cream/70">
                बताएँ आप क्या ढूँढ रहे हैं। हम WhatsApp पर जवाब देते हैं, और
                शॉर्टलिस्ट पार्सल के पास कौन-सा इन्फ्रा लाइव है, वह भी साफ़ करते
                हैं।
              </p>
              <div className="mt-10 space-y-3 font-mono text-sm tracking-wide text-cream/85">
                <p>
                  <a className="hover:text-cognac-soft" href="tel:+918595111222">
                    +91 85951 11222
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-cognac-soft"
                    href="mailto:info@ethiquerealty.com"
                  >
                    info@ethiquerealty.com
                  </a>
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={120} variant="soft-scale">
              <div className="border border-cognac/40 bg-forest-mid/30 p-6 md:p-8">
                <EnquireForm locale="hi" />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-cognac/20 bg-ink px-5 py-10 text-cream/60 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl tracking-wide text-cream">
              Ethique Realty
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cognac-soft">
              आपका नैतिक साथी
            </p>
          </div>
          <p className="text-sm">
            <a href="/" className="hover:text-cognac-soft">
              English
            </a>
            {" / "}
            ethiquerealty.com / © 2026
          </p>
        </div>
      </footer>

      <WhatsAppFab label="WhatsApp" />
    </>
  );
}
