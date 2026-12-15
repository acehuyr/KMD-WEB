import { OPENINGS } from "@/content/careers";

export function OpenPositions() {
  if (OPENINGS.length === 0) {
    return (
      <p className="body-copy">
        There are no open positions listed right now. Send your CV below and we will keep it on file for future roles.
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
