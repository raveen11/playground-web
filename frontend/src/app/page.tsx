import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import AboutSection from "@/components/portfolio/AboutSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import TechStackSection from "@/components/portfolio/TechStackSection";
import PlaygroundSection from "@/components/portfolio/PlaygroundSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";

/**
 * Rabin Neupane — Cloud / Frontend Engineer Portfolio
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <TechStackSection />
        <PlaygroundSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
