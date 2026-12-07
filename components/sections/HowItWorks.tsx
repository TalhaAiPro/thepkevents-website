import Section from "../Section";
import { PlaneIcon, ShieldIcon, TruckIcon, VideoIcon, CalendarIcon, MapPinIcon } from "../Icons";
import PaymentWarning from "./PaymentWarning";
import { formatPKR } from "@/lib/format";
import { rent } from "@/lib/site";

/** Trust & How it works — sach aur seedha process */
export default function HowItWorks() {
  const items = [
    {
      icon: VideoIcon,
      title: "In-stock costume",
      text: "Faisalabad se live video call pe quality check karein. Tasalli ke baad 100% payment, phir costume bilty se bhej diya jata hai.",
    },
    {
      icon: PlaneIcon,
      title: "Import order",
      text: "Jo design stock mein na ho, wo air cargo se takreeban 10 se 15 din mein mangwaya jata hai. 50% advance, baqi 50% costume aane ke baad.",
    },
    {
      icon: MapPinIcon,
      title: "Sale: Faisalabad visit ya video call",
      text: "Aap Faisalabad aa kar khud dekh sakte hain, ya ghar baithe video call pe check kar ke bilty se mangwa sakte hain.",
    },
    {
      icon: CalendarIcon,
      title: `Rent: ${formatPKR(rent.price)}, poore Pakistan mein`,
      text: "Hamare vendors ke zariye rent har city mein. Bas WhatsApp pe costume ki photo, event ki date aur city bhejein.",
    },
    {
      icon: TruckIcon,
      title: "All Pakistan delivery",
      text: "Main office Faisalabad. Bilty ke zariye Lahore, Karachi, Islamabad aur poore Pakistan mein delivery.",
    },
    {
      icon: ShieldIcon,
      title: "Factory direct, USA-standard",
      text: "Factory direct import, best price, 2+ ghante battery backup, video call pe quality check.",
    },
  ];
  return (
    <Section
      id="how-it-works"
      tone="white"
      eyebrow="Trust & process"
      title="Kaise kaam karta hai?"
      intro={<p>Seedha aur saaf process — pehle dekhein, phir payment.</p>}
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-2xl border border-ink-100 bg-cream p-5">
            <Icon className="h-8 w-8 text-brand-700" />
            <h3 className="mt-3 text-lg font-bold">{title}</h3>
            <p className="mt-1 text-sm text-ink-600">{text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <PaymentWarning />
      </div>
    </Section>
  );
}
