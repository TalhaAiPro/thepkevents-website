import Link from "next/link";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import FAQ from "@/components/FAQ";
import PaymentWarning from "@/components/sections/PaymentWarning";
import Delivery from "@/components/sections/Delivery";
import { CameraIcon, CalendarIcon, MapPinIcon, CheckIcon } from "@/components/Icons";
import { rent, rentFaqs, products, site, sizes } from "@/lib/site";
import { formatPKR } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Mascot Costume on Rent in Pakistan — Rs 15,000 (Kiraye Par)",
  description:
    "Mascot costume kiraye par: sirf Rs 15,000, poore Pakistan mein, kisi bhi costume ka. Shop opening, birthday, wedding, mehndi, brand promotion. WhatsApp 03396224168.",
  path: "/rent",
  image: { ...products[2].image, alt: products[2].imageAlt },
});

const useCases = [
  "Shop opening",
  "Birthday party",
  "Wedding",
  "Mehndi",
  "Brand promotion",
  "School events",
  "Christmas",
  "New Year",
];

export default function RentPage() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Rent", path: "/rent" },
        ]}
      />

      {/* ===== Rent hero ===== */}
      <section className="bg-gradient-to-br from-ink via-ink-700 to-ink-600 py-12 text-white sm:py-16">
        <div className="container-page max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-brand">Mascot costume kiraye par</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
            Mascot costume on rent, <span className="text-brand">{formatPKR(rent.price)}</span>, poore Pakistan mein
          </h1>
          <p className="mt-3 text-ink-100">{rent.rentUnitLabel}</p>
          <p className="mt-4 text-lg">{rent.headline}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              size="lg"
              label="Rent booking WhatsApp pe"
              message="Assalam o Alaikum, mujhe mascot costume rent par chahiye. Design: ___ Event date: ___ City: ___"
            />
            <CallButton size="lg" variant="light" showNumber />
          </div>
        </div>
      </section>

      {/* ===== Use cases ===== */}
      <Section
        tone="white"
        title="Kin events ke liye rent par milta hai?"
        intro={<p>Gorilla, Panda, Polar Bear ya koi bhi design — har event mein raunaq.</p>}
      >
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {useCases.map((u) => (
            <li key={u} className="flex items-center gap-2 rounded-xl border border-ink-100 bg-cream p-4 font-semibold">
              <CheckIcon className="h-5 w-5 shrink-0 text-wa" /> {u}
            </li>
          ))}
        </ul>
      </Section>

      {/* ===== How to book ===== */}
      <Section tone="cream" title="WhatsApp pe booking kaise karein?" intro={<p>Sirf 3 cheezein bhejein:</p>}>
        <ol className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: CameraIcon, title: "1. Costume ki photo", text: "Jo design chahiye uski photo ya naam." },
            { icon: CalendarIcon, title: "2. Event ki date", text: "Kis din aur kitne baje event hai." },
            { icon: MapPinIcon, title: "3. City", text: "Aap ka shehar — hamare vendors poore Pakistan mein hain." },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl bg-white p-5 shadow-card">
              <Icon className="h-8 w-8 text-brand-700" />
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-sm text-ink-600">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-ink-600">
          Availability aur baqi details (rent ki muddat waghera) WhatsApp pe fori confirm ho jati hain. {site.colorNote}
        </p>
        <div className="mt-6">
          <WhatsAppButton
            size="lg"
            label={`WhatsApp: ${site.phoneDisplay}`}
            message="Assalam o Alaikum, mujhe mascot costume rent par chahiye. Design: ___ Event date: ___ City: ___"
          />
        </div>
        <div className="mt-6">
          <PaymentWarning />
        </div>
      </Section>

      {/* ===== Rent vs buy ===== */}
      <Section tone="white" title="Rent ya khareedna?">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border-2 border-brand bg-brand-50 p-5">
            <h3 className="text-lg font-extrabold">Rent — {formatPKR(rent.price)}</h3>
            <p className="mt-2 text-ink-600">Ek do events ke liye best. Poore Pakistan mein, kisi bhi costume ka.</p>
          </div>
          <div className="rounded-2xl border border-ink-100 p-5">
            <h3 className="text-lg font-extrabold">Sale — {formatPKR(sizes[0].salePrice)} se</h3>
            <p className="mt-2 text-ink-600">
              {sizes.map((s) => `${s.label} ${formatPKR(s.salePrice)}`).join(" · ")}. Baar baar use ke liye behtar.
            </p>
            <Link href="/costumes" className="mt-3 inline-block font-semibold underline underline-offset-4">
              Costumes aur prices dekhein
            </Link>
          </div>
        </div>
      </Section>

      <Delivery />

      <Section tone="cream" title="Rent — aam sawalat" center>
        <FAQ items={rentFaqs} />
      </Section>
    </>
  );
}
