import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import AboutSection from "@/components/portfolio/AboutSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import TechStackSection from "@/components/portfolio/TechStackSection";

export const metadata = {
  title: "About — Rabin Neupane",
  description:
    "Background, work history at Ekbana Solutions, Treeleaf Technologies, Asterdio Inc., and technical expertise of Rabin Neupane.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <main className="pt-20">
        <AboutSection />
        <ExperienceSection />
        <TechStackSection />
      </main>
      <Footer />
    </div>
  );
}
