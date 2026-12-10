import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import PlaygroundSection from "@/components/portfolio/PlaygroundSection";

export const metadata = {
  title: "Projects — Rabin Neupane",
  description:
    "Production SaaS, AI automation, real-time collaboration, and eCommerce platforms engineered by Rabin Neupane.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <main className="pt-20">
        <ProjectsSection />
        <PlaygroundSection />
      </main>
      <Footer />
    </div>
  );
}
