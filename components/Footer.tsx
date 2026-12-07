import Link from "next/link";
import { site, products, rent, isPlaceholder } from "@/lib/site";
import { formatPKR, telLink, whatsappLink } from "@/lib/format";
import { LogoMark } from "./Icons";

/** Footer — sirf website links, WhatsApp aur Call. Koi social media nahi. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink pb-28 pt-12 text-ink-100 md:pb-12">
      <div className="container-page grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-white">
            <LogoMark />
            <span className="text-lg font-extrabold">{site.name}</span>
          </Link>
          <p className="mt-3 text-sm">
            Factory direct imported inflatable mascot costumes. Sale aur rent — poore Pakistan mein.
            Rent sirf {formatPKR(rent.price)}.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand">Costumes</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/costumes/${p.slug}`} className="hover:text-white hover:underline">
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/costumes" className="hover:text-white hover:underline">
                100+ designs catalog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand">Pages</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/rent" className="hover:text-white hover:underline">
                Mascot costume on rent ({formatPKR(rent.price)})
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white hover:underline">
                Blog / Guides
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-white hover:underline">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/#contact" className="hover:text-white hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              WhatsApp:{" "}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              Call:{" "}
              <a href={telLink} className="font-semibold text-white underline">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              Main office: {isPlaceholder(site.address) ? `${site.city}, ${site.region}, ${site.country}` : site.address}
            </li>
            <li>Delivery: poore Pakistan mein (bilty)</li>
          </ul>
        </div>
      </div>

      <div className="container-page mt-10 border-t border-white/15 pt-6 text-xs">
        <p className="font-semibold text-brand">⚠ {site.paymentWarning}</p>
        <p className="mt-2">© {year} {site.name}, {site.city}, {site.country}. All rights reserved.</p>
      </div>
    </footer>
  );
}
