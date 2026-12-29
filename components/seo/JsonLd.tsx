/**
 * Labels for search engines, as JSON-LD (lib/structured-data.ts). This is
 * data and not a script that runs, so the page's script policy does not
 * apply to it. "<" is escaped so that no text can close the tag early.
 */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
