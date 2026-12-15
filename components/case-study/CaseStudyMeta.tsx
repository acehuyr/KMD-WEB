/** Project facts (location, type, area and so on) as a definition list. */
export function CaseStudyMeta({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-rule pt-8 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1">
          <dt className="field-label">{item.label}</dt>
          <dd className="note">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
