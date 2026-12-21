import React, { useEffect, useState } from "react";
import Navbar from "./components/portfolio/Navbar";
import HeroSection from "./components/portfolio/HeroSection";
import AudienceSwitcher from "./components/portfolio/AudienceSwitcher";
import CaseStudiesSection from "./components/portfolio/CaseStudiesSection";
import CaseStudyModal from "./components/portfolio/CaseStudyModal";
import ServicesSection from "./components/portfolio/ServicesSection";
import SkillsSection from "./components/portfolio/SkillsSection";
import ContactSection from "./components/portfolio/ContactSection";
import Footer from "./components/portfolio/Footer";
import CommandPalette from "./components/portfolio/CommandPalette";
import PortfolioAIAssistant from "./components/portfolio/PortfolioAIAssistant";

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("vb-portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("vb-portfolio-theme", theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleSelectService = (serviceTitle) => {
    setPreselectedService(serviceTitle);
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="bg-grid-pattern min-h-screen transition-colors"
      style={{ backgroundColor: "var(--color-canvas)", color: "var(--color-t-primary)" }}
    >
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCmd={() => setCmdOpen(true)}
        onOpenAI={() => setAiOpen(true)}
      />

      <main>
        <HeroSection onOpenAI={() => setAiOpen(true)} />
        <AudienceSwitcher />
        <CaseStudiesSection onSelectStudy={setSelectedStudy} />
        <ServicesSection onSelectService={handleSelectService} />
        <SkillsSection />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer onOpenCmd={() => setCmdOpen(true)} onOpenAI={() => setAiOpen(true)} />

      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectStudy={setSelectedStudy}
        onOpenAI={() => setAiOpen(true)}
      />

      <PortfolioAIAssistant
        isOpen={aiOpen}
        onOpen={() => setAiOpen(true)}
        onClose={() => setAiOpen(false)}
      />
    </div>
  );
}

export default App;
