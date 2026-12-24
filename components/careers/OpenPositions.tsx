import { OPENINGS } from "@/content/careers";

export function OpenPositions() {
  if (OPENINGS.length === 0) {
    return (
      <p className="body-copy">
        We have no open positions listed at the moment. Send us your CV anyway: we will keep it on file and contact you when a suitable role opens.
      </p>
    );
  }

  return (
    <ul className="flex flex-col border-t border-rule">
      {OPENINGS.map((job) => (
        <li key={job.title} className="flex flex-col gap-2 border-b border-rule py-8 sm:flex-row sm:items-center sm:justify-between">
          <span className="subheading">{job.title}</span>
          <span className="note">{job.location}, {job.type}</span>
        </li>
      ))}
    </ul>
  );
}
