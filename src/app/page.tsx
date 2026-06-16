import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { NewsAndStoriesSection } from "@/components/sections/NewsAndStoriesSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-background selection:bg-primary selection:text-white">
      <Navbar />
      <HeroSection />
      <SolutionsSection />
      <ProjectsSection />
      <NewsAndStoriesSection />
      <Footer />
    </main>
  );
}
