import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { telLink, whatsappLink } from "@/lib/format";
import { LogoMark, PhoneIcon, WhatsAppIcon } from "./Icons";

/** Site header — no JS. Mobile par nav links neeche horizontal scroll row mein. */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} — Home`}>
          <LogoMark />
          <span className="text-lg font-extrabold tracking-tight text-ink">
            The <span className="text-brand-700">PK</span> Events
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-cream"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telLink}
            className="hidden min-h-[44px] items-center gap-2 rounded-xl border-2 border-ink px-3 text-sm font-semibold text-ink hover:bg-ink hover:text-white sm:inline-flex"
          >
            <PhoneIcon className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-wa px-3 text-sm font-semibold text-white hover:bg-wa-700"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Mobile nav */}
      <nav aria-label="Main mobile" className="border-t border-ink-100 md:hidden">
        <ul className="container-page no-scrollbar flex gap-1 overflow-x-auto py-1">
          {navLinks.map((l) => (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                className="inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm font-semibold text-ink hover:bg-cream"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
