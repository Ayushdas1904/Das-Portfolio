"use client";
import { jetbrainsMono } from "@/app/font";

const education = [
  {
    title: "Indian Institute of Information Technology, Una",
    detail: "B.Tech, Information Technology · CGPA 7.72 / 10",
    period: "2023 – 2027",
  },
  { title: "Senior Secondary (CBSE)", detail: "95.2%", period: "2022" },
  { title: "Secondary (CBSE)", detail: "93.4%", period: "2020" },
];

export default function Education() {
  return (
    <section
      id="education"
      className={`${jetbrainsMono.className} flex flex-col gap-10 w-full max-w-4xl px-6 py-16`}
    >
      <h2 className="text-4xl md:text-6xl text-center font-bold">Education</h2>

      <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {education.map((item) => (
          <li key={item.title} className="flex flex-col sm:flex-row sm:justify-between gap-1 py-4">
            <div>
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.detail}</p>
            </div>
            <p className="text-sm text-[#e8390d] shrink-0">{item.period}</p>
          </li>
        ))}
      </ul>

      <div>
        <h3 className="text-2xl font-bold mb-4">Achievements and leadership</h3>
        <ul className="list-disc pl-4 space-y-3 text-sm leading-relaxed">
          <li>Solved 600+ DSA problems across LeetCode and GeeksforGeeks</li>
          <li>
            Led a 3-member team to build a gamified learning platform (
            <a
              href="https://github.com/Ayushdas1904/Hack-5.0-ProLingo"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#e8390d]"
            >
              Prolingo
            </a>
            ) in 36 hrs at Hack 5.0, NIT Hamirpur
          </li>
          <li>Hacktoberfest 2025: 6+ merged pull requests across public repositories</li>
          <li>Treasurer, Force (Coding Club), IIIT Una, Aug 2025 – Present</li>
        </ul>
      </div>
    </section>
  );
}
