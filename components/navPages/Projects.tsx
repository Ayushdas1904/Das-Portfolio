import { Heart } from "lucide-react";
import React, { JSX, useState } from "react";
import ProjectCard from "../ProjectCard";
import ProjectModal from "../ProjectModal";
import { jetbrainsMono } from "@/app/font";

import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiExpress, SiTypescript, SiNextdotjs, SiPostgresql, SiPython, SiFastapi, SiSolana } from "react-icons/si";

export const techIconMap: Record<string, JSX.Element> = {
  react: <FaReact className="text-cyan-300" />,
  node: <FaNodeJs className="text-green-500" />,
  express: <SiExpress className="text-zinc-900 dark:text-white" />,
  mongo: <SiMongodb className="text-green-400" />,
  ts: <SiTypescript className="text-blue-500" />,
  next: <SiNextdotjs className="text-zinc-900 dark:text-white" />,
  postgres: <SiPostgresql className="text-sky-500" />,
  python: <SiPython className="text-yellow-500" />,
  fastapi: <SiFastapi className="text-teal-500" />,
  solana: <SiSolana className="text-purple-500" />,
};

const projects = [
  {
    title: "DeFAI",
    description: "Natural-language DeFi agent on Solana",
    points: [
      "Built an AI agent that turns plain-English prompts into Solana transfers, swaps and trigger orders via Phantom",
      "Orchestrated tool calls with LangGraph, validated each transaction before signing, and built a streaming chat UI",
    ],
    thumbnail: "/project4.png",
    techStack: ["react", "ts", "node", "express", "mongo", "solana"],
    gradient: "#51fbfb, rgb(13, 1, 60)",
    github: "https://github.com/Ayushdas1904/Defai",
    live: "https://defai-chi.vercel.app/",
  },
  {
    title: "ProLingo",
    description: "Gamified platform for learning programming",
    points: [
      "Built interactive programming quizzes with gamification and progress tracking",
      "Led a 3-member team to deliver the platform in 36 hours at Hack 5.0, NIT Hamirpur",
    ],
    thumbnail: "/project3.png",
    techStack: ["next", "react", "postgres"],
    gradient: "#41d1a6, rgb(13, 1, 60)",
    github: "https://github.com/Ayushdas1904/Hack-5.0-ProLingo",
  },
  {
    title: "InterVu",
    description: "AI mock-interview platform (co-built)",
    points: [
      "Built AI agents that research real interviews for a company and role, then run an adaptive, scored mock interview",
      "Added resume-aware questions, voice mode, a code editor, shareable reports, token auth, streaming and CI",
    ],
    thumbnail: "/project5.png",
    techStack: ["python", "fastapi", "postgres", "next"],
    gradient: "#e8390d, rgb(13, 1, 60)",
    github: "https://github.com/Ayushdas1904/InterVu",
  },
  {
    title: "Adfluence",
    description: "Creator–brand collaboration platform",
    points: [
      "Built a marketplace where brands find YouTube creators using stats pulled via YouTube OAuth, chat in real time and pay through Stripe",
    ],
    thumbnail: "/project1.png",
    techStack: ["ts", "next", "mongo"],
    gradient: "#ff7e5f, #0b1020",
    github: "https://github.com/Ayushdas1904/Adfluence",
    live: "https://adfluence-eosin.vercel.app/",
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <div id="projects" className={`  ${jetbrainsMono.className} flex flex-col gap-10 items-center justify-center px-4 pb-20 w-full max-w-4xl`}>
      {/* Header */}
      <div className="flex flex-col items-center justify-center gap-2">
        <p className="flex gap-2 text-[#e8390d]">
          Made with <Heart />
        </p>
        <h1 className="text-4xl md:text-6xl text-center font-bold">
          My Projects
        </h1>
      </div>

      {/* Cards */}
      <div className={`${jetbrainsMono.className} flex flex-col gap-6 w-full `}>
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            {...project}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          {...selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
