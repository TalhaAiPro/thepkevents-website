/**
 * BLOG ARTICLES — SEO/GEO guides.
 * Prices yahan lib/site.ts se aate hain, is liye price badalne par articles khud update ho jate hain.
 * Naya article add karna ho to `posts` array mein ek aur object add karein.
 */
import { sizes, rent, packageIncludes, site } from "./site";
import { formatPKR } from "./format";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "links"; items: { href: string; label: string }[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  datePublished: string; // YYYY-MM-DD
  dateModified: string;
  image: { src: string; width: number; height: number; alt: string };
  blocks: Block[];
};

const [s2, s26, s3] = sizes;
const R = formatPKR(rent.price);

export const posts: Post[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "inflatable-mascot-costume-price-in-pakistan-2026",
    title: "Inflatable Mascot Costume Price in Pakistan 2026",
    description: `2026 mein inflatable mascot costume ki price Pakistan mein: ${s2.label} ${formatPKR(s2.salePrice)}, ${s26.label} ${formatPKR(s26.salePrice)}, ${s3.label} ${formatPKR(s3.salePrice)}. Rent ${R}.`,
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    image: { src: "/images/gorilla.jpg", width: 960, height: 1200, alt: "Black Gorilla inflatable mascot costume" },
    blocks: [
      {
        type: "p",
        text: "Agar aap shop opening, birthday, brand promotion ya kisi event ke liye inflatable mascot costume lena chahte hain, to sab se pehla sawal hota hai: inflatable costume ki qeemat kya hai? Is guide mein hum The PK Events ki 2026 ki seedhi aur saaf price list share kar rahe hain, aur ye bhi batate hain ke price kin cheezon par depend karti hai.",
      },
      { type: "h2", text: "2026 Price List (Sale)" },
      {
        type: "p",
        text: "Hamare teen main sizes hain. Har price lithium battery ke sath hai jo 2+ ghante backup deti hai:",
      },
      {
        type: "ul",
        items: [
          `${s2.label}: ${formatPKR(s2.salePrice)}`,
          `${s26.label}: ${formatPKR(s26.salePrice)} — sab se zyada popular size`,
          `${s3.label}: ${formatPKR(s3.salePrice)}`,
        ],
      },
      {
        type: "p",
        text: `Ye prices Black Gorilla, White Polar Bear aur Black & White Giant Panda teeno costumes par lagu hain. Doosre designs ki price ke liye bas photo, color aur size WhatsApp (${site.phoneRaw}) pe bhejein. ${site.priceConfirmNote}`,
      },
      { type: "h2", text: "Rent ki price" },
      {
        type: "p",
        text: `Agar aap ko sirf ek ya do events ke liye costume chahiye, to khareedne ki zaroorat nahi. Rent sirf ${R} hai, poore Pakistan mein, kisi bhi costume ka. Rent hamare vendors ke zariye Lahore, Karachi, Islamabad, Faisalabad aur baqi cities mein available hai.`,
      },
      { type: "h2", text: "Price kin cheezon par depend karti hai?" },
      {
        type: "ul",
        items: [
          "Size: bara costume zyada material aur bara fan use karta hai, is liye 3 meter ki price zyada hai.",
          "Battery: lithium battery wale costume ko bijli ki zaroorat nahi, event mein aazadi se ghoom sakte hain.",
          "Material aur silai: achi fabric aur mazboot silai costume ko lamba chalati hai.",
          "Stock ya import: stock mein mojood costume jaldi mil jata hai; import order air cargo se takreeban 10 se 15 din leta hai.",
        ],
      },
      { type: "h2", text: "Package mein kya milta hai?" },
      {
        type: "p",
        text: `Standard package mein ye cheezein shamil hain: ${packageIncludes.join(", ")}. Order se pehle final package WhatsApp pe confirm kar lein.`,
      },
      { type: "h2", text: "Payment aur delivery ka tareeqa" },
      {
        type: "p",
        text: "In-stock costume ke liye aap pehle Faisalabad se live video call pe quality check karte hain. Tasalli ke baad 100% payment hoti hai aur costume bilty se aap ke shehar bhej diya jata hai. Import order mein 50% advance aur baqi 50% costume aane ke baad. Aap chahein to Faisalabad aa kar khud bhi dekh sakte hain.",
      },
      {
        type: "p",
        text: `Ahem: account details sirf official WhatsApp number ${site.phoneRaw} pe share ki jati hain. ${site.paymentWarning}`,
      },
      { type: "h2", text: "Kaunsa size lein?" },
      {
        type: "p",
        text: `Zyada tar customers ${s26.label} lete hain, kyun ke ye door se nazar aata hai aur phir bhi sambhalna aasan hai. Chhoti jagah ya bachon ki party ke liye ${s2.label} kaafi hai. Bare outdoor events aur road shows ke liye ${s3.label} behtar rehta hai.`,
      },
      {
        type: "links",
        items: [
          { href: "/costumes/gorilla", label: "Black Gorilla costume ki detail" },
          { href: "/costumes/polar-bear", label: "White Polar Bear costume ki detail" },
          { href: "/costumes/panda", label: "Giant Panda costume ki detail" },
          { href: "/rent", label: `Mascot costume on rent — ${R}` },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "mascot-costume-on-rent-in-pakistan",
    title: `Mascot Costume on Rent in Pakistan: ${R}`,
    description: `Mascot costume kiraye par chahiye? Rent sirf ${R}, poore Pakistan mein, kisi bhi costume ka. Booking ka tareeqa, use cases aur zaroori tips.`,
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    image: { src: "/images/panda.jpg", width: 960, height: 1200, alt: "Giant Panda inflatable mascot costume on rent" },
    blocks: [
      {
        type: "p",
        text: `Har event ke liye costume khareedna zaroori nahi. Agar aap ka ek birthday, shop opening ya wedding function hai, to mascot costume kiraye par lena sab se aasan aur kam kharch wala option hai. The PK Events par rent sirf ${R} hai — poore Pakistan mein, kisi bhi costume ka.`,
      },
      { type: "h2", text: "Rent kahan kahan available hai?" },
      {
        type: "p",
        text: "Hamara main office Faisalabad mein hai aur mukhtalif cities mein hamare vendors maujood hain. Is liye Lahore, Karachi, Islamabad, Rawalpindi, Multan, Peshawar, Sialkot, Gujranwala aur doosre shehron mein bhi rent ki booking ho sakti hai. Availability date aur city par depend karti hai, is liye jaldi booking behtar hai.",
      },
      { type: "h2", text: "Rent par costume kin events mein use hota hai?" },
      {
        type: "ul",
        items: [
          "Shop, showroom ya restaurant opening",
          "Birthday aur kids party",
          "Wedding aur mehndi ki fun entry",
          "Brand promotion, road show aur mall activation",
          "School aur college events",
          "Christmas aur New Year celebrations",
        ],
      },
      { type: "h2", text: "Booking kaise karein? (3 aasan steps)" },
      {
        type: "ul",
        items: [
          "Jo costume chahiye uski photo WhatsApp pe bhejein (Gorilla, Panda, Polar Bear ya koi aur design).",
          "Apne event ki date aur city batayein.",
          "Availability aur baqi details ka fori jawab milega, phir booking confirm.",
        ],
      },
      {
        type: "p",
        text: `WhatsApp aur call dono ke liye number ek hi hai: ${site.phoneRaw}. Rent ki muddat aur baqi terms booking ke waqt WhatsApp pe confirm kar lein.`,
      },
      { type: "h2", text: "Rent behtar hai ya khareedna?" },
      {
        type: "p",
        text: `Agar aap ko saal mein sirf ek do dafa costume chahiye, to rent behtar hai. Lekin agar aap event company chalate hain, shop ki regular promotion karte hain ya costume baar baar use karna hai, to khareedna zyada faida mand hai. Sale price ${s2.label} ke liye ${formatPKR(s2.salePrice)} se shuru hoti hai, aur ${s26.label} ${formatPKR(s26.salePrice)} ka hai.`,
      },
      { type: "h2", text: "Rent lete waqt in baaton ka khayal rakhein" },
      {
        type: "ul",
        items: [
          "Event se pehle battery poori charge kar lein — lithium battery 2+ ghante backup deti hai.",
          "Costume ko nukeeli cheezon aur aag se door rakhein.",
          "Pehnne wale ke sath ek helper rakhein, kyun ke bare costume mein side ka view kam hota hai.",
          "Outdoor event mein tez hawa ka khayal rakhein.",
        ],
      },
      { type: "h2", text: "Payment safety" },
      {
        type: "p",
        text: `Hamare account details sirf official WhatsApp number ${site.phoneRaw} pe diye jate hain. Kisi aur number ya message pe diye gaye account mein payment na karein. ${site.paymentWarning}`,
      },
      {
        type: "p",
        text: `Khulasa: mascot costume on rent in Pakistan — sirf ${R}, har city mein, kisi bhi costume ka. Photo, date aur city WhatsApp karein aur apna event yaadgaar banayein.`,
      },
      {
        type: "links",
        items: [
          { href: "/rent", label: "Rent page — poori detail" },
          { href: "/costumes", label: "100+ designs catalog" },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "inflatable-costume-kaise-chunein-guide",
    title: "Inflatable Costume Kaise Chunein: Size, Battery aur Quality Guide",
    description: `Inflatable mascot costume khareedne se pehle size (meter aur feet), battery backup aur quality kaise check karein — aasan guide. Rent ${R} se.`,
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    image: { src: "/images/polar-bear.jpg", width: 960, height: 1200, alt: "White Polar Bear inflatable mascot costume" },
    blocks: [
      {
        type: "p",
        text: "Inflatable mascot costume ek investment hai. Sahi size, achi battery aur mazboot quality chunne se costume zyada events chalta hai aur har jagah acha lagta hai. Ye guide aap ko seedhe tareeqe se batati hai ke kharidne se pehle kya check karna hai.",
      },
      { type: "h2", text: "1. Size: meter aur feet dono mein samjhein" },
      {
        type: "ul",
        items: [
          `${s2.label} — ${formatPKR(s2.salePrice)}: indoor events, bachon ki party aur chhoti jagah ke liye.`,
          `${s26.label} — ${formatPKR(s26.salePrice)}: sab se popular; door se nazar aata hai aur sambhalna aasan.`,
          `${s3.label} — ${formatPKR(s3.salePrice)}: bare outdoor events, road shows aur brand activations ke liye.`,
        ],
      },
      {
        type: "p",
        text: "Size chunte waqt jagah ki height (khaas taur par darwaze aur hall ki chhat), pehnne wale ka qad aur event indoor hai ya outdoor — ye teen cheezein zaroor sochein.",
      },
      { type: "h2", text: "2. Battery: backup kitna chahiye?" },
      {
        type: "p",
        text: "Inflatable costume ke andar ek fan hota hai jo hawa bhar kar costume ko khara rakhta hai. Ye fan battery se chalta hai. Hamare costumes lithium battery ke sath aate hain jo 2+ ghante backup deti hai. Lamba event ho to beech mein break rakhein ya extra battery ke baare mein WhatsApp pe pooch lein.",
      },
      { type: "h2", text: "3. Quality kaise check karein?" },
      {
        type: "ul",
        items: [
          "Silai (stitching): seams seedhi aur mazboot honi chahiye, dhaage latakte na hon.",
          "Fabric: hawa bharne ke baad costume poora aur barabar phoole, kahin se dheela na ho.",
          "Fan: aasani se chale aur hawa barabar de.",
          "Zip aur dekhne wali jaali (viewing window): saaf aur mazboot honi chahiye.",
          "Colors: print aur colors saaf aur bright hon.",
        ],
      },
      {
        type: "p",
        text: "The PK Events par aap ye sab live video call pe check kar sakte hain. Faisalabad se costume ko phula kar dikhaya jata hai, aur aap ki tasalli ke baad hi payment hoti hai. Chahein to Faisalabad aa kar khud bhi dekh sakte hain.",
      },
      { type: "h2", text: "4. Design aur color" },
      {
        type: "p",
        text: `Hamare paas factory direct link hai, is liye 100+ designs mangwaye ja sakte hain — gorilla, panda, polar bear, teddy bear, dinosaur, unicorn, lion, tiger, penguin, Santa Claus aur custom brand mascot tak. ${site.colorNote}`,
      },
      { type: "h2", text: "5. Khareedein ya rent par lein?" },
      {
        type: "p",
        text: `Agar costume saal mein ek do dafa chahiye to rent behtar hai — sirf ${R}, poore Pakistan mein, kisi bhi costume ka. Agar aap ka business hai ya baar baar events hote hain, to khareedna zyada faida mand rehta hai.`,
      },
      { type: "h2", text: "6. Payment safety" },
      {
        type: "p",
        text: `In-stock costume: video call check, phir 100% payment, phir bilty. Import order: air cargo se takreeban 10 se 15 din, 50% advance aur baqi 50% costume aane ke baad. ${site.paymentWarning}`,
      },
      {
        type: "links",
        items: [
          { href: "/costumes/gorilla", label: "Black Gorilla — sizes aur prices" },
          { href: "/costumes/panda", label: "Giant Panda — sizes aur prices" },
          { href: "/blog/inflatable-mascot-costume-price-in-pakistan-2026", label: "Price list 2026" },
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Reading time (approx.) */
export function readingMinutes(post: Post): number {
  const text = post.blocks
    .map((b) => (b.type === "p" || b.type === "h2" ? b.text : b.type === "ul" ? b.items.join(" ") : ""))
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
