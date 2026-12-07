import type { Metadata } from "next";
import { site, sizes, rent, packageIncludes, isPlaceholder, images, type FaqItem, type Product } from "./site";
import { formatPKR } from "./format";

/* ============================================================================
 *  METADATA HELPER — har page ke liye title, description, canonical, OG, Twitter
 * ========================================================================== */
type MetaInput = {
  title: string;
  description: string;
  path: string; // e.g. "/rent"
  image?: { src: string; width: number; height: number; alt: string };
  type?: "website" | "article";
  absoluteTitle?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  absoluteTitle = false,
}: MetaInput): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const ogImage = image ?? {
    ...images.gorilla,
    alt: "Black Gorilla inflatable mascot costume — The PK Events",
  };
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: "en_PK",
      images: [{ url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: ogImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.src],
    },
  };
}

/* ============================================================================
 *  JSON-LD BUILDERS (schema.org) — koi sameAs / social link nahi
 * ========================================================================== */
const ORG_ID = `${site.url}/#business`;

export function localBusinessJsonLd() {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.countryCode,
  };
  if (!isPlaceholder(site.address)) address.streetAddress = site.address;

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Organization"],
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    image: `${site.url}${images.gorilla.src}`,
    description: `Factory direct imported inflatable mascot costumes. Sale: ${sizes
      .map((s) => `${s.label} ${formatPKR(s.salePrice)}`)
      .join(", ")} (lithium battery, 2+ hours backup). Rent: ${formatPKR(
      rent.price,
    )} for any costume, all over Pakistan. Main office Faisalabad, delivery all over Pakistan by bilty.`,
    telephone: site.phoneE164,
    priceRange: `${formatPKR(rent.price)} - ${formatPKR(Math.max(...sizes.map((s) => s.salePrice)))}`,
    currenciesAccepted: "PKR",
    address,
    areaServed: { "@type": "Country", name: "Pakistan" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneE164,
      contactType: "sales",
      areaServed: "PK",
      availableLanguage: ["Urdu", "English"],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en-PK",
    publisher: { "@id": ORG_ID },
  };
}

export function productJsonLd(product: Product) {
  const url = `${site.url}/costumes/${product.slug}`;
  const saleOffers = sizes.map((s) => ({
    "@type": "Offer",
    name: `${product.name} — ${s.label} (sale)`,
    price: s.salePrice,
    priceCurrency: "PKR",
    itemCondition: "https://schema.org/NewCondition",
    url,
    seller: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Pakistan" },
  }));
  const rentOffer = {
    "@type": "Offer",
    name: `${product.name} — rent (any size, all over Pakistan)`,
    price: rent.price,
    priceCurrency: "PKR",
    businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
    url: `${site.url}/rent`,
    seller: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Pakistan" },
  };

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    url,
    image: `${site.url}${product.image.src}`,
    color: product.color,
    category: "Inflatable Mascot Costume",
    description: `${product.name} (${product.color}). Sizes: ${sizes
      .map((s) => `${s.label} ${formatPKR(s.salePrice)}`)
      .join(", ")}. Lithium battery with 2+ hours backup. Rent ${formatPKR(
      rent.price,
    )} for any costume, all over Pakistan. Package: ${packageIncludes.join(", ")}. Available in every available color.`,
    offers: [...saleOffers, rentOffer],
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    mainEntityOfPage: `${site.url}${input.path}`,
    url: `${site.url}${input.path}`,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    image: `${site.url}${input.image}`,
    inLanguage: "en-PK",
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": ORG_ID, "@type": "Organization", name: site.name, url: site.url },
  };
}
