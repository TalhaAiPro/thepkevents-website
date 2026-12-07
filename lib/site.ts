/**
 * ============================================================================
 *  THE PK EVENTS — SAARA BUSINESS DATA ISI EK FILE MEIN HAI
 * ============================================================================
 *  Phone, prices, rent price, city, package list, FAQ, product text —
 *  sab yahan se edit karein. Website khud update ho jayegi.
 *
 *  ⚠️ YAAD RAKHEIN: Price ya rent change karein to /public/llms.txt bhi
 *     update kar dein (wo AI assistants ke liye plain text file hai).
 *
 *  Placeholder ki pehchaan: jo text "[" se shuru ho, wo placeholder hai.
 *  Placeholder JSON-LD (Google data) mein nahi jata.
 * ============================================================================
 */

/** Helper: kya ye value abhi tak placeholder hai? ("[" se shuru hone wala text) */
export const isPlaceholder = (value: string) => value.trim().startsWith("[");

/* ---------------------------------------------------------------------------
 * 1) BASIC BUSINESS INFO
 * ------------------------------------------------------------------------- */
export const site = {
  name: "The PK Events",
  domain: "thepkevents.com",
  url: "https://thepkevents.com",
  tagline: "Inflatable Mascot Costumes — Sale & Rent, Poore Pakistan Mein",
  description:
    "Factory direct imported, USA-standard inflatable mascot costumes. Sale Rs 75,000 se shuru, rent sirf Rs 15,000 poore Pakistan mein. Faisalabad office, bilty se all-Pakistan delivery. WhatsApp: 03396224168.",

  city: "Faisalabad",
  region: "Punjab",
  country: "Pakistan",
  countryCode: "PK",

  /**
   * ⚠️ PLACEHOLDER — Apna shop/office ka poora address yahan likhein.
   * Jab tak "[" se shuru hoga, website par address nahi dikhega
   * (sirf "Faisalabad, Punjab, Pakistan" dikhega) aur Google data mein bhi nahi jayega.
   */
  address: "[SHOP KA POORA ADDRESS YAHAN LIKHEIN, e.g. Shop #, Bazaar, Faisalabad]",

  /** Phone / WhatsApp — sirf yahi ek contact number poori site par use hota hai */
  phoneDisplay: "0339 6224168",
  phoneRaw: "03396224168",
  phoneE164: "+923396224168",
  whatsappNumber: "923396224168", // wa.me ke liye (bina + ke)

  /** Default WhatsApp message (jab koi specific product na ho) */
  defaultWhatsAppMessage:
    "Assalam o Alaikum, mujhe inflatable mascot costume ki detail chahiye (sale / rent).",

  /** Header/hero mein dikhne wali short lines */
  colorNote:
    "Har costume har available color mein mil jata hai. Bas photo, color aur size WhatsApp pe bhejein.",
  priceConfirmNote: "Price WhatsApp pe ek dafa confirm kar lein, fori jawab milega.",
  moreDesignsNote:
    "Doosre designs aur colors bhi available hain. Bas photo, color aur size bhejein, best price pe mil jayega.",
  paymentWarning:
    "Sirf official WhatsApp number (03396224168) pe diye gaye account pe payment karein.",

  /** Delivery cities (text ke liye). Ye list sirf example hai: delivery poore Pakistan mein hai. */
  deliveryCities: [
    "Faisalabad",
    "Lahore",
    "Karachi",
    "Islamabad",
    "Rawalpindi",
    "Multan",
    "Peshawar",
    "Quetta",
    "Sialkot",
    "Gujranwala",
    "Hyderabad",
    "Bahawalpur",
    "Sargodha",
    "Sahiwal",
    "Abbottabad",
  ],
};

/* ---------------------------------------------------------------------------
 * 2) PRICES (PKR) — Sale sizes + Rent
 * ------------------------------------------------------------------------- */
export type SizeOption = {
  id: string;
  meters: string; // e.g. "2 meter"
  feet: string; // e.g. "6.6 feet"
  label: string; // e.g. "2 meter (6.6 feet)"
  salePrice: number; // PKR
  popular?: boolean;
  /** Home/cards par bara dikhana hai? (2 m aur 2.6 m = true) */
  prominent: boolean;
};

export const sizes: SizeOption[] = [
  {
    id: "2m",
    meters: "2 meter",
    feet: "6.6 feet",
    label: "2 meter (6.6 feet)",
    salePrice: 75000,
    prominent: true,
  },
  {
    id: "2-6m",
    meters: "2.6 meter",
    feet: "8.5 feet",
    label: "2.6 meter (8.5 feet)",
    salePrice: 85000,
    popular: true, // "Most Popular" badge
    prominent: true,
  },
  {
    id: "3m",
    meters: "3 meter",
    feet: "9.8 feet",
    label: "3 meter (9.8 feet)",
    salePrice: 100000,
    prominent: false,
  },
];

/** Sab sale prices ke sath ye included hai */
export const batteryNote = "Lithium battery ke sath, 2+ ghante battery backup";

export const rent = {
  /** Rent price — kisi bhi costume ka, poore Pakistan mein */
  price: 15000,
  /**
   * ⚠️ PLACEHOLDER — Rent ki muddat likhein (e.g. "per event" ya "per day").
   * Ye price ke saath dikhta hai. Deposit/terms yahan add na karein jab tak confirm na hon.
   */
  rentUnitLabel: "[RENT KI MUDDAT YAHAN LIKHEIN, e.g. per event / per day]",
  headline: "Rent sirf Rs 15,000, poore Pakistan mein, kisi bhi costume ka.",
};

/**
 * Package mein kya milta hai.
 * ⚠️ CONFIRM KAREIN: Ye default list hai. Apne actual package ke mutabiq
 *    items add/remove kar lein, phir is comment ko hata dein.
 */
export const packageIncludes: string[] = [
  "Inflatable costume",
  "Lithium battery (2+ ghante backup)",
  "Fan (blower)",
  "Charger",
  "Carry bag",
];

/* ---------------------------------------------------------------------------
 * 3) IMAGES — sirf ye 3 images use hoti hain (/public/images/)
 *    Image badalni ho: same naam se file replace karein, ya yahan path badlein.
 *    width/height = aap ki photo ka ratio (portrait 4:5 default).
 * ------------------------------------------------------------------------- */
export const images = {
  gorilla: { src: "/images/gorilla.jpg", width: 960, height: 1200 },
  polarBear: { src: "/images/polar-bear.jpg", width: 960, height: 1200 },
  panda: { src: "/images/panda.jpg", width: 960, height: 1200 },
} as const;

/* ---------------------------------------------------------------------------
 * 4) PRODUCTS — sirf 3 products
 * ------------------------------------------------------------------------- */
export type FaqItem = { q: string; a: string };

export type Product = {
  slug: "gorilla" | "polar-bear" | "panda";
  name: string;
  shortName: string; // WhatsApp message mein use hota hai
  color: string;
  image: { src: string; width: number; height: number };
  imageAlt: string;
  /** Card par chhoti line */
  cardLine: string;
  /** Product page intro paragraph */
  intro: string;
  /** Kahan use hota hai */
  useCases: string[];
  /** Product page FAQ */
  faq: FaqItem[];
  /** SEO */
  seoTitle: string;
  seoDescription: string;
};

const rentPriceText = "Rs 15,000";

export const products: Product[] = [
  {
    slug: "gorilla",
    name: "Black Gorilla Inflatable Mascot Costume",
    shortName: "Black Gorilla",
    color: "Black",
    image: images.gorilla,
    imageAlt: "Black Gorilla inflatable mascot costume — The PK Events, Faisalabad",
    cardLine: "Bara, mazboot aur door se nazar aane wala — shop opening ka favourite.",
    intro:
      "Black Gorilla inflatable mascot costume event mein sab ki nazar apni taraf kheench leta hai. Ye factory direct import hai, USA-standard material, andar fan aur lithium battery ke sath jo 2+ ghante backup deti hai. Shop opening, brand promotion, road show aur birthday ke liye bohat popular hai.",
    useCases: [
      "Shop / showroom opening",
      "Brand promotion aur road show",
      "Birthday aur kids party",
      "Mall activation",
      "School events",
      "Wedding / mehndi entry",
    ],
    faq: [
      {
        q: "Black Gorilla inflatable costume ki price kya hai?",
        a: "2 meter (6.6 feet) Rs 75,000, 2.6 meter (8.5 feet) Rs 85,000 aur 3 meter (9.8 feet) Rs 1,00,000. Lithium battery ke sath, 2+ ghante backup.",
      },
      {
        q: "Gorilla costume rent par mil sakta hai?",
        a: `Ji haan. Rent sirf ${rentPriceText} hai, poore Pakistan mein. WhatsApp pe costume ki photo, date aur city bhejein.`,
      },
      {
        q: "Kya Gorilla doosre color mein bhi mil sakta hai?",
        a: "Ji haan, har costume har available color mein mil jata hai. Photo, color aur size WhatsApp pe bhejein.",
      },
    ],
    seoTitle: "Black Gorilla Inflatable Mascot Costume Price in Pakistan",
    seoDescription:
      "Black Gorilla inflatable mascot costume: 2 m (6.6 ft) Rs 75,000, 2.6 m (8.5 ft) Rs 85,000, 3 m (9.8 ft) Rs 1,00,000. Rent Rs 15,000 poore Pakistan mein. WhatsApp 03396224168.",
  },
  {
    slug: "polar-bear",
    name: "White Polar Bear Inflatable Mascot Costume",
    shortName: "White Polar Bear",
    color: "White",
    image: images.polarBear,
    imageAlt: "White Polar Bear inflatable mascot costume — The PK Events, Faisalabad",
    cardLine: "Saaf, safed aur cute — bachon aur family events ke liye best.",
    intro:
      "White Polar Bear inflatable mascot costume bachon aur family events mein khaas taur par pasand kiya jata hai. Saaf white look photos aur videos mein bohat acha aata hai. Factory direct import, USA-standard quality, fan aur lithium battery ke sath 2+ ghante backup.",
    useCases: [
      "Birthday aur kids party",
      "Christmas aur New Year events",
      "School functions",
      "Mall aur winter promotions",
      "Shop opening",
      "Photo booth / family events",
    ],
    faq: [
      {
        q: "White Polar Bear inflatable costume ki price kya hai?",
        a: "2 meter (6.6 feet) Rs 75,000, 2.6 meter (8.5 feet) Rs 85,000 aur 3 meter (9.8 feet) Rs 1,00,000. Lithium battery ke sath, 2+ ghante backup.",
      },
      {
        q: "Polar Bear costume rent par kitne ka hai?",
        a: `Rent sirf ${rentPriceText} hai, poore Pakistan mein. WhatsApp pe photo, date aur city bhejein.`,
      },
      {
        q: "Kya ye costume doosre color mein mil sakta hai?",
        a: "Ji haan, har costume har available color mein mil jata hai. Photo, color aur size WhatsApp pe bhejein.",
      },
    ],
    seoTitle: "White Polar Bear Inflatable Mascot Costume Price in Pakistan",
    seoDescription:
      "White Polar Bear inflatable mascot costume: 2 m (6.6 ft) Rs 75,000, 2.6 m (8.5 ft) Rs 85,000, 3 m (9.8 ft) Rs 1,00,000. Rent Rs 15,000 poore Pakistan mein. WhatsApp 03396224168.",
  },
  {
    slug: "panda",
    name: "Black & White Giant Panda Inflatable Mascot Costume",
    shortName: "Giant Panda",
    color: "Black & White",
    image: images.panda,
    imageAlt: "Black and White Giant Panda inflatable mascot costume — The PK Events, Faisalabad",
    cardLine: "Friendly aur funny — har umar ke log pasand karte hain.",
    intro:
      "Giant Panda inflatable mascot costume apne black & white look ki wajah se har event mein smile le aata hai. Birthday, school event, brand activation ya shop opening — har jagah fit. Factory direct import, USA-standard material, fan aur lithium battery ke sath 2+ ghante backup.",
    useCases: [
      "Birthday aur kids party",
      "Brand activation aur promotion",
      "Shop / restaurant opening",
      "School aur college events",
      "Wedding / mehndi fun entry",
      "Mall events",
    ],
    faq: [
      {
        q: "Giant Panda inflatable costume ki price kya hai?",
        a: "2 meter (6.6 feet) Rs 75,000, 2.6 meter (8.5 feet) Rs 85,000 aur 3 meter (9.8 feet) Rs 1,00,000. Lithium battery ke sath, 2+ ghante backup.",
      },
      {
        q: "Panda costume rent par mil jata hai?",
        a: `Ji haan. Rent sirf ${rentPriceText} hai, poore Pakistan mein. WhatsApp pe photo, date aur city bhejein.`,
      },
      {
        q: "Kya Panda doosre color mein mil sakta hai?",
        a: "Ji haan, har costume har available color mein mil jata hai. Photo, color aur size WhatsApp pe bhejein.",
      },
    ],
    seoTitle: "Giant Panda Inflatable Mascot Costume Price in Pakistan",
    seoDescription:
      "Black & White Giant Panda inflatable mascot costume: 2 m (6.6 ft) Rs 75,000, 2.6 m (8.5 ft) Rs 85,000, 3 m (9.8 ft) Rs 1,00,000. Rent Rs 15,000 poore Pakistan mein. WhatsApp 03396224168.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/* ---------------------------------------------------------------------------
 * 5) 100+ DESIGNS — plain text chips (generic names only, koi copyrighted character nahi)
 * ------------------------------------------------------------------------- */
export const designNames: string[] = [
  "Gorilla",
  "Giant Panda",
  "Polar Bear",
  "Teddy Bear",
  "Brown Bear",
  "Dinosaur",
  "T-Rex",
  "Unicorn",
  "Lion",
  "Tiger",
  "Kangaroo",
  "Penguin",
  "Dog",
  "Cat",
  "Cow",
  "Buffalo",
  "Monkey",
  "Giraffe",
  "Elephant",
  "Zebra",
  "Horse",
  "Camel",
  "Rabbit / Bunny",
  "Fox",
  "Wolf",
  "Deer",
  "Goat",
  "Sheep",
  "Chicken",
  "Duck",
  "Parrot",
  "Owl",
  "Frog",
  "Crocodile",
  "Shark",
  "Hippo",
  "Rhino",
  "Koala",
  "Mouse",
  "Squirrel",
  "Pig",
  "Dragon",
  "Santa Claus",
  "Snowman",
  "Christmas Tree",
  "Alien",
  "Robot",
  "Astronaut",
  "Clown",
  "Chef",
  "Burger Mascot",
  "Pizza Mascot",
  "Ice Cream Mascot",
  "Bottle Mascot",
  "Custom Brand Mascot",
];

/* ---------------------------------------------------------------------------
 * 6) FAQ — Home page + /rent + JSON-LD. Jawab chhote, seedhe aur sach.
 * ------------------------------------------------------------------------- */
export const faqs: FaqItem[] = [
  {
    q: "Inflatable mascot costume ki price kya hai Pakistan mein?",
    a: "The PK Events par sale price: 2 meter (6.6 feet) Rs 75,000, 2.6 meter (8.5 feet) Rs 85,000 aur 3 meter (9.8 feet) Rs 1,00,000. Har price lithium battery ke sath hai (2+ ghante backup). Price WhatsApp pe ek dafa confirm kar lein.",
  },
  {
    q: "Mascot costume rent par kitne ka milta hai?",
    a: "Rent sirf Rs 15,000 hai, poore Pakistan mein, kisi bhi costume ka. Rent ki muddat aur booking WhatsApp (03396224168) pe confirm karein.",
  },
  {
    q: "Kaun se sizes available hain?",
    a: "Teen sizes: 2 meter (6.6 feet), 2.6 meter (8.5 feet) aur 3 meter (9.8 feet). 2.6 meter (8.5 feet) sab se zyada popular hai.",
  },
  {
    q: "Battery backup kitna hai?",
    a: "Costume ke sath lithium battery milti hai jo 2+ ghante backup deti hai.",
  },
  {
    q: "Kya har costume har color mein mil jata hai?",
    a: "Ji haan. Har costume har available color mein mil jata hai. Bas photo, color aur size WhatsApp pe bhejein.",
  },
  {
    q: "Delivery kahan kahan hoti hai?",
    a: "Main office Faisalabad mein hai. Delivery poore Pakistan mein bilty ke zariye hoti hai — Lahore, Karachi, Islamabad, Rawalpindi, Multan, Peshawar aur baqi sab cities.",
  },
  {
    q: "Payment ka tareeqa kya hai?",
    a: "In-stock costume: pehle live video call pe quality check karein, phir 100% payment, phir bilty se costume bhej diya jata hai. Import order: air cargo se takreeban 10 se 15 din, 50% advance aur baqi 50% costume aane ke baad.",
  },
  {
    q: "Payment kis account mein karein?",
    a: "Account details sirf official WhatsApp number 03396224168 pe share ki jati hain. Website par koi bank account number nahi diya gaya. Sirf official WhatsApp number pe diye gaye account pe payment karein.",
  },
  {
    q: "Kya main Faisalabad aa kar costume dekh sakta hoon?",
    a: "Ji haan, aap Faisalabad aa kar dekh sakte hain. Ya ghar baithe live video call pe quality check kar ke bilty se mangwa sakte hain.",
  },
  {
    q: "Order kaise karein?",
    a: "Jo costume chahiye uski photo, size aur color WhatsApp (03396224168) pe bhejein. Price aur availability ka fori jawab milega.",
  },
  {
    q: "Package mein kya kya milta hai?",
    a: `Package mein: ${packageIncludes.join(", ")}. Final package WhatsApp pe confirm kar lein.`,
  },
];

/** /rent page ke liye extra FAQ */
export const rentFaqs: FaqItem[] = [
  {
    q: "Rent par costume kis city mein milta hai?",
    a: "Rent poore Pakistan mein available hai, hamare vendors ke zariye. WhatsApp pe apni city aur event ki date bhejein.",
  },
  {
    q: "Rent kitne ka hai?",
    a: "Rent sirf Rs 15,000 hai, kisi bhi costume ka, poore Pakistan mein.",
  },
  {
    q: "Rent booking kaise hoti hai?",
    a: "WhatsApp (03396224168) pe costume ki photo, event ki date aur city bhejein. Availability aur baqi details fori bata di jati hain.",
  },
  {
    q: "Kya rent par bhi har color mil jata hai?",
    a: "Availability city aur date par depend karti hai. Photo, color aur date WhatsApp pe bhejein, fori confirm ho jayega.",
  },
];

/* ---------------------------------------------------------------------------
 * 7) REVIEWS & VIDEOS — abhi khaali. Asli reviews/videos milne par yahan add karein.
 *    ⚠️ Kabhi fake review na likhein.
 *    Example:
 *    { name: "Customer ka naam", city: "Lahore", text: "Asli review text", date: "2026-12-01" }
 * ------------------------------------------------------------------------- */
export type Review = { name: string; city: string; text: string; date: string };
export const reviews: Review[] = [];

/**
 * Videos: apni video (MP4) /public/videos/ mein rakhein aur yahan add karein.
 * Example: { title: "Gorilla costume shop opening Lahore", src: "/videos/gorilla-lahore.mp4" }
 */
export type VideoItem = { title: string; src: string };
export const videos: VideoItem[] = [];

/* ---------------------------------------------------------------------------
 * 8) NAVIGATION
 * ------------------------------------------------------------------------- */
export const navLinks = [
  { href: "/costumes", label: "Costumes" },
  { href: "/rent", label: "Rent Rs 15,000" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];
