import type { FaqItem } from "@/lib/site";
import JsonLd from "./JsonLd";
import { faqJsonLd } from "@/lib/seo";

type Props = {
  items: FaqItem[];
  /** FAQPage JSON-LD add karna hai? (ek page par ek hi FAQPage rakhein) */
  withSchema?: boolean;
};

/** Accessible FAQ — native <details>/<summary>, koi JavaScript nahi */
export default function FAQ({ items, withSchema = true }: Props) {
  return (
    <div className="mx-auto max-w-3xl">
      {withSchema && <JsonLd data={faqJsonLd(items)} />}
      <div className="divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white">
        {items.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-left font-semibold text-ink hover:bg-cream sm:px-5">
              <h3 className="text-base">{f.q}</h3>
              <span
                aria-hidden="true"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-100 text-lg font-bold text-ink transition group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="px-4 pb-4 text-ink-600 sm:px-5">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
