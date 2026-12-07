import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Section from "@/components/Section";
import PriceTable from "@/components/PriceTable";
import Breadcrumbs from "@/components/Breadcrumbs";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import PackageIncludes from "@/components/sections/PackageIncludes";
import PaymentWarning from "@/components/sections/PaymentWarning";
import { CheckIcon } from "@/components/Icons";
import { RentPrice } from "@/components/PriceTag";
import { products, getProduct, sizes, rent, site, batteryNote } from "@/lib/site";
import { formatPKR, productMessage } from "@/lib/format";
import { buildMetadata, productJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/** Sirf 3 product pages build hote hain: /costumes/gorilla, /costumes/polar-bear, /costumes/panda */
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return buildMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/costumes/${product.slug}`,
    image: { ...product.image, alt: product.imageAlt },
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const popular = sizes.find((s) => s.popular);
  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Costumes", path: "/costumes" },
          { name: product.shortName, path: `/costumes/${product.slug}` },
        ]}
      />

      {/* ===== Product hero ===== */}
      <section className="py-8 sm:py-12">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-gradient-to-b from-brand-100 to-cream shadow-card">
            <Image
              src={product.image.src}
              width={product.image.width}
              height={product.image.height}
              alt={product.imageAlt}
              priority
              sizes="(min-width: 768px) 448px, 100vw"
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-brand-700">Color: {product.color}</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-ink-600">{product.intro}</p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {sizes
                .filter((s) => s.prominent)
                .map((s) => (
                  <div
                    key={s.id}
                    className={`rounded-2xl border-2 p-4 ${s.popular ? "border-brand bg-brand-50" : "border-ink-100"}`}
                  >
                    <p className="text-sm font-semibold text-ink-600">{s.label}</p>
                    <p className="text-2xl font-extrabold">{formatPKR(s.salePrice)}</p>
                    {s.popular && <p className="text-xs font-bold uppercase text-brand-700">Most Popular</p>}
                  </div>
                ))}
            </div>
            <p className="mt-3 text-sm">
              {sizes
                .filter((s) => !s.prominent)
                .map((s) => (
                  <span key={s.id}>
                    {s.label}: <strong>{formatPKR(s.salePrice)}</strong>
                  </span>
                ))}
            </p>
            <p className="mt-3 rounded-xl bg-ink px-4 py-3 text-white">
              <strong className="text-brand">Rent sirf {formatPKR(rent.price)}</strong>{" "}
              <span className="text-sm text-ink-100">{rent.rentUnitLabel}</span> — poore Pakistan mein.
            </p>
            <p className="mt-2 text-sm text-ink-600">
              {batteryNote}. {site.priceConfirmNote}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <WhatsAppButton
                size="lg"
                label="WhatsApp pe order"
                message={productMessage(product.shortName, popular?.label)}
                fullWidth
              />
              <CallButton size="lg" variant="outline" fullWidth />
            </div>
            <WhatsAppButton
              className="mt-3"
              size="sm"
              label="Rent ki booking"
              message={productMessage(product.shortName, undefined, true)}
            />
          </div>
        </div>
      </section>

      {/* ===== Prices table ===== */}
      <Section
        id="prices"
        tone="cream"
        title={`${product.shortName} costume — sizes aur prices`}
        intro={<p>Sale aur rent dono prices. Sizes meter aur feet mein.</p>}
      >
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <PriceTable productShortName={product.shortName} caption={`${product.name} sizes, sale price aur rent price`} />
          <div className="space-y-6">
            <PackageIncludes />
            <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
              <h3 className="text-lg font-extrabold">Color note</h3>
              <p className="mt-2 text-ink-600">{site.colorNote}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* ===== Use cases ===== */}
      <Section tone="white" title={`${product.shortName} costume kahan use hota hai?`}>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {product.useCases.map((u) => (
            <li key={u} className="flex items-center gap-3 rounded-xl border border-ink-100 bg-cream p-4 font-semibold">
              <CheckIcon className="h-5 w-5 shrink-0 text-wa" /> {u}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-ink-600">
          Rent par lena hai? <RentPrice /> — poore Pakistan mein.{" "}
          <Link href="/rent" className="font-semibold text-ink underline underline-offset-4">
            Rent ki detail
          </Link>
        </p>
      </Section>

      {/* ===== How to order ===== */}
      <Section tone="cream" title="Order kaise karein?">
        <ol className="grid gap-4 sm:grid-cols-3">
          {[
            "WhatsApp pe size aur color batayein (photo bhi bhej sakte hain).",
            "Live video call pe costume ki quality check karein, ya Faisalabad visit karein.",
            "In-stock: 100% payment ke baad bilty se delivery. Import: 50% advance, baqi 50% costume aane ke baad (10–15 din).",
          ].map((t, i) => (
            <li key={t} className="rounded-2xl bg-white p-5 shadow-card">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-extrabold text-ink">{i + 1}</span>
              <p className="mt-3 text-ink-600">{t}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <PaymentWarning />
        </div>
      </Section>

      {/* ===== FAQ ===== */}
      <Section tone="white" title={`${product.shortName} costume — FAQ`} center>
        <FAQ items={product.faq} />
      </Section>

      {/* ===== More products ===== */}
      <Section tone="cream" title="Doosre costumes bhi dekhein">
        <div className="grid gap-6 sm:grid-cols-2">
          {others.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <p className="mt-6 rounded-2xl bg-white p-4 text-center font-semibold">{site.moreDesignsNote}</p>
      </Section>
    </>
  );
}
