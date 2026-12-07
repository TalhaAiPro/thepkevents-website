import Section from "@/components/Section";
import ProductCard from "@/components/ProductCard";
import PriceTable from "@/components/PriceTable";
import Breadcrumbs from "@/components/Breadcrumbs";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import PhotoRequest from "@/components/sections/PhotoRequest";
import DesignChips from "@/components/sections/DesignChips";
import PackageIncludes from "@/components/sections/PackageIncludes";
import { products, site, rent } from "@/lib/site";
import { formatPKR } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Inflatable Mascot Costumes Catalog — 100+ Designs, All Colors",
  description:
    "100+ inflatable mascot costume designs: gorilla, panda, polar bear, teddy bear, dinosaur, unicorn aur custom brand mascot. 3 sizes, har color. Rent Rs 15,000. Photo WhatsApp karein: 03396224168.",
  path: "/costumes",
});

export default function CostumesPage() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Costumes", path: "/costumes" },
        ]}
      />

      <Section
        tone="white"
        as="h1"
        eyebrow="Catalog"
        title="Inflatable Mascot Costumes — 100+ designs, har size, har color"
        intro={
          <>
            <p>
              The PK Events ka factory ke sath direct link hai, is liye hum 100+ designs mangwa sakte hain. Neeche hamare
              3 main costumes hain. Koi aur design chahiye? Bas uski photo, color aur size WhatsApp karein.
            </p>
            <p className="mt-2 font-semibold text-ink">
              Rent sirf {formatPKR(rent.price)}, poore Pakistan mein, kisi bhi costume ka.
            </p>
          </>
        }
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i === 0} headingLevel="h2" />
          ))}
        </div>
        <p className="mt-6 rounded-2xl bg-cream p-4 text-center font-semibold">{site.moreDesignsNote}</p>
      </Section>

      <Section
        id="sizes"
        tone="cream"
        title="Sizes aur prices (har design ke liye)"
        intro={<p>Sab sizes meter aur feet dono mein. Prices lithium battery ke sath.</p>}
      >
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <PriceTable caption="Inflatable mascot costume sizes, sale aur rent prices" />
          <PackageIncludes />
        </div>
      </Section>

      <DesignChips showCatalogLink={false} />
      <PhotoRequest />

      <Section tone="white" title="Koi bhi design request karein" center>
        <p className="mx-auto max-w-2xl text-center text-ink-600">
          Internet se koi bhi inflatable costume ki photo ya screenshot bhejein, sath mein color aur size likhein. Stock mein
          ho to video call pe dikha diya jata hai; na ho to air cargo se takreeban 10–15 din mein mangwaya jata hai (50%
          advance, baqi 50% aane ke baad).
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton size="lg" label="Design ki photo bhejein" message="Assalam o Alaikum, mujhe ye design chahiye. Color: ___ Size: ___" />
          <CallButton size="lg" variant="outline" showNumber />
        </div>
      </Section>
    </>
  );
}
