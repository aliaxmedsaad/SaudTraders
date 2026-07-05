/**
 * Centralized bilingual content for the Saud Traders website.
 *
 * Every user-facing string lives here with an English (`en`) and Urdu (`ur`)
 * version. The Urdu tree is typed against the English tree, so a missing
 * translation is a compile-time error.
 */

export type Lang = "en" | "ur";

// TODO: Placeholder WhatsApp number. Must be replaced with the real number before production.
export const WHATSAPP_DISPLAY = "+92 300 1234567";
const WHATSAPP_NUMBER = "923001234567";

const URDU_GREETING =
  "السلام علیکم سعود ٹریڈرز، مجھے ٹیکسٹائل ڈائز کی کوٹیشن درکار ہے۔";

/** Language-appropriate pre-filled WhatsApp chat links. */
export const WHATSAPP_LINKS: Record<Lang, string> = {
  en: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Saud%20Traders%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20textile%20dyes.`,
  ur: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(URDU_GREETING)}`,
};

const en = {
  brand: {
    name: "Saud Traders",
    logoAlt: "Saud Traders logo",
  },
  nav: {
    home: "Home",
    dyes: "Dye Range",
    industries: "Industries",
    process: "Quote Process",
    quality: "Quality",
    about: "About",
    contact: "Contact",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
  },
  langToggle: {
    label: "Switch language",
    english: "English",
    urdu: "اردو",
  },
  whatsapp: {
    header: "WhatsApp Quote",
    floating: "Chat with Saud Traders on WhatsApp",
  },
  hero: {
    badge: "B2B Textile Dye Importer • Exporter • Distributor",
    headline: "Premium Textile Dyes",
    headlineAccent: "for Industry",
    sub: "Saud Traders supplies dependable textile dyes to textile mills, garment factories, dyeing units, exporters, wholesalers and fabric processors across Pakistan — with selected international supply available.",
    ctaPrimary: "Request Quote on WhatsApp",
    ctaSecondary: "Explore Dye Range",
    roles: ["Importer", "Exporter", "Distributor", "Sourcing Partner"],
  },
  benefits: {
    eyebrow: "Why Saud Traders",
    title: "Built for Industrial Buyers",
    sub: "A trading partner made for procurement teams — clear communication, dependable sourcing and colour supply that keeps production moving.",
    cards: [
      {
        title: "Reliable Dye Sourcing for Industrial Buyers",
        body: "We source textile dyes through established supplier relationships in Pakistan and selected international markets, so your plant gets the colours it needs, when it needs them.",
      },
      {
        title: "Premium Colour Supply Built Around Your Needs",
        body: "From reactive to disperse, acid, vat, sulphur and pigment ranges — tell us your shade, substrate and quantity, and we shape the supply around your production plan.",
      },
      {
        title: "Fast WhatsApp Quotes, Clear Supply Support",
        body: "No long forms. Message us on WhatsApp with your requirement and receive a clear quote covering quantity, packing and delivery details.",
      },
    ],
  },
  dyeRange: {
    eyebrow: "Products",
    title: "Our Dye Range",
    sub: "Core industrial dye classes supplied for textile applications. Share your shade card or requirement for availability and pricing.",
    items: [
      {
        name: "Reactive Dyes",
        use: "Cotton, viscose & cellulosic fibres",
        desc: "Widely used for cotton knits and wovens where bright shades and good wet fastness are required.",
      },
      {
        name: "Disperse Dyes",
        use: "Polyester & synthetic fibres",
        desc: "The standard choice for polyester dyeing and printing across apparel and home-textile production.",
      },
      {
        name: "Acid Dyes",
        use: "Wool, silk & nylon",
        desc: "Used on protein and polyamide fibres where levelness and depth of shade matter.",
      },
      {
        name: "Vat Dyes",
        use: "High-fastness cellulosic dyeing",
        desc: "Preferred for workwear, uniforms and applications demanding strong wash and light fastness.",
      },
      {
        name: "Sulphur Dyes",
        use: "Deep, economical dark shades",
        desc: "An economical route to deep blacks, blues and browns on cotton, including denim applications.",
      },
      {
        name: "Pigment Emulsions",
        use: "Printing & padding applications",
        desc: "Versatile colour systems for textile printing and pad application across fibre types.",
      },
    ],
    note: "Availability varies by shade and quantity — message us on WhatsApp for current stock.",
  },
  industries: {
    eyebrow: "Who We Serve",
    title: "Industries We Serve",
    sub: "Procurement-ready dye supply for colour-critical operations across Pakistan, with selected international customers.",
    items: [
      {
        name: "Textile Mills",
        desc: "Volume dye supply for spinning-to-finishing operations, with dependable repeat orders.",
      },
      {
        name: "Garment Factories",
        desc: "Shade-matched colour supply supporting garment dyeing and washing programmes.",
      },
      {
        name: "Dyeing Units",
        desc: "Dependable dye classes for commission dyeing houses running daily production.",
      },
      {
        name: "Exporters",
        desc: "Supply planning aligned with export order timelines and buyer shade requirements.",
      },
      {
        name: "Wholesalers",
        desc: "Trade quantities and repeat availability for dye wholesalers and distributors.",
      },
      {
        name: "Fabric Processors",
        desc: "Dye supply for fabric processing and finishing lines, matched to your production specification.",
      },
    ],
  },
  process: {
    eyebrow: "How It Works",
    title: "Get a Quote in Four Simple Steps",
    sub: "Designed for busy procurement teams — no forms, no waiting rooms.",
    steps: [
      {
        title: "Send a Message on WhatsApp",
        desc: "Start the conversation with a simple hello — no registration needed.",
      },
      {
        title: "Share Your Requirement",
        desc: "Tell us the dye type, shade, quantity and application.",
      },
      {
        title: "Receive Your Quote",
        desc: "Get clear pricing along with packing and delivery details.",
      },
      {
        title: "Confirm Your Order",
        desc: "Approve the quote and we arrange supply and dispatch.",
      },
    ],
    cta: "Start on WhatsApp",
  },
  quality: {
    eyebrow: "Our Commitment",
    title: "Consistent Colour. Reliable Supply. Trusted Sourcing.",
    sub: "As a sourcing and trading partner, our job is simple: keep your colour supply consistent and your production on schedule.",
    pillars: [
      {
        title: "Established Supply Relationships",
        desc: "We work with known dye producers and suppliers in Pakistan and selected international markets.",
      },
      {
        title: "Availability You Can Plan Around",
        desc: "Clear stock and lead-time communication, so procurement can plan production with confidence.",
      },
      {
        title: "Straightforward Trading",
        desc: "Honest answers on price, quantity and delivery — before and after your order.",
      },
    ],
  },
  about: {
    eyebrow: "Who We Are",
    title: "About Saud Traders",
    p1: "Saud Traders is a Pakistan-based B2B trading company focused on textile dyes. We import, export, distribute and source industrial dye ranges for colour-critical businesses.",
    p2: "Our customers include textile mills, garment factories, dyeing units, exporters, wholesalers and fabric processors. Supply is centred on Pakistan, with selected international customers served on request.",
    facts: [
      "Based in Pakistan",
      "B2B industrial focus",
      "Import • Export • Distribution",
      "Selected international supply",
    ],
  },
  contact: {
    eyebrow: "Get In Touch",
    title: "Request Textile Dye Pricing",
    sub: "Message us on WhatsApp with the details below, and our team will respond with a clear quote.",
    checklistLabel: "Include in your message:",
    checklist: [
      "Dye type (e.g. reactive, disperse)",
      "Shade or colour reference",
      "Required quantity",
      "Application, fabric or end use",
    ],
    numberLabel: "WhatsApp",
    cta: "Chat on WhatsApp",
  },
  footer: {
    tagline: "Pakistan-based B2B importer, exporter, distributor and sourcing partner for premium textile dyes.",
    linksLabel: "Quick Links",
    contactLabel: "Contact",
    cta: "WhatsApp Us",
    rights: "All rights reserved.",
  },
};

const ur: typeof en = {
  brand: {
    name: "سعود ٹریڈرز",
    logoAlt: "سعود ٹریڈرز کا لوگو",
  },
  nav: {
    home: "ہوم",
    dyes: "ڈائی رینج",
    industries: "صنعتیں",
    process: "کوٹیشن کا طریقہ",
    quality: "معیار",
    about: "ہمارے بارے میں",
    contact: "رابطہ",
    menuOpen: "نیویگیشن مینیو کھولیں",
    menuClose: "نیویگیشن مینیو بند کریں",
    mainLabel: "مرکزی نیویگیشن",
    mobileLabel: "موبائل نیویگیشن",
  },
  langToggle: {
    label: "زبان تبدیل کریں",
    english: "English",
    urdu: "اردو",
  },
  whatsapp: {
    header: "واٹس ایپ کوٹیشن",
    floating: "سعود ٹریڈرز سے واٹس ایپ پر رابطہ کریں",
  },
  hero: {
    badge: "بی ٹو بی ٹیکسٹائل ڈائی امپورٹر • ایکسپورٹر • ڈسٹری بیوٹر",
    headline: "صنعتی خریداروں کے لیے",
    headlineAccent: "پریمیم ٹیکسٹائل ڈائز",
    sub: "سعود ٹریڈرز پاکستان بھر میں ٹیکسٹائل ملز، گارمنٹ فیکٹریوں، ڈائینگ یونٹس، ایکسپورٹرز، ہول سیلرز اور فیبرک پروسیسرز کو قابلِ اعتماد ٹیکسٹائل ڈائز فراہم کرتا ہے، جبکہ منتخب بین الاقوامی سپلائی بھی دستیاب ہے۔",
    ctaPrimary: "واٹس ایپ پر کوٹیشن حاصل کریں",
    ctaSecondary: "ڈائی رینج دیکھیں",
    roles: ["امپورٹر", "ایکسپورٹر", "ڈسٹری بیوٹر", "سورسنگ پارٹنر"],
  },
  benefits: {
    eyebrow: "سعود ٹریڈرز کیوں",
    title: "صنعتی خریداروں کے لیے تیار",
    sub: "پروکیورمنٹ ٹیموں کے لیے بنایا گیا تجارتی پارٹنر — واضح رابطہ، قابلِ اعتماد سورسنگ اور ایسی کلر سپلائی جو پروڈکشن کو رواں رکھے۔",
    cards: [
      {
        title: "صنعتی خریداروں کے لیے قابلِ اعتماد ڈائی سورسنگ",
        body: "ہم پاکستان اور منتخب بین الاقوامی منڈیوں میں قائم سپلائر تعلقات کے ذریعے ٹیکسٹائل ڈائز حاصل کرتے ہیں، تاکہ آپ کے پلانٹ کو مطلوبہ رنگ بروقت مل سکیں۔",
      },
      {
        title: "آپ کی ضروریات کے مطابق پریمیم کلر سپلائی",
        body: "ری ایکٹو سے لے کر ڈسپرس، ایسڈ، ویٹ، سلفر اور پگمنٹ رینج تک — ہمیں اپنا شیڈ، فیبرک اور مقدار بتائیں، ہم سپلائی آپ کے پروڈکشن پلان کے مطابق ترتیب دیتے ہیں۔",
      },
      {
        title: "واٹس ایپ پر فوری کوٹیشن، واضح سپلائی سپورٹ",
        body: "کوئی طویل فارم نہیں۔ اپنی ضرورت واٹس ایپ پر بھیجیں اور مقدار، پیکنگ اور ڈیلیوری کی تفصیلات کے ساتھ واضح کوٹیشن حاصل کریں۔",
      },
    ],
  },
  dyeRange: {
    eyebrow: "مصنوعات",
    title: "ہماری ڈائی رینج",
    sub: "ٹیکسٹائل ایپلی کیشنز کے لیے فراہم کی جانے والی بنیادی صنعتی ڈائی کلاسز۔ دستیابی اور قیمت کے لیے اپنا شیڈ کارڈ یا ضرورت شیئر کریں۔",
    items: [
      {
        name: "ری ایکٹو ڈائز",
        use: "کاٹن، وسکوز اور سیلولوزک فائبرز کے لیے",
        desc: "کاٹن نِٹس اور بُنے ہوئے کپڑوں کے لیے وسیع پیمانے پر استعمال، جہاں شوخ شیڈز اور اچھی ویٹ فاسٹنس درکار ہو۔",
      },
      {
        name: "ڈسپرس ڈائز",
        use: "پولی ایسٹر اور مصنوعی فائبرز کے لیے",
        desc: "ملبوسات اور ہوم ٹیکسٹائل پروڈکشن میں پولی ایسٹر کی ڈائینگ اور پرنٹنگ کے لیے معیاری انتخاب۔",
      },
      {
        name: "ایسڈ ڈائز",
        use: "اون، ریشم اور نائلون کے لیے",
        desc: "پروٹین اور پولی امائیڈ فائبرز کے لیے، جہاں یکساں رنگت اور شیڈ کی گہرائی اہم ہو۔",
      },
      {
        name: "ویٹ ڈائز",
        use: "اعلیٰ فاسٹنس سیلولوزک ڈائینگ کے لیے",
        desc: "ورک ویئر، یونیفارم اور ایسی ایپلی کیشنز کے لیے موزوں جہاں مضبوط واش اور لائٹ فاسٹنس درکار ہو۔",
      },
      {
        name: "سلفر ڈائز",
        use: "گہرے اور کفایتی ڈارک شیڈز کے لیے",
        desc: "کاٹن پر گہرے سیاہ، نیلے اور بھورے شیڈز کا کفایتی ذریعہ، بشمول ڈینم ایپلی کیشنز۔",
      },
      {
        name: "پگمنٹ ایمولشنز",
        use: "پرنٹنگ اور پیڈنگ ایپلی کیشنز کے لیے",
        desc: "مختلف فائبر اقسام پر ٹیکسٹائل پرنٹنگ اور پیڈ ایپلی کیشن کے لیے ہمہ گیر کلر سسٹمز۔",
      },
    ],
    note: "دستیابی شیڈ اور مقدار کے لحاظ سے مختلف ہو سکتی ہے — موجودہ اسٹاک کے لیے ہمیں واٹس ایپ پر پیغام بھیجیں۔",
  },
  industries: {
    eyebrow: "ہمارے صارفین",
    title: "ہم کن صنعتوں کو خدمات فراہم کرتے ہیں",
    sub: "پاکستان بھر میں رنگوں پر انحصار کرنے والے اداروں کے لیے صنعتی خریداری کے تقاضوں کے مطابق ڈائی سپلائی، اور منتخب بین الاقوامی صارفین کے لیے بھی۔",
    items: [
      {
        name: "ٹیکسٹائل ملز",
        desc: "اسپننگ سے فنشنگ تک کے یونٹس کے لیے بڑی مقدار میں ڈائی سپلائی، قابلِ اعتماد ریپیٹ آرڈرز کے ساتھ۔",
      },
      {
        name: "گارمنٹ فیکٹریاں",
        desc: "گارمنٹ ڈائینگ اور واشنگ پروگرامز کے لیے شیڈ کے مطابق کلر سپلائی۔",
      },
      {
        name: "ڈائینگ یونٹس",
        desc: "روزانہ پروڈکشن چلانے والے کمیشن ڈائینگ ہاؤسز کے لیے قابلِ اعتماد ڈائی کلاسز۔",
      },
      {
        name: "ایکسپورٹرز",
        desc: "ایکسپورٹ آرڈر کے شیڈول اور خریدار کے شیڈ تقاضوں سے ہم آہنگ سپلائی پلاننگ۔",
      },
      {
        name: "ہول سیلرز",
        desc: "ڈائی ہول سیلرز اور ڈسٹری بیوٹرز کے لیے تجارتی مقدار اور مسلسل دستیابی۔",
      },
      {
        name: "فیبرک پروسیسرز",
        desc: "فیبرک پروسیسنگ اور فنشنگ لائنز کے لیے ڈائی سپلائی، آپ کی پروڈکشن کی طے شدہ تفصیلات کے مطابق۔",
      },
    ],
  },
  process: {
    eyebrow: "طریقہ کار",
    title: "چار آسان مراحل میں کوٹیشن حاصل کریں",
    sub: "مصروف پروکیورمنٹ ٹیموں کے لیے — نہ فارم، نہ انتظار۔",
    steps: [
      {
        title: "واٹس ایپ پر پیغام بھیجیں",
        desc: "سادہ سے سلام سے آغاز کریں — کسی رجسٹریشن کی ضرورت نہیں۔",
      },
      {
        title: "اپنی ضرورت بتائیں",
        desc: "ڈائی کی قسم، شیڈ، مقدار اور ایپلی کیشن بتائیں۔",
      },
      {
        title: "اپنی کوٹیشن حاصل کریں",
        desc: "پیکنگ اور ڈیلیوری کی تفصیلات کے ساتھ واضح قیمت حاصل کریں۔",
      },
      {
        title: "اپنا آرڈر کنفرم کریں",
        desc: "کوٹیشن منظور کریں، ہم سپلائی اور ترسیل کا انتظام کرتے ہیں۔",
      },
    ],
    cta: "واٹس ایپ پر آغاز کریں",
  },
  quality: {
    eyebrow: "ہمارا عزم",
    title: "یکساں رنگ۔ مستحکم سپلائی۔ قابلِ اعتماد سورسنگ۔",
    sub: "بطور سورسنگ اور ٹریڈنگ پارٹنر ہمارا کام سادہ ہے: آپ کی کلر سپلائی کو یکساں اور آپ کی پروڈکشن کو شیڈول پر رکھنا۔",
    pillars: [
      {
        title: "قائم شدہ سپلائی تعلقات",
        desc: "ہم پاکستان اور منتخب بین الاقوامی منڈیوں میں معروف ڈائی پروڈیوسرز اور سپلائرز کے ساتھ کام کرتے ہیں۔",
      },
      {
        title: "ایسی دستیابی جس پر منصوبہ بندی ممکن ہو",
        desc: "اسٹاک اور لیڈ ٹائم پر واضح رابطہ، تاکہ پروکیورمنٹ اعتماد کے ساتھ پروڈکشن پلان کر سکے۔",
      },
      {
        title: "سیدھی اور شفاف تجارت",
        desc: "قیمت، مقدار اور ڈیلیوری پر دیانت دارانہ جواب — آرڈر سے پہلے بھی اور بعد میں بھی۔",
      },
    ],
  },
  about: {
    eyebrow: "ہمارا تعارف",
    title: "سعود ٹریڈرز کے بارے میں",
    p1: "سعود ٹریڈرز پاکستان میں قائم ایک بی ٹو بی تجارتی کمپنی ہے جس کی توجہ ٹیکسٹائل ڈائز پر ہے۔ ہم رنگوں پر انحصار کرنے والے کاروباروں کے لیے صنعتی ڈائی رینج امپورٹ، ایکسپورٹ، ڈسٹری بیوٹ اور سورس کرتے ہیں۔",
    p2: "ہمارے صارفین میں ٹیکسٹائل ملز، گارمنٹ فیکٹریاں، ڈائینگ یونٹس، ایکسپورٹرز، ہول سیلرز اور فیبرک پروسیسرز شامل ہیں۔ سپلائی کا مرکز پاکستان ہے، جبکہ درخواست پر منتخب بین الاقوامی صارفین کو بھی خدمات فراہم کی جاتی ہیں۔",
    facts: [
      "پاکستان میں قائم",
      "بی ٹو بی صنعتی توجہ",
      "امپورٹ • ایکسپورٹ • ڈسٹری بیوشن",
      "منتخب بین الاقوامی سپلائی",
    ],
  },
  contact: {
    eyebrow: "رابطہ کریں",
    title: "ٹیکسٹائل ڈائی کی قیمت معلوم کریں",
    sub: "نیچے دی گئی تفصیلات کے ساتھ ہمیں واٹس ایپ پر پیغام بھیجیں، ہماری ٹیم واضح کوٹیشن کے ساتھ جواب دے گی۔",
    checklistLabel: "اپنے پیغام میں شامل کریں:",
    checklist: [
      "ڈائی کی قسم (مثلاً ری ایکٹو، ڈسپرس)",
      "شیڈ یا کلر ریفرنس",
      "مطلوبہ مقدار",
      "ایپلی کیشن، فیبرک یا استعمال",
    ],
    numberLabel: "واٹس ایپ",
    cta: "واٹس ایپ پر بات کریں",
  },
  footer: {
    tagline: "پریمیم ٹیکسٹائل ڈائز کے لیے پاکستان میں قائم بی ٹو بی امپورٹر، ایکسپورٹر، ڈسٹری بیوٹر اور سورسنگ پارٹنر۔",
    linksLabel: "فوری لنکس",
    contactLabel: "رابطہ",
    cta: "ہمیں واٹس ایپ کریں",
    rights: "جملہ حقوق محفوظ ہیں۔",
  },
};

export const content: Record<Lang, typeof en> = { en, ur };

/** Shape of one language's content tree — what components consume via `t`. */
export type Content = typeof en;
