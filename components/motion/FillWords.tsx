/**
 * Text that fills in word by word as it is scrolled through (CSS only, see
 * .fill-words). Screen readers get the plain sentence once; browsers without
 * scroll-driven animation simply show the finished text.
 */
export function FillWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="fill-words" aria-hidden="true" style={{ "--count": words.length } as React.CSSProperties}>
        {words.map((word, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{word} </span>)}
      </span>
    </>
  );
}
