import { CLIENTS } from "@/content/clients";
import { SplitWords } from "@/components/motion/SplitWords";

/**
 * Renders nothing until a verified client is added to content/clients.ts;
 * the live site's own logo strip was theme demo content.
 */
export function Clients() {
  if (CLIENTS.length === 0) return null;

  return (
    <section aria-labelledby="clients-heading" className="wrapper section border-t border-rule" id="clients">
      <h2 id="clients-heading" className="heading mb-12" data-reveal="words"><SplitWords text="Developers, hotel groups and companies have trusted us with their spaces." /></h2>
      <ul className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
        {CLIENTS.map((client) => (
          <li key={client.name} className="flex h-24 items-center justify-center px-6 text-center">
            {client.logoSrc ? (
              // eslint-disable-next-line @next/next/no-img-element -- swap for next/image once logo assets exist
              <img src={client.logoSrc} alt={client.name} className="max-h-10 w-auto" />
            ) : (
              <span className="note">{client.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
