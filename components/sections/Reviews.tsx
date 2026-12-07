import Section from "../Section";
import WhatsAppButton from "../WhatsAppButton";
import { reviews, videos } from "@/lib/site";

/**
 * Reviews & Videos — sirf ASLI content. lib/site.ts mein `reviews` aur `videos` fill karein.
 * Jab tak dono khaali hain, ek simple honest message dikhta hai.
 */
export default function Reviews() {
  const empty = reviews.length === 0 && videos.length === 0;
  return (
    <Section
      id="reviews"
      tone="white"
      eyebrow="Customers"
      title="Customer reviews aur videos"
      intro={
        empty ? (
          <p>
            Hum yahan jald apne customers ke asli reviews aur event videos lagayenge. Abhi costume ki live video dekhni ho
            to WhatsApp pe video call request karein.
          </p>
        ) : undefined
      }
    >
      {empty ? (
        <WhatsAppButton label="Live video call request karein" message="Assalam o Alaikum, mujhe costume ki live video call pe quality dekhni hai." />
      ) : (
        <div className="space-y-8">
          {videos.length > 0 && (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((v) => (
                <li key={v.src} className="overflow-hidden rounded-2xl border border-ink-100 bg-cream">
                  <video controls preload="none" className="aspect-[9/16] w-full bg-ink" aria-label={v.title}>
                    <source src={v.src} type="video/mp4" />
                  </video>
                  <p className="p-3 text-sm font-semibold">{v.title}</p>
                </li>
              ))}
            </ul>
          )}
          {reviews.length > 0 && (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => (
                <li key={`${r.name}-${r.date}`} className="rounded-2xl border border-ink-100 bg-cream p-5">
                  <blockquote className="text-ink">“{r.text}”</blockquote>
                  <p className="mt-3 text-sm font-semibold">
                    — {r.name}, {r.city}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Section>
  );
}
