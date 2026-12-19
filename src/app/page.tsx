import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionStub from "@/components/SectionStub";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <SectionStub id="publications" eyebrow="Publications" title="Research & Publications." />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
