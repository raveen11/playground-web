import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import ContactSection from "@/components/portfolio/ContactSection";

export const metadata = {
  title: "Contact — Rabin Neupane",
  description:
    "Contact Rabin Neupane — Cloud / Frontend Engineer based in Kathmandu, Nepal.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <main className="pt-20">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
