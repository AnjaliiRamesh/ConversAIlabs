import { useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import { sectionIds } from "./data";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import {
  AboutSection,
  ContactSection,
  FooterSection,
  ProjectsSection,
  ServicesSection,
  TestimonialsSection,
} from "./components/Sections";

function App() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current?.target?.id) setActive(current.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-zinc-950 text-zinc-100">
      <Navbar active={active} />
      <HeroSection />

      <main className="mx-auto max-w-7xl space-y-24 px-4 py-20 md:px-8">
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <FooterSection />
    </div>
  );
}

export default App;
