import Image from "next/image";
import Link from "next/link";
import Section from "@/components/Section";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import FAQ from "@/components/FAQ";
import PhotoRequest from "@/components/sections/PhotoRequest";
import HowItWorks from "@/components/sections/HowItWorks";
import SaleVsRent from "@/components/sections/SaleVsRent";
import Delivery from "@/components/sections/Delivery";
import DesignChips from "@/components/sections/DesignChips";
import PackageIncludes from "@/components/sections/PackageIncludes";
import Reviews from "@/components/sections/Reviews";
import Contact from "@/components/sections/Contact";
import { CheckIcon } from "@/components/Icons";
import { site, products, sizes, rent, faqs, images, batteryNote } from "@/lib/site";
import { formatPKR } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Inflatable Mascot Costume Price in Pakistan — Sale & Rent Rs 15,000 | The PK Events",
  description:
    "Inflatable mascot costumes Faisalabad se poore Pakistan mein. Sale: 2 m (6.6 ft) Rs 75,000, 2.6 m (8.5 ft) Rs 85,000, 3 m (9.8 ft) Rs 1,00,000. Rent sirf Rs 15,000. WhatsApp 03396224168.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const s2 = sizes[0];
  const s26 = sizes[1];
  const s3 = sizes[2];

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink via-ink-700 to-ink-600 text-white">
        {/* Decorative CSS shapes (koi image nahi) */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-2xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand/10 blur-2xl" />

        <div className="container-page relative grid items-center gap-8 py-10 sm:py-14 md:grid-cols-2">
          <div className="animate-fade-up">
            <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-brand">
              Factory direct import · {site.city} · All Pakistan
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Inflatable Mascot Costumes — <span className="text-brand">Sale &amp; Rent</span>, poore Pakistan mein
            </h1>
            <p className="mt-4 text-lg text-ink-100">
              USA-standard quality, {batteryNote.toLowerCase()}. {site.colorNote}
            </p>

            {/* Price highlights */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-4 text-ink">
                <p className="text-xs font-bold uppercase text-ink-600">Sale</p>
                <p className="text-2xl font-extrabold">{formatPKR(s2.salePrice)}</p>
                <p className="text-sm text-ink-600">{s2.label}</p>
                <p className="mt-2 text-lg font-extrabold">{formatPKR(s26.salePrice)}</p>
                <p className="text-sm text-ink-600">
                  {s26.label} <span className="font-bold text-brand-700">· Most Popular</span>
                </p>
                <p className="mt-2 text-sm">
                  {s3.label}: <strong className="whitespace-nowrap">{formatPKR(s3.salePrice)}</strong>
                </p>
              </div>
              <div className="flex flex-col rounded-2xl bg-brand p-4 text-ink">
                <p className="text-xs font-bold uppercase">Rent</p>
                <p className="text-2xl font-extrabold">{formatPKR(rent.price)}</p>
                <p className="text-sm">{rent.rentUnitLabel}</p>
                <p className="mt-auto pt-2 text-sm font-semibold">Poore Pakistan mein, kisi bhi costume ka.</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-ink-100">{site.priceConfirmNote}</p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton size="lg" label="WhatsApp karein" />
              <CallButton size="lg" variant="light" label="Call" showNumber />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-md">
            <div className="overflow-hidden rounded-3xl bg-gradient-to-b from-brand-100 to-cream shadow-2xl ring-4 ring-brand/40">
              <Image
                src={images.gorilla.src}
                width={images.gorilla.width}
                height={images.gorilla.height}
                alt="Black Gorilla inflatable mascot costume — The PK Events, Faisalabad"
                priority
                sizes="(min-width: 768px) 448px, 90vw"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>
            <p className="absolute -bottom-3 left-1/2 w-max -translate-x-1/2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-lg">
              Rent sirf {formatPKR(rent.price)} · Sale {formatPKR(s2.salePrice)} se
            </p>
          </div>
        </div>
      </section>

      {/* Quick trust strip */}
      <div className="border-b border-ink-100 bg-cream">
        <ul className="container-page grid grid-cols-2 gap-x-4 gap-y-2 py-4 text-sm font-semibold sm:grid-cols-4">
          {["Factory direct import", "2+ ghante battery backup", "Video call pe quality check", "Bilty se all Pakistan"].map(
            (t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckIcon className="h-5 w-5 shrink-0 text-wa" /> {t}
              </li>
            ),
          )}
        </ul>
      </div>

      {/* ================= PRODUCTS ================= */}
      <Section
        id="costumes"
        tone="white"
        eyebrow="Hamare costumes"
        title="Inflatable mascot costumes — price aur sizes"
        intro={<p>Teeno costumes 3 sizes mein. Sale price neeche, rent sirf {formatPKR(rent.price)} har costume ka.</p>}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <p className="mt-6 rounded-2xl bg-cream p-4 text-center font-semibold">{site.moreDesignsNote}</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <PackageIncludes />
          <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
            <h3 className="text-lg font-extrabold">Har color available</h3>
            <p className="mt-2 text-ink-600">{site.colorNote}</p>
            <div className="mt-4">
              <Link href="/costumes" className="font-semibold text-ink underline underline-offset-4 hover:text-brand-700">
                Poora catalog (100+ designs) dekhein →
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <PhotoRequest />
      <HowItWorks />
      <SaleVsRent />
      <Delivery />
      <DesignChips />
      <Reviews />

      <Section
        id="faq"
        tone="cream"
        eyebrow="FAQ"
        title="Aam sawalat (FAQ)"
        intro={<p>Price, rent, size, battery, delivery aur payment — chhote aur seedhe jawab.</p>}
        center
      >
        <FAQ items={faqs} />
      </Section>

      <Contact />
    </>
  );
}
