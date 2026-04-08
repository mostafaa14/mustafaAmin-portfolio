import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechnicalSkills from "./components/TechnicalSkills";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import BackToTopButton from "./components/BackToTopButton";
import { useActiveSection } from "./hooks/useActiveSection";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact Us" },
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const loaderTimeout = setTimeout(() => setIsLoading(false), 1300);
    return () => clearTimeout(loaderTimeout);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {isLoading && <LoadingScreen />}
      <Navbar items={NAV_ITEMS} activeSection={activeSection} />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-14 pt-28 md:px-10">
        <Hero />
        <About />
        <TechnicalSkills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
}
