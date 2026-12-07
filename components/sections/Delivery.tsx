import Section from "../Section";
import { site } from "@/lib/site";

/** Delivery all over Pakistan */
export default function Delivery() {
  return (
    <Section
      id="delivery"
      tone="white"
      eyebrow="Delivery"
      title="Poore Pakistan mein delivery — bilty ke zariye"
      intro={
        <p>
          Main office {site.city} mein hai. Costume bilty se aap ke shehar bhej diya jata hai. Rent ke liye hamare
          vendors mukhtalif cities mein maujood hain.
        </p>
      }
    >
      <ul className="flex flex-wrap gap-2" aria-label="Delivery cities (examples)">
        {site.deliveryCities.map((c) => (
          <li key={c} className="rounded-full border border-ink-100 bg-cream px-3 py-1.5 text-sm font-medium">
            {c}
          </li>
        ))}
        <li className="rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-white">+ baqi sab cities</li>
      </ul>
    </Section>
  );
}
