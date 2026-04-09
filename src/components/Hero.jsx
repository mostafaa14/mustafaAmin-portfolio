import { motion } from "framer-motion";
import { FaDownload, FaGithub, FaLinkedinIn, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import aminImage from "../assets/amin.jpg";
import { itemInView, sectionInView, staggerContainer } from "../lib/motion";

const MotionSection = motion.section;
const MotionDiv = motion.div;
const MotionP = motion.p;
const MotionH1 = motion.h1;
const MotionA = motion.a;

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mustafa-amin-74b03325b/",
    icon: FaLinkedinIn,
    hoverClass: "hover:border-blue-500/60 hover:bg-blue-500/10 hover:text-blue-300",
  },
  {
    label: "GitHub",
    href: "https://github.com/mostafaa14",
    icon: FaGithub,
    hoverClass: "hover:border-slate-300/60 hover:bg-slate-300/10 hover:text-slate-200",
  },
  // Replace with your real number/username.
  {
    label: "WhatsApp",
    href: "https://wa.me/201065155022",
    icon: FaWhatsapp,
    hoverClass: "hover:border-green-500/60 hover:bg-green-500/10 hover:text-green-300",
  },
  {
    label: "Telegram",
    href: "https://t.me/Nino_20",
    icon: FaTelegramPlane,
    hoverClass: "hover:border-sky-500/60 hover:bg-sky-500/10 hover:text-sky-300",
  },
];

export default function Hero() {
  return (
    <MotionSection
      id="home"
      className="relative overflow-hidden min-h-[70vh] scroll-mt-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={sectionInView}
    >
      <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-cyan-500/20 blur-[90px]" />
      <div className="absolute -right-16 top-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-[100px]" />
      <MotionDiv
        className="relative grid items-center gap-10 lg:grid-cols-[1fr_400px]"
        variants={staggerContainer}
      >
        <MotionDiv variants={itemInView}>
          <MotionP
            variants={itemInView}
            className="mb-4 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-cyan-300"
          >
            Frontend Developer
          </MotionP>
          <MotionH1 variants={itemInView} className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Hello, I am
            <span className="block text-cyan-300">Mustafa Amin</span>
          </MotionH1>
          <MotionP variants={itemInView} className="mt-6 max-w-2xl text-slate-400 md:text-lg">
            Front-End Developer with 2+ years of hands-on experience creating responsive,
            fast-loading, and SEO-aware applications using React and Next.js. I have delivered
            production work through company roles, internships, and freelance projects, while
            collaborating with both teams and clients. I am comfortable integrating REST APIs and
            managing complex state with React Query and Context API, with strong
            focus on clean architecture, accessibility, and long-term maintainability.
          </MotionP>
          <MotionDiv variants={itemInView} className="mt-10 flex flex-wrap items-center gap-3">
            <MotionA
              href="/Mustafa Amin Cv.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-300 hover:bg-cyan-200"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.6 }}
            >
              <FaDownload className="h-4 w-4" aria-hidden="true" />
              Download CV
            </MotionA>
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <MotionA
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className={`rounded-full border border-slate-700 bg-slate-900 p-2.5 text-slate-300 transition-colors duration-300 ${social.hoverClass}`}
                  whileHover={{ y: -3, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.6 }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </MotionA>
              );
            })}
          </MotionDiv>
        </MotionDiv>

        <MotionDiv variants={itemInView} className="justify-self-center lg:justify-self-end">
          <MotionDiv
            whileHover={{ scale: 1.03, rotate: -0.5 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="relative h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 overflow-hidden rounded-3xl border border-cyan-300/30 bg-slate-900 p-2 shadow-[0_20px_45px_rgba(34,211,238,0.22)]"
          >
            <img
              src={aminImage}
              alt="Mustafa Amin portrait"
              className="h-full w-full rounded-2xl object-cover"
            />
          </MotionDiv>
        </MotionDiv>
      </MotionDiv>
    </MotionSection>
  );
}
