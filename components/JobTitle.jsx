import Link from "next/link";
import { getCase } from "@/data/case-studies";

// A job's name under its photo. It links to the job's own page when one exists
// (data/case-studies.js), and is plain text when it does not.
export default function JobTitle({ job, className = "block font-semibold text-ink" }) {
  if (!getCase(job.id)) return <span className={className}>{job.title}</span>;
  return (
    <Link
      href={`/portfolio/${job.id}`}
      className={`${className} underline decoration-fog underline-offset-2 hover:decoration-signal`}
    >
      {job.title}
    </Link>
  );
}
