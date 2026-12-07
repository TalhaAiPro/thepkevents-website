import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/site";
import { sizes, rent } from "@/lib/site";
import { formatPKR, productMessage } from "@/lib/format";
import WhatsAppButton from "./WhatsAppButton";
import { ArrowRightIcon } from "./Icons";

type Props = {
  product: Product;
  /** Pehle card ki image jaldi load karni ho to true */
  priority?: boolean;
  headingLevel?: "h2" | "h3";
};

/** Product card: image, sizes (m + ft), sale prices, rent price, CTAs */
export default function ProductCard({ product, priority = false, headingLevel = "h3" }: Props) {
  const Heading = headingLevel;
  const prominent = sizes.filter((s) => s.prominent);
  const others = sizes.filter((s) => !s.prominent);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition hover:-translate-y-0.5">
      <Link href={`/costumes/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-gradient-to-b from-brand-100 to-cream">
        <Image
          src={product.image.src}
          width={product.image.width}
          height={product.image.height}
          alt={product.imageAlt}
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ink shadow">
          Color: {product.color}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white shadow">
          Rent {formatPKR(rent.price)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Heading className="text-lg font-extrabold leading-snug">
          <Link href={`/costumes/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </Heading>
        <p className="mt-1 text-sm text-ink-600">{product.cardLine}</p>

        {/* Sale prices: 2 m aur 2.6 m bare, 3 m bhi visible */}
        <dl className="mt-4 grid grid-cols-2 gap-2">
          {prominent.map((s) => (
            <div
              key={s.id}
              className={`rounded-xl border p-3 ${s.popular ? "border-brand bg-brand-50" : "border-ink-100"}`}
            >
              <dt className="text-xs font-semibold text-ink-600">
                {s.meters}
                <br />({s.feet})
              </dt>
              <dd className="mt-1 text-lg font-extrabold">{formatPKR(s.salePrice)}</dd>
              {s.popular && <dd className="text-[11px] font-bold uppercase text-brand-700">Most Popular</dd>}
            </div>
          ))}
        </dl>
        {others.map((s) => (
          <p key={s.id} className="mt-2 text-sm">
            <span className="text-ink-600">{s.label}:</span>{" "}
            <strong>{formatPKR(s.salePrice)}</strong>
          </p>
        ))}

        <p className="mt-3 rounded-xl bg-ink-100/60 px-3 py-2 text-sm">
          <strong>Rent sirf {formatPKR(rent.price)}</strong>{" "}
          <span className="text-ink-600">{rent.rentUnitLabel}</span> — poore Pakistan mein
        </p>

        <div className="mt-auto grid gap-2 pt-4">
          <WhatsAppButton
            message={productMessage(product.shortName, sizes.find((s) => s.popular)?.label)}
            label="Price / detail WhatsApp pe"
            fullWidth
          />
          <Link
            href={`/costumes/${product.slug}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border-2 border-ink-100 px-4 text-sm font-semibold text-ink hover:border-ink"
          >
            Poori detail dekhein <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
