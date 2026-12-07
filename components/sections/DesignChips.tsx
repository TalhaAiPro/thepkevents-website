import Link from "next/link";
import Section from "../Section";
import WhatsAppButton from "../WhatsAppButton";
import { designNames, site } from "@/lib/site";

/** 100+ designs — plain text chips (koi image nahi) */
export default function DesignChips({ showCatalogLink = true }: { showCatalogLink?: boolean }) {
  return (
    <Section
      id="designs"
      tone="cream"
      eyebrow="100+ designs"
      title="100+ inflatable costume designs available"
      intro={
        <p>
          Factory se direct link hai, is liye 100+ designs mangwaye ja sakte hain. Neeche kuch popular naam hain. {site.colorNote}
        </p>
      }
    >
      <ul className="flex flex-wrap gap-2">
        {designNames.map((d) => (
          <li key={d} className="rounded-full border border-ink-100 bg-white px-3 py-1.5 text-sm font-medium text-ink">
            {d}
          </li>
        ))}
        <li className="rounded-full bg-brand px-3 py-1.5 text-sm font-bold text-ink">+ aur bohat saare</li>
      </ul>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <WhatsAppButton label="Apna design WhatsApp pe bhejein" message="Assalam o Alaikum, mujhe ye design chahiye (photo bhej raha/rahi hoon). Color: ___ Size: ___" />
        {showCatalogLink && (
          <Link
            href="/costumes"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-ink px-5 font-semibold text-ink hover:bg-ink hover:text-white"
          >
            Catalog dekhein
          </Link>
        )}
      </div>
    </Section>
  );
}
