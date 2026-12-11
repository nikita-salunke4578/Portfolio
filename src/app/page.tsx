import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCarousel from "@/components/ProjectCarousel";
import VerticalTimeline from "@/components/VerticalTimeline";
import SkillsBento from "@/components/SkillsBento";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-alabaster text-charcoal">
      <Navbar />
      <main className="w-full">
        <Hero />
        <ProjectCarousel />
        <VerticalTimeline />
        <SkillsBento />
      </main>
      <Footer />
    </div>
  );
}
