// One block of structured data (schema.org JSON-LD) in the page's HTML.
// A plain <script> tag: it is data, not code. "<" is escaped so no text in
// the data can close the tag.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
