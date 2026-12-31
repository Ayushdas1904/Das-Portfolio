"use client";
import { FaAws, FaDocker, FaJava, FaPython, FaReact } from "react-icons/fa6";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiC, SiCplusplus, SiExpress, SiFastapi, SiLangchain, SiMongodb, SiMysql, SiNodedotjs, SiPostgresql, SiTypescript } from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io5";
import { TbApi, TbInfinity, TbPlugConnected, TbSql, TbArrowsExchange } from "react-icons/tb";
import SkillCard from "../SkillCard";
import { jetbrainsMono } from "@/app/font";

const skillGroups = [
    {
        title: "Languages",
        skills: [
            { name: "Java", icon: <FaJava />, hoverColor: "group-hover:text-red-500" },
            { name: "C", icon: <SiC />, hoverColor: "group-hover:text-blue-400" },
            { name: "C++", icon: <SiCplusplus />, hoverColor: "group-hover:text-blue-500" },
            { name: "Python", icon: <FaPython />, hoverColor: "group-hover:text-yellow-500" },
            { name: "JavaScript", icon: <IoLogoJavascript />, hoverColor: "group-hover:text-yellow-400" },
            { name: "TypeScript", icon: <SiTypescript />, hoverColor: "group-hover:text-sky-500" },
            { name: "SQL", icon: <TbSql />, hoverColor: "group-hover:text-orange-500" },
        ],
    },
    {
        title: "Web",
        skills: [
            { name: "React.js", icon: <FaReact />, hoverColor: "group-hover:text-cyan-300" },
            { name: "Next.js", icon: <RiNextjsFill />, hoverColor: "group-hover:text-gray-500" },
            { name: "Tailwind CSS", icon: <RiTailwindCssFill />, hoverColor: "group-hover:text-cyan-400" },
            { name: "Node.js", icon: <SiNodedotjs />, hoverColor: "group-hover:text-green-600" },
            { name: "Express.js", icon: <SiExpress />, hoverColor: "group-hover:text-gray-500" },
            { name: "FastAPI", icon: <SiFastapi />, hoverColor: "group-hover:text-teal-500" },
            { name: "REST APIs", icon: <TbApi />, hoverColor: "group-hover:text-purple-500" },
            { name: "WebSockets", icon: <TbArrowsExchange />, hoverColor: "group-hover:text-orange-500" },
        ],
    },
    {
        title: "Databases",
        skills: [
            { name: "MongoDB", icon: <SiMongodb />, hoverColor: "group-hover:text-green-500" },
            { name: "PostgreSQL", icon: <SiPostgresql />, hoverColor: "group-hover:text-sky-500" },
            { name: "MySQL", icon: <SiMysql />, hoverColor: "group-hover:text-blue-500" },
        ],
    },
    {
        title: "Cloud and tooling",
        note: "AWS: Lambda, CloudFormation, CloudWatch, CDK, IAM",
        skills: [
            { name: "AWS", icon: <FaAws />, hoverColor: "group-hover:text-orange-500" },
            { name: "Docker", icon: <FaDocker />, hoverColor: "group-hover:text-sky-500" },
            { name: "CI/CD", icon: <TbInfinity />, hoverColor: "group-hover:text-green-500" },
            { name: "LangGraph", icon: <SiLangchain />, hoverColor: "group-hover:text-emerald-500" },
            { name: "MCP", icon: <TbPlugConnected />, hoverColor: "group-hover:text-purple-500" },
        ],
    },
];

export default function SkillsSection() {
    return (
        <section id="skills" className={`${jetbrainsMono.className} flex flex-col gap-10 py-16 px-4 w-full max-w-4xl`}>
            <h2 className="text-4xl md:text-6xl text-center font-bold">
                My Skills
            </h2>
            {skillGroups.map((group) => (
                <div key={group.title} className="flex flex-col items-center gap-5">
                    <h3 className="text-xl font-bold">{group.title}</h3>
                    <div className="flex flex-wrap gap-5 items-center justify-center">
                        {group.skills.map((skill) => (
                            <SkillCard key={skill.name} {...skill} />
                        ))}
                    </div>
                    {group.note && (
                        <p className="text-sm text-center text-muted-foreground">{group.note}</p>
                    )}
                </div>
            ))}
        </section>
    );
}
