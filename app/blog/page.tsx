import Link from "next/link";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import { posts, readingMinutes } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog — Inflatable Mascot Costume Guides (Price, Rent, Size)",
  description:
    "Inflatable mascot costume price in Pakistan 2026, mascot costume on rent Rs 15,000, aur size/battery/quality guide — seedhi aur kaam ki maloomat.",
  path: "/blog",
});

export default function BlogIndex() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <Section
        tone="white"
        as="h1"
        eyebrow="Guides"
        title="Blog — inflatable mascot costume guides"
        intro={<p>Price, rent aur sahi costume chunne ke baare mein kaam ki maloomat.</p>}
      >
        <ul className="grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <article className="flex h-full flex-col rounded-2xl border border-ink-100 bg-cream p-5 shadow-card">
                <p className="text-xs font-semibold text-ink-600">
                  <time dateTime={p.datePublished}>{p.datePublished}</time> · {readingMinutes(p)} min read
                </p>
                <h2 className="mt-2 text-lg font-extrabold leading-snug">
                  <Link href={`/blog/${p.slug}`} className="hover:underline">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm text-ink-600">{p.description}</p>
                <Link
                  href={`/blog/${p.slug}`}
                  className="mt-4 inline-flex min-h-[44px] items-center font-semibold text-ink underline underline-offset-4"
                  aria-label={`Parhein: ${p.title}`}
                >
                  Parhein →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
