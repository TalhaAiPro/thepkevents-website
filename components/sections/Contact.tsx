import Section from "../Section";
import WhatsAppButton from "../WhatsAppButton";
import CallButton from "../CallButton";
import { site, isPlaceholder, rent } from "@/lib/site";
import { formatPKR } from "@/lib/format";

/** Contact — sirf WhatsApp + Call. Koi form, email ya social link nahi. */
export default function Contact() {
  return (
    <Section
      id="contact"
      tone="dark"
      eyebrow="Contact"
      title="Abhi WhatsApp ya Call karein"
      intro={
        <p>
          Costume ki photo, size aur color bhejein — price aur availability ka fori jawab. Rent sirf{" "}
          {formatPKR(rent.price)}, poore Pakistan mein.
        </p>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="grid gap-3">
          <WhatsAppButton size="lg" label={`WhatsApp: ${site.phoneDisplay}`} fullWidth />
          <CallButton size="lg" variant="light" label="Call" showNumber fullWidth />
        </div>
        <dl className="space-y-3 rounded-2xl bg-ink-700 p-5 text-sm">
          <div>
            <dt className="font-bold text-brand">Main office</dt>
            <dd>{isPlaceholder(site.address) ? `${site.city}, ${site.region}, ${site.country}` : site.address}</dd>
          </div>
          <div>
            <dt className="font-bold text-brand">Delivery</dt>
            <dd>Poore Pakistan mein, bilty ke zariye</dd>
          </div>
          <div>
            <dt className="font-bold text-brand">Faisalabad visit</dt>
            <dd>Visit se pehle WhatsApp pe time aur location confirm kar lein.</dd>
          </div>
          <div>
            <dt className="font-bold text-brand">Payment</dt>
            <dd>{site.paymentWarning}</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
