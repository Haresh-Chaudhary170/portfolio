import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-white dark:bg-gray-900 dark:text-white">
      <Navbar />
      <Hero />
      <TechStack />
      <Projects />
      <Contact />
    </main>
  );
}
