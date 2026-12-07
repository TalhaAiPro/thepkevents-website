import Section from "../Section";
import WhatsAppButton from "../WhatsAppButton";
import { CameraIcon, PaletteIcon, TagIcon } from "../Icons";
import { site } from "@/lib/site";

/** "Photo bhejo, costume mil jayega" — photo + color + size */
export default function PhotoRequest({ tone = "dark" }: { tone?: "dark" | "cream" | "white" }) {
  const steps = [
    { icon: CameraIcon, title: "1. Photo bhejein", text: "Jo bhi costume pasand ho, uski photo ya screenshot." },
    { icon: PaletteIcon, title: "2. Color batayein", text: "Har costume har available color mein mil jata hai." },
    { icon: TagIcon, title: "3. Size batayein", text: "2 m (6.6 ft), 2.6 m (8.5 ft) ya 3 m (9.8 ft)." },
  ];
  return (
    <Section
      id="photo-bhejo"
      tone={tone}
      eyebrow="Koi bhi design"
      title="Photo bhejo, costume mil jayega"
      intro={<p>{site.colorNote} Fori jawab milega — price aur availability dono.</p>}
    >
      <ol className="grid gap-4 sm:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }) => (
          <li key={title} className={`rounded-2xl p-5 ${tone === "dark" ? "bg-ink-700" : "bg-white shadow-card"}`}>
            <Icon className="h-8 w-8 text-brand" />
            <h3 className="mt-3 text-lg font-bold">{title}</h3>
            <p className={`mt-1 text-sm ${tone === "dark" ? "text-ink-100" : "text-ink-600"}`}>{text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8">
        <WhatsAppButton
          size="lg"
          label="Photo WhatsApp pe bhejein"
          message="Assalam o Alaikum, main costume ki photo bhej raha/rahi hoon. Color: ___ Size: ___ (Sale / Rent?)"
        />
      </div>
    </Section>
  );
}
