/**
 * Splits a heading into words that each rise from behind a mask. Screen
 * readers get the plain sentence once; the animated copy is hidden from them.
 * Use inside an element with data-reveal="words" (on scroll) or
 * data-reveal="words-load" (as the page loads).
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="split" aria-hidden="true">
        {words.map((word, i) => (
          <span key={i}>
            <span className="w"><span className="wi" style={{ "--i": i } as React.CSSProperties}>{word}</span></span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </>
  );
}
