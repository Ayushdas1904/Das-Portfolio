"use client";
import { jetbrainsMono } from "@/app/font";

const experience = [
  {
    company: "Amazon",
    role: "Software Development Engineer Intern",
    period: "Jul 2026 – Dec 2026",
    points: [
      "Fixed a load test that was measuring its own load generator, revealing 840× lower latency and 12× higher capacity than reported; cut runtime from 2.5 hrs to 40 min",
      "Resolved a high-severity incident during peak traffic: traced the root cause from database evidence, safely rolled back a faulty fix, and wrote the post-incident analysis and permanent fix design",
      "Owned structured error handling and per-check AWS CloudWatch metrics in a high-traffic service from design doc to production, showing on-call engineers exactly which validation failed",
      "Built integration-test suites from scratch for 6+ APIs as release gates, and fixed broken rollback alarms so faulty releases auto-revert",
      "Raised a service’s resilience score 25% by adding chaos and stress tests to multi-region deploy pipelines",
      "Built an LLM tool-calling agent that drafts production change requests, adopted across the org",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className={`${jetbrainsMono.className} flex flex-col gap-10 w-full max-w-4xl px-6 pb-20`}
    >
      <h2 className="text-4xl md:text-6xl text-center font-bold">Experience</h2>

      {experience.map((job) => (
        <article key={job.company} className="border-l-4 border-[#e8390d] pl-5 sm:pl-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <h3 className="text-2xl font-bold">{job.company}</h3>
            <p className="text-sm text-[#e8390d]">{job.period}</p>
          </div>
          <p className="mt-1 text-muted-foreground">{job.role}</p>
          <ul className="mt-4 list-disc pl-4 space-y-3 text-sm leading-relaxed">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
