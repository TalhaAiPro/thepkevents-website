/** JSON-LD structured data script (Google + AI engines ke liye) */
export default function JsonLd({ data }: { data: object | object[] }) {
  // "<" ko escape karte hain taa ke script tag safely band ho
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
