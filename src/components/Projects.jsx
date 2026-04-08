import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaReact } from "react-icons/fa";
import { SiNextdotjs, SiStripe, SiTailwindcss, SiTypescript } from "react-icons/si";
import { itemInView, sectionInView, staggerContainer } from "../lib/motion";
import fp1 from "../assets/fp1.png";
import fp2 from "../assets/fp2.jpg";
import fp3 from "../assets/fp3.png";
import fp4 from "../assets/fp4.png";

const PROJECTS = [
   {
    name: "Clickat Ads - Marketing Platform",
    description:
      "Developed a multilingual marketing platform with campaign requests, secure payment links, and business-oriented modules.",
    image: fp1,
    stack: [FaReact, SiTailwindcss, SiTypescript, FaExternalLinkAlt],
    link: "https://clickatads.com/",
  },
  {
    name: "Special Home Care – Home Healthcare Services Platform",
    description:
      "Developed a platform for requesting home nursing and healthcare services with ease. Users can book services directly from their phones and receive professional healthcare support at home with safety and convenience in mind.",
    image: fp2,
    stack: [FaReact, SiNextdotjs, SiTailwindcss, SiTypescript],
    link: "https://special-home-care.com/",
  },
  {
    name: "Crunchy Hub – Interactive Food Experience Platform",
    description:
      "Crunchy Hub is a responsive food website that showcases delicious meals with a modern UI, smooth navigation, and an engaging user experience.",
    image: fp3,
    stack: [FaReact, SiTailwindcss, SiStripe, FaExternalLinkAlt],
    link: "https://mostafaa14.github.io/Crunshy-Hub/",
  },
  {
    name: "BusTraveller – Bus Booking & Travel Platform",
    description:
      "BusTraveller is a responsive web application that enables users to browse bus routes, check schedules, and book tickets through a simple and fast user interface.",
    image: fp4,
    stack: [FaReact, SiTailwindcss, SiTypescript, FaExternalLinkAlt],
    link: "https://bus-traveller-phi.vercel.app/",
  },
];
const MotionSection = motion.section;
const MotionDiv = motion.div;
const MotionArticle = motion.article;

export default function Projects() {
  return (
    <MotionSection
      id="projects"
      className="scroll-mt-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={sectionInView}
    >
      <SectionTitle
        title={<>My <span className="text-cyan-400">Projects</span></>}
        align="center"
      />
      <MotionDiv className="grid gap-6 md:grid-cols-2" variants={staggerContainer}>
        {PROJECTS.map((project) => (
          <MotionArticle
            key={project.name}
            className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60"
            variants={itemInView}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="group relative h-56 w-full overflow-hidden border-b border-slate-800/80 bg-slate-950 flex justify-center items-center">
              <img src={project.image} alt={project.name} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
              {/* Hover Overlay for Live Demo */}
              <div className="absolute inset-0 bg-slate-900/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center backdrop-blur-sm">
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="translate-y-4 group-hover:translate-y-0 transition-all duration-300 px-6 py-2.5 bg-cyan-400 text-slate-950 font-bold rounded-full flex items-center gap-2 hover:bg-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                >
                  <FaExternalLinkAlt className="h-4 w-4" /> Live
                </a>
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-cyan-300">{project.name}</h3>
              <p className="mt-3 min-h-24 text-sm leading-relaxed text-slate-300">{project.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {project.stack.map((Icon, index) => (
                  <span
                    key={`${project.name}-icon-${index}`}
                    className="rounded-md border border-cyan-300/55 bg-slate-950/70 p-2 text-cyan-300 transition-colors hover:bg-cyan-400 hover:text-[#121820] cursor-pointer"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </MotionArticle>
        ))}
      </MotionDiv>
    </MotionSection>
  );
}
