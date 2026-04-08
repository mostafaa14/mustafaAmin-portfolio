import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FaCss3Alt, FaGitAlt, FaHtml5, FaReact } from "react-icons/fa";
import { SiAxios, SiFramer, SiJavascript, SiNextdotjs, SiTailwindcss, SiTypescript } from "react-icons/si";

const SKILL_GROUPS = [
  {
    id: "languages",
    label: "Languages & Markup",
    skills: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    skills: [
      { name: "React.js", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Context API", icon: FaReact },
      { name: "React Query", icon: FaReact },
    ],
  },
  {
    id: "styling",
    label: "Styling & Animation",
    skills: [
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Framer Motion", icon: SiFramer },
      { name: "CSS Modules", icon: FaCss3Alt },
      { name: "Responsive UI", icon: FaReact },
    ],
  },
  {
    id: "api",
    label: "APIs & Integration",
    skills: [
      { name: "REST API", icon: SiAxios },
      { name: "Axios", icon: SiAxios },
      { name: "React Query", icon: FaReact },
      { name: "JSON Data", icon: SiJavascript },
    ],
  },
  {
    id: "tools",
    label: "Version Control & Tools",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGitAlt },
      { name: "VS Code", icon: SiJavascript },
      { name: "NPM", icon: SiJavascript },
    ],
  },
];
const MotionDiv = motion.div;

export default function TechnicalSkills() {
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);
  const activeGroup = useMemo(
    () => SKILL_GROUPS.find((group) => group.id === activeGroupId) ?? SKILL_GROUPS[0],
    [activeGroupId]
  );

  return (
    <section id="technical-skills" className="scroll-mt-24">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-slate-100 md:text-4xl">
          Technical <span className="text-cyan-300">Skills</span>
        </h2>
      </div>

      <div className="mb-6 grid gap-2 rounded-2xl border border-slate-800/80 bg-slate-900/40 p-2 md:grid-cols-5">
        {SKILL_GROUPS.map((group) => {
          const isActive = group.id === activeGroupId;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveGroupId(group.id)}
              className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-medium transition-all duration-300 md:text-sm ${
                isActive
                  ? "bg-cyan-300 text-slate-900"
                  : "border border-slate-800/90 bg-slate-950/50 text-slate-400 hover:text-slate-200"
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      <MotionDiv
        key={activeGroup.id}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {activeGroup.skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <article
              key={skill.name}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/55 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 cursor-pointer"
            >
              <Icon className="mx-auto h-11 w-11 text-cyan-300" />
              <p className="mt-4 text-lg font-semibold text-slate-100">{skill.name}</p>
            </article>
          );
        })}
      </MotionDiv>
    </section>
  );
}
