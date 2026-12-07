import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import { posts, getPost, readingMinutes, type Block } from "@/lib/blog";
import { rent, site } from "@/lib/site";
import { formatPKR } from "@/lib/format";
import { articleJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

/** Simple block renderer (koi markdown library nahi) */
function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "h2":
      return <h2 key={i}>{block.text}</h2>;
    case "p":
      return <p key={i}>{block.text}</p>;
    case "ul":
      return (
        <ul key={i}>
          {block.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      );
    case "links":
      return (
        <nav key={i} aria-label="Related links" className="mt-8 rounded-2xl bg-cream p-5">
          <p className="!mt-0 font-bold text-ink">Mazeed parhein / dekhein:</p>
          <ul className="!mt-2 !list-none !pl-0">
            {block.items.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-semibold text-ink underline underline-offset-4 hover:text-brand-700">
                  {l.label} →
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      );
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.description,
          path,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          image: post.image.src,
        })}
      />
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path },
        ]}
      />

      <article className="container-page max-w-3xl py-8 sm:py-12">
        <header>
          <p className="text-sm text-ink-600">
            <time dateTime={post.datePublished}>{post.datePublished}</time> · {readingMinutes(post)} min read · {site.name}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-lg text-ink-600">{post.description}</p>
        </header>

        <div className="prose-pk">{post.blocks.map(renderBlock)}</div>

        {/* CTA */}
        <aside className="mt-10 rounded-2xl bg-ink p-6 text-white">
          <p className="text-xl font-extrabold">Price ya rent ke liye abhi rabta karein</p>
          <p className="mt-2 text-ink-100">
            Photo, color aur size WhatsApp pe bhejein — fori jawab. Rent sirf {formatPKR(rent.price)}, poore Pakistan mein.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton label="WhatsApp karein" />
            <CallButton variant="light" showNumber />
          </div>
        </aside>
      </article>
    </>
  );
}
