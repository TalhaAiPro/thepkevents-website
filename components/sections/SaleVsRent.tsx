import Link from "next/link";
import Section from "../Section";
import WhatsAppButton from "../WhatsAppButton";
import { CheckIcon } from "../Icons";
import { formatPKR } from "@/lib/format";
import { sizes, rent, batteryNote } from "@/lib/site";

/** Sale vs Rent comparison */
export default function SaleVsRent() {
  return (
    <Section
      id="sale-vs-rent"
      tone="cream"
      eyebrow="Sale ya Rent?"
      title="Sale vs Rent — aap ke liye kya behtar hai?"
      intro={<p>Baar baar events hain to khareed lein. Ek do events hain to rent par lein.</p>}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
          <h3 className="text-xl font-extrabold">Sale (khareedein)</h3>
          <ul className="mt-4 space-y-3">
            {sizes.map((s) => (
              <li key={s.id} className="flex items-baseline justify-between gap-3 border-b border-ink-100 pb-2">
                <span>
                  {s.label}
                  {s.popular && (
                    <span className="ml-2 rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-ink">Most Popular</span>
                  )}
                </span>
                <strong className={s.prominent ? "text-xl" : "text-lg"}>{formatPKR(s.salePrice)}</strong>
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-2 text-sm text-ink-600">
            <li className="flex gap-2"><CheckIcon className="h-5 w-5 shrink-0 text-wa" /> {batteryNote}</li>
            <li className="flex gap-2"><CheckIcon className="h-5 w-5 shrink-0 text-wa" /> Shop, brand ya event company ke liye — baar baar use</li>
            <li className="flex gap-2"><CheckIcon className="h-5 w-5 shrink-0 text-wa" /> Faisalabad visit ya video call + bilty</li>
          </ul>
          <div className="mt-5">
            <WhatsAppButton label="Sale price confirm karein" message="Assalam o Alaikum, mujhe inflatable costume khareedna hai. Design: ___ Size: ___ Color: ___" fullWidth />
          </div>
        </div>

        <div className="rounded-2xl border-2 border-brand bg-white p-6 shadow-card">
          <h3 className="text-xl font-extrabold">Rent (kiraye par)</h3>
          <p className="mt-4 text-4xl font-extrabold">{formatPKR(rent.price)}</p>
          <p className="mt-1 text-sm text-ink-600">{rent.rentUnitLabel}</p>
          <p className="mt-3 font-semibold">{rent.headline}</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-600">
            <li className="flex gap-2"><CheckIcon className="h-5 w-5 shrink-0 text-wa" /> Poore Pakistan mein, hamare vendors ke zariye</li>
            <li className="flex gap-2"><CheckIcon className="h-5 w-5 shrink-0 text-wa" /> Birthday, shop opening, wedding, brand promotion</li>
            <li className="flex gap-2"><CheckIcon className="h-5 w-5 shrink-0 text-wa" /> Bas photo, date aur city WhatsApp karein</li>
          </ul>
          <div className="mt-5 grid gap-2">
            <WhatsAppButton label="Rent booking WhatsApp pe" message="Assalam o Alaikum, mujhe costume rent par chahiye. Design: ___ Date: ___ City: ___" fullWidth />
            <Link href="/rent" className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-ink-100 text-sm font-semibold hover:border-ink">
              Rent ki poori detail
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
