import { motion } from "framer-motion";
import { FaBriefcase, FaLaptopCode, FaUserGraduate, FaWrench } from "react-icons/fa";
import { sectionInView } from "../lib/motion";

const ABOUT_TIMELINE = [
  {
    title: "Education",
    description:
      "Obtained a Bachelor’s Degree in Computer Science from Misr Higher Institute (August 2022).",
    icon: FaUserGraduate,
  },
  {
    title: "Professional Experience",
    description:
      "Built and maintained scalable front-end interfaces in real projects, collaborating with teams to ship reliable product features.",
    icon: FaBriefcase,
  },
  {
    title: "Internship",
    description:
      "Worked on responsive UIs using React and JavaScript while integrating REST APIs and following production-ready coding practices.",
    icon: FaWrench,
  },
  {
    title: "Freelancing",
    description:
      "Delivered SEO-friendly and performance-focused web solutions for multiple clients with strong attention to UX and accessibility.",
    icon: FaLaptopCode,
  },
];

const MotionSection = motion.section;
const MotionDiv = motion.div;
const MotionArticle = motion.article;
const MotionSpan = motion.span;

const timelineCardVariants = {
  hidden: (isRightCard) => ({
    opacity: 0,
    x: isRightCard ? 70 : -70,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function About() {
  return (
    <MotionSection
      id="about"
      className="scroll-mt-24 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={sectionInView}
    >
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-slate-100 md:text-4xl">
          About <span className="text-cyan-300">Me</span>
        </h2>
      </div>
      <div className="relative mt-12">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-cyan-300/35 md:block" />
        <div className="space-y-5">
          {ABOUT_TIMELINE.map((item, index) => {
            const Icon = item.icon;
            const isRightCard = index % 2 !== 0;
            return (
              <MotionDiv
                key={item.title}
                custom={isRightCard}
                variants={timelineCardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className={`relative md:grid md:grid-cols-2 ${isRightCard ? "" : ""}`}
              >
                <div className={`${isRightCard ? "md:col-start-2" : "md:col-start-1"} px-0 md:px-6`}>
                  <MotionArticle
                    whileHover={{ scale: 1.01, borderColor: "rgba(34,211,238,0.45)" }}
                    transition={{ type: "spring", stiffness: 240, damping: 20 }}
                    className="rounded-2xl border border-slate-800/80 bg-slate-900/65 px-5 py-4 text-slate-100 shadow-[0_16px_32px_rgba(2,6,23,0.45)] backdrop-blur"
                  >
                    <h3 className="flex items-center gap-2 text-lg font-bold text-cyan-300">
                      <Icon className="h-4 w-4 text-cyan-300" />
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                  </MotionArticle>
                </div>
                <MotionSpan
                  whileHover={{ scale: 1.2 }}
                  className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-950 bg-cyan-300 md:block"
                />
              </MotionDiv>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
